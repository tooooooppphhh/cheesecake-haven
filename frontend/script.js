const API_URL = "/api";

let products = [];
let cart = {};

// Load products from the backend API
async function loadProducts() {
    const productList = document.getElementById("product-list");

    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        products = await response.json();

        displayProducts();

    } catch (error) {
        productList.innerHTML =
            "<p>Unable to load products. Please try again.</p>";

        console.error(error);
    }
}

// Display products on the website
function displayProducts() {
    const productList = document.getElementById("product-list");

    const images = [
    "https://i2.wp.com/www.twosisterscrafting.com/wp-content/uploads/2021/01/classic-cheesecake-vertical.jpg",

    "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://images.unsplash.com/photo-1621955511667-e2c316e4575d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

    "https://static.vecteezy.com/system/resources/previews/076/213/993/large_2x/new-york-style-cheesecake-with-a-tall-creamy-body-and-golden-crust-served-plain-to-highlight-the-rich-texture-and-smooth-surface-of-the-filling-free-photo.jpeg"
];

    productList.innerHTML = products.map((product, index) => `
        <div class="product-card">
            <img src="${images[index]}"
                 alt="${product.name}"
                 onerror="this.src='https://placehold.co/600x400?text=Cheesecake'">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="product-price">
                    ₱${Number(product.price).toFixed(2)}
                </p>

                <p class="stock-info">
                    Available: ${product.stock}
                </p>

                <input
                    type="number"
                    id="quantity-${product.id}"
                    min="1"
                    max="${product.stock}"
                    value="1"
                >

                <button
                    class="add-button"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

// Add products to shopping cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    const quantityInput =
        document.getElementById(`quantity-${productId}`);

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
    }

    const currentQuantity = cart[productId] || 0;

    if (currentQuantity + quantity > product.stock) {
        alert("Sorry! Not enough stock available.");
        return;
    }

    cart[productId] = currentQuantity + quantity;

    quantityInput.value = 1;

    displayCart();

    alert(`${product.name} added to your cart!`);
}

// Display shopping cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");

    let totalItems = 0;
    let cartTotal = 0;

    const selectedProducts = products.filter(
        product => cart[product.id] > 0
    );

    selectedProducts.forEach(product => {
        const quantity = cart[product.id];

        totalItems += quantity;
        cartTotal += product.price * quantity;
    });

    // Update cart item counts
    document.getElementById("cart-count").textContent = totalItems;
    document.getElementById("summary-count").textContent = totalItems;

    // Update total amount immediately
    document.getElementById("cart-total").textContent =
        `₱${cartTotal.toFixed(2)}`;

    if (selectedProducts.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        return;
    }

    cartItems.innerHTML = selectedProducts.map(product => `
        <div class="cart-item">
            <div>
                <strong>${product.name}</strong>
                <p>Quantity: ${cart[product.id]}</p>
                <p>Price per item: ₱${product.price.toFixed(2)}</p>
            </div>

            <button
                class="remove-button"
                onclick="removeFromCart(${product.id})">
                Remove
            </button>
        </div>
    `).join("");
}

// Remove product from cart
function removeFromCart(productId) {
    delete cart[productId];
    displayCart();
}

// Send order to Node.js API and COBOL
async function checkout() {
    const orderMessage = document.getElementById("order-message");
    const checkoutButton = document.getElementById("checkout-button");

    if (Object.keys(cart).length === 0) {
        orderMessage.textContent = "Your cart is empty!";
        return;
    }

    const quantities = products.map(
        product => cart[product.id] || 0
    );

    checkoutButton.disabled = true;
    checkoutButton.textContent = "Processing Order...";
    orderMessage.textContent = "";

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ quantities })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Order processing failed.");
        }

        // Display the actual results returned by COBOL
        const orderDetails = result.items
            .filter(item => item.quantity > 0)
            .map(item => `
                ${item.name} x ${item.quantity}
                = ₱${item.subtotal.toFixed(2)}
            `)
            .join("\n");

        document.getElementById("cart-total").textContent =
            `₱${result.total.toFixed(2)}`;

        orderMessage.style.color = "green";

        orderMessage.textContent =
            "ORDER SUCCESSFUL!\n" +
            orderDetails +
            "\nGrand Total: ₱" +
            result.total.toFixed(2);

        cart = {};

// Update product inventory using the API response
if (result.updatedProducts) {
    products = result.updatedProducts;
    displayProducts();
}

displayCart();

    } catch (error) {
        orderMessage.style.color = "red";
        orderMessage.textContent = error.message;

    } finally {
        checkoutButton.disabled = false;
        checkoutButton.textContent = "Place Order";
    }
}

// Connect checkout button
document.getElementById("checkout-button")
    .addEventListener("click", checkout);

// Load products when website opens
loadProducts();
displayCart();