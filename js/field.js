// Field Officer Panel JavaScript
let currentOfficer = null;
let isSidebarOpen1 = false;

// Step Navigation for Data Collection
let currentStep = 1;
const totalSteps = 8;

document.addEventListener('DOMContentLoaded', function() {
    initializeFieldPanel();
    if (document.querySelector('.assessment-step')) {
        showStep(currentStep);
        setupPhotoUploadHandlers();
    }
    if (window.location.pathname.endsWith('tasks.html')) {
        renderFieldTasksTable();
    }
});

function initializeFieldPanel() {
    // Check authentication
    const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole');
    const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    
    if (!userRole || userRole !== 'field' || !userData) {
        console.log('Redirecting to login. userRole: ' + userRole + ', userData: ' + userData);
        window.location.href = '../index.html';
        return;
    }
    
    currentOfficer = JSON.parse(userData);
    updateOfficerInfo();
    addEventListeners();
    initializeOfflineMode();
}

function updateOfficerInfo() {
    const officerNameElement = document.getElementById('officerName');
    if (officerNameElement) {
        officerNameElement.textContent = currentOfficer.name;
    }
}

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    isSidebarOpen1 = !isSidebarOpen1;
    sidebar.classList.toggle('open', isSidebarOpen1);
}

function addEventListeners() {
    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (isSidebarOpen1 && 
            !sidebar.contains(event.target) && 
            !menuToggle.contains(event.target)) {
            toggleMenu();
        }
    });
    
    // Logout
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

function initializeOfflineMode() {
    // Check if device is online
    if (navigator.onLine) {
        updateOnlineStatus(true);
    } else {
        updateOnlineStatus(false);
    }
    
    // Listen for online/offline events
    window.addEventListener('online', function() {
        updateOnlineStatus(true);
        syncOfflineData();
    });
    
    window.addEventListener('offline', function() {
        updateOnlineStatus(false);
    });
}

function updateOnlineStatus(isOnline) {
    const statusIndicator = document.querySelector('.status-indicator');
    if (statusIndicator) {
        if (isOnline) {
            statusIndicator.className = 'status-indicator online';
            statusIndicator.innerHTML = '<i class="fas fa-circle"></i><span>Online</span>';
        } else {
            statusIndicator.className = 'status-indicator offline';
            statusIndicator.innerHTML = '<i class="fas fa-circle"></i><span>Offline</span>';
        }
    }
}

function syncOfflineData() {
    // Sync any offline data when connection is restored
    const offlineData = localStorage.getItem('offlineData');
    if (offlineData) {
        try {
            const data = JSON.parse(offlineData);
            // Process offline data
            console.log('Syncing offline data:', data);
            localStorage.removeItem('offlineData');
        } catch (error) {
            console.error('Error syncing offline data:', error);
        }
    }
}

function logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userRole');
    sessionStorage.removeItem('userData');
    window.location.href = '../index.html';
}

// Export functions for use in other field officer pages
window.FieldOfficerPanel = {
    toggleMenu,
    logout,
    updateOnlineStatus
};

function showStep(stepNum) {
    // Hide all steps
    document.querySelectorAll('.assessment-step').forEach((step, idx) => {
        step.classList.remove('active');
        if (idx === stepNum - 1) step.classList.add('active');
    });
    // Update progress indicator
    document.querySelectorAll('.progress-step').forEach((step, idx) => {
        step.classList.toggle('active', idx === stepNum - 1);
    });
}

window.nextStep = function(stepNum) {
    if (stepNum > totalSteps) return;
    currentStep = stepNum;
    showStep(currentStep);
};

window.prevStep = function(stepNum) {
    if (stepNum < 1) return;
    currentStep = stepNum;
    showStep(currentStep);
};

// Multiple Photo Upload Logic
function setupPhotoUploadHandlers() {
    // For each photo grid, set up handlers
    document.querySelectorAll('.photo-grid').forEach(grid => {
        grid.querySelectorAll('.photo-item').forEach(item => {
            let btn = item.querySelector('button');
            let placeholder = item.querySelector('.photo-placeholder');
            // Create a hidden file input for each photo type
            let input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.multiple = true;
            input.style.display = 'none';
            item.appendChild(input);

            btn.addEventListener('click', () => {
                input.click();
            });

            input.addEventListener('change', function() {
                // Remove old previews
                let previews = item.querySelectorAll('.photo-preview');
                previews.forEach(p => p.remove());
                // Show thumbnails for each selected file
                Array.from(input.files).forEach(file => {
                    let reader = new FileReader();
                    reader.onload = function(e) {
                        let img = document.createElement('img');
                        img.src = e.target.result;
                        img.className = 'photo-preview';
                        img.style.width = '48px';
                        img.style.height = '48px';
                        img.style.objectFit = 'cover';
                        img.style.margin = '4px';
                        item.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                });
            });
        });
    });
}

// Settings Tab Switching Logic for settings.html
function showSettingsTab(tabId) {
    // Remove 'active' from all tab buttons
    document.querySelectorAll('.category-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    // Remove 'active' from all settings sections
    document.querySelectorAll('.settings-section').forEach(section => {
        section.classList.remove('active');
    });
    // Add 'active' to the selected tab button
    const tabBtn = Array.from(document.querySelectorAll('.category-tabs .tab-btn')).find(btn => btn.textContent.trim().toLowerCase().includes(tabId));
    if (tabBtn) tabBtn.classList.add('active');
    // Add 'active' to the selected section
    const section = document.getElementById(tabId);
    if (section) section.classList.add('active');
}

// Attach tab switching on DOMContentLoaded if on settings.html
if (window.location.pathname.endsWith('settings.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Attach click listeners to all tab buttons
        document.querySelectorAll('.category-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.textContent.trim().toLowerCase().replace(/ & | /g, '').replace(/[^a-z]/g, '');
                // Map text to correct id
                let idMap = {
                    'general': 'general',
                    'notifications': 'notifications',
                    'privacysecurity': 'privacy',
                    'data&storage': 'data',
                    'datastorage': 'data'
                };
                showSettingsTab(idMap[tabId] || tabId);
            });
        });
    });
}

// --- LocalStorage Utility Functions ---
function getRequests() {
    return JSON.parse(localStorage.getItem('requests') || '[]');
}
function setRequests(requests) {
    localStorage.setItem('requests', JSON.stringify(requests));
}

// --- Render Field Officer Tasks Table ---
function renderFieldTasksTable() {
    if (!currentOfficer) return;
    const requests = getRequests();
    const officerEmail = currentOfficer.email;
    // Only show requests assigned to this officer's email and status In Progress/Assigned
    let filtered = requests.filter(r => r.fieldOfficerEmail === officerEmail && (r.status === 'In Progress' || r.status === 'Assigned'));
    // Latest request first
    filtered = filtered.slice().reverse();
    const tbody = document.querySelector('.table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No Task found</td></tr>`;
        return;
    }
    filtered.forEach(req => {
        tbody.innerHTML += `
            <tr>
                <td>
                    <div class="task-id">
                        <strong>${req.id}</strong>
                        <span class="task-date">${req.createdDate || ''}</span>
                    </div>
                </td>
                <td>
                    <div class="vehicle-info">
                        <div class="vehicle-avatar"><i class="fas fa-car"></i></div>
                        <div class="vehicle-details">
                            <strong>${req.make || ''} ${req.model || ''} ${req.year || ''}</strong>
                            <span>${req.fuel ? req.fuel.charAt(0).toUpperCase() + req.fuel.slice(1) : ''}</span>
                        </div>
                    </div>
                </td>
                <td><span class="status-badge ${req.type}">${req.typeLabel || req.type}</span></td>
                <td>${req.location || '-'}</td>
                <td>${req.client || '-'}</td>
                <td><span class="status-badge ${req.statusClass || req.status.toLowerCase()}">${req.status}</span></td>
                <td>
                    <div class="progress-bar"><div class="progress-fill" style="width: 0%"></div></div>
                    <span class="progress-text">0%</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="location.href='data-collection.html?task=${req.id}'"><i class="fas fa-camera"></i></button>
                        <button class="btn-view" onclick="location.href='view-task.html?task=${req.id}'"><i class="fas fa-eye"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// --- Data Collection Submit: Update Status to 'Under QC' ---
window.submitAssessment = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const taskId = urlParams.get('task');
    if (!taskId) return;
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === taskId);
    if (idx !== -1) {
        requests[idx].status = 'Under QC';
        requests[idx].statusClass = 'under-qc';
        requests[idx].qcAgencyEmail = requests[idx].agency;
        requests[idx].isQCReady = true;
        setRequests(requests);
        alert('Assessment submitted! Task sent for Quality Control.');
        window.location.href = 'tasks.html';
    }
}; 