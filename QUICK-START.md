# ⚡ QUICK START GUIDE (5 MINUTES)

For the impatient! 😄

---

## Step 1: Install Node.js (2 min)
1. Go to https://nodejs.org/
2. Download **LTS version**
3. Run installer, click Next until done
4. Restart computer
5. Open Command Prompt and type: `node --version`
6. You should see a version number ✅

---

## Step 2: Create Firebase Project (2 min)
1. Go to https://firebase.google.com/
2. Click **Get Started**
3. Sign in with Google (create account if needed)
4. Create project: `placement-prep-tracker`
5. Wait for setup to complete
6. Click **gear icon** → **Project Settings**
7. Scroll down to **"Your apps"**
8. Click the **Web app (</> icon)** or create if missing
9. **Copy the entire Firebase config**

---

## Step 3: Copy Database URL (1 min)
1. In Firebase, go to **Build** → **Realtime Database**
2. Click **Create Database**
3. Region: **Asia-Southeast 1**
4. Mode: **Test mode**
5. Click **Enable**
6. Copy the Database URL (looks like `https://your-project.firebaseio.com`)

---

## Step 4: Setup Project Files (1 min)
1. Create folder: `placement-tracker`
2. Put these files in it:
   - index.html
   - styles.css
   - script.js
   - firebase-config.js
   - package.json
   - netlify.toml

---

## Step 5: Configure Firebase Keys (1 min)

### Edit firebase-config.js:
1. Open `firebase-config.js` in Notepad
2. Find: `const FIREBASE_CONFIG = {`
3. Replace with your Firebase config:
   ```javascript
   const FIREBASE_CONFIG = {
     apiKey: "YOUR_API_KEY",  // From Firebase config
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     databaseURL: "https://YOUR_PROJECT.firebaseio.com",
     projectId: "YOUR_PROJECT",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```
4. Save

### Edit script.js:
1. Open `script.js`
2. Search for: `https://YOUR_DATABASE_URL`
3. Replace with your actual database URL
4. Save

---

## Step 6: Run It! (1 min)

### Windows:
1. Open Command Prompt
2. `cd placement-tracker`
3. `npm install`
4. `npm start`
5. Browser opens automatically to `http://localhost:5000`

**That's it! You're running locally!** 🎉

---

## Step 7: Test the App (30 sec)

1. **Sign Up:**
   - Click "Sign Up" tab
   - Enter name, email, password
   - Click "Create Account"

2. **Login:**
   - Use your email and password
   - Click "Login"

3. **Track Progress:**
   - Go to "Daily Tracker"
   - Select today's date
   - Check a topic (e.g., OOPs)
   - Enter hours (e.g., 2)
   - Add a note
   - Click "Save Progress"

4. **View Dashboard:**
   - Click "Dashboard"
   - See your progress! 📊

---

## Step 8: Deploy to Netlify (2 min)

### Easy Way:
1. Go to https://app.netlify.com/signup
2. Sign up (email or GitHub)
3. Click "Add new site" → "Deploy manually"
4. Drag your `placement-tracker` folder
5. Wait for upload
6. Get your live URL! 🚀

**Your app is now live on the internet!**

---

## 🎯 Done!

You now have:
- ✅ Local development running
- ✅ Firebase backend connected
- ✅ App deployed live on internet
- ✅ Ready to track your placement prep!

---

## 📝 Daily Usage

Every day:
1. Go to your deployed app URL
2. Login with your email/password
3. Click "Daily Tracker"
4. Select today's date
5. Check topics you studied
6. Enter hours spent
7. Add notes
8. Click "Save Progress"
9. View dashboard to see progress! 📈

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| npm not found | Restart computer after Node.js install |
| Firebase config error | Check your API key spelling |
| Checkboxes not working | Clear browser cache (Ctrl+Shift+Del) |
| Can't login | Check password is 6+ characters |
| Data not saving | Check internet connection |

---

## 📚 If You Want More Details:
- See **INSTALLATION-GUIDE.md** for complete setup
- See **README.md** for full features list

---

## 🎓 Your 62-Day Challenge

```
May 16 ──────────────────────────────────────── July 16
 Day 1  [████░░░░░░░░░░░░░░░░░░░░░░░░░░░] Day 62
```

**Start today. Log daily. Finish strong! 💪**

Good luck! 🚀
