
let clothing = JSON.parse(localStorage.getItem("clothing")) || [];
let currentSuggestion = null;

const addButton = document.getElementById("addClothesButton");
const addForm = document.getElementById("addClothesForm");
const saveButton = document.getElementById("saveClothing");
const cancelButton = document.getElementById("cancelAdd");
const clothingItems = document.getElementById("clothingItems");
const suggestButton = document.getElementById("suggestClothes");
const suggestionResult = document.getElementById("suggestionResult");
const markWornButton = document.getElementById("markWorn");

// Open the add clothes form
addButton.addEventListener("click", function () {
    addForm.style.display = "block";
});

// Close the form
cancelButton.addEventListener("click", function () {
    addForm.style.display = "none";
});

// Display saved clothing
function displayClothing() {
    clothingItems.innerHTML = "";

    clothing.forEach(function (item, index) {
        const card = document.createElement("div");
        card.className = "clothing-card";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        const worn = document.createElement("p");
        worn.textContent = "Last worn: " + (item.lastWorn || "Never");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            clothing.splice(index, 1);
            saveClothingData();
            displayClothing();
        });

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(worn);
        card.appendChild(deleteButton);

        clothingItems.appendChild(card);
    });
}

// Save clothing data
function saveClothingData() {
    localStorage.setItem("clothing", JSON.stringify(clothing));
}

// Add new clothing
saveButton.addEventListener("click", function () {
    const name = document.getElementById("clothingName").value.trim();
    const category = document.getElementById("clothingCategory").value;
    const imageFile = document.getElementById("clothingImage").files[0];

    if (!name || !imageFile) {
        alert("Please enter a clothing name and upload a picture.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const newItem = {
            name: name,
            category: category,
            image: event.target.result,
            lastWorn: "Never"
        };

        clothing.push(newItem);

        saveClothingData();
        displayClothing();

        document.getElementById("clothingName").value = "";
        document.getElementById("clothingImage").value = "";

        addForm.style.display = "none";
    };

    reader.readAsDataURL(imageFile);
});

// Suggest a clothing item
suggestButton.addEventListener("click", function () {
    if (clothing.length === 0) {
        suggestionResult.textContent = "Add some clothes first!";
        markWornButton.style.display = "none";
        return;
    }

    const randomIndex = Math.floor(Math.random() * clothing.length);
    currentSuggestion = clothing[randomIndex];

    suggestionResult.textContent =
        "Try wearing: " + currentSuggestion.name +
        " (" + currentSuggestion.category + ")";

    markWornButton.style.display = "inline-block";
});

// Mark suggested clothing as worn
markWornButton.addEventListener("click", function () {
    if (!currentSuggestion) return;

    currentSuggestion.lastWorn = new Date().toLocaleDateString();

    saveClothingData();
    displayClothing();

    suggestionResult.textContent =
        currentSuggestion.name + " marked as worn!";

    markWornButton.style.display = "none";
    currentSuggestion = null;
});

// Load clothing when the page opens
displayClothing();
