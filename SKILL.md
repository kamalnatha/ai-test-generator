# AI Test Generator - Skills & Capabilities

## Project Overview

**AI Test Generator** is a **multi-agent automation framework prototype** that converts natural language requirements into Playwright tests with automated execution, failure analysis, and controlled self-healing capabilities. It demonstrates an advanced AI-driven testing system that can generate tests, run them, analyze failures, apply fixes, and validate improvements automatically.

---

## Core Skills & Features

### 1. **AI-Powered Test Generation**

- Converts natural language test requirements into structured test data
- Uses OpenAI GPT-4 API to generate intelligent test scenarios
- Produces test steps and Playwright code automatically
- Mock mode available for development/testing without API calls
- Modular agent-based architecture in `agents/test-generator.js`

### 2. **Test Scenario Creation**

- Generates multiple test scenarios from a single requirement
- Creates meaningful test steps (setup, execution, verification)
- Captures edge cases and validation flows
- Example: "Payment flow test" → Multiple scenarios (success, failure, edge cases)

### 3. **Playwright Code Generation & Execution**

- Automatically generates Playwright test automation code
- Produces browser interaction commands (goto, assertions, etc.)
- Creates properly structured test files with expectations and validations
- Handles page navigation, expectations, and element verification
- Executes generated tests via `agents/execution-agent.js`

### 4. **Multi-Step Orchestrated Workflow**

- **Step 1**: Parse requirement → Generate test data via AI (`agents/test-generator.js`)
- **Step 2**: Transform JSON data → Create .spec.js file (`agents/test-file-generator.js`)
- **Step 3**: Execute generated test (`agents/execution-agent.js`)
- **Step 4**: Analyze failures (`agents/fix-agent.js`) - supports mock, rules, or AI modes
- **Step 5**: Apply self-healing fixes (`agents/self-heal-agent.js`)
- **Step 6**: Rerun healed test (`agents/rerun-agent.js`)
- **Step 7**: Generate comprehensive loop summary

### 5. **Intelligent Failure Analysis & Self-Healing**

- Analyzes execution failures to identify root causes
- Suggests actionable fixes in multiple modes:
  - **Mock Mode**: Predefined fix suggestions for rapid testing
  - **Rules Mode**: Logic-based fix recommendations
  - **AI Mode**: OpenAI-powered intelligent suggestions
- Applies fixes automatically to generate healed test version
- Validates fixes by rerunning tests

### 6. **Flexible Configuration & Output Management**

- Built-in mock responses for testing without API calls
- Three fixing modes: mock, rules, or AI (configurable in orchestrator.js)
- Structured JSON output for all workflow stages
- Organized output folder (`outputs/`) with:
  - `output.json` - Generated test specifications
  - `execution-result.json` - Test execution details
  - `fix-suggestions.json` - Recommended fixes
  - `loop-summary.json` - Complete workflow summary

---

## 🔧 Technical Stack

| Component              | Technology           |
| ---------------------- | -------------------- |
| **Runtime**            | Node.js              |
| **AI Integration**     | OpenAI API (GPT-4.1) |
| **Testing Framework**  | Playwright (^1.58.2) |
| **Environment Config** | dotenv               |
| **Package Manager**    | npm                  |

---

## Project Structure

```
ai-test-generator/
├── agents/                          # Multi-agent modules
│   ├── test-generator.js           # AI test generation agent
│   ├── test-file-generator.js      # Playwright spec creation agent
│   ├── execution-agent.js          # Test execution agent
│   ├── fix-agent.js                # Failure analysis & fix agent
│   ├── self-heal-agent.js          # Self-healing fix application agent
│   └── rerun-agent.js              # Healed test rerun agent
├── outputs/                         # Generated output directory
│   ├── output.json                 # Test specifications
│   ├── execution-result.json       # Execution results
│   ├── fix-suggestions.json        # Recommended fixes
│   └── loop-summary.json           # Workflow summary
├── tests/                           # Test files directory
│   ├── generated-test.spec.js      # Generated Playwright test
│   └── healed-generated-test.spec.js # Healed/fixed test
├── test-results/                    # Test execution results
├── index.js                         # Main test generation trigger
├── orchestrator.js                  # Multi-agent workflow orchestrator
├── package.json                     # Dependencies & npm scripts
├── README.md                        # Project documentation
└── SKILL.md                         # This file
```

---

## Usage

### Command: Generate & Orchestrate Full Workflow

```bash
npm start
```

Runs complete workflow: generate test → execute → analyze → heal → rerun

### Command: Generate Test Assets Only

```bash
npm run generate
# or
node index.js "<requirement-description>"
```

**Input**: Natural language test requirement
**Output**: `outputs/output.json` with test scenarios and Playwright code

**Examples**:

```bash
node index.js "Payment flow test for ecommerce app"
node index.js "Login test for banking application"
```

### Command: Run Complete Multi-Agent Workflow

```bash
npm run orchestrate
# or
node orchestrator.js
```

**Input**: `outputs/output.json` (from generation step)
**Output**: Multiple JSON files and healed test file

### Command: Run Generated Test with Playwright

```bash
npm run test:generated
```

Executes the initially generated test

### Command: Run Healed Test with Playwright

```bash
npm run test:healed
```

Executes the self-healed test after fixes applied

---

## Complete Workflow Example

### Step 1: Input Requirement

```
Requirement: "Payment flow test for ecommerce app"
```

### Step 2: Generated Test Specifications (outputs/output.json)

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
  "playwrightCode": "await page.goto('https://example.com');\nawait expect(page).toHaveTitle(/Payment/);"
}
```

### Step 3: Generated Test File (tests/generated-test.spec.js)

```javascript
const { test, expect } = require("@playwright/test");

test("Payment flow test for ecommerce app", async ({ page }) => {
  await page.goto("https://playwright.dev");
  await expect(page).toHaveTitle(/Playwright/);
});
```

### Step 4: Execution Result (outputs/execution-result.json)

```json
{
  "status": "failed",
  "errorMessage": "Element not found",
  "errorType": "TimeoutError",
  "timestamp": "2026-03-24T10:30:00Z"
}
```

### Step 5: Fix Suggestions (outputs/fix-suggestions.json)

```json
{
  "rootCause": "Incorrect selector for element",
  "suggestions": [
    "Update page URL to correct domain",
    "Add wait for navigation",
    "Review selector specificity"
  ],
  "recommendedNextAction": "Apply suggested fixes and rerun"
}
```

### Step 6: Healed Test File (tests/healed-generated-test.spec.js)

```javascript
const { test, expect } = require("@playwright/test");

test("Payment flow test for ecommerce app", async ({ page }) => {
  await page.goto("https://correct-domain.com/checkout");
  await page.waitForNavigation();
  await expect(page).toHaveTitle(/Payment/);
});
```

### Step 7: Loop Summary (outputs/loop-summary.json)

```json
{
  "timestamp": "2026-03-24T10:35:00Z",
  "executionStatus": "failed",
  "rerunStatus": "passed",
  "fixingMode": "mock",
  "rootCause": "Incorrect selector",
  "totalAppliedFixes": 2,
  "appliedFixes": ["Update URL", "Add wait"],
  "recommendedNextAction": "Test passes after healing"
}
```

---

## Key Capabilities

✅ **Intelligent Test Scenario Generation** - AI creates relevant test cases  
✅ **Automated Test Execution** - Runs generated Playwright tests automatically  
✅ **Failure Analysis** - Identifies root causes of test failures  
✅ **Multi-Mode Fixing** - Mock, rules-based, or AI-powered fix suggestions  
✅ **Self-Healing** - Automatically applies and validates fixes  
✅ **Continuous Validation** - Reruns tests after healing to verify fixes  
✅ **Multi-Agent Architecture** - Modular agents for each workflow stage  
✅ **Flexible Configuration** - Toggle between real AI and mock mode  
✅ **Natural Language Input** - User-friendly requirement descriptions  
✅ **Structured Output** - Comprehensive JSON and JavaScript artifacts  
✅ **Workflow Orchestration** - Coordinated multi-step automation pipeline

---

## Configuration

### Environment Variables (.env)

```
OPENAI_API_KEY=your_api_key_here
```

### Test Generation Mode (index.js)

```javascript
const USE_MOCK = true; // Set to false to use real OpenAI API
```

### Fixing Agent Mode (orchestrator.js)

```javascript
const FIX_AGENT_MODE = "mock"; // Options: "mock", "rules", or "ai"
```

- **mock**: Use predefined mock fixes for rapid testing
- **rules**: Use logic-based rule engine for fixes
- **ai**: Use OpenAI API for intelligent fix suggestions

---

## Dependencies

### Runtime Dependencies

- **openai** (^6.32.0) - OpenAI API client for AI-powered generation and fixing
- **dotenv** (^17.3.1) - Environment variable management

### Dev Dependencies

- **@playwright/test** (^1.58.2) - Playwright test framework for test execution

---

## Output Files Generated

| File                                  | Purpose                                                |
| ------------------------------------- | ------------------------------------------------------ |
| `outputs/output.json`                 | Structured test specifications with scenarios and code |
| `outputs/execution-result.json`       | Results from executing the generated test              |
| `outputs/fix-suggestions.json`        | Recommended fixes for test failures                    |
| `outputs/loop-summary.json`           | Comprehensive summary of entire workflow               |
| `tests/generated-test.spec.js`        | Ready-to-run Playwright test file                      |
| `tests/healed-generated-test.spec.js` | Self-healed test file after fixes applied              |

---

## Use Cases

1. **Rapid Test Development** - Generate tests from requirements in seconds
2. **Automated Test Validation** - Execute and verify tests without manual intervention
3. **Intelligent Failure Handling** - Automatically diagnose and fix failing tests
4. **Continuous Test Improvement** - Self-healing tests that adapt to changes
5. **Test Coverage Expansion** - Create multiple test scenarios automatically
6. **Documentation as Code** - Requirements directly become executable test code
7. **CI/CD Integration** - Complete automated testing pipeline in workflows
8. **Test Maintenance** - Update requirements, regenerate improved tests
9. **Failure Root Cause Analysis** - Understand why tests fail and what needs fixing
10. **Team Efficiency** - Reduce manual test script writing and debugging time

---

## Extensibility

The modular multi-agent design allows for:

- Addition of new agents for specialized tasks
- Integration with other testing frameworks (Cypress, Selenium, etc.)
- Custom prompt engineering for specific domains
- Additional AI model support beyond OpenAI
- Custom fixing strategies and rule engines
- Plugin system for post-generation transformations
- Direct integration with CI/CD platforms
- Webhook support for test result notifications
- Custom reporting and analytics modules

---

## Advanced Features

### Multi-Agent Orchestration

- Agents communicate through structured JSON
- Independent agent execution with clear contracts
- Extensible workflow pipeline

### Error Recovery

- Automatic fallback mechanisms in each agent
- Graceful degradation with mock mode support
- Detailed error logging and root cause analysis

### Production Ready

- Comprehensive logging at each workflow stage
- Organized output directory structure
- JSON-based audit trail for all operations
