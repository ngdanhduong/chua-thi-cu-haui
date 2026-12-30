/**
 * Chùa Thi Cử HaUI — Interactive incense ritual + live reader powered by /out/catalog.json.
 * Automatically picks up all courses in /out/catalog.json (6 now -> 20 after merge) on load/reload.
 */

import { buildCourseDefPool, extractLessonQuestions, drawFortuneQuestion } from "./fortune_quiz.js";

const DATA_BASE = "/out";
const STORAGE_KEY = "chua_thi_cu_haui_state_v1";

const FORTUNES = [
  {
    tier: "QUẺ THƯỢNG THƯỢNG · ĐẠI CÁT",
    verse: "Ba nén nhang thơm thấu tầng mây,\nMở đề gặp tủ bút tung bay.\nLý thuyết ghi lòng tay không run,\nĐiểm cao nhẹ bước đón xuân đầy.",
    tip: (sec) => `Ưu tiên đọc kỹ "${sec}" rồi chốt lại các định nghĩa cốt lõi trước khi vào phòng thi.`,
  },
  {
    tier: "QUẺ THƯỢNG CÁT",
    verse: "Hương bay nghi ngút trước lư đồng,\nChữ nghĩa sáng ngời tựa nắng hồng.\nÔn chắc trọng tâm không học tủ lệch,\nQua môn rạng rỡ thỏa tấm lòng.",
    tip: (sec) => `Hãy mở ngay "${sec}" và đánh dấu từng ý lớn bằng nút "Đánh dấu đã ôn".`,
  },
  {
    tier: "QUẺ TRUNG THƯỢNG · HÀNH THÔNG",
    verse: "Gió thoảng mái đao khói hương mềm,\nTâm an trí sáng học càng êm.\nĐọc lướt chương dài nhớ sườn chính,\nĐề khó hóa dễ chẳng lo thêm.",
    tip: (sec) => `Bắt đầu từ tổng quan rồi lật sang "${sec}" để kiểm tra phản xạ với dạng câu hỏi thường gặp.`,
  },
  {
    tier: "QUẺ ĐẠI AN · VỮNG BƯỚC",
    verse: "Chuông chùa điểm nhẹ giấc mơ thi,\nGom đủ đề cương ngại ngần chi.\nChậm rãi từng câu đừng vội bỏ,\nGiấy thi rạng chữ hết sầu bi.",
    tip: (sec) => `Đừng bỏ qua "${sec}" — đọc 1 lượt thật chậm kèm phóng to sơ đồ nếu bài có ảnh.`,
  },
];

const SAFE_TAGS = new Set([
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p", "br", "hr", "div", "span",
  "strong", "b", "em", "i", "u", "s", "sub", "sup", "mark", "small",
  "ul", "ol", "li", "blockquote", "pre", "code",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td",
  "a", "img", "figure", "figcaption",
]);

const SAFE_ATTRS = new Set(["href", "src", "alt", "title", "colspan", "rowspan", "target", "rel"]);

function foldVi(str) {
  return String(str || "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function loadPersist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("empty");
    const parsed = JSON.parse(raw);
    return {
      incenseTotal: Number(parsed.incenseTotal || 0),
      soundEnabled: parsed.soundEnabled !== false,
      paperMode: parsed.paperMode === "dark" ? "dark" : "light",
      fontSize: Math.min(22, Math.max(13, Number(parsed.fontSize || 16))),
      doneLessons: parsed.doneLessons && typeof parsed.doneLessons === "object" ? parsed.doneLessons : {},
      lastLesson: parsed.lastLesson && typeof parsed.lastLesson === "object" ? parsed.lastLesson : {},
      blessed: Array.isArray(parsed.blessed) ? parsed.blessed : [],
      quizAnswered: Number(parsed.quizAnswered || 0),
      quizCorrect: Number(parsed.quizCorrect || 0),
      quizStreak: Number(parsed.quizStreak || 0),
      quizBestStreak: Number(parsed.quizBestStreak || 0),
    };
  } catch {
    return {
      incenseTotal: 0,
      soundEnabled: true,
      paperMode: "light",
      fontSize: 16,
      doneLessons: {},
      lastLesson: {},
      blessed: [],
      quizAnswered: 0,
      quizCorrect: 0,
      quizStreak: 0,
      quizBestStreak: 0,
    };
  }
}

const state = {
  catalog: [],
  seedCourses: [],
  report: null,
  searchIndex: null,
  courseCache: new Map(),
  courseDefPoolCache: new Map(),
  lessonQuestionCache: new Map(),
  seenDrawIds: new Map(),
  currentDraw: null,
  drawAnswered: false,
  isDrawingStick: false,
  selectedCourseKey: null,
  activeCourseKey: null,
  activeCourseData: null,
  activeFlatLessons: [],
  activeLessonId: null,
  litSticks: [false, false, false],
  isRitualRunning: false,
  pendingFortuneCourseKey: null,
  lightboxImages: [],
  lightboxIndex: 0,
  persist: loadPersist(),
};

function savePersist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.persist));
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

const $ = (id) => document.getElementById(id);

const els = {
  brandSub: $("brand-sub"),
  incenseTotalBadge: $("incense-total-badge"),
  btnHome: $("btn-home"),
  btnGlobalSearch: $("btn-global-search"),
  btnHistory: $("btn-history"),
  btnReloadCatalog: $("btn-reload-catalog"),
  btnSound: $("btn-sound"),
  iconSoundOn: $("icon-sound-on"),
  iconSoundOff: $("icon-sound-off"),

  viewTemple: $("view-temple"),
  viewReader: $("view-reader"),

  statCourses: $("stat-courses"),
  statLessons: $("stat-lessons"),
  statExercises: $("stat-exercises"),
  statAssets: $("stat-assets"),

  altarPanel: $("altar-panel"),
  offeringCourseTitle: $("offering-course-title"),
  offeringCourseMeta: $("offering-course-meta"),
  stickButtons: Array.from(document.querySelectorAll(".stick")),
  wishInput: $("wish-input"),
  btnLightIncense: $("btn-light-incense"),
  btnLightLabel: $("btn-light-label"),
  btnRandomCourse: $("btn-random-course"),
  btnSkipRitual: $("btn-skip-ritual"),
  ritualStatus: $("ritual-status"),

  courseFilterInput: $("course-filter-input"),
  courseGrid: $("course-grid"),
  catalogStatusNote: $("catalog-status-note"),
  pendingDrawer: $("pending-drawer"),
  pendingSummary: $("pending-summary"),
  pendingList: $("pending-list"),

  readerSidebar: $("reader-sidebar"),
  sidebarBackdrop: $("sidebar-backdrop"),
  btnToggleSidebar: $("btn-toggle-sidebar"),
  btnBackAltar: $("btn-back-altar"),
  sidebarCourseTitle: $("sidebar-course-title"),
  courseProgressFill: $("course-progress-fill"),
  courseProgressText: $("course-progress-text"),
  lessonFilterInput: $("lesson-filter-input"),
  curriculumTree: $("curriculum-tree"),

  toolbarCrumb: $("toolbar-crumb"),
  btnDrawFortune: $("btn-draw-fortune"),
  btnMarkDone: $("btn-mark-done"),
  markDoneLabel: $("mark-done-label"),
  btnFontDec: $("btn-font-dec"),
  btnFontInc: $("btn-font-inc"),
  btnPaperMode: $("btn-paper-mode"),
  paperModeLabel: $("paper-mode-label"),
  btnPrint: $("btn-print"),

  scrollSheet: $("scroll-sheet"),
  blessingStrip: $("blessing-strip"),
  blessingStripTitle: $("blessing-strip-title"),
  blessingStripText: $("blessing-strip-text"),
  btnViewFortune: $("btn-view-fortune"),
  lessonKicker: $("lesson-kicker"),
  lessonTitle: $("lesson-title"),
  lessonToc: $("lesson-toc"),
  lessonTocList: $("lesson-toc-list"),
  lessonBody: $("lesson-body"),
  btnPrevLesson: $("btn-prev-lesson"),
  btnNextLesson: $("btn-next-lesson"),

  fortuneModal: $("fortune-modal"),
  btnCloseFortune: $("btn-close-fortune"),
  fortuneTier: $("fortune-tier"),
  fortuneCourse: $("fortune-course"),
  fortuneVerse: $("fortune-verse"),
  fortuneWishBox: $("fortune-wish-box"),
  fortuneWishText: $("fortune-wish-text"),
  fortuneTipText: $("fortune-tip-text"),
  btnOpenBlessedCourse: $("btn-open-blessed-course"),
  btnStayAltar: $("btn-stay-altar"),

  drawModal: $("draw-modal"),
  btnCloseDraw: $("btn-close-draw"),
  drawStreakPill: $("draw-streak-pill"),
  shakerWrap: $("shaker-wrap"),
  drawnStickNum: $("drawn-stick-num"),
  shakerHint: $("shaker-hint"),
  drawCard: $("draw-card"),
  drawStickBadge: $("draw-stick-badge"),
  drawTierBadge: $("draw-tier-badge"),
  drawQtypeBadge: $("draw-qtype-badge"),
  drawPoeticLine: $("draw-poetic-line"),
  drawSourceLabel: $("draw-source-label"),
  drawQuestionPrompt: $("draw-question-prompt"),
  drawOptions: $("draw-options"),
  drawFlashcardBox: $("draw-flashcard-box"),
  btnRevealAnswer: $("btn-reveal-answer"),
  drawRevealBody: $("draw-reveal-body"),
  drawRevealText: $("draw-reveal-text"),
  drawSelfRate: $("draw-self-rate"),
  btnRateGood: $("btn-rate-good"),
  btnRateAgain: $("btn-rate-again"),
  drawFeedback: $("draw-feedback"),
  drawFeedbackTitle: $("draw-feedback-title"),
  drawFeedbackExp: $("draw-feedback-exp"),
  drawExcerpt: $("draw-excerpt"),
  drawPoolNote: $("draw-pool-note"),
  btnDrawAnother: $("btn-draw-another"),
  btnDrawNextLesson: $("btn-draw-next-lesson"),

  searchModal: $("search-modal"),
  globalSearchInput: $("global-search-input"),
  globalSearchMeta: $("global-search-meta"),
  globalSearchResults: $("global-search-results"),
  btnCloseSearch: $("btn-close-search"),

  historyModal: $("history-modal"),
  btnCloseHistory: $("btn-close-history"),
  historyStats: $("history-stats"),
  historyList: $("history-list"),
  btnClearHistory: $("btn-clear-history"),

  lightbox: $("lightbox"),
  lightboxImg: $("lightbox-img"),
  lightboxCaption: $("lightbox-caption"),
  btnCloseLightbox: $("btn-close-lightbox"),
  btnLbPrev: $("btn-lb-prev"),
  btnLbNext: $("btn-lb-next"),

  toast: $("toast"),
  ambientCanvas: $("ambient-canvas"),
  smokeCanvas: $("smoke-canvas"),
};

/* ==================== Toast ==================== */
let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

/* ==================== Web Audio Temple Bell ==================== */
let audioCtx = null;
function ensureAudio() {
  if (!state.persist.soundEnabled) return null;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

function playTempleBell() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freqs = [220, 441.5, 661.2, 886];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 0.996, now + 3.2);
    const amp = [0.16, 0.06, 0.025, 0.012][idx];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(amp, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4 - idx * 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 3.6);
  });
}

function playStickTap() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.08);
  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

function playTubeRattle() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const offsets = [0, 0.14, 0.27, 0.41, 0.56, 0.72];
  offsets.forEach((off, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    const baseFreq = 680 + ((i * 113) % 280);
    osc.frequency.setValueAtTime(baseFreq, now + off);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + off + 0.045);
    gain.gain.setValueAtTime(0.0001, now + off);
    gain.gain.exponentialRampToValueAtTime(0.07, now + off + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + off);
    osc.stop(now + off + 0.065);
  });
}

/* ==================== Canvas: Ambient Dust & Incense Smoke ==================== */
function initAmbientCanvas() {
  const canvas = els.ambientCanvas;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const motes = [];

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 42; i++) {
    motes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.1,
      vx: -0.15 + Math.random() * 0.3,
      vy: -0.12 - Math.random() * 0.25,
      a: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    });
  }

  let rafId = 0;
  const tick = (t) => {
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.x += m.vx + Math.sin(t * 0.0008 + m.phase) * 0.15;
      m.y += m.vy;
      if (m.y < -12) { m.y = h + 12; m.x = Math.random() * w; }
      if (m.x < -12) m.x = w + 12;
      if (m.x > w + 12) m.x = -12;
      const alpha = m.a * (0.65 + 0.35 * Math.sin(t * 0.002 + m.phase));
      ctx.fillStyle = `rgba(244, 206, 122, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(rafId);
}

const smokeParticles = [];
let mouseDrift = 0;
function initSmokeCanvas() {
  const canvas = els.smokeCanvas;
  const ctx = canvas.getContext("2d");

  const resize = () => {
    const rect = els.altarPanel.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      canvas.width = Math.round(rect.width);
      canvas.height = Math.round(rect.height);
    }
  };
  resize();
  window.addEventListener("resize", resize);
  els.altarPanel.addEventListener("pointermove", (e) => {
    const rect = els.altarPanel.getBoundingClientRect();
    mouseDrift = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.45;
  });
  els.altarPanel.addEventListener("pointerleave", () => {
    mouseDrift = 0;
  });

  const spawnFromLitSticks = () => {
    const panelRect = els.altarPanel.getBoundingClientRect();
    if (panelRect.width === 0) return;
    els.stickButtons.forEach((btn, idx) => {
      if (!state.litSticks[idx]) return;
      if (Math.random() > 0.58) return;
      const ember = btn.querySelector(".stick-ember").getBoundingClientRect();
      smokeParticles.push({
        x: ember.left - panelRect.left + ember.width / 2,
        y: ember.top - panelRect.top + ember.height / 2,
        vx: (Math.random() - 0.5) * 0.35 + mouseDrift,
        vy: -0.75 - Math.random() * 0.75,
        r: 4 + Math.random() * 5,
        life: 0,
        maxLife: 110 + Math.random() * 90,
        wobble: Math.random() * Math.PI * 2,
      });
    });
  };

  const loop = (t) => {
    if (canvas.width === 0 && !els.viewTemple.hidden) resize();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    spawnFromLitSticks();

    for (let i = smokeParticles.length - 1; i >= 0; i--) {
      const p = smokeParticles[i];
      p.life++;
      if (p.life >= p.maxLife) {
        smokeParticles.splice(i, 1);
        continue;
      }
      const progress = p.life / p.maxLife;
      p.x += p.vx + Math.sin(t * 0.002 + p.wobble + progress * 4.5) * (0.28 + progress * 0.55) + mouseDrift * 0.35;
      p.y += p.vy * (1 - progress * 0.25);
      p.r += 0.26 + progress * 0.14;
      const alpha = Math.sin(progress * Math.PI) * 0.19;

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(246, 232, 206, ${alpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(246, 232, 206, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ==================== Data Loading ==================== */
async function fetchJsonNoCache(url) {
  const sep = url.includes("?") ? "&" : "?";
  const res = await fetch(`${url}${sep}t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
  return res.json();
}

async function loadCatalog(showNotice = false) {
  try {
    const [catalog, report, seed] = await Promise.all([
      fetchJsonNoCache(`${DATA_BASE}/catalog.json`),
      fetchJsonNoCache(`${DATA_BASE}/report.json`).catch(() => null),
      fetchJsonNoCache("/courses_haui.json").catch(() => null),
    ]);
    state.catalog = Array.isArray(catalog) ? catalog : [];
    state.report = report;
    state.seedCourses = seed && Array.isArray(seed.courses) ? seed.courses : [];
    state.searchIndex = null;
    state.courseCache.clear();
    state.courseDefPoolCache.clear();
    state.lessonQuestionCache.clear();

    if (!state.selectedCourseKey || !state.catalog.some((c) => c.course_key === state.selectedCourseKey)) {
      state.selectedCourseKey = state.catalog[0]?.course_key || null;
    }

    renderHeaderAndStats();
    renderOfferingAltar();
    renderCourseGrid();
    renderPendingCourses();
    if (showNotice) {
      showToast(`Đã làm mới kho: ${state.catalog.length} môn đã sẵn sàng.`);
    }
  } catch (err) {
    els.brandSub.textContent = "Chưa đọc được out/catalog.json";
    els.courseGrid.innerHTML = "";
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `Không tải được ${DATA_BASE}/catalog.json. Hãy chạy python serve.py rồi mở lại trang (${err.message}).`;
    els.courseGrid.appendChild(empty);
  }
}

async function ensureCourseData(course) {
  if (state.courseCache.has(course.course_key)) {
    return state.courseCache.get(course.course_key);
  }
  const rel = course.course_json || `courses/${course.course_key}.json`;
  const data = await fetchJsonNoCache(`${DATA_BASE}/${rel}`);
  state.courseCache.set(course.course_key, data);
  return data;
}

async function ensureSearchIndex() {
  if (state.searchIndex) return state.searchIndex;
  const raw = await fetchJsonNoCache(`${DATA_BASE}/search_index.json`);
  state.searchIndex = (Array.isArray(raw) ? raw : []).map((item) => ({
    ...item,
    _hayTitle: foldVi(`${item.title} ${item.section_title} ${item.course_title}`),
    _hayBody: foldVi(item.body_text || item.snippet || ""),
  }));
  return state.searchIndex;
}

/* ==================== Helpers ==================== */
function getCourseProgress(course) {
  const theoryLessons = [];
  for (const sec of course.sections || []) {
    for (const l of sec.lessons || []) {
      if (!l.is_exercise) theoryLessons.push(l.id);
    }
  }
  const doneCount = theoryLessons.filter((id) => state.persist.doneLessons[id]).length;
  return { done: doneCount, total: theoryLessons.length };
}

function getLatestBlessing(courseKey) {
  return state.persist.blessed.find((b) => b.courseKey === courseKey) || null;
}

function getCourseByKey(courseKey) {
  return state.catalog.find((c) => c.course_key === courseKey) || null;
}

/* ==================== Header & Temple Rendering ==================== */
function renderHeaderAndStats() {
  const loadedCount = state.catalog.length;
  const seedTotal = state.seedCourses.length || 20;
  const totalLessons = state.catalog.reduce((s, c) => s + Number(c.theory_count || 0), 0);
  const totalExercises = state.catalog.reduce((s, c) => s + Number(c.exercise_count || 0), 0);
  const totalAssets =
    state.report && typeof state.report.assets_referenced === "number"
      ? state.report.assets_referenced - (state.report.assets_failed?.length || 0)
      : "—";

  els.brandSub.textContent =
    loadedCount < seedTotal
      ? `Kho hiện có ${loadedCount}/${seedTotal} môn HaUI`
      : `Trọn bộ ${loadedCount} môn HaUI đã mở`;

  els.statCourses.textContent = loadedCount < seedTotal ? `${loadedCount}/${seedTotal}` : `${loadedCount}`;
  els.statLessons.textContent = String(totalLessons);
  els.statExercises.textContent = String(totalExercises);
  els.statAssets.textContent = String(totalAssets);
  els.incenseTotalBadge.textContent = String(state.persist.incenseTotal);
  els.catalogStatusNote.innerHTML =
    loadedCount < seedTotal
      ? `Đọc trực tiếp từ <code>/out/catalog.json</code> (${loadedCount}/${seedTotal} môn). Tự nhận thêm ${seedTotal - loadedCount} môn ngay khi gộp file.`
      : `Đọc trực tiếp từ <code>/out/catalog.json</code> — đã nhận đủ ${loadedCount} môn HaUI.`;

  els.btnSound.setAttribute("aria-pressed", String(state.persist.soundEnabled));
  els.iconSoundOn.hidden = !state.persist.soundEnabled;
  els.iconSoundOff.hidden = state.persist.soundEnabled;
}

function renderOfferingAltar() {
  const course = getCourseByKey(state.selectedCourseKey);
  if (!course) {
    els.offeringCourseTitle.textContent = "Chưa chọn môn — chọn ở dưới hoặc xin quẻ ngẫu nhiên";
    els.offeringCourseMeta.textContent = "";
    els.btnSkipRitual.hidden = true;
    return;
  }
  const prog = getCourseProgress(course);
  els.offeringCourseTitle.textContent = course.title;
  els.offeringCourseMeta.textContent = `${course.section_count} chương · ${course.theory_count} bài lý thuyết · ${course.exercise_count} trắc nghiệm · Đã ôn ${prog.done}/${prog.total}`;
  els.btnSkipRitual.hidden = false;
  updateStickVisuals();
}

function updateStickVisuals() {
  let anyLit = false;
  els.stickButtons.forEach((btn, i) => {
    btn.classList.toggle("is-lit", state.litSticks[i]);
    if (state.litSticks[i]) anyLit = true;
  });
  els.altarPanel.classList.toggle("is-burning", anyLit);
}

function renderCourseGrid() {
  const q = foldVi(els.courseFilterInput.value.trim());
  const filtered = state.catalog.filter((c) => !q || foldVi(`${c.title} ${c.course_id} ${c.slug}`).includes(q));

  if (filtered.length === 0) {
    els.courseGrid.innerHTML = "";
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `Không có môn nào khớp "${els.courseFilterInput.value.trim()}".`;
    els.courseGrid.appendChild(empty);
    return;
  }

  els.courseGrid.innerHTML = "";
  for (const c of filtered) {
    const prog = getCourseProgress(c);
    const blessed = getLatestBlessing(c.course_key);
    const card = document.createElement("div");
    card.className = `course-card${c.course_key === state.selectedCourseKey ? " is-selected" : ""}`;
    card.setAttribute("role", "listitem");
    card.tabIndex = 0;

    card.innerHTML = `
      <div class="course-card-top">
        <span class="course-id-badge">#${c.course_id}</span>
        ${blessed ? `<span class="course-blessed-badge">Đã thắp hương</span>` : ""}
      </div>
      <h3 class="course-card-title"></h3>
      <div class="course-card-stats">
        <span>${c.section_count} chương</span>
        <span>· ${c.theory_count} bài lý thuyết</span>
        ${c.exercise_count ? `<span>· ${c.exercise_count} trắc nghiệm</span>` : ""}
      </div>
      <div class="course-card-actions">
        <span class="course-progress-mini">Tiến độ: ${prog.done}/${prog.total}</span>
        <button type="button" class="course-card-open">Mở tài liệu</button>
      </div>
    `;
    card.querySelector(".course-card-title").textContent = c.title;

    const selectCard = () => {
      state.selectedCourseKey = c.course_key;
      state.litSticks = [false, false, false];
      els.ritualStatus.textContent = `Đã đặt sớ môn "${c.title}". Bấm "Thắp hương" để dâng lễ.`;
      renderOfferingAltar();
      renderCourseGrid();
      els.altarPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    card.addEventListener("click", (e) => {
      if (e.target.closest(".course-card-open")) {
        e.stopPropagation();
        openReaderCourse(c.course_key);
        return;
      }
      selectCard();
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectCard();
      }
    });
    els.courseGrid.appendChild(card);
  }
}

function renderPendingCourses() {
  const loadedIds = new Set(state.catalog.map((c) => Number(c.course_id)));
  const missing = state.seedCourses.filter((c) => !loadedIds.has(Number(c.id)));
  if (missing.length === 0) {
    els.pendingDrawer.hidden = true;
    return;
  }
  els.pendingDrawer.hidden = false;
  els.pendingSummary.textContent = `Xem ${missing.length} môn HaUI đang chờ gộp vào out/catalog.json`;
  els.pendingList.innerHTML = "";
  for (const m of missing) {
    const li = document.createElement("li");
    li.className = "pending-item";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = m.title;
    const idSpan = document.createElement("code");
    idSpan.textContent = `#${m.id}`;
    li.append(nameSpan, idSpan);
    els.pendingList.appendChild(li);
  }
}

/* ==================== Incense Ritual ==================== */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function generateBlessing(course, wish) {
  const template = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
  const sections = course.sections || [];
  // Prefer a review/exam section if the course has one.
  const reviewSec =
    sections.find((s) => /đề thi|đề cương|giải đề|ôn tập/i.test(s.title)) ||
    sections[Math.floor(Math.random() * Math.max(1, sections.length))];
  const secTitle = reviewSec ? reviewSec.title : "các chương trọng tâm";
  const record = {
    courseKey: course.course_key,
    courseId: course.course_id,
    courseTitle: course.title,
    wish: wish.trim(),
    tier: template.tier,
    verse: template.verse,
    tip: template.tip(secTitle),
    at: new Date().toISOString(),
  };
  state.persist.incenseTotal += 3;
  state.persist.blessed.unshift(record);
  if (state.persist.blessed.length > 40) state.persist.blessed.length = 40;
  savePersist();
  return record;
}

async function runFullIncenseRitual() {
  if (state.isRitualRunning) return;
  let course = getCourseByKey(state.selectedCourseKey);
  if (!course) {
    if (state.catalog.length === 0) return;
    course = state.catalog[Math.floor(Math.random() * state.catalog.length)];
    state.selectedCourseKey = course.course_key;
    renderOfferingAltar();
    renderCourseGrid();
  }

  state.isRitualRunning = true;
  els.btnLightIncense.disabled = true;
  els.btnRandomCourse.disabled = true;
  els.ritualStatus.textContent = "Đang châm nén hương thứ nhất...";

  // Preload the course JSON in parallel while the incense burns!
  const preloadPromise = ensureCourseData(course).catch(() => null);

  state.litSticks = [false, false, false];
  updateStickVisuals();

  for (let i = 0; i < 3; i++) {
    state.litSticks[i] = true;
    updateStickVisuals();
    playStickTap();
    els.ritualStatus.textContent =
      i < 2 ? `Đã châm ${i + 1}/3 nén hương...` : "Ba nén hương đã cháy — đang thỉnh quẻ học tập...";
    await wait(520);
  }

  playTempleBell();
  await preloadPromise;
  await wait(520);

  const blessing = generateBlessing(course, els.wishInput.value || "");
  renderHeaderAndStats();
  renderCourseGrid();
  els.ritualStatus.textContent = `Lễ thành! Đã phê sớ tài liệu cho ${course.title}.`;
  state.isRitualRunning = false;
  els.btnLightIncense.disabled = false;
  els.btnRandomCourse.disabled = false;

  showFortuneModal(blessing);
}

function lightSingleStick(index) {
  if (state.isRitualRunning) return;
  if (!state.litSticks[index]) {
    state.litSticks[index] = true;
    updateStickVisuals();
    playStickTap();
  }
  const count = state.litSticks.filter(Boolean).length;
  if (count === 3) {
    const course = getCourseByKey(state.selectedCourseKey);
    if (!course) {
      els.ritualStatus.textContent = "Đã đủ 3 nén hương — chọn một môn ở dưới để thỉnh sớ!";
      return;
    }
    playTempleBell();
    const blessing = generateBlessing(course, els.wishInput.value || "");
    renderHeaderAndStats();
    renderCourseGrid();
    showFortuneModal(blessing);
  } else {
    els.ritualStatus.textContent = `Đã châm ${count}/3 nén hương. Châm nốt hoặc bấm "Thắp hương & Nhận tài liệu".`;
  }
}

function showFortuneModal(blessing) {
  state.pendingFortuneCourseKey = blessing.courseKey;
  els.fortuneTier.textContent = blessing.tier;
  els.fortuneCourse.textContent = blessing.courseTitle;
  els.fortuneVerse.innerHTML = "";
  blessing.verse.split("\n").forEach((line, i) => {
    if (i > 0) els.fortuneVerse.appendChild(document.createElement("br"));
    els.fortuneVerse.appendChild(document.createTextNode(line));
  });
  if (blessing.wish) {
    els.fortuneWishBox.hidden = false;
    els.fortuneWishText.textContent = `"${blessing.wish}"`;
  } else {
    els.fortuneWishBox.hidden = true;
  }
  els.fortuneTipText.textContent = blessing.tip;
  els.fortuneModal.hidden = false;
}

/* ==================== Safe HTML Sanitizer + Asset Path Rewriter ==================== */
function rewriteAssetUrl(rawUrl) {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (/^javascript:/i.test(trimmed)) return null;
  if (trimmed.startsWith("assets/")) return `${DATA_BASE}/${trimmed}`;
  if (trimmed.startsWith("/out/assets/")) return trimmed;
  try {
    const u = new URL(trimmed, location.origin);
    if (u.protocol === "http:" || u.protocol === "https:") return u.href;
    return null;
  } catch {
    return null;
  }
}

function sanitizeContentHtml(htmlStr) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(String(htmlStr || ""), "text/html");
  const frag = document.createDocumentFragment();

  const walk = (node, parent) => {
    if (node.nodeType === Node.TEXT_NODE) {
      parent.appendChild(document.createTextNode(node.textContent));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.tagName.toLowerCase();
    if (tag === "script" || tag === "style" || tag === "iframe" || tag === "object" || tag === "embed") return;

    if (!SAFE_TAGS.has(tag)) {
      for (const child of node.childNodes) walk(child, parent);
      return;
    }

    const el = document.createElement(tag);
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name.toLowerCase();
      if (!SAFE_ATTRS.has(name)) continue;
      if (name === "src" || name === "href") {
        const clean = rewriteAssetUrl(attr.value);
        if (!clean) continue;
        el.setAttribute(name, clean);
        if (name === "href" && /^https?:\/\//i.test(clean)) {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        }
      } else {
        el.setAttribute(name, attr.value);
      }
    }
    if (tag === "img") {
      el.decoding = "async";
      if (!el.getAttribute("alt")) el.setAttribute("alt", "Hình minh họa bài học");
    }
    for (const child of node.childNodes) walk(child, el);
    parent.appendChild(el);
  };

  for (const child of doc.body.childNodes) walk(child, frag);
  return frag;
}

/* ==================== Reader View ==================== */
function showTempleView() {
  els.viewTemple.hidden = false;
  els.viewReader.hidden = true;
  closeSidebarMobile();
  renderOfferingAltar();
  renderCourseGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
  try {
    history.replaceState(null, "", "#/");
  } catch {}
}

async function openReaderCourse(courseKey, targetLessonId = null) {
  const course = getCourseByKey(courseKey);
  if (!course) {
    showToast("Không tìm thấy khóa học này trong out/catalog.json.");
    return;
  }

  els.viewTemple.hidden = true;
  els.viewReader.hidden = false;
  els.sidebarCourseTitle.textContent = course.title;
  els.lessonTitle.textContent = "Đang mở sớ tài liệu...";
  els.lessonBody.innerHTML = "";

  let data;
  try {
    data = await ensureCourseData(course);
  } catch (err) {
    els.lessonTitle.textContent = "Lỗi nạp khóa học";
    els.lessonBody.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = `Không tải được file JSON của môn này: ${err.message}`;
    els.lessonBody.appendChild(p);
    return;
  }

  state.activeCourseKey = course.course_key;
  state.activeCourseData = data;
  state.activeFlatLessons = [];
  for (const sec of data.sections || []) {
    for (const l of sec.lessons || []) {
      state.activeFlatLessons.push({ section: sec, lesson: l });
    }
  }

  // Pick requested lesson, last-read lesson, or first theory lesson.
  let chosenId = targetLessonId;
  if (!chosenId || !state.activeFlatLessons.some((x) => x.lesson.id === Number(chosenId))) {
    const remembered = state.persist.lastLesson[course.course_key];
    if (remembered && state.activeFlatLessons.some((x) => x.lesson.id === Number(remembered))) {
      chosenId = Number(remembered);
    } else {
      const firstTheory = state.activeFlatLessons.find((x) => !x.lesson.is_exercise);
      chosenId = (firstTheory || state.activeFlatLessons[0])?.lesson.id || null;
    }
  } else {
    chosenId = Number(chosenId);
  }

  renderBlessingStrip(course.course_key);
  renderSidebarTree();
  applyPaperSettings();
  if (chosenId !== null) {
    renderLesson(chosenId);
  } else {
    els.lessonKicker.textContent = course.title;
    els.lessonTitle.textContent = "Khóa học này chưa có bài học";
  }
}

function renderBlessingStrip(courseKey) {
  const b = getLatestBlessing(courseKey);
  if (!b) {
    els.blessingStrip.hidden = true;
    return;
  }
  els.blessingStrip.hidden = false;
  els.blessingStripTitle.textContent = b.tier;
  els.blessingStripText.textContent = b.wish ? `Lời khấn: "${b.wish}"` : b.tip;
}

function renderSidebarTree() {
  const data = state.activeCourseData;
  if (!data) return;
  const q = foldVi(els.lessonFilterInput.value.trim());

  let doneCount = 0;
  let totalTheory = 0;
  for (const { lesson } of state.activeFlatLessons) {
    if (!lesson.is_exercise) {
      totalTheory++;
      if (state.persist.doneLessons[lesson.id]) doneCount++;
    }
  }
  els.courseProgressText.textContent = `${doneCount}/${totalTheory} bài đã ôn`;
  els.courseProgressFill.style.width = totalTheory ? `${Math.round((doneCount / totalTheory) * 100)}%` : "0%";

  els.curriculumTree.innerHTML = "";
  for (const sec of data.sections || []) {
    const matchedLessons = (sec.lessons || []).filter(
      (l) => !q || foldVi(`${sec.title} ${l.title}`).includes(q)
    );
    if (matchedLessons.length === 0) continue;

    const details = document.createElement("details");
    details.className = "sec-group";
    const containsActive = matchedLessons.some((l) => l.id === state.activeLessonId);
    details.open = Boolean(q || containsActive || (data.sections || []).indexOf(sec) === 0);

    const summary = document.createElement("summary");
    summary.textContent = sec.title;
    details.appendChild(summary);

    const ul = document.createElement("ul");
    ul.className = "sec-lessons";
    for (const l of matchedLessons) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      const isDone = Boolean(state.persist.doneLessons[l.id]);
      btn.className = `lesson-btn${l.id === state.activeLessonId ? " is-active" : ""}${isDone ? " is-done" : ""}`;

      const nameSpan = document.createElement("span");
      nameSpan.textContent = l.title;
      btn.appendChild(nameSpan);

      if (l.is_exercise) {
        const badge = document.createElement("span");
        badge.className = "lesson-badge";
        badge.textContent = l.question_count ? `${l.question_count} câu` : "Quiz";
        btn.appendChild(badge);
      } else {
        const dot = document.createElement("span");
        dot.className = "lesson-status-dot";
        dot.textContent = isDone ? "✓" : "○";
        btn.appendChild(dot);
      }

      btn.addEventListener("click", () => {
        renderLesson(l.id);
        closeSidebarMobile();
      });
      li.appendChild(btn);
      ul.appendChild(li);
    }
    details.appendChild(ul);
    els.curriculumTree.appendChild(details);
  }
}

function renderLesson(lessonId) {
  const idx = state.activeFlatLessons.findIndex((x) => x.lesson.id === lessonId);
  if (idx === -1) return;

  const { section, lesson } = state.activeFlatLessons[idx];
  state.activeLessonId = lesson.id;
  state.persist.lastLesson[state.activeCourseKey] = lesson.id;
  savePersist();

  els.toolbarCrumb.textContent = `${state.activeCourseData.title} / ${section.title}`;
  els.lessonKicker.textContent = section.title;
  els.lessonTitle.textContent = lesson.title;

  // Update mark-done button
  const isDone = Boolean(state.persist.doneLessons[lesson.id]);
  els.btnDrawFortune.hidden = Boolean(lesson.is_exercise);
  els.btnMarkDone.hidden = Boolean(lesson.is_exercise);
  els.btnMarkDone.classList.toggle("is-done", isDone);
  els.markDoneLabel.textContent = isDone ? "Đã ôn ✓" : "Đánh dấu đã ôn";

  // Content or exercise card
  els.lessonBody.innerHTML = "";
  els.lessonToc.hidden = true;
  els.lessonTocList.innerHTML = "";

  if (lesson.is_exercise) {
    const card = document.createElement("div");
    card.className = "exercise-card";
    const h = document.createElement("h3");
    h.textContent = `Bài trắc nghiệm (${lesson.question_count || 0} câu)`;
    const p = document.createElement("p");
    p.textContent =
      "Mục này hiện chỉ lưu thông tin metadata để bảo toàn giới hạn 6 lượt làm bài trên Onthiez (dữ liệu câu hỏi không tự mở khi xuất lý thuyết).";
    card.append(h, p);
    if (lesson.source_url) {
      const a = document.createElement("a");
      a.className = "btn-primary";
      a.href = lesson.source_url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "Mở bài trắc nghiệm trên Onthiez ↗";
      card.appendChild(a);
    }
    els.lessonBody.appendChild(card);
  } else {
    const frag = sanitizeContentHtml(lesson.content_html || "");
    els.lessonBody.appendChild(frag);

    // Wire image lightbox
    const imgs = Array.from(els.lessonBody.querySelectorAll("img"));
    state.lightboxImages = imgs.map((im) => ({ src: im.getAttribute("src"), alt: im.getAttribute("alt") || "" }));
    imgs.forEach((img, i) => {
      img.addEventListener("click", () => openLightbox(i));
      img.addEventListener("error", () => {
        img.alt = `${img.alt} (không tải được ảnh: ${img.getAttribute("src")})`;
      });
    });

    // Generate quick ToC for lessons with >= 3 headings
    const headings = Array.from(els.lessonBody.querySelectorAll("h1, h2, h3, h4"));
    if (headings.length >= 3) {
      headings.forEach((h, i) => {
        const hid = `sec-h-${i}`;
        h.id = hid;
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${hid}`;
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        els.lessonTocList.appendChild(li);
      });
      els.lessonToc.hidden = false;
    }
  }

  // Prev / next buttons
  const prev = state.activeFlatLessons[idx - 1];
  const next = state.activeFlatLessons[idx + 1];
  els.btnPrevLesson.disabled = !prev;
  els.btnPrevLesson.onclick = prev ? () => renderLesson(prev.lesson.id) : null;
  els.btnNextLesson.disabled = !next;
  els.btnNextLesson.onclick = next ? () => renderLesson(next.lesson.id) : null;

  renderSidebarTree();
  window.scrollTo({ top: 0, behavior: "smooth" });
  try {
    history.replaceState(null, "", `#/course/${encodeURIComponent(state.activeCourseKey)}/lesson/${lesson.id}`);
  } catch {}
}

function applyPaperSettings() {
  const isDark = state.persist.paperMode === "dark";
  els.scrollSheet.classList.toggle("paper-dark", isDark);
  els.scrollSheet.classList.toggle("paper-light", !isDark);
  els.paperModeLabel.textContent = isDark ? "Giấy Dó" : "Nền Đêm";
  els.scrollSheet.style.setProperty("--reader-font-size", `${state.persist.fontSize}px`);
}

function closeSidebarMobile() {
  els.readerSidebar.classList.remove("is-open");
  els.sidebarBackdrop.hidden = true;
}

/* ==================== Lesson Fortune Draw (Gieo quẻ ôn bài) ==================== */
function getActiveLessonPair() {
  return state.activeFlatLessons.find((x) => x.lesson.id === state.activeLessonId) || null;
}

function getLessonQuestionPool(lesson) {
  const cacheKey = `${state.activeCourseKey}:${lesson.id}`;
  if (state.lessonQuestionCache.has(cacheKey)) {
    return state.lessonQuestionCache.get(cacheKey);
  }
  let defPool = state.courseDefPoolCache.get(state.activeCourseKey);
  if (!defPool) {
    defPool = buildCourseDefPool(state.activeCourseData);
    state.courseDefPoolCache.set(state.activeCourseKey, defPool);
  }
  const questions = extractLessonQuestions(lesson, state.activeCourseData, defPool);
  state.lessonQuestionCache.set(cacheKey, questions);
  return questions;
}

function updateDrawStreakPill() {
  els.drawStreakPill.textContent = `Chuỗi đúng: ${state.persist.quizStreak} (tốt nhất: ${state.persist.quizBestStreak})`;
}

function recordQuizOutcome(isCorrect) {
  if (state.drawAnswered) return;
  state.drawAnswered = true;
  state.persist.quizAnswered += 1;
  if (isCorrect) {
    state.persist.quizCorrect += 1;
    state.persist.quizStreak += 1;
    if (state.persist.quizStreak > state.persist.quizBestStreak) {
      state.persist.quizBestStreak = state.persist.quizStreak;
    }
  } else {
    state.persist.quizStreak = 0;
  }
  savePersist();
  updateDrawStreakPill();
}

function showDrawFeedback(isCorrect, title, explanation, excerpt) {
  els.drawFeedback.hidden = false;
  els.drawFeedback.classList.toggle("is-wrong", !isCorrect);
  els.drawFeedbackTitle.textContent = title;
  els.drawFeedbackExp.textContent = explanation || "";
  if (excerpt) {
    els.drawExcerpt.hidden = false;
    els.drawExcerpt.textContent = `Trích từ bài học: “${excerpt}”`;
  } else {
    els.drawExcerpt.hidden = true;
  }
}

function renderDrawnCard(draw, lesson, seenSet) {
  const { stickNumber, meta, question, poolSize } = draw;
  const numLabel = `#${String(stickNumber).padStart(2, "0")}`;
  els.drawnStickNum.textContent = numLabel;
  els.drawStickBadge.textContent = `Quẻ số ${numLabel}`;
  els.drawTierBadge.textContent = `${meta.tier} · ${meta.badge}`;
  els.drawQtypeBadge.textContent = question.label;
  els.drawPoeticLine.textContent = meta.line;
  els.drawSourceLabel.textContent = `Nguồn: ${state.activeCourseData.title} — ${lesson.title}`;
  els.drawQuestionPrompt.textContent = question.prompt;

  els.drawFeedback.hidden = true;
  els.drawOptions.innerHTML = "";
  els.drawOptions.hidden = true;
  els.drawOptions.classList.remove("is-tf");
  els.drawFlashcardBox.hidden = true;
  els.drawRevealBody.hidden = true;
  els.drawSelfRate.hidden = false;
  els.btnRevealAnswer.hidden = false;
  state.drawAnswered = false;

  if (question.type === "tf") {
    els.drawOptions.hidden = false;
    els.drawOptions.classList.add("is-tf");
    [
      { label: "Đúng", val: true },
      { label: "Sai", val: false },
    ].forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "draw-opt-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        if (state.drawAnswered) return;
        const ok = opt.val === question.correctAnswer;
        Array.from(els.drawOptions.querySelectorAll("button")).forEach((b, bi) => {
          const bv = bi === 0;
          b.disabled = true;
          if (bv === question.correctAnswer) b.classList.add("is-correct");
          else if (bv === opt.val && !ok) b.classList.add("is-wrong");
        });
        recordQuizOutcome(ok);
        if (ok) playTempleBell();
        showDrawFeedback(
          ok,
          ok ? "Chuẩn xác! Quẻ này ứng nghiệm rồi." : `Chưa đúng — đáp án đúng là "${question.correctAnswer ? "Đúng" : "Sai"}".`,
          question.explanation,
          question.sourceExcerpt
        );
      });
      els.drawOptions.appendChild(btn);
    });
  } else if (question.type === "mcq") {
    els.drawOptions.hidden = false;
    const keys = ["A", "B", "C", "D"];
    question.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "draw-opt-btn";
      const kSpan = document.createElement("span");
      kSpan.className = "draw-opt-key";
      kSpan.textContent = keys[idx] || String(idx + 1);
      const tSpan = document.createElement("span");
      tSpan.textContent = opt.text;
      btn.append(kSpan, tSpan);
      btn.addEventListener("click", () => {
        if (state.drawAnswered) return;
        const ok = idx === question.correctIndex;
        Array.from(els.drawOptions.querySelectorAll("button")).forEach((b, bi) => {
          b.disabled = true;
          if (bi === question.correctIndex) b.classList.add("is-correct");
          else if (bi === idx && !ok) b.classList.add("is-wrong");
        });
        recordQuizOutcome(ok);
        if (ok) playTempleBell();
        showDrawFeedback(
          ok,
          ok ? `Đúng rồi! Đáp án ${keys[question.correctIndex]}.` : `Chưa trúng — đáp án đúng là ${keys[question.correctIndex]}.`,
          question.explanation,
          question.sourceExcerpt
        );
      });
      els.drawOptions.appendChild(btn);
    });
  } else {
    els.drawFlashcardBox.hidden = false;
    els.drawRevealText.textContent = question.revealAnswer || question.explanation || "";
  }

  const remaining = Math.max(0, poolSize - seenSet.size);
  els.drawPoolNote.textContent =
    poolSize > 1
      ? remaining > 0
        ? `Bài này còn ${remaining}/${poolSize} quẻ câu hỏi chưa rút.`
        : `Đã rút hết ${poolSize}/${poolSize} quẻ — lần sau xoay vòng lại.`
      : "Bài này có 1 quẻ nhắc ôn.";

  const curIdx = state.activeFlatLessons.findIndex((x) => x.lesson.id === lesson.id);
  const nextPair = state.activeFlatLessons[curIdx + 1];
  els.btnDrawNextLesson.hidden = !nextPair;
  els.btnDrawNextLesson.onclick = nextPair
    ? () => {
        els.drawModal.hidden = true;
        renderLesson(nextPair.lesson.id);
      }
    : null;

  els.drawCard.hidden = false;
}

async function openLessonFortuneDraw() {
  if (state.isDrawingStick) return;
  const pair = getActiveLessonPair();
  if (!pair || pair.lesson.is_exercise) {
    showToast("Chọn một bài lý thuyết để gieo quẻ ôn lại.");
    return;
  }
  const { lesson } = pair;
  const pool = getLessonQuestionPool(lesson);
  if (!state.seenDrawIds.has(lesson.id)) state.seenDrawIds.set(lesson.id, new Set());
  const seenSet = state.seenDrawIds.get(lesson.id);

  const draw = drawFortuneQuestion(pool, seenSet);
  if (draw.resetCycle) seenSet.clear();
  seenSet.add(draw.question.id);
  state.currentDraw = draw;

  state.isDrawingStick = true;
  updateDrawStreakPill();
  els.drawModal.hidden = false;
  els.drawCard.hidden = true;
  els.shakerWrap.classList.remove("is-shaking", "is-drawn");
  void els.shakerWrap.offsetWidth;
  els.shakerWrap.classList.add("is-shaking");
  els.shakerHint.textContent = "Đang lắc ống xăm xin quẻ ôn bài...";
  els.btnDrawAnother.disabled = true;
  playTubeRattle();

  await wait(940);
  els.shakerWrap.classList.remove("is-shaking");
  els.shakerWrap.classList.add("is-drawn");
  els.shakerHint.textContent = `Rút trúng quẻ số #${String(draw.stickNumber).padStart(2, "0")} — bấm ống xăm để lắc lại.`;
  playStickTap();

  renderDrawnCard(draw, lesson, seenSet);
  els.btnDrawAnother.disabled = false;
  state.isDrawingStick = false;
}

/* ==================== Global Search (Ctrl+K) ==================== */
async function openSearchModal() {
  els.searchModal.hidden = false;
  els.globalSearchInput.focus();
  els.globalSearchMeta.textContent = "Đang nạp chỉ mục tìm kiếm...";
  try {
    const idx = await ensureSearchIndex();
    els.globalSearchMeta.textContent = `Sẵn sàng tìm trong ${idx.length} bài lý thuyết của ${state.catalog.length} môn.`;
    runGlobalSearch();
  } catch (err) {
    els.globalSearchMeta.textContent = `Không tải được search_index.json: ${err.message}`;
  }
}

function buildHighlightedSnippet(text, rawQuery) {
  const src = String(text || "");
  const qFold = foldVi(rawQuery.trim());
  const frag = document.createDocumentFragment();
  if (!qFold) {
    frag.appendChild(document.createTextNode(src.slice(0, 160)));
    return frag;
  }
  const srcFold = foldVi(src);
  const pos = srcFold.indexOf(qFold);
  if (pos === -1) {
    frag.appendChild(document.createTextNode(src.slice(0, 160)));
    return frag;
  }
  const start = Math.max(0, pos - 48);
  const end = Math.min(src.length, pos + qFold.length + 110);
  if (start > 0) frag.appendChild(document.createTextNode("…"));
  frag.appendChild(document.createTextNode(src.slice(start, pos)));
  const mark = document.createElement("mark");
  mark.textContent = src.slice(pos, pos + qFold.length);
  frag.appendChild(mark);
  frag.appendChild(document.createTextNode(src.slice(pos + qFold.length, end)));
  if (end < src.length) frag.appendChild(document.createTextNode("…"));
  return frag;
}

function runGlobalSearch() {
  if (!state.searchIndex) return;
  const rawQ = els.globalSearchInput.value.trim();
  const q = foldVi(rawQ);
  els.globalSearchResults.innerHTML = "";

  const hits = [];
  for (const item of state.searchIndex) {
    if (!q) {
      hits.push({ item, score: 1 });
      if (hits.length >= 12) break;
      continue;
    }
    const inTitle = item._hayTitle.includes(q);
    const inBody = item._hayBody.includes(q);
    if (inTitle || inBody) {
      hits.push({ item, score: inTitle ? 2 : 1 });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  const shown = hits.slice(0, 30);
  els.globalSearchMeta.textContent = q
    ? `Tìm thấy ${hits.length} kết quả (hiển thị ${shown.length}).`
    : `Đang có ${state.searchIndex.length} bài trong kho — gợi ý nhanh:`;

  for (const { item } of shown) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-result-btn";
    btn.innerHTML = `<div class="sr-meta"></div><div class="sr-title"></div><div class="sr-snippet"></div>`;
    btn.querySelector(".sr-meta").textContent = `${item.course_title} · ${item.section_title}`;
    btn.querySelector(".sr-title").textContent = item.title;
    btn.querySelector(".sr-snippet").appendChild(buildHighlightedSnippet(item.body_text || item.snippet, rawQ));
    btn.addEventListener("click", () => {
      els.searchModal.hidden = true;
      openReaderCourse(item.course_key, item.lesson_id);
    });
    li.appendChild(btn);
    els.globalSearchResults.appendChild(li);
  }
}

/* ==================== History Modal ==================== */
function openHistoryModal() {
  const totalDone = Object.values(state.persist.doneLessons).filter(Boolean).length;
  const acc =
    state.persist.quizAnswered > 0
      ? ` (${Math.round((state.persist.quizCorrect / state.persist.quizAnswered) * 100)}%)`
      : "";
  els.historyStats.innerHTML = `
    <span>Đã thắp: <strong style="color:var(--gold-bright)">${state.persist.incenseTotal}</strong> nén hương</span>
    <span>· Thỉnh sớ: <strong style="color:var(--gold-bright)">${state.persist.blessed.length}</strong></span>
    <span>· Đã ôn: <strong style="color:var(--gold-bright)">${totalDone}</strong> bài</span>
    <span>· Gieo quẻ đúng: <strong style="color:var(--gold-bright)">${state.persist.quizCorrect}/${state.persist.quizAnswered}</strong>${acc}</span>
  `;
  els.historyList.innerHTML = "";
  if (state.persist.blessed.length === 0) {
    els.historyList.innerHTML = `<p style="color:var(--text-muted);text-align:center;">Chưa có lượt thắp hương nào trên máy này.</p>`;
  } else {
    for (const b of state.persist.blessed) {
      const div = document.createElement("div");
      div.className = "history-item";
      const when = new Date(b.at).toLocaleString("vi-VN");
      div.innerHTML = `
        <div class="history-item-top">
          <span class="history-item-title"></span>
          <button type="button" class="btn-link btn-sm">Mở môn</button>
        </div>
        <div class="history-item-meta"></div>
      `;
      div.querySelector(".history-item-title").textContent = b.courseTitle;
      div.querySelector(".history-item-meta").textContent = `${b.tier} · ${when}${b.wish ? ` · "${b.wish}"` : ""}`;
      div.querySelector("button").addEventListener("click", () => {
        els.historyModal.hidden = true;
        openReaderCourse(b.courseKey);
      });
      els.historyList.appendChild(div);
    }
  }
  els.historyModal.hidden = false;
}

/* ==================== Lightbox ==================== */
function openLightbox(index) {
  if (!state.lightboxImages.length) return;
  state.lightboxIndex = (index + state.lightboxImages.length) % state.lightboxImages.length;
  const img = state.lightboxImages[state.lightboxIndex];
  els.lightboxImg.src = img.src;
  els.lightboxImg.alt = img.alt;
  els.lightboxCaption.textContent = `${state.lightboxIndex + 1}/${state.lightboxImages.length} — ${img.alt}`;
  const multi = state.lightboxImages.length > 1;
  els.btnLbPrev.hidden = !multi;
  els.btnLbNext.hidden = !multi;
  els.lightbox.hidden = false;
}

/* ==================== Event Wiring ==================== */
function bindEvents() {
  els.btnHome.addEventListener("click", showTempleView);
  els.btnBackAltar.addEventListener("click", showTempleView);
  els.btnReloadCatalog.addEventListener("click", () => loadCatalog(true));

  els.btnSound.addEventListener("click", () => {
    state.persist.soundEnabled = !state.persist.soundEnabled;
    savePersist();
    renderHeaderAndStats();
    showToast(state.persist.soundEnabled ? "Đã bật tiếng chuông chùa." : "Đã tắt âm thanh.");
  });

  els.btnLightIncense.addEventListener("click", runFullIncenseRitual);
  els.stickButtons.forEach((btn, i) => {
    btn.addEventListener("click", () => lightSingleStick(i));
  });

  els.btnRandomCourse.addEventListener("click", () => {
    if (!state.catalog.length) return;
    const pool = state.catalog.filter((c) => c.course_key !== state.selectedCourseKey);
    const pick = (pool.length ? pool : state.catalog)[Math.floor(Math.random() * (pool.length || state.catalog.length))];
    state.selectedCourseKey = pick.course_key;
    state.litSticks = [false, false, false];
    renderOfferingAltar();
    renderCourseGrid();
    els.ritualStatus.textContent = `Quẻ chọn môn "${pick.title}" — bấm "Thắp hương & Nhận tài liệu"!`;
    playStickTap();
  });

  els.btnSkipRitual.addEventListener("click", () => {
    if (state.selectedCourseKey) openReaderCourse(state.selectedCourseKey);
  });

  els.courseFilterInput.addEventListener("input", renderCourseGrid);
  els.lessonFilterInput.addEventListener("input", renderSidebarTree);

  els.btnToggleSidebar.addEventListener("click", () => {
    const opening = !els.readerSidebar.classList.contains("is-open");
    els.readerSidebar.classList.toggle("is-open", opening);
    els.sidebarBackdrop.hidden = !opening;
  });
  els.sidebarBackdrop.addEventListener("click", closeSidebarMobile);

  els.btnDrawFortune.addEventListener("click", openLessonFortuneDraw);
  els.shakerWrap.addEventListener("click", openLessonFortuneDraw);
  els.btnDrawAnother.addEventListener("click", openLessonFortuneDraw);
  els.btnCloseDraw.addEventListener("click", () => (els.drawModal.hidden = true));
  els.btnRevealAnswer.addEventListener("click", () => {
    els.btnRevealAnswer.hidden = true;
    els.drawRevealBody.hidden = false;
  });
  els.btnRateGood.addEventListener("click", () => {
    if (!state.currentDraw) return;
    els.drawSelfRate.hidden = true;
    recordQuizOutcome(true);
    playTempleBell();
    showDrawFeedback(
      true,
      "Ghi nhận đã nhớ — giữ vững phong độ!",
      state.currentDraw.question.explanation,
      state.currentDraw.question.sourceExcerpt
    );
  });
  els.btnRateAgain.addEventListener("click", () => {
    if (!state.currentDraw) return;
    els.drawSelfRate.hidden = true;
    recordQuizOutcome(false);
    showDrawFeedback(
      false,
      "Đã đánh dấu cần ôn lại — thử lắc rút lại sau nhé!",
      state.currentDraw.question.explanation,
      state.currentDraw.question.sourceExcerpt
    );
  });

  els.btnMarkDone.addEventListener("click", () => {
    if (state.activeLessonId === null) return;
    const wasDone = Boolean(state.persist.doneLessons[state.activeLessonId]);
    if (wasDone) {
      delete state.persist.doneLessons[state.activeLessonId];
    } else {
      state.persist.doneLessons[state.activeLessonId] = true;
    }
    savePersist();
    const isDone = Boolean(state.persist.doneLessons[state.activeLessonId]);
    els.btnMarkDone.classList.toggle("is-done", isDone);
    els.markDoneLabel.textContent = isDone ? "Đã ôn ✓" : "Đánh dấu đã ôn";
    renderSidebarTree();
    renderCourseGrid();
    // Auto-draw a review fortune stick when finishing a lesson!
    if (!wasDone && isDone) {
      openLessonFortuneDraw();
    }
  });

  els.btnFontDec.addEventListener("click", () => {
    state.persist.fontSize = Math.max(13, state.persist.fontSize - 1);
    savePersist();
    applyPaperSettings();
  });
  els.btnFontInc.addEventListener("click", () => {
    state.persist.fontSize = Math.min(22, state.persist.fontSize + 1);
    savePersist();
    applyPaperSettings();
  });
  els.btnPaperMode.addEventListener("click", () => {
    state.persist.paperMode = state.persist.paperMode === "dark" ? "light" : "dark";
    savePersist();
    applyPaperSettings();
  });
  els.btnPrint.addEventListener("click", () => window.print());

  els.btnViewFortune.addEventListener("click", () => {
    const b = getLatestBlessing(state.activeCourseKey);
    if (b) showFortuneModal(b);
  });

  els.btnCloseFortune.addEventListener("click", () => (els.fortuneModal.hidden = true));
  els.btnStayAltar.addEventListener("click", () => (els.fortuneModal.hidden = true));
  els.btnOpenBlessedCourse.addEventListener("click", () => {
    els.fortuneModal.hidden = true;
    if (state.pendingFortuneCourseKey) openReaderCourse(state.pendingFortuneCourseKey);
  });

  els.btnGlobalSearch.addEventListener("click", openSearchModal);
  els.btnCloseSearch.addEventListener("click", () => (els.searchModal.hidden = true));
  els.globalSearchInput.addEventListener("input", runGlobalSearch);

  els.btnHistory.addEventListener("click", openHistoryModal);
  els.btnCloseHistory.addEventListener("click", () => (els.historyModal.hidden = true));
  els.btnClearHistory.addEventListener("click", () => {
    state.persist.incenseTotal = 0;
    state.persist.blessed = [];
    state.persist.doneLessons = {};
    state.persist.lastLesson = {};
    state.persist.quizAnswered = 0;
    state.persist.quizCorrect = 0;
    state.persist.quizStreak = 0;
    state.persist.quizBestStreak = 0;
    savePersist();
    renderHeaderAndStats();
    renderCourseGrid();
    openHistoryModal();
    showToast("Đã xóa lịch sử trên trình duyệt này.");
  });

  els.btnCloseLightbox.addEventListener("click", () => (els.lightbox.hidden = true));
  els.btnLbPrev.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  els.btnLbNext.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));

  // Backdrop click close for modals
  [els.fortuneModal, els.drawModal, els.searchModal, els.historyModal, els.lightbox].forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "Escape") {
      els.fortuneModal.hidden = true;
      els.drawModal.hidden = true;
      els.searchModal.hidden = true;
      els.historyModal.hidden = true;
      els.lightbox.hidden = true;
      closeSidebarMobile();
      return;
    }
    if (!els.lightbox.hidden) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    }
  });
}

/* ==================== Boot ==================== */
async function boot() {
  initAmbientCanvas();
  initSmokeCanvas();
  bindEvents();
  applyPaperSettings();
  await loadCatalog(false);

  // Note: allow toggling via clicking the altar's course card or opening reader directly.
  const hashMatch = location.hash.match(/^#\/course\/([^/]+)(?:\/lesson\/(\d+))?/);
  if (hashMatch) {
    const key = decodeURIComponent(hashMatch[1]);
    const lid = hashMatch[2] ? Number(hashMatch[2]) : null;
    if (getCourseByKey(key)) {
      openReaderCourse(key, lid);
    }
  }
}

boot();
