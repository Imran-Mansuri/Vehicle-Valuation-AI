// Master Data Management JavaScript

// Modal Functions
function showAddDataModal() {
    const modal = document.getElementById('addDataModal');
    modal.classList.add('show');
}

function showImportModal() {
    const modal = document.getElementById('importModal');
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

// Data Category Functions
function showDataCategory(category) {
    // Hide all sections
    const sections = document.querySelectorAll('.data-section');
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
    
    console.log('Switching to category:', category);
    showNotification(`Switched to ${category} data`, 'info');
}

// Data Management Functions
function addVehicleType() {
    console.log('Adding vehicle type');
    showAddDataModal();
    // Pre-select vehicle type in the form
    const dataTypeSelect = document.querySelector('#addDataForm select');
    if (dataTypeSelect) {
        dataTypeSelect.value = 'vehicle';
    }
}

function addLocation() {
    console.log('Adding location');
    showAddDataModal();
    // Pre-select location in the form
    const dataTypeSelect = document.querySelector('#addDataForm select');
    if (dataTypeSelect) {
        dataTypeSelect.value = 'location';
    }
}

function addDocumentType() {
    console.log('Adding document type');
    showAddDataModal();
    // Pre-select document type in the form
    const dataTypeSelect = document.querySelector('#addDataForm select');
    if (dataTypeSelect) {
        dataTypeSelect.value = 'document';
    }
}

function addStatusType() {
    console.log('Adding status type');
    showAddDataModal();
    // Pre-select status type in the form
    const dataTypeSelect = document.querySelector('#addDataForm select');
    if (dataTypeSelect) {
        dataTypeSelect.value = 'status';
    }
}

function saveData() {
    const form = document.getElementById('addDataForm');
    const formData = new FormData(form);
    
    // Simulate API call
    console.log('Saving data:', Object.fromEntries(formData));
    
    // Show success message
    showNotification('Data saved successfully!', 'success');
    
    // Close modal
    closeModal('addDataModal');
    
    // Refresh the current section
    refreshCurrentSection();
}

function editData(dataId) {
    console.log('Editing data:', dataId);
    
    // Simulate loading data for editing
    showNotification('Loading data for editing...', 'info');
    
    // In a real application, you would load the data and populate the form
    setTimeout(() => {
        showAddDataModal();
        // Populate form with existing data
        const form = document.getElementById('addDataForm');
        const nameInput = form.querySelector('input[type="text"]');
        if (nameInput) {
            nameInput.value = 'Updated Data';
        }
    }, 1000);
}

function deleteData(dataId) {
    if (confirm('Are you sure you want to delete this data?')) {
        console.log('Deleting data:', dataId);
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Data deleted successfully!', 'success');
            refreshCurrentSection();
        }, 1000);
    }
}

// Import/Export Functions
function importData() {
    const fileInput = document.getElementById('importFile');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Please select a file to upload', 'error');
        return;
    }
    
    // Simulate file processing
    console.log('Processing import:', file.name);
    
    // Show success message
    showNotification('Data imported successfully!', 'success');
    
    // Close modal
    closeModal('importModal');
    
    // Refresh the current section
    refreshCurrentSection();
}

function downloadTemplate() {
    // Create a sample template
    const template = [
        ['Data Type', 'Name', 'Description', 'Status'],
        ['vehicle', 'Car', 'Four-wheeled passenger vehicle', 'active'],
        ['location', 'Mumbai', 'Maharashtra, India', 'active'],
        ['document', 'RC Book', 'Registration Certificate', 'active']
    ];
    
    // Convert to CSV
    const csvContent = template.map(row => row.join(',')).join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'master_data_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Template downloaded successfully!', 'success');
}

// Configuration Functions
function saveConfiguration() {
    console.log('Saving configuration...');
    
    // Collect all configuration values
    const configData = {
        systemName: document.querySelector('input[value="Vehicle Valuation System"]')?.value,
        currency: document.querySelector('select option[selected]')?.value,
        timezone: document.querySelectorAll('select')[1]?.value,
        emailNotifications: document.getElementById('emailNotifications')?.checked,
        smsNotifications: document.getElementById('smsNotifications')?.checked,
        pushNotifications: document.getElementById('pushNotifications')?.checked,
        sessionTimeout: document.querySelector('input[type="number"]')?.value,
        passwordPolicy: document.querySelectorAll('select')[2]?.value,
        twoFactorAuth: document.getElementById('twoFactorAuth')?.checked
    };
    
    console.log('Configuration data:', configData);
    
    // Simulate saving
    setTimeout(() => {
        showNotification('Configuration saved successfully!', 'success');
    }, 1000);
}

// Utility Functions
function refreshCurrentSection() {
    const activeSection = document.querySelector('.data-section.active');
    if (activeSection) {
        console.log('Refreshing section:', activeSection.id);
        // In a real application, you would reload the data for the current section
        showNotification('Section refreshed!', 'info');
    }
}

// File Upload Handling
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('importFile');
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
    
    // Toggle switch functionality
    const toggleSwitches = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            console.log('Toggle changed:', this.id, this.checked);
        });
    });
    
    // Configuration input change handlers
    const configInputs = document.querySelectorAll('.config-input, .config-select');
    configInputs.forEach(input => {
        input.addEventListener('change', function() {
            console.log('Configuration changed:', this.name || this.id, this.value);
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

// Filter Functions
function applyFilters() {
    const dataType = document.querySelector('select[class*="filter-select"]').value;
    const status = document.querySelectorAll('select[class*="filter-select"]')[1].value;
    const createdDate = document.querySelectorAll('select[class*="filter-select"]')[2].value;
    
    // Show notification
    showNotification('Filters applied successfully', 'success');
    
    // You can add more filter logic here
    console.log('Applied filters:', { dataType, status, createdDate });
}

function clearFilters() {
    // Reset select dropdowns
    const selects = document.querySelectorAll('select[class*="filter-select"]');
    selects.forEach(select => select.value = '');
    
    // Show notification
    showNotification('All filters cleared', 'info');
}

function resetConfiguration() {
    if (confirm('Are you sure you want to reset all configuration to default values?')) {
        console.log('Resetting configuration...');
        
        // Reset form values to defaults
        const systemNameInput = document.querySelector('input[value="Vehicle Valuation System"]');
        if (systemNameInput) systemNameInput.value = 'Vehicle Valuation System';
        
        const currencySelect = document.querySelector('select option[value="INR"]');
        if (currencySelect) currencySelect.selected = true;
        
        const timezoneSelect = document.querySelector('select option[value="IST"]');
        if (timezoneSelect) timezoneSelect.selected = true;
        
        // Reset toggles
        document.getElementById('emailNotifications').checked = true;
        document.getElementById('smsNotifications').checked = false;
        document.getElementById('pushNotifications').checked = true;
        document.getElementById('twoFactorAuth').checked = false;
        
        // Reset other inputs
        const sessionTimeoutInput = document.querySelector('input[type="number"]');
        if (sessionTimeoutInput) sessionTimeoutInput.value = '30';
        
        const passwordPolicySelect = document.querySelector('select option[value="strong"]');
        if (passwordPolicySelect) passwordPolicySelect.selected = true;
        
        showNotification('Configuration reset to defaults', 'success');
    }
} 