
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


/* ========================================
   LANGUAGE SWITCHING
   ======================================== */

const languageButtons = document.querySelectorAll('.language-btn');

function setLanguage(language) {

    // Validate selected language
    if (!Object.hasOwn(translations, language)) {
        language = 'en';
    }

    // Update document language
    document.documentElement.lang = language;
    
    // Switch property map images
    document.querySelectorAll('img[data-map]').forEach((image) => {
        const mapName = image.dataset.map.replace('.webp', '');
        const suffix = language === 'th' ? 'thai' : 'eng';

    image.src = `../assets/images/maps/${language}/${mapName}-${suffix}.webp`;
    });

    // Update translated content
    document.querySelectorAll('[data-i18n]').forEach(element => {

        const key = element.dataset.i18n;
        const translation = translations[language][key];

        if (typeof translation === 'string') {
            element.textContent = translation;
        }

    });

    // Update active language button
    languageButtons.forEach(button => {

        const isActive = button.dataset.lang === language;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));

    });


    // Update browser tab title
    const pageTitleKey = document.body.dataset.pageTitle || 'navGuide';

    document.title =
        'Convenient Resort | ' +
        (translations[language][pageTitleKey] ||
        translations[language].navGuide);


    // Remember selected language
    try {
        localStorage.setItem('preferredLanguage', language);
    } catch (error) {
        // Language switching still works without storage
    }

}

// Language button events
languageButtons.forEach(button => {

    button.addEventListener('click', () => {
        setLanguage(button.dataset.lang);
    });

});

// Load saved language
let savedLanguage = 'en';

try {
    savedLanguage =
        localStorage.getItem('preferredLanguage') || 'en';
} catch (error) {
    // Use English if storage is unavailable
}

setLanguage(savedLanguage);


/* ========================================
   AUTOMATIC COPYRIGHT YEAR
   ======================================== */

const currentYear = document.getElementById('current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
