
const WHATSAPP_NUMBER = "5585982218119";

// ==========================================
// FOTOGRAFIAS POR CATEGORIA
// ==========================================

const categoryImages = {
  "Pratos": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  "Petiscos": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
  "Pratos Executivos": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  "Bebidas": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "Sucos Naturais": "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=900&q=85",
  "Cervejas": "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=900&q=85",
  "Drinks": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=85",
  "Sobremesas": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85"
};

// ==========================================
// FOTOS INDIVIDUAIS DOS DRINKS
// ==========================================

const drinkImages = {
  
  "Drink de maracujá": "https://images.unsplash.com/photo-1757172087304-07ea9cf8cf98?auto=format&fit=crop&w=900&q=85",
  "Drink de abacaxi": "https://images.unsplash.com/photo-1786366562913-a4626db446dd?auto=format&fit=crop&w=900&q=85",
  "Drink de laranja": "https://images.unsplash.com/photo-1794039993855-08a1f8ad2124?auto=format&fit=crop&w=900&q=85",
  "Drink de maracujá": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "Drink de abacaxi": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=85",
  "Drink de laranja": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85",
  "Drink de morango": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85",
  "Drink de maracujá": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=85",
  "Drink de limão": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85",
  "Drink de tangerina": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "Drink de laranja": "https://images.unsplash.com/photo-1536935338788846bb9981813?auto=format&fit=crop&w=900&q=85",
  "Drink de kiwi": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=85",
  "Drink de abacaxi": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=85",
  "Drink de uva": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85",
  "Caipirinha": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85",
  "Caipirosca": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=85"
};

// ==========================================
// CARDÁPIO — 48 PRODUTOS
// ==========================================

const products = [
  // PRATOS — 7
  { name: "Peixada de tilápia", category: "Pratos", description: "Tilápia fresca do lago cozida com legumes, acompanhada de arroz e pirão." },
  { name: "Tilápia frita", category: "Pratos", description: "Filés de tilápia empanados e bem crocantes, acompanhados de baião, salada e farofa." },
  { name: "Filé de tilápia", category: "Pratos", description: "Filé de tilápia grelhado, acompanhado de arroz e purê de batata." },
  { name: "Galinha caipira", category: "Pratos", description: "Galinha caipira cozida lentamente no tempero da casa, acompanhada de arroz e pirão." },
  { name: "Bife acebolado", category: "Pratos", description: "Bife acebolado, acompanhado de batata frita e arroz." },
  { name: "Filé de peito de frango", category: "Pratos", description: "Filé de peito de frango grelhado, acompanhado de arroz e batata frita." },
  { name: "Panelada", category: "Pratos", description: "Panelada bem temperada, acompanhada de arroz e farofa de cuscuz." },

  // PETISCOS — 8
  { name: "Camarão no alho e óleo", category: "Petiscos", description: "Camarões salteados no alho e azeite, servidos com farofa.", detail: "Porção de 300 g" },
  { name: "Batata frita", category: "Petiscos", description: "Batata frita crocante, na medida certa para dividir.", detail: "Porção de 300 g" },
  { name: "Bolinha de peixe", category: "Petiscos", description: "Bolinhas de peixe fritas na hora.", detail: "12 unidades" },
  { name: "Bolinha de queijo", category: "Petiscos", description: "Bolinhas de queijo, crocantes por fora e cremosas por dentro.", detail: "12 unidades" },
  { name: "Bolinha de carne do sol", category: "Petiscos", description: "Bolinhas de carne do sol desfiada e bem temperada.", detail: "12 unidades" },
  { name: "Caldo de carne ou peixe", category: "Petiscos", description: "Caldo quentinho servido na tigela, com cheiro verde." },
  { name: "Pastelzinho", category: "Petiscos", description: "Pastelzinhos fritos na hora. Escolha o sabor da porção.", detail: "12 unidades" },
  { name: "Caranguejo", category: "Petiscos", description: "Caranguejo fresco, servido com limão e molho da casa.", detail: "Unidade" },

  // PRATOS EXECUTIVOS — 5
  { name: "Peixe", category: "Pratos Executivos", description: "Prato executivo com peixe do lago, arroz, feijão, farofa e salada." },
  { name: "Frango ao molho", category: "Pratos Executivos", description: "Frango ao molho da casa, com arroz, feijão, farofa e salada." },
  { name: "Bife", category: "Pratos Executivos", description: "Bife grelhado, com arroz, feijão, farofa e salada." },
  { name: "Assado de panela", category: "Pratos Executivos", description: "Carne assada na panela com batata e cenoura, arroz, feijão e salada." },
  { name: "Peito de frango", category: "Pratos Executivos", description: "Peito de frango grelhado, com arroz, feijão, farofa e salada." },

  // BEBIDAS — 5
  { name: "Água", category: "Bebidas", description: "Água mineral sem gás." },
  { name: "Água com gás", category: "Bebidas", description: "Água mineral com gás." },
  { name: "Refrigerante em lata", category: "Bebidas", description: "Lata gelada. Escolha o sabor." },
  { name: "Refrigerante 1 litro", category: "Bebidas", description: "Garrafa de 1 litro bem gelada. Escolha o sabor." },
  { name: "Refrigerante 2 litros", category: "Bebidas", description: "Garrafa de 2 litros para a mesa toda. Escolha o sabor." },

  // SUCOS NATURAIS — 5
  { name: "Suco de maracujá", category: "Sucos Naturais", description: "Feito na hora com fruta fresca.", detail: "Copo ou jarra" },
  { name: "Suco de abacaxi", category: "Sucos Naturais", description: "Feito na hora com fruta fresca.", detail: "Copo ou jarra" },
  { name: "Suco de acerola", category: "Sucos Naturais", description: "Feito na hora com fruta fresca.", detail: "Copo ou jarra" },
  { name: "Suco de laranja", category: "Sucos Naturais", description: "Feito na hora com fruta fresca.", detail: "Copo ou jarra" },
  { name: "Suco de laranja com limão", category: "Sucos Naturais", description: "Feito na hora com fruta fresca.", detail: "Copo ou jarra" },

  // CERVEJAS — 3
  { name: "Cerveja Long Neck", category: "Cervejas", description: "Garrafa long neck bem gelada. Escolha a marca." },
  { name: "Cerveja em lata", category: "Cervejas", description: "Lata bem gelada. Escolha a marca." },
  { name: "Skol Buchudinha", category: "Cervejas", description: "Garrafa buchudinha gelada." },

  // DRINKS — 10
  { name: "Drink de morango", category: "Drinks", description: "Morango batido com gelo. Escolha com ou sem álcool." },
  { name: "Drink de maracujá", category: "Drinks", description: "Maracujá fresco com gelo. Escolha com ou sem álcool." },
  { name: "Drink de limão", category: "Drinks", description: "Limão gelado e refrescante. Escolha com ou sem álcool." },
  { name: "Drink de tangerina", category: "Drinks", description: "Tangerina fresca com gelo. Escolha com ou sem álcool." },
  { name: "Drink de laranja", category: "Drinks", description: "Laranja fresca com gelo. Escolha com ou sem álcool." },
  { name: "Drink de kiwi", category: "Drinks", description: "Kiwi batido com gelo. Escolha com ou sem álcool." },
  { name: "Drink de abacaxi", category: "Drinks", description: "Abacaxi fresco com gelo. Escolha com ou sem álcool." },
  { name: "Drink de uva", category: "Drinks", description: "Uva gelada e refrescante. Escolha com ou sem álcool." },
  { name: "Caipirinha", category: "Drinks", description: "Limão, açúcar e gelo no copo tradicional." },
  { name: "Caipirosca", category: "Drinks", description: "Limão, açúcar e gelo no copo tradicional." },

  // SOBREMESAS — 5
  { name: "Doce da rainha", category: "Sobremesas", description: "Doce cremoso de coco com calda e ameixa." },
  { name: "Mousse de limão", category: "Sobremesas", description: "Mousse leve de limão, servida gelada." },
  { name: "Mousse de maracujá", category: "Sobremesas", description: "Mousse cremosa de maracujá com calda da fruta." },
  { name: "Pudim", category: "Sobremesas", description: "Pudim de leite condensado com calda de caramelo." },
  { name: "Gelado de abacaxi", category: "Sobremesas", description: "Sobremesa gelada de abacaxi, leve e refrescante." }
];

// ==========================================
// ESTADO
// ==========================================

let selectedCategory = "Todos";
let searchTerm = "";
let cart = [];

const categories = [
  "Todos",
  "Pratos",
  "Petiscos",
  "Pratos Executivos",
  "Bebidas",
  "Sucos Naturais",
  "Cervejas",
  "Drinks",
  "Sobremesas"
];

const categoriesContainer = document.getElementById("menuCategories");
const productsContainer = document.getElementById("menuProducts");

// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
    menuToggle.setAttribute(
      "aria-expanded",
      navigation.classList.contains("active")
    );
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// PESQUISA
// ==========================================

function createSearch() {
  if (
    !productsContainer ||
    !categoriesContainer ||
    document.getElementById("menuSearch")
  ) return;

  const search = document.createElement("input");
  search.id = "menuSearch";
  search.className = "menu-search";
  search.type = "search";
  search.placeholder = "Buscar prato, bebida ou sobremesa...";
  search.setAttribute("aria-label", "Buscar no cardápio");

  search.addEventListener("input", event => {
    searchTerm = event.target.value.toLocaleLowerCase("pt-BR");
    renderProducts();
  });

  categoriesContainer.before(search);
}

// ==========================================
// CATEGORIAS
// ==========================================

function renderCategories() {
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = "";

  categories.forEach(category => {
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
// PRODUTOS E FOTOS
// ==========================================

function renderProducts() {
  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "Todos" ||
      product.category === selectedCategory;

    const text = (
      product.name + " " +
      product.description + " " +
      product.category
    ).toLocaleLowerCase("pt-BR");

    return matchesCategory && text.includes(searchTerm);
  });

  if (filteredProducts.length === 0) {
    productsContainer.innerHTML = `
      <div class="menu-empty">
        <span class="empty-icon">✦</span>
        <h3>Nenhum produto encontrado</h3>
        <p>Tente buscar por outro nome ou categoria.</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const placeholder = document.createElement("div");
    placeholder.className = "product-image";

    const image = document.createElement("img");

    const drinkPhoto = {
  "Drink de maracujá": "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900",
  "Drink de abacaxi": "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900",
  "Drink de laranja": "https://images.unsplash.com/photo-1536935338788846bb9981813?w=900"
};

image.src =
  drinkPhoto[product.name] ||
  drinkImages[product.name] ||
  categoryImages[product.category] ||
  "";

    image.alt = `${product.name} — foto ilustrativa`;
    image.loading = "lazy";

    image.onerror = () => {
      placeholder.classList.add("product-placeholder");
      placeholder.textContent = product.category;
    };

    placeholder.appendChild(image);

    const content = document.createElement("div");
    content.className = "product-content";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    content.append(title);

    if (product.detail) {
      const detail = document.createElement("small");
      detail.className = "product-detail";
      detail.textContent = product.detail;
      content.append(detail);
    }

    content.append(description);

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const price = document.createElement("strong");
    price.textContent = "A definir";

    const addButton = document.createElement("button");
    addButton.className = "add-product";
    addButton.textContent = "Adicionar";
    addButton.addEventListener("click", () => addToCart(product));

    footer.append(price, addButton);
    content.append(footer);

    card.append(placeholder, content);
    productsContainer.appendChild(card);
  });
}

// ==========================================
// CARRINHO
// ==========================================

function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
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

      <div class="checkout-fields">
        <div>
          <label for="customerName">Nome do cliente</label>
          <input
            type="text"
            id="customerName"
            placeholder="Digite seu nome"
            autocomplete="name"
            maxlength="80"
          >
        </div>

        <div>
          <label for="customerTable">Número da mesa</label>
          <input
            type="number"
            id="customerTable"
            placeholder="Ex.: 05"
            min="1"
            step="1"
          >
        </div>
      </div>

      <div class="cart-bottom">
        <div class="cart-total">
          <span>Total</span>
          <strong id="cartTotal">A confirmar</strong>
        </div>

        <p class="cart-price-note">
          Os preços serão confirmados pelo estabelecimento.
        </p>

        <button class="checkout-button" id="checkoutButton">
          Finalizar pelo WhatsApp
        </button>

        <button class="clear-cart" id="clearCart">
          Limpar carrinho
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closeCart").addEventListener("click", closeCart);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeCart();
  });

  document.getElementById("checkoutButton").addEventListener("click", sendOrder);

  document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
  });
}

// ==========================================
// ABRIR E FECHAR CARRINHO
// ==========================================

function openCart() {
  createCartPanel();
  document.getElementById("cartOverlay").classList.add("visible");
  document.body.classList.add("cart-open");
}

function closeCart() {
  const overlay = document.getElementById("cartOverlay");

  if (overlay) overlay.classList.remove("visible");

  document.body.classList.remove("cart-open");
}

// ==========================================
// ATUALIZAR CARRINHO
// ==========================================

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
    price.textContent = "Preço a confirmar";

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

  totalElement.textContent = "A confirmar";

  const countElement = document.getElementById("cartCount");

  if (countElement) {
    countElement.textContent = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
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

// ==========================================
// PEDIDO PELO WHATSAPP
// ==========================================

function sendOrder() {
  if (cart.length === 0) {
    alert("Adicione pelo menos um produto ao seu pedido.");
    return;
  }

  const nameInput = document.getElementById("customerName");
  const tableInput = document.getElementById("customerTable");

  const customerName = nameInput.value.trim();
  const customerTable = tableInput.value.trim()
  
  if (!customerName) {
    alert("Digite seu nome para continuar.");
    nameInput.focus();
    return;
  }

  if (!customerTable || Number(customerTable) < 1) {
    alert("Digite um número de mesa válido.");
    tableInput.focus();
    return;
  }

  const orderItems = cart.map(item =>
    `${item.quantity}x ${item.name}`
  ).join("\n");

  const message =
    `Olá! Gostaria de fazer um pedido no Lago Verde.\n\n` +
    `Cliente: ${customerName}\n` +
    `Mesa: ${customerTable}\n\n` +
    `PEDIDO:\n${orderItems}\n\n` +
    `Aguardo a confirmação dos valores.`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
}

// ==========================================
// INICIALIZAÇÃO DO CARDÁPIO
// ==========================================

function initializeMenu() {
  createSearch();
  createCartButton();
  renderCategories();
  renderProducts();
  updateCart();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeMenu);
} else {
  initializeMenu();
}
