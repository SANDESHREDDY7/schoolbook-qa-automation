# 🎯 IntelliJ Setup Guide

## Opening the Project

### Step 1: Extract ZIP
```bash
unzip schoolbook-qa-automation.zip
```

### Step 2: Open in IntelliJ

**Method A: Direct**
1. Open IntelliJ IDEA
2. File → Open
3. Select the extracted `schoolbook-qa-automation` folder
4. Click "Open"

**Method B: From Terminal**
```bash
cd schoolbook-qa-automation
idea .
```

### Step 3: Wait for Indexing
- IntelliJ will index the project (first time, ~30 seconds)
- Wait until "Indexing..." message disappears

---

## Configure Node.js & npm in IntelliJ

### 1. Open Project Settings
- Go to: **IntelliJ IDEA → Preferences** (Mac) or **File → Settings** (Windows/Linux)

### 2. Configure Node.js
- Search for: **Node.js and npm**
- Click on **Node.js and npm**
- If not configured:
  - Click **+** to add Node.js
  - Choose "Detect" or select your Node.js installation
  - IntelliJ should auto-detect Node.js version

### 3. Verify npm is Configured
- In the same panel, verify npm is listed
- IntelliJ usually auto-configures it with Node.js

---

## Install Dependencies

### Option 1: Using Terminal in IntelliJ
1. Open Terminal in IntelliJ: **View → Tool Windows → Terminal**
2. Run:
   ```bash
   npm install
   ```

### Option 2: Using npm Tool Window
1. Go to: **View → Tool Windows → npm**
2. Right-click root project
3. Click "Install dependencies"

---

## Update Configuration

### Edit config/config.js
1. In Project view, open: `config/config.js`
2. Update your credentials:
   ```javascript
   credentials: {
     email: 'your_admin@schoolbook.com',
     password: 'your_password',
   },
   
   email: {
     user: 'your_email@gmail.com',
     pass: 'your_app_password',
     to: ['qa-team@schoolbook.com'],
   }
   ```
3. Save (Cmd+S or Ctrl+S)

---

## Run Tests from IntelliJ

### Method 1: Using npm Scripts (Recommended)
1. Open **npm Tool Window**: View → Tool Windows → npm
2. Expand the project
3. Under "Scripts", you should see "test"
4. Double-click **test** to run

### Method 2: Using Terminal
1. Open Terminal: View → Tool Windows → Terminal
2. Run:
   ```bash
   npm test
   ```

### Method 3: Using Run Configuration
1. Top toolbar, find the run dropdown (green play button)
2. Select **QA Tests (npm)**
3. Click green **Run** button

### Method 4: Maven (Alternative)
1. Open Maven panel: View → Tool Windows → Maven
2. Expand root project
3. Expand **Lifecycle**
4. Double-click **test**

---

## View Test Results

### Terminal Output
- Watch the console output in IntelliJ terminal
- Shows real-time progress of each test

### Reports
After tests complete, open:
- **reports/qa-report-XXXX.html** in your browser
- Or right-click in IntelliJ: Open → Open in Browser

### Screenshots
- If tests fail, check **screenshots/** folder
- Right-click image → Open in Default Viewer

### Logs
- Check **logs/** folder for detailed logs
- Can view in IntelliJ text editor

---

## Debugging Tests

### Enable Visual Mode
Edit `config/config.js`:
```javascript
browser: {
  headless: false,  // Shows browser window
  slowMo: 500,      // Slow down by 500ms
}
```

Then run tests again to see the browser in action.

### Debug Specific Module
In `qa-automation.js`, edit `getModuleStructure()` to test just one category:
```javascript
// Only test Academics
return [
  {
    category: 'Academics',
    modules: [
      { name: 'Classes', url: '#/classes', selectors: ['table', 'button'] },
    ],
  },
];
```

---

## Troubleshooting in IntelliJ

### npm not found
1. Settings → Node.js and npm
2. Make sure Node.js is properly installed
3. Restart IntelliJ

### Module not found errors
1. Delete **node_modules** folder
2. Terminal: `npm install`
3. Restart IntelliJ

### Terminal won't run npm
1. Check: Terminal → Session → Shell (should be bash/zsh, not cmd on Windows)
2. Try using **WSL Terminal** on Windows

### Import Issues
1. Right-click project → Mark Directory as → Sources Root
2. Right-click config folder → Mark Directory as → Sources Root

---

## Project Structure in IntelliJ

```
schoolbook-qa-automation/
├── qa-automation.js              ← Main script
├── pom.xml                        ← Maven config
├── package.json                   ← npm config
├── README.md                      ← Documentation
├── config/
│   └── config.js                 ← UPDATE THIS!
├── src/main/node/
│   ├── report-generator.js
│   └── email-sender.js
├── reports/                       ← Generated reports
├── logs/                          ← Generated logs
├── screenshots/                   ← Failed screenshots
└── .idea/                         ← IntelliJ config
```

---

## Tips & Tricks

### Run Tests on File Save
1. Settings → Languages & Frameworks → JavaScript → Node.js and npm
2. Enable "Run 'test' on file change"

### Format Code
- Right-click file → Format Code
- Or: Code → Reformat Code

### Search in Project
- Cmd+Shift+F (Mac) or Ctrl+Shift+F (Windows)
- Great for finding specific test modules

### Git Integration
- IntelliJ has built-in Git support
- View → Tool Windows → Git to manage versions
- Remember: Don't commit `config/config.js`!

### Open in Browser
- Right-click any file → Open in Default Viewer
- Perfect for viewing HTML reports

---

## Creating a Run Configuration (Optional)

### Custom Run Configuration
1. Top toolbar → Edit Configurations
2. Click **+** → npm
3. Set:
   - Name: "QA Tests"
   - Command: "test"
   - Node interpreter: "Project"
4. Click OK
5. Select from Run dropdown and click Play

---

## IntelliJ Plugins (Optional)

Helpful plugins for development:

1. **npm** - Better npm integration (usually pre-installed)
2. **Code Coverage** - See which tests cover which code
3. **Git Integration** - Better Git support
4. **Terminal** - Enhanced terminal features

Install via: Settings → Plugins → Marketplace

---

## Keyboard Shortcuts

| Action | Mac | Windows |
|--------|-----|---------|
| Run tests | Ctrl+R | Ctrl+Shift+F10 |
| Open Terminal | Cmd+` | Ctrl+` |
| Format Code | Cmd+Option+L | Ctrl+Alt+L |
| Search Project | Cmd+Shift+F | Ctrl+Shift+F |
| Save | Cmd+S | Ctrl+S |

---

## Next Steps

1. ✅ Open project in IntelliJ
2. ✅ Configure Node.js
3. ✅ Run `npm install` in Terminal
4. ✅ Update `config/config.js` with your credentials
5. ✅ Run tests with `npm test` or using run configuration
6. ✅ Check `reports/` folder for results

---

## Support

If you encounter issues:

1. Check IntelliJ **Event Log** (View → Tool Windows → Event Log)
2. Look at **Terminal** output for error messages
3. Check `logs/` folder for detailed logs
4. Restart IntelliJ if things get weird

Good luck! 🚀
