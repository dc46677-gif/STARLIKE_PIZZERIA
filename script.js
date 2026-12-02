// =========================================================================
// CONFIGURACIÓN OFICIAL - STARLIKE PIZZERIA BOSQUES PUEBLA
// =========================================================================
const STORE_CONFIG = {
  name: "STARLIKE PIZZERIA BOSQUES PUEBLA",
  address: "Blvd. Monterrey 116-Loc 1, Bosques de San Sebastián, 72310 Heroica Puebla de Zaragoza, Pue.",
  whatsappNumber: "222 381 8970", // Cambia por el WhatsApp real de la pizzería (52 + 10 dígitos)
  stuffedCrustPrice: 35,
  shippingFee: 25,
  freeShippingThreshold: 299
};

// Catálogo de Productos vinculado a la carpeta img/iconos/ (.png)
const MENU_ITEMS = [
  {
    id: "esp-starlike",
    name: "Starlike Suprema",
    category: "especialidades",
    badge: "Estrella de la Casa",
    icon: "iconos/icono_pizza.png",
    description: "Pepperoni, jamón, salchicha italiana, champiñones frescos, pimiento verde, cebolla morada y aceitunas negras.",
    hasSizes: true,
    prices: { Chica: 135, Mediana: 175, Familiar: 215, Mega: 265 }
  },
  {
    id: "esp-poblana",
    name: "Supernova Poblana",
    category: "especialidades",
    badge: "Favorita Puebla",
    icon: "iconos/icono_pastor.png",
    description: "Carne al pastor marinada, piña asada al horno, cebolla, cilantro fresco y toque de salsa habanero-mango.",
    hasSizes: true,
    prices: { Chica: 139, Mediana: 179, Familiar: 219, Mega: 269 }
  },
  {
    id: "esp-carnes",
    name: "Galaxia Carnívora",
    category: "especialidades",
    badge: "Más Pedida",
    icon: "iconos/icono_carnivora.png",
    description: "Combinación intensa de pepperoni, tocino ahumado, jamón, chorizo español y carne molida sazonada.",
    hasSizes: true,
    prices: { Chica: 145, Mediana: 185, Familiar: 225, Mega: 275 }
  },
  {
    id: "esp-4quesos",
    name: "Nebulosa 4 Quesos",
    category: "especialidades",
    badge: "",
    icon: "iconos/icono_quesos.png",
    description: "Mezcla cremosa de mozzarella, queso gouda, queso crema Philadelphia y parmesano gratinado.",
    hasSizes: true,
    prices: { Chica: 129, Mediana: 169, Familiar: 209, Mega: 255 }
  },
  {
    id: "cla-pepperoni",
    name: "Pepperoni Clásica",
    category: "clasicas",
    badge: "",
    icon: "iconos/icono_pizza.png",
    description: "Doble capa de pepperoni crujiente sobre salsa de tomate artesanal y abundante queso mozzarella.",
    hasSizes: true,
    prices: { Chica: 109, Mediana: 145, Familiar: 179, Mega: 225 }
  },
  {
    id: "cla-hawaiana",
    name: "Hawaiana Bosques",
    category: "clasicas",
    badge: "",
    icon: "iconos/icono_hawaiana.png",
    description: "Jamón de pierna horneado, piña dulce en almíbar y extra queso mozzarella fundido.",
    hasSizes: true,
    prices: { Chica: 109, Mediana: 145, Familiar: 179, Mega: 225 }
  },
  {
    id: "cla-mexicana",
    name: "Mexicana Tradicional",
    category: "clasicas",
    badge: "",
    icon: "iconos/icono_mexicana.png",
    description: "Chorizo, frijoles refritos, cebolla, jitomate, aguacate fresco y rajas de jalapeño.",
    hasSizes: true,
    prices: { Chica: 119, Mediana: 155, Familiar: 189, Mega: 235 }
  },
  {
    id: "paq-duo",
    name: "Combo Dúo Bosques",
    category: "paquetes",
    badge: "Ahorro",
    icon: "iconos/icono_combo.png",
    description: "2 Pizzas Medianas (Clásicas o Especialidades) + 1 Refresco de 2 Litros.",
    hasSizes: false,
    price: 315
  },
  {
    id: "paq-familiar",
    name: "Paquete Familiar Monterrey",
    category: "paquetes",
    badge: "Top Ventas",
    icon: "iconos/icono_combo.png",
    description: "1 Pizza Familiar + 1 Orden de Alitas (10 pzas) + Papas Gajo + Refresco 2L.",
    hasSizes: false,
    price: 369
  },
  {
    id: "comp-alitas",
    name: "Alitas Estelares (10 pzas)",
    category: "complementos",
    badge: "",
    icon: "iconos/icono_alitas.png",
    description: "Bañadas en salsa BBQ, Buffalo, Mango Habanero o Lemon Pepper. Incluye aderezo ranch.",
    hasSizes: false,
    price: 125
  },
  {
    id: "comp-papas",
    name: "Papas Gajo Sazonadas",
    category: "complementos",
    badge: "",
    icon: "iconos/icono_papas.png",
    description: "Porción generosa de papas gajo crujientes con especias de la casa y queso amarillo.",
    hasSizes: false,
    price: 69
  },
  {
    id: "comp-panajo",
    name: "Dedos de Queso y Ajo (8 pzas)",
    category: "complementos",
    badge: "",
    icon: "iconos/icono_pan_ajo.png",
    description: "Pan recién horneado con mantequilla de ajo, perejil y queso gratinado + salsa marinara.",
    hasSizes: false,
    price: 75
  },
  {
    id: "beb-refresco2l",
    name: "Refresco Familiar 2 Litros",
    category: "bebidas",
    badge: "",
    icon: "iconos/icono_refresco.png",
    description: "Coca-Cola, Sprite, Fanta o Sidral Mundet bien frío.",
    hasSizes: false,
    price: 48
  },
  {
    id: "beb-lata",
    name: "Refresco en Lata 355 ml",
    category: "bebidas",
    badge: "",
    icon: "iconos/icono_refresco.png",
    description: "Variedad de sabores refrescantes.",
    hasSizes: false,
    price: 25
  },
  {
    id: "pos-cajeta",
    name: "Pizza Dulce de Cajeta y Nuez",
    category: "postres",
    badge: "Dulce",
    icon: "iconos/icono_postre.png",
    description: "Base crujiente individual con cajeta quemada, queso crema, nuez picada y azúcar glass.",
    hasSizes: false,
    price: 89
  }
];

// Estado de la Aplicación
let currentCategory = "todas";
let searchQuery = "";
let deliveryMode = "domicilio";
let cart = [];

// Referencias al DOM
const menuGrid = document.getElementById("menu-grid");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const categoryTabs = document.querySelectorAll(".tab-btn");
const cartCountEl = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsContainer = document.getElementById("cart-items-container");

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCartUI();
  setupEventListeners();
});

// Configurar Eventos
function setupEventListeners() {
  categoryTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderMenu();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle("hidden", searchQuery === "");
    renderMenu();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderMenu();
  });

  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    currentCategory = "todas";
    categoryTabs.forEach((b) => b.classList.toggle("active", b.dataset.category === "todas"));
    clearSearchBtn.classList.add("hidden");
    renderMenu();
  });

  document.getElementById("copy-address-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(STORE_CONFIG.address).then(() => {
      showToast("Dirección copiada: Blvd. Monterrey 116-Loc 1");
    });
  });

  document.getElementById("open-cart-btn").addEventListener("click", openCart);
  document.getElementById("close-cart-btn").addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      deliveryMode = btn.dataset.mode;

      document.getElementById("delivery-address-box").classList.toggle("hidden", deliveryMode !== "domicilio");
      document.getElementById("pickup-info-box").classList.toggle("hidden", deliveryMode !== "sucursal");
      updateCartUI();
    });
  });

  document.getElementById("checkout-btn").addEventListener("click", sendWhatsAppOrder);
}

// Renderizar Tarjetas del Menú
function renderMenu() {
  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = currentCategory === "todas" || item.category === currentCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.description.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const defaultSize = "Mediana";
    const initialPrice = item.hasSizes ? item.prices[defaultSize] : item.price;

    card.innerHTML = `
      <div>
        <div class="product-top">
          <div class="product-icon-box">
            <img src="${item.icon}" alt="${item.name}" width="42" height="42" />
          </div>
          ${item.badge ? `<span class="product-badge">${item.badge}</span>` : ""}
        </div>
        <h3>${item.name}</h3>
        <p class="product-desc">${item.description}</p>
      </div>

      <div>
        ${
          item.hasSizes
            ? `
          <div class="size-selector" data-selected-size="${defaultSize}">
            ${Object.keys(item.prices)
              .map(
                (size) => `
              <button type="button" class="size-btn ${size === defaultSize ? "active" : ""}" data-size="${size}">
                ${size}
              </button>
            `
              )
              .join("")}
          </div>
          <label class="crust-option">
            <input type="checkbox" class="crust-checkbox" />
            <span>Orilla rellena de queso (+$${STORE_CONFIG.stuffedCrustPrice})</span>
          </label>
        `
            : ""
        }

        <div class="product-footer">
          <span class="product-price">$${initialPrice} MXN</span>
          <button type="button" class="btn-add">+ Agregar</button>
        </div>
      </div>
    `;

    if (item.hasSizes) {
      const sizeContainer = card.querySelector(".size-selector");
      const sizeBtns = card.querySelectorAll(".size-btn");
      const crustCheckbox = card.querySelector(".crust-checkbox");
      const priceEl = card.querySelector(".product-price");

      const updateCardPrice = () => {
        const selectedSize = sizeContainer.dataset.selectedSize;
        const extra = crustCheckbox.checked ? STORE_CONFIG.stuffedCrustPrice : 0;
        priceEl.textContent = `$${item.prices[selectedSize] + extra} MXN`;
      };

      sizeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          sizeBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          sizeContainer.dataset.selectedSize = btn.dataset.size;
          updateCardPrice();
        });
      });

      crustCheckbox.addEventListener("change", updateCardPrice);
    }

    card.querySelector(".btn-add").addEventListener("click", () => {
      if (item.hasSizes) {
        const selectedSize = card.querySelector(".size-selector").dataset.selectedSize;
        const stuffedCrust = card.querySelector(".crust-checkbox").checked;
        const unitPrice = item.prices[selectedSize] + (stuffedCrust ? STORE_CONFIG.stuffedCrustPrice : 0);
        const variantLabel = `${selectedSize}${stuffedCrust ? " • Orilla de queso" : ""}`;

        addToCart({
          key: `${item.id}-${selectedSize}-${stuffedCrust}`,
          name: item.name,
          icon: item.icon,
          variant: variantLabel,
          price: unitPrice
        });
      } else {
        addToCart({
          key: item.id,
          name: item.name,
          icon: item.icon,
          variant: "Porción / Paquete",
          price: item.price
        });
      }
    });

    menuGrid.appendChild(card);
  });
}

// Gestión del Carrito
function addToCart(product) {
  const existing = cart.find((i) => i.key === product.key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`Agregado al pedido: ${product.name}`);
}

function changeQuantity(key, delta) {
  const index = cart.findIndex((i) => i.key === key);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountEl.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color:#94A3B8; text-align:center; margin-top:40px;">Tu carrito está vacío. ¡Elige tu pizza favorita de Starlike Bosques!</p>`;
  } else {
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-left">
          <img src="${item.icon}" alt="${item.name}" width="32" height="32" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${item.variant}</p>
            <span class="cart-item-price">$${item.price * item.qty} MXN</span>
          </div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQuantity('${item.key}', -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQuantity('${item.key}', 1)">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  let shipping = 0;

  if (deliveryMode === "domicilio" && subtotal > 0) {
    shipping = subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingFee;
  }

  const total = subtotal + shipping;

  document.getElementById("subtotal-amount").textContent = `$${subtotal.toFixed(2)} MXN`;
  document.getElementById("shipping-amount").textContent =
    deliveryMode === "sucursal"
      ? "$0.00 (Recoge en local)"
      : shipping === 0 && subtotal > 0
      ? "¡GRATIS!"
      : `$${shipping.toFixed(2)} MXN`;
  document.getElementById("total-amount").textContent = `$${total.toFixed(2)} MXN`;
}

// Generar Ticket de WhatsApp
function sendWhatsAppOrder() {
  if (cart.length === 0) {
    showToast("Agrega al menos un producto a tu pedido.");
    return;
  }

  const customerName = document.getElementById("customer-name").value.trim() || "Cliente Starlike";
  const customerAddress = document.getElementById("customer-address").value.trim();
  const paymentMethod = document.getElementById("payment-method").value;

  if (deliveryMode === "domicilio" && !customerAddress) {
    showToast("Por favor ingresa tu calle y número en Bosques / Puebla.");
    document.getElementById("customer-address").focus();
    return;
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping =
    deliveryMode === "domicilio"
      ? subtotal >= STORE_CONFIG.freeShippingThreshold
        ? 0
        : STORE_CONFIG.shippingFee
      : 0;
  const total = subtotal + shipping;

  const itemsText = cart
    .map((item) => `• ${item.qty}x ${item.name} (${item.variant}) - $${item.price * item.qty}`)
    .join("\n");

  const deliveryText =
    deliveryMode === "domicilio"
      ? `*Entrega a domicilio:* ${customerAddress}`
      : `*Recoger en sucursal:* ${STORE_CONFIG.address}`;

  const message = `*NUEVO PEDIDO - ${STORE_CONFIG.name}*\n` +
    `_Sucursal: ${STORE_CONFIG.address}_\n\n` +
    `*Cliente:* ${customerName}\n` +
    `${deliveryText}\n` +
    `*Pago:* ${paymentMethod}\n\n` +
    `*Detalle del pedido:*\n${itemsText}\n\n` +
    `Subtotal: $${subtotal} MXN\n` +
    `Envío: $${shipping} MXN\n` +
    `*TOTAL: $${total} MXN*`;

  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.remove("hidden");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.add("hidden");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}