const nodemailer = require('nodemailer');
const fs = require('fs');
const config = require('../../../config/config');

async function sendEmailReport(testResults, summary, reportPath) {
  if (!config.email.enabled) {
    console.log('Email is disabled in configuration');
    return;
  }

  try {
    let transporter;

    if (config.email.service === 'gmail') {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: config.email.user,
          pass: config.email.pass,
        },
      });
    } else {
      transporter = nodemailer.createTransport({
        host: config.email.host,
        port: config.email.port,
        secure: config.email.port === 465,
        auth: {
          user: config.email.user,
          pass: config.email.pass,
        },
      });
    }

    await transporter.verify();
    console.log('✓ Email transporter verified');

    const htmlReport = fs.readFileSync(reportPath.html, 'utf-8');

    const passed = testResults.filter((r) => r.status === 'PASS').length;
    const failed = testResults.filter((r) => r.status === 'FAIL').length;

    const date = new Date().toLocaleDateString();
    const subject = config.email.subject
      .replace('{date}', date)
      .replace('{passed}', passed)
      .replace('{failed}', failed);

    const emailBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .status-good { color: #28a745; font-weight: bold; }
    .status-bad { color: #dc3545; font-weight: bold; }
    .summary { background: #f0f0f0; padding: 20px; border-radius: 5px; margin: 20px 0; }
    .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 0.9em; }
  </style>
</head>
<body>
  <h2>SchoolBook QA Automation Test Report</h2>
  <p>Hi Team,</p>
  <p>The automated QA tests have completed. Here's a summary:</p>

  <div class="summary">
    <h3>Test Results Summary</h3>
    <p><strong>Total Tests:</strong> ${summary.total}</p>
    <p><strong>Passed:</strong> <span class="status-good">${passed} (${summary.passRate}%)</span></p>
    <p><strong>Failed:</strong> <span class="status-bad">${failed}</span></p>
    <p><strong>Duration:</strong> ${(summary.duration / 1000).toFixed(2)} seconds</p>
  </div>

  ${
    failed > 0
      ? `
  <h3 style="color: #dc3545;">⚠️ Failed Tests Detected</h3>
  <p>The following tests failed:</p>
  <ul>
    ${testResults
      .filter((r) => r.status === 'FAIL')
      .map((r) => `<li><strong>${r.category} > ${r.module}</strong>: ${r.message}</li>`)
      .join('')}
  </ul>
  <p><strong>Action Required:</strong> Please investigate the failed tests immediately.</p>
  `
      : '<p style="color: #28a745;"><strong>✓ All tests passed successfully!</strong></p>'
  }

  <h3>Full Report</h3>
  <p>A detailed HTML report has been attached to this email.</p>

  <div class="footer">
    <p>This is an automated email from SchoolBook QA Automation System.</p>
    <p>Generated: ${new Date().toLocaleString()}</p>
    <p>Do not reply to this email.</p>
  </div>
</body>
</html>
    `;

    const mailOptions = {
      from: config.email.from,
      to: Array.isArray(config.email.to) ? config.email.to.join(', ') : config.email.to,
      subject: subject,
      html: emailBody,
      attachments: [
        {
          filename: 'QA-Report.html',
          content: htmlReport,
          contentType: 'text/html',
        },
        {
          filename: 'QA-Report.json',
          path: reportPath.json,
          contentType: 'application/json',
        },
        {
          filename: 'QA-Report.txt',
          path: reportPath.text,
          contentType: 'text/plain',
        },
      ],
    };

    const failedWithScreenshots = testResults.filter((r) => r.screenshot);
    if (failedWithScreenshots.length > 0 && config.screenshots.enabled) {
      failedWithScreenshots.forEach((result, index) => {
        if (fs.existsSync(result.screenshot)) {
          mailOptions.attachments.push({
            filename: `${result.category}-${result.module}-${index}.png`,
            path: result.screenshot,
            cid: `screenshot-${index}`,
          });
        }
      });
    }

    const info = await transporter.sendMail(mailOptions);
    console.log('✓ Email sent successfully');
    console.log(`  Message ID: ${info.messageId}`);
    console.log(`  Recipients: ${config.email.to}`);

    return info;
  } catch (error) {
    console.error('✗ Failed to send email:', error.message);

    if (error.message.includes('Invalid login')) {
      console.log('\n💡 Email Configuration Help:');
      console.log('   1. For Gmail: Use an App Password (not your regular password)');
      console.log('   2. Enable 2FA on your Gmail account');
      console.log('   3. Generate an App Password at: https://myaccount.google.com/apppasswords');
      console.log('   4. Update config/config.js with the correct credentials\n');
    }

    throw error;
  }
}

module.exports = { sendEmailReport };
