const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function analyzeFailureWithAI(executionData) {
  const OpenAI = require("openai");

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
You are a senior QA Automation Architect and Playwright expert.

Analyze the following Playwright test execution result and return ONLY valid JSON.

Return this exact JSON structure:
{
  "status": "FAIL",
  "rootCause": "short explanation",
  "suggestions": [
    "suggestion 1",
    "suggestion 2"
  ],
  "recommendedNextAction": "one practical next step"
}

Execution Result:
${JSON.stringify(executionData, null, 2)}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content:
          "You are an expert in Playwright, automation debugging, and self-healing testing systems. Return only valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.2,
  });

  return JSON.parse(response.choices[0].message.content);
}

function analyzeFailureWithRules(executionData) {
  const errorText = `${executionData.error || ""}\n${executionData.stdout || ""}\n${executionData.stderr || ""}`;

  const suggestions = [];
  let rootCause = "Unable to determine exact root cause from logs.";

  if (errorText.includes("ERR_NAME_NOT_RESOLVED")) {
    rootCause = "The target URL could not be resolved by the browser.";
    suggestions.push("Check if the URL is correct and reachable");
    suggestions.push("Verify internet, DNS, proxy, or firewall settings");
  }

  if (errorText.includes("Timeout")) {
    rootCause = "The test likely failed because the page or element did not become ready in time.";
    suggestions.push("Increase timeout or add proper wait conditions");
  }

  if (errorText.includes("page.fill")) {
    rootCause = "The input selector may be incorrect, missing, or not visible.";
    suggestions.push("Check whether the input selector exists and is visible");
  }

  if (errorText.includes("page.click")) {
    rootCause = "The button selector may be incorrect or the element may not be clickable.";
    suggestions.push("Check whether the button selector is correct and clickable");
  }

  if (errorText.includes("toHaveTitle")) {
    rootCause = "The expected page title did not match the actual page title.";
    suggestions.push("Verify the page title expectation matches the actual page");
  }

  if (suggestions.length === 0) {
    suggestions.push("Review stdout and locator strategy for the failure");
  }

  return {
    status: "FAIL",
    rootCause,
    suggestions,
    recommendedNextAction: suggestions[0],
  };
}

async function runFixingAgent(executionData, options = {}) {
  const { useMock = true, useAI = false } = options;
  let fixResult;

  if (executionData.status === "PASS") {
    fixResult = {
      status: "PASS",
      rootCause: "No failure detected.",
      suggestions: ["No action required"],
      recommendedNextAction: "Proceed with next test or pipeline step.",
    };
  } else if (useMock) {
    fixResult = {
      status: "FAIL",
      rootCause: "Mock analysis: simulated AI diagnosis for development mode.",
      suggestions: [
        "Check the target URL and selectors",
        "Validate whether the environment is reachable",
      ],
      recommendedNextAction: "Update the test data and rerun the generated test.",
    };
  } else if (useAI) {
    try {
      fixResult = await analyzeFailureWithAI(executionData);
    } catch (error) {
      console.error("AI fixing agent failed. Falling back to rule-based analysis.");
      console.error(error.message);
      fixResult = analyzeFailureWithRules(executionData);
    }
  } else {
    fixResult = analyzeFailureWithRules(executionData);
  }

  const outputPath = path.join(__dirname, "..", "outputs", "fix-suggestions.json");
  fs.writeFileSync(outputPath, JSON.stringify(fixResult, null, 2));

  return fixResult;
}

module.exports = { runFixingAgent };