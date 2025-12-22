// Invoices Management JavaScript

// Modal Functions
function showCreateInvoiceModal() {
    const modal = document.getElementById('createInvoiceModal');
    modal.classList.add('show');
}

function showBulkInvoiceModal() {
    const modal = document.getElementById('bulkInvoiceModal');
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

// Invoice Management Functions
function createInvoice() {
    const form = document.getElementById('createInvoiceForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating invoice with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Invoice created successfully!', 'success');
    
    // Close modal
    closeModal('createInvoiceModal');
    
    // Refresh table
    refreshTable();
}

function generateBulkInvoices() {
    const selectedRequests = document.querySelectorAll('.request-selection input[type="checkbox"]:checked');
    
    if (selectedRequests.length === 0) {
        showNotification('Please select at least one request', 'error');
        return;
    }
    
    const invoiceType = document.querySelector('#bulkInvoiceModal select').value;
    const dueDate = document.querySelector('#bulkInvoiceModal input[type="date"]').value;
    
    console.log('Generating bulk invoices:', {
        count: selectedRequests.length,
        type: invoiceType,
        dueDate: dueDate
    });
    
    // Simulate bulk invoice generation
    setTimeout(() => {
        showNotification(`${selectedRequests.length} invoices generated successfully!`, 'success');
        closeModal('bulkInvoiceModal');
        refreshTable();
    }, 2000);
}

// Table Functions
function viewInvoice(invoiceId) {
    console.log('Viewing invoice:', invoiceId);
    // Navigate to invoice details page
    window.location.href = `invoice-details.html?id=${invoiceId}`;
}

function editInvoice(invoiceId) {
    console.log('Editing invoice:', invoiceId);
    // Navigate to edit invoice page
    window.location.href = `edit-invoice.html?id=${invoiceId}`;
}

function downloadInvoice(invoiceId) {
    console.log('Downloading invoice:', invoiceId);
    
    // Simulate invoice generation and download
    setTimeout(() => {
        showNotification('Invoice downloaded successfully!', 'success');
        
        // Create sample invoice data
        const invoiceData = {
            id: invoiceId,
            client: 'ABC Bank',
            requestId: 'REQ001',
            issueDate: '2024-01-15',
            dueDate: '2024-02-15',
            amount: 1000,
            gst: 180,
            total: 1180,
            status: 'Paid'
        };
        
        // Convert to PDF-like format (simplified as text)
        const invoiceContent = `
INVOICE
=======
Invoice #: ${invoiceData.id}
Client: ${invoiceData.client}
Request ID: ${invoiceData.requestId}
Issue Date: ${invoiceData.issueDate}
Due Date: ${invoiceData.dueDate}

SERVICES
========
Vehicle Valuation Service: ₹${invoiceData.amount}
GST (18%): ₹${invoiceData.gst}
Total: ₹${invoiceData.total}

Status: ${invoiceData.status}
        `.trim();
        
        // Create download link
        const blob = new Blob([invoiceContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice_${invoiceId}.txt`;
        a.click();
        window.URL.revokeObjectURL(url);
    }, 2000);
}

function sendInvoice(invoiceId) {
    console.log('Sending invoice:', invoiceId);
    
    // Simulate sending process
    setTimeout(() => {
        showNotification('Invoice sent successfully!', 'success');
        refreshTable();
    }, 1500);
}

function sendReminder(invoiceId) {
    console.log('Sending reminder for invoice:', invoiceId);
    
    // Simulate reminder sending
    setTimeout(() => {
        showNotification('Payment reminder sent successfully!', 'success');
    }, 1500);
}

function applyFilters() {
    const status = document.querySelector('select[value=""]').value;
    const client = document.querySelectorAll('select')[1].value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const minAmount = document.getElementById('minAmount').value;
    const maxAmount = document.getElementById('maxAmount').value;
    
    console.log('Applying filters:', { status, client, startDate, endDate, minAmount, maxAmount });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function clearFilters() {
    // Clear all filter inputs
    const filterSelects = document.querySelectorAll('.filter-select');
    const filterDates = document.querySelectorAll('.filter-date');
    const filterInputs = document.querySelectorAll('.filter-input');
    
    filterSelects.forEach(select => select.value = '');
    filterDates.forEach(date => date.value = '');
    filterInputs.forEach(input => input.value = '');
    
    console.log('Filters cleared');
    showNotification('All filters cleared!', 'info');
    refreshTable();
}

function exportInvoices() {
    console.log('Exporting invoices...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Invoices exported successfully!', 'success');
        
        // Create sample export data
        const exportData = [
            ['Invoice #', 'Client', 'Request ID', 'Issue Date', 'Due Date', 'Amount', 'Status'],
            ['INV-2024-001', 'ABC Bank', 'REQ001', '2024-01-15', '2024-02-15', '₹1,000', 'Paid'],
            ['INV-2024-002', 'XYZ Finance', 'REQ002', '2024-01-20', '2024-02-20', '₹800', 'Sent'],
            ['INV-2024-003', 'Premium Motors', 'REQ003', '2024-01-10', '2024-02-10', '₹1,500', 'Overdue']
        ];
        
        // Convert to CSV
        const csvContent = exportData.map(row => row.join(',')).join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'invoices_export.csv';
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

// Amount Calculation
document.addEventListener('DOMContentLoaded', function() {
    const baseAmountInput = document.querySelector('input[placeholder*="base amount"]');
    const additionalChargesInput = document.querySelector('input[placeholder*="additional charges"]');
    const discountInput = document.querySelector('input[placeholder*="discount"]');
    const gstSelect = document.querySelector('select option[selected]');
    
    if (baseAmountInput) {
        baseAmountInput.addEventListener('input', calculateTotal);
    }
    
    if (additionalChargesInput) {
        additionalChargesInput.addEventListener('input', calculateTotal);
    }
    
    if (discountInput) {
        discountInput.addEventListener('input', calculateTotal);
    }
    
    if (gstSelect) {
        gstSelect.addEventListener('change', calculateTotal);
    }
});

function calculateTotal() {
    const form = document.querySelector('#createInvoiceForm');
    if (!form) return;
    
    const baseAmount = parseFloat(form.querySelector('input[placeholder*="base amount"]')?.value) || 0;
    const additionalCharges = parseFloat(form.querySelector('input[placeholder*="additional charges"]')?.value) || 0;
    const discount = parseFloat(form.querySelector('input[placeholder*="discount"]')?.value) || 0;
    const gstRate = parseFloat(form.querySelector('select option[selected]')?.value) || 18;
    
    const subtotal = baseAmount + additionalCharges - discount;
    const gstAmount = (subtotal * gstRate) / 100;
    const total = subtotal + gstAmount;
    
    // Update total display if exists
    const totalDisplay = form.querySelector('.total-amount');
    if (totalDisplay) {
        totalDisplay.textContent = `₹${total.toFixed(2)}`;
    }
}

// Date Validation
document.addEventListener('DOMContentLoaded', function() {
    const issueDateInput = document.querySelector('input[type="date"]');
    const dueDateInput = document.querySelectorAll('input[type="date"]')[1];
    
    if (issueDateInput && dueDateInput) {
        issueDateInput.addEventListener('change', function() {
            dueDateInput.min = this.value;
        });
        
        dueDateInput.addEventListener('change', function() {
            if (this.value < issueDateInput.value) {
                showNotification('Due date must be after issue date', 'error');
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