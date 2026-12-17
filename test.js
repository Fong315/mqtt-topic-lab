const test = require("node:test"),
  assert = require("node:assert/strict"),
  match = require("./match");
for (const [status, cases] of Object.entries({
  match: [
    ["a/#", "a"],
    ["a/+", "a/"],
    ["+/+", "/"],
    ["$SYS/#", "$SYS/status"],
    ["+/x", "😀/x"],
    ["#", "a".repeat(65535)],
  ],
  miss: [
    ["a/+", "a"],
    ["a", "a/"],
    ["a", "A"],
    ["#", "$SYS/a"],
    ["+/x", "$SYS/x"],
    ["a", " a"],
  ],
  invalid: [
    ["#/+", "x"],
    ["a+", "a"],
    ["", "x"],
    ["+", ""],
    ["#", "a/+"],
    ["#", "\0"],
    ["#", "界".repeat(21846)],
  ],
})) {
  cases.forEach(([a, b], i) =>
    test(status + " " + i, () => assert.equal(match(a, b).status, status)),
  );
}
