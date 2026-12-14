
/* ========================================
   CONVENIENT RESORT
   Global JavaScript
   ======================================== */

// Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Mobile Navigation
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {

    menuToggle.addEventListener('click', () => {

        const isOpen = siteNav.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

    });

}
