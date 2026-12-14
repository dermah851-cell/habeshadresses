// Shared site behavior: header/footer wiring, product rendering, ordering links.

function formatPrice(amount) {
  return amount.toLocaleString() + " " + SITE_CONFIG.currency;
}

function whatsappLink(product) {
  const d = dict();
  const msg = product
    ? `${d.order_msg_prefix} ${product.name} (${formatPrice(product.price)}).`
    : d.order_msg_generic;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function telegramLink() {
  return `https://t.me/${SITE_CONFIG.telegramUsername}`;
}

function phoneLink() {
  return `tel:${SITE_CONFIG.phoneNumber.replace(/\s+/g, "")}`;
}

function productCardHTML(product) {
  const d = dict();
  const categoryLabel = d["cat_" + product.category] || product.categoryLabel;
  return `
    <article class="product-card">
      <button type="button" class="product-image" data-quick-view="${product.id}" aria-label="${d.view_details}: ${product.name}">
        <span class="product-badge">${categoryLabel}</span>
        <img src="${product.image}" alt="${product.alt || product.name}" loading="lazy">
      </button>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions">
          <a class="btn btn-sm btn-whatsapp" href="${whatsappLink(product)}" target="_blank" rel="noopener">${d.whatsapp}</a>
          <a class="btn btn-sm btn-telegram" href="${telegramLink()}" target="_blank" rel="noopener">${d.telegram}</a>
          <button type="button" class="btn btn-sm cart-add-btn" data-add-to-cart="${product.id}" aria-label="${d.add_to_cart}" title="${d.add_to_cart}">&#128722;</button>
          <button type="button" class="btn btn-sm btn-view" data-quick-view="${product.id}" aria-label="${d.view_details}" title="${d.view_details}">&#128269;</button>
        </div>
      </div>
    </article>
  `;
}

/* ===== Product quick view (photo zoom + description) ===== */

let _modalProductId = null;

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const d = dict();
  const categoryLabel = d["cat_" + product.category] || product.categoryLabel;
  _modalProductId = productId;

  const media = document.getElementById("product-modal-media");
  const img = document.getElementById("product-modal-img");
  media.classList.remove("zoomed");
  img.src = product.image;
  img.alt = product.alt || product.name;

  document.getElementById("product-modal-badge").textContent = categoryLabel;
  document.getElementById("product-modal-title").textContent = product.name;
  document.getElementById("product-modal-price").textContent = formatPrice(product.price);
  document.getElementById("product-modal-description").textContent = product.description || product.alt || "";
  document.getElementById("product-modal-actions").innerHTML = `
    <a class="btn btn-whatsapp" href="${whatsappLink(product)}" target="_blank" rel="noopener">${d.whatsapp}</a>
    <a class="btn btn-telegram" href="${telegramLink()}" target="_blank" rel="noopener">${d.telegram}</a>
    <button type="button" class="btn btn-primary" data-add-to-cart="${product.id}">${d.add_to_cart}</button>
  `;

  document.getElementById("product-modal-overlay").classList.add("open");
  document.getElementById("product-modal").classList.add("open");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  const overlay = document.getElementById("product-modal-overlay");
  const modal = document.getElementById("product-modal");
  if (overlay) overlay.classList.remove("open");
  if (modal) modal.classList.remove("open");
  document.body.classList.remove("modal-open");
  _modalProductId = null;
}

function initProductModal() {
  if (document.getElementById("product-modal")) return;
  const d = dict();

  const overlay = document.createElement("div");
  overlay.id = "product-modal-overlay";
  overlay.className = "product-modal-overlay";
  document.body.appendChild(overlay);

  const modal = document.createElement("div");
  modal.id = "product-modal";
  modal.className = "product-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "product-modal-title");
  modal.innerHTML = `
    <button type="button" class="product-modal-close" id="product-modal-close" aria-label="${d.quick_view_close}">&times;</button>
    <div class="product-modal-media" id="product-modal-media">
      <img id="product-modal-img" src="" alt="">
    </div>
    <div class="product-modal-info">
      <span class="product-badge" id="product-modal-badge"></span>
      <h2 id="product-modal-title"></h2>
      <p class="product-modal-price" id="product-modal-price"></p>
      <p class="product-modal-description" id="product-modal-description"></p>
      <div class="product-modal-actions" id="product-modal-actions"></div>
    </div>
  `;
  document.body.appendChild(modal);

  overlay.addEventListener("click", closeProductModal);
  document.getElementById("product-modal-close").addEventListener("click", closeProductModal);
  document.getElementById("product-modal-media").addEventListener("click", (e) => {
    e.currentTarget.classList.toggle("zoomed");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProductModal();
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-quick-view]");
    if (trigger) {
      e.preventDefault();
      openProductModal(Number(trigger.getAttribute("data-quick-view")));
      return;
    }
    if (e.target.closest("#product-modal [data-add-to-cart]")) {
      closeProductModal();
    }
  });
}

/* ===== Cart (WhatsApp order basket, no payment) ===== */

const CART_KEY = "habesha-cart";

function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {}
  renderCart();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const entry = cart.find((c) => c.id === productId);
  if (entry) entry.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  openCart();
}

function removeFromCart(productId) {
  saveCart(getCart().filter((c) => c.id !== productId));
}

function setCartQty(productId, qty) {
  const cart = getCart();
  const entry = cart.find((c) => c.id === productId);
  if (!entry) return;
  entry.qty = Math.max(1, Math.min(20, qty));
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartLines() {
  return getCart()
    .map((c) => {
      const product = PRODUCTS.find((p) => p.id === c.id);
      return product ? { product, qty: c.qty } : null;
    })
    .filter(Boolean);
}

function cartCount() {
  return cartLines().reduce((sum, line) => sum + line.qty, 0);
}

function cartTotal() {
  return cartLines().reduce((sum, line) => sum + line.qty * line.product.price, 0);
}

function cartWhatsappLink() {
  const d = dict();
  const lines = cartLines();
  const itemLines = lines
    .map((l) => `- ${l.product.name} x${l.qty} (${formatPrice(l.product.price)} ${d.cart_each})`)
    .join("\n");
  const msg = `${d.cart_msg_intro}\n${itemLines}\n\n${d.cart_msg_total}: ${formatPrice(cartTotal())}`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function cartItemRowHTML(line) {
  const d = dict();
  return `
    <div class="cart-item" data-cart-row="${line.product.id}">
      <img src="${line.product.image}" alt="${line.product.alt || line.product.name}" loading="lazy">
      <div class="cart-item-info">
        <div class="cart-item-name">${line.product.name}</div>
        <div class="cart-item-price">${formatPrice(line.product.price)}</div>
        <div class="cart-item-qty">
          <button type="button" data-cart-dec="${line.product.id}" aria-label="-">&minus;</button>
          <span>${line.qty}</span>
          <button type="button" data-cart-inc="${line.product.id}" aria-label="+">&#43;</button>
          <button type="button" class="cart-item-remove" data-cart-remove="${line.product.id}">${d.cart_remove}</button>
        </div>
      </div>
    </div>
  `;
}

function renderCart() {
  const badge = document.getElementById("cart-badge");
  const count = cartCount();
  if (badge) {
    badge.textContent = count;
    badge.hidden = count === 0;
  }
  const itemsEl = document.getElementById("cart-items");
  const footEl = document.getElementById("cart-drawer-foot");
  if (!itemsEl || !footEl) return;
  const d = dict();
  const lines = cartLines();
  if (!lines.length) {
    itemsEl.innerHTML = `<p class="cart-empty-msg">${d.cart_empty}</p>`;
    footEl.innerHTML = "";
    return;
  }
  itemsEl.innerHTML = lines.map(cartItemRowHTML).join("");
  footEl.innerHTML = `
    <div class="cart-subtotal-row"><span>${d.cart_subtotal}</span><span>${formatPrice(cartTotal())}</span></div>
    <a class="btn btn-whatsapp" id="cart-order-whatsapp" href="${cartWhatsappLink()}" target="_blank" rel="noopener">${d.cart_order_whatsapp}</a>
    <button type="button" class="cart-clear-link" id="cart-clear-btn">${d.cart_clear}</button>
  `;
}

function openCart() {
  const overlay = document.getElementById("cart-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (overlay) overlay.classList.add("open");
  if (drawer) drawer.classList.add("open");
}

function closeCart() {
  const overlay = document.getElementById("cart-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (overlay) overlay.classList.remove("open");
  if (drawer) drawer.classList.remove("open");
}

function initCart() {
  const actions = document.querySelector(".header-actions");
  if (!actions || document.getElementById("cart-toggle")) return;
  const d = dict();

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.id = "cart-toggle";
  toggle.className = "cart-toggle";
  toggle.setAttribute("aria-label", d.cart_title);
  toggle.innerHTML = `&#128722;<span class="cart-badge" id="cart-badge" hidden>0</span>`;
  actions.insertBefore(toggle, actions.firstChild);

  const overlay = document.createElement("div");
  overlay.id = "cart-overlay";
  overlay.className = "cart-overlay";
  document.body.appendChild(overlay);

  const drawer = document.createElement("div");
  drawer.id = "cart-drawer";
  drawer.className = "cart-drawer";
  drawer.innerHTML = `
    <div class="cart-drawer-head">
      <h2 id="cart-title">${d.cart_title}</h2>
      <button type="button" class="cart-drawer-close" id="cart-close-btn" aria-label="${d.cart_close}">&times;</button>
    </div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-drawer-foot" id="cart-drawer-foot"></div>
  `;
  document.body.appendChild(drawer);

  toggle.addEventListener("click", openCart);
  overlay.addEventListener("click", closeCart);
  document.getElementById("cart-close-btn").addEventListener("click", closeCart);

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-to-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.getAttribute("data-add-to-cart")));
      return;
    }
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) {
      const id = Number(inc.getAttribute("data-cart-inc"));
      const entry = getCart().find((c) => c.id === id);
      setCartQty(id, (entry ? entry.qty : 0) + 1);
      return;
    }
    const dec = e.target.closest("[data-cart-dec]");
    if (dec) {
      const id = Number(dec.getAttribute("data-cart-dec"));
      const entry = getCart().find((c) => c.id === id);
      if (entry && entry.qty <= 1) removeFromCart(id);
      else setCartQty(id, (entry ? entry.qty : 1) - 1);
      return;
    }
    const remove = e.target.closest("[data-cart-remove]");
    if (remove) {
      removeFromCart(Number(remove.getAttribute("data-cart-remove")));
      return;
    }
    if (e.target.id === "cart-clear-btn") {
      clearCart();
    }
  });

  renderCart();
}

function categoryPageFor(category) {
  const map = {
    men: "men.html",
    women: "women.html",
    wedding: "wedding.html",
    cultural: "cultural.html",
    accessories: "accessories.html",
  };
  return map[category] || "shop.html";
}

function renderGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!products.length) {
    el.innerHTML = `<p class="empty-state">${dict().empty_state}</p>`;
    return;
  }
  el.innerHTML = products.map(productCardHTML).join("");
}

let _lastGridRender = null;

function initCategoryPage(categoryKey, containerId = "product-grid") {
  _lastGridRender = () => {
    const items = PRODUCTS.filter((p) => p.category === categoryKey);
    renderGrid(containerId, items);
  };
  _lastGridRender();
}

function initShopPage(containerId = "product-grid") {
  const buttons = document.querySelectorAll(".filter-btn");
  _lastGridRender = () => {
    const activeBtn = document.querySelector(".filter-btn.active") || buttons[0];
    const filter = activeBtn ? activeBtn.dataset.filter : "all";
    const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
    renderGrid(containerId, items);
  };
  _lastGridRender();
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      _lastGridRender();
    });
  });
}

function initFeatured(containerId = "featured-grid", perCategory = 2) {
  _lastGridRender = () => {
    const seen = {};
    const featured = [];
    for (const p of PRODUCTS) {
      seen[p.category] = (seen[p.category] || 0) + 1;
      if (seen[p.category] <= perCategory) featured.push(p);
    }
    renderGrid(containerId, featured);
  };
  _lastGridRender();
}

document.addEventListener("languagechange", () => {
  if (_lastGridRender) _lastGridRender();
  fillDynamicContent();
  renderCart();
  const closeBtn = document.getElementById("product-modal-close");
  if (closeBtn) closeBtn.setAttribute("aria-label", dict().quick_view_close);
  if (_modalProductId !== null) openProductModal(_modalProductId);
});

const PROMO_MESSAGES = [
  "Authentic Habesha Dresses, handmade in Ethiopia",
  "Visit us in Shiromeda, Addis Ababa",
  "Order directly on WhatsApp or Telegram",
];

function initPromoTicker() {
  const header = document.querySelector(".site-header");
  if (!header || document.querySelector(".promo-ticker")) return;
  const items = PROMO_MESSAGES.map((m) => `<span>${m}</span>`).join("");
  const ticker = document.createElement("div");
  ticker.className = "promo-ticker";
  ticker.innerHTML = `<div class="promo-ticker-track">${items}${items}</div>`;
  header.before(ticker);
}

function initFloatingWhatsapp() {
  if (document.querySelector(".float-whatsapp")) return;
  const btn = document.createElement("a");
  btn.className = "float-whatsapp";
  btn.href = whatsappLink(null);
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.setAttribute("aria-label", "Order on WhatsApp");
  btn.innerHTML = "&#128172;";
  document.body.appendChild(btn);
}

function fillDynamicContent() {
  const d = dict();
  const location = getLanguage() === "am" && SITE_CONFIG.locationAm ? SITE_CONFIG.locationAm : SITE_CONFIG.location;

  // Footer contact details
  const footerWa = document.getElementById("footer-whatsapp");
  if (footerWa) {
    footerWa.href = whatsappLink(null);
    footerWa.textContent = `${d.whatsapp}: +${SITE_CONFIG.whatsappNumber}`;
  }
  const footerTg = document.getElementById("footer-telegram");
  if (footerTg) {
    footerTg.href = telegramLink();
    footerTg.textContent = `${d.telegram}: @${SITE_CONFIG.telegramUsername}`;
  }
  const footerPhone = document.getElementById("footer-phone");
  if (footerPhone) {
    footerPhone.href = phoneLink();
    footerPhone.textContent = `${d.phone}: ${SITE_CONFIG.phoneNumber}`;
  }
  const footerLocation = document.getElementById("footer-location");
  if (footerLocation) footerLocation.textContent = location;

  const footerShopname = document.getElementById("footer-shopname");
  if (footerShopname) footerShopname.textContent = SITE_CONFIG.shopName;

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("[data-contact='whatsapp']").forEach((el) => {
    el.href = whatsappLink(null);
  });
  document.querySelectorAll("[data-contact='telegram']").forEach((el) => {
    el.href = telegramLink();
  });
  document.querySelectorAll("[data-contact='phone']").forEach((el) => {
    el.href = phoneLink();
  });
  document.querySelectorAll("[data-contact='email']").forEach((el) => {
    el.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll("[data-fill='shopname']").forEach((el) => {
    el.textContent = SITE_CONFIG.shopName;
  });
  document.querySelectorAll("[data-fill='location']").forEach((el) => {
    el.textContent = location;
  });
  const location2 = getLanguage() === "am" && SITE_CONFIG.location2Am ? SITE_CONFIG.location2Am : SITE_CONFIG.location2;
  document.querySelectorAll("[data-fill='location2']").forEach((el) => {
    el.textContent = location2 || "";
  });
  document.querySelectorAll("[data-fill='phone']").forEach((el) => {
    el.textContent = SITE_CONFIG.phoneNumber;
  });
  document.querySelectorAll("[data-fill='email']").forEach((el) => {
    el.textContent = SITE_CONFIG.email;
  });
}

function initHeaderFooter() {
  initPromoTicker();
  initFloatingWhatsapp();
  initCart();
  initProductModal();
  fillDynamicContent();

  // Left sidebar nav: off-canvas on small screens, toggled by hamburger
  const toggle = document.getElementById("nav-toggle");
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("main-nav");
  let navOverlay = document.getElementById("nav-overlay");
  if (!navOverlay) {
    navOverlay = document.createElement("div");
    navOverlay.id = "nav-overlay";
    navOverlay.className = "nav-overlay";
    document.body.appendChild(navOverlay);
  }
  const closeNav = () => {
    if (header) header.classList.remove("open");
    navOverlay.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  };
  if (toggle && header) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("open");
      navOverlay.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    navOverlay.addEventListener("click", closeNav);
    if (nav) {
      nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
    }
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  // Highlight active nav link
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#main-nav a").forEach((a) => {
    if (a.getAttribute("href") === path) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });
}

document.addEventListener("DOMContentLoaded", initHeaderFooter);
