
        // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
        navbar.classList.add('scrolled');
            } else {
        navbar.classList.remove('scrolled');
            }

    lastScroll = currentScroll;
        });

    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', () => {
        hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close mobile menu
        const closeMobileMenu = () => {
        hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
        };

    // Close menu when clicking overlay
    menuOverlay.addEventListener('click', closeMobileMenu);

        // Close menu when clicking a link
        mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                setTimeout(closeMobileMenu, 300);
            }
        });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        closeMobileMenu();
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
        });

    // Scroll reveal animation
    const reveals = document.querySelectorAll('.reveal');
        
        const revealOnScroll = () => {
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
            }
        });
        };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Prevent body scroll when mobile menu is open
    let scrollPosition = 0;
        const preventScroll = () => {
        scrollPosition = window.pageYOffset;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = '100%';
        };

        const allowScroll = () => {
        document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, scrollPosition);
        };

        // Update the mobile menu toggle to use new scroll functions
        mobileMenuBtn.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
        allowScroll();
            } else {
        preventScroll();
            }
        });
