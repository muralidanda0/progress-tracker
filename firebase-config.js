// ============================================
// FIREBASE CONFIGURATION FILE
// Replace YOUR_* with your actual values from Firebase Console
// ============================================

// Step 1: Get these values from Firebase Console
// Go to: Project Settings → General → Scroll down to find these

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC_d8CpptFvDT1NAhyh-jUVjKCGvOdOLiA",
  authDomain: "tracker-7c169.firebaseapp.com",
  databaseURL: "https://tracker-7c169-default-rtdb.firebaseio.com",
  projectId: "tracker-7c169",
  storageBucket: "tracker-7c169.firebasestorage.app",
  messagingSenderId: "710784056251",
  appId: "1:710784056251:web:100c5954434a4553e5e29e",
  measurementId: "G-WK9DFEWBRM"
};

// ============================================
// HOW TO FILL IN YOUR VALUES:
// ============================================
/*

1. Go to https://firebase.google.com/ and open your project console

2. Click the Settings gear icon (top left) → Project Settings

3. Go to "General" tab and scroll down

4. You'll see "Your apps" section - look for the web app (</> icon)

5. Copy these values:
   - apiKey → YOUR_API_KEY
   - authDomain → YOUR_PROJECT.firebaseapp.com
   - databaseURL → https://YOUR_PROJECT.firebaseio.com (from Realtime Database)
   - projectId → YOUR_PROJECT
   - storageBucket → YOUR_PROJECT.appspot.com
   - messagingSenderId → Long number (in config)
   - appId → YOUR_APP_ID

6. EXAMPLE (don't use these, use YOUR actual values):
{
  apiKey: "AIzaSyDxxx_YOUR_API_KEY_xxx",
  authDomain: "my-placement-app.firebaseapp.com",
  databaseURL: "https://my-placement-app.firebaseio.com",
  projectId: "my-placement-app",
  storageBucket: "my-placement-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefg123456"
}

*/

// ============================================
// Initialize Firebase
// ============================================

let database;
let currentUserId;
let currentUser = null;

async function initializeFirebase() {
  try {
    // Import Firebase modules
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js');
    const { getDatabase } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
    const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js');
    const { getStorage, ref: storageRef, uploadBytes, getDownloadURL } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-storage.js');

    // Initialize Firebase
    const app = initializeApp(FIREBASE_CONFIG);
    database = getDatabase(app);
    const auth = getAuth(app);
    const storage = getStorage(app);

    // Store functions globally for use in script.js
    window.firebase = {
      database,
      auth,
      storage,
      createUserWithEmailAndPassword,
      signInWithEmailAndPassword,
      onAuthStateChanged,
      signOut,
      uploadBytes,
      getDownloadURL,
      storageRef: (path) => {
        return storageRef(storage, path);
      },
      ref: async (path) => {
        const { ref } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return ref(database, path);
      },
      set: async (path, data) => {
        const { ref, set } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return set(ref(database, path), data);
      },
      remove: async (path) => {
        const { ref, remove } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return remove(ref(database, path));
      },
      get: async (path) => {
        const { ref, get } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return get(ref(database, path));
      },
      update: async (path, data) => {
        const { ref, update } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return update(ref(database, path), data);
      },
      onValue: async (path, callback) => {
        const { ref, onValue } = await import('https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js');
        return onValue(ref(database, path), callback);
      }
    };

    console.log('✅ Firebase initialized successfully!');

    // Set up authentication listener
    onAuthStateChanged(auth, (user) => {
      if (user) {
        currentUser = user;
        currentUserId = user.uid;
        console.log('✅ User logged in:', user.email);
        document.getElementById('authContainer').style.display = 'none';
        document.getElementById('appContainer').style.display = 'block';
        loadUserData();
      } else {
        currentUser = null;
        currentUserId = null;
        console.log('No user logged in');
        document.getElementById('authContainer').style.display = 'block';
        document.getElementById('appContainer').style.display = 'none';
      }
    });

  } catch (error) {
    console.error('Firebase initialization error:', error);
    alert('Firebase initialization failed. Check your config and browser console.');
  }
}

// Call this when page loads
window.addEventListener('load', () => {
  console.log('Page loaded, initializing Firebase...');
  initializeFirebase();
});
