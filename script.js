// script.js
console.log('Riskita Laundry Loaded');

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

// Add 'reveal' class to sections/elements we want to animate
const sectionsToReveal = [
    '.benefits-grid',
    '.services-grid',
    '.testimonial-carousel',
    '.footer-info',
    '.footer-map'
];

sectionsToReveal.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) {
        el.classList.add('reveal');
        scrollObserver.observe(el);
    }
});
