# English Naturally

A local-first React and Vite course for daily English practice. The 90-day sequence follows the supplied roadmap. It supports measurable practice and makes no fluency guarantee.

## Install and run

Use Node 22.13+ or Node 24 and npm. Run these commands in the extracted project directory.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use localhost or HTTPS to enable the microphone. No account, API key or separate database is needed.

```sh
npm run lint
npm test
npm run build
npx vite preview
```

Serve the generated dist directory with a static HTTP server. Hash navigation supports static hosting. The source archive excludes node_modules. For a browser smoke test, leave the dev server running on localhost port 5173 and run **node smoke.mjs** in another terminal. Set CHROME to your Chromium executable if it is outside /usr/bin/chromium. The smoke test uses an isolated browser with fake microphone input, including an export and restore of test data.

## Daily workflow

1. Choose a day in 90-Day Journey. The selected day remains current until you select another day. Use Today's Learning for the overview and previous-day recall.
2. Open activities in any order. Grammar, vocabulary, pronunciation, listening, speaking, reading and writing receive 10, 8, 7, 10, 10, 8 and 7 minutes respectively. The activity countdown is optional. Session time counts visible activity screens, including idle time. Mark complete is a manual acknowledgement. Revisit any activity freely.
3. Listen before revealing the transcript. Use Settings for installed English voices. Browser synthesis is synthetic. Voice availability and quality depend on the device. If unavailable, read the transcript aloud or ask a partner to read it.
4. For speaking, prepare, record, stop and compare. Dictation is a separate single-utterance input that may use a network service. You can type the transcript instead. Accept microphone access only when ready. Pronunciation, speaking and writing use self-checks. The app does not grade accents or open responses automatically.
5. Drafts save as you type. Save version adds a writing sample to history. Log corrections in the notebook. On days 1, 30, 60 and 90 save both a recording and writing sample. Open Progress for comparisons.
6. Answer cards to schedule reviews. Correct responses advance through 1, 3, 7, 14 and 30 days from the answer date. An error restarts the schedule with a next-day review. Vocabulary shows due cards. Quiz percentages include retries and reviews. A dash means no attempts. Progress recommends a skill based on unresolved notes. Resolve individual errors after practising.
7. The practice tools include scripted role-play, interview prompts, English thinking prompts, register comparisons and coaching. The conversations have preset branches. Beginner Telugu guidance is limited to a short optional thinking tip.

## Storage and privacy

LocalStorage holds lesson status, timers, quizzes, drafts, notes and preferences. IndexedDB holds audio. Data is specific to this browser profile and origin. Clearing site data or private browsing can remove it. Use Settings to export a private JSON backup including recordings. Import only your own trusted exports. Import replaces current progress after confirmation. Large recordings may exceed device memory or storage limits. There is no server sync.

## Content and implementation

- course.json contains lesson data, 90 models and 450 contextual vocabulary cards. Some expressions recur. Speech synthesis supplies audible pronunciation.
- engine.js defines daily activity metadata, dates, schedule and scoring helpers. extra.js contains reference forms, drills, dialogue branches and practice prompts.
- main.jsx contains React views, React Router, Zustand state and Recharts analytics. style.css uses Tailwind and custom responsive styles. mountain.svg is the dashboard illustration.
- To edit course sources, update titles, lessons, context, words and models in matching line order. Run python3 generate.py to regenerate course.json, then run the tests. Python is unnecessary for normal installation and use.
- The grammar library uses concise reference notes, examples and practice links. Some concepts share examples. Vocabulary usage guidance is partly shared by part of speech. The curriculum has structural tests but has not undergone independent classroom evaluation.

## Vercel deployment

Import the GitHub repository using the repository root and the main branch for production. The checked-in vercel.json sets the Vite preset, installs from package-lock.json with npm ci and publishes dist. No environment variables are required. For a new project, use Node.js 24. Hash routes work without server rewrites.

Progress is stored by site origin. To move progress from GitHub Pages to Vercel, export a backup from Settings on the old site and import it on the new site.
