document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------
    // Navbar Scroll Effect
    // ----------------------------------------
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ----------------------------------------
    // Mobile Menu Toggle
    // ----------------------------------------
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ----------------------------------------
    // Intersection Observer for Scroll Animations
    // ----------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    // Select all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => animateOnScroll.observe(el));

    // ----------------------------------------
    // Set Current Year in Footer
    // ----------------------------------------
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ----------------------------------------
    // Page Transition effect handling
    // ----------------------------------------
    const pageLinks = document.querySelectorAll('a[href="index.html"], a[href="projects.html"]');
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Only apply transition if checking same origin and not hash links
            const isHash = link.getAttribute('href').startsWith('#');
            if (isHash) return;

            e.preventDefault();
            const target = link.href;

            // Fade out current page
            document.body.style.animation = 'fadeOutPage 0.5s ease forwards';

            setTimeout(() => {
                window.location.href = target;
            }, 400); // slightly before 500ms to ensure smooth logic jump
        });
    });
});

// Add fade out animation in js dynamically to avoid css bloat if not needed everywhere
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOutPage {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(10px); }
    }
`;
document.head.appendChild(style);
