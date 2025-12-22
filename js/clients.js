// Clients Management JavaScript

// Modal Functions
function showCreateClientModal() {
    const modal = document.getElementById('createClientModal');
    modal.classList.add('active');
}

function showBulkImportModal() {
    const modal = document.getElementById('bulkImportModal');
    modal.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.classList.remove('active');
    }
});

// Client Management Functions
function createClient() {
    const form = document.getElementById('createClientForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating client with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Client created successfully!', 'success');
    
    // Close modal
    closeModal('createClientModal');
    
    // Refresh table
    refreshTable();
}

function importClients() {
    const fileInput = document.getElementById('bulkImportFile');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Please select a file to upload', 'error');
        return;
    }
    
    // Simulate file processing
    console.log('Processing bulk import:', file.name);
    
    // Show success message
    showNotification('Bulk import completed successfully!', 'success');
    
    // Close modal
    closeModal('bulkImportModal');
    
    // Refresh table
    refreshTable();
}

function downloadClientTemplate() {
    // Create a sample template
    const template = [
        ['Client Name', 'Client Type', 'Contact Person', 'Email', 'Phone', 'Address', 'City', 'State', 'GST Number', 'PAN Number', 'Status', 'Notes'],
        ['ABC Motors', 'Dealer', 'Mr. Rajesh Kumar', 'abc@motors.com', '+91 98765 43210', '123 Main St', 'Mumbai', 'Maharashtra', 'GST123456789', 'ABCDE1234F', 'Active', 'Sample data']
    ];
    
    // Convert to CSV
    const csvContent = template.map(row => row.join(',')).join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'client_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Template downloaded successfully!', 'success');
}

// Table Functions
function viewClient(clientId) {
    console.log('Viewing client:', clientId);
    // Navigate to client details page
    window.location.href = `view-client.html?id=${clientId}`;
}

function editClient(clientId) {
    console.log('Editing client:', clientId);
    // Navigate to edit client page
    window.location.href = `edit-client.html?id=${clientId}`;
}

function deleteClient(clientId) {
    if (confirm('Are you sure you want to delete this client?')) {
        console.log('Deleting client:', clientId);
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Client deleted successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function applyFilters() {
    const status = document.querySelectorAll('.filter-select')[0].value;
    const type = document.querySelectorAll('.filter-select')[1].value;
    const location = document.querySelectorAll('.filter-select')[2].value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    console.log('Applying filters:', { status, type, location, startDate, endDate });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function clearFilters() {
    // Clear all filter inputs
    const selects = document.querySelectorAll('.filter-select');
    const dates = document.querySelectorAll('.filter-date');
    
    selects.forEach(select => {
        select.value = '';
    });
    
    dates.forEach(date => {
        date.value = '';
    });
    
    showNotification('Filters cleared!', 'info');
    refreshTable();
}

function exportClients() {
    console.log('Exporting clients...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Clients exported successfully!', 'success');
    }, 2000);
}

function refreshTable() {
    console.log('Refreshing table...');
    
    // Simulate table refresh
    setTimeout(() => {
        showNotification('Table refreshed!', 'success');
    }, 1000);
}

// Pagination Functions
function previousPage() {
    console.log('Previous page');
    // Implement pagination logic
    showNotification('Navigating to previous page', 'info');
}

function nextPage() {
    console.log('Next page');
    // Implement pagination logic
    showNotification('Navigating to next page', 'info');
}

// Select All Functionality
document.addEventListener('DOMContentLoaded', function() {
    const selectAllCheckbox = document.getElementById('selectAll');
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');
    
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
    
    // Update select all when individual checkboxes change
    rowCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const allChecked = Array.from(rowCheckboxes).every(cb => cb.checked);
            const anyChecked = Array.from(rowCheckboxes).some(cb => cb.checked);
            
            if (selectAllCheckbox) {
                selectAllCheckbox.checked = allChecked;
                selectAllCheckbox.indeterminate = anyChecked && !allChecked;
            }
        });
    });
});

// File Upload Handling
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('bulkImportFile');
    const uploadArea = document.querySelector('.upload-area');
    
    if (fileInput && uploadArea) {
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            uploadArea.style.borderColor = '#d1d5db';
            uploadArea.style.backgroundColor = 'rgba(249, 250, 251, 0.5)';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            uploadArea.style.borderColor = '#d1d5db';
            uploadArea.style.backgroundColor = 'rgba(249, 250, 251, 0.5)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                showNotification('File selected: ' + files[0].name, 'success');
            }
        });
        
        // File input change
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                showNotification('File selected: ' + this.files[0].name, 'success');
            }
        });
    }
});

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('.data-table tbody tr');
            
            tableRows.forEach(row => {
                const clientName = row.querySelector('.client-name')?.textContent.toLowerCase() || '';
                const clientEmail = row.querySelector('.client-email')?.textContent.toLowerCase() || '';
                const contactName = row.querySelector('.contact-name')?.textContent.toLowerCase() || '';
                const location = row.querySelector('.location-text')?.textContent.toLowerCase() || '';
                
                const matches = clientName.includes(query) || 
                              clientEmail.includes(query) || 
                              contactName.includes(query) || 
                              location.includes(query);
                
                row.style.display = matches ? '' : 'none';
            });
        });
    }
});

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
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

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
} 