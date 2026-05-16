// ================================================
// PLACEMENT PREP TRACKER - JAVASCRIPT FUNCTIONALITY
// ================================================

const SCHEDULE = {
    1:["Procedural vs OOP","Classes","Objects","Methods","Attributes"],
    2:["Default constructor","Parameterized constructor","Copy constructor","Destructor"],
    3:["Encapsulation","Abstraction","Inheritance","Polymorphism"],
    4:["Single","Multiple","Multilevel","Hierarchical","Hybrid"],
    5:["Compile-time polymorphism","Runtime polymorphism","Method overloading","Method overriding"],
    6:["Abstract classes","Interfaces","Real-world examples"],
    7:["OOP interview questions","Coding examples","MCQs"],
    8:["Public","Private","Protected"],
    9:["Static methods","Static variables","Static blocks"],
    10:["this & super Keywords"],
    11:["Aggregation","Composition"],
    12:["try/catch","throw/throws","finally"],
    13:["S","O","L","I","D"],
    14:["Revision + Mock Questions"],
    15:["What is DBMS","Advantages","Types of DBMS"],
    16:["Entities","Attributes","Relationships","Cardinality"],
    17:["Keys","Constraints","Schema"],
    18:["SELECT","WHERE","GROUP BY","ORDER BY","HAVING"],
    19:["INNER","LEFT","RIGHT","FULL","SELF JOIN"],
    20:["1NF","2NF","3NF","BCNF"],
    21:["Revision + SQL Practice"],
    22:["ACID properties"],
    23:["Locks","Deadlocks"],
    24:["B+ Trees","Hash Indexing"],
    25:["Query Processing & Optimization"],
    26:["Views & Stored Procedures"],
    27:["MongoDB basics","CAP theorem"],
    28:["DBMS Revision + Interview Questions"],
    29:["Functions of OS","Types of OS"],
    30:["Processes & Threads"],
    31:["FCFS","SJF","RR","Priority"],
    32:["Mutex","Semaphore","Monitors"],
    33:["Conditions","Prevention","Avoidance"],
    34:["Paging","Segmentation","Virtual memory"],
    35:["Revision + OS MCQs"],
    36:["Network types","Topologies"],
    37:["OSI Model"],
    38:["TCP/IP Model"],
    39:["Routers","Switches","Routing protocols"],
    40:["TCP vs UDP"],
    41:["DNS","DHCP"],
    42:["Revision + Interview Questions"],
    43:["Scalability","Availability","Reliability"],
    44:["Types","Reverse proxy"],
    45:["Redis basics","CDN"],
    46:["SQL vs NoSQL","Sharding","Replication"],
    47:["Kafka basics","RabbitMQ basics"],
    48:["REST","GraphQL basics"],
    49:["Revision"],
    50:["Microservices vs Monolith"],
    51:["CAP Theorem"],
    52:["Consistent Hashing"],
    53:["Rate Limiting"],
    54:["JWT","OAuth basics"],
    55:["URL Shortener","Chat App","Instagram Feed"],
    56:["Revision + Mock Questions"],
    57:["OOPs Full Revision"],
    58:["DBMS Full Revision"],
    59:["OS Full Revision"],
    60:["CN Full Revision"],
    61:["System Design Full Revision"],
    62:["HR + Technical Mock"]
};

const SCHEDULE_TITLES = {
    1:"Introduction to OOPs",2:"Constructors",3:"Pillars of OOP",4:"Inheritance",
    5:"Polymorphism",6:"Abstraction",7:"Revision + Practice",8:"Access Modifiers",
    9:"Static Keyword",10:"this & super Keywords",11:"Association Concepts",
    12:"Exception Handling",13:"SOLID Principles",14:"Revision + Mock Questions",
    15:"DBMS Basics",16:"ER Model",17:"Relational Model",18:"SQL Basics",
    19:"SQL Joins",20:"Normalization",21:"Revision + SQL Practice",22:"Transactions",
    23:"Concurrency Control",24:"Indexing",25:"Query Processing & Optimization",
    26:"Views & Stored Procedures",27:"NoSQL Basics",28:"DBMS Revision + Interview Questions",
    29:"OS Basics",30:"Processes & Threads",31:"CPU Scheduling",32:"Synchronization",
    33:"Deadlocks",34:"Memory Management",35:"Revision + OS MCQs",36:"CN Basics",
    37:"OSI Model",38:"TCP/IP Model",39:"Routing & Switching",40:"TCP vs UDP",
    41:"HTTP/HTTPS",42:"Revision + Interview Questions",43:"Introduction to System Design",
    44:"Load Balancers",45:"Caching",46:"Databases in System Design",47:"Message Queues",
    48:"APIs",49:"Revision",50:"Microservices vs Monolith",51:"CAP Theorem",
    52:"Consistent Hashing",53:"Rate Limiting",54:"Authentication",55:"Design Problems",
    56:"Revision + Mock Questions",57:"OOPs Full Revision",58:"DBMS Full Revision",
    59:"OS Full Revision",60:"CN Full Revision",61:"System Design Full Revision",
    62:"HR + Technical Mock"
};

const START_DATE = new Date(2026, 4, 17);
const END_DATE   = new Date(2026, 6, 17);
const TOTAL_DAYS = 62;

function dateToStr(d) {
    return d.getFullYear() + '-' +
        String(d.getMonth()+1).padStart(2,'0') + '-' +
        String(d.getDate()).padStart(2,'0');
}

let allUserData = {};

// ================================================
// AUTH FUNCTIONS
// ================================================

async function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const msgEl = document.getElementById('loginMessage');
    if (!email || !password) { showMessage(msgEl,'Please fill in all fields','error'); return; }
    try {
        await window.firebase.signInWithEmailAndPassword(window.firebase.auth, email, password);
        showMessage(msgEl,'Login successful! Redirecting...','success');
    } catch(e) { showMessage(msgEl,'Error: '+e.message,'error'); }
}

async function signupUser() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirmPassword').value;
    const msgEl = document.getElementById('signupMessage');
    if (!name||!email||!password||!confirm){ showMessage(msgEl,'Please fill in all fields','error'); return; }
    if (password !== confirm){ showMessage(msgEl,'Passwords do not match','error'); return; }
    if (password.length < 6){ showMessage(msgEl,'Password must be at least 6 characters','error'); return; }
    try {
        const cred = await window.firebase.createUserWithEmailAndPassword(window.firebase.auth,email,password);
        await saveUserProfile(cred.user.uid, name, email);
        showMessage(msgEl,'Account created! Login to continue...','success');
        setTimeout(()=>{ switchAuthTab('login'); document.getElementById('loginEmail').value=email; },1000);
    } catch(e) { showMessage(msgEl,'Error: '+e.message,'error'); }
}

async function logoutUser() {
    try { await window.firebase.signOut(window.firebase.auth); } catch(e) { console.error(e); }
}

function showMessage(el, msg, type) { el.textContent=msg; el.className='auth-message '+type; }

function switchAuthTab(tabName) {
    document.querySelectorAll('.auth-form').forEach(f=>f.classList.remove('active'));
    document.querySelectorAll('.auth-tab').forEach(t=>t.classList.remove('active'));
    document.getElementById(tabName+'Form').classList.add('active');
    document.querySelectorAll('.auth-tab').forEach(t=>{
        if((tabName==='login'&&t.textContent.trim()==='Login')||(tabName==='signup'&&t.textContent.trim()==='Sign Up'))
            t.classList.add('active');
    });
}

// ================================================
// USER PROFILE FUNCTIONS
// ================================================

async function saveUserProfile(userId, name, email) {
    try {
        await fetch(`https://tracker-7c169-default-rtdb.firebaseio.com/users/${userId}/profile.json`,{
            method:'PUT', headers:{'Content-Type':'application/json'},
            body: JSON.stringify({name,email,startDate:dateToStr(START_DATE),createdAt:new Date().toISOString()})
        });
    } catch(e) { console.error('Error saving profile:',e); }
}

async function loadUserData() {
    if (!currentUserId) return;
    try {
        document.getElementById('userEmail').textContent = currentUser.email;
        await loadAllProgress();
        updateDashboard();
        loadDayData();
        renderTopicProgressCards();
        generateWeeklySummary();
        generateActivityCalendar();
        loadStatistics();
    } catch(e) { console.error('Error loading user data:',e); }
}

// ================================================
// NAVIGATION & TAB SWITCHING
// ================================================

function switchTab(tabName, clickedBtn) {
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');
    document.getElementById(tabName).classList.add('active');
    if (tabName==='progress'){ renderTopicProgressCards(); generateWeeklySummary(); generateActivityCalendar(); }
    else if (tabName==='stats') loadStatistics();
    else if (tabName==='settings') loadProfileSettings();
    else if (tabName==='syllabus') renderSyllabusTable();
}

// ================================================
// DAILY TRACKER FUNCTIONS
// ================================================

function calculateDayNumber(date) {
    const [y,m,d] = date.split('-').map(Number);
    const selected = new Date(y, m-1, d);
    const start = new Date(2026, 4, 17);
    return Math.round((selected - start) / 86400000) + 1;
}

function loadDayData() {
    const dateInput = document.getElementById('trackerDate');
    const today = dateToStr(new Date());
    if (!dateInput.value) dateInput.value = today;
    const selectedDate = dateInput.value;
    const dayNumber = calculateDayNumber(selectedDate);
    document.getElementById('currentDayLabel').textContent = 'Day '+dayNumber;
    if (!currentUserId) return;
    const dayKey = selectedDate.replace(/-/g,'_');
    const dayData = allUserData[dayKey] || {topics:{},notes:''};
    const todayContainer = document.getElementById('todayTopicsContainer');
    const todayHeader = document.getElementById('todayTopicsHeader');
    const todayTopics = SCHEDULE[dayNumber] || [];
    todayHeader.textContent = SCHEDULE_TITLES[dayNumber] || "Today's Topics";
    if (todayTopics.length === 0) {
        todayContainer.innerHTML = '<p style="color:var(--text-secondary);">No specific topics scheduled for today.</p>';
    } else {
        todayContainer.innerHTML = todayTopics.map(topic => {
            const checked = dayData.topics[topic] ? 'checked' : '';
            return `<label class="checkbox-item"><input type="checkbox" class="topic-checkbox" data-topic="${topic}" ${checked} onchange="updateDayData()"><span class="checkbox-label">${topic}</span></label>`;
        }).join('');
    }
    const pendingContainer = document.getElementById('pendingTopicsContainer');
    const pendingSection = document.getElementById('pendingTopicsSection');
    const pendingTopics = getPendingTopics(dayNumber);
    if (pendingTopics.length > 0) {
        pendingSection.style.display = 'block';
        pendingContainer.innerHTML = pendingTopics.map(item => {
            const checked = dayData.topics[item.topic] ? 'checked' : '';
            return `<label class="checkbox-item"><input type="checkbox" class="topic-checkbox" data-topic="${item.topic}" ${checked} onchange="updateDayData()"><span class="checkbox-label">${item.topic} (Day ${item.day})</span></label>`;
        }).join('');
    } else {
        pendingSection.style.display = 'none';
        pendingContainer.innerHTML = '';
    }
}

function getPendingTopics(currentDay) {
    const pending = [];
    for (let day = 1; day < currentDay; day++) {
        if (!SCHEDULE[day]) continue;
        SCHEDULE[day].forEach(topic => {
            let done = false;
            Object.values(allUserData).forEach(data => { if (data.topics && data.topics[topic]) done = true; });
            if (!done) pending.push({day, topic});
        });
    }
    return pending;
}

function updateDayData() {}

async function saveDayData() {
    if (!currentUserId) { alert('Please login first'); return; }
    const dateInput = document.getElementById('trackerDate').value;
    const dayKey = dateInput.replace(/-/g,'_');
    const checkedTopics = {};
    let anyChecked = false;
    document.querySelectorAll('.topic-checkbox').forEach(cb => {
        if (cb.checked) { checkedTopics[cb.getAttribute('data-topic')] = true; anyChecked = true; }
    });
    if (!anyChecked) {
        if (allUserData[dayKey]) {
            delete allUserData[dayKey];
            localStorage.removeItem('day_'+dayKey);
            alert('Progress cleared!');
            updateDashboard(); loadDayData(); renderTopicProgressCards();
            generateWeeklySummary(); generateActivityCalendar(); loadStatistics();
            if (window.firebase && window.firebase.set)
                window.firebase.set('users/'+currentUserId+'/progress/'+dayKey, null).catch(e=>console.warn(e));
        } else { alert('Please select at least one topic to save.'); }
        return;
    }
    const dayData = {date:dateInput, dayNumber:calculateDayNumber(dateInput), topics:checkedTopics, notes:'', timestamp:Date.now()};
    allUserData[dayKey] = dayData;
    localStorage.setItem('day_'+dayKey, JSON.stringify(dayData));
    alert('Progress saved!');
    updateDashboard(); loadDayData(); renderTopicProgressCards();
    generateWeeklySummary(); generateActivityCalendar(); loadStatistics();
    if (window.firebase && window.firebase.set)
        window.firebase.set('users/'+currentUserId+'/progress/'+dayKey, dayData).catch(e=>console.warn(e));
}

function clearDayForm() {
    document.querySelectorAll('.topic-checkbox').forEach(cb => cb.checked = false);
}

// ================================================
// DASHBOARD FUNCTIONS
// ================================================

function updateDashboard() {
    const daysCompleted = Object.keys(allUserData).length;
    const pct = (daysCompleted / TOTAL_DAYS) * 100;
    document.getElementById('statDaysCompleted').textContent = daysCompleted;
    document.getElementById('statOverallProgress').textContent = Math.round(pct)+'%';
    document.getElementById('overallProgressBar').style.width = pct+'%';
    document.getElementById('progressText').textContent = Math.round(pct)+'%';
    const topicsCovered = new Set();
    Object.values(allUserData).forEach(day => { if (day.topics) Object.keys(day.topics).forEach(t=>topicsCovered.add(t)); });
    document.getElementById('statTopicsCovered').textContent = topicsCovered.size;
    document.getElementById('statStreak').textContent = calculateStudyStreak();
}

function calculateStudyStreak() {
    if (!Object.keys(allUserData).length) return 0;
    const dates = Object.keys(allUserData).map(k=>new Date(k.replace(/_/g,'-'))).sort((a,b)=>b-a);
    let streak = 0;
    let cur = new Date(); cur.setHours(0,0,0,0);
    for (const date of dates) {
        const d = new Date(date); d.setHours(0,0,0,0);
        if (d.getTime()===cur.getTime() || d<cur) { streak++; cur.setDate(cur.getDate()-1); }
        else break;
    }
    return streak;
}

// ================================================
// PROGRESS TRACKING
// ================================================

const MODULES = {
    'OOPs':          {startDay:1,  endDay:14},
    'DBMS':          {startDay:15, endDay:28},
    'OS':            {startDay:29, endDay:35},
    'CN':            {startDay:36, endDay:42},
    'System Design': {startDay:43, endDay:56},
    'Final Revision':{startDay:57, endDay:62}
};

function calculateTopicProgress(moduleName) {
    const {startDay, endDay} = MODULES[moduleName];
    let total=0, done=0;
    for (let d=startDay; d<=endDay; d++) {
        if (!SCHEDULE[d]) continue;
        total += SCHEDULE[d].length;
        SCHEDULE[d].forEach(topic => {
            if (Object.values(allUserData).some(data=>data.topics&&data.topics[topic])) done++;
        });
    }
    return total===0 ? 0 : Math.round((done/total)*100);
}

function renderTopicProgressCards() {
    const grid = document.getElementById('topicProgressGrid');
    grid.innerHTML = Object.keys(MODULES).map(mod => {
        const p = calculateTopicProgress(mod);
        const color = p>=75?'#28a745':p>=50?'#ffc107':p>=25?'#17a2b8':'#ddd';
        return `<div class="topic-progress-card"><h3>${mod}</h3>
            <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${p}%;background-color:${color};">
            <span class="progress-text">${p}%</span></div></div>
            <div class="topic-progress-stats"><span>Progress: ${p}%</span>
            <span>${p===100?'✅ Completed':p>0?'⏳ In Progress':'⏹️ Not Started'}</span></div></div>`;
    }).join('');
}

// ================================================
// WEEKLY SUMMARY
// ================================================

function generateWeeklySummary() {
    const weekCards = document.getElementById('weekCards');
    const weeks = generateWeeks();
    weekCards.innerHTML = weeks.map((week,i) => {
        const total = getDaysInWeek(week.start, week.end);
        const studied = countStudiedDays(week.start, week.end);
        return `<div class="week-card"><h4>Week ${i+1}</h4><p>${studied}/${total}</p><p style="font-size:12px;color:#666;">Days Active</p></div>`;
    }).join('');
}

function generateWeeks() {
    const weeks = [];
    let cur = new Date(START_DATE);
    while (cur < END_DATE) {
        const ws = new Date(cur), we = new Date(cur);
        we.setDate(we.getDate()+6);
        weeks.push({start:dateToStr(ws), end:we>END_DATE?dateToStr(END_DATE):dateToStr(we)});
        cur.setDate(cur.getDate()+7);
    }
    return weeks;
}

function getDaysInWeek(start, end) {
    return Math.ceil((new Date(end)-new Date(start))/86400000)+1;
}

function countStudiedDays(start, end) {
    let count=0, cur=new Date(start);
    const endDate = new Date(end);
    while (cur<=endDate) {
        if (allUserData[dateToStr(cur).replace(/-/g,'_')]) count++;
        cur.setDate(cur.getDate()+1);
    }
    return count;
}

// ================================================
// CALENDAR
// ================================================

function generateActivityCalendar() {
    const cal = document.getElementById('activityCalendar');
    const months = ['May','June','July'];
    let cur = new Date(START_DATE);
    let html = '';
    for (let mi=0; mi<3; mi++) {
        const year=cur.getFullYear(), month=cur.getMonth();
        const first = new Date(year,month,1), last = new Date(year,month+1,0);
        let mHtml = `<div class="calendar-month"><h4>${months[mi]} ${year}</h4><div class="calendar-grid">`;
        ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d=>{ mHtml+=`<div class="calendar-day-name" style="text-align:center;font-weight:bold;padding:8px;">${d}</div>`; });
        for (let i=0;i<first.getDay();i++) mHtml+='<div class="calendar-day empty"></div>';
        for (let day=1;day<=last.getDate();day++) {
            const ds = year+'-'+String(month+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');
            const active = allUserData[ds.replace(/-/g,'_')] ? 'active' : '';
            const today = ds===dateToStr(new Date()) ? 'today' : '';
            mHtml+=`<div class="calendar-day ${active} ${today}" title="${ds}">${day}</div>`;
        }
        mHtml+='</div></div>';
        html+=mHtml;
        cur.setMonth(cur.getMonth()+1);
    }
    cal.innerHTML = html;
}

// ================================================
// STATISTICS
// ================================================

function loadStatistics() {
    const days = Object.keys(allUserData).length;
    document.getElementById('dayStudied').textContent = days;
    document.getElementById('consistency').textContent = Math.round((days/TOTAL_DAYS)*100)+'%';
    renderTopicStatistics();
    renderRecentEntries();
}

function renderTopicStatistics() {
    const container = document.getElementById('topicStatsContainer');
    const stats = Object.keys(MODULES).map(mod=>({topic:mod,progress:calculateTopicProgress(mod)})).sort((a,b)=>b.progress-a.progress);
    container.innerHTML = stats.map(s=>`<div class="topic-stat-item"><h4>${s.topic}</h4>
        <div class="topic-stat-bar"><div class="topic-stat-fill" style="width:${s.progress}%;">${s.progress}%</div></div></div>`).join('');
}

function renderRecentEntries() {
    const container = document.getElementById('recentEntriesList');
    const sorted = Object.entries(allUserData).sort((a,b)=>b[1].timestamp-a[1].timestamp).slice(0,10);
    if (!sorted.length) { container.innerHTML='<p style="color:#999;">No entries yet. Start logging your progress!</p>'; return; }
    container.innerHTML = sorted.map(([,data])=>`<div class="entry-item">
        <div class="entry-date">📅 ${data.date} (Day ${data.dayNumber})</div>
        <div class="entry-topics">Topics: ${Object.keys(data.topics).join(', ')}</div></div>`).join('');
}

// ================================================
// SYLLABUS TABLE
// ================================================

function getDayModule(dayNum) {
    for (const [mod,range] of Object.entries(MODULES))
        if (dayNum>=range.startDay && dayNum<=range.endDay) return mod;
    return '';
}

function renderSyllabusTable() {
    const tbody = document.getElementById('syllabusTableBody');
    const summaryEl = document.getElementById('syllabusSummary');
    if (!tbody) return;
    const filter = document.getElementById('syllabusFilter')?.value || 'all';
    let totalTopics=0, doneTopics=0, rows='';
    for (let day=1; day<=62; day++) {
        const mod = getDayModule(day);
        if (filter!=='all' && mod!==filter) continue;
        const d = new Date(START_DATE); d.setDate(d.getDate()+day-1);
        const dateStr = dateToStr(d);
        const dayKey = dateStr.replace(/-/g,'_');
        const title = SCHEDULE_TITLES[day]||'';
        const subtopics = SCHEDULE[day]||[];
        let dayDone=0;
        const subHTML = subtopics.map(topic=>{
            let done = Object.values(allUserData).some(data=>data.topics&&data.topics[topic]);
            if (done) dayDone++;
            return `<span class="subtopic-tag ${done?'done':''}">${done?'✅':'⬜'} ${topic}</span>`;
        }).join('');
        totalTopics+=subtopics.length; doneTopics+=dayDone;
        const pct = subtopics.length===0?0:Math.round((dayDone/subtopics.length)*100);
        const badge = pct===100?'<span class="syl-badge syl-done">✅ Complete</span>':
                      pct>0?`<span class="syl-badge syl-partial">⏳ ${pct}%</span>`:
                      '<span class="syl-badge syl-pending">⏹️ Pending</span>';
        const mc = 'mod-'+mod.replace(/\s+/g,'-').toLowerCase();
        rows+=`<tr class="syllabus-row ${pct===100?'row-complete':pct>0?'row-partial':''}">
            <td class="syl-day-cell"><span class="day-num-badge">${day}</span></td>
            <td class="syl-date-cell">${dateStr}</td>
            <td><span class="module-badge ${mc}">${mod}</span></td>
            <td class="syl-title-cell">${title}</td>
            <td class="syl-subtopics-cell">${subHTML||'<em style="color:#666">—</em>'}</td>
            <td class="syl-status-cell">${badge}<div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div></td>
        </tr>`;
    }
    tbody.innerHTML = rows;
    if (summaryEl) {
        const op = totalTopics===0?0:Math.round((doneTopics/totalTopics)*100);
        summaryEl.innerHTML=`<span class="syl-sum-item">📖 <strong>${totalTopics}</strong> subtopics</span>
            <span class="syl-sum-item">✅ <strong>${doneTopics}</strong> done</span>
            <span class="syl-sum-item">📊 <strong>${op}%</strong> complete</span>`;
    }
}

// ================================================
// RESET MODULE DATA (async - awaits Firebase deletion)
// ================================================

async function resetModuleData(moduleName) {
    const {startDay, endDay} = MODULES[moduleName];
    if (!confirm('Reset ALL progress for "'+moduleName+'"?\nThis permanently deletes Days '+startDay+'-'+endDay+' data from device AND cloud.')) return;

    const keysToDelete = [];
    for (let day=startDay; day<=endDay; day++) {
        const d = new Date(START_DATE);
        d.setDate(d.getDate()+day-1);
        keysToDelete.push(dateToStr(d).replace(/-/g,'_'));
    }

    // Step 1: clear memory + localStorage
    keysToDelete.forEach(key => { delete allUserData[key]; localStorage.removeItem('day_'+key); });

    // Step 2: await Firebase deletion (SDK remove + REST DELETE)
    if (currentUserId && window.firebase) {
        const ops = keysToDelete.map(key => {
            const path = 'users/'+currentUserId+'/progress/'+key;
            const sdk = (window.firebase.remove
                ? window.firebase.remove(path)
                : window.firebase.set(path, null)
            ).catch(e=>console.warn('SDK failed:',key,e));
            const rest = fetch(
                'https://tracker-7c169-default-rtdb.firebaseio.com/users/'+currentUserId+'/progress/'+key+'.json',
                {method:'DELETE'}
            ).catch(e=>console.warn('REST failed:',key,e));
            return Promise.all([sdk,rest]);
        });
        try { await Promise.all(ops); } catch(e) { console.warn('Deletion errors:',e); }
    }

    // Step 3: reload fresh snapshot from Firebase to confirm gone
    await loadAllProgress();

    // Step 4: refresh all UI
    updateDashboard(); renderTopicProgressCards(); generateWeeklySummary();
    generateActivityCalendar(); loadStatistics(); renderSyllabusTable();
    alert('✅ "'+moduleName+'" progress has been reset to 0%!');
}

// ================================================
// DATA MANAGEMENT
// ================================================

async function loadAllProgress() {
    if (!currentUserId) return;
    const saved = {};
    for (let i=0; i<localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('day_')) {
            try { saved[key.replace('day_','')] = JSON.parse(localStorage.getItem(key)); } catch(e) {}
        }
    }
    try {
        if (window.firebase && window.firebase.get) {
            const snap = await window.firebase.get('users/'+currentUserId+'/progress');
            if (snap && snap.exists && snap.exists()) {
                const fb = snap.val();
                if (fb) {
                    Object.assign(saved, fb);
                    Object.entries(fb).forEach(([k,v])=>localStorage.setItem('day_'+k, JSON.stringify(v)));
                }
            }
        }
    } catch(e) { console.warn('Firebase load failed, using localStorage:',e); }
    allUserData = saved;
}

function exportData() {
    const blob = new Blob([JSON.stringify(allUserData,null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href=url; a.download='placement-tracker-'+dateToStr(new Date())+'.json'; a.click();
    URL.revokeObjectURL(url);
}

function downloadCSV() {
    let csv = 'Date,Day,Topics,Notes\n';
    Object.values(allUserData).sort((a,b)=>new Date(a.date)-new Date(b.date)).forEach(day=>{
        const topics = Object.keys(day.topics).join(';');
        const notes = (day.notes||'').replace(/"/g,'""').replace(/\n/g,' ');
        csv+=`${day.date},${day.dayNumber},"${topics}","${notes}"\n`;
    });
    const blob = new Blob([csv],{type:'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href=url; a.download='placement-tracker-'+dateToStr(new Date())+'.csv'; a.click();
    URL.revokeObjectURL(url);
}

function saveProfile() {
    if (!currentUserId) return;
    const name = document.getElementById('profileName').value;
    if (!name) { alert('Please enter your name'); return; }
    const startDate = document.getElementById('profileStartDate').value;
    localStorage.setItem('user_profile', JSON.stringify({name,startDate,updatedAt:new Date().toISOString()}));
    alert('✅ Profile saved!');
}

function loadProfileSettings() {
    const nameEl = document.getElementById('profileName');
    const dateEl = document.getElementById('profileStartDate');
    if (!nameEl||!dateEl) return;
    try {
        const p = JSON.parse(localStorage.getItem('user_profile')||'{}');
        if (p.name) nameEl.value = p.name;
        if (p.startDate) dateEl.value = p.startDate;
    } catch(e) {}
}

function resetAllData() {
    if (confirm('Reset ALL data? This cannot be undone!') && confirm('Are you absolutely sure?')) {
        allUserData = {};
        localStorage.clear();
        updateDashboard(); clearDayForm();
        alert('All data has been reset.');
    }
}

function clearAllData() { resetAllData(); }
