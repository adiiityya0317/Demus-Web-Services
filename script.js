/* ============================================
   DEMUS WEB SERVICES - JAVASCRIPT
   Interactive Features & Form Validation
   ============================================ */

/**
 * DOM Elements
 */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const contactForm = document.getElementById('contactForm');
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

/**
 * HAMBURGER MENU FUNCTIONALITY
 * Toggle mobile navigation menu
 */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

/**
 * Close hamburger menu when a link is clicked
 */
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

/**
 * SCROLL FUNCTIONALITY
 * Add shadow to navbar on scroll
 */
let lastScrollPos = 0;

window.addEventListener('scroll', () => {
    const currentScrollPos = window.scrollY;
    
    if (currentScrollPos > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollPos = currentScrollPos;
});

/**
 * SMOOTH SCROLLING
 * Smooth scroll to anchor links with offset for sticky navbar
 */
smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Skip if it's just a hash
        if (href === '#') return;
        
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            e.preventDefault();
            
            const offsetTop = targetElement.offsetTop - 80; // Account for sticky navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * AUTO-CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
 */
document.addEventListener('click', (e) => {
    const isClickInsideNav = navbar.contains(e.target);
    
    if (!isClickInsideNav && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

/**
 * FORM VALIDATION & SUBMISSION
 * Comprehensive form validation with error handling
 */

/**
 * Validate email format
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate form inputs
 */
function validateForm() {
    let isValid = true;
    
    // Clear all error messages first
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });
    
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
        field.classList.remove('error');
    });
    
    // Get form values
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    // Validate Name
    if (!name.value.trim()) {
        showError('nameError', 'Please enter your name');
        name.classList.add('error');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        name.classList.add('error');
        isValid = false;
    }
    
    // Validate Email
    if (!email.value.trim()) {
        showError('emailError', 'Please enter your email address');
        email.classList.add('error');
        isValid = false;
    } else if (!validateEmail(email.value.trim())) {
        showError('emailError', 'Please enter a valid email address');
        email.classList.add('error');
        isValid = false;
    }
    
    // Validate Subject
    if (!subject.value.trim()) {
        showError('subjectError', 'Please enter a subject');
        subject.classList.add('error');
        isValid = false;
    } else if (subject.value.trim().length < 3) {
        showError('subjectError', 'Subject must be at least 3 characters');
        subject.classList.add('error');
        isValid = false;
    }
    
    // Validate Message
    if (!message.value.trim()) {
        showError('messageError', 'Please enter your message');
        message.classList.add('error');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        message.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Display error message for a field
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Handle form submission
 */
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate form
        if (validateForm()) {
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message'),
                service: formData.get('service')
            };
            
            // Log the data (in production, you'd send this to a server)
            console.log('Form submitted with data:', data);
            
            // Show success message
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            
            // Reset form
            contactForm.reset();
            
            // Clear all error states
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.classList.remove('show');
            });
            
            document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
                field.classList.remove('error');
            });
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 5000);
        }
    });
}

/**
 * REAL-TIME FORM VALIDATION
 * Validate fields as user types/changes them
 */
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

if (nameInput) {
    nameInput.addEventListener('blur', () => {
        const nameError = document.getElementById('nameError');
        nameError.classList.remove('show');
        nameInput.classList.remove('error');
        
        if (!nameInput.value.trim()) {
            showError('nameError', 'Please enter your name');
            nameInput.classList.add('error');
        } else if (nameInput.value.trim().length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            nameInput.classList.add('error');
        }
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const emailError = document.getElementById('emailError');
        emailError.classList.remove('show');
        emailInput.classList.remove('error');
        
        if (!emailInput.value.trim()) {
            showError('emailError', 'Please enter your email address');
            emailInput.classList.add('error');
        } else if (!validateEmail(emailInput.value.trim())) {
            showError('emailError', 'Please enter a valid email address');
            emailInput.classList.add('error');
        }
    });
}

if (subjectInput) {
    subjectInput.addEventListener('blur', () => {
        const subjectError = document.getElementById('subjectError');
        subjectError.classList.remove('show');
        subjectInput.classList.remove('error');
        
        if (!subjectInput.value.trim()) {
            showError('subjectError', 'Please enter a subject');
            subjectInput.classList.add('error');
        } else if (subjectInput.value.trim().length < 3) {
            showError('subjectError', 'Subject must be at least 3 characters');
            subjectInput.classList.add('error');
        }
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', () => {
        const messageError = document.getElementById('messageError');
        messageError.classList.remove('show');
        messageInput.classList.remove('error');
        
        if (!messageInput.value.trim()) {
            showError('messageError', 'Please enter your message');
            messageInput.classList.add('error');
        } else if (messageInput.value.trim().length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            messageInput.classList.add('error');
        }
    });
}

/**
 * INTERSECTION OBSERVER
 * Animate elements when they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, value cards, and other elements
document.querySelectorAll('.service-card, .value-card, .stat-card, .faq-item').forEach(element => {
    observer.observe(element);
});

/**
 * ACTIVE PAGE INDICATOR
 * Update active nav link based on current page
 */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.remove('active');
        
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', setActiveNavLink);

/**
 * UTILITY FUNCTION
 * Debounce function to prevent excessive function calls
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * DYNAMIC RESIZE HANDLING
 * Handle responsive behavior on window resize
 */
const handleResize = debounce(() => {
    // Close mobile menu on resize to larger screen
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
}, 250);

window.addEventListener('resize', handleResize);

/**
 * PAGE LOAD ANALYTICS/TRACKING
 * Log when page loads (for future analytics integration)
 */
window.addEventListener('load', () => {
    console.log('Demus Web Services - Page Loaded Successfully');
    console.log('Current Page:', window.location.pathname);
});

/**
 * ACCESSIBILITY
 * Ensure keyboard navigation works properly
 */
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});
