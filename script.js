
const products = [
  {
    id: 1,
    name: "Air Street Runner",
    category: "Men",
    price: 2499,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 2,
    name: "Peach Cloud Sneakers",
    category: "Women",
    price: 2199,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
  },
  {
    id: 3,
    name: "Classic Street Wear",
    category: "Men",
    price: 1899,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
  },
  {
    id: 4,
    name: "Sport Flex Pro",
    category: "Sports",
    price: 2999,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
  },
  {
    id: 5,
    name: "Elegant Daily Walk",
    category: "Women",
    price: 1999,
    tag: "TRENDING",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
  },
  {
    id: 6,
    name: "Urban Runner",
    category: "Sports",
    price: 2799,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
  },
  {
    id: 7,
    name: "Minimal White Shoes",
    category: "Women",
    price: 2299,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
  },
  {
    id: 8,
    name: "Everyday Comfort",
    category: "Men",
    price: 1799,
    tag: "SALE",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
  }
];

let cart = [];
let activeFilter = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function renderProducts() {
  const search = searchInput.value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeFilter === "All" || product.category === activeFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p class="no-results">No shoes found. Try another search.</p>';
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category} Collection</p>

        <div class="product-bottom">
          <span class="price">₹${product.price.toLocaleString("en-IN")}</span>
          <button class="add-btn" data-id="${product.id}">
            + ADD
          </button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// Filter buttons
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    renderProducts();
  });
});

// Category cards
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    activeFilter = card.dataset.category;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeFilter
      );
    });

    renderProducts();
    document.getElementById("shop").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Search
searchInput.addEventListener("input", renderProducts);

document.getElementById("searchBtn").addEventListener("click", () => {
  document.getElementById("shop").scrollIntoView({
    behavior: "smooth"
  });
  searchInput.focus();
});

// Add products to cart
productGrid.addEventListener("click", event => {
  const button = event.target.closest(".add-btn");
  if (!button) return;

  const id = Number(button.dataset.id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...products.find(p => p.id === id), quantity: 1 });
  }

  updateCart();
  openCart();
});

// Cart rendering
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your shopping bag is empty.</p>";
  }

  cart.forEach(item => {
    const element = document.createElement("div");
    element.className = "cart-item";

    element.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${item.price.toLocaleString("en-IN")}</p>

        <div class="quantity-controls">
          <button data-action="decrease" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="remove-btn" data-action="remove" data-id="${item.id}">
        ✕
      </button>
    `;

    cartItems.appendChild(element);
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
}

// Cart quantity and removal
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find(product => product.id === id);

  if (action === "increase" && item) {
    item.quantity++;
  }

  if (action === "decrease" && item) {
    item.quantity--;
    if (item.quantity <= 0) {
      cart = cart.filter(product => product.id !== id);
    }
  }

  if (action === "remove") {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
});

// Open and close cart
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Checkout demo
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  alert("Checkout demo! Connect a payment gateway to accept real orders.");
});

// Initial display
renderProducts();
updateCart();
