
/* =================================
   ORON FOOD FINDER
   Complete JavaScript Functionality
================================= */


/* =================================
   RESTAURANT DATA
================================= */

const restaurants = [
    {
        name: "Exclusive Unique Taste",
        type: "Restaurant",
        location: "Secretariat Road, beside the Fire Service, Oron",
        phone: "+234 911 643 2270",
        foods: [
            { name: "Coconut Rice", price: null },
            { name: "White Soup", price: null },
            { name: "Fisherman's Soup", price: null },
            { name: "Jollof Rice", price: null },
            { name: "Afang Soup", price: null }
        ],
        image: "images/exclusive-unique-taste.jpg",
        status: "Restaurant details confirmed"
    },
    {
        name: "Food Affairs",
        type: "Restaurant",
        location: "206 Uyo-Oron Road, Oron, Akwa Ibom",
        phone: "+234 802 749 6500",
        foods: [
            "Pilaf",
            "Shawarma",
            "Caesar Salad",
            "Hamburgers",
            "Chicken",
            "Fresh Fish Soups",
            "Edikang Ikong",
            "Afang Soup",
            "Fried Rice",
            "Jollof Rice",
            "Bread"
        ],
        image: "images/food-affairs.jpg",
        status: "Menu awaiting confirmation"
    },
    {
        name: "May Villa Suites",
        type: "Hotel & Restaurant",
        location: "11 Nduonyi Street, off Ebughu Road, Oron",
        phone: "+234 902 400 0775",
        foods: [],
        image: "images/may-villa.jpg",
        status: "Hotel and restaurant — menu details awaiting confirmation",
        coordinates: [4.79755, 8.23089]
    },
    {
        name: "Villademia Hotels",
        type: "Hotel",
        location: "No. 1 Imowo Lane, off Oyetong Road, Oron, Akwa Ibom",
        phone: "+234 816 740 3702",
        foods: [],
        image: "images/villademia-hotels.jpg",
        status: "Hotel listing — restaurant menu details awaiting confirmation"
    }
];


/* =================================
   GOOGLE ANALYTICS
================================= */

function trackEvent(eventName, eventParameters = {}) {
    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, eventParameters);
    } else {
        console.warn("Google Analytics is not available yet.");
    }
}


/* =================================
   INSTALLED APP DETECTION
================================= */

function isAppInstalled() {
    return (
        (window.matchMedia &&
            window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true
    );
}

if (isAppInstalled()) {
    trackEvent("app_opened", {
        app_name: "Oron Food Finder"
    });
}


/* =================================
   HTML ELEMENTS
================================= */

const restaurantList = document.getElementById("restaurant-list");
const searchInput = document.getElementById("food-search");
const searchButton = document.getElementById("search-button");
const categoryCards = document.querySelectorAll(".category-card");
const installButton = document.getElementById("install-app");


/* =================================
   FOOD NAME HELPER
================================= */

function getFoodName(food) {
    return typeof food === "string" ? food : food.name;
}


/* =================================
   DISPLAY RESTAURANTS AND HOTELS
================================= */

function displayRestaurants(items) {

    if (!restaurantList) {
        console.error("Restaurant list element was not found.");
        return;
    }

    restaurantList.innerHTML = "";

    if (items.length === 0) {
        restaurantList.innerHTML = `
            <p class="no-results">
                Sorry, no matching food listings found.
                Try another food name.
            </p>
        `;
        return;
    }

    items.forEach(restaurant => {

        const card = document.createElement("div");
        card.className = "restaurant-card";

        const foodsList = restaurant.foods.length > 0
            ? `
                <p>
                    🍽️ ${restaurant.foods.map(getFoodName).join(", ")}
                </p>
            `
            : `<p>Food menu details coming soon.</p>`;

        const phoneDetails = restaurant.phone
            ? `
                <p>
                    📞 <a href="tel:${restaurant.phone}">
                        Call Business
                    </a>
                </p>

                <p>
                    <a href="https://wa.me/${restaurant.phone.replace(/\D/g, "")}"
                       target="_blank"
                       rel="noopener noreferrer">
                        💬 Chat on WhatsApp
                    </a>
                </p>
            `
            : "";

        card.innerHTML = `
            <img
                src="${restaurant.image}"
                alt="${restaurant.name}"
                loading="lazy"
                onerror="this.alt='Image unavailable for ${restaurant.name}'"
            >

            <div class="restaurant-info">

                <h3>${restaurant.name}</h3>

                <p>🏨 ${restaurant.type || "Restaurant"}</p>

                <p>📍 ${restaurant.location}</p>

                ${phoneDetails}

                ${foodsList}

                <p class="restaurant-status">
                    ${restaurant.status || ""}
                </p>

            </div>
        `;

        restaurantList.appendChild(card);

    });

}


/* =================================
   FOOD SEARCH
================================= */

function searchFoods() {

    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();

    if (!searchTerm) {
        displayRestaurants(restaurants);
        return;
    }

    const filteredRestaurants = restaurants.filter(restaurant => {

        const restaurantNameMatches =
            restaurant.name.toLowerCase().includes(searchTerm);

        const restaurantTypeMatches =
            restaurant.type.toLowerCase().includes(searchTerm);

        const foodMatches = restaurant.foods.some(food =>
            getFoodName(food).toLowerCase().includes(searchTerm)
        );

        return (
            restaurantNameMatches ||
            restaurantTypeMatches ||
            foodMatches
        );

    });

    displayRestaurants(filteredRestaurants);

}


/* =================================
   SEARCH BUTTON AND ENTER KEY
================================= */

if (searchButton) {
    searchButton.addEventListener("click", searchFoods);
}

if (searchInput) {
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchFoods();
        }
    });
}


/* =================================
   FOOD CATEGORY FILTER
================================= */

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const category = (card.dataset.category || "").toLowerCase();

        if (!category) return;

        if (searchInput) {
            searchInput.value = "";
        }

        const filteredRestaurants = restaurants.filter(restaurant =>
            restaurant.foods.some(food =>
                getFoodName(food).toLowerCase().includes(category)
            )
        );

        displayRestaurants(filteredRestaurants);

        trackEvent("food_category_selected", {
            category_name: category
        });

    });

});


/* =================================
   SHOW ALL RESTAURANTS ON PAGE LOAD
================================= */

displayRestaurants(restaurants);


/* =================================
   INTERACTIVE MAP OF ORON
================================= */

const mapContainer = document.getElementById("oron-map");

if (typeof L !== "undefined" && mapContainer) {

    const oronMap = L.map("oron-map").setView(
        [4.82, 8.23],
        13
    );

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
            attribution: "Tiles © Esri",
            maxZoom: 19
        }
    ).addTo(oronMap);

    L.marker([4.82, 8.23])
        .addTo(oronMap)
        .bindPopup(`
            <b>Oron, Akwa Ibom State</b><br>
            Explore local food spots!
        `);

    L.marker([4.8068289, 8.2228984])
        .addTo(oronMap)
        .bindPopup(`
            <b>Food Affairs</b><br>
            206 Uyo-Oron Road, Oron<br>
            Phone: 0802 749 6500
        `);

    L.marker([4.79755, 8.23089])
        .addTo(oronMap)
        .bindPopup(`
            <b>May Villa Suites</b><br>
            Hotel & Restaurant<br>
            11 Nduonyi Street, off Ebughu Road, Oron<br>
            Phone: 0902 400 0775
        `);

} else {
    console.warn("Map library or map container is unavailable.");
}


/* =================================
   REGISTER SERVICE WORKER
================================= */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("Oron Food Finder app is ready!");
            })
            .catch(error => {
                console.error("Service worker registration failed:", error);
            });

    });

}


/* =================================
   APP INSTALLATION
================================= */

let deferredInstallPrompt = null;


/* =================================
   UPDATE DOWNLOAD BUTTON
================================= */

function updateInstallButton() {

    if (!installButton) return;

    if (isAppInstalled()) {
        installButton.textContent = "App Installed";
        installButton.disabled = true;
    } else {
        installButton.textContent = "⬇ Download App";
        installButton.disabled = false;
    }

}


/* =================================
   AUTOMATIC INSTALL PROMPT
================================= */

window.addEventListener("beforeinstallprompt", event => {

    event.preventDefault();

    deferredInstallPrompt = event;

    console.log("Automatic app installation is available.");

    updateInstallButton();

});


/* =================================
   INSTALLATION INSTRUCTIONS
================================= */

function showInstallationInstructions() {

    const userAgent = navigator.userAgent || "";

    const isIOS =
        /iPhone|iPad|iPod/i.test(userAgent) ||
        (
            navigator.platform === "MacIntel" &&
            navigator.maxTouchPoints > 1
        );

    const isAndroid = /Android/i.test(userAgent);

    const isSafari =
        /Safari/i.test(userAgent) &&
        !/Chrome|CriOS|Chromium|Edg|OPR|FxiOS/i.test(userAgent);

    if (isIOS) {

        if (isSafari) {
            alert(
                "INSTALL ORON FOOD FINDER\n\n" +
                "1. Tap the Share button in Safari.\n" +
                "2. Select Add to Home Screen.\n" +
                "3. Tap Add."
            );
        } else {
            alert(
                "For iPhone or iPad, open this website in Safari.\n\n" +
                "Tap Share, select Add to Home Screen, then tap Add."
            );
        }

        return;
    }

    if (isAndroid) {

        alert(
            "INSTALL ORON FOOD FINDER\n\n" +
            "1. Open this website in Google Chrome.\n" +
            "2. Tap the three dots (⋮) at the top right.\n" +
            "3. Select Install app.\n" +
            "4. Confirm the installation.\n\n" +
            "If Chrome says the app is already installed, select Open."
        );

        return;
    }

    alert(
        "INSTALL ORON FOOD FINDER\n\n" +
        "Look for the Install icon in your browser address bar, " +
        "or open the browser menu and select Install."
    );

}


/* =================================
   DOWNLOAD APP BUTTON
================================= */

if (installButton) {

    updateInstallButton();

    installButton.addEventListener("click", async () => {

        if (isAppInstalled()) {

            updateInstallButton();

            return;
        }

        trackEvent("app_install_click", {
            app_name: "Oron Food Finder"
        });

        if (!deferredInstallPrompt) {

            trackEvent("app_install_instructions_shown", {
                app_name: "Oron Food Finder"
            });

            showInstallationInstructions();

            return;
        }

        try {

            const installPrompt = deferredInstallPrompt;

            deferredInstallPrompt = null;

            installPrompt.prompt();

            const result = await installPrompt.userChoice;

            if (result.outcome === "accepted") {

                trackEvent("app_install_prompt_accepted", {
                    app_name: "Oron Food Finder"
                });

            } else {

                trackEvent("app_install_prompt_dismissed", {
                    app_name: "Oron Food Finder"
                });

            }

        } catch (error) {

            console.error("App installation error:", error);

            trackEvent("app_install_error", {
                app_name: "Oron Food Finder"
            });

            alert(
                "We could not open the installation prompt. " +
                "Please use your browser menu to install Oron Food Finder."
            );

        }

    });

}


/* =================================
   CONFIRM SUCCESSFUL INSTALLATION
================================= */

window.addEventListener("appinstalled", () => {

    trackEvent("app_installed", {
        app_name: "Oron Food Finder"
    });

    deferredInstallPrompt = null;

    updateInstallButton();

    console.log("Oron Food Finder was successfully installed!");

});


/* =================================
   CHECK INSTALLATION ON PAGE LOAD
================================= */

window.addEventListener("load", () => {
    updateInstallButton();
});
