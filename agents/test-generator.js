function getMockResponse(requirement) {
  return {
    requirement,
    testScenarios: [
      "Verify login with valid credentials",
      "Verify login with invalid password"
    ],
    testSteps: [
      "Open login page",
      "Enter username",
      "Enter password",
      "Click login"
    ],
    playwrightCode: `await page.goto('https://playwright.dev');
await expect(page).toHaveTitle(/Playwright/);`
  };
}

async function generateTestAssets(requirement, options = {}) {
  const { useMock = true } = options;

  if (useMock) {
    return getMockResponse(requirement);
  }

  const OpenAI = require("openai");
  require("dotenv").config();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
Return ONLY valid JSON with the following keys:
- requirement
- testScenarios
- testSteps
- playwrightCode

Requirement:
${requirement}
`;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content: "You are a senior QA Automation Architect. Return only valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.2
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error("Error generating test assets:");
    console.error(error.message);
    if (error.status) {
      console.error("Status:", error.status);
    }
    return null;
  }
}

module.exports = { generateTestAssets };