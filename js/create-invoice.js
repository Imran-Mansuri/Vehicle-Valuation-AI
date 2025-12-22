// Create Invoice JavaScript

// Global variables
let currentInvoiceId = null;
let isFormModified = false;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
    generateInvoiceNumber();
});

// Initialize form
function initializeForm() {
    // Set default dates
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 30);
    
    document.getElementById('issueDate').value = today.toISOString().split('T')[0];
    document.getElementById('dueDate').value = dueDate.toISOString().split('T')[0];
    
    // Set form modification tracking
    const form = document.getElementById('createInvoiceForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            isFormModified = true;
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Auto-save functionality
    let autoSaveTimer;
    const form = document.getElementById('createInvoiceForm');
    
    form.addEventListener('input', () => {
        clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(() => {
            if (isFormModified) {
                autoSave();
            }
        }, 3000);
    });
    
    // Before unload warning
    window.addEventListener('beforeunload', (e) => {
        if (isFormModified) {
            e.preventDefault();
            e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        }
    });
}

// Generate invoice number
function generateInvoiceNumber() {
    const year = new Date().getFullYear();
    const timestamp = Date.now().toString().slice(-6);
    const invoiceNumber = `INV-${year}-${timestamp}`;
    document.getElementById('invoiceNumber').value = invoiceNumber;
}

// Load client details
function loadClientDetails() {
    const clientSelect = document.getElementById('clientSelect');
    const selectedClient = clientSelect.value;
    
    if (!selectedClient) return;
    
    // Simulate loading client details
    const clientDetails = {
        'abc-bank': {
            name: 'ABC Bank',
            email: 'accounts@abcbank.com',
            address: '123 Banking Street, Mumbai, Maharashtra',
            gstin: '27AABCA1234A1Z5'
        },
        'xyz-finance': {
            name: 'XYZ Finance',
            email: 'billing@xyzfinance.com',
            address: '456 Finance Avenue, Delhi, NCR',
            gstin: '07AAXYZ5678B2Z9'
        },
        'premium-motors': {
            name: 'Premium Motors',
            email: 'accounts@premiummotors.com',
            address: '789 Auto Road, Bangalore, Karnataka',
            gstin: '29AAPRM9012C3Z1'
        }
    };
    
    const client = clientDetails[selectedClient];
    if (client) {
        showNotification(`Loaded details for ${client.name}`, 'success');
    }
}

// Update pricing based on service and vehicle type
function updatePricing() {
    const serviceType = document.getElementById('serviceType').value;
    const vehicleType = document.getElementById('vehicleType').value;
    
    let baseAmount = 0;
    
    // Service type pricing
    switch(serviceType) {
        case 'standard':
            baseAmount = 800;
            break;
        case 'premium':
            baseAmount = 1200;
            break;
        case 'express':
            baseAmount = 1500;
            break;
        case 'bulk':
            baseAmount = 600;
            break;
        case 're-inspection':
            baseAmount = 400;
            break;
    }
    
    // Vehicle type adjustments
    switch(vehicleType) {
        case 'bike':
            baseAmount = Math.round(baseAmount * 0.6);
            break;
        case 'truck':
            baseAmount = Math.round(baseAmount * 1.5);
            break;
        case 'bus':
            baseAmount = Math.round(baseAmount * 2.0);
            break;
        case 'tractor':
            baseAmount = Math.round(baseAmount * 1.3);
            break;
    }
    
    document.getElementById('baseAmount').value = baseAmount;
    calculateTotal();
}

// Calculate total amount
function calculateTotal() {
    const baseAmount = parseFloat(document.getElementById('baseAmount').value) || 0;
    const additionalCharges = parseFloat(document.getElementById('additionalCharges').value) || 0;
    const gstRate = parseFloat(document.getElementById('gstRate').value) || 0;
    const discount = parseFloat(document.getElementById('discount').value) || 0;
    
    const subtotal = baseAmount + additionalCharges;
    const gstAmount = (subtotal * gstRate) / 100;
    const total = subtotal + gstAmount - discount;
    
    // Update summary display
    document.getElementById('summaryBase').textContent = `₹${baseAmount.toFixed(2)}`;
    document.getElementById('summaryAdditional').textContent = `₹${additionalCharges.toFixed(2)}`;
    document.getElementById('summarySubtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('summaryGST').textContent = `₹${gstAmount.toFixed(2)}`;
    document.getElementById('summaryDiscount').textContent = `-₹${discount.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `₹${total.toFixed(2)}`;
    document.getElementById('gstRateDisplay').textContent = gstRate;
    
    return total;
}

// Auto-save functionality
function autoSave() {
    const formData = getFormData();
    
    // Simulate auto-save
    console.log('Auto-saving invoice data:', formData);
    
    // Store in localStorage as backup
    localStorage.setItem('invoiceDraft', JSON.stringify(formData));
    
    isFormModified = false;
    showNotification('Draft saved automatically', 'info');
}

// Get form data
function getFormData() {
    const form = document.getElementById('createInvoiceForm');
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Add calculated values
    data.totalAmount = calculateTotal();
    data.invoiceNumber = document.getElementById('invoiceNumber').value;
    data.createdAt = new Date().toISOString();
    
    return data;
}

// Save as draft
function saveAsDraft() {
    const formData = getFormData();
    formData.status = 'draft';
    
    // Simulate API call
    console.log('Saving invoice as draft:', formData);
    
    setTimeout(() => {
        showNotification('Invoice saved as draft successfully!', 'success');
        isFormModified = false;
        
        // Store draft ID
        currentInvoiceId = `DRAFT-${Date.now()}`;
        localStorage.setItem('currentDraftId', currentInvoiceId);
    }, 1000);
}

// Create invoice
function createInvoice() {
    if (!validateForm()) {
        return;
    }
    
    const formData = getFormData();
    formData.status = 'created';
    
    // Show loading state
    const createBtn = document.querySelector('.btn-primary');
    const originalText = createBtn.innerHTML;
    createBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
    createBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate invoice ID
        currentInvoiceId = document.getElementById('invoiceNumber').value;
        
        // Update modal with invoice details
        updateSuccessModal(formData);
        
        // Show success modal
        showModal('successModal');
        
        // Reset form state
        isFormModified = false;
        localStorage.removeItem('invoiceDraft');
        localStorage.removeItem('currentDraftId');
        
        // Reset button
        createBtn.innerHTML = originalText;
        createBtn.disabled = false;
        
        showNotification('Invoice created successfully!', 'success');
    }, 2000);
}

// Validate form
function validateForm() {
    const requiredFields = [
        'clientSelect',
        'requestId',
        'issueDate',
        'dueDate',
        'serviceType',
        'baseAmount'
    ];
    
    let isValid = true;
    const errors = [];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.classList.add('error');
            errors.push(`${field.previousElementSibling.textContent.replace(' *', '')} is required`);
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    // Validate dates
    const issueDate = new Date(document.getElementById('issueDate').value);
    const dueDate = new Date(document.getElementById('dueDate').value);
    
    if (dueDate <= issueDate) {
        document.getElementById('dueDate').classList.add('error');
        errors.push('Due date must be after issue date');
        isValid = false;
    }
    
    // Validate amounts
    const baseAmount = parseFloat(document.getElementById('baseAmount').value);
    if (baseAmount <= 0) {
        document.getElementById('baseAmount').classList.add('error');
        errors.push('Base amount must be greater than 0');
        isValid = false;
    }
    
    if (!isValid) {
        showNotification(errors.join(', '), 'error');
    }
    
    return isValid;
}

// Update success modal
function updateSuccessModal(formData) {
    const clientSelect = document.getElementById('clientSelect');
    const selectedOption = clientSelect.options[clientSelect.selectedIndex];
    
    document.getElementById('modalClient').textContent = selectedOption.text;
    document.getElementById('modalAmount').textContent = `₹${formData.totalAmount.toFixed(2)}`;
    document.getElementById('modalDueDate').textContent = formData.dueDate;
}

// Send invoice
function sendInvoice() {
    if (!currentInvoiceId) {
        showNotification('No invoice to send', 'error');
        return;
    }
    
    // Simulate sending process
    const sendBtn = document.querySelector('#successModal .btn-primary');
    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    sendBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Invoice sent successfully!', 'success');
        closeModal('successModal');
        
        // Redirect to invoices page
        setTimeout(() => {
            window.location.href = 'invoices.html';
        }, 1000);
    }, 2000);
}

// Download invoice
function downloadInvoice() {
    if (!currentInvoiceId) {
        showNotification('No invoice to download', 'error');
        return;
    }
    
    // Simulate PDF generation and download
    const downloadBtn = document.querySelector('#successModal .btn-outline');
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    downloadBtn.disabled = true;
    
    setTimeout(() => {
        // Create sample invoice content
        const formData = getFormData();
        const invoiceContent = generateInvoicePDF(formData);
        
        // Create download link
        const blob = new Blob([invoiceContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice_${currentInvoiceId}.txt`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        showNotification('Invoice downloaded successfully!', 'success');
        
        // Reset button
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
    }, 2000);
}

// Generate invoice PDF content (simplified as text)
function generateInvoicePDF(formData) {
    const clientSelect = document.getElementById('clientSelect');
    const selectedOption = clientSelect.options[clientSelect.selectedIndex];
    
    return `
INVOICE
=======
Invoice #: ${formData.invoiceNumber}
Issue Date: ${formData.issueDate}
Due Date: ${formData.dueDate}

BILL TO:
========
${selectedOption.text}
Request ID: ${formData.requestId}

SERVICES:
=========
Service Type: ${formData.serviceType}
Vehicle Type: ${formData.vehicleType || 'N/A'}
Vehicle Details: ${formData.vehicleMake || ''} ${formData.vehicleModel || ''} (${formData.vehicleYear || ''})

PRICING:
========
Base Amount: ₹${formData.baseAmount}
Additional Charges: ₹${formData.additionalCharges || 0}
Subtotal: ₹${(parseFloat(formData.baseAmount) + parseFloat(formData.additionalCharges || 0)).toFixed(2)}
GST (${formData.gstRate}%): ₹${((parseFloat(formData.baseAmount) + parseFloat(formData.additionalCharges || 0)) * parseFloat(formData.gstRate) / 100).toFixed(2)}
Discount: -₹${formData.discount || 0}
Total: ₹${formData.totalAmount.toFixed(2)}

Terms: ${formData.terms || 'Standard terms apply'}

Thank you for your business!
    `.trim();
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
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

// Notification function
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const iconMap = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="${iconMap[type]}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Load draft from localStorage
function loadDraft() {
    const draft = localStorage.getItem('invoiceDraft');
    if (draft) {
        const formData = JSON.parse(draft);
        
        // Populate form fields
        Object.keys(formData).forEach(key => {
            const field = document.getElementById(key);
            if (field && formData[key]) {
                field.value = formData[key];
            }
        });
        
        // Recalculate totals
        calculateTotal();
        
        showNotification('Draft loaded successfully', 'info');
    }
}

// Export functions for global access
window.createInvoice = createInvoice;
window.saveAsDraft = saveAsDraft;
window.sendInvoice = sendInvoice;
window.downloadInvoice = downloadInvoice;
window.closeModal = closeModal; 