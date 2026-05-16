# 🔥 FIREBASE SETUP - DETAILED GUIDE

Complete step-by-step Firebase configuration for Windows users.

---

## TABLE OF CONTENTS
1. Create Firebase Project
2. Setup Realtime Database
3. Enable Authentication
4. Get Configuration Keys
5. Update Project Files
6. Test Connection

---

# SECTION 1: CREATE FIREBASE PROJECT

## Step 1.1: Create Google Account (if needed)

If you don't have a Google account:
1. Go to: https://accounts.google.com/signup
2. Enter your details:
   - First name
   - Last name
   - Email (e.g., yourname@gmail.com)
   - Password (strong password)
3. Follow verification steps
4. Your account is ready!

**Save your email and password somewhere safe!**

## Step 1.2: Go to Firebase Console

1. Open a new browser tab
2. Go to: https://firebase.google.com/
3. Click **"Get Started"** button (orange)
4. Sign in with your Google account
5. You'll see a message: "Welcome to Firebase!"

## Step 1.3: Create a New Project

1. Click **"Create Project"** button
2. A form appears with these fields:
   - **Project Name:** Type `placement-prep-tracker`
   - Keep other settings as default
   - Click **"Continue"**
3. Next page asks about Google Analytics:
   - For this project, you can **disable it** (uncheck)
   - Click **"Create Project"**
4. Firebase creates your project (takes 1-2 minutes)
5. After creation, click **"Continue"**
6. You're now in **Firebase Console** ✅

---

# SECTION 2: SETUP REALTIME DATABASE

The Realtime Database is where your progress data is stored.

## Step 2.1: Create Realtime Database

1. In Firebase Console, look at left sidebar
2. Find **"Build"** section
3. Under it, click **"Realtime Database"**
4. Click the blue **"Create Database"** button
5. A popup appears asking for:
   - **Location:** Select `Asia-Southeast 1` (closest to India)
   - **Security Rules:** Choose **"Start in test mode"**
   - Click **"Enable"**
6. Your database is created! 🎉

## Step 2.2: Get Your Database URL

After database creation, you'll see a URL at the top of the page:
```
https://your-project-123456.firebaseio.com
```

**This is your DATABASE URL. Copy and save it!**

Example:
```
https://placement-prep-tracker-abc123.firebaseio.com
```

---

# SECTION 3: ENABLE AUTHENTICATION

Authentication allows users to sign up and login.

## Step 3.1: Setup Email/Password Authentication

1. In Firebase Console, left sidebar
2. Find **"Build"** section
3. Click **"Authentication"**
4. Click **"Get started"** button
5. Click on **"Email/Password"** provider
6. Toggle **"Enable"** switch to ON
7. Keep "Password authentication" checked
8. Disable "Email link (passwordless sign-in)" (optional)
9. Click **"Save"**
10. Email/Password auth is enabled! ✅

---

# SECTION 4: GET CONFIGURATION KEYS

These keys connect your app to Firebase.

## Step 4.1: Get Web App Configuration

1. Go to **Project Settings** (gear icon ⚙️ in top left)
2. Click **"Project Settings"**
3. Find **"Your apps"** section
4. Look for a **Web app** with icon `</>`
5. If no web app exists:
   - Click the `</>` icon
   - App nickname: `placement-tracker`
   - Click **"Register app"**
   - Click **"Next"**
6. You'll see a code block:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyD...",
     authDomain: "placement-tracker-xxx.firebaseapp.com",
     projectId: "placement-tracker-xxx",
     storageBucket: "placement-tracker-xxx.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

**Copy this entire config block!**

## Step 4.2: Understanding Each Key

| Key | What it is | Example |
|-----|-----------|---------|
| apiKey | Public API key | AIzaSyD4xxxxxYYYYYzzzz |
| authDomain | Firebase auth domain | my-app.firebaseapp.com |
| projectId | Your project ID | my-app-abc123 |
| storageBucket | Cloud storage | my-app.appspot.com |
| messagingSenderId | Messaging service ID | 123456789012 |
| appId | App ID | 1:123456789012:web:xyz |
| databaseURL | **Get separately!** | https://my-app.firebaseio.com |

## Step 4.3: Get Sender ID & App ID (if not visible)

Sometimes these values aren't visible directly. Here's how to find them:

1. In the config code block you see, look for these keys
2. If missing, they're in the Firebase console already
3. Alternatively:
   - In Firebase Console → Settings (gear) → Service Accounts tab
   - But you don't need this for basic setup

---

# SECTION 5: UPDATE PROJECT FILES

Now add your Firebase keys to your project files.

## Step 5.1: Update firebase-config.js

1. Open the **firebase-config.js** file with Notepad
2. Find this section:
   ```javascript
   const FIREBASE_CONFIG = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     databaseURL: "https://YOUR_PROJECT.firebaseio.com",
     projectId: "YOUR_PROJECT",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

3. Replace each `YOUR_XXX` with your actual values:

**Example (don't use this, use your own values):**
```javascript
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD4WXyz_abc123def456ghi789jkl",
  authDomain: "placement-prep-tracker-abc123.firebaseapp.com",
  databaseURL: "https://placement-prep-tracker-abc123.firebaseio.com",
  projectId: "placement-prep-tracker-abc123",
  storageBucket: "placement-prep-tracker-abc123.appspot.com",
  messagingSenderId: "987654321098",
  appId: "1:987654321098:web:zyxwvutsrqponemutsrq"
};
```

4. **Save the file** (Ctrl+S)

## Step 5.2: Update script.js Database URL

1. Open **script.js** file
2. Search (Ctrl+F) for: `https://YOUR_DATABASE_URL`
3. Replace with your actual database URL
4. Example:
   ```javascript
   // Before:
   await fetch(`https://YOUR_DATABASE_URL/users/${userId}/profile.json`, {
   
   // After:
   await fetch(`https://placement-prep-tracker-abc123.firebaseio.com/users/${userId}/profile.json`, {
   ```
5. Save the file

---

# SECTION 6: SETUP FIREBASE SECURITY RULES

Security rules control who can access the database.

## Step 6.1: Initially (Development)

For development/testing:

1. Firebase Console → **Realtime Database**
2. Click **"Rules"** tab
3. You see this:
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
4. This allows everyone to read/write (TEST MODE)
5. This is fine for now ✅
6. Click **"Publish"**

## Step 6.2: Later (Production - After Deployment)

Once deployed, set proper security rules:

1. Go to **Realtime Database** → **Rules** tab
2. Replace the entire rules with:
   ```json
   {
     "rules": {
       "users": {
         "$uid": {
           ".read": "$uid === auth.uid",
           ".write": "$uid === auth.uid",
           "profile": {
             ".read": "$uid === auth.uid",
             ".write": "$uid === auth.uid"
           },
           "dailyProgress": {
             ".read": "$uid === auth.uid",
             ".write": "$uid === auth.uid"
           }
         }
       }
     }
   }
   ```
3. Click **"Publish"**

These rules mean:
- Users can only read/write their own data
- User ID must match authenticated user
- Data is private and secure

---

# SECTION 7: VERIFY FIREBASE CONNECTION

Test that everything is connected.

## Step 7.1: Start Your App

1. Open Command Prompt
2. Navigate to project folder: `cd placement-tracker`
3. Start the app: `npm start`
4. Browser opens to: `http://localhost:5000`

## Step 7.2: Open Browser Console

1. Press **F12** on your keyboard (opens Developer Tools)
2. Click **"Console"** tab
3. Look for messages:
   - ✅ "Firebase initialized successfully!" = Good!
   - ❌ "Firebase initialization error" = Check your config

## Step 7.3: Test Sign Up

1. Go to Sign Up tab
2. Enter:
   - Name: Your Name
   - Email: test@gmail.com
   - Password: TestPass123
3. Click "Create Account"
4. Should say "Account created! Login to continue..."

If you get an error:
- Check firebase-config.js has correct values
- Check internet connection
- Check browser console (F12) for exact error

## Step 7.4: Test Login

1. Go to Login tab
2. Enter your email and password
3. Click "Login"
4. Should show "Dashboard" and tabs
5. Email should appear in top right

**Firebase is working!** ✅

---

# SECTION 8: REFERENCE TABLE

Quick reference for your Firebase values:

| Setting | Where to Find | What to Do |
|---------|---------------|-----------|
| API Key | Project Settings → Web App | Copy to firebase-config.js |
| Auth Domain | Web App config | Copy to firebase-config.js |
| Database URL | Realtime Database page | Copy to firebase-config.js + script.js |
| Project ID | Web App config | Copy to firebase-config.js |
| Storage Bucket | Web App config | Copy to firebase-config.js |
| Sender ID | Web App config | Copy to firebase-config.js |
| App ID | Web App config | Copy to firebase-config.js |

---

# SECTION 9: TROUBLESHOOTING

### Issue: "Firebase initialization error"
**Solution:**
- Check all values in firebase-config.js are correct
- No extra spaces or quotes
- Check spelling carefully
- Open browser console (F12) to see exact error
- Copy-paste values directly from Firebase console

### Issue: "Failed to create user"
**Solution:**
- Email already exists → use different email
- Password too short (must be 6+ characters)
- Invalid email format
- Check Firebase Authentication is enabled

### Issue: "Can't save data to database"
**Solution:**
- Check internet connection
- Check database URL is correct
- Check security rules are in test mode (for development)
- Check you're logged in
- Check browser console for errors

### Issue: "CORS error"
**Solution:**
- This means browser security blocking requests
- Usually Firebase handles this automatically
- Check your database URL is complete and correct
- Try accessing in incognito mode

### Issue: "Database not found"
**Solution:**
- Check database URL is correct
- Make sure Realtime Database is created
- Not Cloud Firestore (that's different!)
- Go to Firebase → Build → Realtime Database

---

# SECTION 10: NEXT STEPS

After Firebase is set up:

1. ✅ Run app locally (npm start)
2. ✅ Test signup and login
3. ✅ Test adding progress
4. ✅ Check data in Firebase Console
5. ✅ Deploy to Netlify
6. ✅ Update security rules
7. ✅ Share your live URL!

---

## 🎉 You're All Set!

Your Firebase is now connected to your Placement Prep Tracker!

**Next:** Follow the deployment instructions to go live on Netlify.

---

## 📞 Common Firebase Console Locations

```
Firebase Console → https://console.firebase.google.com

For Realtime Database:
  Left sidebar → Build → Realtime Database

For Authentication:
  Left sidebar → Build → Authentication

For Project Settings:
  Gear icon (⚙️) top left → Project Settings

For Web App Config:
  Project Settings → General tab → Your apps section
```

---

Good luck with your placement prep! 🚀
