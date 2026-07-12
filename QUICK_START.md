# ⚡ Quick Start Guide

Get your QA automation running in **5 minutes**!

---

## 📦 Prerequisites

- **Node.js** 14+ ([Download](https://nodejs.org/))
- **npm** 6+ (comes with Node.js)
- **IntelliJ IDEA** (optional, but recommended)

---

## 🚀 5-Minute Setup

### 1. Extract & Navigate
```bash
unzip schoolbook-qa-automation.zip
cd schoolbook-qa-automation
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Credentials
Open `config/config.js` and update:
```javascript
credentials: {
  email: 'your_admin@schoolbook.com',
  password: 'your_password',
},

email: {
  user: 'your_gmail@gmail.com',
  pass: 'your_app_password',  // Get from https://myaccount.google.com/apppasswords
  to: ['qa-team@schoolbook.com'],
}
```

### 4. Run Tests
```bash
npm test
```

### 5. View Results
Open `reports/qa-report-XXXX.html` in your browser! 🎉

---

## 📧 Email Setup (2 minutes)

### For Gmail:
1. Go to: https://myaccount.google.com/security
2. Enable **2-Step Verification**
3. Go to: https://myaccount.google.com/apppasswords
4. Select "Mail" → "Windows Computer" (or your OS)
5. Copy the **16-character password**
6. Paste it in `config/config.js` as `email.pass`

### For Outlook/Other:
Edit `config/config.js`:
```javascript
email: {
  service: 'custom',
  host: 'smtp.outlook.com',
  port: 587,
  user: 'your_email@outlook.com',
  pass: 'your_password',
}
```

---

## 📱 Using IntelliJ

### Open Project
1. IntelliJ → File → Open
2. Select `schoolbook-qa-automation` folder
3. Click "Open"

### Run Tests
1. Open **Terminal** (View → Tool Windows → Terminal)
2. Run: `npm install && npm test`

Or use the npm tool window:
1. View → Tool Windows → npm
2. Double-click **test**

---

## 📊 What Happens After Tests

✅ **Console Output** - See progress as tests run  
✅ **HTML Report** - Beautiful dashboard in `reports/qa-report-XXXX.html`  
✅ **JSON Report** - Machine-readable data  
✅ **Screenshots** - Failed tests in `screenshots/`  
✅ **Logs** - Detailed logs in `logs/`  
✅ **Email** - Automatic report sent to team  

---

## ⚙️ Configuration Customization

### Change App URL
```javascript
app: {
  baseURL: 'https://your-app-url.com',
}
```

### Show Browser During Testing (for debugging)
```javascript
browser: {
  headless: false,  // Shows the browser
  slowMo: 500,      // Slows down by 500ms
}
```

### Only Test Failures
```javascript
screenshots: {
  onFailure: true,   // Capture failed tests
  onSuccess: false,  // Don't capture passing tests
}
```

### More Timeout for Slow Pages
```javascript
app: {
  timeout: 60000,  // 60 seconds instead of 30
}
```

---

## 🐛 Troubleshooting

### npm: command not found
- Reinstall Node.js from https://nodejs.org/
- Restart your terminal

### Login fails
- Check credentials in `config/config.js`
- Make sure app URL is correct
- Enable headless: false to see what's happening

### Email not sending
- For Gmail: Make sure you used **App Password**, not regular password
- Check spam folder
- Look at console for error messages

### Tests timeout
- Increase `app.timeout` in `config/config.js`
- Check your internet connection
- Try with fewer modules first

### Memory issues
```bash
node --max-old-space-size=4096 qa-automation.js
```

---

## 🎯 Next Steps

1. **Monitor Regularly** - Run tests after every build
2. **Integrate with CI/CD** - Add to Jenkins, GitHub Actions, etc.
3. **Customize** - Add your own test modules
4. **Schedule** - Run tests automatically at specific times

---

## 📚 Need More Help?

- Read **README.md** for complete documentation
- Read **INTELLIJ_SETUP.md** for IntelliJ-specific help
- Check **logs/** folder for detailed error messages
- Check **screenshots/** folder to see what went wrong

---

## ✨ Common Commands

```bash
# Install dependencies
npm install

# Run tests (headless mode, fastest)
npm test

# Run tests with visual browser
npm run test:debug

# Clean up reports, logs, screenshots
npm run clean

# View logs
tail -f logs/qa-automation-*.log
```

---

## 🎉 You're All Set!

Your QA automation system is ready. Now:

1. Run `npm test`
2. Check the HTML report
3. Get automated emails with results
4. Never manually test the same thing twice! 🤖

**Happy Testing!** 🚀
