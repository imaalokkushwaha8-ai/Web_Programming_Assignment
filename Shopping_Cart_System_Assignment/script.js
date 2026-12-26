
$(document).ready(function () {

    // Product Details

    let products = [

    // ELECTRONICS (4 Products)
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 80000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 2,
        name: "Smartphone",
        category: "Electronics",
        price: 30000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
        id: 3,
        name: "Headphones",
        category: "Electronics",
        price: 2500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 5000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },


    // CLOTHING (4 Products)
    {
        id: 5,
        name: "T-Shirt",
        category: "Clothing",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 6,
        name: "Jacket",
        category: "Clothing",
        price: 3500,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 7,
        name: "Jeans",
        category: "Clothing",
        price: 2000,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
    },
    {
        id: 8,
        name: "Hoodie",
        category: "Clothing",
        price: 2500,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },


    // SHOES (4 Products)
    {
        id: 9,
        name: "Running Shoes",
        category: "Shoes",
        price: 4000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 10,
        name: "Sports Shoes",
        category: "Shoes",
        price: 3000,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },
    {
        id: 11,
        name: "Casual Sneakers",
        category: "Shoes",
        price: 3500,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
    },
    {
        id: 12,
        name: "Formal Shoes",
        category: "Shoes",
        price: 4500,
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600"
    },


    // BOOKS (4 Products)
    {
        id: 13,
        name: "Python Book",
        category: "Books",
        price: 800,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    },
    {
        id: 14,
        name: "JavaScript Book",
        category: "Books",
        price: 1000,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
    },
    {
        id: 15,
        name: "Web Development",
        category: "Books",
        price: 1200,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600"
    },
    {
        id: 16,
        name: "Database Book",
        category: "Books",
        price: 900,
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600"
    }

];


    // Retrieve cart from Local Storage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Retrieve category from Session Storage
    let selectedCategory = sessionStorage.getItem("category") || "All";


    // Hamburger Menu
    $("#menuBtn").click(function () {

        $("#sidebar").addClass("active");

        $("#overlay").addClass("active");

    });


    // Close Sidebar
    $("#closeBtn, #overlay").click(function () {

        $("#sidebar").removeClass("active");

        $("#overlay").removeClass("active");

    });


    // Display Products
    function displayProducts(category) {

        $("#products").empty();

        let filteredProducts = products;

        if (category !== "All") {

            filteredProducts = products.filter(function (product) {

                return product.category === category;

            });

        }


        $("#categoryTitle").text(
            category === "All" ? "All Products" : category
        );

        $("#productCount").text(
            filteredProducts.length + " Products"
        );


        filteredProducts.forEach(function (product) {

            let productHTML = `

                <div class="product">

                    <img src="${product.image}"
                         alt="${product.name}">

                    <div class="product-info">

                        <p class="category">
                            ${product.category}
                        </p>

                        <h3>${product.name}</h3>

                        <p class="price">
                            Rs. ${product.price.toLocaleString("en-IN")}
                        </p>

                        <button class="addToCart"
                                data-id="${product.id}">

                            <i class="fa-solid fa-cart-plus"></i>
                            Add to Cart

                        </button>

                    </div>

                </div>

            `;

            $("#products").append(productHTML);

        });

    }


    // Save Cart in Local Storage
    function saveCart() {

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();

    }

    // Display Cart
    function displayCart() {

        $("#cartItems").empty();

        let total = 0;

        let count = 0;


        if (cart.length === 0) {

            $("#cartItems").html(`

                <div class="empty-cart">

                    <i class="fa-solid fa-cart-shopping"></i>

                    <h3>Your Cart is Empty!</h3>

                    <p>Add some products to your shopping cart.</p>

                </div>

            `);

        }


        cart.forEach(function (item) {

            total += item.price * item.quantity;
            count += item.quantity;

            let cartHTML = `

                <div class="cart-item">

                    <div class="cart-product">

                        <img src="${item.image}"
                             alt="${item.name}">

                        <div>

                            <h3>${item.name}</h3>

                            <p>Rs. ${item.price.toLocaleString("en-IN")}</p>

                            <small>Quantity: ${item.quantity}</small>

                        </div>

                    </div>


                    <div class="cart-actions">

                        <button class="decrease"
                                data-id="${item.id}">-</button>

                        <span>${item.quantity}</span>

                        <button class="increase"
                                data-id="${item.id}">+</button>

                        <button class="remove"
                                data-id="${item.id}">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </div>

            `;

            $("#cartItems").append(cartHTML);

        });


        $("#totalPrice").text(total.toLocaleString("en-IN"));

        $("#cartCount").text(count);

        $("#cartItemsCount").text(count + " Items");

    }


    // Add Product to Cart
    $("#products").on("click", ".addToCart", function () {

        let id = Number($(this).data("id"));

        let product = products.find(function (item) {

            return item.id === id;

        });


        let existingItem = cart.find(function (item) {

            return item.id === id;

        });


        if (existingItem) {

            existingItem.quantity++;

        }

        else {

            cart.push({

                id: product.id,

                name: product.name,

                category: product.category,

                price: product.price,

                image: product.image,

                quantity: 1

            });

        }

        saveCart();
    });


    // Increase Quantity
    $("#cartItems").on("click", ".increase", function () {

        let id = Number($(this).data("id"));


        let item = cart.find(function (product) {

            return product.id === id;

        });


        item.quantity++;

        saveCart();

    });


    // Decrease Quantity
    $("#cartItems").on("click", ".decrease", function () {

        let id = Number($(this).data("id"));


        let item = cart.find(function (product) {

            return product.id === id;

        });


        item.quantity--;


        if (item.quantity === 0) {

            cart = cart.filter(function (product) {

                return product.id !== id;

            });

        }


        saveCart();

    });


    // Remove Product
    $("#cartItems").on("click", ".remove", function () {

        let id = Number($(this).data("id"));


        cart = cart.filter(function (item) {

            return item.id !== id;

        });


        saveCart();

    });


    // Clear Cart
    $("#clearCart").click(function () {

        cart = [];

        saveCart();

    });


    // Select Category
    $(".category-btn").click(function () {

        let category = $(this).data("category");


        selectedCategory = category;


        // Save selected category in Session Storage
        sessionStorage.setItem("category", category);


        // Change active category
        $(".category-btn").removeClass("active");

        $(this).addClass("active");


        // Display selected category products
        displayProducts(category);


        // Close Sidebar
        $("#sidebar").removeClass("active");

        $("#overlay").removeClass("active");

    });


    // Restore selected category
    $(".category-btn").removeClass("active");

    $('.category-btn[data-category="' + selectedCategory + '"]')
        .addClass("active");


    // Cart Button
    $("#cartBtn").click(function () {

        $("html, body").animate({

            scrollTop: $("#cartSection").offset().top

        }, 500);

    });


    // Shop Now Button
    $("#shopNow").click(function () {

        $("html, body").animate({

            scrollTop: $(".products-section").offset().top

        }, 500);

    });


    // Initial Display
    displayProducts(selectedCategory);

    displayCart();


});
