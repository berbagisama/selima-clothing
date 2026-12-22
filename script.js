let products = window.selimaProducts;
const baseCategoryNames = { all: 'Semua produk', women: 'Koleksi wanita', men: 'Koleksi pria', accessories: 'Aksesori' };
const baseCategoryLabels = { women: 'Wanita', men: 'Pria', accessories: 'Aksesori' };
let categoryNames = { ...baseCategoryNames };
let categoryLabels = { ...baseCategoryLabels };
let customCategories = [];
const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const cart = new Map();
const productGrid = document.querySelector('#product-grid');
const bagDialog = document.querySelector('#bag-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const sizeDialog = document.querySelector('#size-dialog');
const toast = document.querySelector('#toast');
let activeCategory = 'all';
let activeSubcategory = 'all';
let canPurchase = !window.SelimaBackend?.isConfigured();
let paymentSettings = null;
let paymentSettingsLoaded = false;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function productIllustration(product) {
  const seed = Number(product.imageSeed) || 1;
  const colors = ['#d4a08b', '#788a78', '#b48f63', '#8196b1', '#a8859b', '#c18e75', '#728d91', '#9d9b6f', '#8d7f9e', '#b78375'];
  const cloth = colors[seed % colors.length];
  const accent = colors[(seed + 3) % colors.length];
  const stroke = '#292a2b';
  const itemName = escapeHtml(product.name);
  let shape = '';

  if (product.subcategory === 'tops') {
    const name = product.name.toLowerCase();
    const isHoodie = name.includes('hoodie');
    const isSweater = name.includes('sweater') || name.includes('cardigan');
    const isJacket = name.includes('jaket') || name.includes('bomber');
    shape = `<path d="M225 175 165 205 105 370l83 34 31-63-8 197h178l-8-197 31 63 83-34-60-165-60-30-45 44h-60z"/>`;
    if (isHoodie) shape += `<path d="M250 180q50-65 100 0l-18 83h-64z" fill="${accent}"/><path d="M260 425v60m80-60v60" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>`;
    if (isSweater) shape += `<path d="M215 365h170M215 390h170M215 510h170" fill="none" stroke="${accent}" stroke-width="7" opacity=".8"/>`;
    if (isJacket) shape += `<path d="M300 225v300m-40-225h-20m100 0h-20" fill="none" stroke="${accent}" stroke-width="8"/><circle cx="300" cy="285" r="5" fill="${accent}"/><circle cx="300" cy="330" r="5" fill="${accent}"/>`;
    if (!isHoodie && !isSweater && !isJacket) shape += `<path d="m270 177 30 55 30-55" fill="none" stroke="${accent}" stroke-width="10" stroke-linejoin="round"/><path d="M300 235v287" stroke="${accent}" stroke-width="5" opacity=".7"/>`;
  } else if (product.subcategory === 'bottoms') {
    if (product.name.toLowerCase().includes('rok')) {
      shape = `<path d="M225 190h150l95 350H130z"/><path d="M220 250 190 535m80-285-15 285m70-285 15 285m55-285 30 285" fill="none" stroke="${accent}" stroke-width="8" opacity=".8"/>`;
    } else {
      const shorts = product.name.toLowerCase().includes('shorts') || product.name.toLowerCase().includes('pendek');
      shape = shorts
        ? `<path d="M185 190h230l-20 180h-95l-20-85-20 85h-95z"/>`
        : `<path d="M190 185h220l-18 155 43 210H320l-20-205-20 205H165l43-210z"/>`;
      shape += `<path d="M300 195v145m-98-115h196" fill="none" stroke="${accent}" stroke-width="8"/><path d="M245 215h110" stroke="${accent}" stroke-width="5"/>`;
    }
  } else if (product.subcategory === 'underwear') {
    if (product.category === 'men') {
      const briefs = product.name.toLowerCase().includes('brief') || product.name.toLowerCase().includes('trunk');
      shape = briefs
        ? `<path d="M190 235h220l-18 230h-72l-20-90-20 90h-72z"/>`
        : `<path d="M185 230h230l-18 300h-83l-14-170-14 170h-83z"/>`;
      shape += `<path d="M185 275h230" stroke="${accent}" stroke-width="18"/><path d="M300 295v140" stroke="${accent}" stroke-width="5" opacity=".8"/>`;
    } else if (product.name.toLowerCase().includes('bra') || product.name.toLowerCase().includes('bralette')) {
      shape = `<path d="M150 300q10-105 95-95 45 12 55 70 10-58 55-70 85-10 95 95l-55 110h-75l-20-73-20 73h-75z"/><path d="M170 300q65 45 130 0 65 45 130 0M245 205l-35-70m145 70 35-70" fill="none" stroke="${accent}" stroke-width="10"/>`;
    } else if (product.name.toLowerCase().includes('tanktop') || product.name.toLowerCase().includes('kamisol')) {
      shape = `<path d="M220 185h35l45 60 45-60h35l65 340H155z"/><path d="M225 185v70m150-70v70" fill="none" stroke="${accent}" stroke-width="10"/>`;
    } else {
      shape = `<path d="M185 230h230l-18 275H185z"/><path d="M185 275h230M205 315h190" fill="none" stroke="${accent}" stroke-width="16"/>`;
    }
  } else if (product.subcategory === 'socks') {
    shape = `<path d="M205 170h90v220q0 38 55 45l75 12q45 8 35 55-8 35-50 35H200q-42 0-42-40V390z"/><path d="M355 170h90v220q0 38 55 45l18 3q42 8 32 52-8 35-50 35H350q-42 0-42-40V390z" fill="${accent}" opacity=".94"/><path d="M205 220h90m60 0h90M205 250h90m60 0h90" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/>`;
  } else if (product.subcategory === 'bags') {
    const name = product.name.toLowerCase();
    if (name.includes('ransel') || name.includes('laptop')) {
      shape = `<path d="M210 265q0-80 90-80t90 80v265H210z"/><path d="M250 265v-45q50-55 100 0v45M210 360h180v115H210z" fill="${accent}"/><path d="M250 265v265m100-265v265" fill="none" stroke="${stroke}" stroke-width="8"/>`;
    } else if (name.includes('dompet') || name.includes('pouch') || name.includes('clutch')) {
      shape = `<rect x="155" y="265" width="290" height="210" rx="25"/><path d="M155 325h290" stroke="${accent}" stroke-width="24"/><circle cx="300" cy="325" r="10" fill="${stroke}"/>`;
    } else if (name.includes('selempang') || name.includes('pinggang')) {
      shape = `<path d="M205 300h190l35 205H170z"/><path d="M220 300q5-155 80-155t80 155" fill="none" stroke="${accent}" stroke-width="20"/><path d="M205 355h190" stroke="${accent}" stroke-width="12"/>`;
    } else {
      shape = `<path d="M175 275h250l-18 260H193z"/><path d="M230 275v-55q0-90 70-90t70 90v55" fill="none" stroke="${accent}" stroke-width="20"/><path d="M175 340h250" stroke="${accent}" stroke-width="12"/>`;
    }
  } else if (product.subcategory === 'jewelry') {
    const name = product.name.toLowerCase();
    if (name.includes('cincin')) {
      shape = `<ellipse cx="300" cy="360" rx="105" ry="125" fill="none" stroke="${accent}" stroke-width="28"/><path d="m300 195 37 37-37 37-37-37z"/>`;
    } else if (name.includes('kalung')) {
      shape = `<path d="M165 210q135 275 270 0" fill="none" stroke="${accent}" stroke-width="17"/><path d="m300 385 42 45-42 55-42-55z"/>`;
    } else if (name.includes('gelang')) {
      shape = `<ellipse cx="300" cy="360" rx="145" ry="95" fill="none" stroke="${accent}" stroke-width="28"/><circle cx="300" cy="255" r="20"/><circle cx="410" cy="305" r="18"/><circle cx="190" cy="305" r="18"/>`;
    } else if (name.includes('bros')) {
      shape = `<circle cx="300" cy="350" r="38"/>${[0,60,120,180,240,300].map((angle)=>`<ellipse cx="300" cy="270" rx="38" ry="66" transform="rotate(${angle} 300 350)" fill="${accent}"/>`).join('')}`;
    } else {
      shape = `<path d="M225 260a75 75 0 1 1 150 0v180a75 75 0 1 1-150 0zM325 260a75 75 0 1 1 150 0v180a75 75 0 1 1-150 0z" fill="none" stroke="${accent}" stroke-width="20"/><circle cx="300" cy="220" r="18"/><circle cx="400" cy="220" r="18"/>`;
    }
  } else if (product.subcategory === 'hats') {
    const name = product.name.toLowerCase();
    if (name.includes('beanie')) shape = `<path d="M190 440q0-225 110-245 110 20 110 245z"/><path d="M175 420h250v70H175z" fill="${accent}"/>`;
    else if (name.includes('fedora') || name.includes('pantai')) shape = `<path d="M185 385q25-180 115-180t115 180z"/><ellipse cx="300" cy="390" rx="215" ry="45" fill="${accent}"/><path d="M205 345h190" stroke="${stroke}" stroke-width="15"/>`;
    else if (name.includes('bucket')) shape = `<path d="M220 230h160l35 200H185z"/><path d="M175 410h250q-15 95-125 95t-125-95z" fill="${accent}"/>`;
    else if (name.includes('visor')) shape = `<path d="M205 360q15-160 145-160 105 0 120 135H320q-20 110-115 25z"/><path d="M315 330q150-15 215 40-100 55-225 15z" fill="${accent}"/>`;
    else shape = `<path d="M190 365q15-175 140-175 110 0 130 150l-100 45H190z"/><path d="M205 355q-45-10-60 45 120 35 220-5l-20-40" fill="${accent}"/><path d="M250 215q80-45 145 10" fill="none" stroke="${stroke}" stroke-width="12"/>`;
  } else if (product.subcategory === 'eyewear') {
    const lens = product.name.toLowerCase().includes('aviator')
      ? '<path d="M145 260q75-80 150 0v110q-75 100-150 0zm160 0q75-80 150 0v110q-75 100-150 0z"/>'
      : '<rect x="125" y="245" width="150" height="135" rx="45"/><rect x="325" y="245" width="150" height="135" rx="45"/>';
    shape = `${lens}<path d="M275 280q25-25 50 0M125 275 75 250m400 25 50-25" fill="none" stroke="${accent}" stroke-width="18"/>`;
  } else if (product.subcategory === 'belts-scarves') {
    if (product.name.toLowerCase().includes('ikat pinggang')) {
      shape = `<path d="M95 300h410v120H95z"/><rect x="260" y="280" width="90" height="160" rx="10" fill="none" stroke="${accent}" stroke-width="20"/><path d="M305 300v120" stroke="${accent}" stroke-width="12"/>`;
    } else {
      shape = `<path d="m190 190 210 35-70 100 75 210-210-40 70-110z"/><path d="m190 190 145 205m65-170-135 170" fill="none" stroke="${accent}" stroke-width="13"/>`;
    }
  }

  const backgrounds = ['#f1e7dd', '#e4e9df', '#e8e4ef', '#e7edf1', '#f0e5e3'];
  const background = backgrounds[seed % backgrounds.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img"><rect width="600" height="750" fill="${background}"/><circle cx="300" cy="345" r="225" fill="#ffffff" opacity=".46"/><g fill="${cloth}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${shape}</g><text x="300" y="625" text-anchor="middle" fill="#242424" font-family="Arial,sans-serif" font-size="20">${itemName}</text><text x="300" y="667" text-anchor="middle" fill="#66655f" font-family="Arial,sans-serif" font-size="14" letter-spacing="7">SELIMA · ILUSTRASI</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function productImage(product) {
  return product.imageUrl || productIllustration(product);
}

function isOutOfStock(product) {
  return product.stockQuantity !== undefined && Number(product.stockQuantity) <= 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function updateCustomCategories(value) {
  customCategories = Array.isArray(value)
    ? value.filter((category) => category && typeof category.id === 'string' && typeof category.label === 'string')
      .map(({ id, label }) => ({ id, label }))
    : [];
  categoryNames = { ...baseCategoryNames };
  categoryLabels = { ...baseCategoryLabels };
  for (const category of customCategories) {
    categoryNames[category.id] = category.label;
    categoryLabels[category.id] = category.label;
  }
  renderCategoryStrip();
}

function renderCategoryStrip() {
  const strip = document.querySelector('.category-strip');
  strip.querySelectorAll('[data-custom-category]').forEach((button) => button.remove());
  for (const category of customCategories) {
    const button = document.createElement('button');
    button.className = 'category-filter';
    button.type = 'button';
    button.dataset.category = category.id;
    button.dataset.customCategory = '';
    button.setAttribute('aria-pressed', 'false');
    const label = document.createElement('span');
    label.textContent = '→';
    button.append(document.createTextNode(category.label), label);
    strip.append(button);
  }
}

function renderStoreContacts(settings) {
  if (!settings) return;
  const setContact = (rowName, linkId, label, href) => {
    const row = document.querySelector(`[data-store-contact="${rowName}"]`);
    const link = document.querySelector(`#${linkId}`);
    link.textContent = label;
    if (href) link.href = href;
    else link.removeAttribute('href');
    row.hidden = !label;
  };
  const whatsapp = String(settings.whatsapp_number || '').trim();
  const whatsappDigits = whatsapp.replace(/\D/g, '');
  const phone = String(settings.phone_number || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  const instagram = String(settings.instagram_handle || '').trim().replace(/^@/, '');
  const tiktok = String(settings.tiktok_handle || '').trim().replace(/^@/, '');
  const email = String(settings.contact_email || '').trim();
  setContact('whatsapp', 'contact-whatsapp', whatsapp,
    /^\d{8,15}$/.test(whatsappDigits) ? `https://wa.me/${whatsappDigits}` : '');
  setContact('phone', 'contact-phone', phone,
    /^\d{6,15}$/.test(phoneDigits) ? `tel:${phoneDigits}` : '');
  setContact('instagram', 'contact-instagram', instagram ? `@${instagram}` : '',
    instagram ? `https://instagram.com/${encodeURIComponent(instagram)}` : '');
  setContact('tiktok', 'contact-tiktok', tiktok ? `@${tiktok}` : '',
    tiktok ? `https://tiktok.com/@${encodeURIComponent(tiktok)}` : '');
  setContact('email', 'contact-email', email,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : '');
}

function getVisibleProducts() {
  return products.filter((product) => (activeCategory === 'all' || product.category === activeCategory)
    && (activeSubcategory === 'all' || product.subcategory === activeSubcategory));
}

function renderSubcategories() {
  const strip = document.querySelector('#subcategory-strip');
  if (activeCategory === 'all') {
    strip.hidden = true;
    strip.replaceChildren();
    return;
  }
  const groups = [...new Map(products.filter((product) => product.category === activeCategory)
    .map((product) => [product.subcategory, product.subcategoryLabel])).entries()];
  const options = [['all', 'Semua subkategori'], ...groups];
  strip.hidden = false;
  strip.innerHTML = options.map(([value, label]) => `
    <button class="subcategory-filter${activeSubcategory === value ? ' active' : ''}" type="button"
      data-subcategory="${escapeHtml(value)}" aria-pressed="${activeSubcategory === value}">${escapeHtml(label)}</button>
  `).join('');
}

function renderProducts() {
  const visible = getVisibleProducts();
  document.querySelector('#shop-title').textContent = activeSubcategory === 'all'
    ? categoryNames[activeCategory] || activeCategory
    : products.find((product) => product.subcategory === activeSubcategory)?.subcategoryLabel || categoryNames[activeCategory] || activeCategory;
  document.querySelector('#product-count').textContent = `${visible.length} produk`;
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card${isOutOfStock(product) ? ' product-out-of-stock' : ''}">
      <div class="product-image">
        ${product.badge ? `<span class="badge">${escapeHtml(product.badge)}</span>` : ''}
        ${isOutOfStock(product) ? '<span class="stock-badge">Stok habis</span>' : ''}
        <img src="${escapeHtml(productImage(product))}" alt="${escapeHtml(product.alt || product.name)}" loading="lazy">
        <button class="quick-add" type="button" data-add="${escapeHtml(product.id)}"
          ${isOutOfStock(product) || !canPurchase ? 'disabled' : ''}>${isOutOfStock(product) ? 'Stok habis' : 'Tambah ke tas'}</button>
      </div>
      <div class="product-info"><h3>${escapeHtml(product.name)}</h3><p>${money.format(product.price)}</p></div>
      <div class="product-size-row">
        ${product.category === 'accessories'
          ? '<span class="one-size">One Size</span>'
          : `<label class="sr-only" for="size-${escapeHtml(product.id)}">Pilih ukuran ${escapeHtml(product.name)}</label>
             <select class="product-size" id="size-${escapeHtml(product.id)}" data-size-for="${escapeHtml(product.id)}" aria-label="Pilih ukuran ${escapeHtml(product.name)}">
               <option value="S">S</option><option value="M" selected>M</option><option value="L">L</option><option value="XL">XL</option>
             </select><button class="inline-size-guide" type="button" data-open-size-guide>Bantuan ukuran</button>`}
      </div>
      ${product.description ? `<p class="product-subcategory">${escapeHtml(product.description)}</p>` : ''}
      <p class="product-subcategory">${escapeHtml(categoryLabels[product.category] || product.category)} · ${escapeHtml(product.subcategoryLabel)}
        ${product.stockQuantity !== undefined ? ` · Sisa ${product.stockQuantity}` : ''}</p>
    </article>
  `).join('');
}

function cartQuantity() { return [...cart.values()].reduce((sum, item) => sum + item.quantity, 0); }
function cartTotal() { return [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0); }

function renderCart() {
  const items = [...cart.values()];
  document.querySelector('#bag-count').textContent = String(cartQuantity());
  document.querySelector('#bag-subtotal').textContent = money.format(cartTotal());
  document.querySelector('#bag-empty').hidden = items.length > 0;
  document.querySelector('#bag-footer').hidden = items.length === 0;
  document.querySelector('#bag-items').innerHTML = items.map(({ product, quantity, size, key }) => `
    <article class="bag-item">
      <img src="${escapeHtml(productImage(product))}" alt="" loading="lazy">
      <div class="bag-item-info"><h3>${escapeHtml(product.name)}</h3><p>${money.format(product.price)}</p>
        <p class="bag-size">Ukuran: <strong>${size === 'OS' ? 'One Size' : size}</strong></p>
        <div class="quantity-controls" aria-label="Jumlah ${escapeHtml(product.name)}, ukuran ${escapeHtml(size)}">
          <button type="button" data-quantity="${escapeHtml(key)}" data-change="-1" aria-label="Kurangi ${escapeHtml(product.name)}, ukuran ${escapeHtml(size)}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${escapeHtml(key)}" data-change="1" aria-label="Tambah ${escapeHtml(product.name)}, ukuran ${escapeHtml(size)}">+</button>
          <button class="remove-item" type="button" data-remove="${escapeHtml(key)}">Hapus</button>
        </div>
      </div><strong>${money.format(product.price * quantity)}</strong>
    </article>
  `).join('');
}

function openSizeGuide() { sizeDialog.showModal(); }

document.querySelector('.category-strip').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  activeSubcategory = 'all';
  document.querySelectorAll('.category-filter').forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  renderSubcategories();
  renderProducts();
});

document.querySelector('#subcategory-strip').addEventListener('click', (event) => {
  const button = event.target.closest('[data-subcategory]');
  if (!button) return;
  activeSubcategory = button.dataset.subcategory;
  renderSubcategories();
  renderProducts();
});

productGrid.addEventListener('click', (event) => {
  if (event.target.closest('[data-open-size-guide]')) { openSizeGuide(); return; }
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  if (!product) return;
  const sizeSelect = productGrid.querySelector(`[data-size-for="${product.id}"]`);
  const size = sizeSelect ? sizeSelect.value : 'OS';
  const key = `${product.id}:${size}`;
  const item = cart.get(key) || { product, size, key, quantity: 0 };
  if (!canPurchase) {
    showToast('Katalog belum tersambung. Coba lagi setelah toko memuat stok terbaru.');
    return;
  }
  if (product.stockQuantity !== undefined && item.quantity >= Number(product.stockQuantity)) {
    showToast('Jumlah yang dipilih sudah mencapai stok tersedia.');
    return;
  }
  item.quantity += 1;
  cart.set(key, item);
  renderCart();
  showToast(`${product.name} (${size === 'OS' ? 'One Size' : size}) ditambahkan ke tas`);
});

document.querySelector('#open-size-guide').addEventListener('click', openSizeGuide);
document.querySelectorAll('[data-open-size-guide]').forEach((button) => button.addEventListener('click', openSizeGuide));
document.querySelector('#open-bag').addEventListener('click', () => { renderCart(); bagDialog.showModal(); });

document.querySelector('#bag-items').addEventListener('click', (event) => {
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) { cart.delete(removeButton.dataset.remove); renderCart(); return; }
  const quantityButton = event.target.closest('[data-quantity]');
  if (!quantityButton) return;
  const item = cart.get(quantityButton.dataset.quantity);
  if (!item) return;
  if (Number(quantityButton.dataset.change) > 0
      && item.product.stockQuantity !== undefined
      && item.quantity >= Number(item.product.stockQuantity)) {
    showToast('Jumlah yang dipilih sudah mencapai stok tersedia.');
    return;
  }
  item.quantity += Number(quantityButton.dataset.change);
  if (item.quantity <= 0) cart.delete(quantityButton.dataset.quantity);
  renderCart();
});

document.querySelectorAll('[data-footer-category]').forEach((link) => link.addEventListener('click', () => {
  const filter = document.querySelector(`.category-filter[data-category="${link.dataset.footerCategory}"]`);
  if (filter) filter.click();
}));
document.querySelector('#footer-orders').addEventListener('click', (event) => {
  event.preventDefault(); renderCart(); bagDialog.showModal();
});

document.querySelector('#start-checkout').addEventListener('click', () => {
  if (!paymentSettingsLoaded) {
    showToast('Metode pembayaran masih dimuat. Coba lagi sebentar.');
    return;
  }
  document.querySelector('#checkout-total').textContent = money.format(cartTotal());
  bagDialog.close();
  updatePaymentInstructions();
  checkoutDialog.showModal();
});
const paymentMethod = document.querySelector('#payment-method');
paymentMethod.addEventListener('change', updatePaymentInstructions);

function availablePaymentMethods(settings) {
  const methods = {
    ovo: Boolean(settings?.ovo_number),
    dana: Boolean(settings?.dana_number),
    bank: Boolean(settings?.bank_name && settings?.bank_account_number),
    qris: Boolean(settings?.qris_image_url && /^https:\/\//i.test(settings.qris_image_url)),
  };
  for (const method of normalizeCustomPaymentMethods(settings?.custom_payment_methods)) {
    methods[method.id] = Boolean(method.name && method.destination);
  }
  return methods;
}

function normalizeCustomPaymentMethods(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((method) => method
    && typeof method.id === 'string'
    && /^custom-[a-zA-Z0-9-]+$/.test(method.id)
    && typeof method.name === 'string'
    && typeof method.destination === 'string'
    && method.name.trim()
    && method.destination.trim())
    .map((method) => ({
      id: method.id,
      name: method.name,
      destination: method.destination,
      account_name: typeof method.account_name === 'string' ? method.account_name : '',
      instructions: typeof method.instructions === 'string' ? method.instructions : '',
    }));
}

function renderPaymentDetails(method) {
  if (!paymentSettings) return '';
  const amount = `<p>Jumlah transfer: <strong>${money.format(cartTotal())}</strong></p>`;
  const note = paymentSettings.payment_note
    ? `<p>${escapeHtml(paymentSettings.payment_note)}</p>`
    : '';
  if (method === 'ovo') {
    return `<strong>Transfer melalui OVO</strong><p>Nomor tujuan: <strong>${escapeHtml(paymentSettings.ovo_number)}</strong></p>${paymentSettings.ovo_account_name ? `<p>Nama pemilik: ${escapeHtml(paymentSettings.ovo_account_name)}</p>` : ''}${amount}${note}`;
  }
  if (method === 'dana') {
    return `<strong>Transfer melalui DANA</strong><p>Nomor tujuan: <strong>${escapeHtml(paymentSettings.dana_number)}</strong></p>${paymentSettings.dana_account_name ? `<p>Nama pemilik: ${escapeHtml(paymentSettings.dana_account_name)}</p>` : ''}${amount}${note}`;
  }
  if (method === 'bank') {
    return `<strong>Transfer mobile banking</strong><p>Bank: <strong>${escapeHtml(paymentSettings.bank_name)}</strong></p><p>Nomor rekening: <strong>${escapeHtml(paymentSettings.bank_account_number)}</strong></p>${paymentSettings.bank_account_name ? `<p>Nama pemilik: ${escapeHtml(paymentSettings.bank_account_name)}</p>` : ''}${amount}${note}`;
  }
  if (method === 'qris' && availablePaymentMethods(paymentSettings).qris) {
    return `<strong>Scan QRIS${paymentSettings.qris_merchant_name ? ` · ${escapeHtml(paymentSettings.qris_merchant_name)}` : ''}</strong><img class="payment-qr-image" src="${escapeHtml(paymentSettings.qris_image_url)}" alt="QRIS pembayaran Selima">${amount}${note}`;
  }
  const customMethod = normalizeCustomPaymentMethods(paymentSettings.custom_payment_methods)
    .find((item) => item.id === method);
  if (customMethod && availablePaymentMethods(paymentSettings)[method]) {
    let destination = `<strong>${escapeHtml(customMethod.destination)}</strong>`;
    try {
      const url = new URL(customMethod.destination);
      if (url.protocol === 'https:') {
        destination = `<a href="${escapeHtml(url.toString())}" target="_blank" rel="noreferrer">${escapeHtml(customMethod.destination)}</a>`;
      }
    } catch {
      // Non-URL account identifiers remain plain text.
    }
    return `<strong>${escapeHtml(customMethod.name)}</strong><p>Tujuan pembayaran: ${destination}</p>${customMethod.account_name ? `<p>Nama pemilik: <strong>${escapeHtml(customMethod.account_name)}</strong></p>` : ''}${customMethod.instructions ? `<p class="custom-payment-note">${escapeHtml(customMethod.instructions)}</p>` : ''}${amount}${note}`;
  }
  return '';
}

function updatePaymentInstructions() {
  const selectedMethod = paymentMethod.value;
  const details = renderPaymentDetails(selectedMethod);
  const instructions = document.querySelector('#payment-instructions');
  instructions.innerHTML = details;
  instructions.hidden = !details;
  const confirmationDetails = document.querySelector('#confirmation-payment-details');
  if (!document.querySelector('#order-confirmation').hidden) confirmationDetails.innerHTML = details;
}

function updatePaymentOptions() {
  const available = availablePaymentMethods(paymentSettings);
  const labels = {
    ovo: 'OVO',
    dana: 'DANA',
    bank: 'Mobile banking / transfer bank',
    qris: 'QRIS',
  };
  for (const option of paymentMethod.querySelectorAll('[data-custom-payment-option]')) option.remove();
  for (const method of normalizeCustomPaymentMethods(paymentSettings?.custom_payment_methods)) {
    const option = document.createElement('option');
    option.value = method.id;
    option.dataset.customPaymentOption = '';
    option.textContent = method.name;
    option.disabled = !available[method.id];
    paymentMethod.append(option);
  }
  for (const [method, enabled] of Object.entries(available).filter(([name]) => Object.prototype.hasOwnProperty.call(labels, name))) {
    const option = paymentMethod.querySelector(`[data-payment-option="${method}"]`);
    option.disabled = !enabled;
    option.textContent = enabled ? labels[method] : `${labels[method]} — belum diatur penjual`;
  }
  const hasMethods = Object.values(available).some(Boolean);
  paymentMethod.disabled = !hasMethods;
  document.querySelector('#show-payment-instructions').disabled = !hasMethods;
  document.querySelector('#payment-methods-empty').hidden = hasMethods;
  if (hasMethods && !available[paymentMethod.value]) {
    paymentMethod.value = Object.keys(available).find((method) => available[method]);
  }
  updatePaymentInstructions();
}

document.querySelector('#checkout-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (cart.size === 0) return;
  if (!renderPaymentDetails(paymentMethod.value)) {
    showToast('Metode pembayaran ini belum disiapkan penjual.');
    return;
  }
  document.querySelector('#confirmation-copy').textContent = `Transfer manual sebesar ${money.format(cartTotal())} menggunakan detail di bawah. Informasi ini bukan bukti pesanan atau konfirmasi pembayaran.`;
  document.querySelector('#confirmation-payment-details').innerHTML = renderPaymentDetails(paymentMethod.value);
  document.querySelector('#checkout-form').hidden = true;
  document.querySelector('#order-confirmation').hidden = false;
});
document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector(`#${button.dataset.closeDialog}`).close();
}));
for (const dialog of [bagDialog, checkoutDialog, sizeDialog]) dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
checkoutDialog.addEventListener('close', () => {
  document.querySelector('#checkout-form').hidden = false;
  document.querySelector('#order-confirmation').hidden = true;
  document.querySelector('#checkout-form').reset();
  updatePaymentOptions();
});
document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault(); document.querySelector('#email').value = '';
  showToast('Terima kasih sudah berlangganan!');
});

async function loadLiveCatalog() {
  const status = document.querySelector('#catalog-status');
  if (!window.SelimaBackend?.isConfigured()) return;

  canPurchase = false;
  status.hidden = false;
  status.textContent = 'Memuat katalog dan ketersediaan stok terbaru…';
  renderProducts();
  try {
    const records = await window.SelimaBackend.getStoreProducts();
    products = records.map((record) => ({
      id: record.id,
      name: record.name,
      category: record.category,
      subcategory: record.subcategory,
      subcategoryLabel: record.subcategory_label,
      price: Number(record.price),
      description: record.description || '',
      imageSeed: Number(record.image_seed) || 1,
      imageUrl: record.image_url || '',
      alt: record.alt || record.name,
      badge: record.badge || '',
      stockQuantity: Number(record.stock_quantity),
      isActive: record.is_active,
    }));
    canPurchase = true;
    status.hidden = products.length > 0;
    if (!products.length) {
      status.textContent = 'Katalog live belum memiliki produk. Penjual dapat mengimpor produk awal dari editor.';
      status.hidden = false;
    }
  } catch (error) {
    products = window.selimaProducts;
    canPurchase = false;
    status.hidden = false;
    status.textContent = `Katalog live gagal dimuat (${error.message}). Produk contoh ditampilkan dan tombol beli dinonaktifkan sampai koneksi pulih.`;
  }
  renderSubcategories();
  renderProducts();
}

async function loadPaymentSettings() {
  const emptyState = document.querySelector('#payment-methods-empty');
  try {
    if (!window.SelimaBackend?.isConfigured()) {
      throw new Error('Toko belum tersambung ke layanan pembayaran.');
    }
    paymentSettings = await window.SelimaBackend.getPaymentSettings();
    paymentSettingsLoaded = true;
    updateCustomCategories(paymentSettings?.custom_categories);
    renderStoreContacts(paymentSettings);
    renderSubcategories();
    renderProducts();
    emptyState.textContent = Object.values(availablePaymentMethods(paymentSettings)).some(Boolean)
      ? 'Pilih cara pembayaran. Pastikan stok dan total biaya dengan penjual sebelum mentransfer.'
      : 'Penjual belum mengatur metode pembayaran. Silakan hubungi penjual.';
  } catch (error) {
    paymentSettings = null;
    paymentSettingsLoaded = true;
    updateCustomCategories([]);
    emptyState.textContent = /store_settings|schema cache/i.test(error.message)
      ? 'Metode pembayaran toko belum disiapkan. Penjual perlu menyelesaikan konfigurasi pembayaran sebelum checkout. Jangan transfer sebelum metode tampil di sini.'
      : 'Metode pembayaran toko tidak dapat dimuat. Silakan coba lagi nanti atau hubungi penjual sebelum membayar.';
  }
  updatePaymentOptions();
}

if (products.length !== 130 || catalogGroups.length !== 13 || catalogGroups.some((group) => group.items.length !== 10)) {
  throw new Error('Katalog Selima harus memiliki 10 produk di setiap subkategori.');
}
renderCart(); renderSubcategories(); renderProducts(); loadPaymentSettings().then(loadLiveCatalog);
