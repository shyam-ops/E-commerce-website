const paramsId = new URLSearchParams(window.location.search);
const productId = paramsId.get("id");
console.log(productId)
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products;

//INDIVIDUAL PRODUCT AND BULK PRODUCTS HANDLING
if (productId) {
    products = cart.filter((item) => {
        return item.id === Number(productId);
    });
} else {
    products = cart;
}

//EMPTY CART HANDLING
if (products.length === 0) {
    alert("No products available for purchase");
    window.location.href = "cart.html";
}
console.log(products)
let productCardContainer = document.querySelector("#product-card-container");
let searchBar = document.querySelector("#purchase-search-bar")

if (searchBar) {
    searchBar.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {
            const searchValue = searchBar.value.trim()
            if (searchValue !== "") {
                window.location.href = `products.html?search=${encodeURIComponent(searchValue)}`
            }
        }
    })
}

// LOOPING THROUGH CART IF MULTIPLE PRODUCTS ARE PLACED

for (let product of products) {
    let productCard = document.createElement("div");
    productCard.setAttribute("class", "product-card")

    let image = document.createElement("img");
    image.src = product.thumbnail || "images/error.png";
    image.onerror = function () {
        image.src = "images/error.png"
    }
    let title = document.createElement("h2");
    title.textContent = product.title || "title not available";

    let rating = document.createElement("p")
    rating.textContent = product.rating != null ? `⭐${product.rating}` : "rating not available";

    //price container
    let priceContainer = document.createElement("div");
    priceContainer.setAttribute("class", "price-container")

    let price = document.createElement("p")
    price.setAttribute("class", "purchase-price");
    price.textContent = product.price != null ? `$${(product.price * product.quantity).toFixed(2)}` : "price not available";

    let discount = document.createElement("p")
    discount.setAttribute("class", "purchase-discount")
    discount.textContent = product.discountPercentage != null ? `${product.discountPercentage}%` : "discount not available";

    let finalPrice = document.createElement("p")
    finalPrice.setAttribute("class", "final-price")
    finalPrice.textContent = `$${((product.price - (product.price * product.discountPercentage / 100)) * product.quantity).toFixed(2)}`
    priceContainer.append(discount, price, finalPrice)

    let quantity = document.createElement("p");
    quantity.setAttribute("class", "purchase-quantity");
    quantity.textContent = `Quantity: ${product.quantity}`;

    productCard.append(image, title, rating, priceContainer, quantity);
    productCardContainer.append(productCard);
}



//PRICE CONTAINER
let totalPrice = document.querySelector("#total-price");
let discountAmount = document.querySelector("#discount");
let finalAmount = document.querySelector("#final-amount");

let total = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);

let discountPrice = products.reduce((total, product) => {
    return total + (product.price * product.quantity * product.discountPercentage / 100);
}, 0);

let final = total - discountPrice;

totalPrice.textContent = `$${total.toFixed(2)}`;
discountAmount.textContent = `-$${discountPrice.toFixed(2)}`;
finalAmount.textContent = `$${final.toFixed(2)}`;

let proceedBtn = document.querySelector("#proceed-btn");
let paymentContainer = document.querySelector("#payment-container");
let confirmOrderBtn = document.querySelector("#confirm-order-btn");
let orderConfirmedContainer = document.querySelector("#order-confirmed-container");
let orderId = document.querySelector("#order-id");
let continueShoppingBtn = document.querySelector("#continue-shopping-btn");
let cardPayment = document.querySelector("#card-payment");
let upiPayment = document.querySelector("#upi-payment");
let cardNumber = document.querySelector("#card-number");
let cardExpiry = document.querySelector("#card-expiry");
let cardCvv = document.querySelector("#card-cvv");
let upiId = document.querySelector("#upi-id");

proceedBtn.addEventListener("click", function () {
    paymentContainer.style.display = "block";
    proceedBtn.style.display = "none";
});

let paymentMethods = document.querySelectorAll(
    'input[name="payment"]'
);

paymentMethods.forEach((payment) => {
    payment.addEventListener("change", function () {
        cardPayment.style.display = "none";
        upiPayment.style.display = "none";
        if (payment.value === "101") {
            cardPayment.style.display = "block";
        }
        else if (payment.value === "102") {
            upiPayment.style.display = "block";
        }
    });
});

confirmOrderBtn.addEventListener("click", function () {
    let selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
        alert("Please select a payment method");
        return;
    }
    if (selectedPayment.value === "101") {

        if (
            cardNumber.value.trim() === "" ||
            cardExpiry.value.trim() === "" ||
            cardCvv.value.trim() === ""
        ) {
            alert("Please fill all card details");
            return;
        }
        if (cardNumber.value.trim().length !== 16) {
            alert("Card number must contain 16 digits");
            return;
        }

        if (!/^\d{2}\/\d{2}$/.test(cardExpiry.value.trim())) {
            alert("Enter expiry date in MM/YY format");
            return;
        }

        if (cardCvv.value.trim().length !== 3) {
            alert("CVV must contain 3 digits");
            return;
        }

    }

    else if (selectedPayment.value === "102") {

        if (upiId.value.trim() === "") {
            alert("Please enter your UPI ID");
            return;
        }
        if (!/^[\w.-]+@[\w.-]+$/.test(upiId.value.trim())) {
            alert("Please enter a valid UPI ID");
            return;
        }

    }
    confirmOrderBtn.disabled = true;
    confirmOrderBtn.textContent = "Processing...";
    setTimeout(() => {
        if (productId) {
            cart = cart.filter((item) => {
                return item.id !== Number(productId);
            });
        } else {
            cart = [];
        }
        localStorage.setItem("cart", JSON.stringify(cart));

        let generatedOrderId = "ORD" + Date.now()
        orderId.textContent = generatedOrderId

        document.querySelector("#purchase-container").style.display = "none";
        paymentContainer.style.display = "none";

        orderConfirmedContainer.style.display = "block";
    }, 2000);
});

continueShoppingBtn.addEventListener("click", function () {
    window.location.href = "index.html";
});