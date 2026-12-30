/**
 * Onthiez HaUI authenticated exporter (DevTools Console script).
 *
 * Run this inside an already-logged-in https://www.onthiez.com tab (F12 -> Console).
 * Uses GET /get-lesson-detail?id=<sectionId> (the same endpoint /tong-quan calls),
 * so theory items are fetched WITHOUT opening /bai-tap/hoc-ly-thuyet.<id> and
 * WITHOUT consuming the 15-view limit per theory lesson.
 *
 * Controls while running:
 *   window.__ONTHIEZ_STOP__ = true;   // stop gracefully after current request
 *   window.__ONTHIEZ_DOWNLOAD__();    // re-download current JSON snapshot anytime
 */
(async () => {
  "use strict";

  const CONFIG = {
    CATEGORY_ID: 324,
    COURSE_IDS: [290, 289, 288, 287, 285, 280, 279, 278, 210, 209, 208, 206, 205, 204],                // Empty = all HaUI courses. Example: [340, 206]
    DISCOVER_FROM_CATEGORY: false,  // Also fetch /khoa-hoc?category_id=324 to catch new courses
    AUTO_ACTIVATE_FREE: true,      // Only activates if page + /course/beforeBuy confirm 0 dong
    EXPORT_QUIZZES: false,         // false = preserve 6-attempt quiz limit; true = fetch quiz HTML once
    DELAY_MS: 450,                 // Polite delay between requests
    TIMEOUT_MS: 20000,
    OUTPUT_FILENAME: "onthiez_haui_remaining_14.json",
  };

  // Verified from https://www.onthiez.com/khoa-hoc?category_id=324 on 2026-12-29.
  // Courses 279 and 278 share the slug haui-kinh-te-vi-mo, so always key by id.
  const SEED_COURSES = [
    { id: 340, slug: "haui-quan-tri-hoc", title: "HaUI - Quản trị học" },
    { id: 339, slug: "haui-kinh-te-luong", title: "HaUI - Kinh tế lượng" },
    { id: 338, slug: "haui-thi-truong-chung-khoan", title: "HaUI - Thị trường chứng khoán" },
    { id: 337, slug: "haui-phuong-phap-nghien-cuu-khoa-hoc", title: "HaUI - Phương pháp nghiên cứu khoa học" },
    { id: 336, slug: "haui-ly-thuyet-tai-chinh-tien-te", title: "HaUI - Lý thuyết tài chính tiền tệ" },
    { id: 291, slug: "haui-quan-tri-chien-luoc", title: "HaUI - Quản trị chiến lược" },
    { id: 290, slug: "haui-nguyen-ly-ke-toan", title: "HaUI - Nguyên lý kế toán" },
    { id: 289, slug: "haui-quan-tri-nhan-luc", title: "HaUI - Quản trị nhân lực" },
    { id: 288, slug: "haui-quan-ly-du-an-dau-tu", title: "HaUI - Quản lý dự án đầu tư" },
    { id: 287, slug: "haui-luat-kinh-te", title: "HaUI - Luật kinh tế" },
    { id: 285, slug: "haui-giai-tich", title: "HaUI - Giải tích" },
    { id: 280, slug: "haui-marketing-can-ban", title: "HaUI - Marketing căn bản" },
    { id: 279, slug: "haui-kinh-te-vi-mo", title: "HaUI - Kinh tế vĩ mô" },
    { id: 278, slug: "haui-kinh-te-vi-mo", title: "HaUI - Kinh tế vi mô" },
    { id: 210, slug: "haui-lich-su-dang-cong-san-viet-nam", title: "HaUI - Lịch sử Đảng cộng sản Việt Nam" },
    { id: 209, slug: "haui-chu-nghia-xa-hoi-khoa-hoc", title: "HaUI - Chủ nghĩa xã hội khoa học" },
    { id: 208, slug: "haui-tu-tuong-ho-chi-minh", title: "HaUI - Tư tưởng Hồ Chí Minh" },
    { id: 206, slug: "haui-triet-hoc-mac-lenin", title: "HaUI - Triết học Mác Lênin" },
    { id: 205, slug: "haui-kinh-te-chinh-tri-mac-lenin", title: "HaUI - Kinh tế chính trị Mác Lênin" },
    { id: 204, slug: "haui-phap-luat-dai-cuong", title: "HaUI - Pháp luật đại cương" },
  ];

  if (!/(^|\.)onthiez\.com$/i.test(location.hostname)) {
    throw new Error(`Run this on https://www.onthiez.com (current host: ${location.hostname}).`);
  }

  const ORIGIN = location.origin;
  const domParser = new DOMParser();

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const slugifyVi = (value) =>
    String(value || "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const toAbsoluteUrl = (rawUrl) => {
    if (!rawUrl) return null;
    try {
      return new URL(rawUrl, ORIGIN).href;
    } catch {
      return null;
    }
  };

  const detectBlocker = (text, url, status = 200) => {
    const body = String(text || "");
    if (/\/login\b|\/dang-nhap\b/i.test(String(url || ""))) {
      return "redirected_to_login";
    }
    if (status === 401) {
      return "http_401_unauthenticated";
    }
    if (
      (status === 403 || status === 429 || status === 503) &&
      /cf-turnstile|challenges\.cloudflare\.com|just a moment|g-recaptcha|h-captcha/i.test(body)
    ) {
      return "captcha_or_anti_bot";
    }
    if (status === 429) {
      return "http_429_rate_limited";
    }
    // Only flag account lock when the response explicitly states the account IS locked
    // (avoid false positives from the generic informational popup about a 3rd device).
    if (/tài\s*khoản\s*(của\s*bạn\s*)?đã\s*bị\s*khóa|tai\s*khoan\s*da\s*bi\s*khoa/i.test(body)) {
      return "account_locked";
    }
    return null;
  };

  const fetchWithTimeout = async (url, options = {}) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONFIG.TIMEOUT_MS);
    try {
      return await fetch(url, {
        credentials: "same-origin",
        ...options,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
  };

  const fetchText = async (url) => {
    const res = await fetchWithTimeout(url, {
      method: "GET",
      headers: { Accept: "text/html,application/xhtml+xml,*/*" },
    });
    const text = await res.text();
    const blocker = detectBlocker(text, res.url, res.status);
    return { ok: res.ok, status: res.status, finalUrl: res.url, text, blocker };
  };

  const fetchJson = async (url) => {
    const res = await fetchWithTimeout(url, {
      method: "GET",
      headers: {
        Accept: "application/json, text/plain, */*",
        "X-Requested-With": "XMLHttpRequest",
      },
    });
    const raw = await res.text();
    const blocker = detectBlocker(raw, res.url, res.status);
    let json = null;
    try {
      json = JSON.parse(raw);
    } catch {
      json = null;
    }
    return { ok: res.ok, status: res.status, finalUrl: res.url, raw, json, blocker };
  };

  const extractMediaFromHtml = (html) => {
    const images = [];
    const links = [];
    const iframes = [];
    const media = [];
    if (!html) return { images, links, iframes, media };

    const doc = domParser.parseFromString(html, "text/html");
    const pushUnique = (list, value) => {
      if (value && !list.includes(value)) list.push(value);
    };

    doc.querySelectorAll("img").forEach((el) => {
      pushUnique(images, toAbsoluteUrl(el.getAttribute("src")));
    });
    doc.querySelectorAll("a[href]").forEach((el) => {
      const href = el.getAttribute("href");
      if (href && !/^(javascript:|#)/i.test(href.trim())) {
        pushUnique(links, toAbsoluteUrl(href));
      }
    });
    doc.querySelectorAll("iframe[src]").forEach((el) => {
      pushUnique(iframes, toAbsoluteUrl(el.getAttribute("src")));
    });
    doc.querySelectorAll("video[src], video source[src], audio[src], audio source[src]").forEach((el) => {
      pushUnique(media, toAbsoluteUrl(el.getAttribute("src")));
    });

    return { images, links, iframes, media };
  };

  const parseCourseLinksFromCategory = (html) => {
    const doc = domParser.parseFromString(html, "text/html");
    const found = new Map();
    doc.querySelectorAll('a[href*="/khoa-hoc/"]').forEach((a) => {
      const abs = toAbsoluteUrl(a.getAttribute("href"));
      if (!abs) return;
      const m = new URL(abs).pathname.match(/^\/khoa-hoc\/([a-z0-9-]+)\.(\d+)\/?$/i);
      if (!m) return;
      const slug = m[1];
      const id = Number(m[2]);
      const title = (a.getAttribute("title") || a.textContent || "").replace(/\s+/g, " ").trim();
      if (!found.has(id)) {
        found.set(id, { id, slug, title: title || slug });
      }
    });
    return [...found.values()];
  };

  const parseSectionsFromOverview = (html) => {
    const doc = domParser.parseFromString(html, "text/html");
    const sections = [];
    const seen = new Set();
    doc.querySelectorAll('button[id^="title_leson_id_"]').forEach((btn) => {
      const m = btn.id.match(/^title_leson_id_(\d+)$/);
      if (!m) return;
      const sectionId = Number(m[1]);
      if (seen.has(sectionId)) return;
      seen.add(sectionId);
      const title = (btn.textContent || "").replace(/\s+/g, " ").trim();
      sections.push({ section_id: sectionId, title });
    });
    return sections;
  };

  const pickLessonFields = (lesson) => {
    const description = typeof lesson.description === "string" ? lesson.description : "";
    const assets = extractMediaFromHtml(description);
    const countQuestion = Number(lesson.countQuestion || lesson.child_questions_count || 0);
    const isExercise = Number(lesson.is_exercise || 0);
    const isExam = Number(lesson.is_exam || 0);
    const lessonSlug = slugifyVi(lesson.name);

    return {
      id: lesson.id,
      name: lesson.name,
      parent_id: lesson.parent_id ?? null,
      course_id: lesson.course_id ?? null,
      type: lesson.type ?? null,
      order_s: lesson.order_s ?? null,
      level: lesson.level ?? null,
      is_exercise: isExercise,
      is_exam: isExam,
      is_free: lesson.is_free ?? null,
      child_questions_count: Number(lesson.child_questions_count || 0),
      count_question: countQuestion,
      sapo: lesson.sapo ?? null,
      audio: toAbsoluteUrl(lesson.audio),
      video: toAbsoluteUrl(lesson.video),
      image: toAbsoluteUrl(lesson.image),
      created_at: lesson.created_at ?? null,
      updated_at: lesson.updated_at ?? null,
      theory_url: !isExercise && !isExam ? `${ORIGIN}/bai-tap/hoc-ly-thuyet.${lesson.id}` : null,
      exercise_url_guess: isExercise ? `${ORIGIN}/bai-tap/lesson/${lessonSlug}.${lesson.id}/lam-bai-tap` : null,
      description_html: description,
      description_length: description.length,
      assets,
    };
  };

  const isExplicitlyFreeCoursePage = (doc) => {
    const btn = doc.querySelector("button.add-to-cart");
    if (!btn) return { ok: false, reason: "missing_add_to_cart_button" };
    const btnText = (btn.textContent || "").replace(/\s+/g, " ").trim();
    if (!/kích\s*hoạt\s*miễn\s*phí/i.test(btnText)) {
      return { ok: false, reason: `button_text_not_free:${btnText}` };
    }
    return { ok: true, btn };
  };

  const isZeroPriceConfirmation = (msg) => {
    const text = String(msg || "");
    if (!/\b0\s*(đồng|₫|đ)\b/i.test(text)) return false;
    // Reject if any non-zero VND amount appears (with or without thousand separators).
    if (/\b[1-9]\d{0,2}([.,]\d{3})+\b/.test(text)) return false;
    if (/\b[1-9]\d*\s*(đồng|₫|đ|vnd)\b/i.test(text)) return false;
    return true;
  };

  const tryActivateFreeCourse = async (course) => {
    const courseUrl = `${ORIGIN}/khoa-hoc/${course.slug}.${course.id}`;
    const page = await fetchText(courseUrl);
    if (page.blocker) return { activated: false, blocker: page.blocker, reason: page.blocker };
    if (!page.ok) return { activated: false, reason: `course_page_http_${page.status}` };

    const doc = domParser.parseFromString(page.text, "text/html");
    const freeCheck = isExplicitlyFreeCoursePage(doc);
    if (!freeCheck.ok) return { activated: false, reason: freeCheck.reason };

    // Request encoding below is inferred from Blade form inputs (_token, course_id)
    // and <meta name="csrf-token">; inline JS handler source was not directly observable.
    const csrfMeta = doc.querySelector('meta[name="csrf-token"]');
    const container = freeCheck.btn.closest("form") || freeCheck.btn.parentElement || doc;
    const tokenInput = container.querySelector('input[name="_token"]') || doc.querySelector('input[name="_token"]');
    const courseInput = container.querySelector('input[name="course_id"]') || doc.querySelector('input[name="course_id"]');

    const csrfToken = (tokenInput && tokenInput.value) || (csrfMeta && csrfMeta.getAttribute("content")) || "";
    const courseIdValue = (courseInput && courseInput.value) || String(course.id);
    if (!csrfToken) return { activated: false, reason: "missing_csrf_token" };

    const headers = {
      Accept: "application/json, text/plain, */*",
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      "X-CSRF-TOKEN": csrfToken,
      "X-Requested-With": "XMLHttpRequest",
    };
    const body = new URLSearchParams({ _token: csrfToken, course_id: courseIdValue }).toString();

    const beforeRes = await fetchWithTimeout(`${ORIGIN}/course/beforeBuy`, {
      method: "POST",
      headers,
      body,
    });
    const beforeRaw = await beforeRes.text();
    let beforeJson = null;
    try {
      beforeJson = JSON.parse(beforeRaw);
    } catch {
      return { activated: false, reason: `beforeBuy_non_json_http_${beforeRes.status}` };
    }
    if (!beforeRes.ok || beforeJson.error !== false) {
      return { activated: false, reason: `beforeBuy_rejected:${beforeJson.msg || beforeRes.status}` };
    }
    if (!isZeroPriceConfirmation(beforeJson.msg)) {
      return { activated: false, reason: `beforeBuy_not_confirmed_free:${beforeJson.msg}` };
    }

    await sleep(CONFIG.DELAY_MS);

    const buyRes = await fetchWithTimeout(`${ORIGIN}/course/buy`, {
      method: "POST",
      headers,
      body,
    });
    const buyRaw = await buyRes.text();
    let buyJson = null;
    try {
      buyJson = JSON.parse(buyRaw);
    } catch {
      return { activated: false, reason: `buy_non_json_http_${buyRes.status}` };
    }
    if (!buyRes.ok || buyJson.error !== false) {
      return { activated: false, reason: `buy_rejected:${buyJson.msg || buyRes.status}` };
    }
    return { activated: true, overviewUrl: buyJson.url || `${courseUrl}/tong-quan`, msg: buyJson.msg };
  };

  const triggerDownload = (payload, filename = CONFIG.OUTPUT_FILENAME) => {
    const jsonText = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    console.log(`[onthiez] Triggered download ${filename} (${(blob.size / (1024 * 1024)).toFixed(2)} MB).`);
  };

  const exportData = {
    schema_version: 1,
    source: `${ORIGIN}/khoa-hoc?category_id=${CONFIG.CATEGORY_ID}`,
    category_id: CONFIG.CATEGORY_ID,
    exported_at: new Date().toISOString(),
    config: { ...CONFIG },
    status: "running",
    stopped_reason: null,
    courses: [],
  };

  window.__ONTHIEZ_STOP__ = false;
  window.__ONTHIEZ_EXPORT__ = exportData;
  window.__ONTHIEZ_DOWNLOAD__ = () => triggerDownload(exportData);

  // Merge seed courses with live category listing when enabled.
  const courseMap = new Map(SEED_COURSES.map((c) => [c.id, { ...c }]));
  if (CONFIG.DISCOVER_FROM_CATEGORY) {
    try {
      const cat = await fetchText(`${ORIGIN}/khoa-hoc?category_id=${CONFIG.CATEGORY_ID}`);
      if (cat.blocker) {
        exportData.status = "stopped";
        exportData.stopped_reason = `category_${cat.blocker}`;
        console.error("[onthiez] Blocker on category page:", cat.blocker);
        triggerDownload(exportData);
        return exportData;
      }
      if (cat.ok) {
        parseCourseLinksFromCategory(cat.text).forEach((c) => {
          if (!courseMap.has(c.id)) {
            courseMap.set(c.id, c);
            console.log(`[onthiez] Discovered additional course: ${c.id} (${c.title})`);
          }
        });
      }
    } catch (err) {
      console.warn("[onthiez] Category discovery failed; continuing with SEED_COURSES:", err.message);
    }
  }

  let targetCourses = [...courseMap.values()];
  if (Array.isArray(CONFIG.COURSE_IDS) && CONFIG.COURSE_IDS.length > 0) {
    const allow = new Set(CONFIG.COURSE_IDS.map(Number));
    targetCourses = targetCourses.filter((c) => allow.has(c.id));
  }

  console.log(`[onthiez] Starting export of ${targetCourses.length} HaUI course(s).`);

  outer: for (let ci = 0; ci < targetCourses.length; ci++) {
    if (window.__ONTHIEZ_STOP__) {
      exportData.stopped_reason = "user_stopped";
      console.warn("[onthiez] Stopped by window.__ONTHIEZ_STOP__.");
      break;
    }

    const meta = targetCourses[ci];
    const courseUrl = `${ORIGIN}/khoa-hoc/${meta.slug}.${meta.id}`;
    const overviewUrl = `${courseUrl}/tong-quan`;
    console.log(`[onthiez] [${ci + 1}/${targetCourses.length}] ${meta.id} — ${meta.title}`);

    const courseRecord = {
      course_id: meta.id,
      slug: meta.slug,
      title: meta.title,
      url: courseUrl,
      overview_url: overviewUrl,
      status: "pending",
      note: null,
      activated_now: false,
      sections: [],
    };
    exportData.courses.push(courseRecord);

    try {
      let overview = await fetchText(overviewUrl);
      if (overview.blocker) {
        courseRecord.status = "blocked";
        courseRecord.note = overview.blocker;
        exportData.stopped_reason = overview.blocker;
        break;
      }

      let sections = overview.ok ? parseSectionsFromOverview(overview.text) : [];

      if (sections.length === 0 && CONFIG.AUTO_ACTIVATE_FREE) {
        console.log(`[onthiez]   Not activated or empty overview; checking free activation...`);
        const act = await tryActivateFreeCourse(meta);
        if (act.blocker) {
          courseRecord.status = "blocked";
          courseRecord.note = act.blocker;
          exportData.stopped_reason = act.blocker;
          break;
        }
        if (!act.activated) {
          courseRecord.status = "not_activated";
          courseRecord.note = act.reason;
          console.warn(`[onthiez]   Skipped ${meta.id}: ${act.reason}`);
          await sleep(CONFIG.DELAY_MS);
          continue;
        }
        courseRecord.activated_now = true;
        console.log(`[onthiez]   Activated free course ${meta.id}: ${act.msg}`);
        await sleep(CONFIG.DELAY_MS);
        overview = await fetchText(act.overviewUrl || overviewUrl);
        if (overview.blocker) {
          courseRecord.status = "blocked";
          courseRecord.note = overview.blocker;
          exportData.stopped_reason = overview.blocker;
          break;
        }
        sections = overview.ok ? parseSectionsFromOverview(overview.text) : [];
      }

      if (sections.length === 0) {
        courseRecord.status = overview.ok ? "no_sections" : `overview_http_${overview.status}`;
        courseRecord.note = `finalUrl=${overview.finalUrl}`;
        console.warn(`[onthiez]   No sections found for ${meta.id} (${courseRecord.status}).`);
        await sleep(CONFIG.DELAY_MS);
        continue;
      }

      const seenLessonIds = new Set();
      let theoryCount = 0;
      let exerciseCount = 0;
      let sectionErrors = 0;

      for (let si = 0; si < sections.length; si++) {
        if (window.__ONTHIEZ_STOP__) {
          exportData.stopped_reason = "user_stopped";
          break outer;
        }

        const sec = sections[si];
        await sleep(CONFIG.DELAY_MS);
        const detail = await fetchJson(`${ORIGIN}/get-lesson-detail?id=${sec.section_id}`);

        if (detail.blocker) {
          courseRecord.status = "blocked";
          courseRecord.note = detail.blocker;
          exportData.stopped_reason = detail.blocker;
          break outer;
        }

        const secRecord = {
          section_id: sec.section_id,
          title: sec.title,
          status: "ok",
          note: null,
          lessons: [],
        };
        courseRecord.sections.push(secRecord);

        if (!detail.ok || !detail.json || detail.json.error !== false || !detail.json.data) {
          const msg = detail.json && detail.json.msg ? String(detail.json.msg) : "";
          secRecord.status = "error";
          secRecord.note = `http=${detail.status}; error=${detail.json ? detail.json.error : "non_json"}${msg ? `; msg=${msg}` : ""}`;
          sectionErrors++;
          if (/đăng\s*nhập|dang\s*nhap|đã\s*bị\s*khóa|da\s*bi\s*khoa/i.test(msg)) {
            courseRecord.status = "blocked";
            courseRecord.note = secRecord.note;
            exportData.stopped_reason = "api_auth_or_lock";
            break outer;
          }
          continue;
        }

        const rawLessons = Array.isArray(detail.json.data.lesson) ? detail.json.data.lesson : [];
        for (const rawLesson of rawLessons) {
          if (seenLessonIds.has(rawLesson.id)) continue;
          seenLessonIds.add(rawLesson.id);

          const item = pickLessonFields(rawLesson);
          if (item.is_exercise) {
            exerciseCount++;
            if (CONFIG.EXPORT_QUIZZES && item.exercise_url_guess) {
              await sleep(CONFIG.DELAY_MS);
              const qPage = await fetchText(item.exercise_url_guess);
              if (qPage.blocker) {
                item.quiz_fetch_status = qPage.blocker;
                exportData.stopped_reason = qPage.blocker;
                secRecord.lessons.push(item);
                break outer;
              }
              item.quiz_fetch_status = qPage.ok ? "ok" : `http_${qPage.status}`;
              item.quiz_final_url = qPage.finalUrl;
              item.quiz_raw_html = qPage.ok ? qPage.text : null;
            }
          } else {
            theoryCount++;
          }
          secRecord.lessons.push(item);
        }
      }

      courseRecord.status = sectionErrors > 0 ? "partial" : "ok";
      courseRecord.stats = {
        sections: sections.length,
        theory_items: theoryCount,
        exercise_items: exerciseCount,
        section_errors: sectionErrors,
      };
      console.log(
        `[onthiez]   Done ${meta.id}: ${sections.length} sections, ${theoryCount} theory, ${exerciseCount} exercises, ${sectionErrors} errors.`
      );
    } catch (err) {
      courseRecord.status = "exception";
      courseRecord.note = String(err && err.message ? err.message : err);
      console.error(`[onthiez]   Error on ${meta.id}:`, courseRecord.note);
    }

    await sleep(CONFIG.DELAY_MS);
  }

  exportData.finished_at = new Date().toISOString();
  exportData.status = exportData.stopped_reason ? "stopped" : "completed";
  triggerDownload(exportData);
  console.log("[onthiez] Export finished:", exportData.status, exportData.stopped_reason || "");
  return exportData;
})();
