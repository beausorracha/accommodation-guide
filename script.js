
/* ========================================
   CONVENIENT RESORT
   Global JavaScript
   ======================================== */

async function initializeWebsite() {

    if (typeof loadComponents === "function") {
        await loadComponents();
    }

    // Initialize Room Finder
    if (typeof initializeRoomFinder === "function") {
        initializeRoomFinder();
    }

    // Set the current navigation page
    const guideNavLink = document.querySelector(
        '.site-nav [data-i18n="navGuide"]'
    );

    if (guideNavLink && !document.body.dataset.pageTitle) {
        guideNavLink.setAttribute("aria-current", "page");
    }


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

        image.src = new URL(
            `assets/images/maps/${language}/${mapName}-${suffix}.webp`,
            siteRoot
        ).href;
    });

    // Update translated content
    document.querySelectorAll('[data-i18n]').forEach(element => {

        const key = element.dataset.i18n;
        const translation = translations[language][key];

        if (typeof translation === 'string') {
            element.textContent = translation;
        }

    });

    // Translate input placeholders
    document.querySelectorAll("[data-i18n-placeholder]")
    .forEach(element => {

        const key = element.dataset.i18nPlaceholder;
        const translation = translations[language][key];

        if (typeof translation === "string") {
            element.placeholder = translation;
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

    // Notify other components of language changes
    document.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: { language }
        })
    );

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

/* ========================================
   IMAGE LIGHTBOX
   ======================================== */

const imageLightbox = document.getElementById('image-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

if (imageLightbox && lightboxImage && lightboxCaption && lightboxClose) {

    // Open enlarged image
    document.querySelectorAll('.map-item, [data-lightbox-trigger]').forEach(button => {

        button.addEventListener('click', () => {

            const image = button.querySelector('img');
            const caption =
                button.querySelector('.map-caption') ||
                button.closest('figure')?.querySelector('figcaption');

            if (!image) return;

            const captionText = caption
                ? caption.textContent.trim()
                : image.alt;

            lightboxImage.src = image.src;
            lightboxImage.alt = captionText;
            lightboxCaption.textContent = captionText;

            const isThai = document.documentElement.lang === 'th';

            lightboxClose.setAttribute(
                'aria-label',
                isThai ? 'ปิดรูปภาพ' : 'Close image'
            );

            imageLightbox.setAttribute(
                'aria-label',
                isThai ? 'ภาพขยาย' : 'Enlarged image'
            );

            imageLightbox.showModal();
            document.body.classList.add('lightbox-open');

        });

    });

    // Close using X button
    lightboxClose.addEventListener('click', () => {
        imageLightbox.close();
    });

    // Close by clicking outside the image
    imageLightbox.addEventListener('click', event => {
        if (event.target === imageLightbox) {
            imageLightbox.close();
        }
    });

    // Restore page scrolling after closing
    imageLightbox.addEventListener('close', () => {
        document.body.classList.remove('lightbox-open');
    });

}

}

initializeWebsite()
    .catch(error => {
        console.error("Website initialization failed:", error);
    })
    .finally(() => {
        document.documentElement.classList.remove(
            "components-loading"
        );

        document.documentElement.classList.add(
            "components-ready"
        );
    });