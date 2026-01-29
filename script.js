// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

// Initial check for elements in view
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Testimonial slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

const showSlide = (slideIndex) => {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
    currentSlide = slideIndex;
};

// Auto-rotate testimonials
const autoRotateTestimonials = () => {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
};

// Start auto-rotation
let testimonialInterval = setInterval(autoRotateTestimonials, 5000);

// Manual slide controls
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(testimonialInterval);
        showSlide(index);
        testimonialInterval = setInterval(autoRotateTestimonials, 5000);
    });
});

// Product card interactions
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    const quickViewBtn = card.querySelector('.quick-view-btn');
    const addToCartBtn = card.querySelector('.btn-add-cart');
    const buyNowBtn = card.querySelector('.btn-buy-now');
    
    // Quick view functionality
    if (quickViewBtn) {
        quickViewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productTitle = card.querySelector('h3').textContent;
            showNotification(`Quick view: ${productTitle}`);
        });
    }
    
    // Add to cart functionality
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productTitle = card.querySelector('h3').textContent;
            addToCart(productTitle);
        });
    }
    
    // Buy now functionality
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productTitle = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            buyNow(productTitle, price);
        });
    }
});

// Shopping cart functionality
let cart = [];
let cartCount = 0;

// Navigation buy now button functionality
const navBuyNowBtn = document.querySelector('.nav-cta-btn');
if (navBuyNowBtn) {
    navBuyNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cartCount > 0) {
            showNotification(`Proceeding to checkout with ${cartCount} item${cartCount > 1 ? 's' : ''}...`);
            setTimeout(() => {
                showNotification('Redirecting to checkout...');
            }, 1500);
        } else {
            showNotification('Your cart is empty! Add some products first.');
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }
    });
}

const addToCart = (productName) => {
    cart.push(productName);
    cartCount++;
    updateCartUI();
    showNotification(`${productName} added to cart!`);
};

const updateCartUI = () => {
    const cartButtons = document.querySelectorAll('.nav-cta-btn');
    cartButtons.forEach(btn => {
        if (cartCount > 0) {
            btn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cartCount})`;
        } else {
            btn.innerHTML = `<i class="fas fa-shopping-cart"></i> Buy Now`;
        }
    });
};

const buyNow = (productName, price) => {
    showNotification(`Processing purchase: ${productName} - ${price}`);
    // In a real application, this would redirect to checkout
    setTimeout(() => {
        showNotification('Redirecting to checkout...');
    }, 1500);
};

// Notification system
const showNotification = (message) => {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    
    // Add animation keyframes if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
};

// CTA button interactions
const ctaButtons = document.querySelectorAll('.cta .btn-primary, .cta .btn-secondary');
ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Free Trial')) {
            showNotification('Starting your 14-day free trial!');
        } else if (btn.textContent.includes('Schedule Demo')) {
            showNotification('Opening demo scheduler...');
        }
    });
});

// Hero button interactions
const heroButtons = document.querySelectorAll('.hero-buttons .btn-primary, .hero-buttons .btn-secondary');
heroButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Get Started')) {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        } else if (btn.textContent.includes('Watch Demo')) {
            showNotification('Loading demo video...');
        }
    });
});

// Form validation (if contact forms are added)
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Performance optimization - Debounce scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Debounced scroll handler
const debouncedScrollHandler = debounce(() => {
    animateOnScroll();
    
    // Update navbar state
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Lazy loading for images (if real images are added)
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// Initialize lazy loading
lazyLoadImages();

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

// Remove keyboard navigation class when using mouse
document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add keyboard navigation styles
if (!document.querySelector('#keyboard-nav-styles')) {
    const style = document.createElement('style');
    style.id = 'keyboard-nav-styles';
    style.textContent = `
        .keyboard-nav *:focus {
            outline: 2px solid var(--primary-color) !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(style);
}

// Page load animations
window.addEventListener('load', () => {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Show welcome notification after a short delay
    setTimeout(() => {
        showNotification('Welcome to Kainat Javed! 🚀');
    }, 1000);
});

// Add loaded class styles
if (!document.querySelector('#page-load-styles')) {
    const style = document.createElement('style');
    style.id = 'page-load-styles';
    style.textContent = `
        body:not(.loaded) .animate-fade-in,
        body:not(.loaded) .animate-fade-in-delay,
        body:not(.loaded) .animate-fade-in-delay-2,
        body:not(.loaded) .animate-slide-in {
            opacity: 0;
        }
    `;
    document.head.appendChild(style);
}

// Console welcome message
console.log('%c🚀 Kainat Javed - Professional Business Solutions', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cBuilt with modern web technologies for optimal performance', 'font-size: 14px; color: #6b7280;');
