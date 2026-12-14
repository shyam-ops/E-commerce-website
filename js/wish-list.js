let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []
console.log("wishlist: ", wishlist)
let searchBar = document.querySelector("#wish-list-search-bar")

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

if (wishlist.length === 0) {
    let message = document.createElement("h2")
    message.textContent = "No products in wishlist"
    message.setAttribute("class", "wishlist-message")
    document.body.append(message)
}


for (let item of wishlist) {
    console.log(item.title)
    let productCard = document.createElement("div");
    productCard.setAttribute("class", "wishlist-card");
    let imageContainer = document.createElement("div")
    imageContainer.setAttribute("class", "wishlist-image")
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
    title.textContent = item.title || "Title Not Available";
    title.href = `product-details.html?id=${item.id}`
    detailContainer.appendChild(title);

    let description = document.createElement("p")
    description.setAttribute("class", "description")
    description.textContent = item.description || "Description Not Available"
    detailContainer.appendChild(description)

    let priceContainer = document.createElement("div")
    priceContainer.setAttribute("class", "price-container")

    let price = document.createElement("p");
    price.setAttribute("class", "price")
    price.textContent = item.price != null ? `$${item.price}` : "Price Not Available";
    priceContainer.appendChild(price);

    let discountPercentage = document.createElement("p")
    discountPercentage.setAttribute("class", "discount-percentage")
    discountPercentage.textContent = item.discountPercentage != null ? item.discountPercentage + "%" : "Discount Not Available";
    priceContainer.appendChild(discountPercentage)

    let finalPrice = document.createElement("p")
    finalPrice.setAttribute("class", "final-price")
    finalPrice.textContent = `$${(item.price - (item.price * item.discountPercentage / 100)).toFixed(2)}`
    priceContainer.appendChild(finalPrice)
    detailContainer.appendChild(priceContainer)

    let rating = document.createElement("p")
    rating.setAttribute("class", "rating")
    rating.textContent = item.rating != null ? `⭐${item.rating}` : "Rating Not Available";
    detailContainer.appendChild(rating)

    let removeBtn = document.createElement("button")
    removeBtn.setAttribute("class", "remove-btn")
    removeBtn.textContent = "Remove"
    removeBtn.addEventListener("click", removeItem)
    function removeItem() {
        wishlist = wishlist.filter((product) => {
            return product.id !== item.id
        })
        localStorage.setItem("wishlist", JSON.stringify(wishlist))
        productCard.remove()
        if (wishlist.length === 0) {
            let message = document.createElement("h2")
            message.textContent = "No products in wishlist"
            message.setAttribute("class", "wishlist-message")
            document.body.append(message)
        }
    }
    detailContainer.append(removeBtn)


    productCard.appendChild(imageContainer);
    productCard.appendChild(detailContainer);
    document.body.append(productCard)
}

