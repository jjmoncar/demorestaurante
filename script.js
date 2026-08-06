document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Animate hamburger icon
            const spans = mobileBtn.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
                // Since background of mobile menu is white, we need to change button lines to dark
                spans.forEach(span => span.style.backgroundColor = 'var(--text-dark)');
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                spans.forEach(span => span.style.backgroundColor = 'var(--bg-white)');
            }
        });
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = mobileBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                spans.forEach(span => span.style.backgroundColor = 'var(--bg-white)');
            }
        });
    });

    // Form submission
    const form = document.querySelector('.reservation-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Confirmando...';
            btn.style.opacity = '0.8';
            
            // Simulate API call
            setTimeout(() => {
                btn.textContent = 'Reserva Confirmada!';
                btn.style.backgroundColor = '#10B981'; // Success color
                btn.style.color = '#FFFFFF';
                
                setTimeout(() => {
                    form.reset();
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#pedir') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Modal Pedir Online (Cardápio em Construção)
    const constructionModal = document.getElementById('construction-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const pedirButtons = document.querySelectorAll('a[href="#pedir"]');

    if (pedirButtons.length > 0 && constructionModal) {
        pedirButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                constructionModal.classList.add('active');
            });
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                constructionModal.classList.remove('active');
            });
        }

        constructionModal.addEventListener('click', (e) => {
            if (e.target === constructionModal) {
                constructionModal.classList.remove('active');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && constructionModal.classList.contains('active')) {
                constructionModal.classList.remove('active');
            }
        });
    }
});

// i18n logic
window.setLanguage = function(lang) {
    if (!window.translations || !window.translations[lang]) return;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const btnId = lang === 'pt-br' ? 'lang-pt' : 'lang-es';
    const activeBtn = document.getElementById(btnId);
    if(activeBtn) activeBtn.classList.add('active');

    // Update text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (window.translations[lang][key]) {
            el.innerHTML = window.translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (window.translations[lang][key]) {
            el.setAttribute('placeholder', window.translations[lang][key]);
        }
    });

    // Save preference
    localStorage.setItem('preferredLang', lang);
};

// Initialize language
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'pt-br';
    setLanguage(savedLang);
});
