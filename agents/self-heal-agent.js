const fs = require("fs");
const path = require("path");

function applySimpleHealing(testContent, fixData) {
  let healedContent = testContent;
  const appliedFixes = [];

  const combinedSuggestions = [
    ...(fixData.suggestions || []),
    fixData.rootCause || "",
    fixData.recommendedNextAction || "",
  ].join(" ");

  if (
    combinedSuggestions.includes("URL") ||
    combinedSuggestions.includes("reachable") ||
    combinedSuggestions.includes("ERR_NAME_NOT_RESOLVED")
  ) {
    if (healedContent.includes("https://example.com")) {
      healedContent = healedContent.replaceAll(
        "https://example.com",
        "https://playwright.dev"
      );
      appliedFixes.push("Replaced example.com with playwright.dev");
    }
  }

  if (
    combinedSuggestions.includes("page title") ||
    combinedSuggestions.includes("toHaveTitle")
  ) {
    healedContent = healedContent.replace(
      /toHaveTitle\([^)]*\)/g,
      "toHaveTitle(/Playwright/)"
    );
    appliedFixes.push("Updated title assertion to /Playwright/");
  }

  return {
    healedContent,
    appliedFixes,
  };
}

function runSelfHealAgent() {
  const originalTestPath = path.join(__dirname, "..", "tests", "generated-test.spec.js");
  const healedTestPath = path.join(__dirname, "..", "tests", "healed-generated-test.spec.js");
  const backupTestPath = path.join(__dirname, "..", "tests", "generated-test.spec.backup.js");
  const fixSuggestionsPath = path.join(__dirname, "..", "outputs", "fix-suggestions.json");
  const outputPath = path.join(__dirname, "..", "outputs", "healing-summary.json");

  if (!fs.existsSync(originalTestPath)) {
    throw new Error("Original test file not found: tests/generated-test.spec.js");
  }

  if (!fs.existsSync(fixSuggestionsPath)) {
    throw new Error("Fix suggestions file not found: outputs/fix-suggestions.json");
  }

  const originalContent = fs.readFileSync(originalTestPath, "utf-8");
  const fixData = JSON.parse(fs.readFileSync(fixSuggestionsPath, "utf-8"));

  fs.writeFileSync(backupTestPath, originalContent);

  const { healedContent, appliedFixes } = applySimpleHealing(originalContent, fixData);

  fs.writeFileSync(healedTestPath, healedContent);

  const summary = {
    timestamp: new Date().toISOString(),
    originalTestFile: "tests/generated-test.spec.js",
    backupTestFile: "tests/generated-test.spec.backup.js",
    healedTestFile: "tests/healed-generated-test.spec.js",
    totalAppliedFixes: appliedFixes.length,
    appliedFixes,
    status: appliedFixes.length > 0 ? "HEALED_VERSION_CREATED" : "NO_CHANGES_APPLIED",
  };

  fs.writeFileSync(outputPath, JSON.stringify(summary, null, 2));

  return summary;
}

module.exports = { runSelfHealAgent };