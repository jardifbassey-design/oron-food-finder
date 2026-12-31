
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
   GOOGLE ANALYTICS HELPER
================================= */

function trackEvent(eventName, eventParameters = {}) {

    if (typeof window.gtag === "function") {

        window.gtag("event", eventName, eventParameters);

    } else {

        console.warn("Google Analytics is not available yet.");

    }

}


/* =================================
   TRACK INSTALLED APP OPENINGS
================================= */

const isInstalledApp =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

if (isInstalledApp) {

    trackEvent("app_opened", {
        app_name: "Oron Food Finder"
    });

}


/* =================================
   GET HTML ELEMENTS
================================= */

const restaurantList = document.getElementById("restaurant-list");
const searchInput = document.getElementById("food-search");
const searchButton = document.getElementById("search-button");
const categoryCards = document.querySelectorAll(".category-card");


/* =================================
   GET FOOD NAME
================================= */

function getFoodName(food) {

    return typeof food === "string"
        ? food
        : food.name;

}


/* =================================
   DISPLAY RESTAURANTS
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
            : `
                <p>Food menu details coming soon.</p>
            `;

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
   FOOD SEARCH FUNCTION
================================= */

function searchFoods() {

    if (!searchInput) return;

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();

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
   SEARCH BUTTON
================================= */

if (searchButton) {

    searchButton.addEventListener("click", searchFoods);

}


/* =================================
   SEARCH USING ENTER KEY
================================= */

if (searchInput) {

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchFoods();

        }

    });

}


/* =================================
   FOOD CATEGORY FILTER
================================= */

categoryCards.forEach(card => {

    card.addEventListener("click", function() {

        const category = (card.dataset.category || "").toLowerCase();

        if (!category) return;

        if (searchInput) {

            searchInput.value = "";

        }

        const filteredRestaurants = restaurants.filter(restaurant => {

            return restaurant.foods.some(food =>

                getFoodName(food)
                    .toLowerCase()
                    .includes(category)

            );

        });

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


    /* MAP TILES */

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
            attribution: "Tiles © Esri",
            maxZoom: 19
        }
    ).addTo(oronMap);


    /* ORON GENERAL MARKER */

    L.marker([4.82, 8.23])
        .addTo(oronMap)
        .bindPopup(`
            <b>Oron, Akwa Ibom State</b><br>
            Explore local food spots!
        `);


    /* FOOD AFFAIRS MARKER */

    L.marker([4.8068289, 8.2228984])
        .addTo(oronMap)
        .bindPopup(`
            <b>Food Affairs</b><br>
            206 Uyo-Oron Road, Oron<br>
            Phone: 0802 749 6500
        `);


    /* MAY VILLA SUITES MARKER */

    L.marker([4.79755, 8.23089])
        .addTo(oronMap)
        .bindPopup(`
            <b>May Villa Suites</b><br>
            Hotel & Restaurant<br>
            11 Nduonyi Street, off Ebughu Road, Oron<br>
            Phone: 0902 400 0775
        `);

} else {

    console.warn(
        "Map library or map container is unavailable."
    );

}


/* =================================
   REGISTER SERVICE WORKER
================================= */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")

            .then(() => {

                console.log(
                    "Oron Food Finder app is ready!"
                );

            })

            .catch(error => {

                console.error(
                    "Service worker registration failed:",
                    error
                );

            });

    });

}


/* =================================
   ORON FOOD FINDER APP INSTALLATION
================================= */

let deferredInstallPrompt = null;

const installButton = document.getElementById("install-app");


/* =================================
   DETECT APP INSTALLATION AVAILABILITY
================================= */

window.addEventListener("beforeinstallprompt", (event) => {

    event.preventDefault();

    deferredInstallPrompt = event;

});


/* =================================
   HANDLE DOWNLOAD APP BUTTON
================================= */

if (installButton) {

    installButton.addEventListener("click", async () => {

        // Track download button clicks
        trackEvent("app_install_click", {
            app_name: "Oron Food Finder"
        });


        // Browser installation prompt unavailable
        if (!deferredInstallPrompt) {

            trackEvent("app_install_instructions_shown");

            alert(
                "To install Oron Food Finder, open your browser menu and select Install App or Add to Home Screen."
            );

            return;

        }


        // Display installation prompt
        deferredInstallPrompt.prompt();

        const result = await deferredInstallPrompt.userChoice;


        // Track accepted installation prompt
        if (result.outcome === "accepted") {

            trackEvent("app_install_prompt_accepted");

        } else {

            trackEvent("app_install_prompt_dismissed");

        }


        // Clear the prompt after use
        deferredInstallPrompt = null;

    });

}


/* =================================
   CONFIRM SUCCESSFUL APP INSTALLATION
================================= */

window.addEventListener("appinstalled", () => {

    trackEvent("app_installed", {
        app_name: "Oron Food Finder"
    });

    if (installButton) {

        installButton.textContent = "App Installed";

        installButton.disabled = true;

    }

    console.log("Oron Food Finder was successfully installed!");

});
