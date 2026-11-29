const form = document.getElementById("outfit-form");
const message = document.querySelector(".styling-message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const location = document.getElementById("location").value;

    const formality = document.querySelector(
        'input[name="formality"]:checked'
    ).value;

    const environment = document.querySelector(
        'input[name="environment"]:checked'
    ).value;

    let outfit = "";
    let extra = "";

    if (formality === "Lounge Wear") {
        outfit = "Hoodie, sweatpants, and slippers";
    }
    else if (formality === "Casual") {
        outfit = "T-shirt, jeans, and sneakers";
    }
    else if (formality === "Business Casual") {
        outfit = "Button-up shirt, dress pants, and loafers";
    }
    else if (formality === "Formal") {
        outfit = "Dress or suit with dress shoes";
    }
    else if (formality === "Black Tie") {
        outfit = "Evening gown or tuxedo with formal shoes";
    }
    else {
        outfit = "Comfortable shirt, pants, and shoes";
    }

    if (environment === "Outdoors") {
        extra = "Consider adding a weather-appropriate jacket.";
    }
    else if (environment === "Both") {
        extra = "Bring an extra layer for going outside.";
    }
    else {
        extra = "Choose comfortable indoor layers.";
    }

    message.innerHTML = `
        <h3 class="bubble-text">Your Outfit</h3>
        <p id="outfit-location"></p>
        <p><strong>${formality}</strong></p>
        <p>${outfit}</p>
        <p>${extra}</p>
    `;

    document.getElementById("outfit-location").textContent =
        "Styling for " + location;
});