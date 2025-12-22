// Global variables
let currentRole = '';
let isAuthenticated = false;

// Mock user data for demonstration
const mockUsers = {
    admin: [
        { email: 'admin@vehiclevaluation.com', password: 'admin123', name: 'System Administrator' },
        { email: 'admin@test.com', password: 'password', name: 'Test Admin' }
    ],
    agency: [
        { email: 'agency@vehiclevaluation.com', password: 'agency123', name: 'ABC Valuation Agency' },
        { email: 'agency@test.com', password: 'password', name: 'Test Agency' }
    ],
    field: [
        { email: 'field@vehiclevaluation.com', password: 'field123', name: 'John Field Officer' },
        { email: 'field@test.com', password: 'password', name: 'Test Field Officer' }
    ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Check if user is already logged in
    const savedRole = localStorage.getItem('userRole');
    const savedUser = localStorage.getItem('userData');
    
    if (savedRole && savedUser) {
        currentRole = savedRole;
        isAuthenticated = true;
        redirectToPanel(currentRole);
        return;
    }
    
    // Add event listeners
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', handleLogin);
        console.log('Auth form event listener added');
    } else {
        console.error('Auth form not found!');
    }
    
    // Add animation classes
    const roleSelector = document.querySelector('.role-selector');
    if (roleSelector) {
        roleSelector.classList.add('fade-in');
        console.log('Role selector animation added');
    }
}

// Role selection function
function selectRole(role) {
    console.log('selectRole called with role:', role);
    currentRole = role;
    const roleSelector = document.querySelector('.role-selector');
    const loginForm = document.getElementById('loginForm');
    const loginTitle = document.getElementById('loginTitle');
    
    console.log('Elements found:', { roleSelector, loginForm, loginTitle });
    
    // Update login title based on role
    const roleNames = {
        admin: 'Administrator Login',
        agency: 'Agency Login',
        field: 'Field Officer Login'
    };
    
    loginTitle.textContent = roleNames[role];
    
    // Populate demo credentials
    console.log('About to call populateDemoCredentials');
    populateDemoCredentials(role);
    
    // Animate transition
    roleSelector.style.display = 'none';
    loginForm.style.display = 'block';
    loginForm.classList.add('slide-up');
    
    // Pre-fill email based on role for demo
    const emailInput = document.getElementById('email');
    const demoEmails = {
        admin: 'admin@vehiclevaluation.com',
        agency: 'agency@vehiclevaluation.com',
        field: 'field@vehiclevaluation.com'
    };
    emailInput.value = demoEmails[role];
    emailInput.focus();
}

// Populate demo credentials
function populateDemoCredentials(role) {
    console.log('populateDemoCredentials called with role:', role);
    
    const demoRoleInfo = document.getElementById('demoRoleInfo');
    const demoCredentials = document.getElementById('demoCredentials');
    
    console.log('Demo elements found:', { demoRoleInfo, demoCredentials });
    
    const credentials = mockUsers[role];
    console.log('Credentials for role:', credentials);
    
    if (credentials && credentials.length > 0) {
        const user = credentials[0]; // Use first user for demo
        console.log('Selected user:', user);
        
        const credentialsHTML = `
            <div class="demo-credential">
                <i class="fas fa-envelope"></i>
                <span>Email:</span>
                <span class="credential-value">${user.email}</span>
            </div>
            <div class="demo-credential">
                <i class="fas fa-lock"></i>
                <span>Password:</span>
                <span class="credential-value">${user.password}</span>
            </div>
            <div class="demo-credential">
                <i class="fas fa-user"></i>
                <span>Name:</span>
                <span class="credential-value">${user.name}</span>
            </div>
        `;
        
        console.log('Setting credentials HTML:', credentialsHTML);
        demoRoleInfo.innerHTML = credentialsHTML;
        
        demoCredentials.style.display = 'block';
        console.log('Demo credentials should now be visible');
    } else {
        demoCredentials.style.display = 'none';
        console.log('No credentials found for role:', role);
    }
}

// Show role selector
function showRoleSelector() {
    console.log('showRoleSelector called');
    const roleSelector = document.querySelector('.role-selector');
    const loginForm = document.getElementById('loginForm');
    const demoCredentials = document.getElementById('demoCredentials');
    
    loginForm.style.display = 'none';
    demoCredentials.style.display = 'none';
    roleSelector.style.display = 'block';
    roleSelector.classList.add('fade-in');
    
    // Clear form
    document.getElementById('authForm').reset();
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    console.log('Login form submitted');
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    console.log('Login attempt:', { email, password, role: currentRole });
    
    // Show loading state
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.classList.add('loading');
    loginBtn.innerHTML = '<span>Signing In...</span>';
    
    // Simulate API call delay
    setTimeout(() => {
        const user = authenticateUser(email, password, currentRole);
        
        if (user) {
            // Store user data
            if (remember) {
                localStorage.setItem('userRole', currentRole);
                localStorage.setItem('userData', JSON.stringify(user));
            } else {
                sessionStorage.setItem('userRole', currentRole);
                sessionStorage.setItem('userData', JSON.stringify(user));
            }
            
            isAuthenticated = true;
            
            // Show success message
            showNotification('Login successful! Redirecting...', 'success');
            
            // Redirect to appropriate panel
            setTimeout(() => {
                redirectToPanel(currentRole);
            }, 1000);
        } else {
            // Show error message
            showNotification('Invalid email or password. Please try again.', 'error');
            
            // Reset button
            loginBtn.classList.remove('loading');
            loginBtn.innerHTML = originalText;
        }
    }, 1500);
}

// Authenticate user
function authenticateUser(email, password, role) {
    const users = mockUsers[role] || [];
    return users.find(user => user.email === email && user.password === password);
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleBtn.className = 'fas fa-eye';
    }
}

// Redirect to appropriate panel
function redirectToPanel(role) {
    const panels = {
        admin: 'admin/dashboard.html',
        agency: 'agency/dashboard.html',
        field: 'field/dashboard.html'
    };
    
    window.location.href = panels[role];
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Logout function
function logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userRole');
    sessionStorage.removeItem('userData');
    
    isAuthenticated = false;
    currentRole = '';
    
    window.location.href = '../index.html';
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

function getStatusColor(status) {
    const colors = {
        'pending': '#f59e0b',
        'approved': '#10b981',
        'rejected': '#ef4444',
        'in-progress': '#3b82f6',
        'completed': '#10b981'
    };
    return colors[status] || '#6b7280';
} 