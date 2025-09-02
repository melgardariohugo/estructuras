/* =========================
   Traducciones / Textos
========================= */
const translations = {
  es: {
    title: "Industria Perfil C",
    description: `Fabricamos y distribuimos perfiles estructurales de acero tipo C para construcciones industriales, galpones, estructuras metálicas, techos y cerramientos.
    
PERFILES C: Estos productos se utilizan en la construcción metálica liviana, especialmente en estructuras de naves industriales y para usos agropecuarios. Constituyen una solución novedosa en estructuras para viviendas y locales comerciales, reduciendo costos tanto en materiales como en mano de obra.`,
    videoTitle: "Presentación de la Empresa",
    productsTitle: "Listado de Productos",
    cartTitle: "Carrito de Compras",
    total: "Total: ",
    locationTitle: "Ubicación de la Fábrica",
    contactTitle: "Redes Sociales y Atención al Cliente",
    deliveryTitle: "Entregas en Obra",
    deliveryInfo: "Realizamos entregas en obra en todo el país con unidades equipadas para descarga directa. Servicio rápido y seguro."
  },
  en: {
    title: "C Profile Industry",
    description: `We manufacture and distribute C‑shaped steel profiles for industrial constructions, sheds, metal structures, roofs, and enclosures.
    
C PROFILES: These products are used in lightweight steel construction, especially in industrial warehouses and agricultural uses. They are an innovative solution for housing and commercial premises, reducing costs in both materials and labor.`,
    videoTitle: "Company Presentation",
    productsTitle: "Product List",
    cartTitle: "Shopping Cart",
    total: "Total: ",
    locationTitle: "Factory Location",
    contactTitle: "Social Media & Customer Support",
    deliveryTitle: "Construction Site Delivery",
    deliveryInfo: "We deliver nationwide directly to sites with units equipped for direct unloading. Fast and secure."
  }
};

/* =========================
   Catálogo (ejemplo)
========================= */
const products = [
  { id: 1, code: "PC-100", name: "Perfil C 100", size: "100x50x20", price: 150.00, image: "assets/images/Perfil-C.png"  },
  { id: 2, code: "PC-150", name: "Perfil C 150", size: "150x60x20", price: 180.00, image: "assets/images/Perfil-C1.png" },
  { id: 3, code: "PC-200", name: "Perfil C 200", size: "200x60x25", price: 210.00, image: "assets/images/Perfil-C.png"  },
  { id: 4, code: "PC-250", name: "Perfil C 250", size: "250x70x25", price: 250.00, image: "assets/images/Perfil-C1.png" },
  { id: 5, code: "PC-300", name: "Perfil C 300", size: "300x75x30", price: 300.00, image: "assets/images/Perfil-C.png"  },
  { id: 6, code: "PC-350", name: "Perfil C 350", size: "350x80x30", price: 350.00, image: "assets/images/Perfil-C1.png" }
];

/* =========================
   Estado de Carrito
========================= */
let total = 0;
const cart = [];

/* =========================
   Render de Productos
========================= */
function renderProducts() {
  const tbody = document.getElementById('product-list');
  tbody.innerHTML = '';
  products.forEach(prod => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${prod.image}" alt="${prod.name}" width="60" height="60" /></td>
      <td>${prod.code}</td>
      <td>${prod.name}</td>
      <td>${prod.size}</td>
      <td>$${prod.price.toFixed(2)}</td>
      <td><button type="button" onclick="addToCart(${prod.id})">Agregar</button></td>
    `;
    tbody.appendChild(tr);
  });
}

/* =========================
   Carrito: acciones
========================= */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  const index = cart.findIndex(i => i.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
    renderCart();
  }
}

function updateQty(id, qty) {
  const item = cart.find(i => i.id === id);
  const n = parseInt(qty, 10);
  if (item && n > 0) {
    item.qty = n;
    renderCart();
  }
}

function clearCart() {
  cart.length = 0;
  renderCart();
}

/* =========================
   Render del Carrito
========================= */
function renderCart() {
  const tbody = document.getElementById('cart-items');
  tbody.innerHTML = '';
  total = 0;

  cart.forEach(item => {
    const subtotal = item.qty * item.price;
    total += subtotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td><input aria-label="Cantidad ${item.name}" type="number" min="1" value="${item.qty}" onchange="updateQty(${item.id}, this.value)" /></td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${subtotal.toFixed(2)}</td>
      <td><button type="button" onclick="removeFromCart(${item.id})">Eliminar</button></td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('cart-total').textContent = total.toFixed(2);
}

/* =========================
   Idiomas
========================= */
function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const dict = translations[lang];
    if (!dict) return;

    // Permite saltos de línea en descripción
    if (key === 'description') {
      el.innerHTML = (dict[key] || '').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, ' ');
    } else {
      if (dict[key]) el.textContent = dict[key];
    }
  });
}

/* =========================
   Modal de Factura
========================= */
function showInvoiceModal() {
  const modal = document.getElementById('invoice-modal');
  const dateP = document.getElementById('invoice-date');
  const tbody = document.getElementById('invoice-items');
  const totalSpan = document.getElementById('invoice-total');
  const deliveryDateSpan = document.getElementById('delivery-date');

  // Fecha actual del sistema
  const now = new Date();
  dateP.textContent = `Fecha: ${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;

  // Render ítems
  tbody.innerHTML = '';
  let totalFac = 0;
  cart.forEach(item => {
    const parcial = item.qty * item.price;
    totalFac += parcial;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${item.image}" alt="${item.name}" width="40" height="40" style="border-radius:6px" /></td>
      <td>${item.code}</td>
      <td>${item.name} × ${item.qty}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${parcial.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });
  totalSpan.textContent = totalFac.toFixed(2);

  // Fecha estimada de entrega (+5 días)
  const entrega = new Date(now);
  entrega.setDate(now.getDate() + 5);
  deliveryDateSpan.textContent = entrega.toLocaleDateString();

  // Mostrar modal
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
}

function closeInvoiceModal() {
  const modal = document.getElementById('invoice-modal');
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
}

/* =========================
   Init
========================= */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  setLanguage('es');

  // Eventos modal
  const openBtn = document.getElementById('open-invoice');
  const closeBtn = document.getElementById('close-invoice');
  if (openBtn) openBtn.addEventListener('click', showInvoiceModal);
  if (closeBtn) closeBtn.addEventListener('click', closeInvoiceModal);

  // Cerrar modal clic fuera
  document.getElementById('invoice-modal').addEventListener('click', (e) => {
    if (e.target.id === 'invoice-modal') closeInvoiceModal();
  });

  // Esc tecla ESC
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape') closeInvoiceModal();
  });
});

/* Exponer funciones requeridas por onclick inline */
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.clearCart = clearCart;
window.setLanguage = setLanguage;
