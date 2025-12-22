// Data Collection JavaScript

let currentStep = 1;
let capturedPhotos = {};
let stream = null;
let currentPhotoType = null;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeDataCollection();
    setupRatingStars();
});

function initializeDataCollection() {
    // Get task ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const taskId = urlParams.get('task');
    
    if (taskId) {
        document.getElementById('taskId').textContent = taskId;
    }
    
    // Load saved progress
    loadProgress();
}

// Step Navigation
function nextStep(step) {
    if (validateCurrentStep()) {
        currentStep = step;
        updateStepDisplay();
        saveProgress();
    }
}

function previousStep(step) {
    currentStep = step;
    updateStepDisplay();
}

function updateStepDisplay() {
    // Hide all steps
    document.querySelectorAll('.assessment-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    document.getElementById(`step${currentStep}`).classList.add('active');
    
    // Update progress indicator
    updateProgressIndicator();
}

function updateProgressIndicator() {
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNumber === currentStep) {
            step.classList.add('active');
        } else if (stepNumber < currentStep) {
            step.classList.add('completed');
        }
    });
}

function validateCurrentStep() {
    const currentStepElement = document.getElementById(`step${currentStep}`);
    const requiredFields = currentStepElement.querySelectorAll('input[required], select[required]');
    
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            showNotification(`Please fill in ${field.previousElementSibling.textContent}`, 'error');
            field.focus();
            return false;
        }
    }
    
    return true;
}

// Photo Capture
function capturePhoto(photoType) {
    currentPhotoType = photoType;
    showCameraModal();
}

function showCameraModal() {
    const modal = document.getElementById('cameraModal');
    modal.classList.add('show');
    startCamera();
}

function closeCameraModal() {
    const modal = document.getElementById('cameraModal');
    modal.classList.remove('show');
    stopCamera();
}

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'environment',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            } 
        });
        
        const video = document.getElementById('camera');
        video.srcObject = stream;
    } catch (error) {
        console.error('Error accessing camera:', error);
        showNotification('Unable to access camera. Please check permissions.', 'error');
    }
}

function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
}

function takePhoto() {
    const video = document.getElementById('camera');
    const canvas = document.getElementById('canvas');
    const context = canvas.getContext('2d');
    
    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert to blob
    canvas.toBlob(function(blob) {
        capturedPhotos[currentPhotoType] = blob;
        updatePhotoItem(currentPhotoType);
        closeCameraModal();
        showNotification('Photo captured successfully!', 'success');
    }, 'image/jpeg', 0.8);
}

function updatePhotoItem(photoType) {
    const photoItem = document.querySelector(`[data-photo="${photoType}"]`);
    const placeholder = photoItem.querySelector('.photo-placeholder');
    const captureBtn = photoItem.querySelector('.capture-btn');
    
    // Update placeholder
    placeholder.innerHTML = `
        <i class="fas fa-check-circle" style="color: #10b981;"></i>
        <span style="color: #10b981;">Photo Captured</span>
    `;
    
    // Update button
    captureBtn.innerHTML = '<i class="fas fa-redo"></i> Retake';
    captureBtn.classList.add('captured');
    captureBtn.onclick = () => retakePhoto(photoType);
    
    // Update item styling
    photoItem.classList.add('captured');
}

function retakePhoto(photoType) {
    delete capturedPhotos[photoType];
    const photoItem = document.querySelector(`[data-photo="${photoType}"]`);
    const placeholder = photoItem.querySelector('.photo-placeholder');
    const captureBtn = photoItem.querySelector('.capture-btn');
    
    // Reset placeholder
    placeholder.innerHTML = `
        <i class="fas fa-camera"></i>
        <span>${getPhotoTypeName(photoType)}</span>
    `;
    
    // Reset button
    captureBtn.innerHTML = '<i class="fas fa-camera"></i> Capture';
    captureBtn.classList.remove('captured');
    captureBtn.onclick = () => capturePhoto(photoType);
    
    // Reset item styling
    photoItem.classList.remove('captured');
}

function getPhotoTypeName(photoType) {
    const names = {
        'front': 'Front View',
        'rear': 'Rear View',
        'left': 'Left Side',
        'right': 'Right Side',
        'damage': 'Damage Areas',
        'tires': 'Tires & Wheels',
        'dashboard': 'Dashboard',
        'seats': 'Seats',
        'odometer': 'Odometer',
        'interior-damage': 'Interior Damage',
        'engine': 'Engine Bay',
        'rc-book': 'RC Book',
        'insurance': 'Insurance',
        'puc': 'PUC Certificate'
    };
    
    return names[photoType] || photoType;
}

function switchCamera() {
    stopCamera();
    setTimeout(() => {
        startCamera();
    }, 100);
}

// Rating Stars
function setupRatingStars() {
    document.querySelectorAll('.rating-stars').forEach(starGroup => {
        const stars = starGroup.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                setRating(stars, index + 1);
            });
        });
    });
}

function setRating(stars, rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Progress Management
function saveProgress() {
    const progress = {
        currentStep: currentStep,
        capturedPhotos: Object.keys(capturedPhotos),
        formData: getFormData()
    };
    
    localStorage.setItem('assessmentProgress', JSON.stringify(progress));
}

function loadProgress() {
    const savedProgress = localStorage.getItem('assessmentProgress');
    
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        currentStep = progress.currentStep || 1;
        
        // Restore captured photos
        progress.capturedPhotos.forEach(photoType => {
            // In a real app, you'd restore the actual photo data
            updatePhotoItem(photoType);
        });
        
        // Restore form data
        if (progress.formData) {
            restoreFormData(progress.formData);
        }
        
        updateStepDisplay();
    }
}

function getFormData() {
    const formData = {};
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        if (input.name || input.id) {
            const key = input.name || input.id;
            formData[key] = input.value;
        }
    });
    
    return formData;
}

function restoreFormData(formData) {
    Object.keys(formData).forEach(key => {
        const input = document.querySelector(`[name="${key}"], #${key}`);
        if (input) {
            input.value = formData[key];
        }
    });
}

// Assessment Submission
function submitAssessment() {
    if (!validateAssessment()) {
        return;
    }
    
    // Show confirmation
    if (confirm('Are you sure you want to submit this assessment? This action cannot be undone.')) {
        // Collect all data
        const assessmentData = {
            taskId: document.getElementById('taskId').textContent,
            formData: getFormData(),
            photos: Object.keys(capturedPhotos),
            timestamp: new Date().toISOString(),
            officerId: getCurrentOfficerId()
        };
        
        // Simulate submission
        showNotification('Submitting assessment...', 'info');
        
        setTimeout(() => {
            // Clear saved progress
            localStorage.removeItem('assessmentProgress');
            
            showNotification('Assessment submitted successfully!', 'success');
            
            // Redirect to tasks page
            setTimeout(() => {
                window.location.href = 'tasks.html';
            }, 2000);
        }, 2000);
    }
}

function validateAssessment() {
    // Check if all required photos are captured
    const requiredPhotos = ['front', 'rear', 'left', 'right', 'odometer'];
    const missingPhotos = requiredPhotos.filter(photo => !capturedPhotos[photo]);
    
    if (missingPhotos.length > 0) {
        showNotification(`Please capture the following photos: ${missingPhotos.join(', ')}`, 'error');
        return false;
    }
    
    // Check if assessment is complete
    const requiredFields = document.querySelectorAll('input[required], select[required]');
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            showNotification(`Please fill in ${field.previousElementSibling.textContent}`, 'error');
            field.focus();
            return false;
        }
    }
    
    return true;
}

function saveProgress() {
    showNotification('Progress saved!', 'success');
    // In a real app, this would save to server
}

// Utility Functions
function getCurrentOfficerId() {
    // Get from localStorage or session
    return localStorage.getItem('officerId') || 'OFFICER001';
}

function showNotification(message, type = 'info') {
    // Use the notification function from main.js if available
    if (window.VehicleValuationSystem && window.VehicleValuationSystem.showNotification) {
        window.VehicleValuationSystem.showNotification(message, type);
    } else {
        // Fallback notification
        alert(message);
    }
}

// Auto-save progress periodically
setInterval(saveProgress, 30000); // Save every 30 seconds

// Handle page unload
window.addEventListener('beforeunload', function(e) {
    if (Object.keys(capturedPhotos).length > 0) {
        e.preventDefault();
        e.returnValue = 'You have unsaved progress. Are you sure you want to leave?';
    }
}); 
}); 