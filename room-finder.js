
/* ========================================
   CONVENIENT RESORT — ROOM FINDER
======================================== */

function initializeRoomFinder() {

    const form = document.getElementById("room-finder-form");
    const input = document.getElementById("room-number");
    const error = document.getElementById("room-finder-error");
    const result = document.getElementById("room-finder-result");

    const resultRoom = document.getElementById("result-room-number");
    const resultBuilding = document.getElementById("result-building");
    const resultFloor = document.getElementById("result-floor");
    const resultAccess = document.getElementById("result-access");
    const resultAccessDescription = document.getElementById(
    "result-access-description"
);


    if (!form || 
        !input || 
        !error || 
        !result ||
        !resultRoom || 
        !resultBuilding || 
        !resultFloor ||
        !resultAccess
        ) {
        return;
    }

    if (typeof roomDirectory === "undefined") {
        console.error("Room directory could not be loaded.");
        return;
    }


    /* Search State */

    let selectedRoom = null;
    let currentError = null;


    /* Current Language */

    function getLanguage() {

        return document.documentElement.lang === "th"
            ? "th"
            : "en";

    }

    /* Display Relevant Building Map */

    function updateBuildingMaps(mapName = null) {

        const mapSection = document.getElementById(
            "property-maps"
        );

        if (!mapSection) {
            return;
        }

        const mapItems = mapSection.querySelectorAll(
            ".map-item"
        );

        const heading = mapSection.querySelector(
            ".map-directory-heading"
        );

        let hasSelectedMap = false;

        mapItems.forEach(item => {

            const image = item.querySelector("img");

            const isSelected =
                Boolean(mapName) &&
                image?.dataset.map === `${mapName}.webp`;

            item.classList.toggle(
                "map-selected",
                isSelected
            );

            if (isSelected) {
                hasSelectedMap = true;
            }

        });

        if (heading) {
            heading.hidden = !hasSelectedMap;
        }

    }


    /* Display Search Result */

    function renderResult() {

        if (!selectedRoom) {
            return;
        }

        const language = getLanguage();
        const room = roomDirectory[selectedRoom];

        resultRoom.textContent = selectedRoom;

        resultBuilding.textContent =
            translations[language][room.nameKey];

        resultFloor.textContent = room.floor;

        resultAccess.textContent =
            translations[language][room.accessKey];

        if (resultAccessDescription) {

            const accessDescriptionKey =
                room.building === "main"
                    ? "buildingAccessMain"
                    : "buildingAccessDirect";

            resultAccessDescription.textContent =
                translations[language][accessDescriptionKey];

        }

        result.hidden = false;

        updateBuildingMaps(room.map);

    }


    /* Display Error Message */

    function renderError() {

        if (!currentError) {
            return;
        }

        const language = getLanguage();

        error.textContent =
            translations[language][currentError];

        error.hidden = false;

        input.setAttribute("aria-invalid", "true");

    }


    /* Clear Previous Search */

    function clearSearch() {

        selectedRoom = null;
        currentError = null;

        result.hidden = true;
        error.hidden = true;
        error.textContent = "";

        input.removeAttribute("aria-invalid");

        updateBuildingMaps();

    }


    /* Room Number Input */

    input.addEventListener("input", () => {

        input.value = input.value
            .replace(/[^0-9]/g, "")
            .slice(0, 3);

        clearSearch();

    });


    /* Search Form Submission */

    form.addEventListener("submit", event => {

        event.preventDefault();

        clearSearch();

        const roomNumber = input.value.trim();

        // Empty input
        if (!roomNumber) {

            currentError = "roomFinderEmpty";
            renderError();
            input.focus();

            return;

        }

        // Invalid or unavailable room
        if (!/^\d{3}$/.test(roomNumber) ||
            !Object.hasOwn(roomDirectory, roomNumber)) {

            currentError = "roomFinderInvalid";
            renderError();
            input.focus();

            return;

        }

        // Valid room
        selectedRoom = roomNumber;

        renderResult();

        result.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth",
            block: "nearest"
        });

    });


    /* Update Results When Language Changes */

    document.addEventListener("languageChanged", () => {

        if (selectedRoom) {
            renderResult();
        }

        if (currentError) {
            renderError();
        }

    });

}
