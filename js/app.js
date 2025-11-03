/* ============================================
   WebFlux57 - Landing Page JavaScript
   ============================================ */

// ============================================
// Theme Toggle Functionality
// ============================================
(function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply theme on page load
    body.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const themeIcon = themeToggle.querySelector('.theme-icon');
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
})();

// ============================================
// Mobile Menu Toggle
// ============================================
(function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('nav');
    const navList = document.querySelector('.nav-list');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navList.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navList.classList.remove('active');
        });
    });
})();

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
(function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip empty hash
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
})();

// ============================================
// Intersection Observer for Scroll Animations
// ============================================
(function initializeScrollAnimations() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        // Remove animation classes and show content immediately
        document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => {
            el.style.opacity = '1';
            el.style.animation = 'none';
        });
        return;
    }
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('animate');
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => {
        observer.observe(el);
    });
})();

// ============================================
// Contact Form Validation & Submission
// ============================================
(function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('form-message');
    const submitBtn = contactForm.querySelector('.btn-submit');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Phone validation regex (optional, accepts various formats)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    
    // Real-time validation
    nameInput.addEventListener('blur', () => validateField(nameInput, 'Name is required', isEmpty));
    emailInput.addEventListener('blur', () => validateField(emailInput, 'Valid email is required', isEmail));
    phoneInput.addEventListener('blur', () => validateField(phoneInput, 'Enter a valid phone number', isValidPhone, true));
    messageInput.addEventListener('blur', () => validateField(messageInput, 'Message is required', isEmpty));
    
    function isEmpty(value) {
        return value.trim().length === 0;
    }
    
    function isEmail(value) {
        return emailRegex.test(value);
    }
    
    function isValidPhone(value) {
        // Phone is optional, so if empty, it's valid
        if (value.trim() === '') return true;
        // If filled, check format
        return phoneRegex.test(value) && value.trim().length >= 10;
    }
    
    function validateField(field, errorMsg, validator, optional = false) {
        const value = field.value.trim();
        const errorElement = field.parentElement.querySelector('.error-message');
        
        // If optional and empty, clear error
        if (optional && value === '') {
            field.classList.remove('error');
            errorElement.textContent = '';
            return true;
        }
        
        // Validate
        if (validator(value)) {
            field.classList.remove('error');
            errorElement.textContent = '';
            return true;
        } else {
            field.classList.add('error');
            errorElement.textContent = errorMsg;
            return false;
        }
    }
    
    function clearFormErrors() {
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.remove('error');
            input.parentElement.querySelector('.error-message').textContent = '';
        });
    }
    
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    function hideFormMessage() {
        formMessage.textContent = '';
        formMessage.className = 'form-message';
    }
    
    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Hide previous messages
        hideFormMessage();
        clearFormErrors();
        
        // Validate all fields
        const isValidName = validateField(nameInput, 'Name is required', isEmpty);
        const isValidEmail = validateField(emailInput, 'Valid email is required', isEmail);
        const isValidPhone = validateField(phoneInput, 'Enter a valid phone number', isValidPhone, true);
        const isValidMessage = validateField(messageInput, 'Message is required', isEmpty);
        
        if (!isValidName || !isValidEmail || !isValidPhone || !isValidMessage) {
            showFormMessage('Please correct the errors above.', 'error');
            return;
        }
        
        // Disable submit button and show loading
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        // Get form action URL
        const formAction = contactForm.getAttribute('action');
        
        // Check if using Formspree or Netlify
        const isFormspree = formAction.includes('formspree.io') && !formAction.includes('YOUR_FORM_ID');
        const isNetlify = contactForm.hasAttribute('data-netlify');
        
        try {
            // Check if we're in a Netlify environment
            if (isNetlify && window.location.hostname.includes('netlify')) {
                // Submit to Netlify forms
                await submitToNetlify();
            } else if (isFormspree) {
                // Submit to Formspree
                await submitToFormspree();
            } else {
                // Simulate form submission for demo/testing
                setTimeout(() => {
                    handleFormSuccess();
                }, 1500);
            }
        } catch (error) {
            handleFormError(error);
        }
    });
    
    async function submitToFormspree() {
        const formAction = contactForm.getAttribute('action');
        const formData = new FormData(contactForm);
        
        const response = await fetch(formAction, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            handleFormSuccess();
        } else {
            throw new Error('Form submission failed. Please try again.');
        }
    }
    
    async function submitToNetlify() {
        const formData = new FormData(contactForm);
        
        const response = await fetch('/', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            handleFormSuccess();
        } else {
            throw new Error('Form submission failed. Please try again.');
        }
    }
    
    function handleFormSuccess() {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        
        showFormMessage("Thanks! Your message has been sent. We'll get back within 24 hours.", 'success');
        contactForm.reset();
    }
    
    function handleFormError(error) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        
        showFormMessage(error.message || 'Something went wrong. Please try again later.', 'error');
    }
})();

// ============================================
// Header Shadow on Scroll
// ============================================
(function initializeHeaderScrollEffect() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
})();

// ============================================
// Initialize on Page Load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('WebFlux57 landing page loaded successfully!');
    
    // Add any additional initialization here
});

