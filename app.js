const products = [
  { id: 1, name: "Wireless Headphones", price: 89.99, description: "Noise-cancelling comfort with 30h battery life." },
  { id: 2, name: "Smart Fitness Watch", price: 119.0, description: "Track health, workouts, and notifications on the go." },
  { id: 3, name: "Portable Bluetooth Speaker", price: 49.5, description: "Rich sound in a water-resistant compact design." },
  { id: 4, name: "Ergonomic Office Chair", price: 199.99, description: "Adjustable lumbar support for all-day comfort." },
  { id: 5, name: "4K Webcam", price: 74.25, description: "Crystal-clear video quality for meetings and streams." },
  { id: 6, name: "Mechanical Keyboard", price: 99.0, description: "Tactile keys and RGB lighting for faster typing." }
];

const cart = new Map();

const productGrid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartPanel = document.getElementById("cart-panel");
const cartToggle = document.getElementById("cart-toggle");
const checkoutButton = document.getElementById("checkout-button");
const checkoutMessage = document.getElementById("checkout-message");

function formatPrice(value) {
  return value.toFixed(2);
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">$${formatPrice(product.price)}</div>
        <button class="add-button" data-product-id="${product.id}">Add to Cart</button>
      </article>
    `
    )
    .join("");

  productGrid.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.productId);
      addToCart(productId);
    });
  });
}

function addToCart(productId) {
  const item = cart.get(productId) || 0;
  cart.set(productId, item + 1);
  checkoutMessage.textContent = "";
  renderCart();
}

function removeFromCart(productId) {
  const quantity = cart.get(productId);
  if (!quantity) return;

  if (quantity === 1) {
    cart.delete(productId);
  } else {
    cart.set(productId, quantity - 1);
  }

  renderCart();
}

function getCartSummary() {
  let totalItems = 0;
  let totalPrice = 0;

  for (const [productId, quantity] of cart.entries()) {
    const product = products.find((entry) => entry.id === productId);
    if (!product) continue;

    totalItems += quantity;
    totalPrice += product.price * quantity;
  }

  return { totalItems, totalPrice };
}

function renderCart() {
  if (cart.size === 0) {
    cartItems.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    cartItems.innerHTML = [...cart.entries()]
      .map(([productId, quantity]) => {
        const product = products.find((entry) => entry.id === productId);
        if (!product) return "";
        return `
          <li>
            <span>${product.name} x ${quantity}</span>
            <div>
              <strong>$${formatPrice(product.price * quantity)}</strong>
              <button class="remove-button" data-remove-id="${productId}">−</button>
            </div>
          </li>
        `;
      })
      .join("");
  }

  cartItems.querySelectorAll(".remove-button").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.removeId));
    });
  });

  const { totalItems, totalPrice } = getCartSummary();
  cartCount.textContent = String(totalItems);
  cartTotal.textContent = formatPrice(totalPrice);
}

function checkout() {
  const { totalItems, totalPrice } = getCartSummary();
  if (totalItems === 0) {
    checkoutMessage.textContent = "Add at least one product before checkout.";
    checkoutMessage.style.color = "#b91c1c";
    return;
  }

  checkoutMessage.textContent = `Thanks for your order of ${totalItems} items ($${formatPrice(totalPrice)})!`;
  checkoutMessage.style.color = "#166534";
  cart.clear();
  renderCart();
}

cartToggle.addEventListener("click", () => {
  cartPanel.classList.toggle("hidden");
});

checkoutButton.addEventListener("click", checkout);

renderProducts();
renderCart();
