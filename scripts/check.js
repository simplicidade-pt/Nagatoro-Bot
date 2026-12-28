const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function collectJsFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(full));
    } else if (entry.name.endsWith(".js")) {
      results.push(full);
    }
  }
  return results;
}

const files = collectJsFiles(path.join(__dirname, "..", "src"));
let passed = 0;
let failed = 0;

for (const file of files) {
  try {
    execFileSync(process.execPath, ["--check", file]);
    passed++;
  } catch (err) {
    console.error(`FAIL: ${file}\n${err.message}`);
    failed++;
  }
}

console.log(`Syntax check: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
