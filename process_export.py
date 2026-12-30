#!/usr/bin/env python3
"""Normalize an exported onthiez_haui_raw.json into website-ready JSON, Markdown, HTML, and assets.

Pure Python 3.12 standard library (no third-party packages required).
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import mimetypes
import posixpath
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

DEFAULT_ORIGIN = "https://www.onthiez.com"
ALLOWED_DEFAULT_HOSTS = {"onthiez.com", "www.onthiez.com"}
MAX_ASSET_BYTES = 20 * 1024 * 1024
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
SKIP_SUBTREE_TAGS = {"script", "style", "noscript"}


def slugify_vi(value: str, fallback: str = "item", max_len: int = 72) -> str:
    text = (value or "").replace("đ", "d").replace("Đ", "d")
    text = unicodedata.normalize("NFD", text)
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    if not text:
        text = fallback
    return text[:max_len].strip("-") or fallback


def resolve_url(raw: str | None, base: str = DEFAULT_ORIGIN) -> str | None:
    if not raw:
        return None
    stripped = raw.strip()
    if not stripped or stripped.startswith(("#", "javascript:", "data:", "mailto:", "tel:")):
        return None
    return urllib.parse.urljoin(base, stripped)


def ensure_within(root: Path, candidate: Path) -> Path:
    root_resolved = root.resolve()
    cand_resolved = candidate.resolve()
    try:
        cand_resolved.relative_to(root_resolved)
    except ValueError as exc:
        raise ValueError(f"Path escapes output directory: {candidate}") from exc
    return cand_resolved


def atomic_write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(content, encoding="utf-8", newline="\n")
    tmp.replace(path)


def atomic_write_bytes(path: Path, content: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_bytes(content)
    tmp.replace(path)


class SanitizeAndRewriteHtml(HTMLParser):
    """Strip script/style/event handlers and rewrite media URLs to local paths when mapped."""

    def __init__(self, url_map: dict[str, str], base_url: str = DEFAULT_ORIGIN) -> None:
        super().__init__(convert_charrefs=False)
        self.url_map = url_map
        self.base_url = base_url
        self.out: list[str] = []
        self.skip_depth = 0
        self.found_images: list[str] = []
        self.found_links: list[str] = []
        self.found_media: list[str] = []

    def _rewrite_attr(self, tag: str, attr: str, value: str | None) -> str | None:
        if value is None:
            return None
        unescaped = html.unescape(value)
        if attr in {"src", "href"}:
            abs_url = resolve_url(unescaped, self.base_url)
            if attr == "src" and abs_url:
                if tag == "img" and abs_url not in self.found_images:
                    self.found_images.append(abs_url)
                elif tag in {"video", "audio", "source"} and abs_url not in self.found_media:
                    self.found_media.append(abs_url)
                return self.url_map.get(abs_url, abs_url)
            if attr == "href":
                if unescaped.strip().lower().startswith("javascript:"):
                    return None
                if abs_url and abs_url not in self.found_links:
                    self.found_links.append(abs_url)
                return abs_url if abs_url else unescaped
        return value

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        if t in SKIP_SUBTREE_TAGS:
            self.skip_depth += 1
            return
        if self.skip_depth:
            return
        parts = [f"<{t}"]
        for name, val in attrs:
            n = name.lower()
            if n.startswith("on") or n == "srcdoc":
                continue
            rewritten = self._rewrite_attr(t, n, val)
            if val is not None and rewritten is None:
                continue
            if rewritten is None:
                parts.append(f" {n}")
            else:
                parts.append(f' {n}="{html.escape(rewritten, quote=True)}"')
        parts.append(" />" if t in VOID_TAGS else ">")
        self.out.append("".join(parts))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in SKIP_SUBTREE_TAGS:
            if self.skip_depth > 0:
                self.skip_depth -= 1
            return
        if self.skip_depth or t in VOID_TAGS:
            return
        self.out.append(f"</{t}>")

    def handle_data(self, data: str) -> None:
        if not self.skip_depth:
            self.out.append(data)

    def handle_entityref(self, name: str) -> None:
        if not self.skip_depth:
            self.out.append(f"&{name};")

    def handle_charref(self, name: str) -> None:
        if not self.skip_depth:
            self.out.append(f"&#{name};")

    def get_html(self) -> str:
        return "".join(self.out).strip()


class HtmlToMarkdown(HTMLParser):
    """Lightweight HTML -> Markdown converter suited for lecture notes, tables, and lists."""

    def __init__(self, url_map: dict[str, str], base_url: str = DEFAULT_ORIGIN) -> None:
        super().__init__(convert_charrefs=True)
        self.url_map = url_map
        self.base_url = base_url
        self.out: list[str] = []
        self.skip_depth = 0
        self.list_stack: list[tuple[str, int]] = []
        self.in_pre = False
        self.in_link_href: str | None = None
        self.link_text: list[str] = []
        self.in_table = False
        self.table_rows: list[list[str]] = []
        self.current_row: list[str] | None = None
        self.current_cell: list[str] | None = None

    def _emit(self, text: str) -> None:
        if self.current_cell is not None:
            self.current_cell.append(text)
        elif self.in_link_href is not None:
            self.link_text.append(text)
        else:
            self.out.append(text)

    def _ensure_blank_line(self) -> None:
        if self.current_cell is not None:
            return
        tail = "".join(self.out[-4:])
        if not tail:
            return
        if tail.endswith("\n\n"):
            return
        if tail.endswith("\n"):
            self.out.append("\n")
        else:
            self.out.append("\n\n")

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        if t in SKIP_SUBTREE_TAGS:
            self.skip_depth += 1
            return
        if self.skip_depth:
            return

        if t in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._ensure_blank_line()
            self._emit("#" * int(t[1]) + " ")
        elif t == "p":
            self._ensure_blank_line()
        elif t == "br":
            self._emit(" " if self.current_cell is not None else "\n")
        elif t == "hr":
            self._ensure_blank_line()
            self._emit("---\n\n")
        elif t in {"strong", "b"}:
            self._emit("**")
        elif t in {"em", "i"}:
            self._emit("*")
        elif t == "code":
            if not self.in_pre:
                self._emit("`")
        elif t == "pre":
            self.in_pre = True
            self._ensure_blank_line()
            self._emit("```\n")
        elif t == "blockquote":
            self._ensure_blank_line()
            self._emit("> ")
        elif t in {"ul", "ol"}:
            if not self.list_stack:
                self._ensure_blank_line()
            else:
                self._emit("\n")
            self.list_stack.append((t, 0))
        elif t == "li":
            indent = "  " * max(0, len(self.list_stack) - 1)
            if self.list_stack:
                kind, count = self.list_stack[-1]
                count += 1
                self.list_stack[-1] = (kind, count)
                marker = f"{count}. " if kind == "ol" else "- "
            else:
                marker = "- "
            if self.out and not "".join(self.out[-2:]).endswith("\n"):
                self._emit("\n")
            self._emit(f"{indent}{marker}")
        elif t == "a":
            href = resolve_url(attr_map.get("href"), self.base_url)
            if href:
                self.in_link_href = href
                self.link_text = []
        elif t == "img":
            abs_src = resolve_url(attr_map.get("src"), self.base_url)
            if abs_src:
                target = self.url_map.get(abs_src, abs_src)
                alt = re.sub(r"[\r\n\[\]]+", " ", attr_map.get("alt", "")).strip() or "image"
                self._ensure_blank_line()
                self._emit(f"![{alt}]({target})")
                if self.current_cell is None:
                    self._emit("\n\n")
        elif t == "table":
            self.in_table = True
            self.table_rows = []
            self._ensure_blank_line()
        elif t == "tr" and self.in_table:
            self.current_row = []
        elif t in {"th", "td"} and self.in_table:
            self.current_cell = []

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in SKIP_SUBTREE_TAGS:
            if self.skip_depth > 0:
                self.skip_depth -= 1
            return
        if self.skip_depth:
            return

        if t in {"h1", "h2", "h3", "h4", "h5", "h6", "p", "blockquote"}:
            self._emit("\n\n")
        elif t in {"strong", "b"}:
            self._emit("**")
        elif t in {"em", "i"}:
            self._emit("*")
        elif t == "code":
            if not self.in_pre:
                self._emit("`")
        elif t == "pre":
            self.in_pre = False
            self._emit("\n```\n\n")
        elif t in {"ul", "ol"}:
            if self.list_stack:
                self.list_stack.pop()
            if not self.list_stack:
                self._emit("\n")
        elif t == "a" and self.in_link_href is not None:
            label = re.sub(r"\s+", " ", "".join(self.link_text)).strip() or self.in_link_href
            href = self.in_link_href
            self.in_link_href = None
            self.link_text = []
            self._emit(f"[{label}]({href})")
        elif t in {"th", "td"} and self.current_cell is not None:
            cell_text = re.sub(r"\s+", " ", "".join(self.current_cell)).strip().replace("|", r"\|")
            self.current_cell = None
            if self.current_row is not None:
                self.current_row.append(cell_text)
        elif t == "tr" and self.current_row is not None:
            if any(cell for cell in self.current_row):
                self.table_rows.append(self.current_row)
            self.current_row = None
        elif t == "table" and self.in_table:
            self.in_table = False
            if self.table_rows:
                width = max(len(r) for r in self.table_rows)
                norm = [r + [""] * (width - len(r)) for r in self.table_rows]
                header = norm[0]
                self.out.append("| " + " | ".join(header) + " |\n")
                self.out.append("| " + " | ".join(["---"] * width) + " |\n")
                for row in norm[1:]:
                    self.out.append("| " + " | ".join(row) + " |\n")
                self.out.append("\n")
            self.table_rows = []

    def handle_data(self, data: str) -> None:
        if self.skip_depth:
            return
        if self.in_pre:
            self._emit(data)
            return
        collapsed = re.sub(r"[ \t\r\n]+", " ", data)
        self._emit(collapsed)

    def get_markdown(self) -> str:
        raw = "".join(self.out)
        lines = [line.rstrip() for line in raw.splitlines()]
        cleaned = "\n".join(lines)
        cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
        return cleaned.strip()


class HtmlToText(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        if t in SKIP_SUBTREE_TAGS:
            self.skip_depth += 1
        elif not self.skip_depth and t in {"p", "br", "div", "li", "tr", "h1", "h2", "h3", "h4", "h5", "h6"}:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in SKIP_SUBTREE_TAGS:
            if self.skip_depth > 0:
                self.skip_depth -= 1
        elif not self.skip_depth and t in {"p", "div", "tr", "h1", "h2", "h3", "h4", "h5", "h6"}:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self.skip_depth:
            self.parts.append(data)

    def get_text(self) -> str:
        raw = "".join(self.parts)
        lines = [re.sub(r"[ \t]+", " ", line).strip() for line in raw.splitlines()]
        return "\n".join(line for line in lines if line)


def collect_asset_urls(raw_html: str, lesson: dict[str, Any], base_url: str) -> list[str]:
    parser = SanitizeAndRewriteHtml({}, base_url)
    if raw_html:
        parser.feed(raw_html)
    urls: list[str] = []
    for u in parser.found_images + parser.found_media:
        if u not in urls:
            urls.append(u)
    for key in ("image", "audio", "video"):
        u = resolve_url(lesson.get(key), base_url)
        if u and u not in urls:
            urls.append(u)
    assets_obj = lesson.get("assets") or {}
    for key in ("images", "media"):
        for item in assets_obj.get(key) or []:
            u = resolve_url(item, base_url)
            if u and u not in urls:
                urls.append(u)
    return urls


def asset_filename_for(url: str, content_type: str = "") -> str:
    parsed = urllib.parse.urlparse(url)
    base_name = posixpath.basename(parsed.path) or "asset"
    stem, ext = posixpath.splitext(base_name)
    safe_stem = slugify_vi(stem, fallback="asset", max_len=48)
    ext_clean = re.sub(r"[^a-z0-9.]", "", ext.lower())
    if not ext_clean or len(ext_clean) > 8:
        guessed = mimetypes.guess_extension(content_type.split(";", 1)[0].strip()) if content_type else None
        ext_clean = guessed or ".bin"
    digest = hashlib.sha256(url.encode("utf-8")).hexdigest()[:8]
    return f"{safe_stem}_{digest}{ext_clean}"


def download_asset(
    url: str,
    dest_dir: Path,
    out_root: Path,
    allow_external: bool,
    timeout: float,
) -> tuple[str | None, str | None]:
    parsed = urllib.parse.urlparse(url)
    host = (parsed.hostname or "").lower()
    if parsed.scheme not in {"http", "https"}:
        return None, f"unsupported_scheme:{parsed.scheme}"
    if not allow_external and host not in ALLOWED_DEFAULT_HOSTS:
        return None, f"external_host_skipped:{host}"

    provisional_name = asset_filename_for(url)
    provisional_path = ensure_within(out_root, dest_dir / provisional_name)
    if provisional_path.exists() and provisional_path.stat().st_size > 0:
        return provisional_path.relative_to(out_root).as_posix(), "cached"

    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) OnthiezDatasetBuilder/1.0",
            "Referer": DEFAULT_ORIGIN + "/",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            status = getattr(resp, "status", 200)
            if status != 200:
                return None, f"http_{status}"
            content_type = (resp.headers.get("Content-Type") or "").lower()
            if "text/html" in content_type or "application/xhtml" in content_type:
                return None, f"unexpected_content_type:{content_type}"
            chunks: list[bytes] = []
            total = 0
            while True:
                chunk = resp.read(65536)
                if not chunk:
                    break
                total += len(chunk)
                if total > MAX_ASSET_BYTES:
                    return None, f"asset_too_large:{total}"
                chunks.append(chunk)
            if total == 0:
                return None, "empty_body"
            data = b"".join(chunks)
            final_name = asset_filename_for(url, content_type)
            final_path = ensure_within(out_root, dest_dir / final_name)
            atomic_write_bytes(final_path, data)
            return final_path.relative_to(out_root).as_posix(), "downloaded"
    except urllib.error.HTTPError as exc:
        return None, f"http_{exc.code}"
    except Exception as exc:  # pragma: no cover - runtime network path
        return None, f"error:{exc}"


def yaml_quote(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def process_export(
    input_path: Path,
    out_dir: Path,
    download_assets: bool = False,
    allow_external_assets: bool = False,
    delay: float = 0.25,
    timeout: float = 15.0,
) -> dict[str, Any]:
    raw_doc = json.loads(input_path.read_text(encoding="utf-8"))
    if not isinstance(raw_doc, dict) or not isinstance(raw_doc.get("courses"), list):
        raise ValueError("Invalid export JSON: expected top-level object with 'courses' array.")

    out_dir.mkdir(parents=True, exist_ok=True)
    courses_dir = out_dir / "courses"
    md_root = out_dir / "markdown"
    html_root = out_dir / "html"
    assets_root = out_dir / "assets"

    catalog: list[dict[str, Any]] = []
    search_index: list[dict[str, Any]] = []
    exercises_index: list[dict[str, Any]] = []

    report: dict[str, Any] = {
        "input_file": str(input_path),
        "source": raw_doc.get("source"),
        "exported_at": raw_doc.get("exported_at"),
        "export_status": raw_doc.get("status"),
        "export_stopped_reason": raw_doc.get("stopped_reason"),
        "courses_total": len(raw_doc["courses"]),
        "courses_ok": 0,
        "courses_non_ok": [],
        "sections_total": 0,
        "theory_lessons_total": 0,
        "theory_empty": [],
        "exercises_total": 0,
        "total_html_chars": 0,
        "assets_referenced": 0,
        "assets_downloaded": 0,
        "assets_cached": 0,
        "assets_failed": [],
    }

    seen_asset_map: dict[str, str] = {}
    referenced_urls: set[str] = set()

    for course in raw_doc["courses"]:
        if not isinstance(course, dict):
            continue
        course_id = course.get("course_id")
        if course_id is None:
            continue
        course_slug = slugify_vi(str(course.get("slug") or course.get("title") or course_id), fallback=str(course_id))
        course_key = f"{course_id}-{course_slug}"
        course_title = str(course.get("title") or course_key)
        course_status = str(course.get("status") or "unknown")

        if course_status == "ok":
            report["courses_ok"] += 1
        else:
            report["courses_non_ok"].append(
                {"course_id": course_id, "title": course_title, "status": course_status, "note": course.get("note")}
            )

        norm_sections: list[dict[str, Any]] = []
        catalog_sections: list[dict[str, Any]] = []

        for s_idx, sec in enumerate(course.get("sections") or [], start=1):
            if not isinstance(sec, dict):
                continue
            report["sections_total"] += 1
            sec_id = sec.get("section_id")
            sec_title = str(sec.get("title") or f"Section {s_idx}")
            sec_slug = slugify_vi(sec_title, fallback=f"section-{s_idx}", max_len=56)
            sec_dir_name = f"{s_idx:02d}-{sec_slug}"

            norm_lessons: list[dict[str, Any]] = []
            catalog_lessons: list[dict[str, Any]] = []

            for l_idx, lesson in enumerate(sec.get("lessons") or [], start=1):
                if not isinstance(lesson, dict):
                    continue
                lesson_id = lesson.get("id")
                lesson_title = str(lesson.get("name") or f"Lesson {l_idx}")
                lesson_slug = slugify_vi(lesson_title, fallback=f"lesson-{l_idx}", max_len=56)
                is_exercise = bool(lesson.get("is_exercise"))
                raw_html = str(lesson.get("description_html") or "")
                report["total_html_chars"] += len(raw_html)

                asset_urls = collect_asset_urls(raw_html, lesson, DEFAULT_ORIGIN)
                course_asset_map: dict[str, str] = {}
                for url in asset_urls:
                    referenced_urls.add(url)
                    if download_assets:
                        if url in seen_asset_map:
                            course_asset_map[url] = seen_asset_map[url]
                        else:
                            local_rel, state = download_asset(
                                url,
                                assets_root / str(course_id),
                                out_dir,
                                allow_external=allow_external_assets,
                                timeout=timeout,
                            )
                            if local_rel:
                                seen_asset_map[url] = local_rel
                                course_asset_map[url] = local_rel
                                if state == "downloaded":
                                    report["assets_downloaded"] += 1
                                    if delay > 0:
                                        time.sleep(delay)
                                elif state == "cached":
                                    report["assets_cached"] += 1
                            else:
                                report["assets_failed"].append({"course_id": course_id, "lesson_id": lesson_id, "url": url, "reason": state})

                sanitizer = SanitizeAndRewriteHtml(course_asset_map, DEFAULT_ORIGIN)
                sanitizer.feed(raw_html)
                clean_html = sanitizer.get_html()

                md_conv = HtmlToMarkdown(course_asset_map, DEFAULT_ORIGIN)
                md_conv.feed(raw_html)
                content_md = md_conv.get_markdown()

                txt_conv = HtmlToText()
                txt_conv.feed(raw_html)
                content_text = txt_conv.get_text()

                rel_md_path = None
                rel_html_path = None

                if is_exercise:
                    report["exercises_total"] += 1
                    exercises_index.append(
                        {
                            "course_id": course_id,
                            "course_key": course_key,
                            "course_title": course_title,
                            "section_id": sec_id,
                            "section_title": sec_title,
                            "lesson_id": lesson_id,
                            "title": lesson_title,
                            "question_count": int(lesson.get("count_question") or lesson.get("child_questions_count") or 0),
                            "exercise_url_guess": lesson.get("exercise_url_guess"),
                            "quiz_fetch_status": lesson.get("quiz_fetch_status"),
                            "has_quiz_raw_html": bool(lesson.get("quiz_raw_html")),
                        }
                    )
                else:
                    report["theory_lessons_total"] += 1
                    if not content_text.strip() and not sanitizer.found_images:
                        report["theory_empty"].append(
                            {"course_id": course_id, "section_id": sec_id, "lesson_id": lesson_id, "title": lesson_title}
                        )

                    # Files inside markdown/<course>/<section>/<lesson>.md sit 3 levels below out/.
                    nested_map = {k: f"../../../{v}" for k, v in course_asset_map.items()}
                    md_nested = HtmlToMarkdown(nested_map, DEFAULT_ORIGIN)
                    md_nested.feed(raw_html)
                    nested_md_body = md_nested.get_markdown()

                    html_nested = SanitizeAndRewriteHtml(nested_map, DEFAULT_ORIGIN)
                    html_nested.feed(raw_html)
                    nested_html_body = html_nested.get_html()

                    file_stem = f"{l_idx:02d}-{lesson_id}-{lesson_slug}"
                    md_path = ensure_within(out_dir, md_root / course_key / sec_dir_name / f"{file_stem}.md")
                    html_path = ensure_within(out_dir, html_root / course_key / sec_dir_name / f"{file_stem}.html")

                    frontmatter = "\n".join(
                        [
                            "---",
                            f"course_id: {course_id}",
                            f"course_title: {yaml_quote(course_title)}",
                            f"section_id: {json.dumps(sec_id)}",
                            f"section_title: {yaml_quote(sec_title)}",
                            f"lesson_id: {json.dumps(lesson_id)}",
                            f"title: {yaml_quote(lesson_title)}",
                            f"source_url: {yaml_quote(str(lesson.get('theory_url') or ''))}",
                            "---",
                            "",
                        ]
                    )
                    atomic_write_text(md_path, frontmatter + nested_md_body + "\n")

                    html_doc = (
                        "<!doctype html>\n"
                        '<html lang="vi">\n<head>\n<meta charset="utf-8" />\n'
                        f"<title>{html.escape(lesson_title)} — {html.escape(course_title)}</title>\n"
                        "<style>body{max-width:860px;margin:2rem auto;padding:0 1rem;font:16px/1.6 system-ui,sans-serif;}img{max-width:100%;height:auto;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #ccc;padding:.4rem .6rem;}</style>\n"
                        f"</head>\n<body>\n<h1>{html.escape(lesson_title)}</h1>\n"
                        f"<p><small>{html.escape(course_title)} / {html.escape(sec_title)}</small></p>\n"
                        f"<article>\n{nested_html_body}\n</article>\n</body>\n</html>\n"
                    )
                    atomic_write_text(html_path, html_doc)

                    rel_md_path = md_path.relative_to(out_dir).as_posix()
                    rel_html_path = html_path.relative_to(out_dir).as_posix()

                    search_index.append(
                        {
                            "course_id": course_id,
                            "course_key": course_key,
                            "course_title": course_title,
                            "section_id": sec_id,
                            "section_title": sec_title,
                            "lesson_id": lesson_id,
                            "title": lesson_title,
                            "snippet": content_text[:280],
                            "body_text": content_text,
                            "markdown_path": rel_md_path,
                            "html_path": rel_html_path,
                        }
                    )

                norm_lessons.append(
                    {
                        "id": lesson_id,
                        "title": lesson_title,
                        "slug": lesson_slug,
                        "is_exercise": is_exercise,
                        "is_exam": bool(lesson.get("is_exam")),
                        "question_count": int(lesson.get("count_question") or lesson.get("child_questions_count") or 0),
                        "source_url": lesson.get("theory_url") if not is_exercise else lesson.get("exercise_url_guess"),
                        "content_html": clean_html,
                        "content_md": content_md,
                        "content_text": content_text,
                        "markdown_path": rel_md_path,
                        "html_path": rel_html_path,
                        "images": [course_asset_map.get(u, u) for u in sanitizer.found_images],
                        "links": sanitizer.found_links,
                        "media": [course_asset_map.get(u, u) for u in sanitizer.found_media],
                    }
                )
                catalog_lessons.append(
                    {
                        "id": lesson_id,
                        "title": lesson_title,
                        "is_exercise": is_exercise,
                        "question_count": int(lesson.get("count_question") or lesson.get("child_questions_count") or 0),
                        "markdown_path": rel_md_path,
                        "html_path": rel_html_path,
                    }
                )

            norm_sections.append(
                {
                    "section_id": sec_id,
                    "title": sec_title,
                    "slug": sec_slug,
                    "status": sec.get("status"),
                    "lessons": norm_lessons,
                }
            )
            catalog_sections.append(
                {
                    "section_id": sec_id,
                    "title": sec_title,
                    "lesson_count": len(catalog_lessons),
                    "lessons": catalog_lessons,
                }
            )

        course_out = {
            "course_id": course_id,
            "course_key": course_key,
            "slug": course_slug,
            "title": course_title,
            "url": course.get("url"),
            "status": course_status,
            "note": course.get("note"),
            "sections": norm_sections,
        }
        course_json_path = ensure_within(out_dir, courses_dir / f"{course_key}.json")
        atomic_write_text(course_json_path, json.dumps(course_out, ensure_ascii=False, indent=2) + "\n")

        catalog.append(
            {
                "course_id": course_id,
                "course_key": course_key,
                "slug": course_slug,
                "title": course_title,
                "status": course_status,
                "course_json": course_json_path.relative_to(out_dir).as_posix(),
                "section_count": len(catalog_sections),
                "theory_count": sum(1 for s in catalog_sections for l in s["lessons"] if not l["is_exercise"]),
                "exercise_count": sum(1 for s in catalog_sections for l in s["lessons"] if l["is_exercise"]),
                "sections": catalog_sections,
            }
        )

    report["assets_referenced"] = len(referenced_urls)

    atomic_write_text(out_dir / "catalog.json", json.dumps(catalog, ensure_ascii=False, indent=2) + "\n")
    atomic_write_text(out_dir / "search_index.json", json.dumps(search_index, ensure_ascii=False, indent=2) + "\n")
    atomic_write_text(out_dir / "exercises.json", json.dumps(exercises_index, ensure_ascii=False, indent=2) + "\n")
    atomic_write_text(out_dir / "report.json", json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    return report


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Normalize Onthiez HaUI export JSON for website use.")
    parser.add_argument("input", type=Path, help="Path to onthiez_haui_raw.json")
    parser.add_argument("--out", type=Path, default=Path("out"), help="Output directory (default: ./out)")
    parser.add_argument("--download-assets", action="store_true", help="Download referenced images/media locally")
    parser.add_argument("--allow-external-assets", action="store_true", help="Also allow non-onthiez.com asset hosts")
    parser.add_argument("--delay", type=float, default=0.25, help="Delay in seconds between asset downloads")
    parser.add_argument("--timeout", type=float, default=15.0, help="HTTP timeout in seconds")
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)
    if not args.input.is_file():
        print(f"Error: input file not found: {args.input}", file=sys.stderr)
        return 1
    report = process_export(
        input_path=args.input,
        out_dir=args.out,
        download_assets=args.download_assets,
        allow_external_assets=args.allow_external_assets,
        delay=args.delay,
        timeout=args.timeout,
    )
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
