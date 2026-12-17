
const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 3,
    name: "Stylish Watch",
    category: "Accessories",
    price: 1499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 4,
    name: "Sneakers",
    category: "Fashion",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 5,
    name: "Smart Camera",
    category: "Electronics",
    price: 4999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 7,
    name: "Denim Jacket",
    category: "Fashion",
    price: 1799,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 8,
    name: "Smart Speaker",
    category: "Electronics",
    price: 2999,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  }
];

let cart = [];
let currentCategory = "All";

const productGrid = document.getElementById("productGrid");

function displayProducts(list) {
  if (list.length === 0) {
    productGrid.innerHTML =
      '<p class="empty-message">No products found!</p>';
    return;
  }

  productGrid.innerHTML = list.map(product => `
    <div class="product-card">
      <img src="${product.image}"
           alt="${product.name}"
           loading="lazy">
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="price">₹${product.price.toLocaleString("en-IN")}</span>
          <button class="add-btn"
            onclick="addToCart(${product.id})">
            + Add
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function filterProducts(category, button) {
  currentCategory = category;

  document.querySelectorAll(".category-list button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");
  searchProducts();
}

function searchProducts() {
  const query = document.getElementById("searchInput")
    .value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      currentCategory === "All" ||
      product.category === currentCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  displayProducts(filtered);
}

document.getElementById("searchInput")
  .addEventListener("input", searchProducts);

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    const product = products.find(item => item.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  openCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartCount").textContent =
    totalQuantity;

  document.getElementById("cartTotal").textContent =
    "₹" + totalPrice.toLocaleString("en-IN");

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-message">Your cart is empty 🛒</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>
        <div class="quantity-controls">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn"
        onclick="removeItem(${item.id})">Remove</button>
    </div>
  `).join("");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function openCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(
    "Thank you for shopping at Shopora! " +
    "This is a demo checkout. Payment is not enabled yet."
  );
}

displayProducts(products);
updateCart();
