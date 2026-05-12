// ======================== DARK MODE TOGGLE ========================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Load theme preference from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    updateThemeIcon('light');
} else {
    updateThemeIcon('moon');
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark ? 'light' : 'moon');
});

function updateThemeIcon(icon) {
    const iconElement = themeToggle.querySelector('i');
    iconElement.className = icon === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

// ======================== MOBILE MENU TOGGLE ========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ======================== NAVIGATION ACTIVE STATE ========================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ======================== CONTACT FORM VALIDATION & SUBMISSION ========================
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (Nigerian format and others)
const phoneRegex = /^[0-9\+\-\s\(\)]{7,}$/;

// Form validation
function validateForm() {
    let isValid = true;

    // Validate Name
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'Name must be at least 2 characters long';
        isValid = false;
    } else {
        nameError.textContent = '';
    }

    // Validate Email
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address';
        isValid = false;
    } else {
        emailError.textContent = '';
    }

    // Validate Phone
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneError.textContent = 'Please enter a valid phone number';
        isValid = false;
    } else {
        phoneError.textContent = '';
    }

    // Validate Service
    const serviceInput = document.getElementById('service');
    const serviceError = document.getElementById('serviceError');
    if (serviceInput.value === '') {
        serviceError.textContent = 'Please select a service';
        isValid = false;
    } else {
        serviceError.textContent = '';
    }

    // Validate Message
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Message must be at least 10 characters long';
        isValid = false;
    } else {
        messageError.textContent = '';
    }

    return isValid;
}

// Handle form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
        formNote.textContent = 'Please fix the errors above';
        formNote.classList.remove('success');
        formNote.classList.add('error');
        return;
    }

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Prepare form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString()
    };

    try {
        // Simulate form submission (in production, this would send to a backend)
        // For now, we'll show a success message and store locally
        
        // Store in localStorage for demo purposes
        const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));

        // Show success message
        formNote.textContent = 'Thank you! Your message has been sent successfully. We will contact you soon.';
        formNote.classList.remove('error');
        formNote.classList.add('success');

        // Reset form
        contactForm.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            formNote.textContent = '';
        }, 5000);

        // Log to console (for testing)
        console.log('Form submitted:', formData);

    } catch (error) {
        console.error('Error submitting form:', error);
        formNote.textContent = 'An error occurred. Please try again later or contact us directly.';
        formNote.classList.remove('success');
        formNote.classList.add('error');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// ======================== REAL-TIME FORM VALIDATION ========================
document.getElementById('name').addEventListener('blur', () => {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'Name must be at least 2 characters long';
    } else {
        nameError.textContent = '';
    }
});

document.getElementById('email').addEventListener('blur', () => {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address';
    } else {
        emailError.textContent = '';
    }
});

document.getElementById('phone').addEventListener('blur', () => {
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneError.textContent = 'Please enter a valid phone number';
    } else {
        phoneError.textContent = '';
    }
});

document.getElementById('message').addEventListener('blur', () => {
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Message must be at least 10 characters long';
    } else {
        messageError.textContent = '';
    }
});

// ======================== SMOOTH SCROLL BEHAVIOR ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ======================== PAGE LOAD ANIMATIONS ========================
window.addEventListener('load', () => {
    // Animate service cards on load
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
    });
});

// ======================== INTERSECTION OBSERVER FOR ANIMATIONS ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = `fadeInUp 0.6s ease-out`;
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ======================== SCROLL TO TOP BUTTON ========================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
document.body.appendChild(scrollToTopBtn);

// Add CSS for scroll to top button
const style = document.createElement('style');
style.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(255, 140, 0, 0.4);
    }

    .scroll-to-top.show {
        display: flex;
    }

    .scroll-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 16px rgba(255, 140, 0, 0.6);
    }

    @media (max-width: 480px) {
        .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 40px;
            height: 40px;
            font-size: 1rem;
        }
    }
`;
document.head.appendChild(style);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// Scroll to top on button click
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ======================== CONTACT BUTTON WHATSAPP INTEGRATION ========================
// Add WhatsApp button functionality
document.addEventListener('DOMContentLoaded', () => {
    // You can add WhatsApp integration by using WhatsApp Web API
    // Example: window.open('https://wa.me/+2347037402240?text=Hello SUNNYDYNAMIC TECH');
});

// ======================== FORM AUTO-FILL WITH PHONE ========================
// Auto-populate phone number from URL query parameter if available
const urlParams = new URLSearchParams(window.location.search);
const phoneParam = urlParams.get('phone');
if (phoneParam) {
    document.getElementById('phone').value = phoneParam;
}

// ======================== PERFORMANCE OPTIMIZATION ========================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('SUNNYDYNAMIC TECH - Portfolio Site Loaded Successfully!');
