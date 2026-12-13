// For the workflow (.github/workflows/deploy.yml): the browser tests run in shards, and this shows that the shards
// together ran every test of the suite exactly once, by the identity of each test and not by a count.
//
//   node scripts/ci-browser-tests.mjs ids report.json            the identity of every test in a Playwright JSON
//                                                                report, one per line: project, file:line:column, title
//   node scripts/ci-browser-tests.mjs ran report.json            the same, but only tests that ran and passed at the
//                                                                first try; any other test makes it fail
//   node scripts/ci-browser-tests.mjs check all.txt shard.txt…   fails unless the shard lists together hold every line
//                                                                of all.txt once, and nothing else
import { readFileSync } from "node:fs";

const [mode, ...files] = process.argv.slice(2);
const lines = (file) => readFileSync(file, "utf8").split("\n").filter(Boolean);

const tests = (file) => {
  const report = JSON.parse(readFileSync(file, "utf8"));
  const out = [];
  const walk = (suite, path) => {
    for (const child of suite.suites || []) walk(child, [...path, child.title]);
    for (const spec of suite.specs || []) {
      for (const test of spec.tests) {
        out.push({ id: [test.projectName, `${spec.file}:${spec.line}:${spec.column}`, [...path, spec.title].join(" › ")].join("\t"), test });
      }
    }
  };
  for (const file of report.suites || []) walk(file, []);
  return out;
};

if (mode === "ids") {
  console.log(tests(files[0]).map((t) => t.id).sort().join("\n"));
} else if (mode === "ran") {
  const all = tests(files[0]);
  const bad = all.filter(({ test }) => test.status !== "expected" || test.results.length !== 1 || test.results[0].status !== "passed");
  for (const { id, test } of bad) console.error(`not passed at the first try (${test.status}, ${test.results.length} result(s)): ${id}`);
  if (bad.length || !all.length) { console.error(`${bad.length} of ${all.length} tests did not pass at the first try`); process.exit(1); }
  console.log(all.map((t) => t.id).sort().join("\n"));
} else if (mode === "check") {
  const [whole, ...parts] = files;
  const expected = lines(whole);
  const seen = new Map();
  parts.forEach((part) => { for (const id of lines(part)) seen.set(id, [...(seen.get(id) || []), part]); });
  const known = new Set(expected);
  const twiceListed = expected.length - known.size;
  const missing = expected.filter((id) => !seen.has(id));
  const twice = [...seen].filter(([, where]) => where.length > 1);
  const unknown = [...seen.keys()].filter((id) => !known.has(id));
  for (const id of missing) console.error(`ran in no shard: ${id}`);
  for (const [id, where] of twice) console.error(`ran ${where.length} times (${where.join(", ")}): ${id}`);
  for (const id of unknown) console.error(`not a test of the suite: ${id}`);
  parts.forEach((part) => console.log(`${part}: ${lines(part).length} tests`));
  console.log(`suite: ${expected.length} tests; ran exactly once: ${expected.length - missing.length - twice.filter(([id]) => known.has(id)).length}`);
  if (!expected.length || twiceListed || missing.length || twice.length || unknown.length) process.exit(1);
} else {
  console.error("usage: ci-browser-tests.mjs ids|ran report.json | check all.txt shard.txt…");
  process.exit(2);
}
