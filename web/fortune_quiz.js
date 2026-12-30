/**
 * Fortune-stick (Gieo quẻ) review question generator backed by REAL lesson content.
 * Zero invented facts: every prompt, answer, and explanation excerpt comes directly
 * from the active lesson (with same-course terms/definitions as MCQ distractors).
 * Pure ES module (no DOM required) so it can be unit-tested in Node.
 */

export const FORTUNE_TIERS = [
  { tier: "Thượng Thượng", badge: "ĐẠI CÁT", line: "Quẻ đẹp xuất hiện — câu này rất dễ chạm trúng ý tủ!" },
  { tier: "Thượng Cát", badge: "CÁT LÀNH", line: "Tâm sáng trí thông, nhắc lại 1 lần là nhớ dài tới lúc thi." },
  { tier: "Trung Thượng", badge: "HÀNH THÔNG", line: "Chốt chắc câu này để không mất điểm oan ở phần lý thuyết." },
  { tier: "Trung Bình", badge: "VỮNG TÂM", line: "Đọc kỹ từng chữ của quẻ — đề hay bẫy đúng chỗ này." },
  { tier: "Tiểu Cát", badge: "NHẮC NHỞ", line: "Thẻ xăm báo hiệu cần đảo lại ý cốt lõi của bài vừa học." },
];

const BAD_TERM_PREFIX =
  /^(?:thứ\s+(?:nhất|hai|ba|tư|năm|sáu|bảy)|một\s+(?:là|hãng|công\s+ty|doanh\s+nghiệp|ví\s+dụ)|hai\s+là|ba\s+là|bốn\s+là|có\s+\d+|biết\s+|giả\s+sử\s+|vậy\s+|ví\s+dụ|lưu\s+ý|chú\s+ý|ghi\s+chú|như\s+vậy|tóm\s+lại|kết\s+luận|do\s+đó|vì\s+vậy|tuy\s+nhiên|ngoài\s+ra|đồng\s+thời|trong\s+đó|ở\s+đây|đây|đó|này|nó|chúng|ta|bài\s+\d+|chương\s+\d+|phần\s+\d+|mục\s+\d+|câu\s+\d+|đúng|sai|trả\s+lời|lời\s+giải|đáp\s+án|đề\s+bài|bước\s+\d+|hình\s+\d+|bảng\s+\d+|theo\s+|khi\s+|nếu\s+|vì\s+|tuy\s+|dù\s+|cứ\s+|nhưng\s+|hoặc\s+|và\s+|có\s+thể\s+|một\s+số\s+|nhiều\s+|mọi\s+|tất\s+cả\s+|đặc\s+điểm|khái\s+niệm|phân\s+loại|vai\s+trò|ý\s+nghĩa|nội\s+dung|nguyên\s+nhân|kết\s+quả|mối\s+quan\s+hệ|sự\s+khác\s+nhau|yêu\s+cầu|điều\s+kiện|hình\s+thức|phương\s+pháp|cách\s+|nghĩa$)/i;

const BAD_TERM_SUFFIX =
  /(?:^|\s)(?:đều|vì|nó|họ|chúng|cũng|lại|luôn|vẫn|đã|sẽ|đang|không|chưa|chẳng|chỉ|chính|mới|rất|nên|tuy|dù|nếu|khi|mà|nhưng|hoặc|hay|của|là|như|với|tại|trong|cho|và|thì|có\s+thể|không\s+phải)$/i;

const CONTEXT_PREFIX_RE =
  /^(?:theo\s+[^,]+|về\s+[^,]+|nói\s+chung|mặt\s+khác|ngược\s+lại|tóm\s+lại|cụ\s+thể|ngoài\s+ra|đặc\s+biệt|trong\s+đó|ở\s+đây|như\s+vậy|do\s+đó|vì\s+vậy|tuy\s+nhiên|hiện\s+nay|trước\s+hết|thực\s+chất|bản\s+chất)\s*,\s*/i;

function foldKey(str) {
  return String(str || "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function cleanLine(line) {
  return String(line || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[-+•*–—·]\s*/, "")
    .trim();
}

function stripNumberPrefix(line) {
  return cleanLine(line).replace(/^(?:(?:câu|bài)\s*\d+\s*[:.)-]?\s*|\d+(?:\.\d+)*\s*[.):-]\s*|[a-zA-Z]\s*[.)]\s*)/i, "").trim();
}

function normalizeSentence(s) {
  return cleanLine(s)
    .replace(/^[.,;:!?]+/, "")
    .replace(/\.{2,}$/, ".")
    .trim();
}

function clipText(str, maxLen = 220) {
  const s = cleanLine(str);
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}

function deterministicShuffle(arr, seed = 1) {
  const out = arr.slice();
  let x = (seed >>> 0) || 1;
  const rand = () => {
    x = (x * 1664525 + 1013904223) >>> 0;
    return x / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function strHash(str) {
  let h = 2166136261;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function isGoodTerm(term) {
  const t = cleanLine(term).replace(/[:.,;!?]+$/, "").trim();
  if (t.length < 4 || t.length > 58) return false;
  if (t.split(/\s+/).length > 9) return false;
  if (BAD_TERM_PREFIX.test(t)) return false;
  if (BAD_TERM_SUFFIX.test(t)) return false;
  if (/[?=<>()[\]{},;]/.test(t)) return false;
  if (/\b(?:vì|bởi\s+vì|do\s+đó|mặc\s+dù|tuy\s+nhiên|tuy\s+rằng)\b/i.test(t)) return false;
  if (/^\d+(?:\s|$)/.test(t)) return false;
  // Reject bare lowercase sentence fragments like "hoá học" or "hiện tượng".
  if (!/^[A-ZÀ-Ỹ0-9]/.test(t)) return false;
  if (/^(?:những|các)\s+(?:người|vấn\s+đề|yếu\s+tố|nhân\s+tố|nội\s+dung|phạm\s+trù|quy\s+luật)/i.test(t)) return false;
  return true;
}

function isGoodDefinition(def) {
  const d = normalizeSentence(def).replace(/[:;,]+$/, "").trim();
  if (d.length < 22 || d.length > 260) return false;
  if (/\?/.test(d)) return false;
  if (/^(?:gì|như\s+thế\s+nào|bao\s+nhiêu|ai|đâu|khi\s+nào)\b/i.test(d)) return false;
  return true;
}

/**
 * Extract (term, definition, rawSentence) pairs from plain lesson text.
 */
export function extractDefinitions(text) {
  const lines = String(text || "").split(/\r?\n/);
  const seen = new Set();
  const defs = [];

  for (const raw of lines) {
    const cleaned = stripNumberPrefix(raw);
    if (cleaned.length < 30 || cleaned.length > 360) continue;
    if (cleaned.includes("?")) continue;

    // Match: "<Term> [:] là | được hiểu là | được định nghĩa là | chỉ | bao gồm <Definition>"
    const m = cleaned.match(
      /^([A-ZÀ-Ỹa-zà-ỹ0-9][^:;.?!]{2,64}?)\s*(?::\s*là|là|được\s+hiểu\s+là|được\s+định\s+nghĩa\s+là|được\s+gọi\s+là)\s+(.{22,260})$/
    );
    if (!m) continue;

    let term = cleanLine(m[1]).replace(/[:.,;!?]+$/, "").trim();
    // Strip only explicit introductory context clauses (not compound noun lists like "lý, hoá học").
    let strippedContext = false;
    while (CONTEXT_PREFIX_RE.test(term)) {
      term = term.replace(CONTEXT_PREFIX_RE, "").trim();
      strippedContext = true;
    }
    if (strippedContext && term) term = term[0].toUpperCase() + term.slice(1);
    if (term.includes(",")) continue;
    let def = normalizeSentence(m[2]);
    // Trim trailing second sentence if overly long.
    const sentEnd = def.match(/^(.{25,220}?[.!])(?:\s|$)/);
    if (sentEnd) def = sentEnd[1];

    if (!isGoodTerm(term) || !isGoodDefinition(def)) continue;
    // Reject tautologies where the definition starts by repeating the full term unchanged.
    const termFold = foldKey(term);
    const defFold = foldKey(def);
    if (seen.has(termFold) || defFold === termFold) continue;
    if (termFold.length < 4) continue;
    seen.add(termFold);
    defs.push({ term, def, raw: cleaned });
  }
  return defs;
}

/**
 * Extract real True/False statements followed immediately by "Đúng." / "Sai." (with optional explanation).
 */
export function extractTrueFalse(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((l) => cleanLine(l))
    .filter(Boolean);
  const items = [];
  const seen = new Set();

  for (let i = 0; i < lines.length - 1; i++) {
    const stmtRaw = lines[i];
    const ansRaw = lines[i + 1];

    // Next line must begin explicitly with Đúng or Sai as a verdict.
    const verdictMatch = ansRaw.match(/^(?:[-•*]\s*)?(?:đáp\s*án\s*[:=-]?\s*|nhận\s*định\s*(?:này\s*)?)?(đúng|sai)(?:\s*[.,;:!–—-]\s*|\s*$)(.*)$/i);
    if (!verdictMatch) continue;

    const stmt = stripNumberPrefix(stmtRaw);
    if (stmt.length < 18 || stmt.length > 260) continue;
    if (stmt.includes("?")) continue;
    if (/^(?:đúng|sai|lời\s+giải|đáp\s+án|câu\s+hỏi\s+đúng\s+sai|nhận\s+định\s+sau)/i.test(stmt)) continue;

    const isTrue = verdictMatch[1].toLowerCase() === "đúng";
    let explanation = cleanLine(verdictMatch[2]);
    // Avoid attaching unrelated next-question text if it's missing an explanation keyword.
    if (explanation.length < 4 && i + 2 < lines.length && /^(?:vì|giải\s*thích|do\b|bởi\s*vì|theo\b)/i.test(lines[i + 2])) {
      explanation = cleanLine(lines[i + 2]);
    }
    explanation = explanation.replace(/^(?:giải\s*thích\s*[:=-]?\s*|vì\s*[:=-]?\s*)/i, "").trim();

    const key = foldKey(stmt);
    if (seen.has(key)) continue;
    seen.add(key);

    items.push({
      id: `tf-${strHash(key)}`,
      type: "tf",
      label: "Đúng / Sai từ đề thi",
      prompt: stmt,
      correctAnswer: isTrue,
      explanation: explanation ? `Vì ${explanation}` : `Đáp án ghi trong bài: ${isTrue ? "Đúng" : "Sai"}.`,
      sourceExcerpt: `${stmt} → ${isTrue ? "Đúng" : "Sai"}${explanation ? `. ${clipText(explanation, 180)}` : "."}`,
    });
  }
  return items;
}

/**
 * Extract clean fill-in-the-blank questions using strong terms/years/numbers in real sentences.
 */
export function extractCloze(lesson) {
  const html = String(lesson?.content_html || "");
  const text = String(lesson?.content_text || "");
  const lines = text.split(/\r?\n/).map(cleanLine).filter((l) => l.length >= 42 && l.length <= 210);
  const items = [];
  const seen = new Set();

  // Candidate key phrases from <strong>/<b> tags (when short and clean)
  const boldCandidates = [];
  const boldSeen = new Set();
  for (const m of html.matchAll(/<(?:strong|b)[^>]*>([^<]{4,36})<\/(?:strong|b)>/gi)) {
    const raw = m[1]
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[:.,;!?]+$/, "");
    if (!isGoodTerm(raw)) continue;
    const fk = foldKey(raw);
    if (boldSeen.has(fk)) continue;
    boldSeen.add(fk);
    boldCandidates.push(raw);
  }

  for (const rawLine of lines) {
    if (items.length >= 8) break;
    const sent = stripNumberPrefix(rawLine);
    if (sent.length < 40 || sent.length > 200) continue;
    if (sent.includes("?") || /^(?:đáp\s+án|lời\s+giải|đúng|sai|ví\s+dụ)/i.test(sent)) continue;

    // Prefer blanking a bold phrase that sits inside this sentence.
    let target = boldCandidates.find((b) => {
      const idx = sent.indexOf(b);
      return idx > 4 && idx + b.length < sent.length - 3;
    });

    // Otherwise try a 4-digit year (history/law/economics) if present.
    if (!target) {
      const ym = sent.match(/\b(1[89]\d{2}|20[0-2]\d)\b/);
      if (ym) target = ym[1];
    }
    if (!target) continue;

    const blanked = sent.replace(target, "______");
    if (blanked === sent) continue;
    const key = foldKey(blanked);
    if (seen.has(key)) continue;
    seen.add(key);

    items.push({
      id: `cloze-${strHash(key)}`,
      type: "flashcard",
      label: "Điền khuyết nhớ nhanh",
      prompt: `Điền từ / mốc còn thiếu trong câu sau:\n“${blanked}”`,
      revealAnswer: target,
      explanation: sent,
      sourceExcerpt: sent,
    });
  }
  return items;
}

/**
 * Extract math/essay practice problems (e.g., Giải tích: "Bài 1: Tính đạo hàm riêng...").
 */
export function extractPracticePrompts(text) {
  const lines = String(text || "").split(/\r?\n/).map(cleanLine).filter(Boolean);
  const items = [];
  const seen = new Set();

  for (const line of lines) {
    if (items.length >= 6) break;
    const m = line.match(/^(?:bài|câu)\s*\d+\s*[:.)]\s*(.{18,220})$/i);
    if (!m) continue;
    const q = cleanLine(m[1]);
    if (/^(?:tổng\s+hợp|phân\s+loại|lý\s+thuyết|chương\s+\d)/i.test(q)) continue;
    const fk = foldKey(q);
    if (seen.has(fk)) continue;
    seen.add(fk);
    items.push({
      id: `prac-${strHash(fk)}`,
      type: "flashcard",
      label: "Câu hỏi tự kiểm tra",
      prompt: line,
      revealAnswer: "Hãy tự phác thảo sườn ý / hướng giải trong đầu, rồi đối chiếu lại với lời giải ngay trong bài học.",
      explanation: "Câu hỏi trích nguyên văn từ bài vừa đọc.",
      sourceExcerpt: line,
    });
  }
  return items;
}

/**
 * Collect definition pool from the entire course for plausible MCQ distractors.
 */
export function buildCourseDefPool(courseData) {
  const pool = [];
  const seen = new Set();
  for (const sec of courseData?.sections || []) {
    for (const l of sec.lessons || []) {
      if (l.is_exercise) continue;
      for (const d of extractDefinitions(l.content_text || "")) {
        const fk = foldKey(d.term);
        if (seen.has(fk)) continue;
        seen.add(fk);
        pool.push({ ...d, lessonId: l.id });
      }
    }
  }
  return pool;
}

/**
 * Main entry: generate an ordered-diverse pool of real review questions for one lesson.
 */
export function extractLessonQuestions(lesson, courseData, courseDefPool = null) {
  const text = String(lesson?.content_text || "");
  const questions = [];

  // 1. Real True/False + explanations (highest fidelity)
  const tfItems = extractTrueFalse(text);
  questions.push(...tfItems.slice(0, 12));

  // 2. Real definitions -> Multiple-choice (term <-> definition)
  const lessonDefs = extractDefinitions(text);
  const pool = courseDefPool || buildCourseDefPool(courseData);
  if (lessonDefs.length >= 1) {
    lessonDefs.slice(0, 10).forEach((d, idx) => {
      const targetFold = foldKey(d.term);
      const otherDefs = pool.filter(
        (x) => foldKey(x.term) !== targetFold && foldKey(x.def) !== foldKey(d.def)
      );
      if (otherDefs.length >= 3) {
        const seed = strHash(`${lesson.id}:${d.term}`);
        const distractors = deterministicShuffle(otherDefs, seed).slice(0, 3);
        // Alternate between "What term matches this definition?" and "What is <term>?"
        if (idx % 2 === 0) {
          const options = deterministicShuffle(
            [
              { text: d.term, isCorrect: true },
              ...distractors.map((x) => ({ text: x.term, isCorrect: false })),
            ],
            seed + 7
          );
          questions.push({
            id: `mcq-term-${seed}`,
            type: "mcq",
            label: "Trắc nghiệm khái niệm",
            prompt: `Khái niệm nào sau đây được định nghĩa là:\n“${clipText(d.def, 210)}”?`,
            options,
            correctIndex: options.findIndex((o) => o.isCorrect),
            explanation: `${d.term} là ${d.def}`,
            sourceExcerpt: clipText(d.raw, 240),
          });
        } else {
          const options = deterministicShuffle(
            [
              { text: clipText(d.def, 150), isCorrect: true },
              ...distractors.map((x) => ({ text: clipText(x.def, 150), isCorrect: false })),
            ],
            seed + 13
          );
          questions.push({
            id: `mcq-def-${seed}`,
            type: "mcq",
            label: "Trắc nghiệm định nghĩa",
            prompt: `Theo bài học, “${d.term}” là gì?`,
            options,
            correctIndex: options.findIndex((o) => o.isCorrect),
            explanation: `${d.term} là ${d.def}`,
            sourceExcerpt: clipText(d.raw, 240),
          });
        }
      } else {
        // Fallback flashcard if course lacks enough distractors
        questions.push({
          id: `fc-def-${strHash(d.term)}`,
          type: "flashcard",
          label: "Ôn khái niệm",
          prompt: `“${d.term}” được hiểu như thế nào theo bài vừa học?`,
          revealAnswer: d.def,
          explanation: d.raw,
          sourceExcerpt: clipText(d.raw, 240),
        });
      }
    });
  }

  // 3. Practice / essay prompts from exam/exercise text lessons
  const pracItems = extractPracticePrompts(text);
  for (const p of pracItems) {
    if (questions.length >= 26) break;
    questions.push(p);
  }

  // 4. Fill-in-the-blank flashcards for extra variety (especially history/law/short lessons)
  const clozeItems = extractCloze(lesson);
  for (const c of clozeItems) {
    if (questions.length >= 30) break;
    questions.push(c);
  }

  // 5. Image-heavy / minimal-text lesson fallback (always give at least 1 honest fortune question!)
  if (questions.length === 0) {
    const imgCount = Array.isArray(lesson?.images) ? lesson.images.length : 0;
    const summaryLine = text
      .split(/\r?\n/)
      .map(cleanLine)
      .find((l) => l.length >= 25);
    if (imgCount > 0) {
      questions.push({
        id: `img-fc-${lesson.id}`,
        type: "flashcard",
        label: "Ôn sơ đồ trọng tâm",
        prompt: `Bài “${lesson?.title || ""}” có ${imgCount} sơ đồ / hình ảnh. Không nhìn màn hình, bạn có nhớ được các nhánh ý chính của sơ đồ vừa xem không?`,
        revealAnswer: summaryLine
          ? `Gợi ý đầu bài: ${clipText(summaryLine, 200)} — mở lại ảnh trong bài để tự đối chiếu từng nhánh.`
          : "Hãy bấm vào ảnh trong bài học để phóng to và đối chiếu lại các ý chính.",
        explanation: "Bài này lưu trọng tâm ở dạng hình ảnh / mindmap nên quẻ chuyển sang chế độ tự gợi nhớ.",
        sourceExcerpt: summaryLine ? clipText(summaryLine, 220) : `${imgCount} hình minh họa trong bài.`,
      });
    } else if (summaryLine) {
      questions.push({
        id: `sum-fc-${lesson.id}`,
        type: "flashcard",
        label: "Tự gợi nhớ ý chính",
        prompt: `Hãy tóm tắt ngắn gọn nội dung trọng tâm của bài “${lesson?.title || ""}” trong 1–2 câu!`,
        revealAnswer: clipText(summaryLine, 220),
        explanation: "Đối chiếu với toàn văn bài học ngay bên dưới.",
        sourceExcerpt: clipText(summaryLine, 220),
      });
    } else {
      questions.push({
        id: `empty-fc-${lesson.id}`,
        type: "flashcard",
        label: "Quẻ nhắc ôn",
        prompt: `Bài “${lesson?.title || ""}” chưa có văn bản để trích câu hỏi tự động. Bạn muốn tự điểm lại tên chương và sang bài tiếp theo chứ?`,
        revealAnswer: "Dùng mục lục bên trái để ôn tiếp chương kế tiếp.",
        explanation: "Nguồn dữ liệu bài này không chứa đoạn lý thuyết dạng chữ.",
        sourceExcerpt: "",
      });
    }
  }

  return questions;
}

/**
 * Pick a random fortune stick (1..64) and a non-repeating question from the lesson pool.
 */
export function drawFortuneQuestion(pool, seenIds = new Set()) {
  const safePool = Array.isArray(pool) && pool.length > 0 ? pool : [];
  let candidates = safePool.filter((q) => !seenIds.has(q.id));
  let resetCycle = false;
  if (candidates.length === 0) {
    candidates = safePool;
    resetCycle = true;
  }
  const interactive = candidates.filter((q) => q.type === "tf" || q.type === "mcq");
  const drawPool = interactive.length > 0 ? interactive : candidates;
  const question = drawPool[Math.floor(Math.random() * drawPool.length)];
  const stickNumber = 1 + Math.floor(Math.random() * 64);
  const meta = FORTUNE_TIERS[Math.floor(Math.random() * FORTUNE_TIERS.length)];
  return { stickNumber, meta, question, resetCycle, poolSize: safePool.length };
}
