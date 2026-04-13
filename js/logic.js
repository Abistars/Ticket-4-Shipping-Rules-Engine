function calculateShipping() {
    let weight = Number(document.getElementById("weight").value);
    let isInternational = document.getElementById("isInternational").value === "true";
    let isUrgent = document.getElementById("isUrgent").value === "true";
    let result = document.getElementById("result");

    let extraCost = false;
    let shippingType = "Standard";

    if (weight > 10) {
        extraCost = true;
    }

    if (isInternational) {
        shippingType = "International";
    }

    if (isUrgent) {
        shippingType = "Priority";
    }

    result.textContent = 
        "Shipping Type: " + shippingType + 
        " | Extra Cost: " + extraCost;
}