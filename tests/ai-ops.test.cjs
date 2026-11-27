"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function boot() {
  const html = fs.readFileSync(path.join(__dirname, "../demos/ai-ops/index.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(script, "inline workflow script exists");
  const nodes = Object.fromEntries(["start", "approve", "reject", "reset", "log", "status"].map(id => [id, { textContent: "", disabled: false }]));
  const phases = Array.from({ length: 4 }, () => ({ classList: { toggle() {} } }));
  vm.runInNewContext(script[1], { document: { getElementById: id => nodes[id], querySelectorAll: () => phases } });
  nodes.reset.onclick();
  return nodes;
}

test("approval and rejection cannot bypass analysis", () => {
  const n = boot();
  assert.equal(n.approve.disabled, true);
  assert.equal(n.reject.disabled, true);
  const before = n.log.textContent;
  n.approve.onclick();
  n.reject.onclick();
  assert.equal(n.log.textContent, before);
  assert.equal(n.status.textContent, "No changes performed.");
});

test("analysis requires a decision and approval records exactly one simulated action", () => {
  const n = boot();
  n.start.onclick();
  assert.equal(n.approve.disabled, false);
  assert.equal(n.reject.disabled, false);
  assert.doesNotMatch(n.log.textContent, /SIMULATED ACTION:/);
  n.approve.onclick();
  assert.match(n.log.textContent, /APPROVED:/);
  assert.match(n.log.textContent, /SIMULATED ACTION:/);
  assert.equal(n.approve.disabled, true);
  assert.equal(n.reject.disabled, true);
  const after = n.log.textContent;
  n.approve.onclick();
  n.reject.onclick();
  n.start.onclick();
  assert.equal(n.log.textContent, after);
});

test("rejection is terminal until reset and never records an action", () => {
  const n = boot();
  n.start.onclick();
  n.reject.onclick();
  assert.match(n.log.textContent, /REJECTED:/);
  assert.doesNotMatch(n.log.textContent, /SIMULATED ACTION:/);
  assert.equal(n.approve.disabled, true);
  assert.equal(n.reject.disabled, true);
  const after = n.log.textContent;
  n.approve.onclick();
  assert.equal(n.log.textContent, after);
  n.reset.onclick();
  assert.equal(n.start.disabled, false);
  assert.equal(n.approve.disabled, true);
  assert.equal(n.reject.disabled, true);
  assert.doesNotMatch(n.log.textContent, /REJECTED:/);
  n.start.onclick();
  n.approve.onclick();
  assert.match(n.log.textContent, /SIMULATED ACTION:/);
});
