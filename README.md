# Aurelia v0.3: personal A-level hub (all stages)

React 18 + TypeScript + Vite 6 PWA. `npm install`, `npm run dev`. `npm run build` gives the installable PWA (dist/); `npm run build:single` gives one HTML file (dist-single/) used for the Claude artifact.

## What works
- Dashboard, My subjects, subject and topic pages (Edexcel 9MA0, AQA 7408 + Astrophysics, AQA 7517) with self-set statuses and confidence.
- **Lessons** (/lessons): 15 written lessons with step-by-step worked examples and knowledge checks. More can be added in `src/data/content/lessons.ts`.
- **Videos** (/videos): all 568 videos from the 48 playlists, each mapped to spec topics by title (`scripts/raw-*.txt` -> `node scripts/gen-videos.mjs` -> `src/data/videoLibrary.ts`). Watched and bookmarked state is kept separate from mastery.
- **AI tutors** (/tutors): Maths, Physics, CS and StageSeat tutors with modes. The provider is Claude `sample` in the artifact, or an Anthropic API key in Settings for a hosted copy, or not connected. The StageSeat knowledge base lives in `src/data/stageseatKnowledge.ts`.
- **StageSeat workspace** (/nea): tracker, deadlines and decisions; the tutor reads these.
- **Practice** (/practice): question bank with marking and worked solutions, Leitner flashcards, diagnostics (statuses change only on a button press), and mistake tagging.
- **Revision library**: cheat sheets built from flashcards, PMT and official links (link only, with an in-app viewer and a fallback), Gizmo deck links, and bookmarks.
- **Exam centre**: batch-add PDFs (IndexedDB), PDF.js viewer with Apple Pencil pen, highlighter, eraser, undo and timer (ink saved per page), plus a results log.
- **Planner**: 7-day rule-based plan from free periods, availability, statuses, targets, exams, NEA deadlines and energy. Sessions can be marked done, swapped or skipped.
- **Progress**: accuracy, flashcards, lessons, videos, session time, paper trends and weak areas. Everything comes from real recorded data.
- **Sync**: inside the Claude artifact, state syncs across devices through the `db` capability (`src/lib/sync.ts`). PDFs and ink stay on each device.

## Outstanding
- Tutor names and personalities (placeholders for now).
- Bicen Maths playlists (not sent yet).
- More lessons, questions and cards.
- Paste-a-link PDF import (needs a proxy server).
- Hosting outside Claude, if chosen.


## v0.4 (29 Nov 2026)
- Lessons can now have headings, inline "your turn" questions, exam questions with tickable mark schemes, diagrams, and stretch/recap folds that open by target grade (`src/data/content/lessons/`).
- 26 deep lessons: CS databases (4.10.1–4.10.5), Physics electric fields (3.7.3) and all Astrophysics (3.9), Maths exam revision (integration, differentiation, trig, hypothesis testing).
- PMT notes and cheat sheets per section/topic (`src/data/content/pmtNotes.ts`), opened in the PDF viewer when the browser can fetch them, otherwise on PMT.
- Practice mixed sets weighted by target grade.
- Settings AI key accepts Anthropic (sk-ant-) or OpenAI (sk-) keys as a backup to Claude.
