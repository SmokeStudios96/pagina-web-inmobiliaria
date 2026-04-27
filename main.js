document.addEventListener('DOMContentLoaded', () => {
    
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Smooth Scroll (Simplified version for vanilla JS)
    // In a real production environment, I'd use Lenis or GSAP ScrollSmoother (paid)
    // But for this request, I'll implement a clean CSS + JS approach
    
    // Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // GSAP Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-up');
    
    revealElements.forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    // Hero Background Parallax
    gsap.to('.hero-bg', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 100,
        ease: 'none'
    });

    // Property Image Parallax
    const propertyCards = document.querySelectorAll('.property-card');
    
    propertyCards.forEach((card) => {
        const img = card.querySelector('.parallax-img');
        
        gsap.to(img, {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: -30,
            ease: 'none'
        });
    });

    // Mobile Menu Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            // Basic toggle for demo
            // In production I'd add a full mobile overlay
            navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
            if (navMenu.style.display === 'block') {
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.backgroundColor = '#0F0F0F';
                navMenu.style.padding = '2rem';
                navMenu.querySelector('ul').style.flexDirection = 'column';
                navMenu.querySelector('ul').style.gap = '1.5rem';
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
