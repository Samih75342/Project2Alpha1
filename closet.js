
// Load saved clothes from browser storage
let clothes = JSON.parse(localStorage.getItem("myClothes")) || [];

let suggestedItem = null;

// Save clothes
function saveClothes() {
    localStorage.setItem("myClothes", JSON.stringify(clothes));
}

// Show or hide the add clothes form
document.getElementById("addClothesButton").addEventListener("click", function() {
    document.getElementById("addClothesForm").style.display = "block";
});

document.getElementById("cancelAdd").addEventListener("click", function() {
    document.getElementById("addClothesForm").style.display = "none";
});

// Add a new clothing item
document.getElementById("saveClothing").addEventListener("click", function() {

    const name = document.getElementById("clothingName").value.trim();
    const category = document.getElementById("clothingCategory").value;
    const imageFile = document.getElementById("clothingImage").files[0];

    if (!name || !imageFile) {
        alert("Please enter a clothing name and upload a picture.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const newClothing = {
            id: Date.now(),
            name: name,
            category: category,
            image: event.target.result,
            lastWorn: null
        };

        clothes.push(newClothing);

        saveClothes();
        displayClothes();

        document.getElementById("clothingName").value = "";
        document.getElementById("clothingImage").value = "";
        document.getElementById("addClothesForm").style.display = "none";
    };

    reader.readAsDataURL(imageFile);
});

// Display all clothing items
function displayClothes() {

    const container = document.getElementById("clothingItems");
    container.innerHTML = "";

    if (clothes.length === 0) {
        container.innerHTML = "<p>You haven't added any clothes yet!</p>";
        return;
    }

    clothes.forEach(function(item) {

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
        worn.textContent = item.lastWorn
            ? "Last worn: " + new Date(item.lastWorn).toLocaleDateString()
            : "Not worn yet";

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.addEventListener("click", function() {
            clothes = clothes.filter(function(clothing) {
                return clothing.id !== item.id;
            });

            saveClothes();
            displayClothes();
        });

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(worn);
        card.appendChild(remove);

        container.appendChild(card);
    });
}

// Suggest an item that has not been worn recently
document.getElementById("suggestClothes").addEventListener("click", function() {

    const result = document.getElementById("suggestionResult");
    const markButton = document.getElementById("markWorn");

    if (clothes.length === 0) {
        result.textContent = "Add some clothes to your closet first!";
        markButton.style.display = "none";
        return;
    }

    // Items never worn or worn the longest time ago come first
    const sortedClothes = [...clothes].sort(function(a, b) {
        if (!a.lastWorn) return -1;
        if (!b.lastWorn) return 1;
        return new Date(a.lastWorn) - new Date(b.lastWorn);
    });

    // Randomly choose from the three least recently worn items
    const choices = sortedClothes.slice(0, Math.min(3, sortedClothes.length));

    suggestedItem = choices[Math.floor(Math.random() * choices.length)];

    result.textContent =
        "We suggest: " + suggestedItem.name +
        " (" + suggestedItem.category + ")";

    markButton.style.display = "inline-block";
});

// Mark suggested clothing as worn
document.getElementById("markWorn").addEventListener("click", function() {

    if (!suggestedItem) return;

    const item = clothes.find(function(clothing) {
        return clothing.id === suggestedItem.id;
    });

    if (item) {
        item.lastWorn = new Date().toISOString();

        saveClothes();
        displayClothes();

        document.getElementById("suggestionResult").textContent =
            suggestedItem.name + " marked as worn!";

        suggestedItem = null;
        document.getElementById("markWorn").style.display = "none";
    }
});

// Display saved clothes when the page opens
displayClothes();
