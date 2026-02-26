const API = "http://127.0.0.1:8000";
const storedUser = JSON.parse(localStorage.getItem("currentUser"));

if (!storedUser) {
    location.href = "index.html";
}

// Add particle effect
function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.animation = `float ${Math.random() * 8 + 4}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.background = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, 255, ${Math.random() * 0.3 + 0.1})`;
        document.body.appendChild(particle);
    }
}

async function loadProfile() {
    // Show loading
    document.getElementById('loading').classList.add('active');
    
    try {
        const res = await fetch(`${API}/profile/${storedUser.username}`);
        if (!res.ok) throw new Error('Failed to load profile');
        
        const user = await res.json();

        // Set user data
        document.getElementById("username").textContent = user.username || storedUser.username;
        document.getElementById("collegeName").textContent = user.college || "Not Specified";
        
        // Update rank and level
        document.getElementById("rank").innerHTML = `
            <i class="fas fa-crown" style="color: #ffd700;"></i> Rank #${user.rank || 100} • 
            <i class="fas fa-level-up-alt" style="color: #4dffea;"></i> Level ${user.level || 1}
        `;
        
        // Update stats
        document.getElementById("score").textContent = (user.score || 0).toLocaleString();
        document.getElementById("streak").textContent = user.streak || 0;
        document.getElementById("carbon").textContent = (user.carbonSaved || 0).toLocaleString();

        // Calculate total certificates
        const totalCerts = 
            (user.subjectCertificates?.length || 0) + 
            (user.levelCertificates?.length || 0);
        
        document.getElementById("certs").textContent = totalCerts;

        // Update progress ring
        updateProgressRing(user.score || 0, user.level || 1);
        
        // Load badges
        loadBadges(user.badges || []);
        document.getElementById("badgeCount").textContent = (user.badges || []).length;
        
        // Load certificates
        loadCertificates(user.levelCertificates || [], user.subjectCertificates || []);
        document.getElementById("certCount").textContent = totalCerts;
        
        // Check for achievements
        checkAchievements(user);
        
        // Add floating animation
        document.querySelector('.avatar-wrapper').classList.add('floating');

    } catch (error) {
        console.error('Error loading profile:', error);
        showNotification('Failed to load profile data', 'error');
    } finally {
        setTimeout(() => {
            document.getElementById('loading').classList.remove('active');
        }, 500);
    }
}

function updateProgressRing(score, level) {
    const maxScore = level * 1000; // Assuming 1000 points per level
    const percent = Math.min(Math.round((score / maxScore) * 100), 100);
    
    const circle = document.getElementById('progressRing');
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
    
    document.getElementById('progressPercent').textContent = percent + '%';
}

function loadBadges(badges) {
    const badgeGrid = document.getElementById("badges");
    
    if (!badges || badges.length === 0) {
        badgeGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-medal"></i>
                <p>No badges yet. Complete challenges to earn them!</p>
            </div>
        `;
        return;
    }

    badgeGrid.innerHTML = '';
    
    badges.forEach((badge, index) => {
        const badgeCard = document.createElement('div');
        badgeCard.className = 'badge-card';
        badgeCard.style.animationDelay = `${index * 0.1}s`;
        
        // Determine badge icon and color
        let icon = 'fa-medal';
        let color = '#667eea';
        
        if (badge.includes('Beginner')) {
            icon = 'fa-seedling';
            color = '#10b981';
        } else if (badge.includes('Master')) {
            icon = 'fa-crown';
            color = '#f59e0b';
        } else if (badge.includes('Warrior')) {
            icon = 'fa-shield-alt';
            color = '#ef4444';
        } else if (badge.includes('Guardian')) {
            icon = 'fa-tree';
            color = '#2ecc71';
        } else if (badge.includes('Scholar')) {
            icon = 'fa-graduation-cap';
            color = '#9b59b6';
        }
        
        badgeCard.innerHTML = `
            <div class="badge-icon" style="background: linear-gradient(135deg, ${color}, ${adjustColor(color, 20)})">
                <i class="fas ${icon}"></i>
            </div>
            <div class="badge-info">
                <h4>${badge}</h4>
                <p>${getBadgeDescription(badge)}</p>
            </div>
        `;
        
        badgeCard.onclick = () => showBadgeDetails(badge);
        badgeGrid.appendChild(badgeCard);
    });
}

function adjustColor(color, percent) {
    // Simple color adjustment for gradient
    if (color.startsWith('#')) {
        // For hex colors, return a slightly different shade
        return color;
    }
    return color;
}

function getBadgeDescription(badgeName) {
    const descriptions = {
        'Beginner': 'Started your learning journey',
        'Explorer': 'Explored 10 different topics',
        'Hero': 'Saved 100kg of carbon',
        'Master': 'Reached the highest level',
        'Eco-Warrior': 'Completed all environmental courses',
        'Scholar': 'Earned 5 certificates',
        'Streak Master': '30-day learning streak',
        'Quick Learner': 'Completed 50 lessons in a week',
        'Quiz Champion': 'Perfect scores on 10 quizzes',
        'Carbon Savior': 'Saved 1000kg of carbon'
    };
    
    return descriptions[badgeName] || 'Special achievement earned';
}

function loadCertificates(levelCerts, subjectCerts) {
    const timeline = document.getElementById("certList");
    timeline.innerHTML = '';

    const allCerts = [];

    // Add level certificates
    if (levelCerts && levelCerts.length > 0) {
        levelCerts.forEach(level => {
            allCerts.push({
                type: 'level',
                title: `Level ${level} Achievement`,
                icon: 'fa-crown',
                color: '#f59e0b',
                date: new Date().toLocaleDateString() // You might want to store actual dates
            });
        });
    }

    // Add subject certificates
    if (subjectCerts && subjectCerts.length > 0) {
        subjectCerts.forEach(subject => {
            allCerts.push({
                type: 'subject',
                title: `${subject.charAt(0).toUpperCase() + subject.slice(1)} Expert`,
                icon: 'fa-certificate',
                color: '#667eea',
                date: new Date().toLocaleDateString()
            });
        });
    }

    // Sort by date (if you have dates)
    // allCerts.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (allCerts.length === 0) {
        timeline.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-certificate"></i>
                <p>Complete courses to earn certificates!</p>
            </div>
        `;
        return;
    }

    allCerts.forEach((cert, index) => {
        const certItem = document.createElement('div');
        certItem.className = 'timeline-item';
        certItem.style.animationDelay = `${index * 0.1}s`;
        
        certItem.innerHTML = `
            <div class="timeline-icon" style="background: linear-gradient(135deg, ${cert.color}, ${cert.color})">
                <i class="fas ${cert.icon}"></i>
            </div>
            <div class="timeline-content">
                <h4>${cert.title}</h4>
                <p><i class="fas fa-calendar-alt"></i> ${cert.date}</p>
            </div>
        `;
        
        timeline.appendChild(certItem);
    });
}

function showBadgeDetails(badgeName) {
    const description = getBadgeDescription(badgeName);
    showNotification(`${badgeName}: ${description}`, 'success');
}

function checkAchievements(user) {
    // Check for new level
    const lastLevel = localStorage.getItem('lastLevel') || 1;
    if (user.level > lastLevel) {
        showAchievementPopup(`🎉 Level Up! You've reached level ${user.level}!`);
        localStorage.setItem('lastLevel', user.level);
    }
    
    // Check for new badge
    const lastBadges = JSON.parse(localStorage.getItem('lastBadges')) || [];
    const newBadges = (user.badges || []).filter(badge => !lastBadges.includes(badge));
    if (newBadges.length > 0) {
        newBadges.forEach(badge => {
            showAchievementPopup(`🏆 New Badge: ${badge}`);
        });
        localStorage.setItem('lastBadges', JSON.stringify(user.badges || []));
    }
}

function showAchievementPopup(message) {
    const popup = document.createElement('div');
    popup.className = 'achievement-popup show';
    popup.innerHTML = `
        <div class="achievement-content">
            <div class="achievement-icon">🎉</div>
            <div class="achievement-text">
                <strong>New Achievement!</strong>
                <p>${message}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    setTimeout(() => popup.classList.add('show'), 100);
    
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => popup.remove(), 500);
    }, 4000);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Edit Profile Functions
function editProfile() {
    document.getElementById('editModal').classList.add('show');
    
    // Pre-fill with current data
    document.getElementById('editName').value = storedUser.name || '';
    document.getElementById('editCollege').value = storedUser.college || '';
    document.getElementById('editEmail').value = storedUser.email || '';
}

function closeModal() {
    document.getElementById('editModal').classList.remove('show');
}

async function saveProfile() {
    const name = document.getElementById('editName').value.trim();
    const college = document.getElementById('editCollege').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    
    // Here you would typically make an API call to update the profile
    showNotification('Profile updated successfully!', 'success');
    closeModal();
    
    // Reload profile to show updated info
    loadProfile();
}

/* ========== LOGOUT FUNCTION ========== */
function logout() {
    // Show confirmation dialog
    if (confirm('Are you sure you want to logout?')) {
        showNotification('Logging out...', 'info');
        
        // Add logout animation
        document.body.style.opacity = '0';
        document.body.style.transform = 'scale(0.95)';
        document.body.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            // Clear all localStorage data
            localStorage.removeItem("currentUser");
            localStorage.removeItem('lastLevel');
            localStorage.removeItem('lastBadges');
            
            // Redirect to login page
            location.href = "index.html";
        }, 500);
    }
}

// Alternative: Simple logout without confirmation
function quickLogout() {
    showNotification('Logging out...', 'info');
    
    setTimeout(() => {
        localStorage.clear(); // Clear all localStorage
        location.href = "index.html";
    }, 1000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    loadProfile();
    
    // Add hover effects
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Add keyboard shortcut for logout (Ctrl+Shift+L)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'L') {
            e.preventDefault();
            quickLogout();
        }
    });
});