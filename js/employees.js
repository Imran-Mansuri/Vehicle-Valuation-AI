// Employees Management JavaScript

// Modal Functions
function showCreateEmployeeModal() {
    const modal = document.getElementById('createEmployeeModal');
    modal.classList.add('show');
}

function showBulkImportModal() {
    const modal = document.getElementById('bulkImportModal');
    modal.classList.add('show');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Employee Management Functions
function createEmployee() {
    const form = document.getElementById('createEmployeeForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating employee with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Employee created successfully!', 'success');
    
    // Close modal
    closeModal('createEmployeeModal');
    
    // Refresh table
    refreshTable();
}

function importEmployees() {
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

function downloadEmployeeTemplate() {
    // Create a sample template
    const template = [
        ['First Name', 'Last Name', 'Email', 'Phone', 'Role', 'Department', 'Location', 'Joining Date', 'Status'],
        ['Rajesh', 'Kumar', 'rajesh.kumar@company.com', '+91 98765 43210', 'Field Officer', 'Operations', 'Mumbai', '2024-01-15', 'Active']
    ];
    
    // Convert to CSV
    const csvContent = template.map(row => row.join(',')).join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employee_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Template downloaded successfully!', 'success');
}

// Table Functions
function viewEmployee(employeeId) {
    console.log('Viewing employee:', employeeId);
    // Navigate to employee details page
    window.location.href = `view-employee.html?id=${employeeId}`;
}

function editEmployee(employeeId) {
    console.log('Editing employee:', employeeId);
    // Navigate to edit employee page
    window.location.href = `edit-employee.html?id=${employeeId}`;
}

function assignRole(employeeId) {
    // Redirect to assign-role.html with the employee ID as a query parameter
    window.location.href = `assign-role.html?id=${employeeId}`;
}

function deleteEmployee(employeeId) {
    if (confirm('Are you sure you want to delete this employee?')) {
        console.log('Deleting employee:', employeeId);
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Employee deleted successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function applyFilters() {
    const role = document.querySelector('select[value=""]').value;
    const status = document.querySelectorAll('select')[1].value;
    const department = document.querySelectorAll('select')[2].value;
    const location = document.querySelectorAll('select')[3].value;
    
    console.log('Applying filters:', { role, status, department, location });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function exportEmployees() {
    console.log('Exporting employees...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Employees exported successfully!', 'success');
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
}

function nextPage() {
    console.log('Next page');
    // Implement pagination logic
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
            uploadArea.style.borderColor = '#3b82f6';
            uploadArea.style.backgroundColor = '#f0f9ff';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            uploadArea.style.borderColor = '#d1d5db';
            uploadArea.style.backgroundColor = 'transparent';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            uploadArea.style.borderColor = '#d1d5db';
            uploadArea.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                showNotification('File uploaded successfully!', 'success');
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

// Performance Rating Display
document.addEventListener('DOMContentLoaded', function() {
    const ratingStars = document.querySelectorAll('.rating-stars');
    
    ratingStars.forEach(starContainer => {
        const rating = parseFloat(starContainer.nextElementSibling.textContent);
        const stars = starContainer.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            if (index < Math.floor(rating)) {
                star.classList.remove('far');
                star.classList.add('fas');
            } else if (index === Math.floor(rating) && rating % 1 !== 0) {
                star.classList.remove('far');
                star.classList.add('fas');
                star.style.opacity = '0.5';
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
            }
        });
    });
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