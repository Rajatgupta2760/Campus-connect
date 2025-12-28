// Main JavaScript for Campus Connect Prototype
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu toggle
    initMobileMenu();
    
    // Initialize event filtering
    initEventFiltering();
    
    // Load events from mock API
    loadEvents();
    
    // Initialize charts
    initCharts();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize form handling
    initForms();
    
    // Initialize mock authentication
    initAuth();
    
    // Initialize notifications
    initNotifications();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                navLinks.style.gap = '15px';
            }
        });
        
        // Adjust on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navLinks.style.display = '';
            }
        });
    }
}

// Event Filtering
function initEventFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter events
            const filter = this.getAttribute('data-filter');
            filterEvents(filter);
        });
    });
}

// Load Events from API
async function loadEvents() {
    try {
        // Try to fetch from mock API
        const response = await fetch('/api/events');
        const events = await response.json();
        displayEvents(events);
    } catch (error) {
        // Fallback to local mock data
        console.log('Using local mock data');
        const mockEvents = getMockEvents();
        displayEvents(mockEvents);
    }
}

// Get Mock Events (Fallback)
function getMockEvents() {
    return [
        {
            id: 1,
            title: "Google Hackathon 2025",
            category: "hackathon",
            date: "2025-10-25",
            time: "10:00 AM",
            location: "CS Building, Room 101",
            description: "24-hour hackathon with Google technologies. Win amazing prizes!",
            organizer: "Google Developer Group",
            attendees: 124,
            capacity: 150,
            tags: ["coding", "google", "competition"]
        },
        {
            id: 2,
            title: "Data Science Workshop",
            category: "workshop",
            date: "2025-10-20",
            time: "2:00 PM",
            location: "Online - Zoom",
            description: "Learn data analysis with Python and machine learning basics.",
            organizer: "Data Science Club",
            attendees: 87,
            capacity: 100,
            tags: ["data", "python", "machine-learning"]
        },
        {
            id: 3,
            title: "Career Fair 2025",
            category: "career",
            date: "2025-10-28",
            time: "9:00 AM - 4:00 PM",
            location: "Main Hall",
            description: "Connect with top tech companies and find internship opportunities.",
            organizer: "Career Services",
            attendees: 342,
            capacity: 500,
            tags: ["career", "networking", "jobs"]
        },
        {
            id: 4,
            title: "Web Dev Bootcamp",
            category: "workshop",
            date: "2025-10-22",
            time: "3:00 PM",
            location: "Library Tech Lab",
            description: "Build a full-stack web application in 3 days.",
            organizer: "Web Development Club",
            attendees: 56,
            capacity: 60,
            tags: ["web", "javascript", "react"]
        },
        {
            id: 5,
            title: "AI Innovation Challenge",
            category: "hackathon",
            date: "2025-11-05",
            time: "9:00 AM",
            location: "Innovation Center",
            description: "Build AI solutions for social good challenges.",
            organizer: "AI Society",
            attendees: 89,
            capacity: 120,
            tags: ["ai", "innovation", "social-good"]
        },
        {
            id: 6,
            title: "Startup Pitch Night",
            category: "club",
            date: "2025-10-30",
            time: "6:00 PM",
            location: "Business School Auditorium",
            description: "Watch student startups pitch to real investors.",
            organizer: "Entrepreneurship Club",
            attendees: 203,
            capacity: 250,
            tags: ["startup", "pitch", "business"]
        }
    ];
}

// Display Events
function displayEvents(events) {
    const container = document.getElementById('events-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    events.forEach(event => {
        const eventCard = createEventCard(event);
        container.appendChild(eventCard);
    });
    
    // Add event listeners to RSVP buttons
    document.querySelectorAll('.rsvp-btn').forEach(button => {
        button.addEventListener('click', function() {
            const eventId = this.getAttribute('data-event-id');
            rsvpToEvent(eventId);
        });
    });
}

// Create Event Card HTML
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.setAttribute('data-category', event.category);
    
    // Format date
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });
    
    // Get category icon
    const categoryIcons = {
        hackathon: 'fas fa-code',
        workshop: 'fas fa-chalkboard-teacher',
        career: 'fas fa-briefcase',
        club: 'fas fa-users'
    };
    
    // Calculate attendance percentage
    const attendancePercent = Math.round((event.attendees / event.capacity) * 100);
    
    card.innerHTML = `
        <div class="event-header">
            <h3>${event.title}</h3>
            <div class="event-date">
                <i class="fas fa-calendar-alt"></i>
                <span>${formattedDate} • ${event.time}</span>
            </div>
        </div>
        <div class="event-body">
            <span class="event-category">${event.category.toUpperCase()}</span>
            <p>${event.description}</p>
            <div class="event-details">
                <div class="event-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${event.location}</span>
                </div>
                <div class="event-detail">
                    <i class="fas fa-user"></i>
                    <span>Organized by ${event.organizer}</span>
                </div>
                <div class="event-detail">
                    <i class="fas fa-users"></i>
                    <span>${event.attendees}/${event.capacity} registered</span>
                </div>
            </div>
            <div class="progress-bar">
                <div class="progress" style="width: ${attendancePercent}%"></div>
                <span>${attendancePercent}% filled</span>
            </div>
            <div class="event-tags">
                ${event.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
        <div class="event-footer">
            <button class="rsvp-btn btn-primary" data-event-id="${event.id}">
                <i class="fas fa-calendar-plus"></i> RSVP Now
            </button>
            <div class="event-attendees">
                <div class="attendee-avatars">
                    <img src="https://i.pravatar.cc/150?img=1" alt="Attendee">
                    <img src="https://i.pravatar.cc/150?img=2" alt="Attendee">
                    <img src="https://i.pravatar.cc/150?img=3" alt="Attendee">
                </div>
                <span>${event.attendees} attending</span>
            </div>
        </div>
    `;
    
    return card;
}

// Filter Events
function filterEvents(filter) {
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// RSVP to Event
function rsvpToEvent(eventId) {
    // Check if user is logged in
    if (!isUserLoggedIn()) {
        showNotification('Please sign in to RSVP to events', 'warning');
        showLoginModal();
        return;
    }
    
    // Make API call to RSVP
    fetch('/api/events/rsvp', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            eventId: eventId,
            userId: getCurrentUserId()
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Successfully RSVPed to event! Added to your calendar.', 'success');
            
            // Update UI
            updateEventAttendance(eventId);
        } else {
            showNotification(data.message || 'Failed to RSVP', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Network error. Please try again.', 'error');
    });
}

// Update Event Attendance (Mock)
function updateEventAttendance(eventId) {
    // In a real app, this would update from API response
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        const rsvpBtn = card.querySelector('.rsvp-btn');
        if (rsvpBtn && rsvpBtn.getAttribute('data-event-id') === eventId) {
            rsvpBtn.innerHTML = '<i class="fas fa-check"></i> RSVP Confirmed';
            rsvpBtn.classList.remove('btn-primary');
            rsvpBtn.classList.add('btn-secondary');
            rsvpBtn.disabled = true;
        }
    });
}

// Initialize Charts
function initCharts() {
    const ctx = document.getElementById('engagementChart');
    if (!ctx) return;
    
    // Create engagement chart
    const engagementChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
            datasets: [{
                label: 'Event Registrations',
                data: [65, 78, 90, 81, 86, 92, 105, 120, 115, 130],
                borderColor: '#4285F4',
                backgroundColor: 'rgba(66, 133, 244, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: 'Active Users',
                data: [40, 45, 52, 58, 62, 70, 75, 85, 88, 95],
                borderColor: '#34A853',
                backgroundColor: 'rgba(52, 168, 83, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: 'white'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'white'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'white'
                    }
                }
            }
        }
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });
}

// Initialize Forms
function initForms() {
    // Handle newsletter subscription
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Mock API call
            setTimeout(() => {
                showNotification('Thanks for subscribing to Campus Connect updates!', 'success');
                this.reset();
            }, 500);
        });
    }
    
    // Handle demo request form
    const demoForm = document.getElementById('demo-form');
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[name="name"]').value;
            const email = this.querySelector('input[name="email"]').value;
            const university = this.querySelector('input[name="university"]').value;
            
            // Mock API call
            setTimeout(() => {
                showNotification(`Demo request sent! We'll contact ${name} at ${email} soon.`, 'success');
                this.reset();
            }, 500);
        });
    }
}

// Mock Authentication
function initAuth() {
    const loginButton = document.querySelector('.btn-login');
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginModal();
        });
    }
    
    // Check for existing session
    const user = localStorage.getItem('campusConnectUser');
    if (user) {
        updateUIForLoggedInUser(JSON.parse(user));
    }
}

// Show Login Modal
function showLoginModal() {
    const modalHtml = `
        <div class="modal" id="login-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Sign In to Campus Connect</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="auth-options">
                        <button class="auth-btn google-btn" id="google-login">
                            <i class="fab fa-google"></i> Continue with Google
                        </button>
                        <button class="auth-btn github-btn" id="github-login">
                            <i class="fab fa-github"></i> Continue with GitHub
                        </button>
                    </div>
                    <div class="divider">
                        <span>or use university email</span>
                    </div>
                    <form id="email-login-form">
                        <div class="form-group">
                            <label for="email">University Email</label>
                            <input type="email" id="email" placeholder="student@university.edu" required>
                        </div>
                        <div class="form-group">
                            <label for="password">Password</label>
                            <input type="password" id="password" placeholder="Enter your password" required>
                        </div>
                        <button type="submit" class="btn-primary" style="width: 100%; margin-top: 20px;">
                            <i class="fas fa-sign-in-alt"></i> Sign In
                        </button>
                    </form>
                    <p class="modal-footer-text">
                        Don't have an account? <a href="#" id="signup-link">Sign up here</a>
                    </p>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHtml;
    document.body.appendChild(modalContainer);
    
    // Add modal styles
    addModalStyles();
    
    // Add event listeners
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('google-login').addEventListener('click', () => mockGoogleLogin());
    document.getElementById('github-login').addEventListener('click', () => mockGitHubLogin());
    document.getElementById('email-login-form').addEventListener('submit', handleEmailLogin);
    document.getElementById('signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSignupModal();
    });
    
    // Close modal when clicking outside
    document.getElementById('login-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Mock Google Login
function mockGoogleLogin() {
    // Simulate API call delay
    setTimeout(() => {
        const user = {
            id: 'google_123',
            name: 'Rajat Kumar Gupta',
            email: 'rajat@student.university.edu',
            avatar: 'https://i.pravatar.cc/150?img=8',
            role: 'student'
        };
        
        localStorage.setItem('campusConnectUser', JSON.stringify(user));
        updateUIForLoggedInUser(user);
        showNotification('Signed in with Google successfully!', 'success');
        closeModal();
    }, 800);
}

// Handle Email Login
function handleEmailLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (!email.endsWith('.edu')) {
        showNotification('Please use your university email address', 'warning');
        return;
    }
    
    // Mock API call
    setTimeout(() => {
        const user = {
            id: 'email_123',
            name: email.split('@')[0],
            email: email,
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
            role: 'student'
        };
        
        localStorage.setItem('campusConnectUser', JSON.stringify(user));
        updateUIForLoggedInUser(user);
        showNotification('Signed in successfully!', 'success');
        closeModal();
    }, 800);
}

// Update UI for Logged In User
function updateUIForLoggedInUser(user) {
    const loginButton = document.querySelector('.btn-login');
    if (loginButton) {
        loginButton.innerHTML = `
            <img src="${user.avatar}" alt="${user.name}" style="width: 24px; height: 24px; border-radius: 50%; margin-right: 8px;">
            ${user.name.split(' ')[0]}
        `;
        loginButton.href = '#';
        loginButton.addEventListener('click', showUserMenu);
    }
}

// Show User Menu
function showUserMenu(e) {
    e.preventDefault();
    
    const userMenuHtml = `
        <div class="user-menu" style="position: absolute; top: 60px; right: 20px; background: white; box-shadow: 0 5px 20px rgba(0,0,0,0.15); border-radius: 10px; padding: 20px; min-width: 200px; z-index: 1000;">
            <div class="user-info" style="display: flex; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                <img src="${JSON.parse(localStorage.getItem('campusConnectUser')).avatar}" alt="User" style="width: 40px; height: 40px; border-radius: 50%; margin-right: 10px;">
                <div>
                    <h4 style="margin: 0; font-size: 14px;">${JSON.parse(localStorage.getItem('campusConnectUser')).name}</h4>
                    <p style="margin: 0; font-size: 12px; color: #666;">${JSON.parse(localStorage.getItem('campusConnectUser')).email}</p>
                </div>
            </div>
            <a href="#" class="menu-item" style="display: block; padding: 10px; color: #333; text-decoration: none; border-radius: 5px; margin-bottom: 5px;">
                <i class="fas fa-calendar" style="margin-right: 10px;"></i> My Events
            </a>
            <a href="#" class="menu-item" style="display: block; padding: 10px; color: #333; text-decoration: none; border-radius: 5px; margin-bottom: 5px;">
                <i class="fas fa-cog" style="margin-right: 10px;"></i> Settings
            </a>
            <button id="logout-btn" style="width: 100%; padding: 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px;">
                <i class="fas fa-sign-out-alt" style="margin-right: 10px;"></i> Logout
            </button>
        </div>
    `;
    
    // Remove existing menu
    const existingMenu = document.querySelector('.user-menu');
    if (existingMenu) {
        existingMenu.remove();
        return;
    }
    
    const menuContainer = document.createElement('div');
    menuContainer.innerHTML = userMenuHtml;
    document.body.appendChild(menuContainer);
    
    // Add logout handler
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!e.target.closest('.user-menu') && !e.target.closest('.btn-login')) {
                menuContainer.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

// Logout Function
function logout() {
    localStorage.removeItem('campusConnectUser');
    location.reload();
}

// Check if User is Logged In
function isUserLoggedIn() {
    return !!localStorage.getItem('campusConnectUser');
}

function getCurrentUserId() {
    const user = localStorage.getItem('campusConnectUser');
    return user ? JSON.parse(user).id : null;
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.remove();
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles
    addNotificationStyles();
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Initialize Notifications
function initNotifications() {
    // Show welcome notification on first visit
    if (!localStorage.getItem('campusConnectFirstVisit')) {
        setTimeout(() => {
            showNotification('Welcome to Campus Connect! Discover events tailored for you.', 'info');
            localStorage.setItem('campusConnectFirstVisit', 'true');
        }, 2000);
    }
}

// Add Modal Styles
function addModalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        }
        
        .modal-content {
            background: white;
            border-radius: 15px;
            width: 90%;
            max-width: 400px;
            overflow: hidden;
        }
        
        .modal-header {
            padding: 20px;
            background: linear-gradient(90deg, #4285F4, #34A853);
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h3 {
            margin: 0;
            color: white;
        }
        
        .close-modal {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
        }
        
        .modal-body {
            padding: 30px;
        }
        
        .auth-options {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 20px;
        }
        
        .auth-btn {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .auth-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .google-btn {
            border-color: #4285F4;
            color: #4285F4;
        }
        
        .github-btn {
            border-color: #333;
            color: #333;
        }
        
        .divider {
            text-align: center;
            margin: 20px 0;
            position: relative;
        }
        
        .divider:before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 1px;
            background: #eee;
        }
        
        .divider span {
            background: white;
            padding: 0 15px;
            color: #666;
            font-size: 14px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 600;
            color: #333;
        }
        
        .form-group input {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 14px;
        }
        
        .modal-footer-text {
            text-align: center;
            margin-top: 20px;
            font-size: 14px;
            color: #666;
        }
        
        .modal-footer-text a {
            color: #4285F4;
            text-decoration: none;
            font-weight: 600;
        }
    `;
    document.head.appendChild(style);
}

// Add Notification Styles
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 10px;
            padding: 15px 20px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            transform: translateX(150%);
            transition: transform 0.3s ease;
            z-index: 3000;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success {
            border-left: 4px solid #34A853;
        }
        
        .notification-error {
            border-left: 4px solid #EA4335;
        }
        
        .notification-warning {
            border-left: 4px solid #FBBC05;
        }
        
        .notification-info {
            border-left: 4px solid #4285F4;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .notification-content i {
            font-size: 20px;
        }
        
        .notification-success .notification-content i {
            color: #34A853;
        }
        
        .notification-error .notification-content i {
            color: #EA4335;
        }
        
        .notification-warning .notification-content i {
            color: #FBBC05;
        }
        
        .notification-info .notification-content i {
            color: #4285F4;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
            color: #666;
        }
    `;
    document.head.appendChild(style);
}

// Add additional CSS for new elements
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .progress-bar {
        height: 8px;
        background: #f0f0f0;
        border-radius: 4px;
        margin: 15px 0;
        position: relative;
    }
    
    .progress {
        height: 100%;
        background: linear-gradient(90deg, #34A853, #4285F4);
        border-radius: 4px;
        transition: width 0.3s ease;
    }
    
    .progress-bar span {
        position: absolute;
        right: 0;
        top: -20px;
        font-size: 12px;
        color: #666;
    }
    
    .event-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 15px;
    }
    
    .tag {
        background: #e8f0fe;
        color: #4285F4;
        padding: 4px 10px;
        border-radius: 50px;
        font-size: 12px;
        font-weight: 600;
    }
`;
document.head.appendChild(additionalStyles);