# Step 1: Create a new project folder
mkdir my-playwright-project
cd my-playwright-project

npm init -y
    package.json created

# Step 2: Install Playwright (one command does everything)
npm init playwright@latest

# It will ask you a few questions:
# TypeScript or JavaScript? → Choose JavaScript
# Where to put tests?       → Press Enter (default: tests/)
# Install browsers?         → Yes (downloads Chrome, Firefox, Safari)

    scaffolding is the automatic generation of foundational code, folder structures, and database templates (such as CRUD operations) to quickly build the initial skeleton of an application

npx playwright test --project=chromium or npx playwright install chromium

# Open the HTML report in browser
npx playwright show-report


commands
•	Run all the tests: npx playwright test
•	Run a single test file: npx playwright test tests/todo-single.spec.ts
•	Run multiple tests: npx playwright test tests/todo-page/ tests/landing-page/
•	Run tests in headed mode: npx playwright test –headed
•	Run tests on Specific browser: npx playwright test –browser “chromium”
•	Retry failed test: npx playwright test –retries 2


