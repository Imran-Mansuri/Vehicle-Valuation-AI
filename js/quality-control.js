// Quality Control JavaScript

// Chart.js Configuration
let qualityChart;

// Modal Functions
function showQualityCheckModal() {
    const modal = document.getElementById('qualityCheckModal');
    modal.classList.add('show');
}

function showAuditModal() {
    const modal = document.getElementById('auditModal');
    modal.classList.add('show');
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

// Quality Check Functions
function createQualityCheck() {
    const form = document.getElementById('qualityCheckForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating quality check with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Quality check created successfully!', 'success');
    
    // Close modal
    closeModal('qualityCheckModal');
    
    // Refresh table
    refreshTable();
}

function viewQualityCheck(checkId) {
    console.log('Viewing quality check:', checkId);
    // Navigate to quality check details page
    window.location.href = `quality-check-details.html?id=${checkId}`;
}

// Dynamic view function that checks status and routes accordingly
function viewQualityCheckDynamic(checkId) {
    // Find the row containing this check ID and get its status
    const rows = document.querySelectorAll('tbody tr');
    let status = '';
    
    for (let row of rows) {
        const checkIdElement = row.querySelector('.check-id');
        if (checkIdElement && checkIdElement.textContent.trim() === checkId) {
            const statusElement = row.querySelector('.status-badge');
            if (statusElement) {
                status = statusElement.textContent.trim();
            }
            break;
        }
    }
    
    // Route to appropriate page based on status
    if (status === 'Passed') {
        window.location.href = `quality-check-details.html?id=${checkId}&status=passed`;
    } else if (status === 'Failed') {
        window.location.href = `quality-check-details.html?id=${checkId}&status=failed`;
    } else if (status === 'Pending') {
        window.location.href = `quality-check-details.html?id=${checkId}&status=pending`;
    } else if (status === 'Under Review') {
        window.location.href = `quality-check-details.html?id=${checkId}&status=under-review`;
    } else {
        // Default for other statuses
        window.location.href = `quality-check-details.html?id=${checkId}`;
    }
}

// Edit Quality Control Function - Updated to handle different status screens
function editQualityControl(requestId) {
    console.log('Editing quality control:', requestId);
    
    // Determine which edit screen to show based on request status
    const requestStatus = getRequestStatus(requestId);
    
    switch(requestStatus) {
        case 'pending':
            window.location.href = `edit-quality-control-pending.html?id=${requestId}`;
            break;
        case 'under-review':
            window.location.href = `edit-quality-control-under-review.html?id=${requestId}`;
            break;
        case 'approved':
            // For approved requests, redirect to view page since editing might not be allowed
            window.location.href = `view-quality-control-approved.html?id=${requestId}`;
            break;
        default:
            window.location.href = `edit-quality-control-pending.html?id=${requestId}`;
    }
}

// Dynamic edit function that checks status and routes accordingly
function editQualityCheckDynamic(checkId) {
    // Find the row containing this check ID and get its status
    const rows = document.querySelectorAll('tbody tr');
    let status = '';
    
    for (let row of rows) {
        const checkIdElement = row.querySelector('.check-id');
        if (checkIdElement && checkIdElement.textContent.trim() === checkId) {
            const statusElement = row.querySelector('.status-badge');
            if (statusElement) {
                status = statusElement.textContent.trim();
            }
            break;
        }
    }
    
    // Route to appropriate edit page based on status
    if (status === 'Passed') {
        // For passed checks, editing might be limited or not allowed
        window.location.href = `edit-quality-check.html?id=${checkId}&status=passed`;
    } else if (status === 'Failed') {
        window.location.href = `edit-quality-check.html?id=${checkId}&status=failed`;
    } else if (status === 'Pending') {
        window.location.href = `edit-quality-check.html?id=${checkId}&status=pending`;
    } else if (status === 'Under Review') {
        window.location.href = `edit-quality-check.html?id=${checkId}&status=under-review`;
    } else {
        // Default for other statuses
        window.location.href = `edit-quality-check.html?id=${checkId}`;
    }
}

function downloadReport(checkId) {
    console.log('Downloading report for check:', checkId);
    
    // Simulate report generation
    setTimeout(() => {
        showNotification('Quality check report downloaded successfully!', 'success');
    }, 2000);
}

function downloadAuditReport() {
    console.log('Downloading audit report...');
    
    // Create sample audit report data
    const reportData = {
        title: 'Quality Audit Report',
        date: new Date().toLocaleDateString(),
        overallScore: '98.2%',
        trends: [
            { metric: 'Documentation Quality', change: '+5%', status: 'positive' },
            { metric: 'Photo Quality', change: '+3%', status: 'positive' },
            { metric: 'Assessment Accuracy', change: '-1%', status: 'negative' }
        ],
        recommendations: [
            'Provide additional training for assessment accuracy',
            'Implement automated quality checks for documentation',
            'Review and update quality standards monthly'
        ]
    };
    
    // Convert to CSV
    const csvContent = [
        ['Metric', 'Change', 'Status'],
        ...reportData.trends.map(trend => [
            trend.metric,
            trend.change,
            trend.status
        ])
    ].map(row => row.join(',')).join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quality_audit_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Audit report downloaded successfully!', 'success');
}

// Table Functions
function applyFilters() {
    const status = document.querySelector('select[value=""]').value;
    const officer = document.querySelectorAll('select')[1].value;
    const checkType = document.querySelectorAll('select')[2].value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    console.log('Applying filters:', { status, officer, checkType, startDate, endDate });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function exportQualityData() {
    console.log('Exporting quality data...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Quality data exported successfully!', 'success');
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

// Chart Period Change
document.addEventListener('DOMContentLoaded', function() {
    const chartPeriod = document.querySelector('.chart-period');
    if (chartPeriod) {
        chartPeriod.addEventListener('change', function() {
            updateChart(this.value);
        });
    }
});

// Initialize Quality Chart
function initQualityChart() {
    const ctx = document.getElementById('qualityChart');
    if (!ctx) return;
    
    qualityChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan 1', 'Jan 2', 'Jan 3', 'Jan 4', 'Jan 5', 'Jan 6', 'Jan 7'],
            datasets: [
                {
                    label: 'Success Rate (%)',
                    data: [95, 96, 94, 97, 98, 96, 98],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Failed Checks',
                    data: [5, 4, 6, 3, 2, 4, 2],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Update Chart Data
function updateChart(period) {
    if (!qualityChart) return;
    
    // Simulate different data based on period
    let labels, successData, failedData;
    
    switch(period) {
        case '7':
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            successData = [95, 96, 94, 97, 98, 96, 98];
            failedData = [5, 4, 6, 3, 2, 4, 2];
            break;
        case '30':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            successData = [96, 97, 95, 98];
            failedData = [4, 3, 5, 2];
            break;
        case '90':
            labels = ['Month 1', 'Month 2', 'Month 3'];
            successData = [95, 97, 98];
            failedData = [5, 3, 2];
            break;
        default:
            return;
    }
    
    qualityChart.data.labels = labels;
    qualityChart.data.datasets[0].data = successData;
    qualityChart.data.datasets[1].data = failedData;
    qualityChart.update();
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initQualityChart();
    
    // Initialize score bars
    const scoreBars = document.querySelectorAll('.score-bar');
    scoreBars.forEach(bar => {
        const fill = bar.querySelector('.score-fill');
        if (fill) {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 100);
        }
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

// View Quality Control Function
function viewQualityControl(qcId) {
    // Redirect to view page with QC ID
    window.location.href = `view-quality-control.html?id=${qcId}`;
}

// Delete Quality Control Function
function deleteQualityControl(qcId) {
    if (confirm('Are you sure you want to delete this quality control record? This action cannot be undone.')) {
        showNotification('Deleting quality control record...', 'info');
        
        setTimeout(() => {
            showNotification('Quality control record deleted successfully!', 'success');
            location.reload();
        }, 2000);
    }
}

// Add Quality Control Modal Functions
function openAddModal() {
    const modal = document.getElementById('qcModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Quality Control';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('qcModal');
    modal.classList.remove('active');
    document.getElementById('qcForm').reset();
}

function saveQualityControl() {
    showNotification('Saving quality control...', 'info');
    
    setTimeout(() => {
        showNotification('Quality control saved successfully!', 'success');
        closeModal();
        location.reload();
    }, 2000);
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('assessorFilter').value = '';
    document.getElementById('scoreFilter').value = '';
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

// Review Report Function - Updated to handle different status screens
function reviewReport(requestId) {
    console.log('Reviewing report:', requestId);
    
    // Determine which detail screen to show based on request status
    const requestStatus = getRequestStatus(requestId);
    
    switch(requestStatus) {
        case 'pending':
            window.location.href = `quality-check-details.html?id=${requestId}&status=pending`;
            break;
        case 'under-review':
            window.location.href = `quality-check-details.html?id=${requestId}&status=under-review`;
            break;
        case 'approved':
            window.location.href = `quality-check-details.html?id=${requestId}&status=approved`;
            break;
        default:
            window.location.href = `quality-check-details.html?id=${requestId}`;
    }
}

// Helper function to get request status
function getRequestStatus(requestId) {
    // This would typically come from an API or database
    // For now, we'll use hardcoded values based on the table data
    const statusMap = {
        'REQ001': 'pending',
        'REQ002': 'under-review', 
        'REQ003': 'approved'
    };
    
    return statusMap[requestId] || 'pending';
}

// Request Revision Function - Updated to handle different status screens
function requestRevision(requestId) {
    console.log('Requesting revision for:', requestId);
    
    // Determine which revision screen to show based on request status
    const requestStatus = getRequestStatus(requestId);
    
    switch(requestStatus) {
        case 'pending':
            window.location.href = `request-revision-req001.html?id=${requestId}`;
            break;
        case 'under-review':
            window.location.href = `request-revision-req002.html?id=${requestId}`;
            break;
        case 'approved':
            // For approved requests, revision might not be needed
            showNotification('This request is already approved. Revision not needed.', 'warning');
            break;
        default:
            window.location.href = `request-revision-req001.html?id=${requestId}`;
    }
}

function editQualityCheck(checkId) {
    console.log('Editing quality check:', checkId);
    // Navigate to quality check edit page
    window.location.href = `edit-quality-check.html?id=${checkId}`;
}