
let clothes = JSON.parse(localStorage.getItem("closetClothes") || "[]");
let currentSuggestion = null;

// Save clothing to browser storage
function saveClothes() {
    localStorage.setItem("closetClothes", JSON.stringify(clothes));
}

// Open and close the add clothes form
document.getElementById("addClothesButton").addEventListener("click", function() {
    document.getElementById("addClothesForm").hidden = false;
});

document.getElementById("closeForm").addEventListener("click", function() {
    document.getElementById("addClothesForm").hidden = true;
});

// Add a clothing item
document.getElementById("saveClothing").addEventListener("click", function() {
    const name = document.getElementById("clothingName").value.trim();
    const category = document.getElementById("clothingCategory").value;
    const file = document.getElementById("clothingImage").files[0];

    if (!name || !file) {
        alert("Please enter a name and choose a picture.");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        return;
    }

    if (file.size > 1024 * 1024) {
        alert("Please choose an image smaller than 1 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        clothes.push({
            id: Date.now().toString(),
            name: name,
            category: category,
            image: event.target.result,
            lastWorn: null
        });

        saveClothes();
        displayClothes();

        document.getElementById("clothingName").value = "";
        document.getElementById("clothingImage").value = "";
        document.getElementById("addClothesForm").hidden = true;
    };

    reader.readAsDataURL(file);
});

// Put clothing pictures into the original Figma rectangles
function displayClothes() {
    const slots = Array.from(document.querySelectorAll(".closet-slot"));

    // Clear the original spaces before filling them again
    slots.forEach(function(slot) {
        slot.innerHTML = "";
        slot.classList.remove("filled-slot");
    });

    const extraItems = document.getElementById("extraItems");
    extraItems.innerHTML = "";

    // Fill matching original spaces first
    clothes.forEach(function(item) {
        const matchingSlot = slots.find(function(slot) {
            return slot.dataset.category === item.category &&
                   !slot.classList.contains("filled-slot");
        });

        if (matchingSlot) {
            matchingSlot.classList.add("filled-slot");
            addClothingCard(matchingSlot, item, true);
        } else {
            const extraCard = document.createElement("div");
            extraCard.className = "extra-clothing-card";
            addClothingCard(extraCard, item, false);
            extraItems.appendChild(extraCard);
        }
    });
}

// Create a clothing card
function addClothingCard(container, item, isOriginalSlot) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.className = "clothing-photo";

    const name = document.createElement("p");
    name.textContent = item.name;
    name.className = "clothing-name";

    const worn = document.createElement("small");
    worn.textContent = item.lastWorn
        ? "Last worn: " + new Date(item.lastWorn).toLocaleDateString()
        : "Not worn yet";
    worn.className = "clothing-date";

    const remove = document.createElement("button");
    remove.textContent = "×";
    remove.className = "remove-clothing";
    remove.type = "button";
    remove.setAttribute("aria-label", "Remove " + item.name);

    remove.addEventListener("click", function(event) {
        event.stopPropagation();
        clothes = clothes.filter(function(clothing) {
            return clothing.id !== item.id;
        });
        saveClothes();
        displayClothes();
    });

    container.appendChild(image);
    container.appendChild(name);
    container.appendChild(worn);
    container.appendChild(remove);

    if (!isOriginalSlot) {
        container.dataset.category = item.category;
    }
}

// Suggest clothes that have not been worn recently
function suggestClothes() {
    const panel = document.getElementById("suggestionPanel");
    const text = document.getElementById("suggestionText");
    const markButton = document.getElementById("markWorn");

    panel.hidden = false;

    if (clothes.length === 0) {
        text.textContent = "Your closet is empty! Add some clothes first.";
        markButton.hidden = true;
        currentSuggestion = null;
        return;
    }

    // Sort oldest worn date first. Never-worn items come first.
    const sorted = [...clothes].sort(function(a, b) {
        return (a.lastWorn || 0) - (b.lastWorn || 0);
    });

    // Choose randomly from the three least recently worn items
    const choices = sorted.slice(0, Math.min(3, sorted.length));
    currentSuggestion = choices[Math.floor(Math.random() * choices.length)];

    text.textContent = "Try wearing: " + currentSuggestion.name +
        " (" + currentSuggestion.category + ")";

    markButton.hidden = false;
}

// Connect both the box and arrow to the suggestion feature
document.getElementById("suggestButton").addEventListener("click", suggestClothes);
document.getElementById("suggestArrow").addEventListener("click", suggestClothes);
document.getElementById("anotherSuggestion").addEventListener("click", suggestClothes);

// Mark the suggested item as worn
document.getElementById("markWorn").addEventListener("click", function() {
    if (!currentSuggestion) return;

    const item = clothes.find(function(clothing) {
        return clothing.id === currentSuggestion.id;
    });

    if (item) {
        item.lastWorn = Date.now();
        saveClothes();
        displayClothes();

        document.getElementById("suggestionText").textContent =
            item.name + " has been marked as worn!";

        document.getElementById("markWorn").hidden = true;
        currentSuggestion = null;
    }
});

// Show saved clothing when the page opens
displayClothes();

    }
});

// Display saved clothes when the page opens
displayClothes();
