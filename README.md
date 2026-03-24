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
