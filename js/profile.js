// Admin Profile JavaScript

// Profile Category Management (similar to settings)
function showProfileCategory(categoryName) {
    // Hide all settings sections
    const settingsSections = document.querySelectorAll('.settings-section');
    settingsSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    const tabButtons = document.querySelectorAll('.category-tabs .tab-btn');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(categoryName + '-section');
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
    
    // Add active class to clicked button
    const clickedButton = event.target.closest('.tab-btn');
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
}

// Save All Profile Changes
function saveAllProfileChanges() {
    // Collect all form data
    const formData = new FormData();
    
    // Personal Information
    const personalInputs = document.querySelectorAll('#personal-section input, #personal-section textarea, #personal-section select');
    personalInputs.forEach(input => {
        if (input.name) {
            formData.append(input.name, input.value);
        }
    });
    
    // Security Settings
    const securityInputs = document.querySelectorAll('#security-section input, #security-section select');
    securityInputs.forEach(input => {
        if (input.name) {
            if (input.type === 'checkbox') {
                formData.append(input.name, input.checked);
            } else {
                formData.append(input.name, input.value);
            }
        }
    });
    
    // Preferences
    const preferenceInputs = document.querySelectorAll('#preferences-section input, #preferences-section select');
    preferenceInputs.forEach(input => {
        if (input.name) {
            if (input.type === 'checkbox') {
                formData.append(input.name, input.checked);
            } else {
                formData.append(input.name, input.value);
            }
        }
    });
    
    // Simulate saving
    showNotification('Profile changes saved successfully', 'success');
    
    // Hide save button
    const saveButton = document.querySelector('.btn-primary');
    if (saveButton) {
        saveButton.style.display = 'none';
    }
}

// Reset Profile Changes
function resetProfileChanges() {
    if (confirm('Are you sure you want to reset all changes? This will revert to the last saved state.')) {
        // Reload the page to reset all changes
        location.reload();
    }
}

// Password Management
function changePassword() {
    const currentPassword = document.querySelector('input[name="currentPassword"]').value;
    const newPassword = document.querySelector('input[name="newPassword"]').value;
    const confirmPassword = document.querySelector('input[name="confirmPassword"]').value;
    
    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
        showNotification('Please fill in all password fields', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }
    
    // Simulate password change
    showNotification('Password changed successfully', 'success');
    
    // Clear fields
    document.querySelector('input[name="currentPassword"]').value = '';
    document.querySelector('input[name="newPassword"]').value = '';
    document.querySelector('input[name="confirmPassword"]').value = '';
    
    // Update last password change
    const now = new Date().toLocaleString();
    document.querySelector('input[name="lastPasswordChange"]').value = now;
}

// Two-Factor Authentication
function generateBackupCodes() {
    // Generate random backup codes
    const codes = [];
    for (let i = 0; i < 10; i++) {
        codes.push(Math.random().toString(36).substr(2, 8).toUpperCase());
    }
    
    // Show backup codes in a modal or alert
    const codesText = codes.join('\n');
    alert('Backup Codes:\n\n' + codesText + '\n\nPlease save these codes in a secure location.');
}

// Device Management
function manageDevices() {
    showNotification('Device management feature coming soon', 'info');
}

// View Active Sessions
function viewActiveSessions() {
    showNotification('Active sessions feature coming soon', 'info');
}

// Theme Management
function changeTheme(theme) {
    // Apply theme changes
    document.body.className = theme;
    showNotification(`Theme changed to ${theme}`, 'success');
}

// Avatar Upload
function uploadAvatar() {
    // Create file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            // Simulate file upload
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profileAvatar').src = e.target.result;
                showNotification('Avatar updated successfully', 'success');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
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

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Form Change Detection
function detectFormChanges() {
    const inputs = document.querySelectorAll('input, textarea, select');
    const saveButton = document.querySelector('.btn-primary');
    
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            if (saveButton) {
                saveButton.style.display = 'inline-flex';
            }
        });
    });
}

// Initialize Profile Page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize form change detection
    detectFormChanges();
    
    // Load saved preferences
    loadSavedPreferences();
    
    // Initialize tooltips and other UI elements
    initializeUI();
});

// Load Saved Preferences
function loadSavedPreferences() {
    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    const themeSelect = document.querySelector('select[name="theme"]');
    if (themeSelect) {
        themeSelect.value = savedTheme;
        changeTheme(savedTheme);
    }
    
    // Load other preferences from localStorage
    const preferences = ['language', 'fontSize', 'compactMode', 'emailNotifications', 'smsNotifications', 'pushNotifications'];
    preferences.forEach(pref => {
        const savedValue = localStorage.getItem(pref);
        if (savedValue !== null) {
            const element = document.querySelector(`[name="${pref}"]`);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = savedValue === 'true';
                } else {
                    element.value = savedValue;
                }
            }
        }
    });
}

// Initialize UI Elements
function initializeUI() {
    // Initialize toggle switches
    const toggleSwitches = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            // Save preference to localStorage
            localStorage.setItem(this.name, this.checked);
            
            // Show save button
            const saveButton = document.querySelector('.btn-primary');
            if (saveButton) {
                saveButton.style.display = 'inline-flex';
            }
        });
    });
    
    // Initialize select elements
    const selectElements = document.querySelectorAll('select');
    selectElements.forEach(select => {
        select.addEventListener('change', function() {
            // Save preference to localStorage
            localStorage.setItem(this.name, this.value);
            
            // Show save button
            const saveButton = document.querySelector('.btn-primary');
            if (saveButton) {
                saveButton.style.display = 'inline-flex';
            }
        });
    });
    
    // Initialize input elements
    const inputElements = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea');
    inputElements.forEach(input => {
        input.addEventListener('input', function() {
            // Show save button
            const saveButton = document.querySelector('.btn-primary');
            if (saveButton) {
                saveButton.style.display = 'inline-flex';
            }
        });
    });
}

// Export Activity Log
function exportActivityLog() {
    showNotification('Activity log export feature coming soon', 'info');
}

// Filter Activities
function filterActivities() {
    const filter = document.getElementById('activityFilter').value;
    showNotification(`Filtering activities by: ${filter}`, 'info');
}

// Auto Save Preferences
function autoSavePreferences() {
    const preferences = {};
    
    // Collect all preference values
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.name) {
            if (input.type === 'checkbox') {
                preferences[input.name] = input.checked;
            } else {
                preferences[input.name] = input.value;
            }
        }
    });
    
    // Save to localStorage
    Object.keys(preferences).forEach(key => {
        localStorage.setItem(key, preferences[key]);
    });
    
    showNotification('Preferences auto-saved', 'success');
}

// Legacy functions for backward compatibility
function showTab(tabName) {
    showProfileCategory(tabName);
}

function saveProfile() {
    saveAllProfileChanges();
} 