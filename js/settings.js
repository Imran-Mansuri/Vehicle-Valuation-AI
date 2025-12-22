// Settings Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
    loadSettings();
});

// Initialize settings page
function initializeSettings() {
    // Set default active tab
    showSettingsCategory('general');
    
    // Add event listeners for form changes
    addFormEventListeners();
    
    // Initialize toggle switches
    initializeToggleSwitches();
}

// Show settings category
function showSettingsCategory(category) {
    // Hide all sections
    const sections = document.querySelectorAll('.settings-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(category + '-section');
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
    
    // Add active class to clicked button
    const activeButton = document.querySelector(`[onclick="showSettingsCategory('${category}')"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Add event listeners to form elements
function addFormEventListeners() {
    // Input fields
    const inputs = document.querySelectorAll('.setting-input, .setting-select, .setting-textarea');
    inputs.forEach(input => {
        input.addEventListener('change', function() {
            markAsChanged(this);
        });
    });
    
    // Toggle switches
    const toggles = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            markAsChanged(this);
        });
    });
    
    // Color inputs
    const colorInputs = document.querySelectorAll('.setting-color');
    colorInputs.forEach(input => {
        input.addEventListener('change', function() {
            markAsChanged(this);
            applyColorChange(this);
        });
    });
}

// Initialize toggle switches
function initializeToggleSwitches() {
    const toggles = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggles.forEach(toggle => {
        const label = toggle.nextElementSibling;
        if (toggle.checked) {
            label.classList.add('active');
        }
        
        toggle.addEventListener('change', function() {
            if (this.checked) {
                label.classList.add('active');
            } else {
                label.classList.remove('active');
            }
        });
    });
}

// Mark element as changed
function markAsChanged(element) {
    element.classList.add('changed');
    showSaveButton();
}

// Show save button
function showSaveButton() {
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
        saveBtn.style.display = 'inline-flex';
        saveBtn.disabled = false;
    }
}

// Load settings from localStorage or default values
function loadSettings() {
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        applySettings(settings);
    }
}

// Apply settings to form elements
function applySettings(settings) {
    Object.keys(settings).forEach(key => {
        const element = document.querySelector(`[name="${key}"]`) || document.getElementById(key);
        if (element) {
            if (element.type === 'checkbox') {
                element.checked = settings[key];
            } else {
                element.value = settings[key];
            }
        }
    });
}

// Save all settings
function saveAllSettings() {
    const settings = {};
    
    // Collect all form values
    const inputs = document.querySelectorAll('.setting-input, .setting-select, .setting-textarea');
    inputs.forEach(input => {
        if (input.name) {
            settings[input.name] = input.value;
        } else if (input.id) {
            settings[input.id] = input.value;
        }
    });
    
    // Collect toggle switch values
    const toggles = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggles.forEach(toggle => {
        if (toggle.name) {
            settings[toggle.name] = toggle.checked;
        } else if (toggle.id) {
            settings[toggle.id] = toggle.checked;
        }
    });
    
    // Save to localStorage
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    
    // Show success message
    showNotification('Settings saved successfully!', 'success');
    
    // Remove changed markers
    const changedElements = document.querySelectorAll('.changed');
    changedElements.forEach(element => {
        element.classList.remove('changed');
    });
    
    // Hide save button
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
        saveBtn.style.display = 'none';
    }
}

// Reset to defaults
function resetToDefaults() {
    if (confirm('Are you sure you want to reset all settings to default values? This action cannot be undone.')) {
        localStorage.removeItem('adminSettings');
        location.reload();
    }
}

// Theme management
function changeTheme(theme) {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
    showNotification(`Theme changed to ${theme}`, 'success');
}

// Color management
function changePrimaryColor(color) {
    document.documentElement.style.setProperty('--primary-color', color);
    showNotification('Primary color updated', 'success');
}

function changeAccentColor(color) {
    document.documentElement.style.setProperty('--accent-color', color);
    showNotification('Accent color updated', 'success');
}

// Font size management
function changeFontSize(size) {
    const sizes = {
        small: '14px',
        medium: '16px',
        large: '18px'
    };
    document.documentElement.style.setProperty('--font-size', sizes[size]);
    showNotification(`Font size changed to ${size}`, 'success');
}

// Sidebar position
function changeSidebarPosition(position) {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.className = `sidebar ${position}`;
    }
    showNotification(`Sidebar moved to ${position}`, 'success');
}

// Compact mode
function toggleCompactMode(enabled) {
    document.body.classList.toggle('compact-mode', enabled);
    showNotification(`Compact mode ${enabled ? 'enabled' : 'disabled'}`, 'success');
}

// Animations
function toggleAnimations(enabled) {
    document.body.classList.toggle('no-animations', !enabled);
    showNotification(`Animations ${enabled ? 'enabled' : 'disabled'}`, 'success');
}

// Auto-hide sidebar
function toggleAutoHideSidebar(enabled) {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('auto-hide', enabled);
    }
    showNotification(`Auto-hide sidebar ${enabled ? 'enabled' : 'disabled'}`, 'success');
}

// Maintenance mode
function toggleMaintenanceMode(enabled) {
    if (enabled) {
        if (confirm('Enabling maintenance mode will restrict access to the system. Continue?')) {
            showNotification('Maintenance mode enabled', 'warning');
        } else {
            document.getElementById('maintenanceMode').checked = false;
            return;
        }
    } else {
        showNotification('Maintenance mode disabled', 'success');
    }
}

// Backup functions
function createBackup() {
    showNotification('Creating backup...', 'info');
    
    // Simulate backup creation
    setTimeout(() => {
        showNotification('Backup created successfully!', 'success');
        updateBackupInfo();
    }, 2000);
}

function restoreBackup() {
    const fileInput = document.querySelector('.setting-file');
    if (fileInput && fileInput.files.length > 0) {
        showNotification('Restoring from backup...', 'info');
        
        // Simulate restore process
        setTimeout(() => {
            showNotification('Backup restored successfully!', 'success');
        }, 3000);
    } else {
        showNotification('Please select a backup file first', 'error');
    }
}

function downloadBackup() {
    showNotification('Downloading backup...', 'info');
    
    // Simulate download
    setTimeout(() => {
        showNotification('Backup downloaded successfully!', 'success');
    }, 1500);
}

// System maintenance functions
function clearCache() {
    showNotification('Clearing cache...', 'info');
    
    setTimeout(() => {
        showNotification('Cache cleared successfully!', 'success');
    }, 1000);
}

function optimizeDatabase() {
    showNotification('Optimizing database...', 'info');
    
    setTimeout(() => {
        showNotification('Database optimized successfully!', 'success');
    }, 3000);
}

function runHealthCheck() {
    showNotification('Running health check...', 'info');
    
    setTimeout(() => {
        showNotification('Health check completed. All systems operational.', 'success');
    }, 2000);
}

// Update backup information
function updateBackupInfo() {
    const lastBackup = document.querySelector('input[value="2024-01-15 02:00:00"]');
    const backupSize = document.querySelector('input[value="256 MB"]');
    
    if (lastBackup) {
        const now = new Date();
        lastBackup.value = now.toLocaleString();
    }
    
    if (backupSize) {
        const size = Math.floor(Math.random() * 200) + 100;
        backupSize.value = `${size} MB`;
    }
}

// Apply color change
function applyColorChange(input) {
    const color = input.value;
    const property = input.getAttribute('data-property') || '--primary-color';
    document.documentElement.style.setProperty(property, color);
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-header">
            <span class="notification-title">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="notification-message">${message}</div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Export settings
function exportSettings() {
    const settings = localStorage.getItem('adminSettings');
    if (settings) {
        const blob = new Blob([settings], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'admin-settings.json';
        a.click();
        URL.revokeObjectURL(url);
        showNotification('Settings exported successfully!', 'success');
    } else {
        showNotification('No settings to export', 'warning');
    }
}

// Import settings
function importSettings() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const settings = JSON.parse(e.target.result);
                    localStorage.setItem('adminSettings', JSON.stringify(settings));
                    applySettings(settings);
                    showNotification('Settings imported successfully!', 'success');
                } catch (error) {
                    showNotification('Invalid settings file', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

// Auto-save functionality
let autoSaveTimeout;
function setupAutoSave() {
    const formElements = document.querySelectorAll('.setting-input, .setting-select, .setting-textarea, .toggle-switch input');
    formElements.forEach(element => {
        element.addEventListener('change', function() {
            clearTimeout(autoSaveTimeout);
            autoSaveTimeout = setTimeout(() => {
                saveAllSettings();
            }, 2000);
        });
    });
}

// Initialize auto-save
setupAutoSave(); 