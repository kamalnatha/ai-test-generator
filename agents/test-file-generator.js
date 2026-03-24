const fs = require("fs");
const path = require("path");

function indentCode(code) {
  if (!code) {
    return "  console.log('No Playwright code found in output.json');";
  }

  return code
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");
}

function generatePlaywrightSpec(data) {
  const testName = data.requirement || "Generated test";

  return `const { test, expect } = require('@playwright/test');

test('${testName}', async ({ page }) => {
${indentCode(data.playwrightCode)}
});
`;
}

function createTestFile(data) {
  const outputPath = path.join(__dirname, "..", "tests", "generated-test.spec.js");
  const content = generatePlaywrightSpec(data);

  fs.writeFileSync(outputPath, content);
  return outputPath;
}

module.exports = { createTestFile };