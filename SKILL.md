# AI Test Generator - Skills & Capabilities

## 📋 Project Overview

**AI Test Generator** is an automated testing framework that leverages AI (OpenAI GPT-4) to intelligently generate Playwright test specifications from natural language test requirements. It streamlines the process of creating comprehensive test automation scripts.

---

## 🎯 Core Skills & Features

### 1. **AI-Powered Test Generation**

- Converts natural language test requirements into structured test data
- Uses OpenAI GPT-4 API to generate intelligent test scenarios
- Produces test steps and Playwright code automatically
- Mock mode available for development/testing without API calls

### 2. **Test Scenario Creation**

- Generates multiple test scenarios from a single requirement
- Creates meaningful test steps (setup, execution, verification)
- Captures edge cases and validation flows
- Example: "Payment flow test" → Multiple scenarios (success, failure, edge cases)

### 3. **Playwright Code Generation**

- Automatically generates Playwright test automation code
- Produces browser interaction commands (goto, assertions, etc.)
- Creates properly structured test files with expectations and validations
- Handles page navigation, expectations, and element verification

### 4. **Test File Generation Pipeline**

- **Step 1**: Parse requirement → Generate test data via AI (index.js)
- **Step 2**: Transform JSON data → Create .spec.js Playwright test file (generate-test-file.js)
- **Step 3**: Output standardized test files ready for execution

### 5. **JSON-Based Workflow**

- Structured data flow between modules
- Stores generated test data in `output.json`
- Easy to parse and transform between stages
- Enables integration with other testing tools

### 6. **Mock Mode Support**

- Built-in mock responses for testing without API calls
- Easily toggle between real AI generation and mock mode
- Useful for development and CI/CD pipeline testing

---

## 🔧 Technical Stack

| Component              | Technology           |
| ---------------------- | -------------------- |
| **Runtime**            | Node.js              |
| **AI Integration**     | OpenAI API (GPT-4.1) |
| **Testing Framework**  | Playwright           |
| **Environment Config** | dotenv               |
| **Package Manager**    | npm                  |

---

## 📁 Project Structure

```
ai-test-generator/
├── index.js                 # Main AI generation engine
├── generate-test-file.js    # Playwright spec file generator
├── output.json              # Generated test data (JSON)
├── generated-test.spec.js   # Generated Playwright test file
├── package.json             # Dependencies & project config
└── SKILL.md                 # This file
```

---

## 🚀 Usage

### Command: Generate Test Assets

```bash
node index.js "<requirement-description>"
```

**Input**: Natural language test requirement
**Output**: `output.json` with test scenarios and Playwright code

**Examples**:

```bash
node index.js "Payment flow test for ecommerce app"
node index.js "Login test for banking application"
```

### Command: Create Test File

```bash
node generate-test-file.js
```

**Input**: `output.json` (from previous step)
**Output**: `generated-test.spec.js` (Playwright test file)

---

## 📊 Workflow Example

### Input

```
Requirement: "Payment flow test for ecommerce app"
```

### Generated JSON Output

```json
{
  "requirement": "Payment flow test for ecommerce app",
  "testScenarios": [
    "Verify payment with valid card",
    "Verify payment with expired card"
  ],
  "testSteps": [
    "Navigate to checkout",
    "Enter payment details",
    "Complete transaction"
  ],
  "playwrightCode": "await page.goto(...)"
}
```

### Generated Test File

```javascript
const { test, expect } = require("@playwright/test");

test("Payment flow test for ecommerce app", async ({ page }) => {
  await page.goto("https://playwright.dev");
  await expect(page).toHaveTitle(/Playwright/);
});
```

---

## 🎓 Key Capabilities

✅ **Intelligent Test Scenario Generation** - AI creates relevant test cases  
✅ **Code Automation** - Eliminates manual test script writing  
✅ **Modular Pipeline** - Separates generation and file creation  
✅ **Playwright Integration** - Direct compatibility with Playwright testing framework  
✅ **Flexible Configuration** - Toggle between real AI and mock mode  
✅ **Natural Language Input** - User-friendly requirement descriptions  
✅ **Structured Output** - Machine-readable JSON and JavaScript formats

---

## ⚙️ Configuration

### Environment Variables (.env)

```
OPENAI_API_KEY=your_api_key_here
```

### Mock Mode Control

Edit `index.js`:

```javascript
const USE_MOCK = true; // Set to false to use real OpenAI API
```

---

## 🔄 Dependencies

- **openai** (^6.32.0) - OpenAI API client
- **dotenv** (^17.3.1) - Environment variable management

---

## 📝 Output Files Generated

| File                     | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `output.json`            | Structured test data with scenarios and code |
| `generated-test.spec.js` | Ready-to-run Playwright test file            |

---

## 💡 Use Cases

1. **Rapid Test Development** - Generate tests from requirements in seconds
2. **Test Coverage Expansion** - Create multiple test scenarios automatically
3. **Documentation as Code** - Requirements directly become test code
4. **CI/CD Integration** - Automated test generation in pipelines
5. **Test Maintenance** - Update requirements, regenerate tests
6. **Team Efficiency** - Reduce manual test script writing time

---

## 🛠️ Extensibility

The modular design allows for:

- Integration with other testing frameworks
- Custom prompt engineering for specific domains
- Additional AI model support
- Plugin system for post-generation transformations
- Direct Playwright execution integration
