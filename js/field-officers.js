// Field Officers JavaScript Functions

// View Officer Function
function viewOfficer(officerId) {
    // Redirect to view page with officer ID
    window.location.href = `view-field-officer.html?id=${officerId}`;
}

// Edit Officer Function
function editOfficer(officerId) {
    // Redirect to edit page with officer ID
    window.location.href = `edit-field-officer.html?id=${officerId}`;
}

// Track Officer Function
function trackOfficer(officerId) {
    // Redirect to tracking page with officer ID
    window.location.href = `tracking.html?officer=${officerId}`;
}

// Delete Officer Function
function deleteOfficer(officerId) {
    if (confirm('Are you sure you want to delete this field officer? This action cannot be undone.')) {
        // Show loading state
        showNotification('Deleting officer...', 'info');
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Field officer deleted successfully!', 'success');
            // Remove the row from table or refresh the page
            location.reload();
        }, 2000);
    }
}

// Add Officer Modal Functions
function openAddModal() {
    const modal = document.getElementById('officerModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Field Officer';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('officerModal');
    modal.classList.remove('active');
    // Reset form
    document.getElementById('officerForm').reset();
}

function saveOfficer() {
    // Show loading state
    showNotification('Saving officer...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Field officer saved successfully!', 'success');
        closeModal();
        // Refresh the page or update the table
        location.reload();
    }, 2000);
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('areaFilter').value = '';
    document.getElementById('experienceFilter').value = '';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    
    showNotification('Filters cleared!', 'info');
}

// Export Function
function exportData() {
    showNotification('Exporting data...', 'info');
    
    setTimeout(() => {
        showNotification('Data exported successfully!', 'success');
    }, 2000);
}

// Notification Function
function showNotification(message, type) {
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
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Select All Function
document.addEventListener('DOMContentLoaded', function() {
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.checkbox-input');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
}); 