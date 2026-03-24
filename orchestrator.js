const fs = require("fs");
const path = require("path");
const { createTestFile } = require("./agents/test-file-generator");
const { runExecutionAgent } = require("./agents/execution-agent");
const { runFixingAgent } = require("./agents/fix-agent");
const { runSelfHealAgent } = require("./agents/self-heal-agent");
const { runHealedTest } = require("./agents/rerun-agent");

const FIX_AGENT_MODE = "mock"; // use: "mock", "rules", or "ai"

function saveJson(fileName, data) {
  const outputPath = path.join(__dirname, "outputs", fileName);
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
}

async function main() {
  const outputJsonPath = path.join(__dirname, "outputs", "output.json");

  if (!fs.existsSync(outputJsonPath)) {
    console.error("outputs/output.json not found. Run node index.js first.");
    return;
  }

  const rawData = fs.readFileSync(outputJsonPath, "utf-8");
  const parsedData = JSON.parse(rawData);

  console.log("\n=== STEP 1: GENERATING TEST FILE ===\n");
  const testFilePath = createTestFile(parsedData);
  console.log(`Test file created: ${testFilePath}`);

  console.log("\n=== STEP 2: RUNNING GENERATED TEST ===\n");
  const executionData = await runExecutionAgent();
  console.log(JSON.stringify(executionData, null, 2));

  console.log("\n=== STEP 3: ANALYZING RESULT ===\n");
  const fixData = await runFixingAgent(executionData, {
    useMock: FIX_AGENT_MODE === "mock",
    useAI: FIX_AGENT_MODE === "ai",
  });
  console.log(JSON.stringify(fixData, null, 2));

  console.log("\n=== STEP 4: SELF-HEALING TEST ===\n");
  const healingData = runSelfHealAgent();
  console.log(JSON.stringify(healingData, null, 2));

  console.log("\n=== STEP 5: RERUN HEALED TEST ===\n");
  const rerunData = await runHealedTest();
  console.log(JSON.stringify(rerunData, null, 2));

  const loopSummary = {
    timestamp: new Date().toISOString(),
    executionStatus: executionData.status,
    rerunStatus: rerunData.status,
    fixingMode: FIX_AGENT_MODE,
    rootCause: fixData.rootCause,
    suggestions: fixData.suggestions,
    recommendedNextAction: fixData.recommendedNextAction,
    totalAppliedFixes: healingData.totalAppliedFixes,
    appliedFixes: healingData.appliedFixes,
  };

  saveJson("loop-summary.json", loopSummary);

  console.log("\n=== STEP 6: FINAL LOOP SUMMARY ===\n");
  console.log(JSON.stringify(loopSummary, null, 2));
  console.log("\nSaved outputs/loop-summary.json");
}

main();