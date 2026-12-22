const products = window.selimaProducts;
const categoryNames = { all: 'Semua produk', women: 'Koleksi wanita', men: 'Koleksi pria', accessories: 'Aksesori' };
const categoryLabels = { women: 'Wanita', men: 'Pria', accessories: 'Aksesori' };
const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const cart = new Map();
const productGrid = document.querySelector('#product-grid');
const bagDialog = document.querySelector('#bag-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const sizeDialog = document.querySelector('#size-dialog');
const toast = document.querySelector('#toast');
let activeCategory = 'all';
let activeSubcategory = 'all';

const fallbackPhotos = {
  women: [
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85',
  ],
  men: [
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=85',
  ],
  accessories: [
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
  ],
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function makeImagePlaceholder(image) {
  const category = image.dataset.category || 'women';
  const seed = Number(image.dataset.imageSeed) || 1;
  const palette = ['#a58c86', '#66746d', '#9a8068', '#7886a3', '#b08b60', '#7c7188', '#9a9d75'];
  const color = palette[seed % palette.length];
  const shapeIndex = seed % 4;
  const shapes = [
    '<path d="m245 190-55 45-55 245h110l55-160 55 160h110l-55-245-55-45-55 35z"/>',
    '<path d="m220 190-95 48-40 115 85 35 25-62v210h210V326l25 62 85-35-40-115-95-48-45 38h-70z"/>',
    '<path d="M150 245h300l-25 255H175zm75 0v-45a75 75 0 0 1 150 0v45h-38v-45a37 37 0 0 0-74 0v45z"/>',
    '<path d="M190 210h220l45 55-50 55v190H195V320l-50-55zm45 70v38h130v-38z"/>',
  ];
  const name = escapeHtml(image.alt || 'Produk Selima').replace(/ — foto produk Selima$/, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><rect width="600" height="750" fill="#e9e5dc"/><circle cx="300" cy="340" r="225" fill="#f3f0e8"/><g fill="${color}" stroke="#171714" stroke-width="8" stroke-linejoin="round">${shapes[shapeIndex]}</g><text x="300" y="605" text-anchor="middle" fill="#171714" font-family="Arial,sans-serif" font-size="20">${name.slice(0, 30)}</text><text x="300" y="650" text-anchor="middle" fill="#66655f" font-family="Arial,sans-serif" font-size="16" letter-spacing="6">SELIMA</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.addEventListener('error', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.category) return;
  const stage = image.dataset.fallbackStage || 'catalog';
  if (stage === 'catalog') {
    image.dataset.fallbackStage = 'backup-photo';
    const photos = fallbackPhotos[image.dataset.category] || fallbackPhotos.women;
    const index = (Number(image.dataset.imageSeed) || 1) % photos.length;
    image.src = photos[index];
    return;
  }
  if (stage === 'backup-photo') {
    image.dataset.fallbackStage = 'illustration';
    image.alt = 'Ilustrasi produk Selima';
    image.src = makeImagePlaceholder(image);
  }
}, true);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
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
      data-subcategory="${value}" aria-pressed="${activeSubcategory === value}">${label}</button>
  `).join('');
}

function renderProducts() {
  const visible = getVisibleProducts();
  document.querySelector('#shop-title').textContent = activeSubcategory === 'all'
    ? categoryNames[activeCategory]
    : products.find((product) => product.subcategory === activeSubcategory)?.subcategoryLabel || categoryNames[activeCategory];
  document.querySelector('#product-count').textContent = `${visible.length} produk`;
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
        <img src="${product.image}" alt="${product.alt}" data-category="${product.category}" data-image-seed="${product.imageSeed}" loading="lazy">
        <button class="quick-add" type="button" data-add="${product.id}">Tambah ke tas</button>
      </div>
      <div class="product-info"><h3>${product.name}</h3><p>${money.format(product.price)}</p></div>
      <div class="product-size-row">
        ${product.category === 'accessories'
          ? '<span class="one-size">One Size</span>'
          : `<label class="sr-only" for="size-${product.id}">Pilih ukuran ${product.name}</label>
             <select class="product-size" id="size-${product.id}" data-size-for="${product.id}" aria-label="Pilih ukuran ${product.name}">
               <option value="S">S</option><option value="M" selected>M</option><option value="L">L</option><option value="XL">XL</option>
             </select><button class="inline-size-guide" type="button" data-open-size-guide>Bantuan ukuran</button>`}
      </div>
      <p class="product-subcategory">${categoryLabels[product.category]} · ${product.subcategoryLabel}</p>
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
      <img src="${product.image}" alt="" data-category="${product.category}" data-image-seed="${product.imageSeed}" loading="lazy">
      <div class="bag-item-info"><h3>${product.name}</h3><p>${money.format(product.price)}</p>
        <p class="bag-size">Ukuran: <strong>${size === 'OS' ? 'One Size' : size}</strong></p>
        <div class="quantity-controls" aria-label="Jumlah ${product.name}, ukuran ${size}">
          <button type="button" data-quantity="${key}" data-change="-1" aria-label="Kurangi ${product.name}, ukuran ${size}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${key}" data-change="1" aria-label="Tambah ${product.name}, ukuran ${size}">+</button>
          <button class="remove-item" type="button" data-remove="${key}">Hapus</button>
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
  item.quantity += Number(quantityButton.dataset.change);
  if (item.quantity <= 0) cart.delete(quantityButton.dataset.quantity);
  renderCart();
});

document.querySelectorAll('[data-footer-category]').forEach((link) => link.addEventListener('click', () => {
  const category = link.dataset.footerCategory;
  const filter = document.querySelector(`.category-filter[data-category="${category}"]`);
  if (filter) filter.click();
}));
document.querySelector('#footer-orders').addEventListener('click', (event) => {
  event.preventDefault();
  renderCart();
  bagDialog.showModal();
});

document.querySelector('#start-checkout').addEventListener('click', () => {
  document.querySelector('#checkout-total').textContent = money.format(cartTotal());
  bagDialog.close();
  checkoutDialog.showModal();
});
document.querySelector('#payment-method').addEventListener('change', (event) => {
  document.querySelector('#qris-instructions').hidden = event.target.value !== 'qris';
  document.querySelector('#bank-instructions').hidden = event.target.value !== 'bank';
  document.querySelector('#cod-instructions').hidden = event.target.value !== 'cod';
});

function drawDemoQr() {
  const grid = document.querySelector('#demo-qr');
  const size = 21;
  const cells = [];
  const inFinder = (x, y, left, top) => x >= left && x < left + 7 && y >= top && y < top + 7;
  const finderOn = (x, y, left, top) => {
    const dx = x - left; const dy = y - top;
    return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  };
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const finder = [[0, 0], [size - 7, 0], [0, size - 7]].find(([left, top]) => inFinder(x, y, left, top));
    const dark = finder ? finderOn(x, y, finder[0], finder[1]) : ((x * 7 + y * 11 + x * y) % 5 < 2);
    cells.push(`<i class="${dark ? 'dark' : ''}"></i>`);
  }
  grid.innerHTML = cells.join('');
}

document.querySelector('#checkout-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (cart.size === 0) return;
  const name = document.querySelector('#customer-name').value.trim();
  document.querySelector('#confirmation-copy').textContent = `Terima kasih, ${name}. Ini hanya simulasi checkout untuk ${money.format(cartTotal())}.`;
  document.querySelector('#checkout-form').hidden = true;
  document.querySelector('#order-confirmation').hidden = false;
  cart.clear(); renderCart();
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
  document.querySelector('#payment-method').dispatchEvent(new Event('change'));
});
document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#email').value = '';
  showToast('Terima kasih sudah berlangganan!');
});

if (products.length !== 150 || catalogGroups.some((group) => group.items.length !== 10)) {
  throw new Error('Katalog Selima harus memiliki 10 produk di setiap subkategori.');
}
drawDemoQr();
renderSubcategories();
renderProducts();
renderCart();
