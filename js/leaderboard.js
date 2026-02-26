const API = "http://127.0.0.1:8000";

/* ---------- AUTH ---------- */
const storedUser = JSON.parse(localStorage.getItem("currentUser"));
if (!storedUser) {
  window.location.href = "index.html";
}
const currentUsername = storedUser.username;

/* ---------- DOM ---------- */
const individualListEl = document.getElementById("individualList");
const collegeListEl = document.getElementById("collegeList");
const statsSummaryEl = document.getElementById("statsSummary");
const medalPodiumEl = document.getElementById("medalPodium");
const collegeStatsEl = document.getElementById("collegeStats");
const loadingEl = document.getElementById("loading");

/* ---------- UTILS ---------- */
function getUserInitials(username) {
  return username.charAt(0).toUpperCase();
}

function getUserColor(username) {
  const colors = [
    "#667eea", "#764ba2", "#f093fb", "#f5576c",
    "#4facfe", "#00f2fe", "#43e97b", "#38f9d7",
    "#fa709a", "#fee140"
  ];
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function getLevelTitle(level) {
  return ["Beginner", "Intermediate", "Advanced", "Master"][level - 1] || `Level ${level}`;
}

function getBadgesHTML(user) {
  const badges = user.subjectCertificates || [];
  let html = "";

  badges.slice(0, 3).forEach(badge => {
    let icon = "fa-certificate";
    let color = "#ffd700";
    
    if (badge === "climate") icon = "fa-leaf";
    else if (badge === "pollution") icon = "fa-industry";
    else if (badge === "recycling") icon = "fa-recycle";
    else if (badge === "biodiversity") icon = "fa-tree";
    
    html += `<div class="badge-icon" style="color: ${color}"><i class="fas ${icon}"></i></div>`;
  });

  if (badges.length > 3) {
    html += `<div class="badge-icon"><span>+${badges.length - 3}</span></div>`;
  }

  return html;
}

/* ---------- TAB SWITCHING ---------- */
window.switchTab = function(tab) {
  const individualTab = document.getElementById("individualTab");
  const collegeTab = document.getElementById("collegeTab");
  const individualSection = document.getElementById("individualSection");
  const collegeSection = document.getElementById("collegeSection");
  
  if (tab === 'individual') {
    individualTab.classList.add("active");
    collegeTab.classList.remove("active");
    individualSection.classList.add("active");
    collegeSection.classList.remove("active");
    loadIndividualLeaderboard();
  } else {
    collegeTab.classList.add("active");
    individualTab.classList.remove("active");
    collegeSection.classList.add("active");
    individualSection.classList.remove("active");
    loadCollegeLeaderboard();
  }
};

/* ---------- INDIVIDUAL STATS ---------- */
function renderStats(users) {
  const totalUsers = users.length;
  const totalScore = users.reduce((a, b) => a + b.score, 0);
  const highestScore = users.length ? Math.max(...users.map(u => u.score)) : 0;
  const averageScore = totalUsers ? Math.round(totalScore / totalUsers) : 0;

  statsSummaryEl.innerHTML = `
    <div class="stat-card"><i class="fas fa-users"></i><div class="stat-value">${totalUsers}</div><div class="stat-label">Players</div></div>
    <div class="stat-card"><i class="fas fa-trophy"></i><div class="stat-value">${highestScore}</div><div class="stat-label">Top Score</div></div>
    <div class="stat-card"><i class="fas fa-chart-line"></i><div class="stat-value">${averageScore}</div><div class="stat-label">Avg Score</div></div>
  `;
}

/* ---------- COLLEGE STATS ---------- */
function renderCollegeStats(colleges) {
  const totalColleges = colleges.length;
  const totalStudents = colleges.reduce((a, b) => a + b.total_students, 0);
  const highestScore = colleges.length ? Math.max(...colleges.map(c => c.total_score)) : 0;
  
  collegeStatsEl.innerHTML = `
    <div class="stat-card"><i class="fas fa-university"></i><div class="stat-value">${totalColleges}</div><div class="stat-label">Colleges</div></div>
    <div class="stat-card"><i class="fas fa-user-graduate"></i><div class="stat-value">${totalStudents}</div><div class="stat-label">Students</div></div>
    <div class="stat-card"><i class="fas fa-trophy"></i><div class="stat-value">${highestScore}</div><div class="stat-label">Top College Score</div></div>
  `;
}

/* ---------- MEDAL PODIUM ---------- */
function renderMedalPodium(colleges) {
  if (colleges.length < 3) return;
  
  const gold = colleges[0];
  const silver = colleges[1];
  const bronze = colleges[2];
  
  medalPodiumEl.innerHTML = `
    <div class="podium">
      <div class="podium-item silver">
        <div class="podium-avatar">
          <i class="fas fa-university"></i>
        </div>
        <div class="podium-rank">🥈</div>
        <div class="podium-name">${silver.college}</div>
        <div class="podium-score">${silver.total_score}</div>
        <div class="podium-label">2nd</div>
      </div>
      
      <div class="podium-item gold">
        <div class="podium-avatar">
          <i class="fas fa-crown"></i>
        </div>
        <div class="podium-rank">🥇</div>
        <div class="podium-name">${gold.college}</div>
        <div class="podium-score">${gold.total_score}</div>
        <div class="podium-label">1st</div>
      </div>
      
      <div class="podium-item bronze">
        <div class="podium-avatar">
          <i class="fas fa-university"></i>
        </div>
        <div class="podium-rank">🥉</div>
        <div class="podium-name">${bronze.college}</div>
        <div class="podium-score">${bronze.total_score}</div>
        <div class="podium-label">3rd</div>
      </div>
    </div>
  `;
}

/* ---------- LOAD INDIVIDUAL LEADERBOARD ---------- */
async function loadIndividualLeaderboard() {
  try {
    loadingEl.style.display = "block";

    const res = await fetch(`${API}/leaderboard`);
    const users = await res.json();

    individualListEl.innerHTML = "";
    renderStats(users);

    if (!users.length) {
      individualListEl.innerHTML = `<div class="empty-state">No players yet</div>`;
      loadingEl.style.display = "none";
      return;
    }

    users.sort((a, b) => b.score - a.score);

    users.slice(0, 20).forEach((user, index) => {
      const rank = index + 1;
      const isYou = user.username === currentUsername;

      const li = document.createElement("li");
      li.className = `leaderboard-item ${isYou ? "current-user" : ""}`;
      
      let rankClass = "";
      if (rank === 1) rankClass = "rank-1";
      else if (rank === 2) rankClass = "rank-2";
      else if (rank === 3) rankClass = "rank-3";
      
      li.innerHTML = `
        <div class="rank ${rankClass}">${rank}</div>
        <div class="user-info">
          <div class="user-avatar" style="background:${getUserColor(user.username)}">
            ${getUserInitials(user.username)}
          </div>
          <div>
            <h3>${user.username} ${isYou ? "(You)" : ""}</h3>
            <small>${getLevelTitle(user.level)}</small>
          </div>
        </div>
        <div class="score">${user.score}</div>
        <div class="level-badge">Level ${user.level}</div>
        <div class="badges">${getBadgesHTML(user)}</div>
      `;
      individualListEl.appendChild(li);
    });

    loadingEl.style.display = "none";

  } catch (err) {
    console.error(err);
    loadingEl.style.display = "none";
    individualListEl.innerHTML = `<div class="empty-state">Failed to load leaderboard</div>`;
  }
}

/* ---------- LOAD COLLEGE LEADERBOARD ---------- */
async function loadCollegeLeaderboard() {
  try {
    loadingEl.style.display = "block";

    const res = await fetch(`${API}/college-leaderboard`);
    const colleges = await res.json();

    collegeListEl.innerHTML = "";
    renderCollegeStats(colleges);
    renderMedalPodium(colleges);

    if (!colleges.length) {
      collegeListEl.innerHTML = `<div class="empty-state">No colleges yet</div>`;
      loadingEl.style.display = "none";
      return;
    }

    colleges.forEach((college, index) => {
      const rank = index + 1;
      const li = document.createElement("li");
      li.className = `college-item ${college.medal || ''}`;
      
      let medalEmoji = "";
      let medalClass = "";
      if (college.medal === 'gold') {
        medalEmoji = "🥇";
        medalClass = "gold-medal";
      } else if (college.medal === 'silver') {
        medalEmoji = "🥈";
        medalClass = "silver-medal";
      } else if (college.medal === 'bronze') {
        medalEmoji = "🥉";
        medalClass = "bronze-medal";
      }
      
      // Get top students
      const topStudents = college.top_students || [];
      const studentsHtml = topStudents.slice(0, 3).map(s => 
        `<span class="top-student">${s}</span>`
      ).join('');
      
      li.innerHTML = `
        <div class="college-rank ${medalClass}">
          ${rank} ${medalEmoji}
        </div>
        <div class="college-name">
          <i class="fas fa-university"></i>
          ${college.college}
        </div>
        <div class="college-students">${college.total_students}</div>
        <div class="college-total-score">${college.total_score}</div>
        <div class="college-avg-score">${college.average_score}</div>
        <div class="college-top-students">
          ${studentsHtml}
          ${topStudents.length > 3 ? `<span class="top-student">+${topStudents.length - 3}</span>` : ''}
        </div>
      `;
      collegeListEl.appendChild(li);
    });

    loadingEl.style.display = "none";

  } catch (err) {
    console.error(err);
    loadingEl.style.display = "none";
    collegeListEl.innerHTML = `<div class="empty-state">Failed to load college rankings</div>`;
  }
}

/* ---------- INIT ---------- */
// Load individual leaderboard by default
loadIndividualLeaderboard();
setInterval(loadIndividualLeaderboard, 15000); // real-time refresh
setInterval(loadCollegeLeaderboard, 30000); // refresh college rankings every 30 seconds