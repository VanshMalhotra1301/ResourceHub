# Local PYQ PDF Storage & Instant Preview Architecture

Skills Seekers BU Resource Hub replaces slow Google Drive iframe embeds with locally stored, SHA-256 deduplicated PDFs streamed directly via PDF.js and HTTP byte-range requests.

---

## 1. Directory Structure (`/papers`)

All verified exam papers live under `/papers` using the structured hierarchy:

```text
papers/{course_code}/{subject}/{exam_type}/{year}/{course_code}_{ExamTypeCompact}_{year}[_{variant}].pdf
```

Example:

```text
papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2024/EPHY111L_EndTerm_2024_OddSem.pdf
```

- **Printed course codes** (`EPHY111L`, `CSET104`, `CSET109`, `CSET201`, `CSET202`, `CSET211`, `CSET240`, `CSET244`, `CSET312`) are extracted directly from page 1 PDF text when present or mapped from verified metadata; subjects without embedded codes use clean `SEM{N}-{TAG}` directory prefixes.
- **Content deduplication:** Identical PDFs (by SHA-256 digest) share a single file on disk while keeping separate metadata entries in the manifest.
- **Original traceability:** Every paper retains its original Google Drive ID (`driveId`) and URL (`sourceUrl`) for recovery and fallback.

---

## 2. Centralized Manifest & Database Backup

- `backups/pyq-metadata-backup.json`: Pre-migration backup of all 77 PYQ entries.
- `data/pyq-manifest.json` & `js/pyq-manifest.js` & `src/data/pyqManifest.js`: Single source of truth mapping paper ID, Drive ID, local path, SHA-256, page count, byte size, and source fallback URL.
- `db/migrations/005_pyq_papers_manifest.sql`: Strictly additive, idempotent SQL migration creating `public.pyq_papers` with read-only public RLS and upserting all manifest records.
- Backend API: `GET /api/resources/pyqs` (paginated/filterable, including `courseCode`) and `GET /api/resources/pyqs/:id`.

---

## 3. Automated Idempotent Importer

```bash
# Run importer + manifest/site sync (uses local SHA-256 verification cache for existing PDFs)
node scripts/import-pyq-papers.js

# Re-download only failed papers
node scripts/import-pyq-papers.js --retry-failed

# Force full re-download & re-validation
node scripts/import-pyq-papers.js --force

# Sync HTML pages & Chatbot KB from existing data/pyq-manifest.json
node scripts/sync-pyq-references.js
```

Generates `reports/pyq-import-report.json` and `reports/pyq-import-report.md` detailing download counts, failures, duplicate SHA-256 hashes, page counts, and storage size telemetry.

---

## 4. Instant Built-In PDF Preview System

- **Viewer Engine:** Self-hosted PDF.js v6 (`vendor/pdfjs/pdf.min.mjs`, `pdf.worker.min.mjs`, `standard_fonts/`) loaded lazily inside `js/drive-preview.js` (`openPyqPreview` / legacy `openDriveModal` alias).
- **Streaming & Lazy Page Rendering:** Configured with `disableAutoFetch: true`, `disableRange: false`, and `disableStream: false` over HTTP `Accept-Ranges: bytes` (`206 Partial Content`). Page 1 renders immediately over a loading skeleton; remaining pages render lazily via `IntersectionObserver` as the student scrolls or jumps.
- **Controls:** Paper metadata badge (course code, exam type, year, page count), prev/next & page-jump input, zoom `-`/`+`, Fit Width (`0`), Fit Page, Fullscreen (`F`), direct Download, New Tab, keyboard shortcuts, mobile pinch/swipe gestures, and automatic fallback UI (`Browser Viewer` / `Google Drive source link`) if local preview fails.
- **Bookmark Continuity:** `js/tools.js` migrates legacy `bu_bookmarks` Google Drive links seamlessly to manifest paper IDs and opens bookmarked papers inside the built-in preview window.

---

## 5. Vercel Edge & Serverless Compatibility

- Total repository paper corpus: **77 unique PDFs (`45.04 MB`, max single file `3.24 MB`)**.
- In `vercel.json`, `papers/**`, `vendor/**`, and `data/**` are served via `@vercel/static` edge CDN with inline `Content-Type: application/pdf`, `Accept-Ranges: bytes`, and cache headers—explicitly **excluded from `api/index.js` `includeFiles`** so the serverless function bundle remains lean and fast.
