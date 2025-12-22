// Gate Passes Management JavaScript

// Modal Functions
function showCreatePassModal() {
    const modal = document.getElementById('createPassModal');
    modal.classList.add('show');
}

function showBulkApprovalModal() {
    const modal = document.getElementById('bulkApprovalModal');
    modal.classList.add('show');
    updateSelectedCount();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        modal.classList.remove('active');
        modal.style.display = '';
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Gate Pass Management Functions
function createPass() {
    const form = document.getElementById('createPassForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating gate pass with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Gate pass created successfully!', 'success');
    
    // Close modal
    closeModal('createPassModal');
    
    // Refresh table
    refreshTable();
}

function viewPass(passId) {
    console.log('Viewing gate pass:', passId);
    // Navigate to gate pass details page
    window.location.href = `gate-pass-details.html?id=${passId}`;
}

function editPass(passId) {
    console.log('Editing gate pass:', passId);
    // Navigate to edit gate pass page
    window.location.href = `edit-gate-pass.html?id=${passId}`;
}

function downloadPass(passId) {
    console.log('Downloading gate pass:', passId);
    
    // Simulate pass generation and download
    setTimeout(() => {
        showNotification('Gate pass downloaded successfully!', 'success');
        
        // Create sample pass data
        const passData = {
            id: passId,
            name: 'Rajesh Kumar',
            organization: 'ABC Agency',
            type: 'Field Officer',
            location: 'Mumbai, Maharashtra',
            validFrom: '2024-01-15',
            validUntil: '2024-12-31',
            status: 'Active'
        };
        
        // Convert to PDF-like format (simplified as text)
        const passContent = `
GATE PASS
=========
ID: ${passData.id}
Name: ${passData.name}
Organization: ${passData.organization}
Type: ${passData.type}
Location: ${passData.location}
Valid From: ${passData.validFrom}
Valid Until: ${passData.validUntil}
Status: ${passData.status}
        `.trim();
        
        // Create download link
        const blob = new Blob([passContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gate_pass_${passId}.txt`;
        a.click();
        window.URL.revokeObjectURL(url);
    }, 2000);
}

function approvePass(passId) {
    console.log('Approving gate pass:', passId);
    
    // Simulate approval process
    setTimeout(() => {
        showNotification('Gate pass approved successfully!', 'success');
        refreshTable();
    }, 1000);
}

function rejectPass(passId) {
    if (confirm('Are you sure you want to reject this gate pass?')) {
        console.log('Rejecting gate pass:', passId);
        
        // Simulate rejection process
        setTimeout(() => {
            showNotification('Gate pass rejected successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function revokePass(passId) {
    if (confirm('Are you sure you want to revoke this gate pass?')) {
        console.log('Revoking gate pass:', passId);
        
        // Simulate revocation process
        setTimeout(() => {
            showNotification('Gate pass revoked successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function renewPass(passId) {
    console.log('Renewing gate pass:', passId);
    
    // Show renewal modal or navigate to renewal page
    showNotification('Redirecting to pass renewal...', 'info');
    setTimeout(() => {
        window.location.href = `renew-gate-pass.html?id=${passId}`;
    }, 1500);
}

function deletePass(passId) {
    if (confirm('Are you sure you want to delete this gate pass?')) {
        console.log('Deleting gate pass:', passId);
        
        // Simulate deletion process
        setTimeout(() => {
            showNotification('Gate pass deleted successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

// Bulk Operations
function updateSelectedCount() {
    const selectedCheckboxes = document.querySelectorAll('.row-checkbox:checked');
    const selectedCount = selectedCheckboxes.length;
    const selectedCountElement = document.getElementById('selectedCount');
    
    if (selectedCountElement) {
        selectedCountElement.textContent = selectedCount;
    }
    
    // Update select all checkbox state
    const selectAllCheckbox = document.getElementById('selectAll');
    const totalCheckboxes = document.querySelectorAll('.row-checkbox');
    
    if (selectedCount === 0) {
        selectAllCheckbox.indeterminate = false;
        selectAllCheckbox.checked = false;
    } else if (selectedCount === totalCheckboxes.length) {
        selectAllCheckbox.indeterminate = false;
        selectAllCheckbox.checked = true;
    } else {
        selectAllCheckbox.indeterminate = true;
        selectAllCheckbox.checked = false;
    }
}

function executeBulkAction() {
    const action = document.getElementById('bulkAction').value;
    const reason = document.getElementById('bulkReason').value;
    const selectedCheckboxes = document.querySelectorAll('.row-checkbox:checked');
    
    if (selectedCheckboxes.length === 0) {
        showNotification('Please select at least one gate pass', 'error');
        return;
    }
    
    const selectedIds = Array.from(selectedCheckboxes).map(cb => {
        const row = cb.closest('tr');
        return row.querySelector('td:nth-child(2)').textContent; // Pass ID column
    });
    
    console.log('Executing bulk action:', { action, reason, selectedIds });
    
    // Simulate bulk action
    setTimeout(() => {
        showNotification(`Bulk ${action} completed successfully!`, 'success');
        closeModal('bulkApprovalModal');
        refreshTable();
    }, 2000);
}

// Filter Functions
function applyFilters() {
    const status = document.querySelector('select[class*="filter-select"]').value;
    const passType = document.querySelectorAll('select[class*="filter-select"]')[1].value;
    const location = document.querySelectorAll('select[class*="filter-select"]')[2].value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    // Show notification
    showNotification('Filters applied successfully', 'success');
    
    // You can add more filter logic here
    console.log('Applied filters:', { status, passType, location, startDate, endDate });
}

function clearFilters() {
    // Reset select dropdowns
    const selects = document.querySelectorAll('select[class*="filter-select"]');
    selects.forEach(select => select.value = '');
    
    // Reset date inputs
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    
    // Show notification
    showNotification('All filters cleared', 'info');
}

// Table Functions
function toggleSelectAll() {
    const selectAllCheckbox = document.getElementById('selectAll');
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');
    
    rowCheckboxes.forEach(checkbox => {
        checkbox.checked = selectAllCheckbox.checked;
    });
    
    updateSelectedCount();
}

function exportPasses() {
    console.log('Exporting gate passes...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Gate passes exported successfully!', 'success');
        
        // Create sample export data
        const exportData = [
            ['Pass ID', 'Person Name', 'Organization', 'Pass Type', 'Location', 'Valid From', 'Valid Until', 'Status'],
            ['GP001', 'Rajesh Kumar', 'ABC Agency', 'Field Officer', 'Mumbai', '2024-01-15', '2024-12-31', 'Active'],
            ['GP002', 'Priya Sharma', 'XYZ Finance', 'Client', 'Pune', '2024-01-10', '2024-06-30', 'Pending'],
            ['GP003', 'Amit Patel', 'Security Services', 'Vendor', 'Nagpur', '2024-01-01', '2024-03-31', 'Expired']
        ];
        
        // Convert to CSV
        const csvContent = exportData.map(row => row.join(',')).join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gate_passes_export.csv';
        a.click();
        window.URL.revokeObjectURL(url);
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
    console.log('Going to previous page');
    showNotification('Loading previous page...', 'info');
}

function nextPage() {
    console.log('Going to next page');
    showNotification('Loading next page...', 'info');
}

function goToPage(pageNumber) {
    console.log('Going to page:', pageNumber);
    showNotification(`Loading page ${pageNumber}...`, 'info');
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
            updateSelectedCount();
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
            updateSelectedCount();
        });
    });
});

// Date Validation
document.addEventListener('DOMContentLoaded', function() {
    const validFromInput = document.querySelector('input[type="date"]');
    const validUntilInput = document.querySelectorAll('input[type="date"]')[1];
    
    if (validFromInput && validUntilInput) {
        validFromInput.addEventListener('change', function() {
            validUntilInput.min = this.value;
        });
        
        validUntilInput.addEventListener('change', function() {
            if (this.value < validFromInput.value) {
                showNotification('Valid Until date must be after Valid From date', 'error');
                this.value = '';
            }
        });
    }
});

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

// View Gate Pass Function
function viewGatePass(passId) {
    // Redirect to view page with pass ID
    window.location.href = `view-gate-pass.html?id=${passId}`;
}

// Edit Gate Pass Function
function editGatePass(passId) {
    // Redirect to edit page with pass ID
    window.location.href = `edit-gate-pass.html?id=${passId}`;
}

// Delete Gate Pass Function
function deleteGatePass(passId) {
    if (confirm('Are you sure you want to delete this gate pass? This action cannot be undone.')) {
        showNotification('Deleting gate pass...', 'info');
        
        setTimeout(() => {
            showNotification('Gate pass deleted successfully!', 'success');
            location.reload();
        }, 2000);
    }
}

// Add Gate Pass Modal Functions
function openAddModal() {
    const modal = document.getElementById('passModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Gate Pass';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('passModal');
    modal.classList.remove('active');
    document.getElementById('passForm').reset();
}

function saveGatePass() {
    showNotification('Saving gate pass...', 'info');
    
    setTimeout(() => {
        showNotification('Gate pass saved successfully!', 'success');
        closeModal();
        location.reload();
    }, 2000);
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('typeFilter').value = '';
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

// --- Generate Pass Modal Functions for gate-passes.html ---
function openGeneratePassModal() {
    const modal = document.getElementById('generatePassModal');
    if (modal) {
        modal.style.display = 'block';
        modal.classList.add('show');
    }
}

function generatePass() {
    const form = document.getElementById('generatePassForm');
    if (!form) return;
    const formData = new FormData(form);
    const passData = Object.fromEntries(formData.entries());
    // Simulate API call or data save
    console.log('Generating gate pass:', passData);
    showNotification('Gate pass generated successfully!', 'success');
    closeModal('generatePassModal');
    form.reset();
    // Optionally, refresh the table or add the new pass dynamically
    refreshTable && refreshTable();
} 