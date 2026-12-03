
function getCart() {
    return JSON.parse(localStorage.getItem("basilCart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("basilCart", JSON.stringify(cart));
}

function addToCart(item) {
    const cart = getCart();

    const existing = cart.find(product => product.name === item.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCart();
    alert(item.name + " added to cart!");
}

function changeQuantity(name, amount) {
    let cart = getCart();

    const item = cart.find(product => product.name === name);

    if (!item) return;

    item.quantity += amount;

    cart = cart.filter(product => product.quantity > 0);

    saveCart(cart);
    updateCart();
}

function clearCart() {
    localStorage.removeItem("basilCart");
    updateCart();
}

function updateCart() {
    const cart = getCart();

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = count;
    }

    const container = document.getElementById("cart-items");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        container.textContent = "Your cart is empty.";
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent = item.name + " - ₹" + item.price;

        const controls = document.createElement("div");

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = () => changeQuantity(item.name, -1);

        const quantity = document.createElement("span");
        quantity.textContent = " " + item.quantity + " ";

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => changeQuantity(item.name, 1);

        controls.append(minus, quantity, plus);
        row.append(name, controls);
        container.appendChild(row);
    });

    const totalElement = document.getElementById("cart-total");

    if (totalElement) {
        totalElement.textContent = total;
    }
}

updateCart();
