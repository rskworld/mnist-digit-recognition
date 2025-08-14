/**
 * Main JavaScript for Handwritten Digit Recognition
 * Handles the drawing canvas, API interactions, and UI enhancements
 */

document.addEventListener('DOMContentLoaded', function() {
    // Back to Top Button
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide back to top button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('active');
        } else {
            backToTopButton.classList.remove('active');
        }
    });
    
    // Smooth scroll to top when button is clicked
    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
            
            // In a real application, you would send this data to your server
            // For demo purposes, we'll simulate a successful submission
            setTimeout(() => {
                // Show success message
                const successAlert = `
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <i class="fas fa-check-circle me-2"></i>
                        Thank you for your message! We'll get back to you soon.
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                `;
                
                // Insert alert before the form
                contactForm.insertAdjacentHTML('beforebegin', successAlert);
                
                // Reset form
                contactForm.reset();
                
                // Reset button state
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
                
                // Scroll to the success message
                const alertElement = contactForm.previousElementSibling;
                alertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
            }, 1500);
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    window.location.hash = targetId;
                }
            }
        });
    });
    
    // Add animation to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-fadeInUp');
            }
        });
    };
    
    // Run once on page load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

/**
 * Initialize the drawing canvas functionality
 */
function initDrawingCanvas() {
    const canvas = document.getElementById('drawing-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const predictBtn = document.getElementById('predict-btn');
    const clearBtn = document.getElementById('clear-btn');
    const resultDiv = document.getElementById('result');
    const canvasContainer = document.getElementById('canvas-container');
    const canvasPlaceholder = document.getElementById('canvas-placeholder');
    
    // Drawing state
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    let lineWidth = 15;
    
    // Set canvas background to white
    function initCanvas() {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#000';
        ctx.lineJoin = 'round';
    }
    
    // Initialize canvas
    initCanvas();
    
    // Start drawing
    function startDrawing(e) {
        isDrawing = true;
        [lastX, lastY] = getMousePos(canvas, e);
        canvasPlaceholder.style.display = 'none';
        draw(e); // Draw a dot on click
    }
    
    // Draw on canvas
    function draw(e) {
        if (!isDrawing) return;
        
        const [x, y] = getMousePos(canvas, e);
        
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        // Draw a circle at the current position to prevent gaps in the line
        ctx.beginPath();
        ctx.arc(x, y, lineWidth/2, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();
        
        [lastX, lastY] = [x, y];
    }
    
    // Stop drawing
    function stopDrawing() {
        isDrawing = false;
    }
    
    // Get mouse/touch position relative to canvas
    function getMousePos(canvas, evt) {
        const rect = canvas.getBoundingClientRect();
        let clientX, clientY;
        
        if (evt.touches) {
            // Touch event
            clientX = evt.touches[0].clientX;
            clientY = evt.touches[0].clientY;
        } else {
            // Mouse event
            clientX = evt.clientX;
            clientY = evt.clientY;
        }
        
        return [
            ((clientX - rect.left) / (rect.right - rect.left)) * canvas.width,
            ((clientY - rect.top) / (rect.bottom - rect.top)) * canvas.height
        ];
    }
    
    // Clear the canvas
    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        initCanvas();
        resultDiv.innerHTML = '';
        canvasPlaceholder.style.display = 'flex';
    }
    
    // Predict the drawn digit
    async function predictDigit() {
        // Show loading state
        resultDiv.innerHTML = `
            <div class="text-center">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Predicting...</p>
            </div>
        `;
        
        try {
            // Convert canvas to blob
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
            
            // Create form data
            const formData = new FormData();
            formData.append('file', blob, 'digit.png');
            
            // Send to server for prediction
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.error) {
                throw new Error(result.error);
            }
            
            // Display prediction result
            const confidence = (result.confidence * 100).toFixed(2);
            resultDiv.innerHTML = `
                <div class="alert alert-success">
                    <h4 class="alert-heading">Prediction: ${result.digit}</h4>
                    <p class="mb-0">Confidence: ${confidence}%</p>
                </div>
                <div class="progress">
                    <div class="progress-bar bg-success" 
                         role="progressbar" 
                         style="width: ${confidence}%" 
                         aria-valuenow="${confidence}" 
                         aria-valuemin="0" 
                         aria-valuemax="100">
                        ${confidence}%
                    </div>
                </div>
            `;
            
        } catch (error) {
            console.error('Prediction error:', error);
            resultDiv.innerHTML = `
                <div class="alert alert-danger">
                    <h5 class="alert-heading">Error</h5>
                    <p class="mb-0">${error.message || 'Failed to make prediction. Please try again.'}</p>
                </div>
            `;
        }
    }
    
    // Event Listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch support
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousedown', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    }, { passive: false });
    
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    }, { passive: false });
    
    canvas.addEventListener('touchend', (e) => {
        e.preventDefault();
        const mouseEvent = new MouseEvent('mouseup');
        canvas.dispatchEvent(mouseEvent);
    }, { passive: false });
    
    // Prevent scrolling when touching the canvas
    document.body.addEventListener('touchstart', (e) => {
        if (e.target === canvas) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Button event listeners
    if (clearBtn) clearBtn.addEventListener('click', clearCanvas);
    if (predictBtn) predictBtn.addEventListener('click', predictDigit);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Space to clear
        if (e.code === 'Space' && !e.target.matches('input, textarea, select')) {
            e.preventDefault();
            clearCanvas();
        }
        // Enter to predict (only when not in a form field)
        else if (e.code === 'Enter' && !e.target.matches('input, textarea, select')) {
            e.preventDefault();
            if (predictBtn) predictDigit();
        }
    });
    
    // Prevent right-click menu on canvas
    canvas.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
}

// Initialize the drawing canvas when the page loads
document.addEventListener('DOMContentLoaded', initDrawingCanvas);

// Add a helper function to handle touch events
function preventTouchMove(e) {
    e.preventDefault();
}

// Disable pull-to-refresh on mobile
document.addEventListener('touchmove', preventTouchMove, { passive: false });
