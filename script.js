// ===== SLIDE NAVIGATION TOGGLE =====
const navTrigger = document.getElementById('navTrigger');
const slideNav = document.getElementById('slideNav');
const navOverlay = document.getElementById('navOverlay');
const navItems = document.querySelectorAll('.nav-item');


navTrigger.addEventListener('click', () => {
    slideNav.classList.toggle('active');
    const isExpanded = slideNav.classList.contains('active');
    navTrigger.setAttribute('aria-expanded', isExpanded);
 
    if (isExpanded) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

navOverlay.addEventListener('click', () => {
    slideNav.classList.remove('active');
    navTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
});


navItems.forEach(item => {
    item.addEventListener('click', () => {
        slideNav.classList.remove('active');
        navTrigger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        
        navItems.forEach(navItem => navItem.classList.remove('active'));
        item.classList.add('active');
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && slideNav.classList.contains('active')) {
        slideNav.classList.remove('active');
        navTrigger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${sectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
});

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('customCursor');
const cursorFollower = document.getElementById('cursorFollower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Cursor interactions
const interactiveElements = document.querySelectorAll('a, button, .skill-hex, .service-card');

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
    observer.observe(section);
});

// ===== SKILL HEX ROTATION =====
document.querySelectorAll('.skill-hex').forEach(hex => {
    hex.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(10deg)';
    });
    
    hex.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would normally send the data to a server
    console.log('Form submitted:', { name, email, message });
    
    // Show success message
    alert('Thank you for your message! I\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// ===== SMOOTH SCROLL WITH OFFSET =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-diagonal-bg');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    floatingCards.forEach((card, index) => {
        card.style.transform = `translateY(${scrolled * (0.1 + index * 0.05)}px)`;
    });
});

// ===== TIMELINE ANIMATION ON SCROLL =====
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 200);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.opacity = '0';
    if (index % 2 === 0) {
        item.style.transform = 'translateX(-100px)';
    } else {
        item.style.transform = 'translateX(100px)';
    }
    item.style.transition = 'all 0.8s ease';
    timelineObserver.observe(item);
});

// ===== SERVICE CARDS ZIGZAG ANIMATION =====
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    if (card.classList.contains('left-align')) {
        card.style.transform = 'translateX(-100px)';
    } else {
        card.style.transform = 'translateX(100px)';
    }
    card.style.transition = 'all 0.8s ease';
    serviceObserver.observe(card);
});