// ===== DOM ELEMENTS =====
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const searchClose = document.getElementById('search-close');
const backToTop = document.getElementById('back-to-top');
const heroSlider = document.getElementById('hero-slider');
const heroDots = document.querySelectorAll('.dot');
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.t-dot');
const newsletterForm = document.getElementById('newsletter-form');
const contactForm = document.getElementById('contact-form');
const quickViewModal = document.getElementById('quick-view-modal');
const modalClose = document.getElementById('modal-close');

// ===== HEADER SCROLL =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    // Back to top button
    backToTop.classList.toggle('visible', scrollY > 600);
    lastScroll = scrollY;
});

// ===== MOBILE MENU =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
        // Active state
        navLinkItems.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== SEARCH =====
searchBtn.addEventListener('click', () => {
    searchOverlay.classList.toggle('active');
    if (searchOverlay.classList.contains('active')) {
        document.getElementById('search-input').focus();
    }
});
searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;
let slideInterval;

function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    heroDots.forEach(d => d.classList.remove('active'));
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    heroDots[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 6000);
}

heroDots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        goToSlide(parseInt(dot.dataset.slide));
        startSlider();
    });
});

startSlider();

// ===== PRODUCT FILTER =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        productCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== TESTIMONIALS SLIDER =====
let currentTestimonial = 0;
let testimonialInterval;

function goToTestimonial(index) {
    testimonialCards.forEach(c => c.classList.remove('active'));
    testimonialDots.forEach(d => d.classList.remove('active'));
    currentTestimonial = index;
    testimonialCards[currentTestimonial].classList.add('active');
    testimonialDots[currentTestimonial].classList.add('active');
}

function nextTestimonial() {
    goToTestimonial((currentTestimonial + 1) % testimonialCards.length);
}

testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(testimonialInterval);
        goToTestimonial(parseInt(dot.dataset.testimonial));
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
});

testimonialInterval = setInterval(nextTestimonial, 5000);

// ===== COUNTDOWN TIMER =====
function updateCountdown() {
    const target = new Date();
    target.setDate(target.getDate() + 12);
    target.setHours(23, 59, 59, 0);

    // Store the target date once
    if (!window.countdownTarget) {
        window.countdownTarget = target.getTime();
    }

    function tick() {
        const now = Date.now();
        const diff = window.countdownTarget - now;
        if (diff <= 0) return;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
}
updateCountdown();

// ===== BACK TO TOP =====
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

// Add reveal class to sections
document.querySelectorAll('.section-header, .category-card, .product-card, .traditional-card, .contact-card, .about-feature, .feature-item').forEach(el => {
    el.classList.add('reveal');
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 150;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === id) link.classList.add('active');
            });
        }
    });
});

// ===== QUICK VIEW MODAL =====
document.querySelectorAll('.action-btn[aria-label="Quick view"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const img = card.querySelector('.product-img').src;
        const name = card.querySelector('.product-name').textContent;
        const category = card.querySelector('.product-category').textContent;
        const price = card.querySelector('.product-price').innerHTML;
        const rating = card.querySelector('.product-rating').innerHTML;

        document.getElementById('modal-img').src = img;
        document.getElementById('modal-name').textContent = name;
        document.getElementById('modal-category').textContent = category;
        document.getElementById('modal-price').innerHTML = price;
        document.getElementById('modal-rating').innerHTML = rating;

        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', () => {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
});

quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== SIZE BUTTONS =====
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// ===== WISHLIST TOGGLE =====
document.querySelectorAll('.action-btn[aria-label="Add to wishlist"]').forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        icon.classList.toggle('far');
        icon.classList.toggle('fas');
        icon.style.color = icon.classList.contains('fas') ? '#e74c3c' : '';
    });
});

// ===== NEWSLETTER FORM =====
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value;
    if (email) {
        const btn = newsletterForm.querySelector('.btn');
        btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        btn.style.background = '#2E7D32';
        setTimeout(() => {
            btn.innerHTML = '<span>Subscribe</span><i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            document.getElementById('newsletter-email').value = '';
        }, 3000);
    }
});

// ===== CONTACT FORM =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = '#2E7D32';
        contactForm.reset();
        setTimeout(() => {
            btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
        }, 3000);
    }, 1500);
});

// ===== ADD TO CART ANIMATION =====
document.querySelectorAll('.action-btn[aria-label="Add to cart"]').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#2E7D32';
        btn.style.color = 'white';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-shopping-bag"></i>';
            btn.style.background = '';
            btn.style.color = '';
        }, 2000);
    });
});

// ===== SMOOTH ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== CHATBOT WIDGET =====
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotIconOpen = document.getElementById('chatbot-icon-open');
const chatbotIconClose = document.getElementById('chatbot-icon-close');

chatbotToggle.addEventListener('click', () => {
    const isOpen = chatbotWindow.classList.toggle('active');
    chatbotIconOpen.style.display = isOpen ? 'none' : '';
    chatbotIconClose.style.display = isOpen ? '' : 'none';
});

// Close chatbot when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.chatbot-widget') && chatbotWindow.classList.contains('active')) {
        chatbotWindow.classList.remove('active');
        chatbotIconOpen.style.display = '';
        chatbotIconClose.style.display = 'none';
    }
});
