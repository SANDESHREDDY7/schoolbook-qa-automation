# SchoolBook QA Automation Suite

Automated Level 1 QA testing for the SchoolBook Admin Dashboard using Node.js and Puppeteer.

This project logs into the SchoolBook admin portal, navigates through the configured admin modules, validates that each page loads, checks for expected UI elements, captures failures, generates reports, and can email the test results to the QA/dev team.

## Important Before Uploading To GitHub

Before pushing this project to GitHub:

1. Remove real credentials from `config/config.js`.
2. Do not commit `.env` files.
3. Do not commit generated reports, logs, screenshots, or `node_modules`.
4. Keep only `.gitkeep` files inside `reports/`, `logs/`, and `screenshots/` if you want the folders tracked.
5. Use placeholder values in committed config files.

Example safe credential placeholders:

```js
credentials: {
  email: 'your_admin_username_or_email',
  password: 'your_admin_password',
}
```

## Tech Stack

- Node.js
- Puppeteer
- Nodemailer
- Maven wrapper support through `frontend-maven-plugin`
- Docker support

## Prerequisites

Install the following before running the automation:

- Node.js 14 or above
- npm 6 or above
- Google Chrome or Chromium
- Java 11 or above, only if you want to run through Maven
- Docker, only if you want to run inside a container

## Project Structure

```text
schoolbook-qa-automation/
├── qa-automation.js                 # Main automation runner
├── package.json                     # npm scripts and Node dependencies
├── pom.xml                          # Maven wrapper for npm install/test
├── config/
│   └── config.js                    # App, login, email, browser, screenshot config
├── src/main/node/
│   ├── report-generator.js          # HTML, JSON, and TXT report generation
│   └── email-sender.js              # Email report sender
├── docker/
│   └── Dockerfile                   # Docker image definition
├── docker-compose.yml               # Docker Compose runner
├── reports/                         # Generated test reports
├── logs/                            # Execution logs
├── screenshots/                     # Failure screenshots
├── QUICK_START.md                   # Short setup guide
└── INTELLIJ_SETUP.md                # IntelliJ setup guide
```

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd schoolbook-qa-automation
```

Install dependencies:

```bash
npm install
```

## Configuration

Update `config/config.js` before running tests.

### Application URL

```js
app: {
  baseURL: 'https://admin.schoolbookapp.com',
  loginURL: 'https://admin.schoolbookapp.com/#/logIn',
  timeout: 30000,
  navigationWaitTime: 2000,
}
```

### Login Credentials

```js
credentials: {
  email: 'your_admin_username_or_email',
  password: 'your_admin_password',
}
```

### Browser Settings

For local visual debugging:

```js
browser: {
  headless: false,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  slowMo: 100,
  defaultViewport: { width: 1280, height: 720 },
}
```

For CI/CD or faster execution:

```js
browser: {
  headless: true,
  executablePath: null,
  slowMo: 0,
  defaultViewport: { width: 1280, height: 720 },
}
```

If Puppeteer cannot find Chrome automatically, set `browser.executablePath` to your Chrome or Chromium path.

### Screenshot Settings

```js
screenshots: {
  enabled: true,
  onFailure: true,
  onSuccess: false,
  directory: './screenshots',
  format: 'png',
}
```

### Email Report Settings

Email sending is handled by Nodemailer.

For Gmail, enable 2-Step Verification and create an App Password from your Google account. Use the App Password, not your regular Gmail password.

```js
email: {
  enabled: true,
  service: 'gmail',
  from: 'qa-automation@schoolbook.com',
  to: ['qa-team@schoolbook.com'],
  subject: 'SchoolBook QA Automation Test Report - {date}',
  user: 'your_email@gmail.com',
  pass: 'your_gmail_app_password',
}
```

For a custom SMTP provider:

```js
email: {
  enabled: true,
  service: 'custom',
  host: 'smtp.your-provider.com',
  port: 587,
  user: 'your_email@example.com',
  pass: 'your_password',
  to: ['qa-team@schoolbook.com'],
}
```

## Running The Automation

Run with npm:

```bash
npm test
```

Run in headless mode:

```bash
npm run test:headless
```

Run with visible browser for debugging:

```bash
npm run test:debug
```

Run with Maven:

```bash
mvn clean test
```

Run a Puppeteer smoke test:

```bash
node scratch/test-puppeteer.js
```

## Running With Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

Generated reports, logs, and screenshots are mounted back to:

- `reports/`
- `logs/`
- `screenshots/`

## Output Files

After each execution, the automation creates:

- HTML report: `reports/qa-report-*.html`
- JSON report: `reports/qa-report-*.json`
- Text report: `reports/qa-report-*.txt`
- Execution logs: `logs/qa-automation-*.log`
- Failure screenshots: `screenshots/*.png`

## Covered Modules

The current automation covers 49 module checks across the following categories.

### Home

- Home

### Academics

- Classes
- Subjects
- Time Table
- Academic Calendar

### Staff

- View Staff Teachers
- Onboard Staff
- Onboard Teacher
- View Roles
- Create Role
- Leave Policies
- View Leave
- Staff Leave Balance
- Pay Slips

### Students

- View Students
- Create Student
- Enquiry Student

### Exams

- View Exam Schedule
- Create Exam
- Assign Marks
- View Grades
- Report Cards

### Other

- Diary
- Documents
- Transport MGMT
- Audit Logs
- Inventory
- Announcement
- Banners
- Notification History
- Gate Entries
- Hostel
- SIBA
- My School

### Attendance

- Student Attendance
- All Staff Attendance
- Approvals Requests
- Attendance Correction

### Financial MGMT

- Expenses
- Fees
- Old Dues
- School Account
- Fee Collect
- Fee Report

### Configurations

- School Timings
- Subject Categories
- Staff Attendance Config
- Gate Entry Config

### Settings

- Notification Settings

## Automation Functionalities

This automation currently provides the following functionality:

- Launches Chrome or Chromium using Puppeteer.
- Opens the configured SchoolBook Admin login URL.
- Supports normal HTML login fields.
- Includes fallback coordinate-based login for Flutter Web or canvas-rendered login screens.
- Navigates through all configured admin module routes.
- Waits for each page to load using Puppeteer's network idle behavior.
- Validates that the page has a title.
- Checks for expected elements such as tables, forms, buttons, inputs, links, and divs.
- Tracks JavaScript console errors.
- Tracks browser page errors.
- Marks each module as `PASS`, `WARN`, or `FAIL`.
- Captures screenshots for failed modules.
- Writes timestamped execution logs.
- Generates an HTML dashboard report.
- Generates a machine-readable JSON report.
- Generates a plain text report.
- Groups results by category.
- Calculates total tests, passed tests, failed tests, warnings, pass rate, and duration.
- Sends email reports when email credentials are configured.
- Attaches HTML, JSON, and TXT reports to the email.
- Attaches failure screenshots to the email when available.
- Supports npm execution.
- Supports Maven execution.
- Supports Docker execution.
- Can be integrated into CI/CD tools such as Jenkins, GitHub Actions, or GitLab CI.

## Test Result Statuses

- `PASS`: The module page loaded and expected checks completed.
- `WARN`: The module loaded, but console errors were detected.
- `FAIL`: The module failed to load or a required automation step failed.

## npm Scripts

```bash
npm test
```

Runs the full QA automation.

```bash
npm run test:headless
```

Runs the automation in headless mode.

```bash
npm run test:debug
```

Runs the automation with a visible browser.

```bash
npm run clean
```

Deletes generated `reports`, `logs`, and `screenshots` folders.

## CI/CD Usage

Basic CI command:

```bash
npm ci
npm test
```

Recommended CI settings:

- Use headless browser mode.
- Keep credentials in CI secrets.
- Upload `reports/`, `logs/`, and `screenshots/` as build artifacts.
- Do not fail email delivery silently if reports are required by your team.

## Troubleshooting

### Puppeteer cannot launch Chrome

Install Chrome or Chromium and update `browser.executablePath` in `config/config.js`.

### Login fails

Check:

- `app.loginURL`
- `credentials.email`
- `credentials.password`
- Whether the login page uses normal inputs or Flutter/canvas rendering
- Browser visibility with `npm run test:debug`

### Pages timeout

Increase timeout values:

```js
app: {
  timeout: 60000,
  navigationWaitTime: 3000,
}
```

### Email fails

For Gmail:

- Enable 2-Step Verification.
- Generate a Gmail App Password.
- Use the App Password in `config.email.pass`.

For custom SMTP:

- Confirm host, port, username, password, and firewall access.

### Reports are not generated

Check write permissions for:

- `reports/`
- `logs/`
- `screenshots/`

## Notes For Future Improvement

- Move credentials and email settings from `config/config.js` to environment variables.
- Add retry handling using the existing `retry` config.
- Add stronger per-module assertions.
- Add CI workflow files.
- Remove generated logs and reports from source control.
- Add linting and formatting.

