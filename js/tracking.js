// Tracking Page JavaScript
let mapLoaded = false;
let heatmapEnabled = false;
let isFullscreen = false;

// Map Functions
function loadMap() {
    if (!mapLoaded) {
        const mapPlaceholder = document.querySelector('.map-placeholder');
        mapPlaceholder.innerHTML = `
            <div class="map-content">
                <div class="map-header">
                    <h4>Live Tracking Map</h4>
                    <div class="map-stats">
                        <span class="map-stat">6 Officers Online</span>
                        <span class="map-stat">8 Active Routes</span>
                    </div>
                </div>
                <div class="map-view">
                    <div class="map-controls-overlay">
                        <button class="map-control-btn" onclick="zoomIn()">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="map-control-btn" onclick="zoomOut()">
                            <i class="fas fa-minus"></i>
                        </button>
                        <button class="map-control-btn" onclick="centerMap()">
                            <i class="fas fa-crosshairs"></i>
                        </button>
                    </div>
                    <div class="map-markers">
                        <!-- Officer markers will be dynamically added here -->
                        <div class="officer-marker" style="top: 30%; left: 25%;" data-officer="FO001">
                            <div class="marker-icon online">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="marker-info">
                                <strong>John Smith</strong>
                                <span>Vehicle Inspection</span>
                            </div>
                        </div>
                        <div class="officer-marker" style="top: 45%; left: 60%;" data-officer="FO002">
                            <div class="marker-icon online">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="marker-info">
                                <strong>Sarah Jones</strong>
                                <span>Traveling</span>
                            </div>
                        </div>
                        <div class="officer-marker" style="top: 70%; left: 40%;" data-officer="FO003">
                            <div class="marker-icon offline">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="marker-info">
                                <strong>Mike Wilson</strong>
                                <span>Offline</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        mapLoaded = true;
        showNotification('Map loaded successfully', 'success');
    }
}

function refreshMap() {
    if (mapLoaded) {
        // Simulate map refresh
        const mapContent = document.querySelector('.map-content');
        mapContent.style.opacity = '0.5';
        setTimeout(() => {
            mapContent.style.opacity = '1';
            showNotification('Map refreshed', 'success');
        }, 1000);
    } else {
        showNotification('Please load map first', 'warning');
    }
}

function toggleHeatmap() {
    if (!mapLoaded) {
        showNotification('Please load map first', 'warning');
        return;
    }
    
    heatmapEnabled = !heatmapEnabled;
    const mapView = document.querySelector('.map-view');
    
    if (heatmapEnabled) {
        mapView.classList.add('heatmap-mode');
        showNotification('Heatmap enabled', 'success');
    } else {
        mapView.classList.remove('heatmap-mode');
        showNotification('Heatmap disabled', 'info');
    }
}

function fullscreenMap() {
    const mapContainer = document.querySelector('.map-container');
    
    if (!isFullscreen) {
        mapContainer.classList.add('fullscreen');
        document.body.style.overflow = 'hidden';
        isFullscreen = true;
        showNotification('Map in fullscreen mode', 'success');
    } else {
        mapContainer.classList.remove('fullscreen');
        document.body.style.overflow = 'auto';
        isFullscreen = false;
        showNotification('Exited fullscreen mode', 'info');
    }
}

// Map Control Functions
function zoomIn() {
    showNotification('Zoomed in', 'info');
}

function zoomOut() {
    showNotification('Zoomed out', 'info');
}

function centerMap() {
    showNotification('Map centered', 'info');
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('areaFilter').value = '';
    document.getElementById('activityFilter').value = '';
    document.getElementById('startTime').value = '';
    document.getElementById('endTime').value = '';
    
    showNotification('All filters cleared', 'success');
}

// Data Export Function
function exportData() {
    const exportModal = createModal('Export Tracking Data', `
        <div class="export-options">
            <div class="export-option">
                <input type="radio" name="exportType" value="excel" id="excel" checked>
                <label for="excel">
                    <i class="fas fa-file-excel"></i>
                    <div>
                        <strong>Excel (.xlsx)</strong>
                        <span>Best for data analysis</span>
                    </div>
                </label>
            </div>
            <div class="export-option">
                <input type="radio" name="exportType" value="csv" id="csv">
                <label for="csv">
                    <i class="fas fa-file-csv"></i>
                    <div>
                        <strong>CSV (.csv)</strong>
                        <span>Simple text format</span>
                    </div>
                </label>
            </div>
            <div class="export-option">
                <input type="radio" name="exportType" value="pdf" id="pdf">
                <label for="csv">
                    <i class="fas fa-file-pdf"></i>
                    <div>
                        <strong>PDF (.pdf)</strong>
                        <span>Printable report</span>
                    </div>
                </label>
            </div>
        </div>
        <div class="export-filters">
            <h4>Export Filters</h4>
            <div class="filter-checkboxes">
                <label><input type="checkbox" checked> Current Location</label>
                <label><input type="checkbox" checked> Status</label>
                <label><input type="checkbox" checked> Activity</label>
                <label><input type="checkbox" checked> Last Update</label>
                <label><input type="checkbox" checked> Battery Level</label>
            </div>
        </div>
    `, 'Export', 'exportTrackingData');
    
    document.body.appendChild(exportModal);
}

function exportTrackingData() {
    showNotification('Exporting data...', 'info');
    setTimeout(() => {
        showNotification('Data exported successfully', 'success');
        closeModal();
    }, 2000);
}

// Communication Functions
function sendMessage() {
    const form = document.getElementById('messageForm');
    const recipient = form.querySelector('select').value;
    const messageType = form.querySelectorAll('select')[1].value;
    const message = form.querySelector('textarea').value;
    
    if (!recipient || !messageType || !message) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    showNotification(`Message sent to ${getOfficerName(recipient)}`, 'success');
    closeModal();
    form.reset();
}

function messageOfficer(officerId) {
    // Navigate to the dedicated messaging screen
    window.location.href = `officer-message.html?id=${officerId}`;
}

function callOfficer(officerId) {
    const officerName = getOfficerName(officerId);
    const callModal = createModal(`Call ${officerName}`, `
        <div class="call-info">
            <div class="call-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="call-details">
                <h3>${officerName}</h3>
                <p>Field Officer - ${officerId}</p>
                <div class="call-status">
                    <span class="status-badge status-active">Available</span>
                </div>
            </div>
        </div>
        <div class="call-actions">
            <button class="btn btn-success btn-lg" onclick="initiateCall('${officerId}')">
                <i class="fas fa-phone"></i>
                Call Now
            </button>
            <button class="btn btn-outline" onclick="scheduleCall('${officerId}')">
                <i class="fas fa-clock"></i>
                Schedule Call
            </button>
        </div>
    `, 'Close', 'closeModal');
    
    document.body.appendChild(callModal);
}

function initiateCall(officerId) {
    showNotification('Initiating call...', 'info');
    setTimeout(() => {
        showNotification('Call connected', 'success');
    }, 2000);
}

function scheduleCall(officerId) {
    const scheduleModal = createModal('Schedule Call', `
        <div class="schedule-form">
            <div class="form-group">
                <label class="form-label">Date</label>
                <input type="date" class="input" required>
            </div>
            <div class="form-group">
                <label class="form-label">Time</label>
                <input type="time" class="input" required>
            </div>
            <div class="form-group">
                <label class="form-label">Purpose</label>
                <textarea class="input" rows="3" placeholder="Call purpose..."></textarea>
            </div>
        </div>
    `, 'Schedule', 'confirmSchedule');
    
    document.body.appendChild(scheduleModal);
}

function confirmSchedule() {
    showNotification('Call scheduled successfully', 'success');
    closeModal();
}

// Tracking Functions
function trackOfficer(officerId) {
    // Navigate to the dedicated tracking screen
    window.location.href = `officer-track.html?id=${officerId}`;
}

function startLiveTracking(officerId) {
    showNotification('Live tracking started', 'success');
}

function viewRouteHistory(officerId) {
    const historyModal = createModal('Route History', `
        <div class="route-history">
            <div class="history-filters">
                <select class="input">
                    <option>Last 24 hours</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                </select>
            </div>
            <div class="history-timeline">
                <div class="timeline-item">
                    <div class="timeline-time">10:30 AM</div>
                    <div class="timeline-content">
                        <strong>Vehicle Inspection</strong>
                        <p>Mumbai Central, Maharashtra</p>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-time">10:15 AM</div>
                    <div class="timeline-content">
                        <strong>Traveling</strong>
                        <p>En route to inspection location</p>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-time">10:00 AM</div>
                    <div class="timeline-content">
                        <strong>Started Duty</strong>
                        <p>Office location</p>
                    </div>
                </div>
            </div>
        </div>
    `, 'Close', 'closeModal');
    
    document.body.appendChild(historyModal);
}

function viewHistory(officerId) {
    // Navigate to the dedicated history screen
    window.location.href = `officer-history.html?id=${officerId}`;
}

function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding content
    showNotification(`Switched to ${tabName} tab`, 'info');
}

// Utility Functions
function getOfficerName(officerId) {
    const officerNames = {
        'FO001': 'John Smith',
        'FO002': 'Sarah Jones',
        'FO003': 'Mike Wilson'
    };
    return officerNames[officerId] || 'Unknown Officer';
}

function createModal(title, content, primaryBtnText, primaryBtnAction) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3 class="modal-title">${title}</h3>
                <button class="modal-close" onclick="closeModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="${primaryBtnAction}()">${primaryBtnText}</button>
            </div>
        </div>
    `;
    return modal;
}

function createMessageModal() {
    const modal = document.createElement('div');
    modal.id = 'messageModal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3 class="modal-title">Send Message to Officer</h3>
                <button class="modal-close" onclick="closeModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="messageForm">
                    <div class="form-group">
                        <label class="form-label">Recipient</label>
                        <select class="input" required>
                            <option value="">Select Officer</option>
                            <option value="FO001">John Smith (FO001)</option>
                            <option value="FO002">Sarah Jones (FO002)</option>
                            <option value="FO003">Mike Wilson (FO003)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Message Type</label>
                        <select class="input" required>
                            <option value="">Select Type</option>
                            <option value="urgent">Urgent</option>
                            <option value="normal">Normal</option>
                            <option value="reminder">Reminder</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Message</label>
                        <textarea class="input" rows="4" placeholder="Enter your message..." required></textarea>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="sendDirectMessage()">Send Message</button>
            </div>
        </div>
    `;
    return modal;
}

function closeModal() {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
        modal.remove();
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Initialize tracking page
document.addEventListener('DOMContentLoaded', function() {
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            padding: 12px 16px;
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        }
        
        .notification-success {
            border-left: 4px solid #10b981;
        }
        
        .notification-error {
            border-left: 4px solid #ef4444;
        }
        
        .notification-warning {
            border-left: 4px solid #f59e0b;
        }
        
        .notification-info {
            border-left: 4px solid #3b82f6;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .notification-close {
            background: none;
            border: none;
            cursor: pointer;
            color: #6b7280;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .map-content {
            height: 100%;
            position: relative;
        }
        
        .map-view {
            height: 400px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 8px;
            position: relative;
            overflow: hidden;
        }
        
        .map-controls-overlay {
            position: absolute;
            top: 10px;
            right: 10px;
            display: flex;
            flex-direction: column;
            gap: 5px;
        }
        
        .map-control-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: none;
            background: white;
            color: #374151;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .officer-marker {
            position: absolute;
            cursor: pointer;
        }
        
        .marker-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 16px;
        }
        
        .marker-icon.online {
            background: #10b981;
        }
        
        .marker-icon.offline {
            background: #6b7280;
        }
        
        .marker-info {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            padding: 8px 12px;
            border-radius: 6px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            white-space: nowrap;
            display: none;
        }
        
        .officer-marker:hover .marker-info {
            display: block;
        }
        
        .heatmap-mode {
            background: linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%);
        }
        
        .fullscreen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 1000;
            background: white;
        }
        
        .export-options {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 20px;
        }
        
        .export-option {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            cursor: pointer;
        }
        
        .export-option:hover {
            background: #f9fafb;
        }
        
        .export-option input[type="radio"] {
            margin: 0;
        }
        
        .export-option label {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
            flex: 1;
        }
        
        .export-option i {
            font-size: 24px;
            color: #6b7280;
        }
        
        .export-filters {
            border-top: 1px solid #e5e7eb;
            padding-top: 20px;
        }
        
        .filter-checkboxes {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 12px;
        }
        
        .filter-checkboxes label {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
        }
        
        .call-info {
            text-align: center;
            margin-bottom: 24px;
        }
        
        .call-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: #f3f4f6;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 16px;
            font-size: 32px;
            color: #6b7280;
        }
        
        .call-actions {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .tracking-view {
            max-width: 600px;
        }
        
        .tracking-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .mini-map {
            height: 200px;
            background: #f3f4f6;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
        }
        
        .tracking-details {
            margin-bottom: 20px;
        }
        
        .detail-item {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #f3f4f6;
        }
        
        .detail-label {
            font-weight: 500;
            color: #6b7280;
        }
        
        .tracking-actions {
            display: flex;
            gap: 12px;
        }
        
        .route-history {
            max-width: 500px;
        }
        
        .history-filters {
            margin-bottom: 20px;
        }
        
        .history-timeline {
            border-left: 2px solid #e5e7eb;
            padding-left: 20px;
        }
        
        .timeline-item {
            position: relative;
            margin-bottom: 20px;
        }
        
        .timeline-item::before {
            content: '';
            position: absolute;
            left: -26px;
            top: 0;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #3b82f6;
        }
        
        .timeline-time {
            font-weight: 500;
            color: #6b7280;
            margin-bottom: 4px;
        }
        
        .timeline-content strong {
            display: block;
            margin-bottom: 4px;
        }
        
        .timeline-content p {
            color: #6b7280;
            margin: 0;
        }
        
        .activity-history {
            max-width: 600px;
        }
        
        .history-tabs {
            display: flex;
            border-bottom: 1px solid #e5e7eb;
            margin-bottom: 20px;
        }
        
        .tab-btn {
            padding: 12px 20px;
            border: none;
            background: none;
            cursor: pointer;
            border-bottom: 2px solid transparent;
        }
        
        .tab-btn.active {
            border-bottom-color: #3b82f6;
            color: #3b82f6;
        }
        
        .activity-list {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
        
        .activity-item {
            display: flex;
            gap: 16px;
            padding: 16px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
        }
        
        .activity-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #f3f4f6;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #6b7280;
        }
        
        .activity-details h4 {
            margin: 0 0 4px 0;
        }
        
        .activity-details p {
            margin: 0 0 4px 0;
            color: #6b7280;
        }
        
        .activity-time {
            font-size: 12px;
            color: #9ca3af;
        }
        
        .schedule-form {
            max-width: 400px;
        }
    `;
    document.head.appendChild(style);
}); 