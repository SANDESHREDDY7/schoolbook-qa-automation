// SchoolBook QA Automation - Configuration
module.exports = {
  // Application Settings
  app: {
    baseURL: 'https://example.com',
    loginURL: 'https://example.com/login',
    timeout: 30000, // 30 seconds
    navigationWaitTime: 2000, // 2 seconds between page navigations
  },

  // Login Credentials - UPDATE THESE!
  credentials: {
    email: 'your_email@example.com', // Replace with your email
    password: 'your_password', // Replace with your password
  },

  // Email Configuration - UPDATE THESE!
  email: {
    enabled: true,
    service: 'gmail', // 'gmail' or 'custom'
    from: 'qa-automation@schoolbook.com',
    to: ['qa-team@schoolbook.com', 'dev-lead@schoolbook.com'], // Multiple recipients
    subject: 'SchoolBook QA Automation Test Report - {date}',
    
    // For Gmail ONLY
    user: 'your_email@gmail.com', // Your Gmail address
    pass: 'your_app_password', // Gmail App Password (NOT regular password)
    
    // For Custom SMTP
    // host: 'smtp.outlook.com',
    // port: 587,
    // user: 'your_email@outlook.com',
    // pass: 'your_password',
  },

  // Screenshots Settings
  screenshots: {
    enabled: true,
    onFailure: true, // Take screenshots only on failures
    onSuccess: false, // Set true to capture all pages
    directory: './screenshots',
    format: 'png',
  },

  // Test Settings
  test: {
    verifyPageLoad: true,
    verifyElements: true, // Check for key elements like buttons, forms
    verifyNoConsoleErrors: true,
    verifyNoNetworkErrors: true,
    capturePerformanceMetrics: true,
  },

  // Browser Settings
  browser: {
    headless: false, // true for faster runs without UI
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    slowMo: 100, // Slow down by 100ms between actions (for debugging)
    defaultViewport: { width: 1280, height: 720 },
  },

  // Logging
  logging: {
    verbose: true,
    logDirectory: './logs',
    logTimestamp: true,
  },

  // Retry Settings
  retry: {
    maxAttempts: 2,
    delayBetweenAttempts: 3000, // 3 seconds
  },
};
