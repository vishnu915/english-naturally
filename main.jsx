import React, { useState as state, useEffect as effect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, useLocation } from "react-router-dom";
import { create } from "zustand";
import { get, set } from "idb-keyval";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BookOpen,
  House,
  Route,
  BookText,
  Layers,
  AudioLines,
  Headphones,
  Mic,
  Brain,
  MessagesSquare,
  Users,
  Presentation,
  BriefcaseBusiness,
  NotebookTabs,
  ChartColumn,
  Settings,
  Sun,
  Moon,
  Menu,
  ArrowRight,
  ChevronRight,
  Play,
  Pause,
  Clock3,
  Check,
  Flame,
  CalendarDays,
  Volume2,
  GraduationCap,
  PenLine,
  BookOpenText,
  RotateCcw,
  CalendarCheck,
} from "lucide-react";
import {
  days,
  skills,
  mins,
  norm,
  date,
  schedule,
  count,
  stamp,
} from "./engine";
import { sounds, natural, roles, thinking, prompts, forms } from "./extra";
import "@fontsource-variable/inter";
import "./style.css";
const names = [
  "Home",
  "Today's Learning",
  "90-Day Journey",
  "Grammar Library",
  "Vocabulary",
  "Pronunciation",
  "Listening Studio",
  "Speaking Studio",
  "Reading",
  "Writing",
  "Think in English",
  "Speak Naturally",
  "Real-Life Conversations",
  "Communication Coach",
  "Interview Practice",
  "Mistake Notebook",
  "Progress",
  "Settings",
];
const icons = [
  House,
  CalendarCheck,
  Route,
  BookText,
  Layers,
  AudioLines,
  Headphones,
  Mic,
  BookOpen,
  PenLine,
  Brain,
  MessagesSquare,
  Users,
  Presentation,
  BriefcaseBusiness,
  NotebookTabs,
  ChartColumn,
  Settings,
];
const symbols = [
  BookOpenText,
  Layers,
  AudioLines,
  Headphones,
  Mic,
  BookOpen,
  PenLine,
];
const empty = {
  day: 1,
  done: {},
  logs: [],
  notes: [],
  drafts: {},
  history: [],
  cards: {},
  secs: {},
  sessions: {},
  records: [],
  voice: "",
  dark: false,
};
const use = create(() => ({
    ...empty,
    ...JSON.parse(localStorage.english || "{}"),
  })),
  S = use.getState,
  U = use.setState;
use.subscribe((s) => {
  try {
    localStorage.english = JSON.stringify(s);
  } catch {
    document.title = "Storage full — export backup";
  }
});
function put(key, k, v) {
  U({ [key]: { ...S()[key], [k]: v } });
}
function add(k, v) {
  U({ [k]: [v, ...S()[k]] });
}
function note(t, n, i) {
  add("notes", { t, n, i, id: Date.now() });
}
function go(n, i) {
  U({ day: n });
  location.hash = "/1/" + n + (i == null ? "" : "/" + i);
}
function useTimer(start, auto = false) {
  const [time, T] = state(start),
    [on, O] = state(auto);
  effect(() => {
    if (!on) return;
    let id = setInterval(() => T((x) => x - 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  effect(() => {
    if (time <= 0) O(false);
  }, [time]);
  return (
    <span className="timer">
      <Clock3 size={16} />
      {stamp(Math.max(time, 0))}
      <button aria-label="Toggle timer" onClick={() => O(!on)}>
        {on ? <Pause /> : <Play />}
      </button>
      <button
        aria-label="Reset timer"
        onClick={() => {
          O(false);
          T(start);
        }}
      >
        <RotateCcw />
      </button>
    </span>
  );
}
function Timer({ seconds }) {
  return useTimer(seconds);
}
function Audio({ t }) {
  function play(rate) {
    if (!window.speechSynthesis)
      return alert("Audio unavailable. Read the text aloud.");
    speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US";
    u.voice =
      speechSynthesis.getVoices().find((x) => x.name === S().voice) || null;
    u.rate = rate;
    u.onerror = (e) => {
      if (!["canceled", "interrupted"].includes(e.error))
        alert(
          "Voice unavailable. Try another English voice or read the transcript.",
        );
    };
    speechSynthesis.speak(u);
  }
  return (
    <div className="row">
      <button onClick={() => play(1)}>
        <Volume2 />
        Listen
      </button>
      <button onClick={() => play(0.7)}>Slow</button>
      <button onClick={() => window.speechSynthesis?.cancel()}>Stop</button>
      <small>Synthetic voice</small>
    </div>
  );
}
function Draft({ id, label = "Your answer" }) {
  const v = use((s) => s.drafts[id] || "");
  return (
    <label>
      {label}
      <textarea value={v} onChange={(e) => put("drafts", id, e.target.value)} />
      <small>
        {v.trim() ? v.trim().split(/\s+/).length : 0} words · Saved locally
      </small>
    </label>
  );
}
function Quiz({ q, a, b, why, n, i, card }) {
  const [res, R] = state(null),
    [v, V] = state(""),
    [flip] = state(Math.random() < 0.5);
  function check(x) {
    if (!x.trim() || res !== null) return;
    let ok = b ? x === a : norm(x) === norm(a);
    R(ok);
    add("logs", { n, i, ok, q, date: date() });
    if (!ok) note(q + " • " + x + " → " + a + " · " + why, n, i);
    if (card != null) put("cards", card, schedule(S().cards[card], ok));
  }
  return (
    <section>
      <b>{q}</b>
      <div className="row">
        {b ? (
          (flip ? [a, b] : [b, a]).map((x) => (
            <button disabled={res !== null} key={x} onClick={() => check(x)}>
              {x}
            </button>
          ))
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              check(v);
            }}
          >
            <input
              aria-label="Missing word"
              value={v}
              onChange={(e) => V(e.target.value)}
              placeholder="Missing word"
            />
            <button>Check</button>
          </form>
        )}
      </div>
      {res !== null && (
        <p role="status">
          <strong>{res ? "Correct!" : "Review saved · " + a}</strong> {why}{" "}
          {!res && (
            <button
              onClick={() => {
                R(null);
                V("");
              }}
            >
              Retry
            </button>
          )}
        </p>
      )}
    </section>
  );
}
function Gap({ text, n, i, label }) {
  let list = text.match(/[A-Za-z]{3,}/g) || text.match(/[A-Za-z]+/g),
    word = list[n % list.length];
  return (
    <Quiz
      q={label + " · " + text.replace(new RegExp("\\b" + word + "\\b"), "____")}
      a={word}
      why={text}
      n={n}
      i={i}
    />
  );
}
function Word({ w, n }) {
  const [show, H] = state(false);
  return (
    <section>
      <h3>{w.w}</h3>
      <Audio t={w.w + ". " + w.example} />
      <button onClick={() => H(!show)}>Flip card</button>
      {show && (
        <p>
          {w.m} · {w.pos} · {w.tone}
          <br />
          {w.example}
          <br />
          Keep the phrase together ·{" "}
          {w.pos === "Verb phrase"
            ? "Use the base verb after can, without to."
            : w.pos === "Noun"
              ? "Check whether the example needs a determiner or plural ending."
              : w.pos === "Verb"
                ? "Check the subject and tense before changing the ending."
                : "Keep the word in its original position as you change the example."}
        </p>
      )}
      <Quiz
        q={w.example.replace(w.w, "____") + " (" + w.m + ")"}
        a={w.w}
        b={days[(Math.floor(w.id / 5) + 13) % 90].words[w.id % 5].w}
        why={w.example}
        card={w.id}
        n={n}
        i={1}
      />
      <Draft id={n + w.w} label="Make it personal" />
    </section>
  );
}
function Clip({ id }) {
  const [src, A] = state("");
  effect(() => {
    let url;
    get(id).then((blob) => blob && A((url = URL.createObjectURL(blob))));
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [id]);
  return src ? (
    <audio controls src={src} />
  ) : (
    <small>Recording unavailable</small>
  );
}
function Recorder({ d, i = 4 }) {
  const rec = useRef(),
    speech = useRef(),
    [busy, B] = state(false),
    [elapsed, E] = state(0),
    [msg, M] = state(""),
    records = use((s) => s.records),
    key = "voice" + d.n + i,
    SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function stop() {
    if (rec.current?.state === "recording") rec.current.stop();
    rec.current?.stream.getTracks().forEach((t) => t.stop());
    speech.current?.stop();
    B(false);
  }
  effect(() => () => stop(), []);
  effect(() => {
    if (!busy) return;
    let id = setInterval(() => E((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [busy]);
  async function start() {
    try {
      let stream = await navigator.mediaDevices.getUserMedia({ audio: true }),
        r = (rec.current = new MediaRecorder(stream)),
        chunks = [],
        id = Date.now();
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => {
        let dur = Math.round((Date.now() - id) / 1000);
        try {
          await set(id, new Blob(chunks, { type: r.mimeType }));
          add("records", { id, n: d.n, i, dur });
        } catch {
          M("Unable to store audio. Check browser storage.");
        }
      };
      r.start();
      E(0);
      B(true);
      M("");
    } catch {
      stop();
      M(
        "Microphone unavailable. Use HTTPS or localhost and allow access, or practise aloud and type below.",
      );
    }
  }
  return (
    <section>
      <h3>Record & compare</h3>
      <div className="row">
        <button className="primary" onClick={busy ? stop : start}>
          <Mic />
          {busy ? "Stop" : "Record"} {stamp(elapsed)}
        </button>
        {SR && (
          <button
            onClick={() => {
              try {
                let r = (speech.current = new SR());
                r.lang = "en-US";
                r.onresult = (e) =>
                  put("drafts", key, e.results[0][0].transcript);
                r.onerror = () =>
                  M("Recognition unavailable. Type your transcript.");
                r.start();
                M("Speak one sentence. Recognition may use a network service.");
              } catch {
                M("Type your transcript.");
              }
            }}
          >
            Dictate transcript
          </button>
        )}
      </div>
      <p>{msg}</p>
      <Draft id={key} label="Editable transcript" />
      {records
        .filter((x) => x.n === d.n && x.i === i)
        .map((x) => (
          <div key={x.id}>
            {new Date(x.id).toLocaleString()} · {stamp(x.dur)}
            <Clip id={x.id} />
          </div>
        ))}
      <Rating d={d} i={i} />
    </section>
  );
}
function Rating({ d, i }) {
  const k = "rating" + d.n + i,
    v = use((s) => s.drafts[k]);
  return (
    <div>
      Self-check ·{" "}
      {i === 2
        ? "Could you hear the target sounds?"
        : i === 6
          ? "Did you check verbs, punctuation and clarity?"
          : "Was your main point clear?"}
      <div className="row">
        {["Needs practice", "Getting there", "Clear"].map((x) => (
          <button
            className={v === x ? "active" : ""}
            key={x}
            onClick={() => {
              put("drafts", k, x);
              if (x !== "Clear") note(x + " · " + d.task, d.n, i);
            }}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
function Random() {
  let [p, P] = state("");
  return (
    <>
      <button
        onClick={() => P(prompts[Math.floor(Math.random() * prompts.length)])}
      >
        Random prompt
      </button>
      <p>{p}</p>
    </>
  );
}
function Activity({ d, i }) {
  let { n, rule, a, b, read, task } = d,
    other = days[n % 90],
    [sound, tip] = sounds[(n - 1) % sounds.length].split("|"),
    hist = use((s) => s.history),
    [show, H] = state(false);
  let model = d.model;
  return (
    <>
      {
        [
          <>
            <p>{rule}</p>
            <blockquote>
              {a}
              <br />
              {b}
            </blockquote>
            <Quiz {...{ n, i }} q={d.quiz} a={d.good} b={d.bad} why={rule} />
            <p>Change one detail. Say the sentence again from memory.</p>
            <Draft id={"g" + n} label={task} />
          </>,
          <>
            <p>
              Recall the meaning before flipping. Change the example to fit your
              life.
            </p>
            {d.words.map((w) => (
              <Word key={w.id} {...{ n, w }} />
            ))}
          </>,
          <>
            <h3>{sound}</h3>
            <p>{tip}</p>
            <Audio t={sound.split("·")[1]} />
            <blockquote>{b}</blockquote>
            <Audio t={b} />
            <p>
              Shadow the speaker, then record your own version. Compare rhythm
              and clarity.
            </p>
            <Recorder {...{ d, i }} />
          </>,
          <>
            <p>
              Listen once for the situation, then again for the exact words.
            </p>
            <Audio t={a + " " + b} />
            <Quiz
              {...{ n, i }}
              q="Which task fits this exchange?"
              a={task}
              b={other.task}
              why={a}
            />
            <Gap {...{ n, i }} label="Complete what you heard" text={b} />
            <details>
              <summary>Reveal transcript</summary>
              {a}
              <br />
              {b}
              <p>
                Repeat the reply. Notice how “{d.good}” fits here. {rule}
              </p>
            </details>
            <Draft id={"l" + n} label="Summarise in your own words" />
          </>,
          <>
            <h3>{task}</h3>
            <p>{a}</p>
            <p>
              {n < 16
                ? "Answer in a short sentence."
                : n < 46
                  ? "Answer → Reason → Example"
                  : n < 76
                    ? "Point → Reason → Example → Point"
                    : "Situation → Task → Action → Result"}{" "}
              · Aim for{" "}
              {stamp([30, 60, 120, 180, 240, 300][Math.floor((n - 1) / 15)])}
            </p>
            Prepare <Timer seconds={20} />
            <Random />
            <Recorder d={d} />
            <details>
              <summary>Sample response</summary>
              {b}
              <Audio t={b} />
            </details>
          </>,
          <>
            <p>
              Read for the main situation. Find one detail that supports your
              answer.
            </p>
            <blockquote>{read}</blockquote>
            <Audio t={read} />
            <Quiz
              {...{ n, i }}
              q="Which situation is most closely related?"
              a={task}
              b={other.task}
              why={read.split(".")[0]}
            />
            <Gap
              {...{ n, i }}
              text={read.split(". ").at(-1)}
              label="Recall the detail"
            />
            <Draft id={"r" + n} label="Retell the passage in two sentences" />
          </>,
          <>
            <h3>{task}</h3>
            <p>
              {n < 11
                ? "Write one clear sentence."
                : n < 31
                  ? "Write a short message."
                  : n < 46
                    ? "Write a journal entry."
                    : n < 76
                      ? "Write a paragraph with a supporting detail."
                      : n === 82
                        ? "Include a greeting, request, deadline and sign-off."
                        : "Write a professional response with a clear next step."}
            </p>
            <Draft id={"w" + n} />
            <details>
              <summary>Model answer</summary>
              {model}
            </details>
            <p>
              Check subject and verb, time markers and final punctuation. Read
              aloud and remove repetition.
            </p>
            <Rating d={d} i={i} />
            <button
              onClick={() => {
                let t = S().drafts["w" + n];
                if (t?.trim()) add("history", { n, t, id: Date.now() });
              }}
            >
              Save version
            </button>
            <button
              onClick={() => {
                let t = prompt("Original → correction");
                if (t) note(t, n, i);
              }}
            >
              Log correction
            </button>
            {hist
              .filter((x) => x.n === n)
              .map((x) => (
                <blockquote key={x.id}>
                  {new Date(x.id).toLocaleString()}
                  <br />
                  {x.t}
                </blockquote>
              ))}
          </>,
        ][i]
      }
      <section>
        <h3>Apply & review</h3>
        <p>{task}. Try it without notes, then compare your wording.</p>
        <button onClick={() => H(!show)}>Show feedback guide</button>
        {show && (
          <p>
            {rule} Try “{d.good}” in this exchange instead of “{d.bad}”. {a} {b}
          </p>
        )}
      </section>
    </>
  );
}
function Review({ n }) {
  let d = days[Math.max(0, n - 2)];
  return (
    <details>
      <summary>
        {n === 1 ? "Starting check" : "Recall day " + d.n} · {d.title}
      </summary>
      <Quiz n={d.n} i={0} q={d.quiz} a={d.good} b={d.bad} why={d.rule} />
    </details>
  );
}
function Plan({ d }) {
  let s = use(),
    { n } = d;
  return (
    <div className="card plan">
      <div className="between">
        <h2>Today's activities</h2>
        <small>{count(s, n)} of 7 complete</small>
      </div>
      {skills.map((x, i) => {
        let Icon = symbols[i];
        return (
          <button key={x} onClick={() => go(n, i)}>
            <span className={"square c" + i}>
              <Icon />
            </span>
            <span className="grow">
              {x}
              <small>
                {
                  [
                    d.title,
                    d.words[0].w + " + 4 more phrases",
                    sounds[(n - 1) % 14].split("|")[0],
                    d.a,
                    d.task,
                    "Read for meaning",
                    "Write in your own words",
                  ][i]
                }
              </small>
            </span>
            <small>{mins[i]} min</small>
            {s.done[n + "-" + i] ? <Check color="#059669" /> : <ChevronRight />}
          </button>
        );
      })}
    </div>
  );
}
function streak(s) {
  let x = 0,
    t = new Date();
  if (!s.secs[date()]) t.setDate(t.getDate() - 1);
  while (s.secs[date(t)]) {
    x++;
    t.setDate(t.getDate() - 1);
  }
  return x;
}
function Home({ d }) {
  let s = use(),
    { n } = d,
    k = count(s, n),
    next = skills.findIndex((_, i) => !s.done[n + "-" + i]);
  return (
    <>
      <div className="between welcome">
        <div>
          <h1>Welcome back{s.name ? ", " + s.name : ""}!</h1>
          <p>Let's make English part of your day.</p>
        </div>
        <span className="row date">
          <CalendarDays />
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
      <div className="hero">
        <div>
          <b className="badge">DAY {String(n).padStart(2, "0")} OF 90</b>
          <h1>{n === 1 ? "Introducing yourself" : d.title}</h1>
          <p>
            {n === 1
              ? "Learn basic sentence structure and make a confident first introduction."
              : d.task}
          </p>
          <div className="row meta">
            <Clock3 />
            60 min <span>•</span>
            <Layers />7 activities
          </div>
          <button
            className="primary"
            onClick={() => go(n, next < 0 ? null : next)}
          >
            {k === 7 ? "Review lesson" : k ? "Continue lesson" : "Start lesson"}
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="gridhome">
        <Plan d={d} />
        <div className="stack">
          <div className="card">
            <h2>Daily goal</h2>
            <div className="goal">
              <div
                className="ring"
                style={{
                  "--angle": Math.min(360, (s.secs[date()] || 0) / 10) + "deg",
                }}
              >
                <div>
                  <strong>{Math.floor((s.secs[date()] || 0) / 60)}</strong>
                  <small>of 60 min</small>
                </div>
              </div>
              <div>
                <b className="row">
                  <Flame color="#f47835" />
                  {streak(s)} day streak
                </b>
                <p>{k ? "Keep going!" : "Start your first activity today."}</p>
              </div>
            </div>
            <Link to="/16">
              View progress <ArrowRight />
            </Link>
          </div>
          <div className="card">
            <h2>Quick practice</h2>
            {[
              [4, "Review vocabulary", Layers],
              [7, "Speaking practice", Mic],
              [12, "Real-life conversations", MessagesSquare],
            ].map(([p, t, I], j) => (
              <Link className="quick" key={p} to={"/" + p}>
                <span className={"square c" + (j + 1)}>
                  <I />
                </span>
                {t}
                <ChevronRight />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
function Notes() {
  let s = use(),
    [t, T] = state("");
  return (
    <>
      <div className="row">
        <input
          placeholder="Phrase → correction"
          value={t}
          onChange={(e) => T(e.target.value)}
        />
        <button
          onClick={() => {
            if (t.trim()) note(t, s.day, 4);
            T("");
          }}
        >
          Add note
        </button>
      </div>
      {!s.notes.length && (
        <p>Missed questions and personal corrections will appear here.</p>
      )}
      {s.notes.map((x) => (
        <section key={x.id}>
          Day {x.n} · {skills[x.i]} ·{" "}
          {s.notes.filter((y) => y.t === x.t).length} occurrence(s)<p>{x.t}</p>
          <button onClick={() => go(x.n, x.i)}>Practise again</button>
          <button onClick={() => U({ notes: s.notes.filter((y) => y !== x) })}>
            Resolved
          </button>
        </section>
      ))}
    </>
  );
}
function Lesson({ d, i }) {
  let s = use(),
    { n } = d,
    k = count(s, n),
    milestone = [1, 30, 60, 90].includes(n);
  effect(() => {
    if (i == null) return;
    let id = setInterval(() => {
      if (!document.hidden) {
        let t = date();
        put("secs", t, (S().secs[t] || 0) + 1);
        put("sessions", n, (S().sessions[n] || 0) + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [n, i]);
  return (
    <>
      <div className="between">
        <button disabled={n === 1} onClick={() => go(n - 1)}>
          ← Previous
        </button>
        <button disabled={n === 90} onClick={() => go(n + 1)}>
          Next day →
        </button>
      </div>
      <div className="card">
        <small>
          Day {n} / 90 ·{" "}
          {["Foundation", "Intermediate", "Applied"][Math.floor((n - 1) / 30)]}{" "}
          · {k}/7 complete
        </small>
        <h1>{d.title}</h1>
        <p>
          Today's challenge · {d.task}. Use “{d.words[0].w}” in a new sentence.
        </p>
        <p>
          Session remaining · {stamp(Math.max(0, 3600 - (s.sessions[n] || 0)))}{" "}
          · Runs during activities
        </p>
        <Review n={n} />
        {milestone && (
          <details open={i == null}>
            <summary>
              {n === 1 ? "Baseline" : "Milestone"} assessment · Day {n}
            </summary>
            Complete all seven activities. Save a recording and a writing
            version before comparing your results.
            <Report n={n} />
          </details>
        )}
      </div>
      {i == null ? (
        <Plan d={d} />
      ) : (
        <div className="card">
          <div className="between">
            <h2>
              {i + 1}. {skills[i]}
            </h2>
            <Timer seconds={mins[i] * 60} />
          </div>
          <Activity {...{ d, i }} />
          <div className="row">
            <button onClick={() => go(n)}>All activities</button>
            <button
              className="primary"
              onClick={() => {
                put("done", n + "-" + i, true);
                go(n, i < 6 ? i + 1 : null);
              }}
            >
              Mark complete <Check />
            </button>
          </div>
        </div>
      )}
      {k === 7 && (
        <div className="card">
          <h2>Daily assessment</h2>
          <Gap
            n={n}
            text={d.a + " " + d.b}
            i={0}
            label="Recall today's exchange"
          />
          <Report n={n} />
        </div>
      )}
    </>
  );
}
function Report({ n }) {
  const s = use(),
    logs = s.logs.filter((x) => !n || x.n === n),
    errors = s.notes.filter((x) => !n || x.n === n),
    focus = skills
      .map((_, i) => errors.filter((x) => x.i === i))
      .sort((a, b) => b.length - a.length)[0][0];
  return (
    <>
      <div className="row">
        {[0, 1, 3, 5].map((i) => {
          let list = logs.filter((x) => x.i === i);
          return (
            <section key={i}>
              {skills[i]}
              <h3>
                {list.length
                  ? Math.round(
                      (list.filter((x) => x.ok).length / list.length) * 100,
                    ) + "%"
                  : "—"}
              </h3>
              <small>{list.length} attempts</small>
            </section>
          );
        })}
      </div>
      {[2, 4, 6].map((i) => (
        <p key={i}>
          {skills[i]} ·{" "}
          {n
            ? s.drafts["rating" + n + i] || "No self-rating yet"
            : Object.keys(s.drafts).filter(
                (k) => k.startsWith("rating") && k.endsWith(i),
              ).length + " self-ratings"}
        </p>
      ))}
      <p>
        {n === 90
          ? "Next four weeks · Repeat twice weekly and compare on Sundays. "
          : ""}
        {focus
          ? "Recommended review · " + days[focus.n - 1].rule
          : "Keep a recording and written sample to compare over time."}
      </p>
      {focus && (
        <button onClick={() => go(focus.n, focus.i)}>
          Review {skills[focus.i]} · Day {focus.n}
        </button>
      )}
    </>
  );
}
function Progress() {
  let s = use(),
    data = Object.entries(s.secs)
      .sort()
      .slice(-14)
      .map(([day, x]) => ({ day, minutes: +(x / 60).toFixed(2) }));
  return (
    <>
      <h3>
        {days.filter((d) => count(s, d.n) === 7).length} days complete ·{" "}
        {streak(s)} day streak ·{" "}
        {stamp(
          s.records.filter((x) => x.i === 4).reduce((a, x) => a + x.dur, 0),
        )}{" "}
        speaking recorded
      </h3>
      <p>Practice minutes · Last 14 active dates</p>
      {data.length ? (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="minutes" fill="#3569ef" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p>Open an activity to start tracking time.</p>
      )}
      <Report />
      <h2>Unfinished lessons</h2>
      {days
        .filter((d) => count(s, d.n) > 0 && count(s, d.n) < 7)
        .map((d) => (
          <button key={d.n} onClick={() => go(d.n)}>
            Day {d.n}
          </button>
        ))}
      <h2>Compare milestones</h2>
      {[1, 30, 60, 90].map((n) => (
        <details key={n}>
          <summary>Day {n}</summary>
          <Report n={n} />
          {s.records
            .filter((x) => x.n === n)
            .map((x) => (
              <Clip key={x.id} id={x.id} />
            ))}
          {s.history
            .filter((x) => x.n === n)
            .map((x) => (
              <p key={x.id}>{x.t}</p>
            ))}
        </details>
      ))}
      <h2>Writing history</h2>
      {s.history.map((x) => (
        <p key={x.id}>
          Day {x.n} · {x.t}
        </p>
      ))}
    </>
  );
}
async function backup() {
  let s = S(),
    audio = {};
  for (let x of s.records) {
    let blob = await get(x.id);
    if (blob)
      audio[x.id] = await new Promise((resolve, reject) => {
        let r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(blob);
      });
  }
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ s, audio, version: 1 })], {
      type: "application/json",
    }),
  );
  a.download = "English-" + date() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
async function restore(e) {
  try {
    let { s, audio, version } = JSON.parse(await e.target.files[0].text());
    if (
      version !== 1 ||
      !days[s.day - 1] ||
      Object.keys(empty).some(
        (k) =>
          typeof s[k] !== typeof empty[k] ||
          Array.isArray(s[k]) !== Array.isArray(empty[k]) ||
          s[k] == null,
      )
    )
      throw Error();
    if (!confirm("Replace local progress with this backup?")) return;
    for (let x of s.records)
      if (audio[x.id]?.startsWith("data:audio/"))
        await set(x.id, await (await fetch(audio[x.id])).blob());
    localStorage.english = JSON.stringify(s);
    location.reload();
  } catch {
    alert("Cannot restore this backup. Check file and storage space.");
  }
}
function Prefs() {
  let s = use(),
    [voices, V] = state([]);
  effect(() => {
    let f = () =>
      V(
        window.speechSynthesis
          ?.getVoices()
          .filter((v) => v.lang.startsWith("en")) || [],
      );
    f();
    window.speechSynthesis?.addEventListener("voiceschanged", f);
    return () =>
      window.speechSynthesis?.removeEventListener("voiceschanged", f);
  }, []);
  return (
    <>
      <label>
        Name{" "}
        <input
          value={s.name || ""}
          onChange={(e) => U({ name: e.target.value })}
        />
      </label>
      <p>
        <button onClick={() => U({ dark: !s.dark })}>Toggle theme</button>
      </p>
      <label>
        English voice{" "}
        <select value={s.voice} onChange={(e) => U({ voice: e.target.value })}>
          <option value="">Browser default</option>
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.name}>
              {v.lang} · {v.name}
            </option>
          ))}
        </select>
      </label>
      <Audio t="Welcome to English Naturally." />
      <p>
        Speech recognition may send audio to your browser provider. Progress and
        recordings stay in this browser. Backups include personal data.
      </p>
      <button onClick={backup}>Export backup</button>
      <label>
        Import backup <input type="file" accept=".json" onChange={restore} />
      </label>
    </>
  );
}
function Conversation({ start }) {
  let [idx, I] = state(start),
    [choice, C] = state(""),
    [who, n, a, b, c] = roles[idx],
    d = days[n - 1];
  return (
    <>
      <p>Scripted role-play · Choose your conversation partner.</p>
      <select
        value={idx}
        onChange={(e) => {
          I(+e.target.value);
          C("");
        }}
      >
        {roles.map(([w], i) => (
          <option key={w} value={i}>
            {w}
          </option>
        ))}
      </select>
      <p>Goal · Respond to the {who.toLowerCase()} and agree on a next step.</p>
      <blockquote>{a}</blockquote>
      <Audio t={a} />
      {[b, "Just get on with it.", "Sorry, could you say that again?"].map(
        (x) => (
          <button key={x} onClick={() => C(x)}>
            {x}
          </button>
        ),
      )}
      {choice && (
        <section>
          {choice === b
            ? "Clear and cooperative. You respond directly."
            : choice.startsWith("Sorry")
              ? "Polite clarification. Listen once more."
              : "This sounds impatient. Try a specific, respectful reply."}
          <blockquote>
            {choice === b
              ? c
              : choice.startsWith("Sorry")
                ? "Of course. " + a
                : "Is this a bad time?"}
          </blockquote>
          <p>Try “{b}” and continue in your own words.</p>
          <Recorder d={d} key={idx} />
        </section>
      )}
    </>
  );
}
function Library() {
  let [q, Q] = state("");
  return (
    <>
      <input
        value={q}
        onChange={(e) => Q(e.target.value)}
        placeholder="Search grammar"
      />
      <details>
        <summary>Sentence essentials & parts of speech</summary>
        <p>
          “Wow, the young chef quickly serves tea in cups and smiles.” Wow
          expresses a reaction (interjection). Chef names a person (noun). Young
          describes the chef (adjective). Quickly describes how (adverb). Serves
          expresses action (verb). In shows position (preposition). And joins
          ideas (conjunction). Replace the chef with she (pronoun). The
          identifies a particular chef (determiner).
        </p>
        <p>
          The chef serves tea. Subject → transitive verb → object. The chef
          smiles. An intransitive verb needs no object. The chef is happy. A
          complement describes the subject. In “She can cook”, can helps the
          main verb express ability.
        </p>
        <p>
          “In the kitchen” is a phrase. “She cooks” has a subject and verb, so
          it is a clause and a simple sentence. “She cooks, and he cleans” joins
          independent clauses into a compound sentence. “She cooks when he
          visits” is complex because the time clause depends on the main idea.
        </p>
      </details>
      {forms
        .filter((x) => x.join(" ").toLowerCase().includes(q.toLowerCase()))
        .map(([t, a, b, c, m]) => (
          <details key={t}>
            <summary>{t}</summary>
            {m}
            <p>
              {a} {b} {c}
            </p>
            <p>
              {a
                .replace(/^I /, "We ")
                .replace(" am ", " are ")
                .replace(" was ", " were ")}{" "}
              {c.replace("you", "they")}
            </p>
          </details>
        ))}
      {days
        .filter((d) =>
          (d.title + d.rule).toLowerCase().includes(q.toLowerCase()),
        )
        .map((d) => (
          <details key={d.n}>
            <summary>
              {d.n}. {d.title}
            </summary>
            {d.rule}
            <blockquote>
              {d.a} {d.b}
            </blockquote>
            {d.read}
            <p>
              Watch for “{d.bad}” in the quiz. Here we need “{d.good}”.
            </p>
            <button onClick={() => go(d.n, 0)}>Practise</button>
          </details>
        ))}
    </>
  );
}
function Tools({ p, d }) {
  let s = use(),
    [idx, I] = state(0),
    due = days
      .flatMap((x) => x.words)
      .filter((x) => s.cards[x.id]?.due <= Date.now());
  if (p === 2)
    return days.map((x) => (
      <button className="journey" key={x.n} onClick={() => go(x.n)}>
        <b>Day {x.n}</b>
        <span className="grow">{x.title}</span>
        <small>{count(s, x.n)}/7</small>
        <ChevronRight />
      </button>
    ));
  if (p === 3) return <Library />;
  if (p === 4)
    return (
      <>
        <h3>{due.length} cards due</h3>
        {due.map((x) => (
          <Word key={x.id} w={x} n={Math.floor(x.id / 5) + 1} />
        ))}
        <h2>Day {d.n}</h2>
        <Activity d={d} i={1} />
      </>
    );
  if (p === 10)
    return (
      <>
        <div className="hero mini" />
        <p>{thinking[idx]}</p>
        <b>{d.words[0].w}</b>
        <div className="row">
          <Timer seconds={30} />
          <button onClick={() => I((idx + 1) % thinking.length)}>
            Next challenge
          </button>
        </div>
        {d.n <= 30 && (
          <details>
            <summary>తెలుగు సహాయం</summary>ప్రతి పదాన్ని అనువదించకుండా, కనిపించే వస్తువుకు
            ఇంగ్లీషులో పేరు చెప్పండి. చిన్న వాక్యంతో మొదలుపెట్టండి.
          </details>
        )}
        <Recorder d={d} />
      </>
    );
  if (p === 11)
    return natural.map(([a, b, c]) => (
      <section key={a}>
        {a}
        <h3>{b}</h3>
        {c}
        <Audio t={b} />
        <Draft id={a} label="Use this in a new situation" />
      </section>
    ));
  if (p === 12 || p === 14)
    return (
      <>
        {p === 14 && (
          <>
            <p>Structure your story · Situation → Task → Action → Result</p>
            <Random />
          </>
        )}
        <Conversation start={p === 14 ? 13 : 0} />
      </>
    );
  if (p === 13)
    return (
      <>
        <p>
          Try What → Why → Example. Record twice. Replace repeated words with a
          pause and ask a follow-up before you respond.
        </p>
        {[62, 63, 65, 71, 72, 73, 74, 78, 80, 81, 83, 84, 85, 87, 88].map(
          (n) => (
            <button key={n} onClick={() => go(n, 4)}>
              {days[n - 1].task}
            </button>
          ),
        )}
        <Draft
          id="accuracy"
          label="Accuracy · Check verb forms and word order"
        />
        <Draft
          id="impact"
          label="Effectiveness · Could your listener explain your point?"
        />
      </>
    );
  return p === 15 ? <Notes /> : p === 16 ? <Progress /> : <Prefs />;
}
function App() {
  let { pathname } = useLocation(),
    [, page, num, skill] = pathname.split("/"),
    p = +page || 0,
    s = use(),
    d = days[(+num || s.day) - 1] || days[0],
    i = skill == null ? null : +skill,
    [open, O] = state(false);
  effect(() => {
    window.scrollTo(0, 0);
    O(false);
    window.speechSynthesis?.cancel();
    if (num) U({ day: d.n });
  }, [pathname]);
  return (
    <div className={s.dark ? "app dark" : "app"}>
      {open && <div className="shade" onClick={() => O(false)} />}
      <aside className={open ? "open" : ""}>
        <Link className="brand" to="/">
          <span>
            <BookOpen />
          </span>
          English Naturally
        </Link>
        {names.map((name, j) => {
          let Icon = icons[j];
          return (
            <React.Fragment key={name}>
              {[0, 3, 10, 15].includes(j) && (
                <h6>
                  {
                    {
                      0: "Overview",
                      3: "Skills",
                      10: "Practice",
                      15: "Personal",
                    }[j]
                  }
                </h6>
              )}
              <Link className={j === p ? "nav active" : "nav"} to={"/" + j}>
                <Icon />
                {name}
              </Link>
            </React.Fragment>
          );
        })}
      </aside>
      <main>
        <header>
          <button className="mobile" aria-label="Menu" onClick={() => O(true)}>
            <Menu />
          </button>
          <b>{names[p]}</b>
          <span className="grow" />
          <button
            className="theme"
            aria-label="Change theme"
            onClick={() => U({ dark: !s.dark })}
          >
            {s.dark ? <Sun /> : <Moon />}
          </button>
          <Link className="avatar" to="/17">
            {s.name ? s.name[0].toUpperCase() : <GraduationCap />}
          </Link>
        </header>
        <article key={pathname}>
          {!p ? (
            <Home d={d} />
          ) : p === 1 || (p >= 5 && p <= 9) ? (
            <Lesson d={d} i={p === 1 ? i : p - 3} />
          ) : (
            <div className="card">
              <h1>{names[p]}</h1>
              <Tools p={p} d={d} />
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
