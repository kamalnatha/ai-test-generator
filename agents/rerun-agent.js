const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

function runCommand(command) {
  return new Promise((resolve) => {
    exec(command, { cwd: path.join(__dirname, "..") }, (error, stdout, stderr) => {
      resolve({
        success: !error,
        stdout,
        stderr,
        error: error ? error.message : null,
      });
    });
  });
}

async function runHealedTest() {
  const healedTestPath = path.join(__dirname, "..", "tests", "healed-generated-test.spec.js");
  const outputPath = path.join(__dirname, "..", "outputs", "rerun-result.json");

  if (!fs.existsSync(healedTestPath)) {
    throw new Error("Healed test file not found: tests/healed-generated-test.spec.js");
  }

  const result = await runCommand("npx playwright test tests/healed-generated-test.spec.js");

  const rerunSummary = {
    timestamp: new Date().toISOString(),
    status: result.success ? "PASS" : "FAIL",
    stdout: result.stdout,
    stderr: result.stderr,
    error: result.error,
  };

  fs.writeFileSync(outputPath, JSON.stringify(rerunSummary, null, 2));

  return rerunSummary;
}

module.exports = { runHealedTest };