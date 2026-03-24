## Multi-Agent AI Testing Framework

This project demonstrates a working prototype of an AI-driven automation system that:

- Generates tests from natural language requirements
- Executes Playwright automation tests automatically
- Analyzes test failures to identify root causes
- Applies controlled self-healing with multiple fixing modes
- Re-runs tests to validate fixes
- Generates comprehensive workflow summaries

Built using **modular agent-based architecture** for maximum flexibility and extensibility.

# AI Test Generator

AI Test Generator is a multi-agent automation framework prototype that converts natural language requirements into Playwright tests, executes them, analyzes failures, applies controlled self-healing, and reruns the updated test.

## Features

- Natural language to structured test generation
- Playwright test file creation
- Automated execution
- Failure analysis
- Controlled self-healing
- Rerun and loop summary generation
- Mock, rules, and AI-ready fixing modes

## Project Architecture

```text
Requirement
   ↓
Test Generator Agent
   ↓
output.json
   ↓
Test File Generator Agent
   ↓
generated-test.spec.js
   ↓
Execution Agent
   ↓
execution-result.json
   ↓
Fixing Agent
   ↓
fix-suggestions.json
   ↓
Self-Heal Agent
   ↓
healed-generated-test.spec.js
   ↓
Rerun Agent
   ↓
rerun-result.json
   ↓
loop-summary.json
```

---

## Quick Start

### Installation
```bash
npm install
```

### Environment Setup
Create a `.env` file with your OpenAI API key:
```
OPENAI_API_KEY=your_api_key_here
```

### Run Complete Workflow
```bash
npm start
```
This runs the entire pipeline: generate → execute → analyze → heal → rerun

---

## Usage

### 1. Generate Test Specifications
```bash
npm run generate
# or
node index.js "Your test requirement here"
```

**Example**:
```bash
node index.js "Payment flow test for ecommerce app"
```

**Output**: `outputs/output.json` containing test specs and Playwright code

### 2. Run Full Multi-Agent Orchestration
```bash
npm run orchestrate
```

This executes all agents in sequence:
- Generates test file from output.json
- Executes the test
- Analyzes failures
- Applies fixes (mock/rules/AI mode)
- Reruns the healed test
- Generates loop summary

### 3. Run Tests with Playwright
```bash
npm run test:generated    # Run initially generated test
npm run test:healed       # Run the healed test
```

---

## Project Structure

```
ai-test-generator/
├── agents/                          # Multi-agent system
│   ├── test-generator.js           # Generates test specs from requirements
│   ├── test-file-generator.js      # Creates Playwright .spec.js files
│   ├── execution-agent.js          # Executes tests
│   ├── fix-agent.js                # Analyzes failures (mock/rules/ai)
│   ├── self-heal-agent.js          # Applies fixes
│   └── rerun-agent.js              # Validates fixes
├── outputs/                         # Generated outputs
│   ├── output.json                 # Test specifications
│   ├── execution-result.json       # Execution results
│   ├── fix-suggestions.json        # Recommended fixes
│   └── loop-summary.json           # Workflow summary
├── tests/                           # Test files
│   ├── generated-test.spec.js      # Initial test
│   └── healed-generated-test.spec.js # Healed test
├── index.js                         # Test generator entry point
├── orchestrator.js                  # Multi-agent orchestrator
└── package.json
```

---

## Configuration

### Mock Mode (index.js)
```javascript
const USE_MOCK = true;  // Toggle AI generation on/off
```

### Fixing Mode (orchestrator.js)
```javascript
const FIX_AGENT_MODE = "mock";  // Options: "mock", "rules", "ai"
```

---

## npm Scripts

| Script | Purpose |
|--------|---------|
| `npm start` | Run complete workflow end-to-end |
| `npm run generate` | Generate test specifications only |
| `npm run orchestrate` | Run multi-agent workflow |
| `npm run test:generated` | Run initial generated test |
| `npm run test:healed` | Run healed test after fixes |

---

## Output Files

All outputs are saved in the `outputs/` directory:

- **output.json**: Test scenarios and Playwright code
- **execution-result.json**: Test execution results
- **fix-suggestions.json**: Recommended fixes with root causes
- **loop-summary.json**: Complete workflow summary with metrics

---

## Example Workflow

1. **Input**: "Login test with valid credentials"
2. **Generation**: AI creates test scenarios and Playwright code → `output.json`
3. **Creation**: Test file generator → `tests/generated-test.spec.js`
4. **Execution**: Test runs and fails → `outputs/execution-result.json`
5. **Analysis**: Fix agent analyzes failure → `outputs/fix-suggestions.json`
6. **Healing**: Self-heal agent applies fixes → `tests/healed-generated-test.spec.js`
7. **Rerun**: Healed test passes → `outputs/rerun-result.json`
8. **Summary**: Loop summary generated → `outputs/loop-summary.json`

---

## Technologies

- **Node.js** - Runtime
- **OpenAI GPT-4.1** - AI test generation
- **Playwright** - Test automation framework
- **dotenv** - Environment configuration

---

## License

MIT

---

## Author

Kamal Kumar Natha

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
