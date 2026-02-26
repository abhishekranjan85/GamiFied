const API = "http://127.0.0.1:8000";

/* ---------- AUTH CHECK ---------- */
const storedUser = JSON.parse(localStorage.getItem("currentUser"));
if (!storedUser) {
  window.location.href = "index.html";
}

/* ---------- CONSTANTS ---------- */
const MAX_POINTS = 80;

/* ---------- SCROLL FUNCTIONS ---------- */
// Scroll to recent activity section
window.scrollToActivity = function() {
  const activitySection = document.getElementById('recent-activity');
  if (activitySection) {
    activitySection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    
    // Add highlight effect
    activitySection.classList.add('highlight-section');
    setTimeout(() => {
      activitySection.classList.remove('highlight-section');
    }, 2000);
    
    // Show toast notification
    showToast('📋 Viewing your recent activity');
  }
};

// Scroll to coming soon section
window.scrollToFeatures = function() {
  const featuresSection = document.getElementById('coming-soon');
  if (featuresSection) {
    featuresSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    
    // Add highlight effect
    featuresSection.classList.add('highlight-section');
    setTimeout(() => {
      featuresSection.classList.remove('highlight-section');
    }, 2000);
    
    // Show toast notification
    showToast('⚙️ Settings are under development');
  }
};

// View all activity function
window.viewAllActivity = function() {
  showToast('📜 Loading all activities...');
  scrollToActivity();
};

// Toast notification function
function showToast(message) {
  // Remove existing toast if any
  const existingToast = document.querySelector('.custom-toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = message;
  
  // Add toast styles
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(52, 152, 219, 0.95);
    color: white;
    padding: 12px 25px;
    border-radius: 50px;
    font-size: 0.95rem;
    font-weight: 500;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    z-index: 9999;
    backdrop-filter: blur(10px);
    animation: slideUp 0.3s ease-out;
  `;
  
  document.body.appendChild(toast);
  
  // Remove toast after 2 seconds
  setTimeout(() => {
    toast.style.animation = 'slideDown 0.3s ease-out';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2000);
}

// Add animation styles if not present
function addAnimationStyles() {
  if (!document.getElementById('toast-animation-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-animation-styles';
    style.textContent = `
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translate(-50%, 20px);
        }
        to {
          opacity: 1;
          transform: translate(-50%, 0);
        }
      }
      
      @keyframes slideDown {
        from {
          opacity: 1;
          transform: translate(-50%, 0);
        }
        to {
          opacity: 0;
          transform: translate(-50%, 20px);
        }
      }
      
      .highlight-section {
        animation: highlight 2s ease-out;
      }
      
      @keyframes highlight {
        0%, 100% { 
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transform: scale(1);
        }
        50% { 
          box-shadow: 0 0 30px rgba(52, 152, 219, 0.5);
          transform: scale(1.02);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Call this when page loads
addAnimationStyles();

/* ---------- LOAD DASHBOARD ---------- */
async function loadDashboard() {
  try {
    const res = await fetch(`${API}/user/${storedUser.username}`);
    if (!res.ok) throw new Error("Backend not responding");

    const user = await res.json();

    /* ---------- BASIC INFO ---------- */
    document.getElementById("name").innerText = "Welcome " + (user.name || user.username);
    document.getElementById("score").innerText = user.score;
    document.getElementById("level").innerText = user.level;

    /* ---------- BADGES ---------- */
    const badgeBox = document.querySelector(".badges");
    badgeBox.innerHTML = "";

    if (user.badges.length === 0) {
      badgeBox.innerHTML = `<span class="badge">No badges yet</span>`;
    } else {
      user.badges.forEach(b => {
        badgeBox.innerHTML += `<span class="badge"><i class="fas fa-award"></i> ${b}</span>`;
      });
    }

    /* ---------- STATS ---------- */
    // Update notification count
    const notificationCount = user.notifications ?? 0;
    const notificationBadge = document.querySelector(".notification-count");
    if (notificationBadge) {
      notificationBadge.innerText = notificationCount;
      
      // Hide if zero
      if (notificationCount === 0) {
        notificationBadge.style.display = 'none';
      } else {
        notificationBadge.style.display = 'flex';
      }
    }

    // Update streak
    const streakElement = document.querySelectorAll(".stat-card p")[2];
    if (streakElement) {
      streakElement.innerText = (user.streak ?? 0) + " days";
    }

    // Update carbon saved
    const carbonElement = document.querySelectorAll(".stat-card p")[3];
    if (carbonElement) {
      carbonElement.innerText = (user.carbonSaved ?? 0) + " kg";
    }

    /* ---------- PROGRESS (POINT BASED) ---------- */
    const percent = Math.min(
      Math.round((user.score / MAX_POINTS) * 100),
      100
    );

    const progressBar = document.getElementById("progress");
    if (progressBar) {
      progressBar.style.width = percent + "%";
    }

    const progressFirstSpan = document.querySelector(".progress-details span:first-child");
    if (progressFirstSpan) {
      progressFirstSpan.innerText = percent + "% Complete";
    }

    const progressLastSpan = document.querySelector(".progress-details span:last-child");
    if (progressLastSpan) {
      progressLastSpan.innerText = `Total Points: ${user.score} / ${MAX_POINTS}`;
    }

    /* ---------- CERTIFICATES ---------- */
    const certCount =
      (user.subjectCertificates?.length || 0) +
      (user.levelCertificates?.length || 0);

    const certCountElement = document.getElementById("certCount");
    if (certCountElement) {
      certCountElement.innerText = certCount;
    }

    /* ---------- RANK ---------- */
    const rankElement = document.querySelector(".card-stats span");
    if (rankElement) {
      rankElement.innerHTML = `<i class="fas fa-crown"></i> Rank: #${user.rank}`;
    }

    /* ---------- RECENT ACTIVITY ---------- */
    const list = document.querySelector(".activity-list");
    if (list) {
      list.innerHTML = "";

      if (!user.recentActivity || user.recentActivity.length === 0) {
        list.innerHTML = `
          <div class="activity-item">
            <div class="activity-icon info">
              <i class="fas fa-info-circle"></i>
            </div>
            <div class="activity-content">
              <p>No recent activity</p>
              <span class="activity-time">Start a quiz to earn points</span>
            </div>
          </div>`;
      } else {
        user.recentActivity.forEach(a => {
          // Determine icon based on activity text
          let icon = 'fa-check-circle';
          let iconClass = 'success';
          
          if (a.text.toLowerCase().includes('level')) {
            icon = 'fa-arrow-up';
            iconClass = 'info';
          } else if (a.text.toLowerCase().includes('certificate')) {
            icon = 'fa-certificate';
            iconClass = 'warning';
          } else if (a.text.toLowerCase().includes('streak')) {
            icon = 'fa-fire';
            iconClass = 'warning';
          }
          
          list.innerHTML += `
            <div class="activity-item">
              <div class="activity-icon ${iconClass}">
                <i class="fas ${icon}"></i>
              </div>
              <div class="activity-content">
                <p>${a.text}</p>
                <span class="activity-time">${a.points ? '+' + a.points + ' points' : 'New achievement!'}</span>
              </div>
            </div>`;
        });
      }
    }

    /* ---------- UPDATE COMING SOON SECTION ---------- */
    updateComingSoonSection(user);

  } catch (err) {
    console.error(err);
    // Show error message on dashboard instead of alert
    const container = document.querySelector('.stats-container');
    if (container) {
      container.innerHTML = `
        <div class="error-message">
          <i class="fas fa-exclamation-triangle"></i>
          <p>Failed to load dashboard. Please check if backend is running.</p>
          <button onclick="window.location.reload()" class="retry-btn">
            <i class="fas fa-redo"></i> Retry
          </button>
        </div>
      `;
    }
  }
}

/* ---------- UPDATE COMING SOON SECTION ---------- */
function updateComingSoonSection(user) {
  const featuresGrid = document.querySelector('.features-grid');
  if (!featuresGrid) return;
  
  // Check if settings card already exists
  let settingsCard = document.querySelector('.settings-card');
  
  if (!settingsCard) {
    // Add settings card to features grid
    const newCard = document.createElement('div');
    newCard.className = 'feature-card settings-card';
    newCard.innerHTML = `
      <i class="fas fa-cog"></i>
      <h4>Settings & Preferences</h4>
      <p>Customize your learning experience</p>
      <span class="feature-badge settings-badge">Under Development</span>
      <div class="settings-preview">
        <small>• Profile visibility</small>
        <small>• Notification preferences</small>
        <small>• Learning reminders</small>
      </div>
    `;
    featuresGrid.appendChild(newCard);
  }
}

/* ---------- NAV ---------- */
window.go = function(page) {
  window.location.href = page;
};

/* ---------- INITIALIZE ---------- */
// Load dashboard data
loadDashboard();

// Auto-refresh every 30 seconds
setInterval(loadDashboard, 30000);

// Add click handlers for notification and settings buttons
document.addEventListener('DOMContentLoaded', function() {
  // Add click handler for notification button
  const notificationBtn = document.querySelector('.btn-notification');
  if (notificationBtn) {
    notificationBtn.addEventListener('click', scrollToActivity);
  }
  
  // Add click handler for settings button
  const settingsBtn = document.querySelector('.btn-settings');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', scrollToFeatures);
  }
  
  // Add click handler for "View All Activity" button if it exists
  const viewAllBtn = document.querySelector('.view-all-btn');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', viewAllActivity);
  }
});