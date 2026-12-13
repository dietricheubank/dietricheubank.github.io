"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function boot() {
  const html = fs.readFileSync(path.join(__dirname, "../tools/priority-scoring/v2.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(script);
  const nodes = new Map();
  const document = {
    getElementById(id) {
      if (!nodes.has(id)) nodes.set(id, { value: id === "capacity" ? "18" : "", addEventListener() {} });
      return nodes.get(id);
    },
    querySelectorAll() { return []; }
  };
  const ctx = vm.createContext({ document });
  vm.runInContext(script[1], ctx);
  return { run: code => vm.runInContext(code, ctx), nodes };
}

test("cycles invalidate the model and disable export", () => {
  const { run, nodes } = boot();
  assert.equal(run("check()"), "");
  run('items[0].deps = "A2"; items[1].deps = "A1"; render()');
  assert.match(run("check()"), /cycle/);
  assert.equal(nodes.get("export").disabled, true);
  run('items[1].deps = ""; render()');
  assert.equal(run("check()"), "");
  assert.equal(nodes.get("export").disabled, false);
});

test("surrounding ID whitespace cannot silently break dependency matching", () => {
  const { run } = boot();
  run('items[2].id = " A3 "');
  assert.match(run("check()"), /IDs without surrounding spaces/);
});

test("valid dependency chains respect capacity and select prerequisites", () => {
  const { run } = boot();
  run('items = items.filter(p => ["A3", "A4"].includes(p.id)); $("capacity").value = "5"');
  assert.equal(run("check()"), "");
  assert.equal(run('shortlist().selected.has("A4")'), false);
  run('$("capacity").value = "9"');
  assert.equal(run("shortlist().selected.size"), 2);
  assert.equal(run("shortlist().used"), 9);
});

test("CSV cells neutralize spreadsheet formulas and preserve ordinary quoting", () => {
  const { run } = boot();
  assert.equal(run("csvCell(\"=1+1\")"), "\"'=1+1\"");
  assert.equal(run("csvCell(\"  +1\")"), "\"'  +1\"");
  assert.equal(run("csvCell(\"-1\")"), "\"'-1\"");
  assert.equal(run("csvCell(\"@SUM(A1)\")"), "\"'@SUM(A1)\"");
  assert.equal(run("csvCell(\"\\ttext\")"), "\"'\ttext\"");
  assert.equal(run("csvCell(\"A,\\\"B\\\"\")"), "\"A,\"\"B\"\"\"");
  assert.equal(run("csvCell(3)"), "\"3\"");
});

test("editable controls retain distinct accessible names after sorting and rerendering", () => {
  const { run, nodes } = boot();
  const verify = () => {
    const markup = nodes.get("weights").innerHTML + nodes.get("rows").innerHTML;
    const controls = [...markup.matchAll(/<(?:input|button)\b[^>]*>/g)];
    assert.ok(controls.length > 0);
    const names = controls.map(([tag]) => {
      const label = tag.match(/aria-label="([^"]+)"/);
      assert.ok(label, "Missing accessible name: " + tag);
      return label[1];
    });
    assert.equal(new Set(names).size, names.length);
    assert.ok(names.includes("Criterion 1 weight percent"));
    assert.ok(names.includes("Initiative 1 criterion 1 score"));
    assert.ok(names.includes("Remove initiative 1"));
    assert.equal(names.length, run("criteria.length * 2 + items.reduce((n, p) => n + p.rating.length + 6, 0)"));
  };
  verify();
  run("items.reverse(); render()");
  verify();
});

test("invalid weights, duplicate IDs and missing dependencies block export", () => {
  const { run, nodes } = boot();
  run('criteria[0].weight = 29; render()');
  assert.match(run("check()"), /Weights must total 100%/);
  assert.equal(nodes.get("export").disabled, true);
  run('criteria[0].weight = 30; items[1].id = "A1"; render()');
  assert.match(run("check()"), /IDs must be unique/);
  assert.equal(nodes.get("export").disabled, true);
  run('items[1].id = "A2"; items[1].deps = "missing"; render()');
  assert.match(run("check()"), /dependency must reference/);
  assert.equal(nodes.get("export").disabled, true);
  run('items[1].deps = ""; render()');
  assert.equal(run("check()"), "");
  assert.equal(nodes.get("export").disabled, false);
});

test("zero capacity selects nothing and negative or fractional capacity is invalid", () => {
  const { run, nodes } = boot();
  run('$("capacity").value = "0"; render()');
  assert.equal(run("check()"), "");
  assert.equal(run("shortlist().selected.size"), 0);
  assert.equal(run("shortlist().used"), 0);
  for (const capacity of ["-1", "1.5"]) {
    run('$("capacity").value = ' + JSON.stringify(capacity) + '; render()');
    assert.match(run("check()"), /Capacity must be a nonnegative integer/);
    assert.equal(nodes.get("export").disabled, true);
  }
});
