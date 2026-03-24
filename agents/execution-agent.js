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

async function runExecutionAgent() {
  const result = await runCommand("npx playwright test tests/generated-test.spec.js");

  const executionSummary = {
    timestamp: new Date().toISOString(),
    status: result.success ? "PASS" : "FAIL",
    stdout: result.stdout,
    stderr: result.stderr,
    error: result.error,
  };

  const outputPath = path.join(__dirname, "..", "outputs", "execution-result.json");
  fs.writeFileSync(outputPath, JSON.stringify(executionSummary, null, 2));

  return executionSummary;
}

module.exports = { runExecutionAgent };