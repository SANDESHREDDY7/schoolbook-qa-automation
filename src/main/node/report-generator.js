const fs = require('fs');
const path = require('path');

function generateReport(testResults, summary) {
  return new Promise((resolve, reject) => {
    try {
      const reportsDir = './reports';
      if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('-').slice(0, 4).join('-');
      const reportName = `qa-report-${timestamp}`;

      const htmlReport = generateHTMLReport(testResults, summary);
      const htmlPath = path.join(reportsDir, `${reportName}.html`);
      fs.writeFileSync(htmlPath, htmlReport);

      const jsonReport = {
        timestamp: new Date().toISOString(),
        summary,
        results: testResults,
      };
      const jsonPath = path.join(reportsDir, `${reportName}.json`);
      fs.writeFileSync(jsonPath, JSON.stringify(jsonReport, null, 2));

      const textReport = generateTextReport(testResults, summary);
      const textPath = path.join(reportsDir, `${reportName}.txt`);
      fs.writeFileSync(textPath, textReport);

      console.log(`Reports generated:\n  HTML: ${htmlPath}\n  JSON: ${jsonPath}\n  TXT: ${textPath}`);

      resolve({
        html: htmlPath,
        json: jsonPath,
        text: textPath,
      });
    } catch (error) {
      reject(error);
    }
  });
}

function generateHTMLReport(testResults, summary) {
  const passStyle = 'background-color: #d4edda; color: #155724;';
  const failStyle = 'background-color: #f8d7da; color: #721c24;';
  const warnStyle = 'background-color: #fff3cd; color: #856404;';

  let resultRows = testResults
    .map(
      (result) => `
    <tr>
      <td>${result.category}</td>
      <td>${result.module}</td>
      <td><a href="${result.url}" target="_blank">${result.url}</a></td>
      <td style="${
        result.status === 'PASS'
          ? passStyle
          : result.status === 'FAIL'
            ? failStyle
            : warnStyle
      }">${result.status}</td>
      <td>${result.elementsFound}</td>
      <td>${result.duration}ms</td>
      <td>${result.message || '-'}</td>
      <td>${result.screenshot ? `<a href="${result.screenshot}" target="_blank">View</a>` : '-'}</td>
    </tr>
  `
    )
    .join('');

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SchoolBook QA Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    .container {
      max-width: 1400px;
      margin: 0 auto;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      padding: 30px;
    }
    .header {
      border-bottom: 3px solid #007bff;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    h1 {
      color: #007bff;
      margin-bottom: 10px;
      font-size: 2.5em;
    }
    .timestamp {
      color: #666;
      font-size: 0.9em;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }
    .summary-card {
      background: #f8f9fa;
      border-left: 4px solid #007bff;
      padding: 20px;
      border-radius: 4px;
    }
    .summary-card h3 {
      color: #666;
      font-size: 0.85em;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .summary-card .value {
      font-size: 2em;
      font-weight: bold;
      color: #007bff;
    }
    .summary-card.passed { border-left-color: #28a745; }
    .summary-card.passed .value { color: #28a745; }
    .summary-card.failed { border-left-color: #dc3545; }
    .summary-card.failed .value { color: #dc3545; }
    .summary-card.warnings { border-left-color: #ffc107; }
    .summary-card.warnings .value { color: #ff9800; }
    .table-wrapper {
      overflow-x: auto;
      margin-top: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9em;
    }
    th {
      background: #007bff;
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: 600;
    }
    td {
      padding: 12px 15px;
      border-bottom: 1px solid #ddd;
    }
    tr:hover { background: #f8f9fa; }
    .pass { background-color: #d4edda; color: #155724; font-weight: 600; }
    .fail { background-color: #f8d7da; color: #721c24; font-weight: 600; }
    .warn { background-color: #fff3cd; color: #856404; font-weight: 600; }
    a { color: #007bff; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      color: #666;
      font-size: 0.85em;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🤖 SchoolBook QA Automation Report</h1>
      <p class="timestamp">Generated: ${new Date().toLocaleString()}</p>
    </div>

    <div class="summary-grid">
      <div class="summary-card">
        <h3>Total Tests</h3>
        <div class="value">${summary.total}</div>
      </div>
      <div class="summary-card passed">
        <h3>Passed</h3>
        <div class="value">${summary.passed}</div>
      </div>
      <div class="summary-card failed">
        <h3>Failed</h3>
        <div class="value">${summary.failed}</div>
      </div>
      <div class="summary-card warnings">
        <h3>Warnings</h3>
        <div class="value">${summary.warnings}</div>
      </div>
      <div class="summary-card">
        <h3>Pass Rate</h3>
        <div class="value">${summary.passRate}%</div>
      </div>
      <div class="summary-card">
        <h3>Duration</h3>
        <div class="value">${(summary.duration / 1000).toFixed(2)}s</div>
      </div>
    </div>

    <div class="table-wrapper">
      <h2 style="margin-bottom: 15px;">Detailed Results</h2>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Module</th>
            <th>URL</th>
            <th>Status</th>
            <th>Elements</th>
            <th>Duration</th>
            <th>Message</th>
            <th>Screenshot</th>
          </tr>
        </thead>
        <tbody>
          ${resultRows}
        </tbody>
      </table>
    </div>

    <div class="footer">
      <p>SchoolBook QA Automation Suite v1.0</p>
      <p>Report generated on ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
  `;

  return html;
}

function generateTextReport(testResults, summary) {
  let report = `
╔════════════════════════════════════════════════════════════════════════════╗
║                    SchoolBook QA Automation Report                          ║
╚════════════════════════════════════════════════════════════════════════════╝

Generated: ${new Date().toLocaleString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TEST SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Total Tests:       ${summary.total}
  ✓ Passed:          ${summary.passed}
  ✗ Failed:          ${summary.failed}
  ⚠ Warnings:        ${summary.warnings}
  Pass Rate:         ${summary.passRate}%
  Duration:          ${(summary.duration / 1000).toFixed(2)} seconds

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DETAILED RESULTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`;

  const groupedResults = {};
  testResults.forEach((result) => {
    if (!groupedResults[result.category]) {
      groupedResults[result.category] = [];
    }
    groupedResults[result.category].push(result);
  });

  Object.entries(groupedResults).forEach(([category, results]) => {
    report += `\n[${category}]\n`;
    results.forEach((result) => {
      const statusIcon =
        result.status === 'PASS'
          ? '✓'
          : result.status === 'FAIL'
            ? '✗'
            : '⚠';
      report += `  ${statusIcon} ${result.module} (${result.duration}ms)\n`;
      if (result.message) {
        report += `    └─ ${result.message}\n`;
      }
    });
  });

  report += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FAILED TESTS (if any)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`;

  const failedTests = testResults.filter((r) => r.status === 'FAIL');
  if (failedTests.length === 0) {
    report += '\nNo failed tests! ✓\n';
  } else {
    failedTests.forEach((result) => {
      report += `\n[${result.category}] ${result.module}\n`;
      report += `  URL: ${result.url}\n`;
      report += `  Error: ${result.message}\n`;
      if (result.screenshot) {
        report += `  Screenshot: ${result.screenshot}\n`;
      }
    });
  }

  report += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
End of Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

  return report;
}

module.exports = { generateReport };
