import { test } from "node:test";
import assert from "node:assert/strict";
import { days, skills, schedule, norm, count, stamp } from "./engine.js";
test("90 distinct daily lessons, 630 activities and 450 contextual entries", () => {
  assert.equal(days.length, 90);
  for (const k of ["model", "read", "task", "quiz", "rule", "title"])
    assert.equal(new Set(days.map((d) => d[k])).size, 90);
  assert.equal(days.flatMap((d) => d.activities).length, 630);
  assert.equal(
    new Set(days.flatMap((d) => d.words.map((w) => w.id))).size,
    450,
  );
});
days.forEach((d, j) =>
  test("Day " + d.n, () => {
    assert.equal(d.n, j + 1);
    assert.deepEqual(
      d.activities.map((x) => x.name),
      skills,
    );
    assert.deepEqual(
      d.activities.map((x) => x.time),
      [10, 8, 7, 10, 10, 8, 7],
    );
    assert.equal(
      d.activities.reduce((a, x) => a + x.time, 0),
      60,
    );
    assert.equal(d.quiz.replace("____", d.good), d.a + " " + d.b);
    assert.notEqual(norm(d.good), norm(d.bad));
    assert.equal(d.words.length, 5);
    for (let w of d.words) {
      assert(w.pos && w.m && w.example.includes(w.w));
      assert.notEqual(w.w, days[(j + 13) % 90].words[w.id % 5].w);
    }
  }),
);
test("review intervals and retry", () => {
  let c;
  for (let n of [1, 3, 7, 14, 30]) {
    c = schedule(c, true, 0);
    assert.equal(c.due, n * 86400000);
  }
  assert.equal(schedule(c, false, 0).step, 0);
  assert.equal(count({ done: { "1-0": true, "2-0": true } }, 1), 1);
  assert.equal(stamp(3600), "60:00");
});
