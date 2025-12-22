// Agreements JavaScript Functions

// View Agreement Function
function viewAgreement(agreementId) {
    // Redirect to view page with agreement ID
    window.location.href = `view-agreement.html?id=${agreementId}`;
}

// Edit Agreement Function
function editAgreement(agreementId) {
    // Redirect to edit page with agreement ID
    window.location.href = `edit-agreement.html?id=${agreementId}`;
}

// Download Agreement Function
function downloadAgreement(agreementId) {
    showNotification('Downloading agreement...', 'info');
    
    setTimeout(() => {
        showNotification('Agreement downloaded successfully!', 'success');
    }, 2000);
}

// Delete Agreement Function
function deleteAgreement(agreementId) {
    if (confirm('Are you sure you want to delete this agreement? This action cannot be undone.')) {
        showNotification('Deleting agreement...', 'info');
        
        setTimeout(() => {
            showNotification('Agreement deleted successfully!', 'success');
            location.reload();
        }, 2000);
    }
}

// Add Agreement Modal Functions
function openAddModal() {
    const modal = document.getElementById('agreementModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Agreement';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('agreementModal');
    if (modal) {
        modal.classList.remove('show');
        modal.classList.remove('active');
    }
    document.getElementById('agreementForm').reset();
}

function saveAgreement() {
    showNotification('Saving agreement...', 'info');
    
    setTimeout(() => {
        showNotification('Agreement saved successfully!', 'success');
        closeModal();
        location.reload();
    }, 2000);
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('clientFilter').value = '';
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