const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const config = require('./config/config');
const { generateReport } = require('./src/main/node/report-generator');
const { sendEmailReport } = require('./src/main/node/email-sender');

class SchoolBookQAAutomation {
  constructor() {
    this.browser = null;
    this.page = null;
    this.testResults = [];
    this.startTime = new Date();
    this.consoleErrors = [];
    this.networkErrors = [];
  }

  getModuleStructure() {
    return [
      {
        category: 'Home',
        modules: [
          { name: 'Home', url: '#/home', selectors: ['button', 'a'] },
        ],
      },
      {
        category: 'Academics',
        modules: [
          { name: 'Classes', url: '#/classes', selectors: ['table', 'button'] },
          { name: 'Subjects', url: '#/subjects', selectors: ['table', 'button'] },
          { name: 'Time Table', url: '#/timeTable', selectors: ['table', 'div'] },
          { name: 'Academic Calendar', url: '#/academicCalendar', selectors: ['div', 'button'] },
        ],
      },
      {
        category: 'Staff',
        modules: [
          { name: 'View Staff Teachers', url: '#/staff', selectors: ['table', 'button'] },
          { name: 'Onboard Staff', url: '#/addStaff', selectors: ['form', 'input'] },
          { name: 'Onboard Teacher', url: '#/addTeacher', selectors: ['form', 'input'] },
          { name: 'View Roles', url: '#/roles', selectors: ['table', 'button'] },
          { name: 'Create Role', url: '#/addRoles', selectors: ['form', 'input'] },
          { name: 'Leave Policies', url: '#/leavePolicy', selectors: ['table', 'button'] },
          { name: 'View Leave', url: '#/viewLeave', selectors: ['table', 'div'] },
          { name: 'Staff Leave Balance', url: '#/leaveBalance', selectors: ['table', 'div'] },
          { name: 'Pay Slips', url: '#/paySlips', selectors: ['table', 'button'] },
        ],
      },
      {
        category: 'Students',
        modules: [
          { name: 'View Students', url: '#/students', selectors: ['table', 'button'] },
          { name: 'Create Student', url: '#/addStudents', selectors: ['form', 'input'] },
          { name: 'Enquiry Student', url: '#/enquiryStudents', selectors: ['table', 'button'] },
        ],
      },
      {
        category: 'Exams',
        modules: [
          { name: 'View Exam Schedule', url: '#/examSchedule', selectors: ['table', 'button'] },
          { name: 'Create Exam', url: '#/createExamSchedule', selectors: ['form', 'input'] },
          { name: 'Assign Marks', url: '#/assignGrades', selectors: ['form', 'table'] },
          { name: 'View Grades', url: '#/viewGrades', selectors: ['table', 'div'] },
          { name: 'Report Cards', url: '#/reportCards', selectors: ['table', 'button'] },
        ],
      },
      {
        category: 'Other',
        modules: [
          { name: 'Diary', url: '#/diary', selectors: ['div', 'button'] },
          { name: 'Documents', url: '#/material', selectors: ['div', 'button'] },
          { name: 'Transport MGMT', url: '#/transport_info', selectors: ['table', 'button'] },
          { name: 'Audit Logs', url: '#/auditLogs', selectors: ['table', 'div'] },
          { name: 'Inventory', url: '#/InventoryManagement', selectors: ['table', 'button'] },
          { name: 'Announcement', url: '#/Announcement', selectors: ['div', 'button'] },
          { name: 'Banners', url: '#/banners', selectors: ['div', 'button'] },
          { name: 'Notification History', url: '#/home', selectors: ['div', 'button'] },
          { name: 'Gate Entries', url: '#/hostel', selectors: ['table', 'button'] },
          { name: 'Hostel', url: '#/siba', selectors: ['table', 'button'] },
          { name: 'SIBA', url: '#/school_info', selectors: ['div', 'button'] },
          { name: 'My School', url: '#/home', selectors: ['div', 'button'] },
        ],
      },
      {
        category: 'Attendance',
        modules: [
          { name: 'Student Attendance', url: '#/studentAttendance', selectors: ['table', 'button'] },
          { name: 'All Staff Attendance', url: '#/staffAttendance', selectors: ['table', 'button'] },
          { name: 'Approvals Requests', url: '#/approvals', selectors: ['table', 'button'] },
          { name: 'Attendance Correction', url: '#/attendanceCorrection', selectors: ['table', 'button'] },
        ],
      },
      {
        category: 'Financial MGMT',
        modules: [
          { name: 'Expenses', url: '#/Expenses', selectors: ['table', 'button'] },
          { name: 'Fees', url: '#/FeeManagement', selectors: ['table', 'button'] },
          { name: 'Old Dues', url: '#/oldDues', selectors: ['table', 'button'] },
          { name: 'School Account', url: '#/schoolAccount', selectors: ['table', 'button'] },
          { name: 'Fee Collect', url: '#/feeCollect', selectors: ['table', 'button'] },
          { name: 'Fee Report', url: '#/feeReport', selectors: ['table', 'div'] },
        ],
      },
      {
        category: 'Configurations',
        modules: [
          { name: 'School Timings', url: '#/schoolTimings', selectors: ['form', 'input'] },
          { name: 'Subject Categories', url: '#/subjectCategoriesConfig', selectors: ['table', 'button'] },
          { name: 'Staff Attendance Config', url: '#/attendanceConfig', selectors: ['form', 'input'] },
          { name: 'Gate Entry Config', url: '#/gateEntryConfig', selectors: ['form', 'input'] },
        ],
      },
      {
        category: 'Settings',
        modules: [
          { name: 'Notification Settings', url: '#/notificationSettings', selectors: ['form', 'input'] },
        ],
      },
    ];
  }

  log(message, level = 'INFO') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;
    console.log(logMessage);

    if (config.logging.logDirectory) {
      const logDir = config.logging.logDirectory;
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }
      const logFile = path.join(logDir, `qa-automation-${new Date().toISOString().split('T')[0]}.log`);
      fs.appendFileSync(logFile, logMessage + '\n');
    }
  }

  async saveScreenshot(name) {
    if (!config.screenshots.enabled) return null;

    const screenshotDir = config.screenshots.directory;
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}-${timestamp}.${config.screenshots.format}`;
    const filepath = path.join(screenshotDir, filename);

    await this.page.screenshot({ path: filepath });
    this.log(`Screenshot saved: ${filepath}`, 'DEBUG');
    return filepath;
  }

  async initBrowser() {
    try {
      this.log('Initializing browser...');
      const launchOptions = {
        headless: config.browser.headless ? 'new' : false,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
      };

      if (config.browser.executablePath) {
        launchOptions.executablePath = config.browser.executablePath;
      }

      this.browser = await puppeteer.launch({
        ...launchOptions,
      });

      this.page = await this.browser.newPage();
      await this.page.setDefaultNavigationTimeout(config.app.timeout);
      await this.page.setDefaultTimeout(config.app.timeout);
      await this.page.setViewport(config.browser.defaultViewport);

      this.page.on('console', (msg) => {
        if (msg.type() === 'error') {
          this.consoleErrors.push(msg.text());
          this.log(`Console Error: ${msg.text()}`, 'ERROR');
        }
      });

      this.page.on('error', (err) => {
        this.networkErrors.push(err.message);
        this.log(`Network Error: ${err.message}`, 'ERROR');
      });

      this.log('Browser initialized successfully');
    } catch (error) {
      this.log(`Failed to initialize browser: ${error.message}`, 'ERROR');
      throw error;
    }
  }

  async login() {
    try {
      this.log('Attempting login...');
      await this.page.goto(config.app.loginURL, { waitUntil: 'networkidle2' });

      const emailInput = await this.page.$('input[type="email"], input[name="email"], input[type="text"]');
      const passwordInput = await this.page.$('input[type="password"]');

      if (emailInput && passwordInput) {
        await emailInput.type(config.credentials.email);
        await passwordInput.type(config.credentials.password);

        const loginButton = await this.page.$('button[type="submit"]');
        if (loginButton) {
          await loginButton.click();
        } else {
          await this.page.keyboard.press('Enter');
        }
      } else {
        // Flutter Web renders the login form on canvas instead of regular inputs.
        const viewport = this.page.viewport();
        const x = Math.round(viewport.width * 0.75);

        await this.page.mouse.click(x, Math.round(viewport.height * 0.385));
        await this.page.keyboard.type(config.credentials.email);

        await this.page.mouse.click(x, Math.round(viewport.height * 0.475));
        await this.page.keyboard.type(config.credentials.password);

        await this.page.waitForTimeout(1000);
        await this.page.mouse.click(x, Math.round(viewport.height * 0.58));
        await this.page.keyboard.press('Enter');
      }

      await this.page.waitForFunction(
        () => !window.location.hash.toLowerCase().includes('login'),
        { timeout: config.app.timeout }
      );
      this.log('Login successful');
      return true;
    } catch (error) {
      this.log(`Login failed: ${error.message}`, 'ERROR');
      await this.saveScreenshot('login-failure');
      throw error;
    }
  }

  async testModule(category, module, index, total) {
    const startTime = Date.now();
    const testResult = {
      category,
      module: module.name,
      url: module.url,
      status: 'PASS',
      message: '',
      duration: 0,
      timestamp: new Date().toISOString(),
      elementsFound: 0,
      screenshot: null,
    };

    try {
      this.log(`[${index}/${total}] Testing: ${category} -> ${module.name}`);

      const fullURL = `${config.app.baseURL}${module.url}`;
      await this.page.goto(fullURL, { waitUntil: 'networkidle2' });

      await this.page.waitForTimeout(config.app.navigationWaitTime);

      const pageTitle = await this.page.title();
      if (!pageTitle) {
        throw new Error('Page title is empty');
      }

      let elementsFound = 0;
      for (const selector of module.selectors) {
        const elements = await this.page.$$(selector);
        elementsFound += elements.length;
      }

      testResult.elementsFound = elementsFound;

      if (elementsFound === 0) {
        this.log(`⚠ Warning: No expected elements found on ${module.name}`, 'WARN');
      }

      if (config.test.verifyNoConsoleErrors && this.consoleErrors.length > 0) {
        testResult.status = 'WARN';
        testResult.message = `Console errors detected: ${this.consoleErrors.join(', ')}`;
      }

      this.log(`✓ PASS: ${module.name} (Elements found: ${elementsFound})`);
    } catch (error) {
      testResult.status = 'FAIL';
      testResult.message = error.message;
      this.log(`✗ FAIL: ${module.name} - ${error.message}`, 'ERROR');

      if (config.screenshots.onFailure) {
        testResult.screenshot = await this.saveScreenshot(`${category}-${module.name}-fail`);
      }
    } finally {
      testResult.duration = Date.now() - startTime;
      this.testResults.push(testResult);
    }
  }

  async runTests() {
    try {
      await this.initBrowser();
      await this.login();

      const modules = this.getModuleStructure();
      let totalModules = 0;
      let currentIndex = 0;

      modules.forEach((cat) => {
        totalModules += cat.modules.length;
      });

      this.log(`Starting QA tests for ${totalModules} modules`);

      for (const category of modules) {
        for (const module of category.modules) {
          currentIndex++;
          await this.testModule(category.category, module, currentIndex, totalModules);
          await this.page.waitForTimeout(config.app.navigationWaitTime);
        }
      }

      this.log('All tests completed');
    } catch (error) {
      this.log(`Test execution failed: ${error.message}`, 'ERROR');
      throw error;
    } finally {
      if (this.browser) {
        await this.browser.close();
      }
    }
  }

  getTestSummary() {
    const total = this.testResults.length;
    const passed = this.testResults.filter((r) => r.status === 'PASS').length;
    const failed = this.testResults.filter((r) => r.status === 'FAIL').length;
    const warnings = this.testResults.filter((r) => r.status === 'WARN').length;
    const passRate = ((passed / total) * 100).toFixed(2);

    return {
      total,
      passed,
      failed,
      warnings,
      passRate,
      duration: new Date() - this.startTime,
    };
  }
}

async function main() {
  const qa = new SchoolBookQAAutomation();

  try {
    console.log('🤖 SchoolBook QA Automation - Level 1 Testing Started');
    console.log(`📅 Start Time: ${new Date().toISOString()}`);
    console.log('----------------------------------------');

    await qa.runTests();

    const summary = qa.getTestSummary();
    console.log('----------------------------------------');
    console.log('📊 Test Summary:');
    console.log(`  Total Tests: ${summary.total}`);
    console.log(`  ✓ Passed: ${summary.passed}`);
    console.log(`  ✗ Failed: ${summary.failed}`);
    console.log(`  ⚠ Warnings: ${summary.warnings}`);
    console.log(`  Pass Rate: ${summary.passRate}%`);
    console.log(`  Duration: ${(summary.duration / 1000).toFixed(2)}s`);

    const reportPath = await generateReport(qa.testResults, summary);
    console.log(`\n📄 Report generated: ${reportPath}`);

    const hasEmailCredentials = config.email.user
      && config.email.pass
      && !config.email.user.includes('your_')
      && !config.email.pass.includes('your_');

    if (config.email.enabled && hasEmailCredentials) {
      console.log('📧 Sending email report...');
      await sendEmailReport(qa.testResults, summary, reportPath);
      console.log('✓ Email sent successfully');
    } else if (config.email.enabled) {
      console.log('📧 Email report skipped: email credentials are not configured');
    }

    console.log('\n✓ QA Automation Complete!');
  } catch (error) {
    console.error('\n✗ QA Automation Failed:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = SchoolBookQAAutomation;
