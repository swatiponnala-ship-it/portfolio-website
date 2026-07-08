document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME TOGGLE
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const body = document.body;

    // Check for saved theme preference, otherwise default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            // Switch to light theme
            body.classList.replace('dark-theme', 'light-theme');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            localStorage.setItem('theme', 'light');
        } else {
            // Switch to dark theme
            body.classList.replace('light-theme', 'dark-theme');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link-item');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a nav link
    navLinkItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================================================
    // SCROLL INTERACTIONS: STICKY HEADER & NAV ACTIVE STATE
    // ==========================================================================
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.style.padding = '0';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '10px 0';
            header.style.boxShadow = 'none';
        }

        // Active section highlight in Navbar
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinkItems.forEach(link => {
            link.classList.remove('active-nav-item');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active-nav-item');
            }
        });
    });

    // Add CSS transition rules dynamically for navigation active item decoration
    const navActiveStyle = document.createElement('style');
    navActiveStyle.innerHTML = `
        .nav-link-item.active-nav-item {
            color: var(--color-primary) !important;
            font-weight: 600;
        }
    `;
    document.head.appendChild(navActiveStyle);

    // ==========================================================================
    // FADE-IN ON SCROLL ANIMATION (INTERSECTION OBSERVER)
    // ==========================================================================
    // Add custom reveal styles dynamically
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), 
                        transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(revealStyle);

    // Target elements to fade in
    const elementsToReveal = [
        ...document.querySelectorAll('.stat-card'),
        ...document.querySelectorAll('.skill-card'),
        ...document.querySelectorAll('.featured-card'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.education-card'),
        ...document.querySelectorAll('.info-card'),
        document.querySelector('.about-text-content'),
        document.querySelector('.contact-form-container')
    ];

    elementsToReveal.forEach(el => {
        if (el) el.classList.add('reveal');
    });

    // Create the Intersection Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after showing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elementsToReveal.forEach(el => {
        if (el) revealObserver.observe(el);
    });
});
