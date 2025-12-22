// Agencies Management JavaScript

// Modal Functions
function showCreateAgencyModal() {
    const modal = document.getElementById('createAgencyModal');
    modal.classList.add('show');
    modal.classList.add('active');
}

function showPerformanceModal() {
    const modal = document.getElementById('performanceModal');
    modal.classList.add('show');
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
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Agency Management Functions
function createAgency() {
    const form = document.getElementById('createAgencyForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating agency with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Agency created successfully!', 'success');
    
    // Close modal
    closeModal('createAgencyModal');
    
    // Refresh table
    refreshTable();
}

function viewAgency(agencyId) {
    console.log('Viewing agency:', agencyId);
    // Navigate to agency details page
    window.location.href = `agency-details.html?id=${agencyId}`;
}

function editAgency(agencyId) {
    console.log('Editing agency:', agencyId);
    // Navigate to edit agency page
    window.location.href = `edit-agency.html?id=${agencyId}`;
}

function manageOfficers(agencyId) {
    console.log('Managing officers for agency:', agencyId);
    // Navigate to field officers management page
    window.location.href = `agency-officers.html?id=${agencyId}`;
}

function deleteAgency(agencyId) {
    if (confirm('Are you sure you want to delete this agency?')) {
        console.log('Deleting agency:', agencyId);
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Agency deleted successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function applyFilters() {
    const status = document.querySelector('select[value=""]').value;
    const performance = document.querySelectorAll('select')[1].value;
    const location = document.querySelectorAll('select')[2].value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    console.log('Applying filters:', { status, performance, location, startDate, endDate });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function exportAgencies() {
    console.log('Exporting agencies...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Agencies exported successfully!', 'success');
    }, 2000);
}

function refreshTable() {
    console.log('Refreshing table...');
    
    // Simulate table refresh
    setTimeout(() => {
        showNotification('Table refreshed!', 'success');
    }, 1000);
}

function downloadPerformanceReport() {
    console.log('Downloading performance report...');
    
    // Create sample report data
    const reportData = {
        title: 'Agency Performance Report',
        date: new Date().toLocaleDateString(),
        agencies: [
            { name: 'Premium Assessors', rating: 4.9, responseTime: '1.8h', completionRate: '96%' },
            { name: 'ABC Agency', rating: 4.8, responseTime: '2.1h', completionRate: '94%' },
            { name: 'XYZ Valuers', rating: 4.2, responseTime: '2.8h', completionRate: '92%' }
        ]
    };
    
    // Convert to CSV
    const csvContent = [
        ['Agency Name', 'Rating', 'Response Time', 'Completion Rate'],
        ...reportData.agencies.map(agency => [
            agency.name,
            agency.rating,
            agency.responseTime,
            agency.completionRate
        ])
    ].map(row => row.join(',')).join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agency_performance_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Performance report downloaded successfully!', 'success');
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