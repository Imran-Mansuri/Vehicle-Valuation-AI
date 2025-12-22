// Service Areas JavaScript Functions

// View Service Area Function
function viewServiceArea(areaId) {
    // Redirect to view page with area ID
    window.location.href = `view-service-area.html?id=${areaId}`;
}

// Edit Service Area Function
function editServiceArea(areaId) {
    // Redirect to edit page with area ID
    window.location.href = `edit-service-area.html?id=${areaId}`;
}

// View Map Function
function viewMap(areaId) {
    showNotification('Opening map view...', 'info');
    
    setTimeout(() => {
        showNotification('Map view opened!', 'success');
    }, 1000);
}

// Delete Service Area Function
function deleteServiceArea(areaId) {
    if (confirm('Are you sure you want to delete this service area? This action cannot be undone.')) {
        showNotification('Deleting service area...', 'info');
        
        setTimeout(() => {
            showNotification('Service area deleted successfully!', 'success');
            location.reload();
        }, 2000);
    }
}

// Add Service Area Modal Functions
function openAddModal() {
    const modal = document.getElementById('areaModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Service Area';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('areaModal');
    modal.classList.remove('active');
    document.getElementById('areaForm').reset();
}

function saveServiceArea() {
    showNotification('Saving service area...', 'info');
    
    setTimeout(() => {
        showNotification('Service area saved successfully!', 'success');
        closeModal();
        location.reload();
    }, 2000);
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('cityFilter').value = '';
    document.getElementById('officerFilter').value = '';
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
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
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