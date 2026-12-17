
const billingToggle = document.getElementById("billing-toggle");

const prices = document.querySelectorAll(".price");

const monthlyPrices = [199, 499, 999];
const yearlyPrices = [1990, 4990, 9990];

billingToggle.addEventListener("change", function () {

    prices.forEach(function (price, index) {

        if (billingToggle.checked) {
            price.innerHTML = "₹" + yearlyPrices[index] + "<span>/year</span>";
        } else {
            price.innerHTML = "₹" + monthlyPrices[index] + "<span>/month</span>";
        }

    });

});
