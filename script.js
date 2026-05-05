// ===========================
// TAB FUNCTIONALITY
// ===========================

document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Remove active class from all buttons and categories
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('.gallery-category').forEach(cat => {
            cat.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding category
        this.classList.add('active');
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
    });
});

// ===========================
// FADE-IN ON SCROLL ANIMATION
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    observer.observe(element);
});

// ===========================
// SMOOTH SCROLL ENHANCEMENT
// ===========================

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

// ===========================
// IMAGE LAZY LOADING
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// HEADER SHADOW ON SCROLL
// ===========================

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// ===========================
// CATEGORY IMAGE STAGGER ANIMATION
// ===========================

function staggerImageAnimation() {
    const images = document.querySelectorAll('.image-item');
    images.forEach((img, index) => {
        img.style.animation = `slideUp 0.6s ease ${index * 0.1}s forwards`;
        img.style.opacity = '0';
    });
}

// Call stagger animation when category changes
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', function() {
        setTimeout(staggerImageAnimation, 50);
    });
});

// Initialize stagger animation on load
window.addEventListener('load', staggerImageAnimation);

// ===========================
// MOBILE MENU OPTIMIZATION
// ===========================

const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Optional: Close mobile menu if it exists
        // This is useful if you add a hamburger menu later
    });
});

// ===========================
// FORM VALIDATION & WHATSAPP INTEGRATION
// ===========================

// Pre-filled WhatsApp message format
const whatsappPhone = '919876543210'; // Replace with actual number
const whatsappMessage = 'Hi, I am interested in your embroidery designs';

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Link is already properly formatted, just tracking
        console.log('WhatsApp link clicked');
    });
});

// ===========================
// DYNAMICALLY UPDATE ACTIVE NAV LINK
// ===========================

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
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

// ===========================
// TOUCH SUPPORT FOR MOBILE
// ===========================

let touchStartX = 0;
let touchEndX = 0;

const gallerySection = document.querySelector('.gallery');

if (gallerySection) {
    gallerySection.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    gallerySection.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
}

function handleSwipe() {
    const tabs = document.querySelectorAll('.tab-btn');
    const activeTab = document.querySelector('.tab-btn.active');
    const activeIndex = Array.from(tabs).indexOf(activeTab);

    if (touchEndX < touchStartX - 50) {
        // Swiped left - next category
        const nextIndex = (activeIndex + 1) % tabs.length;
        tabs[nextIndex].click();
    }
    if (touchEndX > touchStartX + 50) {
        // Swiped right - previous category
        const prevIndex = (activeIndex - 1 + tabs.length) % tabs.length;
        tabs[prevIndex].click();
    }
}

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Throttle scroll events for better performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

window.addEventListener('scroll', throttle(function() {
    // Additional scroll-based optimizations can go here
}, 100));

// ===========================
// PRINT OPTIMIZATION
// ===========================

window.addEventListener('beforeprint', function() {
    document.body.style.backgroundColor = 'white';
});

window.addEventListener('afterprint', function() {
    document.body.style.backgroundColor = '#fafaf8';
});

// ===========================
// ACCESSIBILITY ENHANCEMENTS
// ===========================

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or menus if added in future
    }
});

// Focus management for keyboard navigation
const focusableElements = document.querySelectorAll('button, a, input');
focusableElements.forEach((element, index) => {
    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            // Tab navigation is handled by default, but this allows custom styling
            this.classList.add('focused');
        }
    });
    
    element.addEventListener('blur', function() {
        this.classList.remove('focused');
    });
});

// ===========================
// PAGE LOAD ANIMATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Add a small delay to trigger CSS animations
    document.body.style.opacity = '1';
    
    // Log that page is ready
    console.log('Saritha Embroidarie website loaded successfully');
});

// Ensure body is visible when page loads
window.addEventListener('load', function() {
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '1';
});

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Function to copy text to clipboard (for future use)
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('Text copied to clipboard');
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    }
}

// Function to generate WhatsApp link
function generateWhatsAppLink(message = '') {
    const baseUrl = 'https://wa.me/' + whatsappPhone;
    const finalMessage = message || whatsappMessage;
    return `${baseUrl}?text=${encodeURIComponent(finalMessage)}`;
}

// ===========================
// ANALYTICS PLACEHOLDER
// ===========================

// You can add Google Analytics or other tracking here
// Example:
// gtag('event', 'page_view', {
//   page_path: window.location.pathname,
//   page_title: document.title
// });

console.log('%c Saritha Embroidarie', 'color: #d4af37; font-size: 16px; font-weight: bold;');
console.log('%cBeautiful Custom Embroidery Designs', 'color: #666; font-style: italic;');
