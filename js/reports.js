// Reports & Analytics JavaScript

// Chart instances
let requestTrendsChart, revenueChart, financialChart, operationalChart, qualityTrendsChart, performanceChart;

// Report Category Functions
function showReportCategory(category) {
    // Hide all sections
    const sections = document.querySelectorAll('.report-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Remove active class from all category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => card.classList.remove('active'));
    
    // Add active class to clicked category card
    const clickedCard = event.currentTarget;
    clickedCard.classList.add('active');
    
    // Show selected section
    const selectedSection = document.getElementById(`${category}-section`);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
    
    // Initialize charts for the section
    initializeCharts(category);
    
    // Show notification
    showNotification(`Switched to ${category} reports`, 'info');
}

// Initialize Charts
function initializeCharts(category) {
    switch(category) {
        case 'overview':
            initRequestTrendsChart();
            initRevenueChart();
            break;
        case 'financial':
            initFinancialChart();
            break;
        case 'operational':
            initOperationalChart();
            break;
        case 'quality':
            initQualityTrendsChart();
            break;
        case 'performance':
            initPerformanceChart();
            break;
    }
}

// Request Trends Chart
function initRequestTrendsChart() {
    const ctx = document.getElementById('requestTrendsChart');
    if (!ctx || requestTrendsChart) return;
    
    requestTrendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan 1', 'Jan 2', 'Jan 3', 'Jan 4', 'Jan 5', 'Jan 6', 'Jan 7'],
            datasets: [
                {
                    label: 'Requests',
                    data: [45, 52, 48, 61, 55, 67, 58],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Completed',
                    data: [42, 49, 45, 58, 52, 64, 55],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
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
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Revenue Chart
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx || revenueChart) return;
    
    revenueChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Cars', 'Bikes', 'Trucks', 'Buses'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [
                    '#3b82f6',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

// Financial Chart
function initFinancialChart() {
    const ctx = document.getElementById('financialChart');
    if (!ctx || financialChart) return;
    
    financialChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Revenue',
                data: [450000, 520000, 480000, 610000],
                backgroundColor: '#3b82f6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value / 1000) + 'K';
                        }
                    }
                }
            }
        }
    });
}

// Operational Chart
function initOperationalChart() {
    const ctx = document.getElementById('operationalChart');
    if (!ctx || operationalChart) return;
    
    operationalChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Pending', 'In Progress', 'Completed'],
            datasets: [{
                data: [45, 23, 1166],
                backgroundColor: [
                    '#f59e0b',
                    '#3b82f6',
                    '#10b981'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

// Quality Trends Chart
function initQualityTrendsChart() {
    const ctx = document.getElementById('qualityTrendsChart');
    if (!ctx || qualityTrendsChart) return;
    
    qualityTrendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan 1', 'Jan 2', 'Jan 3', 'Jan 4', 'Jan 5', 'Jan 6', 'Jan 7'],
            datasets: [{
                label: 'Quality Score (%)',
                data: [97.5, 98.1, 97.8, 98.5, 98.2, 98.8, 98.2],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 95,
                    max: 100
                }
            }
        }
    });
}

// Performance Chart
function initPerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx || performanceChart) return;
    
    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Response Time (s)',
                data: [1.2, 1.1, 1.3, 1.0, 1.2, 1.1, 1.2],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 0.5,
                    max: 2.0
                }
            }
        }
    });
}

// Update Request Trends Chart
function updateRequestTrends(period) {
    if (!requestTrendsChart) return;
    
    let labels, requestsData, completedData;
    
    switch(period) {
        case '7':
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            requestsData = [45, 52, 48, 61, 55, 67, 58];
            completedData = [42, 49, 45, 58, 52, 64, 55];
            break;
        case '30':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            requestsData = [320, 380, 350, 420];
            completedData = [305, 365, 335, 405];
            break;
        case '90':
            labels = ['Month 1', 'Month 2', 'Month 3'];
            requestsData = [1200, 1350, 1400];
            completedData = [1150, 1300, 1350];
            break;
        default:
            return;
    }
    
    requestTrendsChart.data.labels = labels;
    requestTrendsChart.data.datasets[0].data = requestsData;
    requestTrendsChart.data.datasets[1].data = completedData;
    requestTrendsChart.update();
}

// Date Range Functions
function applyDateRange() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    console.log('Applying date range:', { startDate, endDate });
    
    // Simulate data update
    showNotification('Date range applied successfully!', 'success');
    
    // Update charts with new date range
    updateChartsWithDateRange(startDate, endDate);
}

function updateChartsWithDateRange(startDate, endDate) {
    // Simulate chart updates based on date range
    console.log('Updating charts for date range:', startDate, 'to', endDate);
    
    // Update all active charts
    if (requestTrendsChart) {
        // Update request trends chart
        requestTrendsChart.update();
    }
    
    if (revenueChart) {
        // Update revenue chart
        revenueChart.update();
    }
    
    // Add more chart updates as needed
}

// Report Generation
function generateReport() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    console.log('Generating report for date range:', startDate, 'to', endDate);
    
    // Simulate report generation
    setTimeout(() => {
        showNotification('Report generated successfully!', 'success');
        
        // Create and download report
        downloadReport(startDate, endDate);
    }, 3000);
}

function downloadReport(startDate, endDate) {
    // Create sample report data
    const reportData = {
        title: 'Vehicle Valuation System Report',
        dateRange: `${startDate} to ${endDate}`,
        generatedDate: new Date().toLocaleDateString(),
        metrics: {
            totalRequests: 1234,
            totalRevenue: '₹2,456,789',
            successRate: '98.2%',
            avgProcessingTime: '2.3h'
        },
        charts: ['Request Trends', 'Revenue Analysis', 'Quality Metrics']
    };
    
    // Convert to JSON for download
    const jsonContent = JSON.stringify(reportData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `valuation_report_${startDate}_${endDate}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Export Data
function exportData() {
    console.log('Exporting data...');
    
    // Simulate data export
    setTimeout(() => {
        showNotification('Data exported successfully!', 'success');
        
        // Create sample export data
        const exportData = {
            requests: [
                { id: 'REQ001', vehicle: 'Honda City', status: 'Completed', revenue: 1000 },
                { id: 'REQ002', vehicle: 'Maruti Swift', status: 'Completed', revenue: 800 },
                { id: 'REQ003', vehicle: 'Toyota Innova', status: 'Pending', revenue: 1500 }
            ],
            clients: [
                { name: 'ABC Bank', requests: 45, revenue: 45000 },
                { name: 'XYZ Finance', requests: 32, revenue: 32000 },
                { name: 'Premium Motors', requests: 28, revenue: 28000 }
            ]
        };
        
        // Convert to CSV
        const csvContent = [
            ['Request ID', 'Vehicle', 'Status', 'Revenue'],
            ...exportData.requests.map(req => [
                req.id,
                req.vehicle,
                req.status,
                req.revenue
            ])
        ].map(row => row.join(',')).join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'valuation_data_export.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    }, 2000);
}

// Filter Functions
function applyFilters() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const reportType = document.querySelector('select[class*="filter-select"]').value;
    const agency = document.querySelectorAll('select[class*="filter-select"]')[1].value;
    const clientType = document.querySelectorAll('select[class*="filter-select"]')[2].value;
    
    // Update charts with new date range
    updateChartsWithDateRange(startDate, endDate);
    
    // Show notification
    showNotification('Filters applied successfully', 'success');
    
    // You can add more filter logic here
    console.log('Applied filters:', { startDate, endDate, reportType, agency, clientType });
}

function clearFilters() {
    // Reset date inputs
    document.getElementById('startDate').value = '2024-01-01';
    document.getElementById('endDate').value = '2024-01-31';
    
    // Reset select dropdowns
    const selects = document.querySelectorAll('select[class*="filter-select"]');
    selects.forEach(select => select.value = '');
    
    // Update charts with default date range
    updateChartsWithDateRange('2024-01-01', '2024-01-31');
    
    // Show notification
    showNotification('All filters cleared', 'info');
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize overview charts by default
    initRequestTrendsChart();
    initRevenueChart();
    
    // Set default date range to current month
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    document.getElementById('startDate').value = firstDay.toISOString().split('T')[0];
    document.getElementById('endDate').value = lastDay.toISOString().split('T')[0];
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

// View Report Function
function viewReport(reportId) {
    // Redirect to view page with report ID
    window.location.href = `view-report.html?id=${reportId}`;
}

// Edit Report Function
function editReport(reportId) {
    // Redirect to edit page with report ID
    window.location.href = `edit-report.html?id=${reportId}`;
}

// Download Report Function
function downloadReport(reportId) {
    showNotification('Downloading report...', 'info');
    
    setTimeout(() => {
        showNotification('Report downloaded successfully!', 'success');
    }, 2000);
}

// Delete Report Function
function deleteReport(reportId) {
    if (confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
        showNotification('Deleting report...', 'info');
        
        setTimeout(() => {
            showNotification('Report deleted successfully!', 'success');
            location.reload();
        }, 2000);
    }
}

// Add Report Modal Functions
function openAddModal() {
    const modal = document.getElementById('reportModal');
    const modalTitle = document.getElementById('modalTitle');
    modalTitle.textContent = 'Add New Report';
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('reportModal');
    modal.classList.remove('active');
    document.getElementById('reportForm').reset();
}

function saveReport() {
    showNotification('Saving report...', 'info');
    
    setTimeout(() => {
        showNotification('Report saved successfully!', 'success');
        closeModal();
        location.reload();
    }, 2000);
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

// === DEMO DATA POPULATION FOR agency/reports.html ===
document.addEventListener('DOMContentLoaded', function () {
    // --- 1. Stats Cards ---
    const stats = [
        { selector: '.stat-card:nth-child(1) .stat-value', value: '1,247' },
        { selector: '.stat-card:nth-child(2) .stat-value', value: '94.2%' },
        { selector: '.stat-card:nth-child(3) .stat-value', value: '15.3 min' },
        { selector: '.stat-card:nth-child(4) .stat-value', value: '4.7/5' }
    ];
    stats.forEach(stat => {
        const el = document.querySelector(stat.selector);
        if (el) el.textContent = stat.value;
    });

    // --- 2. Charts ---
    // Request Volume Trends
    const reqVolCtx = document.getElementById('requestVolumeChart');
    if (reqVolCtx && window.Chart) {
        new Chart(reqVolCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [
                    {
                        label: 'Requests',
                        data: [180, 220, 210, 250, 230, 270, 260],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59,130,246,0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Completed',
                        data: [170, 210, 200, 240, 220, 260, 250],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16,185,129,0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    // Field Officer Performance
    const perfCtx = document.getElementById('performanceChart');
    if (perfCtx && window.Chart) {
        new Chart(perfCtx, {
            type: 'bar',
            data: {
                labels: ['John Smith', 'Sarah Jones', 'Mike Wilson'],
                datasets: [
                    {
                        label: 'Completion Rate (%)',
                        data: [96, 92, 95],
                        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, max: 100 } }
            }
        });
    }

    // Service Area Distribution
    const areaCtx = document.getElementById('areaDistributionChart');
    if (areaCtx && window.Chart) {
        new Chart(areaCtx, {
            type: 'doughnut',
            data: {
                labels: ['Mumbai Central', 'Pune Station', 'Nagpur City'],
                datasets: [
                    {
                        data: [520, 380, 347],
                        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Quality Metrics
    const qualCtx = document.getElementById('qualityMetricsChart');
    if (qualCtx && window.Chart) {
        new Chart(qualCtx, {
            type: 'line',
            data: {
                labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
                datasets: [
                    {
                        label: 'Quality Score',
                        data: [4.6, 4.7, 4.8, 4.7],
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139,92,246,0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: false, min: 4, max: 5 } }
            }
        });
    }

    // --- 3. Reports Table ---
    const reportsTbody = document.querySelector('.data-table tbody');
    if (reportsTbody) {
        const demoReports = [
            {
                id: 'RPT001',
                name: 'Monthly Performance Report',
                period: 'December 2024',
                type: 'Performance',
                by: 'System Admin',
                email: 'Auto-generated',
                date: 'Dec 31, 2024',
                time: '11:59 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT002',
                name: 'Quality Control Summary',
                period: 'Week 52, 2024',
                type: 'Quality',
                by: 'QC Manager',
                email: 'Manual report',
                date: 'Dec 30, 2024',
                time: '3:45 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT003',
                name: 'Financial Report',
                period: 'Q4 2024',
                type: 'Financial',
                by: 'Finance Team',
                email: 'Scheduled report',
                date: 'Dec 29, 2024',
                time: '9:15 AM',
                status: 'Generating',
                statusClass: 'status-in-progress'
            },
            {
                id: 'RPT004',
                name: 'Operational Overview',
                period: 'November 2024',
                type: 'Operational',
                by: 'Ops Lead',
                email: 'Manual report',
                date: 'Nov 30, 2024',
                time: '5:00 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT005',
                name: 'Weekly Area Report',
                period: 'Week 51, 2024',
                type: 'Performance',
                by: 'System Admin',
                email: 'Auto-generated',
                date: 'Dec 23, 2024',
                time: '10:00 AM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT006',
                name: 'Quality Metrics',
                period: 'October 2024',
                type: 'Quality',
                by: 'QC Manager',
                email: 'Manual report',
                date: 'Oct 31, 2024',
                time: '2:30 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT007',
                name: 'Financial Overview',
                period: 'Q3 2024',
                type: 'Financial',
                by: 'Finance Team',
                email: 'Scheduled report',
                date: 'Sep 30, 2024',
                time: '4:45 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            },
            {
                id: 'RPT008',
                name: 'Operational Summary',
                period: 'September 2024',
                type: 'Operational',
                by: 'Ops Lead',
                email: 'Manual report',
                date: 'Sep 29, 2024',
                time: '1:15 PM',
                status: 'Ready',
                statusClass: 'status-completed'
            }
        ];
        reportsTbody.innerHTML = demoReports.map(r => `
            <tr>
                <td class="checkbox-column">
                    <input type="checkbox" class="checkbox-input">
                </td>
                <td>
                    <div class="vehicle-info">
                        <div class="vehicle-name">${r.name}</div>
                        <div class="vehicle-number">${r.period}</div>
                    </div>
                </td>
                <td><span class="badge">${r.type}</span></td>
                <td>
                    <div class="client-info">
                        <div class="client-name">${r.by}</div>
                        <div class="client-email">${r.email}</div>
                    </div>
                </td>
                <td>
                    <div class="date-info">
                        <div>${r.date}</div>
                        <div class="date-time">${r.time}</div>
                    </div>
                </td>
                <td><span class="status-badge ${r.statusClass}">${r.status}</span></td>
                <td class="actions-column">
                    <div class="action-buttons">
                        <button class="btn-icon" onclick="viewReport('${r.id}')" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-icon" onclick="downloadReport('${r.id}')" title="Download">
                            <i class="fas fa-download"></i>
                        </button>
                        <button class="btn-icon" onclick="shareReport && shareReport('${r.id}')" title="Share">
                            <i class="fas fa-share"></i>
                        </button>
                        <button class="btn-icon btn-danger" onclick="deleteReport('${r.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}); 