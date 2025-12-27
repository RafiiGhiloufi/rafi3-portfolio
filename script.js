// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';

// Set initial theme
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
    
    // Add click animation
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 150);
});

function updateThemeIcon() {
    const theme = document.documentElement.getAttribute('data-theme');
    const moon = themeToggle.querySelector('.fa-moon');
    const sun = themeToggle.querySelector('.fa-sun');
    
    if (theme === 'dark') {
        moon.style.opacity = '0';
        moon.style.transform = 'rotate(-90deg)';
        sun.style.opacity = '1';
        sun.style.transform = 'rotate(0deg)';
    } else {
        moon.style.opacity = '1';
        moon.style.transform = 'rotate(0deg)';
        sun.style.opacity = '0';
        sun.style.transform = 'rotate(90deg)';
    }
}

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    mobileMenuBtn.classList.toggle('active');
});

// Animate Stats Counter
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.getAttribute('data-count') === '100' ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate stats when hero section is visible
            if (entry.target.id === 'home') {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    animateCounter(stat, target, 2000);
                });
            }
            
            // Add animation class to visible elements
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Button Hover Effects
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .contact-btn');

buttons.forEach(button => {
    button.addEventListener('mouseenter', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.setProperty('--mouse-x', `${x}px`);
        button.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Copy Discord username
const discordBtn = document.querySelector('.contact-card:first-child .contact-btn');
discordBtn.addEventListener('click', () => {
    const username = discordBtn.getAttribute('data-text');
    navigator.clipboard.writeText(username).then(() => {
        const originalText = discordBtn.innerHTML;
        discordBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            discordBtn.innerHTML = originalText;
        }, 2000);
    });
});

// Project Button Animation
const projectBtn = document.getElementById('projectBtn');
projectBtn.addEventListener('click', () => {
    projectBtn.innerHTML = 'Sending <i class="fas fa-spinner fa-spin"></i>';
    setTimeout(() => {
        projectBtn.innerHTML = 'Sent! <i class="fas fa-check"></i>';
        setTimeout(() => {
            projectBtn.innerHTML = 'Start a Project <i class="fas fa-paper-plane"></i>';
        }, 2000);
    }, 1500);
});

// Scroll animations
let lastScroll = 0;
const nav = document.querySelector('.glass-nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Navbar background on scroll
    if (currentScroll > 100) {
        nav.style.background = 'var(--nav-bg)';
        nav.style.backdropFilter = 'blur(20px)';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'blur(0px)';
    }
    
    // Parallax effect for floating shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(currentScroll * speed);
        shape.style.transform = `translateY(${yPos}px)`;
    });
    
    lastScroll = currentScroll;
});

// Typing animation for hero title
const heroTitle = document.querySelector('.hero-title');
const words = heroTitle.querySelectorAll('.title-word');

words.forEach((word, index) => {
    word.style.animationDelay = `${index * 0.3}s`;
});

// Initialize with some animations
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Animate floating cards
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 2}s`;
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Add hover sound effect simulation
const interactiveElements = document.querySelectorAll('.service-card, .showcase-item, .contact-card');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.transform = 'translateY(-10px)';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translateY(0)';
    });
});

// Dynamic gradient animation
function updateGradientPosition() {
    const gradient = document.querySelector('.theme-toggle');
    const x = Math.sin(Date.now() / 10000) * 100;
    const y = Math.cos(Date.now() / 10000) * 100;
    
    document.documentElement.style.setProperty('--gradient-pos', `${x}% ${y}%`);
    requestAnimationFrame(updateGradientPosition);
}

updateGradientPosition();