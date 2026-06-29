document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Sticky Navbar
       ========================================================================== */
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navbar = document.querySelector('.navbar');
    
    if (mobileMenuBtn && navbar) {
        mobileMenuBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && !mobileMenuBtn.contains(e.target) && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
            }
        });
    }

    /* ==========================================================================
       Dynamic Active Nav Link
       ========================================================================== */
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    /* ==========================================================================
       Scroll Animations (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-right, .scale-in');
    animatedElements.forEach(el => observer.observe(el));

    /* ==========================================================================
       Daily Verse Logic (Mock implementation)
       ========================================================================== */
    const verses = [
        { text: `"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."`, ref: "- John 3:16" },
        { text: `"I can do all this through him who gives me strength."`, ref: "- Philippians 4:13" },
        { text: `"Trust in the LORD with all your heart and lean not on your own understanding."`, ref: "- Proverbs 3:5" },
        { text: `"The LORD is my shepherd, I lack nothing."`, ref: "- Psalm 23:1" },
        { text: `"Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go."`, ref: "- Joshua 1:9" }
    ];

    const refreshVerseBtn = document.getElementById('refreshVerseBtn');
    const verseText = document.getElementById('dailyVerseText');
    const verseRef = document.getElementById('dailyVerseRef');

    if (refreshVerseBtn && verseText && verseRef) {
        refreshVerseBtn.addEventListener('click', () => {
            // Add spinning animation class
            refreshVerseBtn.querySelector('i').style.transform = 'rotate(360deg)';
            refreshVerseBtn.querySelector('i').style.transition = 'transform 0.5s ease';
            
            // Fade out
            verseText.style.opacity = '0';
            verseRef.style.opacity = '0';
            
            setTimeout(() => {
                const randomVerse = verses[Math.floor(Math.random() * verses.length)];
                verseText.textContent = randomVerse.text;
                verseRef.textContent = randomVerse.ref;
                
                // Fade in
                verseText.style.opacity = '1';
                verseRef.style.opacity = '1';
                verseText.style.transition = 'opacity 0.5s ease';
                verseRef.style.transition = 'opacity 0.5s ease';
                
                // Reset rotation for next click
                setTimeout(() => {
                    refreshVerseBtn.querySelector('i').style.transition = 'none';
                    refreshVerseBtn.querySelector('i').style.transform = 'rotate(0deg)';
                }, 500);
            }, 500);
        });
    }

    /* ==========================================================================
       Newsletter Form (Mock submission)
       ========================================================================== */
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value) {
                // Mock success message
                const btn = newsletterForm.querySelector('button');
                const originalText = btn.textContent;
                btn.textContent = 'Subscribed!';
                btn.style.background = '#10b981'; // Success color
                btn.style.color = '#ffffff';
                emailInput.value = '';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = ''; // Revert to original
                    btn.style.color = '';
                }, 3000);
            }
        });
    }
});
