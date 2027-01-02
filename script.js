
/* =========================================
   ORON FOOD FINDER
   Complete Marketplace JavaScript
========================================= */


/* =========================================
   1. RESTAURANT AND FOOD DATA
========================================= */

const restaurants = [

    {
        id: "exclusive-unique-taste",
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
        id: "food-affairs",
        name: "Food Affairs",
        type: "Restaurant",
        location: "206 Uyo-Oron Road, Oron, Akwa Ibom",
        phone: "+234 802 749 6500",
        foods: [
            "Shawarma",
            "Hamburgers",
            "Chicken",
            "Fresh Fish Soups",
            "Edikang Ikong",
            "Afang Soup",
            "Fried Rice",
            "Jollof Rice"
        ],
        image: "images/food-affairs.jpg",
        status: "Menu awaiting confirmation"
    },

    {
        id: "may-villa",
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
        id: "villademia-hotels",
        name: "Villademia Hotels",
        type: "Hotel",
        location: "No. 1 Imowo Lane, off Oyetong Road, Oron, Akwa Ibom",
        phone: "+234 816 740 3702",
        foods: [],
        image: "images/villademia-hotels.jpg",
       status: "Hotel listing — restaurant menu details awaiting confirmation"
    },

    {
        id: "gloreign-pastries",
        name: "Gloreign Pastries",
        type: "Pastry & Bakery",
        location: "Oron, Akwa Ibom State",
        phone: "+234 703 163 0501",
        foods: [
            "Chin Chin",
            "Small Chops",
            "Meat Pie",
            "Fish Pie",
            "Egg Roll",
            "Doughnuts",
            "Puff Puff",
            "Buns",
            "Shawarma"
        ],
        image: "images/gloreign-assorted.jpg",
        status: "Homemade pastries — Home delivery available"
    }
];


/* =========================================
   2. MEALS EXCLUDED FROM THE WEBSITE
========================================= */

const excludedFoodNames = [
    "Bread",
    "Caesar Salad",
    "Pilaf"
];


function isAllowedFood(food) {

    const foodName = getFoodName(food);

    return !excludedFoodNames.some(excluded =>
        excluded.toLowerCase() === foodName.toLowerCase()
    );

}


function getAvailableFoods(restaurant) {

    return restaurant.foods.filter(isAllowedFood);

}


/* =========================================
   3. GOOGLE ANALYTICS
========================================= */

function trackEvent(eventName, eventParameters = {}) {

    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, eventParameters);
    }

}


/* =========================================
   4. APP INSTALLATION DETECTION
========================================= */

function isAppInstalled() {

    const standaloneMode =
        window.matchMedia &&
        window.matchMedia("(display-mode: standalone)").matches;

    const iosStandalone =
        window.navigator.standalone === true;

    return standaloneMode || iosStandalone;

}


if (isAppInstalled()) {

    trackEvent("app_opened", {
        app_name: "Oron Food Finder"
    });

}


/* =========================================
   5. GET HTML ELEMENTS
========================================= */

const restaurantList =
    document.getElementById("restaurant-list") ||
    document.getElementById("search-results-list");

const searchResultsHeading =
    document.getElementById("search-query-text");

const searchInput =
    document.getElementById("food-search");

const searchButton =
    document.getElementById("search-button");

const categoryCards =
    document.querySelectorAll(".category-card");

const featuredMealsList =
    document.getElementById("featured-meals-list");

const cartButton =
    document.getElementById("cart-button");

const cartPanel =
    document.getElementById("cart-panel");

const closeCartButton =
    document.getElementById("close-cart");

const cartItemsContainer =
    document.getElementById("cart-items");

const cartCountElement =
    document.getElementById("cart-count");

const cartTotalElement =
    document.getElementById("cart-total");

const checkoutButton =
    document.getElementById("checkout-button");


/* =========================================
   6. FOOD IMAGE DATA
========================================= */

const temporaryFoodImages = {

    "Coconut Rice": "images/coconut-rice.jpg",
    "White Soup": "images/white-soup.jpg",
    "Fisherman's Soup": "images/fishermans-soup.jpg",
    "Jollof Rice": "images/jollof-rice.jpg",
    "Afang Soup": "images/afang-soup.jpg",
    "Shawarma": "images/shawarma.jpg",
    "Hamburgers": "images/burgers.jpg",
    "Chicken": "images/chicken.jpg",
    "Fresh Fish Soups": "images/seafood.jpg",
    "Edikang Ikong": "images/edikang-ikong.jpg",
   "Fried Rice": "images/fried-rice.jpg",
// Gloreign Pastries - Individual Product Images
"Chin Chin": "images/gloreign-chinchin.jpg",
"Small Chops": "images/gloreign-small-chops.jpg",
"Meat Pie": "images/gloreign-meat-pie.jpg",
"Fish Pie": "images/gloreign-fish-pie.jpg",
"Egg Roll": "images/gloreign-egg-roll.jpg",
"Doughnuts": "images/gloreign-doughnuts.jpg",
"Puff Puff": "images/gloreign-puff-puff.jpg",
"Buns": "images/gloreign-buns.jpg"

};


function getFoodImage(foodName) {

    return temporaryFoodImages[foodName] ||
        "https://placehold.co/500x350?text=Food+Image";

}


/* =========================================
   7. FOOD IMAGE FALLBACK
========================================= */

function handleFoodImageError(img, foodName) {

    if (foodName === "Shawarma") {

        const alternatives = [
            "images/shawama.jpg",
            "images/shawarma.png",
            "images/shawama.png",
            "images/shawarma.jpeg",
            "images/shawama.jpeg",
            "images/shawarma.webp",
            "images/shawama.webp"
        ];

        const currentIndex =
            Number(img.dataset.fallbackIndex || 0);

        if (currentIndex < alternatives.length) {

            img.dataset.fallbackIndex = currentIndex + 1;

            img.src = alternatives[currentIndex];

            return;

        }

    }

    img.onerror = null;

    img.src = "https://placehold.co/500x350?text=Food+Image";

}


/* =========================================
   8. FOOD HELPER FUNCTIONS
========================================= */

function getFoodName(food) {

    return typeof food === "string"
        ? food
        : food.name;

}


function getFoodPrice(food) {

    return typeof food === "object" &&
        typeof food.price === "number" &&
        Number.isFinite(food.price) &&
        food.price > 0
        ? food.price
        : null;

}


function formatPrice(price) {

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);

}


function getRestaurantById(id) {

    return restaurants.find(restaurant =>
        restaurant.id === id
    );

}


function getFoodByName(restaurant, foodName) {

    if (!restaurant) return null;

    return getAvailableFoods(restaurant).find(food =>
        getFoodName(food) === foodName
    );

}


/* =========================================
   9. WHATSAPP FOOD ENQUIRY
========================================= */

function askRestaurantAboutMeal(restaurantId, foodName) {

    const restaurant = getRestaurantById(restaurantId);

    if (!restaurant || !restaurant.phone) {

        alert("Restaurant contact information is unavailable.");
        return;

    }

    const message = `
Hello ${restaurant.name},

I found your business on ORON FOOD FINDER.

I am interested in ordering:

Food: ${foodName}

Please confirm:

1. The current price of this meal.
2. Whether it is currently available.
3. Whether delivery or pickup is available.

Thank you.
    `.trim();

    const whatsappNumber =
        restaurant.phone.replace(/\D/g, "");

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    trackEvent("food_price_enquiry", {
        restaurant_name: restaurant.name,
        food_name: foodName
    });

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

}


/* =========================================
   10. FOOD ORDER PREVIEW
========================================= */

function showFoodOrderPreview(restaurantId, foodName) {

    const restaurant = getRestaurantById(restaurantId);

    if (!restaurant) return;

    const food = getFoodByName(restaurant, foodName);

    if (!food) return;

    const price = getFoodPrice(food);

    const imageUrl = getFoodImage(foodName);

    let preview = document.getElementById("food-order-preview");

    if (!preview) {

        preview = document.createElement("div");

        preview.id = "food-order-preview";

        preview.className = "food-order-preview";

        document.body.appendChild(preview);

    }

    preview.innerHTML = `

        <div class="food-preview-overlay">

            <div class="food-preview-card">

                <button
                    type="button"
                    class="food-preview-close"
                    aria-label="Close food preview"
                >
                    &times;
                </button>

                <img
                    src="${imageUrl}"
                    alt="${foodName}"
                    class="food-preview-image"
                    onerror="handleFoodImageError(this, '${foodName}')"
                >

                <div class="food-preview-content">

                    <p class="food-preview-label">
                        YOUR FOOD SELECTION
                    </p>

                    <h2>${foodName}</h2>

                    <p class="food-preview-restaurant">
                        ${restaurant.name}
                    </p>

                    <p class="food-preview-price">
                        ${price !== null
                            ? formatPrice(price)
                            : "Price to be confirmed by restaurant"}
                    </p>

                    <p class="food-preview-location">
                        📍 ${restaurant.location}
                    </p>

                    <p class="food-preview-notice">
                        The restaurant will confirm the price,
                        availability and delivery or pickup arrangements.
                    </p>

                    <button
                        type="button"
                        class="food-preview-continue"
                    >
                        <span>🛍️</span>
                        Continue to Order
                    </button>

                    <button
                        type="button"
                        class="food-preview-cancel"
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    `;

    preview.hidden = false;

    preview.querySelector(".food-preview-close")
        .addEventListener("click", () => {
            preview.hidden = true;
        });

    preview.querySelector(".food-preview-cancel")
        .addEventListener("click", () => {
            preview.hidden = true;
        });

    preview.querySelector(".food-preview-continue")
        .addEventListener("click", () => {

            preview.hidden = true;

            askRestaurantAboutMeal(restaurantId, foodName);

        });

}


/* =========================================
   11. CREATE FOOD CARD
========================================= */

function createFoodButton(restaurant, food) {

    const foodName = getFoodName(food);

    const price = getFoodPrice(food);

    const imageUrl = getFoodImage(foodName);

    const buttonHTML =
        price !== null && cartItemsContainer

        ? `
            <button
                type="button"
                class="food-order-button add-to-cart-button"
                data-restaurant-id="${restaurant.id}"
                data-food-name="${foodName}"
            >
                <span class="order-icon">🛒</span>
                Add to Cart
            </button>
        `

        : `
            <button
                type="button"
                class="food-order-button ask-price-button"
                data-restaurant-id="${restaurant.id}"
                data-food-name="${foodName}"
            >
                <span class="order-icon">🛍️</span>
                Order Now
            </button>
        `;

    return `

        <li class="restaurant-food-item">

            <img
                class="food-card-image"
                src="${imageUrl}"
                alt="${foodName}"
                loading="lazy"
                onerror="handleFoodImageError(this, '${foodName}')"
            >

            <div class="food-card-details">

                <strong>${foodName}</strong>

                <span class="food-price">
                    ${price !== null
                        ? formatPrice(price)
                        : "Price to be confirmed"}
                </span>

                ${buttonHTML}

            </div>

        </li>

    `;

}


/* =========================================
   12. SEARCH MATCHING FUNCTION
========================================= */

function findMatchingRestaurants(searchTerm) {

    const term = searchTerm.toLowerCase().trim();

    return restaurants.filter(restaurant => {

        const restaurantNameMatches =
            restaurant.name.toLowerCase().includes(term);

        const restaurantTypeMatches =
            restaurant.type.toLowerCase().includes(term);

        const foodMatches =
            getAvailableFoods(restaurant).some(food =>
                getFoodName(food).toLowerCase().includes(term)
            );

        return (
            restaurantNameMatches ||
            restaurantTypeMatches ||
            foodMatches
        );

    });

}


/* =========================================
   13. DISPLAY RESTAURANTS
========================================= */

function displayRestaurants(items) {

    if (!restaurantList) return;

    restaurantList.innerHTML = "";

    if (items.length === 0) {

        restaurantList.innerHTML = `

            <div class="no-search-results">

                <h3>No matching results found</h3>

                <p>
                    Sorry, we couldn't find a restaurant or meal
                    matching your search.
                </p>

                <p>
                    Try another food name or restaurant.
                </p>

                <a href="index.html">
                    Return to Homepage
                </a>

            </div>

        `;

        return;

    }


    items.forEach(restaurant => {

        const card = document.createElement("div");

        card.className = "restaurant-card";

        const availableFoods = getAvailableFoods(restaurant);

        const foodsList = availableFoods.length > 0

            ? availableFoods.map(food =>
                createFoodButton(restaurant, food)
            ).join("")

            : `
                <li class="restaurant-food-item">
                    Food menu details are awaiting confirmation.
                </li>
            `;


        const phoneDetails = restaurant.phone

            ? `
                <p>
                    📞
                    <a href="tel:${restaurant.phone}">
                        Call Business
                    </a>
                </p>

                <p>
                    <a
                        href="https://wa.me/${restaurant.phone.replace(/\D/g, "")}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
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
                onerror="this.style.display='none'"
            >

            <div class="restaurant-info">

                <h3>${restaurant.name}</h3>

                <p>🏨 ${restaurant.type}</p>

                <p>📍 ${restaurant.location}</p>

                ${phoneDetails}

                <h4>Available Food</h4>

                <ul class="restaurant-food-list">
                    ${foodsList}
                </ul>

                <p class="restaurant-status">
                    ${restaurant.status || ""}
                </p>

            </div>

        `;

        restaurantList.appendChild(card);

    });

}


/* =========================================
   14. FOOD SEARCH
========================================= */

function searchFoods() {

    if (!searchInput) return;

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {

        alert("Please enter a food or restaurant name.");

        searchInput.focus();

        return;

    }

    trackEvent("food_search", {
        search_term: searchTerm
    });

    window.location.href =
        "search-results.html?q=" +
        encodeURIComponent(searchTerm);

}


if (searchButton) {

    searchButton.addEventListener("click", searchFoods);

}


if (searchInput) {

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            searchFoods();

        }

    });

}


/* =========================================
   15. SEARCH RESULTS PAGE
========================================= */

function initialiseSearchResults() {

    const resultsContainer =
        document.getElementById("search-results-list");

    if (!resultsContainer) return;

    const urlParameters =
        new URLSearchParams(window.location.search);

    const searchTerm =
        (urlParameters.get("q") || "").trim();

    if (searchResultsHeading) {

        searchResultsHeading.textContent = searchTerm
            ? `Results for "${searchTerm}"`
            : "Please enter a food or restaurant name.";

    }

    if (!searchTerm) {

        resultsContainer.innerHTML = `

            <div class="no-search-results">

                <h3>No search term provided</h3>

                <p>
                    Return to the homepage and search for
                    a food or restaurant.
                </p>

                <a href="index.html">
                    Back to Homepage
                </a>

            </div>

        `;

        return;

    }

    const filteredRestaurants =
        findMatchingRestaurants(searchTerm);

    displayRestaurants(filteredRestaurants);

    trackEvent("search_results_viewed", {
        search_term: searchTerm,
        results_count: filteredRestaurants.length
    });

}


/* =========================================
   16. FOOD CATEGORY FILTER
========================================= */

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const category =
            (card.dataset.category || "").toLowerCase().trim();

        if (!category) return;

        if (searchInput) {
            searchInput.value = "";
        }

        const filteredRestaurants = restaurants.filter(restaurant => {

            return getAvailableFoods(restaurant).some(food =>
                getFoodName(food).toLowerCase().includes(category)
            );

        });

        displayRestaurants(filteredRestaurants);

        trackEvent("food_category_selected", {
            category_name: category
        });

        const restaurantSection =
            document.getElementById("restaurants");

        if (restaurantSection) {

            restaurantSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   17. DISPLAY FEATURED MEALS
========================================= */

function displayFeaturedMeals() {

    if (!featuredMealsList) return;

    const meals = [];

    restaurants.forEach(restaurant => {

        getAvailableFoods(restaurant).forEach(food => {

            meals.push({

                name: getFoodName(food),

                price: getFoodPrice(food),

                restaurantId: restaurant.id,

                restaurantName: restaurant.name

            });

        });

    });


    if (meals.length === 0) {

        featuredMealsList.innerHTML = `
            <p>
                Featured meals will appear here as restaurant
                menus are confirmed.
            </p>
        `;

        return;

    }


    featuredMealsList.innerHTML = meals.map(meal => {

        const priceText = meal.price !== null
            ? formatPrice(meal.price)
            : "Price to be confirmed";

        const imageUrl = getFoodImage(meal.name);

        const buttonHTML =
            meal.price !== null && cartItemsContainer

            ? `
                <button
                    type="button"
                    class="food-order-button add-to-cart-button"
                    data-restaurant-id="${meal.restaurantId}"
                    data-food-name="${meal.name}"
                >
                    🛒 Add to Cart
                </button>
            `

            : `
                <button
                    type="button"
                    class="food-order-button ask-price-button"
                    data-restaurant-id="${meal.restaurantId}"
                    data-food-name="${meal.name}"
                >
                    🛍️ Order Now
                </button>
            `;

        return `

            <article class="featured-meal-card">

                <img
                    src="${imageUrl}"
                    alt="${meal.name}"
                    loading="lazy"
                    onerror="handleFoodImageError(this, '${meal.name}')"
                >

                <div class="featured-meal-info">

                    <h3>${meal.name}</h3>

                    <p>${meal.restaurantName}</p>

                    <p class="food-price">${priceText}</p>

                    ${buttonHTML}

                </div>

            </article>

        `;

    }).join("");

}


/* =========================================
   18. SHOPPING CART
========================================= */

let cart = [];


function addToCart(restaurantId, foodName) {

    const restaurant = getRestaurantById(restaurantId);

    if (!restaurant) return;

    const food = getFoodByName(restaurant, foodName);

    if (!food) return;

    const price = getFoodPrice(food);

    if (price === null) {

        showFoodOrderPreview(restaurantId, foodName);

        return;

    }


    if (cart.length > 0 && cart[0].restaurantId !== restaurantId) {

        alert(
            "Your cart currently contains food from another restaurant.\n\n" +
            "Please complete or clear your current cart before ordering from a different restaurant."
        );

        return;

    }


    const existingItem = cart.find(item =>
        item.name === foodName &&
        item.restaurantId === restaurantId
    );


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({

            restaurantId,

            name: foodName,

            price,

            quantity: 1

        });

    }


    updateCart();

    trackEvent("add_to_cart", {

        item_name: foodName,

        restaurant_name: restaurant.name,

        price

    });

}


function updateCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    let totalQuantity = 0;

    let totalPrice = 0;


    cart.forEach((item, index) => {

        totalQuantity += item.quantity;

        totalPrice += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div class="cart-item-details">

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)} each</p>

                <div class="cart-quantity-controls">

                    <button
                        type="button"
                        data-action="decrease"
                        data-index="${index}"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        data-action="increase"
                        data-index="${index}"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                type="button"
                class="remove-cart-item"
                data-action="remove"
                data-index="${index}"
            >
                Remove
            </button>

        `;

        cartItemsContainer.appendChild(cartItem);

    });


    if (cartCountElement) {
        cartCountElement.textContent = totalQuantity;
    }

    if (cartTotalElement) {
        cartTotalElement.textContent = formatPrice(totalPrice);
    }

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
    }


    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is empty.
                Explore meals and add your favourites.
            </p>
        `;

    }

}


function changeCartQuantity(index, action) {

    const item = cart[index];

    if (!item) return;

    if (action === "increase") {

        item.quantity += 1;

    } else if (action === "decrease") {

        item.quantity -= 1;

        if (item.quantity <= 0) {
            cart.splice(index, 1);
        }

    } else if (action === "remove") {

        cart.splice(index, 1);

    }

    updateCart();

}


if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", event => {

        const button =
            event.target.closest("button[data-action]");

        if (!button) return;

        const index = Number(button.dataset.index);

        const action = button.dataset.action;

        if (!Number.isInteger(index)) return;

        changeCartQuantity(index, action);

    });

}


/* =========================================
   19. FOOD ORDER BUTTON EVENTS
========================================= */

function handleFoodButtonClick(event) {

    const cartButton =
        event.target.closest(".add-to-cart-button");

    if (cartButton) {

        addToCart(
            cartButton.dataset.restaurantId,
            cartButton.dataset.foodName
        );

        return;

    }


    const enquiryButton =
        event.target.closest(".ask-price-button");

    if (enquiryButton) {

        showFoodOrderPreview(
            enquiryButton.dataset.restaurantId,
            enquiryButton.dataset.foodName
        );

    }

}


if (featuredMealsList) {

    featuredMealsList.addEventListener(
        "click",
        handleFoodButtonClick
    );

}


if (restaurantList) {

    restaurantList.addEventListener(
        "click",
        handleFoodButtonClick
    );

}


/* =========================================
   20. OPEN AND CLOSE CART
========================================= */

function openCart() {

    if (!cartPanel) return;

    cartPanel.hidden = false;

    updateCart();

    trackEvent("cart_opened");

}


function closeCart() {

    if (!cartPanel) return;

    cartPanel.hidden = true;

}


if (cartButton) {

    cartButton.addEventListener("click", openCart);

}


if (closeCartButton) {

    closeCartButton.addEventListener("click", closeCart);

}


/* =========================================
   21. GUEST CHECKOUT
========================================= */

function showCheckoutForm() {

    if (!cartPanel || cart.length === 0) return;

    let checkoutArea =
        document.getElementById("checkout-area");


    if (!checkoutArea) {

        checkoutArea = document.createElement("div");

        checkoutArea.id = "checkout-area";

        checkoutArea.className = "checkout-area";

        cartPanel.appendChild(checkoutArea);

    }


    checkoutArea.innerHTML = `

        <h3>Complete Your Order</h3>

        <p>
            Enter your details below. You will review and send
            your order request directly to the restaurant on WhatsApp.
        </p>

        <form id="guest-checkout-form">

            <label for="customer-name">
                Full Name
            </label>

            <input
                type="text"
                id="customer-name"
                name="customerName"
                placeholder="Enter your full name"
                required
                autocomplete="name"
            >

            <label for="customer-phone">
                Phone Number
            </label>

            <input
                type="tel"
                id="customer-phone"
                name="customerPhone"
                placeholder="e.g. 08012345678"
                required
                autocomplete="tel"
            >

            <label for="order-type">
                Order Type
            </label>

            <select id="order-type" name="orderType" required>

                <option value="pickup">Pickup</option>

                <option value="delivery">Delivery</option>

            </select>

            <div id="delivery-address-area" hidden>

                <label for="delivery-address">
                    Delivery Address
                </label>

                <textarea
                    id="delivery-address"
                    name="deliveryAddress"
                    placeholder="Enter your complete delivery address"
                ></textarea>

            </div>

            <label for="order-notes">
                Additional Instructions (Optional)
            </label>

            <textarea
                id="order-notes"
                name="orderNotes"
                placeholder="Any special instructions?"
            ></textarea>

            <button type="submit">
                Send Order Request on WhatsApp
            </button>

            <p>
                This sends an order request. The restaurant must
                confirm availability, delivery arrangements and
                any additional charges.
            </p>

        </form>

    `;


    const orderType =
        document.getElementById("order-type");

    const deliveryAddressArea =
        document.getElementById("delivery-address-area");

    const deliveryAddress =
        document.getElementById("delivery-address");


    orderType.addEventListener("change", () => {

        const deliverySelected =
            orderType.value === "delivery";

        deliveryAddressArea.hidden = !deliverySelected;

        deliveryAddress.required = deliverySelected;

    });


    const checkoutForm =
        document.getElementById("guest-checkout-form");


    checkoutForm.addEventListener("submit", event => {

        event.preventDefault();

        submitGuestOrder();

    });


    checkoutArea.scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });

}


function submitGuestOrder() {

    const form =
        document.getElementById("guest-checkout-form");

    if (!form || !form.reportValidity()) return;

    if (cart.length === 0) return;


    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const orderType =
        document.getElementById("order-type").value;

    const deliveryAddress =
        document.getElementById("delivery-address").value.trim();

    const orderNotes =
        document.getElementById("order-notes").value.trim();


    if (orderType === "delivery" && !deliveryAddress) {

        alert("Please enter your delivery address.");

        return;

    }


    const restaurant =
        getRestaurantById(cart[0].restaurantId);

    if (!restaurant || !restaurant.phone) {

        alert("Restaurant contact information is unavailable.");

        return;

    }


    const total = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    const orderLines = cart.map(item => {

        return (
            `${item.name} x ${item.quantity} = ` +
            `${formatPrice(item.price * item.quantity)}`
        );

    }).join("\n");


    const message = `

ORON FOOD FINDER - NEW ORDER REQUEST

Restaurant: ${restaurant.name}

CUSTOMER DETAILS

Name: ${customerName}
Phone: ${customerPhone}

ORDER DETAILS

${orderLines}

Total food cost: ${formatPrice(total)}

Order type: ${orderType.toUpperCase()}

${orderType === "delivery"
    ? `Delivery address: ${deliveryAddress}`
    : "Customer will pick up the order."}

Additional instructions:
${orderNotes || "None"}

Please confirm food availability, final charges and order arrangements.

Sent through Oron Food Finder.

    `.trim();


    const whatsappNumber =
        restaurant.phone.replace(/\D/g, "");

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    trackEvent("order_request_started", {

        restaurant_name: restaurant.name,

        order_type: orderType,

        order_total: total

    });


    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

}


/* =========================================
   22. CHECKOUT BUTTON
========================================= */

if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        showCheckoutForm
    );

}


/* =========================================
   23. INITIALISE RESTAURANTS AND MEALS
========================================= */

if (document.getElementById("restaurant-list")) {

    displayRestaurants(restaurants);

    displayFeaturedMeals();

    updateCart();

}


initialiseSearchResults();


/* =========================================
   24. INTERACTIVE MAP OF ORON
========================================= */

const mapContainer =
    document.getElementById("oron-map");


if (typeof L !== "undefined" && mapContainer) {

    const oronMap = L.map("oron-map").setView(
        [4.82, 8.23],
        13
    );


   L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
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


/* =========================================
   25. REGISTER SERVICE WORKER
========================================= */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")

            .then(() => {

                console.log("Oron Food Finder app is ready!");

            })

            .catch(error => {

                console.error(
                    "Service worker registration failed:",
                    error
                );

            });

    });

}


/* =========================================
   26. APP INSTALLATION
========================================= */

let deferredInstallPrompt = null;

const installButton =
    document.getElementById("install-app");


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


window.addEventListener("beforeinstallprompt", event => {

    event.preventDefault();

    deferredInstallPrompt = event;

    updateInstallButton();

});


/* =========================================
   27. INSTALLATION INSTRUCTIONS
========================================= */

function showInstallationInstructions() {

    const userAgent = navigator.userAgent || "";

    const isIOS =
        /iPhone|iPad|iPod/i.test(userAgent) ||
        (
            navigator.platform === "MacIntel" &&
            navigator.maxTouchPoints > 1
        );

    const isAndroid = /Android/i.test(userAgent);


    if (isIOS) {

        alert(
            "INSTALL ORON FOOD FINDER\n\n" +
            "1. Open this website in Safari.\n" +
            "2. Tap the Share button.\n" +
            "3. Select Add to Home Screen.\n" +
            "4. Tap Add."
        );

        return;

    }


    if (isAndroid) {

        alert(
            "INSTALL ORON FOOD FINDER\n\n" +
            "1. Open this website in Google Chrome.\n" +
            "2. Tap the three dots at the top right.\n" +
            "3. Select Install app or Add to Home screen.\n" +
            "4. Confirm installation."
        );

        return;

    }


    alert(
        "INSTALL ORON FOOD FINDER\n\n" +
        "1. Look for the Install icon in your browser address bar.\n" +
        "2. Click it and select Install.\n\n" +
        "Alternatively, open your browser menu and select Install."
    );

}


/* =========================================
   28. DOWNLOAD APP BUTTON
========================================= */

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

            await installPrompt.prompt();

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
                "We could not open the installation prompt.\n\n" +
                "Please use your browser menu to install Oron Food Finder."
            );

        }

    });

}


/* =========================================
   29. CONFIRM APP INSTALLATION
========================================= */

window.addEventListener("appinstalled", () => {

    trackEvent("app_installed", {
        app_name: "Oron Food Finder"
    });

    deferredInstallPrompt = null;

    updateInstallButton();

    console.log("Oron Food Finder was successfully installed!");

});


window.addEventListener("load", () => {

    updateInstallButton();

});


/* =========================================
   END OF ORON FOOD FINDER JAVASCRIPT
========================================= */
