
// ==========================================
// LAGO VERDE — FUNCIONALIDADES DO SITE
// ==========================================

// Produtos reais serão adicionados aqui.
// Cada produto deverá ter:
// name, category, description, price e image.

const products = [];

let selectedCategory = "Todos";
let cart = [];

// WHATSAPP
const WHATSAPP_NUMBER = "5585982218119";

// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// CATEGORIAS
// ==========================================

const categoriesContainer = document.getElementById("menuCategories");
const productsContainer = document.getElementById("menuProducts");

function getCategories() {
  const categories = [
    "Todos",
    ...new Set(products.map(product => product.category))
  ];

  return categories;
}

function renderCategories() {
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = "";

  getCategories().forEach(category => {
    const button = document.createElement("button");

    button.className =
      "category-button" +
      (selectedCategory === category ? " active" : "");

    button.textContent = category;

    button.addEventListener("click", () => {
      selectedCategory = category;
      renderCategories();
      renderProducts();
    });

    categoriesContainer.appendChild(button);
  });
}

// ==========================================
// PRODUTOS
// ==========================================

function formatPrice(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function renderProducts() {
  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter(
          product => product.category === selectedCategory
        );

  if (filteredProducts.length === 0) {
    productsContainer.innerHTML = `
      <div class="menu-empty">
        <span class="empty-icon">✦</span>
        <h3>Nosso cardápio está sendo preparado</h3>
        <p>Em breve você poderá conhecer nossos pratos e fazer seu pedido por aqui.</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image || "";
    image.alt = product.name;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "product-content";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description || "";

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const price = document.createElement("strong");
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add-product";
    addButton.textContent = "Adicionar";
    addButton.addEventListener("click", () => {
      addToCart(index);
    });

    footer.append(price, addButton);
    content.append(title, description, footer);
    card.append(image, content);

    productsContainer.appendChild(card);
  });
}

// ==========================================
// CARRINHO
// ==========================================

function addToCart(productIndex) {
  const product = products[productIndex];

  if (!product) return;

  const existingItem = cart.find(
    item => item.name === product.name
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

function changeQuantity(index, amount) {
  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// ==========================================
// PAINEL DO CARRINHO
// ==========================================

function createCartPanel() {
  if (document.getElementById("cartOverlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "cartOverlay";
  overlay.className = "cart-overlay";

  overlay.innerHTML = `
    <div class="cart-panel">
      <div class="cart-header">
        <div>
          <span class="eyebrow">LAGO VERDE</span>
          <h2>Seu pedido</h2>
        </div>
        <button class="cart-close" id="closeCart" aria-label="Fechar carrinho">×</button>
      </div>

      <div class="cart-items" id="cartItems"></div>

      <div class="cart-bottom">
        <div class="cart-total">
          <span>Total</span>
          <strong id="cartTotal">R$ 0,00</strong>
        </div>
        <button class="checkout-button" id="checkoutButton">
          Finalizar pelo WhatsApp
        </button>
        <button class="clear-cart" id="clearCart">Limpar carrinho</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closeCart").addEventListener("click", closeCart);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeCart();
  });

  document.getElementById("checkoutButton").addEventListener(
    "click",
    sendOrder
  );

  document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
  });
}

function openCart() {
  createCartPanel();

  const overlay = document.getElementById("cartOverlay");
  overlay.classList.add("visible");
  document.body.classList.add("cart-open");
}

function closeCart() {
  const overlay = document.getElementById("cartOverlay");

  if (overlay) {
    overlay.classList.remove("visible");
  }

  document.body.classList.remove("cart-open");
}

function updateCart() {
  createCartPanel();

  const itemsContainer = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  itemsContainer.innerHTML = "";

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <span>♧</span>
        <h3>Seu carrinho está vazio</h3>
        <p>Escolha seus pratos favoritos no cardápio.</p>
      </div>
    `;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const price = document.createElement("span");
    price.textContent = formatPrice(item.price * item.quantity);

    info.append(name, price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const decrease = document.createElement("button");
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", "Diminuir quantidade");
    decrease.addEventListener("click", () => changeQuantity(index, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increase = document.createElement("button");
    increase.textContent = "+";
    increase.setAttribute("aria-label", "Aumentar quantidade");
    increase.addEventListener("click", () => changeQuantity(index, 1));

    controls.append(decrease, quantity, increase);
    row.append(info, controls);
    itemsContainer.appendChild(row);
  });

  totalElement.textContent = formatPrice(getCartTotal());
}

// ==========================================
// ENVIAR PEDIDO PELO WHATSAPP
// ==========================================

function sendOrder() {
  if (cart.length === 0) {
    alert("Adicione pelo menos um produto ao seu pedido.");
    return;
  }

  let message = "Olá! Gostaria de fazer um pedido no Lago Verde.%0A%0A";

  cart.forEach(item => {
    message +=
      `• ${item.quantity}x ${item.name} — ` +
      `${formatPrice(item.price * item.quantity)}%0A`;
  });

  message +=
    `%0A*Total: ${formatPrice(getCartTotal())}*` +
    "%0A%0AObrigado!";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  window.open(url, "_blank");
}

// ==========================================
// BOTÃO FLUTUANTE DO CARRINHO
// ==========================================

function createCartButton() {
  if (document.getElementById("openCartButton")) return;

  const button = document.createElement("button");

  button.id = "openCartButton";
  button.className = "open-cart-button";
  button.setAttribute("aria-label", "Abrir carrinho");

  button.innerHTML = `
    <span>♧</span>
    <span class="cart-count" id="cartCount">0</span>
  `;

  button.addEventListener("click", openCart);

  document.body.appendChild(button);
}

function updateCartCount() {
  const countElement = document.getElementById("cartCount");

  if (!countElement) return;

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  countElement.textContent = totalItems;
}

// Atualiza a contagem sempre que o carrinho mudar.
const originalUpdateCart = updateCart;

updateCart = function () {
  originalUpdateCart();
  updateCartCount();
};

// ==========================================
// INICIALIZAÇÃO
// ==========================================

createCartButton();
renderCategories();
renderProducts();
updateCart();
  
