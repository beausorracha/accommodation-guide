
/* ========================================
   COMPONENT LOADER
======================================== */

// Identify the website's root directory
const siteRoot = new URL(
    "./",
    document.currentScript.src
);

// Resolve component asset and link paths
function resolveComponentPaths(container) {
    container.querySelectorAll("[data-component-src]")
        .forEach(element => {
            element.src = new URL(
                element.dataset.componentSrc,
                siteRoot
            ).href;
        });

    container.querySelectorAll("[data-component-href]")
        .forEach(element => {
            element.href = new URL(
                element.dataset.componentHref,
                siteRoot
            ).href;
        });
}

// Load an individual HTML component
async function loadComponent(container) {
    const componentName = container.dataset.component;

    const componentURL = new URL(
        `components/${componentName}.html`,
        siteRoot
    );

    try {
        const response = await fetch(componentURL);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        container.innerHTML = await response.text();

        resolveComponentPaths(container);

    } catch (error) {
        console.error(
            `Failed to load component: ${componentName}`,
            error
        );
    }
}

// Load all components on the current page
async function loadComponents() {
    const containers = document.querySelectorAll(
        "[data-component]"
    );

    await Promise.all(
        Array.from(containers, loadComponent)
    );
}
