let cart = [];

function renderProducts() {
    let html = "";

    products.forEach((product) => {
        const availabilityText = product.isAvailable ? "Available" : "Not Available";
        const availabilityClass = product.isAvailable ? "available" : "not-available";
        const inStockText = `In Stock: ${product.qty}`;

        const isInCart = cart.some((item) => item.id === product.id);
        const buttonText = isInCart ? "Already in cart" : "Add to Cart";
        const disabledAttribute = isInCart ? "disabled" : "";

        html += `
        <div class="product-card">
            <div class="product-image">
             <img src="${product.image}" alt="${product.name}" class="product-img-tag">
            </div>
            <p class="product-name">${product.name}</p>
            <p class="product-price">₱${product.price.toFixed(2)}</p>
            <p class="product-stock">${inStockText}</p>
            <p class="product-availability ${availabilityClass}">${availabilityText}</p>
            <button class="add-button" onclick="addToCart(${product.id})" ${disabledAttribute}>${buttonText}</button>
        </div>
        `;
    });

    document.getElementById("product-parent").innerHTML = html;
}

function renderCart() {
    let html = "";
    let totalItems = 0;
    let grandTotal = 0;

    const cartItemsElement = document.getElementById("cart-items");
    const emptyMessageElement = document.getElementById("empty-cart-message");
    const cartCountElement = document.getElementById("cart-item-count");
    const grandTotalSection = document.getElementById("grand-total-section");
    const grandTotalAmountElement = document.getElementById("grand-total-amount");
    const cartActionsElement = document.getElementById("cart-actions");

    cartItemsElement.innerHTML = "";

    if (cart.length === 0) {
        emptyMessageElement.style.display = "block";
        grandTotalSection.style.display = "none";
        cartCountElement.innerText = `0 items`;
        
        if(cartActionsElement) cartActionsElement.style.display = "none";
        return;
    }

    emptyMessageElement.style.display = "none";
    grandTotalSection.style.display = "flex";
    if(cartActionsElement) cartActionsElement.style.display = "flex";

    cart.forEach((cartItem) => {
        totalItems += cartItem.quantityInCart;
        
        const itemSubtotal = cartItem.price * cartItem.quantityInCart;
        grandTotal += itemSubtotal;

        html += `
        <div class="cart-item">
            <div class="cart-item-image">
           <img src="${cartItem.image}" alt="${cartItem.name}" class="cart-img-tag">
            </div>
            <div class="cart-item-info">
                <p class="item-name">${cartItem.name}</p>
                <p class="item-price">₱${cartItem.price.toFixed(2)} each</p>
                <p class="item-subtotal">Subtotal: ₱${itemSubtotal.toFixed(2)}</p>
            </div>
            <div class="cart-item-controls">
                <div class="qty-controls">
                    <button onclick="decrementCartItem(${cartItem.id})">-</button>
                    <span>${cartItem.quantityInCart}</span>
                    <button onclick="incrementCartItem(${cartItem.id})">+</button>
                </div>
                <button class="remove-from-cart-button" onclick="removeFromCart(${cartItem.id})">Remove</button>
            </div>
        </div>
        `;
    });

    cartItemsElement.innerHTML = html;
    cartCountElement.innerText = `${totalItems} items`;
    grandTotalAmountElement.innerText = `₱${grandTotal.toFixed(2)}`;
}

function addToCart(productId) {
    const product = products.find((p) => p.id === productId);

    if (!product || !product.isAvailable) {
        alert("This item is not available.");
        return;
    }

    const existingCartItem = cart.find((item) => item.id === productId);

    if (!existingCartItem) {
        cart.push({ ...product, quantityInCart: 1 });
    }

    renderCart();
    renderProducts();
}

function incrementCartItem(productId) {
    const cartItem = cart.find((item) => item.id === productId);
    if (cartItem) {
        cartItem.quantityInCart++;
        renderCart();
    }
}

function decrementCartItem(productId) {
    const cartItem = cart.find((item) => item.id === productId);
    if (cartItem && cartItem.quantityInCart > 1) {
        cartItem.quantityInCart--;
        renderCart();
    } else if (cartItem && cartItem.quantityInCart === 1) {
        removeFromCart(productId);
    }
}

function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    renderCart();
    renderProducts();
}


function clearCart() {
    cart = [];
    renderCart();
    renderProducts();
}

function checkout() {
    console.log("Processing Checkout...");
    cart = [];
    renderCart();
    renderProducts(); 
}

renderProducts();
renderCart();