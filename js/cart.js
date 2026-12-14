let cart = JSON.parse(localStorage.getItem("cart")) || [];
console.log("cart: ", cart)

if (cart.length === 0) {
    let message = document.createElement("h1")
    message.textContent = "No products in cart"
    message.setAttribute("class", "cart-message")
    let parentContainer = document.querySelector("#cart-cards-container")
    parentContainer.textContent = ""
    parentContainer.appendChild(message)
}

let parentContainer = document.querySelector("#cart-cards-container")
let cartContainer = document.querySelector("#parent-cart-container")

let totalAmount = document.querySelector("#total-amount")
let totalDiscountPercentage = document.querySelector("#discount")
let finalAmount = document.querySelector("#final-amount")
let placeOrderBtn = document.querySelector("#purchase-btn")
let searchBar = document.querySelector("#cart-search-bar")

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

for (let item of cart) {
    console.log(item.title)
    let productCard = document.createElement("div");
    productCard.setAttribute("class", "cart-card");

    let imageContainer = document.createElement("div")
    imageContainer.setAttribute("class", "image-container")

    let detailContainer = document.createElement("div")
    detailContainer.setAttribute("class", "detail-container")

    let image = document.createElement("img");
    image.src = item.thumbnail || "images/error.png";
    image.onerror = function () {
        image.src = "images/error.png"
    }
    imageContainer.appendChild(image);

    let title = document.createElement("a");
    title.setAttribute("class", "title");
    title.textContent = item.title || "NA";
    title.href = `product-details.html?id=${item.id}`
    detailContainer.appendChild(title);

    let description = document.createElement("p")
    description.setAttribute("class", "description")
    description.textContent = item.description || "NA"
    detailContainer.appendChild(description)

    let priceContainer = document.createElement("div")
    priceContainer.setAttribute("class", "price-container")

    let price = document.createElement("p");
    price.setAttribute("class", "price")
    price.textContent = `$${item.price}`
    priceContainer.appendChild(price);

    let discountPercentage = document.createElement("p")
    discountPercentage.setAttribute("class", "discount-percentage")
    discountPercentage.textContent = item.discountPercentage + "%"
    priceContainer.appendChild(discountPercentage)

    let finalPrice = document.createElement("p")
    finalPrice.setAttribute("class", "final-price")
    finalPrice.textContent = `$${(item.price - (item.price * item.discountPercentage / 100)).toFixed(2)}`
    priceContainer.appendChild(finalPrice)
    detailContainer.appendChild(priceContainer)

    let rating = document.createElement("p")
    rating.setAttribute("class", "rating")
    rating.textContent = item.rating != null ? `⭐${item.rating}` : "Rating not available";
    detailContainer.appendChild(rating)

    let quantityContainer = document.createElement("div");
    let decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "-";

    let quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    let increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";

    quantityContainer.append(decreaseBtn, quantity, increaseBtn);
    detailContainer.append(quantityContainer);

    let totalPrice = document.createElement("p")
    totalPrice.setAttribute("class", "total-price")
    totalPrice.textContent = `$${((item.price - (item.price * item.discountPercentage / 100))) * item.quantity.toFixed(2)}`
    detailContainer.append(totalPrice)

    //INCREASE BUTTON
    increaseBtn.addEventListener("click", function () {
        if (item.quantity < item.stock) {
            item.quantity++
            quantity.textContent = item.quantity
            totalPrice.textContent = `$${((item.price - (item.price * item.discountPercentage / 100)) * item.quantity).toFixed(2)}`
            localStorage.setItem("cart", JSON.stringify(cart))
            cartPriceSummary()
        }
    })

    //DECREASE BUTTON
    decreaseBtn.addEventListener("click", function () {
        if (item.quantity > 1) {
            item.quantity--
            quantity.textContent = item.quantity
            totalPrice.textContent = `$${((item.price - (item.price * item.discountPercentage / 100)) * item.quantity).toFixed(2)}`
            localStorage.setItem("cart", JSON.stringify(cart))
            cartPriceSummary()
        }
    })

    //REMOVE BUTTON
    let removeBtn = document.createElement("button")
    removeBtn.setAttribute("class", "remove-btn")
    removeBtn.textContent = "Remove"
    removeBtn.addEventListener("click", removeItem)
    function removeItem() {
        cart = cart.filter((product) => {
            return product.id !== item.id
        })
        localStorage.setItem("cart", JSON.stringify(cart))
        productCard.remove()
        cartPriceSummary()
        if (cart.length === 0) {
            let message = document.createElement("h2")
            message.textContent = "No products in cart"
            message.setAttribute("class", "cart-message")
            // cartContainer.append(message)
            parentContainer.textContent = ""
            parentContainer.append(message)
        }
    }
    detailContainer.append(removeBtn)

    //BUY BUTTON
    let buyBtn = document.createElement("button")
    buyBtn.setAttribute("class", "buy-btn")
    buyBtn.textContent = "Buy"
    detailContainer.append(buyBtn)
    buyBtn.addEventListener("click", function () {
        window.location.href = `purchase.html?id=${item.id}`
    })

    productCard.appendChild(imageContainer);
    productCard.appendChild(detailContainer);
    parentContainer.appendChild(productCard);


}
cartPriceSummary()
function cartPriceSummary() {
    let total = cart.reduce((total, item) => {
        return total + (item.price * item.quantity)
    }, 0)

    let totalDiscount = cart.reduce((total, item) => {
        return total + ((item.price * item.quantity) * item.discountPercentage / 100);
    }, 0);

    let final = cart.reduce((total, item) => {
        return total + (item.price - (item.price * item.discountPercentage / 100)) * item.quantity
    }, 0)

    totalAmount.textContent = `$${total.toFixed(2)}`;
    totalDiscountPercentage.textContent = `-$${totalDiscount.toFixed(2)}`;
    finalAmount.textContent = `$${final.toFixed(2)}`;

}

placeOrderBtn.addEventListener("click", function () {
    window.location.href = "purchase.html";
});
