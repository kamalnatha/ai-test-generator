require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { generateTestAssets } = require("./agents/test-generator");

const USE_MOCK = true;

async function main() {
  const requirement =
    process.argv[2] || "Login test for banking application";

  const result = await generateTestAssets(requirement, { useMock: USE_MOCK });

  if (!result) {
    console.log("No result generated");
    return;
  }

  const outputPath = path.join(__dirname, "outputs", "output.json");

  console.log("\n=== OUTPUT JSON ===\n");
  console.log(JSON.stringify(result, null, 2));

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
  console.log(`\nSaved to ${outputPath}`);
}

main();