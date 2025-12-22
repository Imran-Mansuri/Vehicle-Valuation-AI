// Pricing Management JavaScript

// Modal Functions
function showCreatePricingModal() {
    const modal = document.getElementById('createPricingModal');
    modal.classList.add('show');
}

function showBulkUpdateModal() {
    const modal = document.getElementById('bulkUpdateModal');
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

// Pricing Management Functions
function createPricing() {
    const form = document.getElementById('createPricingForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Creating pricing with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Pricing created successfully!', 'success');
    
    // Close modal
    closeModal('createPricingModal');
    
    // Refresh table
    refreshTable();
}

function bulkUpdatePricing() {
    const form = document.getElementById('bulkUpdateForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Bulk updating pricing with data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Pricing updated successfully!', 'success');
    
    // Close modal
    closeModal('bulkUpdateModal');
    
    // Refresh table
    refreshTable();
}

// Table Functions
function viewPricing(pricingId) {
    console.log('Viewing pricing:', pricingId);
    // Navigate to pricing details page
    window.location.href = `pricing-details.html?id=${pricingId}`;
}

function editPricing(pricingId) {
    console.log('Editing pricing:', pricingId);
    // Navigate to edit pricing page
    window.location.href = `edit-pricing.html?id=${pricingId}`;
}

function duplicatePricing(pricingId) {
    console.log('Duplicating pricing:', pricingId);
    
    // Simulate duplication
    setTimeout(() => {
        showNotification('Pricing duplicated successfully!', 'success');
        refreshTable();
    }, 1000);
}

function deletePricing(pricingId) {
    if (confirm('Are you sure you want to delete this pricing?')) {
        console.log('Deleting pricing:', pricingId);
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Pricing deleted successfully!', 'success');
            refreshTable();
        }, 1000);
    }
}

function applyFilters() {
    const vehicleType = document.querySelector('select[value=""]').value;
    const clientType = document.querySelectorAll('select')[1].value;
    const location = document.querySelectorAll('select')[2].value;
    const status = document.querySelectorAll('select')[3].value;
    
    console.log('Applying filters:', { vehicleType, clientType, location, status });
    
    // Simulate filtered results
    showNotification('Filters applied successfully!', 'success');
    refreshTable();
}

function exportPricing() {
    console.log('Exporting pricing...');
    
    // Simulate export process
    setTimeout(() => {
        showNotification('Pricing exported successfully!', 'success');
    }, 2000);
}

function refreshTable() {
    console.log('Refreshing table...');
    
    // Simulate table refresh
    setTimeout(() => {
        showNotification('Table refreshed!', 'success');
    }, 1000);
}

// Category Functions
function showCategory(category) {
    // Remove active class from all category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => card.classList.remove('active'));
    
    // Add active class to clicked category card
    const clickedCard = event.currentTarget;
    clickedCard.classList.add('active');
    
    // Update table header
    const tableHeader = document.querySelector('.table-title h3');
    const tableCount = document.querySelector('.table-count');
    
    switch(category) {
        case 'standard':
            tableHeader.textContent = 'Standard Valuation Pricing';
            tableCount.textContent = 'Showing 1-10 of 8 pricing rules';
            break;
        case 'premium':
            tableHeader.textContent = 'Premium Valuation Pricing';
            tableCount.textContent = 'Showing 1-10 of 6 pricing rules';
            break;
        case 'express':
            tableHeader.textContent = 'Express Service Pricing';
            tableCount.textContent = 'Showing 1-10 of 4 pricing rules';
            break;
        case 'bulk':
            tableHeader.textContent = 'Bulk Orders Pricing';
            tableCount.textContent = 'Showing 1-10 of 6 pricing rules';
            break;
    }
    
    // Simulate category change
    console.log('Switching to category:', category);
    showNotification(`Switched to ${category} pricing`, 'info');
    refreshTable();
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

// Price Calculation
document.addEventListener('DOMContentLoaded', function() {
    const basePriceInputs = document.querySelectorAll('input[type="number"]');
    
    basePriceInputs.forEach(input => {
        if (input.placeholder.includes('base price')) {
            input.addEventListener('input', function() {
                calculateTotalPrice(this);
            });
        }
        
        if (input.placeholder.includes('additional charges')) {
            input.addEventListener('input', function() {
                calculateTotalPrice(this);
            });
        }
    });
});

function calculateTotalPrice(input) {
    const form = input.closest('form');
    if (!form) return;
    
    const basePrice = parseFloat(form.querySelector('input[placeholder*="base price"]')?.value) || 0;
    const additionalCharges = parseFloat(form.querySelector('input[placeholder*="additional charges"]')?.value) || 0;
    const gstRate = parseFloat(form.querySelector('select option:checked')?.value) || 18;
    
    const subtotal = basePrice + additionalCharges;
    const gstAmount = (subtotal * gstRate) / 100;
    const total = subtotal + gstAmount;
    
    // Update total display if exists
    const totalDisplay = form.querySelector('.total-price');
    if (totalDisplay) {
        totalDisplay.textContent = `₹${total.toFixed(2)}`;
    }
}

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