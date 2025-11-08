// GSAP Animations
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger Plugin
    gsap.registerPlugin(ScrollTrigger);

    // Navbar Animation
    gsap.from('.navbar-glass', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Search Card Animation
    gsap.from('.search-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    // Journal Cards Animation
    gsap.utils.toArray('.journal-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=100',
                toggleActions: 'play none none reverse'
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
        });

        // Animate card contents
        gsap.from(card.querySelector('.card-title'), {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=100'
            },
            y: 20,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1 + 0.2,
            ease: 'power3.out'
        });

        gsap.from(card.querySelector('.journal-content'), {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=100'
            },
            y: 20,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1 + 0.3,
            ease: 'power3.out'
        });

        gsap.from(card.querySelector('.mood-badge'), {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=100'
            },
            scale: 0.5,
            opacity: 0,
            duration: 0.4,
            delay: i * 0.1 + 0.4,
            ease: 'back.out(1.7)'
        });
    });

    // Feature Cards Animation (for landing page)
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=50',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.2,
            ease: 'power3.out'
        });
    });

    // Footer Animation
    gsap.from('.footer-glass', {
        scrollTrigger: {
            trigger: '.footer-glass',
            start: 'top bottom',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Social Links Animation
    gsap.from('.social-link', {
        scrollTrigger: {
            trigger: '.footer-glass',
            start: 'top bottom'
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });
});