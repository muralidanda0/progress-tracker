// ================================================
// PLACEMENT PREP TRACKER - JAVASCRIPT FUNCTIONALITY
// ================================================

// ================================================
// GLOBAL VARIABLES
// ================================================

const SCHEDULE = {
    1: ["Procedural vs OOP", "Classes", "Objects", "Methods", "Attributes"],
    2: ["Default constructor", "Parameterized constructor", "Copy constructor", "Destructor"],
    3: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"],
    4: ["Single", "Multiple", "Multilevel", "Hierarchical", "Hybrid"],
    5: ["Compile-time polymorphism", "Runtime polymorphism", "Method overloading", "Method overriding"],
    6: ["Abstract classes", "Interfaces", "Real-world examples"],
    7: ["OOP interview questions", "Coding examples", "MCQs"],
    8: ["Public", "Private", "Protected"],
    9: ["Static methods", "Static variables", "Static blocks"],
    10: ["this & super Keywords"],
    11: ["Aggregation", "Composition"],
    12: ["try/catch", "throw/throws", "finally"],
    13: ["S", "O", "L", "I", "D"],
    14: ["Revision + Mock Questions"],
    15: ["What is DBMS", "Advantages", "Types of DBMS"],
    16: ["Entities", "Attributes", "Relationships", "Cardinality"],
    17: ["Keys", "Constraints", "Schema"],
    18: ["SELECT", "WHERE", "GROUP BY", "ORDER BY", "HAVING"],
    19: ["INNER", "LEFT", "RIGHT", "FULL", "SELF JOIN"],
    20: ["1NF", "2NF", "3NF", "BCNF"],
    21: ["Revision + SQL Practice"],
    22: ["ACID properties"],
    23: ["Locks", "Deadlocks"],
    24: ["B+ Trees", "Hash Indexing"],
    25: ["Query Processing & Optimization"],
    26: ["Views & Stored Procedures"],
    27: ["MongoDB basics", "CAP theorem"],
    28: ["DBMS Revision + Interview Questions"],
    29: ["Functions of OS", "Types of OS"],
    30: ["Processes & Threads"],
    31: ["FCFS", "SJF", "RR", "Priority"],
    32: ["Mutex", "Semaphore", "Monitors"],
    33: ["Conditions", "Prevention", "Avoidance"],
    34: ["Paging", "Segmentation", "Virtual memory"],
    35: ["Revision + OS MCQs"],
    36: ["Network types", "Topologies"],
    37: ["OSI Model"],
    38: ["TCP/IP Model"],
    39: ["Routers", "Switches", "Routing protocols"],
    40: ["TCP vs UDP"],
    41: ["DNS", "DHCP"],
    42: ["Revision + Interview Questions"],
    43: ["Scalability", "Availability", "Reliability"],
    44: ["Types", "Reverse proxy"],
    45: ["Redis basics", "CDN"],
    46: ["SQL vs NoSQL", "Sharding", "Replication"],
    47: ["Kafka basics", "RabbitMQ basics"],
    48: ["REST", "GraphQL basics"],
    49: ["Revision"],
    50: ["Microservices vs Monolith"],
    51: ["CAP Theorem"],
    52: ["Consistent Hashing"],
    53: ["Rate Limiting"],
    54: ["JWT", "OAuth basics"],
    55: ["URL Shortener", "Chat App", "Instagram Feed"],
    56: ["Revision + Mock Questions"],
    57: ["OOPs Full Revision"],
    58: ["DBMS Full Revision"],
    59: ["OS Full Revision"],
    60: ["CN Full Revision"],
    61: ["System Design Full Revision"],
    62: ["HR + Technical Mock"]
};

const SCHEDULE_TITLES = {
    1: "Introduction to OOPs",
    2: "Constructors",
    3: "Pillars of OOP",
    4: "Inheritance",
    5: "Polymorphism",
    6: "Abstraction",
    7: "Revision + Practice",
    8: "Access Modifiers",
    9: "Static Keyword",
    10: "this & super Keywords",
    11: "Association Concepts",
    12: "Exception Handling",
    13: "SOLID Principles",
    14: "Revision + Mock Questions",
    15: "DBMS Basics",
    16: "ER Model",
    17: "Relational Model",
    18: "SQL Basics",
    19: "SQL Joins",
    20: "Normalization",
    21: "Revision + SQL Practice",
    22: "Transactions",
    23: "Concurrency Control",
    24: "Indexing",
    25: "Query Processing & Optimization",
    26: "Views & Stored Procedures",
    27: "NoSQL Basics",
    28: "DBMS Revision + Interview Questions",
    29: "OS Basics",
    30: "Processes & Threads",
    31: "CPU Scheduling",
    32: "Synchronization",
    33: "Deadlocks",
    34: "Memory Management",
    35: "Revision + OS MCQs",
    36: "CN Basics",
    37: "OSI Model",
    38: "TCP/IP Model",
    39: "Routing & Switching",
    40: "TCP vs UDP",
    41: "HTTP/HTTPS",
    42: "Revision + Interview Questions",
    43: "Introduction to System Design",
    44: "Load Balancers",
    45: "Caching",
    46: "Databases in System Design",
    47: "Message Queues",
    48: "APIs",
    49: "Revision",
    50: "Microservices vs Monolith",
    51: "CAP Theorem",
    52: "Consistent Hashing",
    53: "Rate Limiting",
    54: "Authentication",
    55: "Design Problems",
    56: "Revision + Mock Questions",
    57: "OOPs Full Revision",
    58: "DBMS Full Revision",
    59: "OS Full Revision",
    60: "CN Full Revision",
    61: "System Design Full Revision",
    62: "HR + Technical Mock"
};

const START_DATE = new Date('2026-05-16');
const END_DATE = new Date('2026-07-16');
const TOTAL_DAYS = 62;

let allUserData = {};

// ================================================
// AUTHENTICATION FUNCTIONS
// ================================================

async function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const messageEl = document.getElementById('loginMessage');

    if (!email || !password) {
        showMessage(messageEl, 'Please fill in all fields', 'error');
        return;
    }

    try {
        await window.firebase.signInWithEmailAndPassword(window.firebase.auth, email, password);
        messageEl.innerHTML = '';
        showMessage(messageEl, 'Login successful! Redirecting...', 'success');
    } catch (error) {
        showMessage(messageEl, 'Error: ' + error.message, 'error');
        console.error('Login error:', error);
    }
}

async function signupUser() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const messageEl = document.getElementById('signupMessage');

    if (!name || !email || !password || !confirmPassword) {
        showMessage(messageEl, 'Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage(messageEl, 'Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage(messageEl, 'Password must be at least 6 characters', 'error');
        return;
    }

    try {
        const userCredential = await window.firebase.createUserWithEmailAndPassword(
            window.firebase.auth,
            email,
            password
        );

        // Save user profile to database
        const userId = userCredential.user.uid;
        await saveUserProfile(userId, name, email);

        showMessage(messageEl, 'Account created! Login to continue...', 'success');
        setTimeout(() => {
            switchAuthTab('login');
            document.getElementById('loginEmail').value = email;
        }, 1000);
    } catch (error) {
        showMessage(messageEl, 'Error: ' + error.message, 'error');
        console.error('Signup error:', error);
    }
}

async function logoutUser() {
    try {
        await window.firebase.signOut(window.firebase.auth);
        console.log('User logged out');
    } catch (error) {
        console.error('Logout error:', error);
    }
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = 'auth-message ' + type;
}

function switchAuthTab(tabName) {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelectorAll('.auth-tab').forEach(tab => tab.classList.remove('active'));

    document.getElementById(tabName + 'Form').classList.add('active');
    event.target.classList.add('active');
}

// ================================================
// USER PROFILE FUNCTIONS
// ================================================

async function saveUserProfile(userId, name, email) {
    try {
        const profileData = {
            name: name,
            email: email,
            startDate: START_DATE.toISOString(),
            createdAt: new Date().toISOString()
        };

        await fetch(`https://tracker-7c169-default-rtdb.firebaseio.com/users/${userId}/profile.json`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profileData)
        });

        console.log('Profile saved successfully');
    } catch (error) {
        console.error('Error saving profile:', error);
    }
}

async function loadUserData() {
    if (!currentUserId) return;

    try {
        document.getElementById('userEmail').textContent = currentUser.email;
        
        // Load user data from Firebase
        await loadAllProgress();
        updateDashboard();
        loadDayData();
        renderTopicProgressCards();
        generateWeeklySummary();
        generateActivityCalendar();
        loadStatistics();
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

// ================================================
// NAVIGATION & TAB SWITCHING
// ================================================

function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    // Add active class to selected tab
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');

    // Reload data for specific tabs
    if (tabName === 'progress') {
        renderTopicProgressCards();
        generateWeeklySummary();
        generateActivityCalendar();
    } else if (tabName === 'stats') {
        loadStatistics();
    }
}

// ================================================
// DAILY TRACKER FUNCTIONS
// ================================================

function calculateDayNumber(date) {
    const selectedDate = new Date(date);
    const diffTime = selectedDate - START_DATE;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1; // Day 1 is May 16
}

function loadDayData() {
    const dateInput = document.getElementById('trackerDate');
    const today = new Date().toISOString().split('T')[0];
    
    if (!dateInput.value) {
        dateInput.value = today;
    }

    const selectedDate = dateInput.value;
    const dayNumber = calculateDayNumber(selectedDate);
    document.getElementById('currentDayLabel').textContent = `Day ${dayNumber}`;

    if (!currentUserId) return;

    const dayKey = selectedDate.replace(/-/g, '_');
    const dayData = allUserData[dayKey] || { topics: {}, notes: "" };

    // Render Today's Topics
    const todayContainer = document.getElementById('todayTopicsContainer');
    const todayHeader = document.getElementById('todayTopicsHeader');
    const todayTopics = SCHEDULE[dayNumber] || [];
    
    if (SCHEDULE_TITLES[dayNumber]) {
        todayHeader.textContent = SCHEDULE_TITLES[dayNumber];
    } else {
        todayHeader.textContent = "Today's Topics";
    }
    
    if (todayTopics.length === 0) {
        todayContainer.innerHTML = '<p style="color:var(--text-secondary);">No specific topics scheduled for today.</p>';
    } else {
        todayContainer.innerHTML = todayTopics.map(topic => {
            const isChecked = dayData.topics[topic] ? 'checked' : '';
            return `
                <label class="checkbox-item">
                    <input type="checkbox" class="topic-checkbox" data-topic="${topic}" ${isChecked} onchange="updateDayData()">
                    <span class="checkbox-label">${topic}</span>
                </label>
            `;
        }).join('');
    }

    // Render Pending Topics
    const pendingContainer = document.getElementById('pendingTopicsContainer');
    const pendingSection = document.getElementById('pendingTopicsSection');
    
    const pendingTopics = getPendingTopics(dayNumber);
    
    if (pendingTopics.length > 0) {
        pendingSection.style.display = 'block';
        pendingContainer.innerHTML = pendingTopics.map(item => {
            const isChecked = dayData.topics[item.topic] ? 'checked' : '';
            return `
                <label class="checkbox-item">
                    <input type="checkbox" class="topic-checkbox" data-topic="${item.topic}" ${isChecked} onchange="updateDayData()">
                    <span class="checkbox-label">${item.topic} (Day ${item.day})</span>
                </label>
            `;
        }).join('');
    } else {
        pendingSection.style.display = 'none';
        pendingContainer.innerHTML = '';
    }
}

function getPendingTopics(currentDayNumber) {
    const pending = [];
    for (let day = 1; day < currentDayNumber; day++) {
        if (!SCHEDULE[day]) continue;
        const topicsForDay = SCHEDULE[day];
        topicsForDay.forEach(topic => {
            let isCompleted = false;
            // Check if this topic was completed on ANY day
            Object.values(allUserData).forEach(data => {
                if (data.topics && data.topics[topic]) {
                    isCompleted = true;
                }
            });
            if (!isCompleted) {
                pending.push({ day, topic });
            }
        });
    }
    return pending;
}

function updateDayData() {
    // Optional automatic save or visual change
}

async function saveDayData() {
    if (!currentUserId) {
        alert('Please login first');
        return;
    }

    const dateInput = document.getElementById('trackerDate').value;
    const dayKey = dateInput.replace(/-/g, '_');

    const checkedTopics = {};
    let anyTopicChecked = false;
    
    document.querySelectorAll('.topic-checkbox').forEach(checkbox => {
        if (checkbox.checked) {
            const topic = checkbox.getAttribute('data-topic');
            checkedTopics[topic] = true;
            anyTopicChecked = true;
        }
    });

    if (!anyTopicChecked) {
        if (allUserData[dayKey]) {
            // Clear existing progress for this day
            delete allUserData[dayKey];
            localStorage.removeItem(`day_${dayKey}`);
            
            try {
                if (window.firebase && window.firebase.set) {
                    await window.firebase.set(`users/${currentUserId}/progress/${dayKey}`, null);
                }
                alert('✅ Progress cleared successfully!');
                updateDashboard();
                loadDayData();
                renderTopicProgressCards();
                generateWeeklySummary();
                generateActivityCalendar();
                loadStatistics();
            } catch (error) {
                console.error('Error clearing data:', error);
                alert('Error clearing data. Please try again.');
            }
        } else {
            alert('Please select at least one topic to save.');
        }
        return;
    }

    const dayData = {
        date: dateInput,
        dayNumber: calculateDayNumber(dateInput),
        topics: checkedTopics,
        notes: "",
        timestamp: new Date().getTime()
    };

    try {
        allUserData[dayKey] = dayData;
        localStorage.setItem(`day_${dayKey}`, JSON.stringify(dayData));
        
        if (window.firebase && window.firebase.set) {
            await window.firebase.set(`users/${currentUserId}/progress/${dayKey}`, dayData);
        }

        alert('✅ Progress saved successfully!');
        updateDashboard();
        loadDayData(); // reload to clear completed pending topics
        renderTopicProgressCards();
        generateWeeklySummary();
        generateActivityCalendar();
        loadStatistics();
    } catch (error) {
        console.error('Error saving data:', error);
        alert('Error saving data. Please try again.');
    }
}

function clearDayForm() {
    document.querySelectorAll('.topic-checkbox').forEach(checkbox => checkbox.checked = false);
}

}

// ================================================
// DASHBOARD FUNCTIONS
// ================================================

function updateDashboard() {
    const daysCompleted = Object.keys(allUserData).length;
    const overallProgress = (daysCompleted / TOTAL_DAYS) * 100;

    document.getElementById('statDaysCompleted').textContent = daysCompleted;
    document.getElementById('statOverallProgress').textContent = Math.round(overallProgress) + '%';
    document.getElementById('overallProgressBar').style.width = overallProgress + '%';
    document.getElementById('progressText').textContent = Math.round(overallProgress) + '%';

    // Calculate topics covered
    const topicsCovered = new Set();
    Object.values(allUserData).forEach(day => {
        if (day.topics) {
            Object.keys(day.topics).forEach(topic => topicsCovered.add(topic));
        }
    });
    document.getElementById('statTopicsCovered').textContent = topicsCovered.size;

    // Calculate study streak
    const streak = calculateStudyStreak();
    document.getElementById('statStreak').textContent = streak;
}

function calculateStudyStreak() {
    if (Object.keys(allUserData).length === 0) return 0;

    const dates = Object.keys(allUserData)
        .map(key => new Date(key.replace(/_/g, '-')))
        .sort((a, b) => b - a);

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const date of dates) {
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);

        if (checkDate.getTime() === currentDate.getTime() || checkDate < currentDate) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

// ================================================
// PROGRESS TRACKING FUNCTIONS
// ================================================

const MODULES = {
    'OOPs': { startDay: 1, endDay: 14 },
    'DBMS': { startDay: 15, endDay: 28 },
    'OS': { startDay: 29, endDay: 35 },
    'CN': { startDay: 36, endDay: 42 },
    'System Design': { startDay: 43, endDay: 56 },
    'Final Revision': { startDay: 57, endDay: 62 }
};

function renderTopicProgressCards() {
    const grid = document.getElementById('topicProgressGrid');
    const modules = Object.keys(MODULES);

    grid.innerHTML = modules.map(mod => {
        const progress = calculateTopicProgress(mod);
        const color = progress >= 75 ? '#28a745' : progress >= 50 ? '#ffc107' : progress >= 25 ? '#17a2b8' : '#ddd';

        return `
            <div class="topic-progress-card">
                <h3>${mod}</h3>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${progress}%; background-color: ${color};">
                        <span class="progress-text">${progress}%</span>
                    </div>
                </div>
                <div class="topic-progress-stats">
                    <span>Progress: ${progress}%</span>
                    <span>${progress === 100 ? '✅ Completed' : progress > 0 ? '⏳ In Progress' : '⏹️ Not Started'}</span>
                </div>
            </div>
        `;
    }).join('');
}

function calculateTopicProgress(moduleName) {
    const { startDay, endDay } = MODULES[moduleName];
    let totalTopics = 0;
    let completedTopics = 0;
    
    for (let d = startDay; d <= endDay; d++) {
        if (!SCHEDULE[d]) continue;
        totalTopics += SCHEDULE[d].length;
        SCHEDULE[d].forEach(topic => {
            let isCompleted = false;
            Object.values(allUserData).forEach(data => {
                if (data.topics && data.topics[topic]) isCompleted = true;
            });
            if (isCompleted) completedTopics++;
        });
    }
    
    return totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100);
}

// ================================================
// WEEKLY SUMMARY FUNCTIONS
// ================================================

function generateWeeklySummary() {
    const weekCards = document.getElementById('weekCards');
    const weeks = generateWeeks();

    weekCards.innerHTML = weeks.map((week, index) => {
        const daysInWeek = getDaysInWeek(week.start, week.end);
        const studiedDays = countStudiedDays(week.start, week.end);

        return `
            <div class="week-card">
                <h4>Week ${index + 1}</h4>
                <p>${studiedDays}/${daysInWeek}</p>
                <p style="font-size: 12px; color: #666;">Days Active</p>
            </div>
        `;
    }).join('');
}

function generateWeeks() {
    const weeks = [];
    let currentDate = new Date(START_DATE);

    while (currentDate < END_DATE) {
        const weekStart = new Date(currentDate);
        const weekEnd = new Date(currentDate);
        weekEnd.setDate(weekEnd.getDate() + 6);

        weeks.push({
            start: weekStart.toISOString().split('T')[0],
            end: weekEnd > END_DATE ? END_DATE.toISOString().split('T')[0] : weekEnd.toISOString().split('T')[0]
        });

        currentDate.setDate(currentDate.getDate() + 7);
    }

    return weeks;
}

function getDaysInWeek(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate - startDate;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
}

function countStudiedDays(start, end) {
    let count = 0;
    const startDate = new Date(start);
    const endDate = new Date(end);

    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
        const dateStr = currentDate.toISOString().split('T')[0];
        const dayKey = dateStr.replace(/-/g, '_');
        if (allUserData[dayKey]) {
            count++;
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }

    return count;
}

// ================================================
// CALENDAR FUNCTIONS
// ================================================

function generateActivityCalendar() {
    const calendar = document.getElementById('activityCalendar');
    const months = ['May', 'June', 'July'];
    let currentDate = new Date(START_DATE);

    let calendarHTML = '';

    for (let monthIdx = 0; monthIdx < 3; monthIdx++) {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const monthName = months[monthIdx];

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        let monthHTML = `<div class="calendar-month"><h4>${monthName} ${year}</h4><div class="calendar-grid">`;

        // Add day names
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayNames.forEach(day => {
            monthHTML += `<div class="calendar-day-name" style="text-align: center; font-weight: bold; padding: 8px;">${day}</div>`;
        });

        // Add empty cells before month starts
        for (let i = 0; i < firstDay.getDay(); i++) {
            monthHTML += `<div class="calendar-day empty"></div>`;
        }

        // Add days
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayKey = dateStr.replace(/-/g, '_');
            const isActive = allUserData[dayKey] ? 'active' : '';
            const isToday = dateStr === new Date().toISOString().split('T')[0] ? 'today' : '';

            monthHTML += `<div class="calendar-day ${isActive} ${isToday}" title="${dateStr}">${day}</div>`;
        }

        monthHTML += `</div></div>`;
        calendarHTML += monthHTML;
        currentDate.setMonth(currentDate.getMonth() + 1);
    }

    calendar.innerHTML = calendarHTML;
}

// ================================================
// STATISTICS FUNCTIONS
// ================================================

async function loadStatistics() {
    // Days studied
    const daysStudied = Object.keys(allUserData).length;

    // Consistency
    const consistency = Math.round((daysStudied / TOTAL_DAYS) * 100);

    // Update metrics
    document.getElementById('dayStudied').textContent = daysStudied;
    document.getElementById('consistency').textContent = consistency + '%';

    // Topic statistics
    renderTopicStatistics();

    // Recent entries
    renderRecentEntries();
}

function renderTopicStatistics() {
    const container = document.getElementById('topicStatsContainer');
    const modules = Object.keys(MODULES);

    const stats = modules.map(mod => {
        return { topic: mod, progress: calculateTopicProgress(mod) };
    }).sort((a, b) => b.progress - a.progress);

    container.innerHTML = stats.map(stat => `
        <div class="topic-stat-item">
            <h4>${stat.topic}</h4>
            <div class="topic-stat-bar">
                <div class="topic-stat-fill" style="width: ${stat.progress}%;">
                    ${stat.progress}%
                </div>
            </div>
        </div>
    `).join('');
}

function renderRecentEntries() {
    const container = document.getElementById('recentEntriesList');

    const sortedEntries = Object.entries(allUserData)
        .sort((a, b) => b[1].timestamp - a[1].timestamp)
        .slice(0, 10);

    if (sortedEntries.length === 0) {
        container.innerHTML = '<p style="color: #999;">No entries yet. Start logging your progress!</p>';
        return;
    }

    container.innerHTML = sortedEntries.map(([key, data]) => `
        <div class="entry-item">
            <div class="entry-date">📅 ${data.date} (Day ${data.dayNumber})</div>
            <div class="entry-topics">
                Topics: ${Object.keys(data.topics).join(', ')}
            </div>
        </div>
    `).join('');
}

// ================================================
// DATA MANAGEMENT FUNCTIONS
// ================================================

async function loadAllProgress() {
    if (!currentUserId) return;

    // Load from localStorage first (faster)
    const savedData = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('day_')) {
            const data = JSON.parse(localStorage.getItem(key));
            savedData[key.replace('day_', '')] = data;
        }
    }

    allUserData = savedData;
}

function exportData() {
    const dataStr = JSON.stringify(allUserData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `placement-tracker-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function downloadCSV() {
    let csv = 'Date,Day,Topics,Notes\n';

    Object.values(allUserData)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .forEach(day => {
            const topics = Object.keys(day.topics).join(';');
            const notes = (day.notes || '').replace(/"/g, '""').replace(/\n/g, ' ');
            csv += `${day.date},${day.dayNumber},"${topics}","${notes}"\n`;
        });

    const csvBlob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(csvBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `placement-tracker-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
}

async function saveProfile() {
    if (!currentUserId) return;

    const name = document.getElementById('profileName').value;
    const startDate = document.getElementById('profileStartDate').value;

    if (!name) {
        alert('Please enter your name');
        return;
    }

    try {
        const profileData = {
            name: name,
            startDate: startDate,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem('user_profile', JSON.stringify(profileData));
        alert('✅ Profile saved successfully!');
    } catch (error) {
        console.error('Error saving profile:', error);
        alert('Error saving profile');
    }
}

function resetAllData() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone!')) {
        if (confirm('This will delete all your progress. Are you absolutely sure?')) {
            allUserData = {};
            localStorage.clear();
            updateDashboard();
            clearDayForm();
            alert('All data has been reset.');
        }
    }
}

function clearAllData() {
    resetAllData();
}

// ================================================
// INITIALIZATION
// ================================================

// Load profile on page load
window.addEventListener('load', () => {
    const profile = localStorage.getItem('user_profile');
    if (profile) {
        const data = JSON.parse(profile);
        document.getElementById('profileName').value = data.name;
        document.getElementById('profileStartDate').value = data.startDate;
    }
});
