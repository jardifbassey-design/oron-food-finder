
/* =================================
   ORON FOOD FINDER
   RESTAURANT OWNER DASHBOARD
================================= */

// GET HTML ELEMENTS

const menuForm = document.getElementById("menu-form");
const menuItemsContainer = document.getElementById("menu-items");
// LOAD SAVED FOOD ITEMS

let foodItems = [];

const savedFoodItems = localStorage.getItem("oronFoodItems");

if (savedFoodItems) {
    try {
        foodItems = JSON.parse(savedFoodItems);
    } catch (error) {
        foodItems = [];
    }
}

// SAVE FOOD ITEMS

function saveFoodItems() {

    try {
        localStorage.setItem(
            "oronFoodItems",
            JSON.stringify(foodItems)
        );

    } catch (error) {
        alert("Storage is full. Please use a smaller food picture.");
    }

}

// DISPLAY FOOD ITEMS

function displayFoodItems() {

    menuItemsContainer.innerHTML = "<h3>Your Food Items</h3>";

    if (foodItems.length === 0) {
        menuItemsContainer.innerHTML +=
            "<p>No food items added yet.</p>";
        return;
    }

    foodItems.forEach((food, index) => {

        const foodCard = document.createElement("div");

        foodCard.className = "food-item-card";

        const image = document.createElement("img");
        image.src = food.image;
        image.alt = food.name;

        const name = document.createElement("h4");
        name.textContent = food.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + food.category;

        const price = document.createElement("p");
        price.textContent = "Price: ₦" +
            food.price.toLocaleString("en-NG");

        const availability = document.createElement("p");
        availability.textContent =
            "Status: " + food.availability;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove Item";

       removeButton.addEventListener("click", function() {

    foodItems.splice(index, 1);

    // UPDATE BROWSER STORAGE
    saveFoodItems();

    displayFoodItems();

});

        foodCard.appendChild(image);
        foodCard.appendChild(name);
        foodCard.appendChild(category);
        foodCard.appendChild(price);
        foodCard.appendChild(availability);
        foodCard.appendChild(removeButton);

        menuItemsContainer.appendChild(foodCard);

    });

}

// ADD FOOD ITEM

menuForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const foodName =
        document.getElementById("food-name").value.trim();

    const foodCategory =
        document.getElementById("food-category").value;

    const foodPrice =
        Number(document.getElementById("food-price").value);

    const foodImage =
        document.getElementById("food-image").files[0];

    const foodAvailability =
        document.getElementById("food-availability").value;

    if (!foodImage || !foodImage.type.startsWith("image/")) {
        alert("Please select a valid food picture.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        const newFood = {
            name: foodName,
            category: foodCategory,
            price: foodPrice,
            image: reader.result,
            availability: foodAvailability
        };

        foodItems.push(newFood);

// SAVE FOOD ITEMS PERMANENTLY

saveFoodItems();

displayFoodItems();

menuForm.reset();

        alert("Food item added successfully!");

    };

    reader.readAsDataURL(foodImage);

});
