document.addEventListener('DOMContentLoaded', () => {
    
    // Check Authentication (Mock Front-end Auth)
    if (!localStorage.getItem('church_admin_auth') && !window.location.pathname.includes('login.html')) {
        // Redirect to login if not authenticated (assuming login is in root and admin is in /admin/)
        window.location.href = '../login.html';
    }

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('church_admin_auth');
            window.location.href = '../login.html';
        });
    }

    /* ==========================================================================
       Sidebar Toggle
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Close sidebar on mobile when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }

    /* ==========================================================================
       Dark Mode Toggle (Admin)
       ========================================================================== */
    const adminThemeToggle = document.getElementById('adminThemeToggle');
    const body = document.body;
    
    const savedTheme = localStorage.getItem('church_theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if(adminThemeToggle) adminThemeToggle.innerHTML = "<i class='bx bx-sun'></i>";
    }

    if (adminThemeToggle) {
        adminThemeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('church_theme', 'dark');
                adminThemeToggle.innerHTML = "<i class='bx bx-sun'></i>";
            } else {
                localStorage.setItem('church_theme', 'light');
                adminThemeToggle.innerHTML = "<i class='bx bx-moon'></i>";
            }
        });
    }

    /* ==========================================================================
       Modal Functionality
       ========================================================================== */
    const modals = document.querySelectorAll('.modal-overlay');
    const modalOpenBtns = document.querySelectorAll('[data-modal-target]');
    const modalCloseBtns = document.querySelectorAll('.btn-close, .modal-cancel');

    modalOpenBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-modal-target');
            const targetModal = document.getElementById(targetId);
            if(targetModal) targetModal.classList.add('active');
        });
    });

    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-overlay').classList.remove('active');
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    /* ==========================================================================
       Mock Data & CRUD Handlers (LocalStorage)
       ========================================================================== */
    // Helper to format date
    const formatDate = (dateStr) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString(undefined, options);
    };

    // Generic function to save data to localstorage
    window.saveData = function(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    };

    // Generic function to load data from localstorage
    window.loadData = function(key, defaultData = []) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultData;
    };

    /* Dashboard Animations (Counters) */
    const counters = document.querySelectorAll('.stat-details h3');
    counters.forEach(counter => {
        const target = +counter.innerText.replace(/,/g, '');
        if(!isNaN(target)) {
            counter.innerText = '0';
            const updateCounter = () => {
                const c = +counter.innerText.replace(/,/g, '');
                const increment = target / 50; // speed
                
                if (c < target) {
                    counter.innerText = Math.ceil(c + increment).toLocaleString();
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCounter();
        }
    });
});
