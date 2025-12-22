// Agency Panel JavaScript
let currentAgency = null;
let isSidebarOpen = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeAgencyPanel();
});

function initializeAgencyPanel() {
    // Check authentication
    const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole');
    const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    if (!userRole || userRole !== 'agency' || !userData) {
        window.location.href = '../index.html';
        return;
    }
    currentAgency = JSON.parse(userData);
    updateAgencyInfo();
    initializeCharts();
    addEventListeners();
    setTimeout(renderAgencyRequestsTable, 0);
}

function updateAgencyInfo() {
    const agencyNameElement = document.getElementById('agencyName');
    const userMenuName = document.querySelector('.user-name');
    if (agencyNameElement) agencyNameElement.textContent = currentAgency.name;
    if (userMenuName) userMenuName.textContent = currentAgency.name;
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth <= 1024) {
        isSidebarOpen = !isSidebarOpen;
        sidebar.classList.toggle('open', isSidebarOpen);
    }
}

function initializeCharts() {
    // Field Officer Performance Chart
    const officerCtx = document.getElementById('officerChart');
    if (officerCtx) {
        new Chart(officerCtx, {
            type: 'bar',
            data: {
                labels: ['John Smith', 'Sarah Johnson', 'Mike Wilson', 'Lisa Brown'],
                datasets: [{
                    label: 'Completed',
                    data: [32, 28, 21, 29],
                    backgroundColor: '#0ea5e9',
                    borderRadius: 6
                }, {
                    label: 'Pending',
                    data: [2, 3, 1, 0],
                    backgroundColor: '#f59e0b',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }
    // Request Distribution Chart
    const distCtx = document.getElementById('distributionChart');
    if (distCtx) {
        new Chart(distCtx, {
            type: 'doughnut',
            data: {
                labels: ['Re-finance', 'REPO', 'CAN-DO'],
                datasets: [{
                    data: [60, 40, 56],
                    backgroundColor: ['#0ea5e9', '#10b981', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true } } }
            }
        });
    }
}

function addEventListeners() {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
    document.addEventListener('click', function(event) {
        const sidebar = document.querySelector('.sidebar');
        const sidebarToggle = document.querySelector('.sidebar-toggle');
        if (window.innerWidth <= 1024 && isSidebarOpen && !sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) {
            toggleSidebar();
        }
    });
    // Logout
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
}

function logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userRole');
    sessionStorage.removeItem('userData');
    window.location.href = '../index.html';
}

// --- LocalStorage Utility Functions ---
function getRequests() {
    return JSON.parse(localStorage.getItem('requests') || '[]');
}
function setRequests(requests) {
    localStorage.setItem('requests', JSON.stringify(requests));
}

// --- Render Agency Requests Table ---
function renderAgencyRequestsTable() {
    const requests = getRequests();
    if (!currentAgency) return;
    const agencyEmail = currentAgency.email;
    // Show all requests assigned to this agency email (including Completed, Rejected, etc.)
    let filtered = requests.filter(r => r.agency === agencyEmail);
    // Latest request first
    filtered = filtered.slice().reverse();
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No Request found</td></tr>`;
        return;
    }
    filtered.forEach(req => {
        tbody.innerHTML += `
            <tr>
                <td class="checkbox-column"><input type="checkbox" class="checkbox-input"></td>
                <td><span class="request-id">${req.id}</span></td>
                <td>
                    <div class="vehicle-info">
                        <div class="vehicle-name">${req.make || ''} ${req.model || ''} ${req.year || ''}</div>
                        <div class="vehicle-number">${req.regNo || ''}</div>
                    </div>
                </td>
                <td>
                    <div class="client-info">
                        <div class="client-name">${req.client || ''}</div>
                    </div>
                </td>
                <td>
                    ${req.fieldOfficer ? `<div class='contact-info'><div class='contact-name'>${req.fieldOfficer}</div></div>` : `
                        <select class='assign-officer-select' data-request-id='${req.id}'>
                            <option value=''>Assign Field Officer</option>
                            <option value='John Smith'>John Smith</option>
                            <option value='Sarah Jones'>Sarah Jones</option>
                            <option value='Mike Wilson'>Mike Wilson</option>
                        </select>
                    `}
                </td>
                <td><span class="status-badge status-${req.statusClass || req.status.toLowerCase()}">${req.status}</span></td>
                <td><span class="date-info">${req.createdDate || ''}</span></td>
                <td class="actions-column">
                    <div class="action-buttons">
                        <button class="btn-icon" onclick="window.location.href='${req.status === 'Under QC' ? 'view-quality-control-under-review.html' : 'view-request.html'}?id=${req.id}'" title="View"><i class="fas fa-eye"></i></button>
                        <button class="btn-icon" onclick="window.location.href='edit-request.html?id=${req.id}'" title="Edit"><i class="fas fa-edit"></i></button>
                        <button class="btn-icon btn-danger" onclick="deleteRequest('${req.id}')" title="Delete"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// --- Assign Field Officer ---
function assignFieldOfficer(requestId, officerName) {
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
        requests[idx].fieldOfficer = officerName;
        // Map officer name to email
        let officerEmail = '';
        if (officerName === 'John Smith') officerEmail = 'field@vehiclevaluation.com';
        else if (officerName === 'Sarah Jones') officerEmail = 'sarah@field.com';
        else if (officerName === 'Mike Wilson') officerEmail = 'mike@field.com';
        requests[idx].fieldOfficerEmail = officerEmail;
        requests[idx].status = 'In Progress';
        requests[idx].statusClass = 'in-progress';
        setRequests(requests);
        renderAgencyRequestsTable();
        showNotification('Field Officer assigned successfully!', 'success');
    }
}

// --- Event Delegation for Officer Assignment ---
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('assign-officer-select')) {
        const requestId = e.target.getAttribute('data-request-id');
        const officerName = e.target.value;
        if (officerName) {
            assignFieldOfficer(requestId, officerName);
        }
    }
});

// --- Render Agency QC Table ---
function renderAgencyQCTable() {
    const requests = getRequests();
    if (!currentAgency) return;
    const agencyEmail = currentAgency.email;
    // Show requests with status Under QC for this agency, fallback to agency field or isQCReady flag
    let filtered = requests.filter(r => (
        (r.qcAgencyEmail === agencyEmail || (!r.qcAgencyEmail && r.agency === agencyEmail) || (r.isQCReady && r.agency === agencyEmail))
        && r.status === 'Under QC'
    ));
    // Latest request first
    filtered = filtered.slice().reverse();
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No QC Request found</td></tr>`;
        return;
    }
    filtered.forEach(req => {
        tbody.innerHTML += `
            <tr>
                <td class="checkbox-column"><input type="checkbox" class="checkbox-input"></td>
                <td><span class="request-id">${req.id}</span></td>
                <td>
                    <div class="vehicle-info">
                        <div class="vehicle-name">${req.make || ''} ${req.model || ''} ${req.year || ''}</div>
                        <div class="vehicle-number">${req.regNo || ''}</div>
                    </div>
                </td>
                <td><div class='contact-info'><div class='contact-name'>${req.fieldOfficer || '-'}</div></div></td>
                <td><span class="status-badge status-under-qc">Under QC</span></td>
                <td><span class="date-info">${req.createdDate || ''}</span></td>
                <td>-</td>
                <td class="actions-column">
                    <div class="action-buttons">
                        <button class="btn-icon" onclick="window.location.href='view-quality-control-under-review.html?id=${req.id}'" title="View"><i class="fas fa-eye"></i></button>
                        <button class="btn-icon" onclick="window.location.href='edit-quality-control-under-review.html?id=${req.id}'" title="Edit"><i class="fas fa-edit"></i></button>
                        <button class="btn-icon" onclick="approveQCRequest('${req.id}')" title="Approve"><i class="fas fa-check"></i></button>
                        <button class="btn-icon" onclick="rejectQCRequest('${req.id}')" title="Reject"><i class="fas fa-times"></i></button>
                        <button class="btn-icon" onclick="requestRevisionQC('${req.id}')" title="Request Revision"><i class="fas fa-edit"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// --- QC Actions ---
function approveQCRequest(requestId) {
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
        requests[idx].status = 'Completed';
        requests[idx].statusClass = 'completed';
        setRequests(requests);
        renderAgencyQCTable();
        showNotification('Request approved and marked as Completed!', 'success');
    }
}
function rejectQCRequest(requestId) {
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
        requests[idx].status = 'Rejected';
        requests[idx].statusClass = 'rejected';
        setRequests(requests);
        renderAgencyQCTable();
        showNotification('Request rejected!', 'error');
    }
}
function requestRevisionQC(requestId) {
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
        requests[idx].status = 'Revision Requested';
        requests[idx].statusClass = 'revision';
        setRequests(requests);
        renderAgencyQCTable();
        showNotification('Revision requested from Field Officer!', 'info');
    }
}

// --- On Page Load, render QC table if on QC page ---
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.endsWith('quality-control.html')) {
        renderAgencyQCTable();
    }
}); 