let Products;
let searchProducts;
let n = 0;
let prices = []
let searchBar = document.querySelector("#home-search-bar")

const viewMoreBtn = document.querySelector("#featured-product-button");

let productContainer = document.querySelector("#products-container")
async function products() {
    try {
        let homeURL = `https://dummyjson.com/products?limit=4&skip=${n}`; // doubt
        let response = await axios.get(homeURL)
        if (!response?.data?.products) {
            throw new Error("Products not found");
        }
        Products = response.data.products;
        if (Products.length === 0) {
            productContainer.textContent = "No products found.";
            return;
        }
        console.log(Products)
        // price range


    } catch (error) {
        const heroSection = document.querySelector("#hero");
        heroSection.textContent = "";
        let message = document.createElement("h2");
        message.textContent = "Failed to load products. Please try again.";
        message.setAttribute("class", "error-message");

        heroSection.append(message);
        console.error("Failed to load products:", error);
        return;
    }
    for (let item of Products) {
        prices.push(item.price)
        prices.sort((a, b) => {
            return a - b
        })

        // image container
        let imageContainer = document.createElement("div")
        let thumbnail = document.createElement("img")
        thumbnail.src = item.thumbnail || "images/error.png";
        thumbnail.onerror = function () {
            thumbnail.src = "images/error.png";
        };
        thumbnail.setAttribute("class", "thumbnail")
        imageContainer.appendChild(thumbnail)
        imageContainer.class = "product-image-container"


        // product details container
        let productInfo = document.createElement("div")
        productInfo.class = "product-info"

        // title
        let title = document.createElement("a")
        title.textContent = item.title || "available soon ..."
        title.setAttribute("class", "title")
        title.setAttribute("href", `product-details.html?id=${item.id}`)

        let description = document.createElement("p")
        description.textContent = item.description || "Description not available.";

        let price = document.createElement("p")
        let productPrice = item.price ?? 0;
        price.textContent = `$${productPrice}`;
        price.setAttribute("class", "product-price")

        let rating = document.createElement("p")
        rating.textContent = item.rating != null ? `⭐${item.rating}` : "Rating not available";
        rating.setAttribute("class", "product-rating")

        productInfo.appendChild(title)
        // productInfo.appendChild(description)
        productInfo.appendChild(rating)
        productInfo.appendChild(price)

        let productCard = document.createElement("div")
        productCard.setAttribute("class", "product-card")
        productCard.append(imageContainer)
        productCard.append(productInfo)
        productContainer.append(productCard)
    }


}
products()
if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", () => {
        n = n + 4
        products()
    })
}

// SEARCH PRODUCTS FUNCTION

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

const params = new URLSearchParams(window.location.search);
const searchValue = params.get("search");
console.log("products.html", searchValue);

let productURL = `https://dummyjson.com/products/search?q=`
let productsSearchBar = document.querySelector("#products-search-bar")

async function searchProduct(searchValue) {
    const productContainer = document.querySelector("#search-products-container");
    productContainer.textContent = ""
    console.log("SearchProduct() is running")
    try {
        let response = await axios.get(productURL + searchValue)
        console.log(`https://dummyjson.com/products/search?q=${searchValue}`)
        console.log(response.data.products)
        if (!response?.data?.products) {
            throw new Error("Products not found");
        }
        searchProducts = response.data.products;
        if (searchProducts.length === 0) {
            productContainer.textContent = "No products found.";
            return;
        }
        displayProducts(searchProducts);
        applyFilters()  //------------------------------------------------------------> filter function

    } catch (error) {
        console.log(error)
        productContainer.textContent =
            "Failed to load products. Please try again.";
    }
}

if (searchValue) { //------------------------------------------------------>
    searchProduct(searchValue);
}
if (productsSearchBar) {//----------------------------------------------------------------->
    productsSearchBar.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const newSearchValue = productsSearchBar.value.trim()
            if (newSearchValue !== "") {
                searchProduct(newSearchValue)
            }
        }
    })
}

const priceFilter = document.querySelectorAll("input[name=price]")
const ratingFilter = document.querySelectorAll("input[name=rating]")
const sortFilter = document.querySelector("#sort-filter")

console.log({ sortFilter });
console.log({ ratingFilter });



// Filter FUNCTION
function applyFilters() {
    let filteredProducts = [...searchProducts]

    // PRICE FILTER
    const selectedPrice = document.querySelector("input[name=price]:checked").value
    if (selectedPrice === "under-100") {
        filteredProducts = filteredProducts.filter((product) => {
            return product.price < 100
        })
    }
    else if (selectedPrice === "100-500") {
        filteredProducts = filteredProducts.filter((product) => {
            return product.price >= 100 && product.price <= 500
        })
    }
    else if (selectedPrice === "500-1000") {
        filteredProducts = filteredProducts.filter((product) => {
            return product.price >= 500 && product.price <= 1000
        })
    }
    else if (selectedPrice === "above-1000") {
        filteredProducts = filteredProducts.filter((product) => {
            return product.price > 1000
        })
    }
    // RATING FILTER
    const selectedRating = document.querySelectorAll("input[name=rating]:checked")
    if (selectedRating.length > 0) {

        const ratingValues = [...selectedRating].map((rating) => {
            return Number(rating.value)
        })

        filteredProducts = filteredProducts.filter((product) => {
            return ratingValues.some((rating) => {
                return product.rating >= rating
            })
        })
    }

    // SORT FILTER
    const selectedSort = document.querySelector("#sort-filter").value
    if (selectedSort === "price-low") {
        filteredProducts = filteredProducts.sort((a, b) => {
            return a.price - b.price
        })
    }
    else if (selectedSort === "price-high") {
        filteredProducts = filteredProducts.sort((a, b) => {
            return b.price - a.price
        })
    }
    else if (selectedSort === "rating-high") {
        filteredProducts = filteredProducts.sort((a, b) => {
            return b.rating - a.rating
        })
    }

    if (filteredProducts.length === 0) {
        const productContainer = document.querySelector("#search-products-container");
        productContainer.textContent = "No products found for selected filters.";
        return;
    }
    displayProducts(filteredProducts);
}

priceFilter.forEach(filter => {
    filter.addEventListener("change", () => {
        applyFilters();
    });

});
ratingFilter.forEach(filter => {
    filter.addEventListener("change", () => {
        applyFilters();
    });
});
sortFilter?.addEventListener("change", () => {
    applyFilters();
});

// display filtered products
function displayProducts(products) {
    const productContainer = document.querySelector("#search-products-container");
    productContainer.textContent = "";
    for (let item of products) {
        let container = document.createElement("div")
        container.setAttribute("class", "search-product-card")

        let imageContainer = document.createElement("div")
        imageContainer.setAttribute("class", "search-product-image-container")

        let productInfoContainer = document.createElement("div")
        productInfoContainer.setAttribute("class", "search-product-info-container")

        let priceContainer = document.createElement("div")
        priceContainer.setAttribute("class", "search-product-price-container")

        let thumbnail = document.createElement("img")
        thumbnail.setAttribute("class", "search-thumbnail")
        thumbnail.src = item.thumbnail || "images/error.png";

        thumbnail.onerror = function () {
            thumbnail.src = "images/error.png";
        };

        imageContainer.append(thumbnail)

        // product info container
        let title = document.createElement("a")
        title.textContent = item.title || "Title not available"
        title.setAttribute("class", "search-title")
        title.setAttribute("href", `product-details.html?id=${item.id}`)

        let description = document.createElement("p")
        description.textContent = item.description || "Description not available"
        description.setAttribute("class", "search-product-description")

        let rating = document.createElement("p")
        rating.textContent = `Rating ⭐${item.rating}`

        let id = document.createElement("p")
        id.textContent = `ID:${item.id}`

        let availabilityStatus = document.createElement("p")
        availabilityStatus.textContent = item.availabilityStatus

        let returnPolicy = document.createElement("p")
        returnPolicy.textContent = item.returnPolicy

        // PRICE CONTAINER
        let price = document.createElement("p");
        price.textContent = `$${item.price}`;
        price.setAttribute("class", "search-product-price");

        let discountPercentage = document.createElement("p");
        discountPercentage.textContent = `${item.discountPercentage}% OFF`;

        let finalPrice = document.createElement("p");

        let discountedPrice =
            item.price - (item.price * item.discountPercentage / 100);

        finalPrice.textContent = `$${discountedPrice.toFixed(2)}`;
        productInfoContainer.appendChild(title)
        productInfoContainer.appendChild(description)
        productInfoContainer.appendChild(id)
        productInfoContainer.appendChild(rating)
        productInfoContainer.appendChild(availabilityStatus)
        productInfoContainer.appendChild(returnPolicy)

        priceContainer.append(finalPrice)
        priceContainer.appendChild(price)
        priceContainer.append(discountPercentage)

        container.append(imageContainer)
        container.append(productInfoContainer)
        container.append(priceContainer)
        productContainer.append(container)
    }
}


//`https://dummyjson.com/products?limit=${n + 4}`
//`https://dummyjson.com/products/search?q=`