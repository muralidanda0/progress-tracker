# 🎯 COMPLETE INSTALLATION & SETUP GUIDE
## Placement Prep Tracker for Windows

---

## TABLE OF CONTENTS
1. Install Node.js
2. Create Firebase Project
3. Download Project Files
4. Configure Firebase
5. Run Locally
6. Deploy to Netlify
7. Troubleshooting

---

# STEP 1: INSTALL NODE.JS ON WINDOWS

### What is Node.js?
Node.js is a JavaScript runtime that allows you to run JavaScript outside the browser. You need it to:
- Run a local development server
- Manage project dependencies

### Installation Steps:

#### Step 1.1: Download Node.js
1. Go to: **https://nodejs.org/**
2. You'll see two versions:
   - **LTS (Long Term Support)** ← Download this one
   - Current
3. Click the **LTS button** (usually on the left)
4. A file like `node-vXX.XX.XX-x64-msi.exe` will download
5. Wait for download to complete

#### Step 1.2: Install Node.js
1. Open your **Downloads** folder
2. Double-click the `.msi` file you just downloaded
3. A setup wizard appears
   - Click **Next** → **Next** → **Next**
   - Check the box for "Add to PATH"
   - Click **Install**
4. When done, click **Finish**

#### Step 1.3: Verify Installation
1. Press **Windows Key + R** on your keyboard
2. Type `cmd` and press Enter (opens Command Prompt)
3. Copy and paste this command:
   ```
   node --version
   ```
4. Press Enter
5. You should see something like: `v20.x.x` or `v18.x.x`
6. If you see a version number, **Node.js is installed!** ✅

### If Installation Fails:
- Restart your computer after installing
- Try again with the verification steps
- If still failing, download from official site

---

# STEP 2: CREATE FIREBASE PROJECT

### What is Firebase?
Firebase is Google's backend-as-a-service that provides:
- Cloud database (stores your progress)
- Authentication (login system)
- Free tier (perfect for this project)

### Step 2.1: Create Google Account (if needed)
1. Go to: **https://accounts.google.com/signup**
2. Follow the signup process
3. Verify your email
4. Note your email and password

### Step 2.2: Create Firebase Project
1. Go to: **https://firebase.google.com/**
2. Click **"Get Started"** button
3. Sign in with your Google account
4. Click **"Create Project"**
5. Enter project name: `placement-prep-tracker`
6. Click **Continue**
7. Disable Google Analytics (optional)
8. Click **"Create Project"**
9. Wait 1-2 minutes for creation to complete
10. Click **"Continue"** when ready

### Step 2.3: Get Your Firebase Config Keys

**Important: Follow these steps carefully!**

1. In Firebase Console, look for the **gear icon** ⚙️ (top left)
2. Click it → **Project Settings**
3. Scroll down to **"Your apps"** section
4. Look for the **Web icon** `</>`
5. If no web app exists:
   - Click the web icon
   - App name: `placement-tracker`
   - Click **Register App**
6. You'll see a code block like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyD...",
     authDomain: "...",
     databaseURL: "https://...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   };
   ```
7. **Copy this entire block**

### Step 2.4: Copy Your Database URL

1. Still in Firebase Console
2. Go to **Build** → **Realtime Database** (in left menu)
3. Click **Create Database**
4. Choose region: **Asia-Southeast 1** (closest to India)
5. Start in **Test mode**
6. Click **Enable**
7. You'll see a URL at the top like:
   ```
   https://your-project-name.firebaseio.com
   ```
8. **Copy this URL** - You'll need it!

---

# STEP 3: SETUP YOUR PROJECT FILES

### Step 3.1: Create Project Folder
1. Open **File Explorer** (Windows Key + E)
2. Go to your **Desktop** or **Documents** folder
3. Right-click → **New** → **Folder**
4. Name it: `placement-tracker`
5. Open this folder

### Step 3.2: Download Files
You have received these files:
- `index.html`
- `styles.css`
- `script.js`
- `firebase-config.js`
- `package.json`
- `netlify.toml`

**Copy all these files into your `placement-tracker` folder**

### Step 3.3: Add Firebase Configuration
1. Open `firebase-config.js` with a text editor (Notepad++)
2. Find this section:
   ```javascript
   const FIREBASE_CONFIG = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     ...
   };
   ```
3. Replace the values with your Firebase config:
   - `YOUR_API_KEY` → Your actual API Key
   - `YOUR_PROJECT` → Your Firebase project ID
   - `YOUR_SENDER_ID` → Sender ID from your config
   - `YOUR_APP_ID` → App ID from your config

**Example of filled config:**
```javascript
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDxxxxxxxxxxx",
  authDomain: "my-placement.firebaseapp.com",
  databaseURL: "https://my-placement.firebaseio.com",
  projectId: "my-placement",
  storageBucket: "my-placement.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefg"
};
```

4. Also update the database URL in `script.js`:
   - Find: `https://YOUR_DATABASE_URL/users`
   - Replace with your actual database URL

5. Save the file

---

# STEP 4: RUN LOCALLY

### Step 4.1: Open Command Prompt in Project Folder
1. Open File Explorer
2. Navigate to your `placement-tracker` folder
3. Hold **Shift** and **Right-click** in the folder
4. Select **"Open PowerShell window here"** or **"Open command window here"**

### Step 4.2: Install Dependencies
1. In the command window, type:
   ```
   npm install
   ```
2. Press Enter
3. Wait for it to complete (1-2 minutes)
4. You should see: `added XX packages`

### Step 4.3: Start Local Server
1. In the same command window, type:
   ```
   npm start
   ```
2. Press Enter
3. Your browser should automatically open to: `http://localhost:5000`
4. You should see the **Placement Prep Tracker** login page!

### If Browser Doesn't Open:
1. Manually open your browser (Chrome, Edge, Firefox)
2. Go to: `http://localhost:5000`

### Testing the App:
1. **Create an account:**
   - Enter Name, Email, Password
   - Click "Create Account"

2. **Login:**
   - Use your email and password
   - Click "Login"

3. **Add Progress:**
   - Go to "Daily Tracker"
   - Select today's date
   - Check some topics
   - Enter hours spent
   - Click "Save Progress"

4. **View Dashboard:**
   - Go back to Dashboard
   - See your progress!

---

# STEP 5: DEPLOY TO NETLIFY

### What is Netlify?
Netlify is a free hosting platform that makes your app live on the internet.

### Step 5.1: Create Netlify Account
1. Go to: **https://app.netlify.com/signup**
2. Sign up with GitHub, GitLab, or Email
3. Verify your email
4. You're ready to deploy!

### Step 5.2: Deploy Your Project

#### Option A: Direct Upload (Easiest)
1. Go to: **https://app.netlify.com**
2. Click **"Add new site"** → **"Deploy manually"**
3. Find your `placement-tracker` folder on your computer
4. Drag and drop the entire folder into the Netlify window
5. Wait for upload (progress bar)
6. Netlify generates a URL like: `https://your-app-1234.netlify.app`
7. Your app is **LIVE!** 🎉

#### Option B: Via GitHub (More Professional)
1. Create GitHub account: **https://github.com/signup**
2. Create new repository
3. Upload your files to GitHub
4. Go to Netlify and click **"Connect to Git"**
5. Select your GitHub repository
6. Click **Deploy**
7. Your app goes live automatically!

### Step 5.3: Update Firebase Security Rules

**Important: Your app is now public!**

1. Go to Firebase Console
2. **Build** → **Realtime Database**
3. Click **Rules** tab
4. Replace with these rules:
   ```json
   {
     "rules": {
       "users": {
         "$uid": {
           ".read": "$uid === auth.uid",
           ".write": "$uid === auth.uid"
         }
       }
     }
   }
   ```
5. Click **Publish**

These rules ensure:
- Each user can only read/write their own data
- Data is secure and private

---

# STEP 6: USE YOUR APP

### First Time Setup:
1. Go to your live URL
2. **Sign Up** with your email
3. Create a password (remember it!)
4. Click **"Create Account"**
5. You'll be asked to **Login**
6. Enter your credentials
7. Click **"Login"**

### Daily Usage:
1. **Go to Daily Tracker**
2. Select the date
3. Check topics you studied
4. Enter hours spent
5. Add your notes
6. Click **Save Progress**
7. View your progress on **Dashboard**

### Every Week:
- Check your **Weekly Summary** in Progress tab
- View your **Statistics** tab
- Celebrate your streak! 🎉

---

# STEP 7: TROUBLESHOOTING

## Issue: "npm: command not found"
**Solution:**
- Node.js didn't install correctly
- Restart your computer
- Try installing Node.js again
- Open a NEW Command Prompt window after restart

## Issue: "Port 5000 already in use"
**Solution:**
- Another app is using port 5000
- Use a different port:
  ```
  npm start -- --port 8000
  ```
- Go to: `http://localhost:8000`

## Issue: "Firebase Config Error"
**Solution:**
- Check your firebase-config.js file
- Make sure all values are correct
- No typos in the config
- Open browser console (F12) to see exact error

## Issue: "Data not saving"
**Solution:**
- Check internet connection
- Make sure you're logged in
- Check Firebase Realtime Database is enabled
- Check Firebase security rules are correct
- Check browser console for errors (F12)

## Issue: "Checkboxes not working"
**Solution:**
- Clear browser cache (Ctrl+Shift+Del)
- Try a different browser
- Check that script.js file is loaded correctly

## Issue: "Can't login/signup"
**Solution:**
- Make sure Firebase is set up correctly
- Check your database URL is correct
- Password must be at least 6 characters
- Email must be valid format

---

# IMPORTANT SECURITY NOTES

## Protect Your Firebase Keys:
1. **Never share** your firebase-config.js file publicly
2. If deploying to GitHub, create `.gitignore`:
   ```
   firebase-config.js
   node_modules/
   ```
3. Keep your passwords safe

## Backup Your Data:
1. Go to **Settings** tab
2. Click **"Export Data"**
3. Save the JSON file in a safe place
4. Do this monthly!

---

# FINAL CHECKLIST

- [ ] Node.js installed and verified
- [ ] Firebase project created
- [ ] Firebase config copied
- [ ] Project files downloaded
- [ ] firebase-config.js updated with your keys
- [ ] npm install completed
- [ ] npm start working locally
- [ ] Account created and logged in
- [ ] Daily tracker working
- [ ] Deployed to Netlify
- [ ] Firebase security rules updated
- [ ] App is live and working!

---

# NEXT STEPS

1. **Start using the app daily**
2. **Check your progress weekly**
3. **Export your data monthly** (for backup)
4. **Stay consistent for 62 days!**

---

# SUPPORT & HELP

### Resources:
- Firebase Docs: https://firebase.google.com/docs
- Netlify Docs: https://docs.netlify.com
- JavaScript Basics: https://developer.mozilla.org/en-US/docs/Web/JavaScript

### If You Get Stuck:
1. Check the error message carefully
2. Copy the error and search Google
3. Check the Troubleshooting section above
4. Check your firebase-config.js file
5. Check browser console (F12 → Console tab)

---

## Good luck with your placement preparation! 💪

Remember: **Consistency is key. Log your progress every day!**

The 62-day challenge starts now. Let's crush it! 🎯
