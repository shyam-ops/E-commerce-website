const paramsId = new URLSearchParams(window.location.search);
const productId = paramsId.get("id");
console.log(productId)

let product;

let productPage = document.querySelector("#product-details")
let productImage = document.querySelector("#product-image img")
let productTitle = document.querySelector("#product-title")
let productDescription = document.querySelector("#product-description")
let productIdText = document.querySelector("#product-id")
let productRating = document.querySelector("#product-rating")
let productDiscountPercentage = document.querySelector("#product-discount-percentage")
let productPrice = document.querySelector("#product-price")
let finalPrice = document.querySelector("#final-price")
let returnPolicy = document.querySelector("#return-policy")
let reviewsSection = document.querySelector("#reviews-section")
let buttonSection = document.querySelector("#button-section")
let favouriateBtn = document.querySelector("#favouriate-btn")
let cartBtn = document.querySelector("#add-to-cart-btn")
let buyNowBtn = document.querySelector("#buy-now-btn")
let searchBar = document.querySelector("#product-details-search-bar")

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

// PRODUCT FETCHING FUNCTION
async function productDetails(productId) {
    try {
        let url = `https://dummyjson.com/products/${productId}`
        let response = await axios.get(url)
        if (!response?.data) {
            throw new Error("Product not found");
        }
        product = response.data
        console.log(product)
    } catch (error) {
        console.log(error)
        productPage.style.display = "none"
        let errorMessage = document.createElement("h2")
        errorMessage.textContent = "Failed to load product details. Please try again."
        document.body.appendChild(errorMessage)
        return
    }
    productTitle.textContent = product.title || "No product title";
    productDescription.textContent = product.description || "No product description";
    productImage.src = product.thumbnail || "images/error.png";
    productImage.onerror = function () {
        productImage.src = "images/error.png";
    };
    productIdText.textContent = product.id != null ? `id:${product.id}` : "NA";
    productRating.textContent = product.rating != null ? `rating:${product.rating}` : "rating not available";
    productDiscountPercentage.textContent = `${product.discountPercentage}%`;
    productPrice.textContent = `$${product.price}`;
    let discountedPrice = product.price - (product.price * product.discountPercentage / 100);
    finalPrice.textContent = `$${discountedPrice.toFixed(2)}`;
    returnPolicy.textContent = product.returnPolicy || "No return policy";
    for (let review of product.reviews) {
        let userReviews = document.createElement("div");
        userReviews.innerHTML = `
        <h4>${review.reviewerName}</h4>
        <p>Rating: ${review.rating} ⭐</p>
        <p>${review.comment}</p>
    `;
        reviewsSection.appendChild(userReviews);
    }
}
productDetails(productId)


favouriateBtn.addEventListener("click", addData)
function addData() {
    console.log("event listener started")
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []
    let productExist = wishlist.some((item) => {
        return item.id === product.id
    });
    if (productExist) {
        alert("product already exist in wishist")
        return
    }
    wishlist.push(product)
    localStorage.setItem("wishlist", JSON.stringify(wishlist))
    console.log(wishlist)
    favouriateBtn.textContent = "Added to Wishlist";

    setTimeout(() => {
        favouriateBtn.textContent = "Add to Wishlist";
    }, 1500);
}

cartBtn.addEventListener("click", addToCart)
function addToCart() {
    console.log("event listener started")
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    let productExist = cart.some((item) => {
        return item.id === product.id
    });
    if (productExist) {
        alert("product already exist in cart")
        return
    }
    product.quantity = 1
    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))
    cartBtn.textContent = "✓ Added to Cart";

    setTimeout(() => {
        cartBtn.textContent = "Add to Cart";
    }, 1500);
    console.log(cart)
}