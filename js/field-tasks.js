// Field Officer Tasks JavaScript

let currentFilter = 'all';
let currentSort = 'date';

// Task Filtering
function filterTasks(filter) {
    currentFilter = filter;
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter tasks
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        let show = false;
        
        switch(filter) {
            case 'all':
                show = true;
                break;
            case 'pending':
                show = card.classList.contains('pending-task');
                break;
            case 'in-progress':
                show = card.classList.contains('active-task');
                break;
            case 'completed':
                show = card.classList.contains('completed-task');
                break;
        }
        
        card.style.display = show ? 'block' : 'none';
    });
    
    // Update counts
    updateTaskCounts();
}

// Task Sorting
function sortTasks(sortBy) {
    currentSort = sortBy;
    const tasksContainer = document.querySelector('.tasks-container');
    const taskCards = Array.from(tasksContainer.querySelectorAll('.task-card'));
    
    taskCards.sort((a, b) => {
        switch(sortBy) {
            case 'date':
                return getTaskDate(b) - getTaskDate(a);
            case 'priority':
                return getPriorityValue(b) - getPriorityValue(a);
            case 'location':
                return getLocation(a).localeCompare(getLocation(b));
            default:
                return 0;
        }
    });
    
    // Reorder tasks in DOM
    taskCards.forEach(card => {
        tasksContainer.appendChild(card);
    });
}

// Helper functions for sorting
function getTaskDate(taskCard) {
    const dateText = taskCard.querySelector('.detail-item span')?.textContent;
    if (dateText?.includes('Started:')) {
        return new Date().getTime() - (2 * 60 * 60 * 1000); // 2 hours ago
    } else if (dateText?.includes('Scheduled:')) {
        return new Date().getTime();
    } else if (dateText?.includes('Completed:')) {
        return new Date().getTime() - (2 * 60 * 60 * 1000); // 2 hours ago
    }
    return new Date().getTime();
}

function getPriorityValue(taskCard) {
    if (taskCard.querySelector('.task-priority.high')) return 3;
    if (taskCard.querySelector('.task-priority.normal')) return 2;
    return 1;
}

function getLocation(taskCard) {
    const locationElement = taskCard.querySelector('.detail-item span');
    return locationElement?.textContent || '';
}

// Task Actions
function startTask(taskId) {
    console.log('Starting task:', taskId);
    
    // Show confirmation
    if (confirm('Are you sure you want to start this task?')) {
        // Navigate to data collection page
        window.location.href = `data-collection.html?task=${taskId}`;
    }
}

function viewTaskDetails(taskId) {
    console.log('Viewing task details:', taskId);
    
    // Create modal or navigate to details page
    const taskData = getTaskData(taskId);
    showTaskDetailsModal(taskData);
}

function contactOwner(taskId) {
    console.log('Contacting owner for task:', taskId);
    
    const taskData = getTaskData(taskId);
    const phoneNumber = taskData.phone;
    
    if (phoneNumber) {
        // Try to make phone call
        if (confirm(`Call ${taskData.owner} at ${phoneNumber}?`)) {
            window.location.href = `tel:${phoneNumber}`;
        }
    } else {
        alert('Phone number not available');
    }
}

function rescheduleTask(taskId) {
    console.log('Rescheduling task:', taskId);
    
    // Show reschedule modal
    showRescheduleModal(taskId);
}

function downloadReport(taskId) {
    console.log('Downloading report for task:', taskId);
    
    // Simulate report download
    showNotification('Report download started...', 'info');
    
    setTimeout(() => {
        // Create dummy report content
        const reportContent = `Vehicle Valuation Report\nTask ID: ${taskId}\nDate: ${new Date().toLocaleDateString()}\n\nVehicle Details:\n- Make: Honda\n- Model: City\n- Year: 2020\n- Registration: MH01AB1234\n\nValuation: ₹8,50,000\n\nAssessment completed by: John Smith`;
        
        // Create download link
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `valuation_report_${taskId}.txt`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        showNotification('Report downloaded successfully!', 'success');
    }, 2000);
}

function loadMoreTasks() {
    console.log('Loading more tasks...');
    
    // Show loading state
    const loadMoreBtn = document.querySelector('.load-more button');
    const originalText = loadMoreBtn.innerHTML;
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    loadMoreBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Add more task cards here
        const tasksContainer = document.querySelector('.tasks-container');
        
        // Create additional task cards
        const additionalTasks = [
            {
                id: 'REQ005',
                title: 'Mahindra XUV500 2018',
                type: 're-finance',
                location: 'Nashik, Maharashtra',
                owner: 'Mr. Deepak Verma',
                status: 'pending',
                priority: 'normal'
            },
            {
                id: 'REQ006',
                title: 'Ford EcoSport 2019',
                type: 'repo',
                location: 'Aurangabad, Maharashtra',
                owner: 'Mrs. Kavita Singh',
                status: 'completed',
                priority: 'high'
            }
        ];
        
        additionalTasks.forEach(task => {
            const taskCard = createTaskCard(task);
            tasksContainer.appendChild(taskCard);
        });
        
        // Reset button
        loadMoreBtn.innerHTML = originalText;
        loadMoreBtn.disabled = false;
        
        showNotification('More tasks loaded!', 'success');
        updateTaskCounts();
    }, 1500);
}

// Helper Functions
function getTaskData(taskId) {
    // Mock task data - in real app, this would come from API
    const taskDataMap = {
        'REQ001': {
            owner: 'Mr. Rajesh Kumar',
            phone: '+91 98765 43210',
            location: 'Mumbai, Maharashtra',
            vehicle: 'Honda City 2020'
        },
        'REQ002': {
            owner: 'Mr. Suresh Kumar',
            phone: '+91 98765 43211',
            location: 'Pune, Maharashtra',
            vehicle: 'Toyota Innova 2019'
        },
        'REQ003': {
            owner: 'Mrs. Priya Sharma',
            phone: '+91 98765 43212',
            location: 'Nagpur, Maharashtra',
            vehicle: 'Maruti Swift 2021'
        },
        'REQ004': {
            owner: 'Mr. Amit Patel',
            phone: '+91 98765 43213',
            location: 'Thane, Maharashtra',
            vehicle: 'Hyundai i20 2020'
        }
    };
    
    return taskDataMap[taskId] || {};
}

function createTaskCard(taskData) {
    const card = document.createElement('div');
    card.className = `task-card ${taskData.status}-task`;
    card.innerHTML = `
        <div class="task-header">
            <div class="task-title">
                <h3>${taskData.title} - ${taskData.id}</h3>
                <span class="task-type ${taskData.type}">${taskData.type.toUpperCase()}</span>
            </div>
            <div class="task-priority ${taskData.priority}">
                <i class="fas fa-${taskData.priority === 'high' ? 'exclamation-triangle' : 'circle'}"></i>
                <span>${taskData.priority.charAt(0).toUpperCase() + taskData.priority.slice(1)} Priority</span>
            </div>
        </div>
        
        <div class="task-details">
            <div class="detail-row">
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${taskData.location}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-user"></i>
                    <span>Owner: ${taskData.owner}</span>
                </div>
            </div>
        </div>
        
        <div class="task-actions">
            <button class="btn-primary" onclick="startTask('${taskData.id}')">
                <i class="fas fa-play"></i>
                Start Task
            </button>
            <button class="btn-secondary" onclick="viewTaskDetails('${taskData.id}')">
                <i class="fas fa-eye"></i>
                View Details
            </button>
        </div>
    `;
    
    return card;
}

function updateTaskCounts() {
    const counts = {
        all: document.querySelectorAll('.task-card').length,
        pending: document.querySelectorAll('.task-card.pending-task').length,
        'in-progress': document.querySelectorAll('.task-card.active-task').length,
        completed: document.querySelectorAll('.task-card.completed-task').length
    };
    
    // Update count displays
    document.querySelectorAll('.filter-tab .count').forEach((countElement, index) => {
        const filter = ['all', 'pending', 'in-progress', 'completed'][index];
        countElement.textContent = counts[filter];
    });
}

// Modal Functions
function showTaskDetailsModal(taskData) {
    // Create and show modal with task details
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Task Details</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="task-details-modal">
                    <div class="detail-group">
                        <label>Vehicle:</label>
                        <span>${taskData.vehicle}</span>
                    </div>
                    <div class="detail-group">
                        <label>Owner:</label>
                        <span>${taskData.owner}</span>
                    </div>
                    <div class="detail-group">
                        <label>Location:</label>
                        <span>${taskData.location}</span>
                    </div>
                    <div class="detail-group">
                        <label>Phone:</label>
                        <span>${taskData.phone}</span>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="this.closest('.modal').remove()">Close</button>
                <button class="btn-primary" onclick="contactOwner('${taskData.id}')">
                    <i class="fas fa-phone"></i>
                    Contact Owner
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function showRescheduleModal(taskId) {
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Reschedule Task</h2>
                <button class="close-modal" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="rescheduleForm">
                    <div class="form-group">
                        <label>New Date:</label>
                        <input type="date" required>
                    </div>
                    <div class="form-group">
                        <label>New Time:</label>
                        <input type="time" required>
                    </div>
                    <div class="form-group">
                        <label>Reason:</label>
                        <textarea placeholder="Reason for rescheduling..."></textarea>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="this.closest('.modal').remove()">Cancel</button>
                <button class="btn-primary" onclick="submitReschedule('${taskId}')">Reschedule</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function submitReschedule(taskId) {
    const form = document.getElementById('rescheduleForm');
    const formData = new FormData(form);
    
    console.log('Rescheduling task:', taskId, Object.fromEntries(formData));
    
    showNotification('Task rescheduled successfully!', 'success');
    document.querySelector('.modal').remove();
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Use the notification function from main.js if available
    if (window.VehicleValuationSystem && window.VehicleValuationSystem.showNotification) {
        window.VehicleValuationSystem.showNotification(message, type);
    } else {
        // Fallback notification
        alert(message);
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateTaskCounts();
    
    // Add click outside modal to close
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.remove();
        }
    });
}); 