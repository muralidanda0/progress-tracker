# 🎯 Placement Prep Tracker - Complete Setup Guide

## Project Overview
- **Frontend**: HTML, CSS, JavaScript
- **Database**: Firebase Realtime Database (Free tier)
- **Hosting**: Netlify or Vercel (Free tier)
- **Features**: Day-wise checkboxes, progress bars, notes, time tracking, weekly summary

---

## STEP 1: Create Firebase Project

### 1.1 Create Firebase Account
1. Go to https://firebase.google.com/
2. Click "Get Started"
3. Sign in with your Google account (create one if needed)
4. Click "Create Project"

### 1.2 Create New Project
1. Project Name: `placement-prep-tracker`
2. Click Continue
3. Disable Google Analytics (optional, can enable later)
4. Click "Create Project"
5. Wait for project to be ready, then click "Continue"

### 1.3 Setup Realtime Database
1. In Firebase Console, go to **Build** → **Realtime Database**
2. Click "Create Database"
3. Choose location: **Asia-Southeast 1** (closest to India)
4. Start in **Test mode** (we'll secure it later)
5. Click "Enable"
6. You'll get a Database URL like: `https://your-project.firebaseio.com`
7. **Copy and save this URL** - you'll need it!

### 1.4 Get Firebase Config Keys
1. In Firebase Console, go to **Project Settings** (gear icon)
2. Go to **Service Accounts** tab
3. Click "Generate new private key"
4. A JSON file will download - **KEEP THIS SAFE**
5. Also go to **Project Settings** → **General** tab
6. Scroll down to find your "Web API Key"
7. Copy it and save it

### 1.5 Firebase Web SDK Setup
You'll use the Firebase Web SDK (JavaScript) to connect to the database.
SDK Link: `https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js`

---

## STEP 2: Install Node.js (if not already installed)

### Windows/Mac/Linux
1. Go to https://nodejs.org/
2. Download **LTS version** (Long Term Support)
3. Install it
4. Verify installation: Open terminal/command prompt and type:
   ```bash
   node --version
   npm --version
   ```
   Both should show version numbers

---

## STEP 3: Project File Structure

Create a folder called `placement-tracker` with this structure:

```
placement-tracker/
├── index.html
├── styles.css
├── script.js
├── firebase-config.js
├── package.json
├── netlify.toml (for deployment)
└── README.md
```

---

## STEP 4: Files to Create (In Order)

### Order of Creation:
1. **firebase-config.js** - Firebase connection
2. **package.json** - Project dependencies
3. **index.html** - Main webpage
4. **styles.css** - Styling
5. **script.js** - JavaScript functionality
6. **netlify.toml** - Deployment config

### After creating all files:
```bash
# Navigate to project folder
cd placement-tracker

# Install dependencies
npm install

# Start local server
npm start
```

Then open: http://localhost:5000

---

## STEP 5: Deploy to Netlify

### Option A: Direct Upload
1. Go to https://app.netlify.com/
2. Sign up (free)
3. Drag and drop your `placement-tracker` folder
4. Done! Your site goes live

### Option B: Via GitHub
1. Create GitHub account
2. Create new repository
3. Push your code to GitHub
4. Connect Netlify to GitHub
5. Deploy automatically

---

## DATABASE STRUCTURE (Firebase)

```
users/
├── userId1/
│   ├── profile/
│   │   ├── name: "Your Name"
│   │   ├── email: "your@email.com"
│   │   └── startDate: "2026-05-16"
│   │
│   └── dailyProgress/
│       ├── day1/
│       │   ├── date: "2026-05-16"
│       │   ├── topics:
│       │   │   ├── OOPs: true
│       │   │   ├── DBMS: false
│       │   │   └── ... (other topics)
│       │   ├── hoursSpent: 2.5
│       │   ├── notes: "Learned about classes and objects"
│       │   └── timestamp: 1684253400000
│       │
│       ├── day2/
│       └── ... (continues for 62 days)
```

---

## QUICK CHECKLIST

- [ ] Created Firebase project
- [ ] Got Database URL
- [ ] Got Firebase Web API Key
- [ ] Installed Node.js
- [ ] Created project folder
- [ ] Ready to start building!

---

## TROUBLESHOOTING

### Firebase Connection Issues
- Check your API key is correct
- Ensure database URL is complete
- Check Firebase rules allow read/write in test mode

### Node.js Issues
- Restart terminal after installation
- Try: `npm cache clean --force`

### Deployment Issues
- Check all files are in correct format
- Verify Firebase config is not exposed (use .env file)

---

**Next Step**: Follow the file creation guide below! 👇
