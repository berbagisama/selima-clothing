const products = [
  { id: 'linen-dress', name: 'Gaun Linen Santai', category: 'women', price: 489000, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', alt: 'Busana musim panas bernuansa krem', badge: 'Baru' },
  { id: 'sculpted-blazer', name: 'Blazer Modern', category: 'women', price: 799000, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85', alt: 'Tampilan busana hitam yang rapi', badge: '' },
  { id: 'everyday-shirt', name: 'Kemeja Esensial', category: 'men', price: 429000, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', alt: 'Kemeja pria warna netral', badge: 'Baru' },
  { id: 'relaxed-overshirt', name: 'Overshirt Santai', category: 'men', price: 589000, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85', alt: 'Atasan kasual pria', badge: '' },
  { id: 'everyday-tote', name: 'Tote Kanvas', category: 'accessories', price: 189000, image: 'https://images.unsplash.com/photo-1590875948510-7e7b5d4e5e44?auto=format&fit=crop&w=900&q=85', alt: 'Tas tote sederhana', badge: 'Favorit' },
  { id: 'classic-sunglasses', name: 'Kacamata Klasik', category: 'accessories', price: 249000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', alt: 'Kacamata hitam klasik', badge: '' },
  { id: 'silk-blouse', name: 'Blus Satin Lembut', category: 'women', price: 369000, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85', alt: 'Blus wanita warna lembut', badge: '' },
  { id: 'tailored-trousers', name: 'Celana Tailored', category: 'women', price: 459000, image: 'https://images.unsplash.com/photo-1506629905607-d9b1d03c1f3a?auto=format&fit=crop&w=900&q=85', alt: 'Celana panjang wanita', badge: '' },
  { id: 'knit-top', name: 'Atasan Rajut', category: 'women', price: 329000, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', alt: 'Atasan rajut kasual', badge: 'Baru' },
  { id: 'midi-skirt', name: 'Rok Midi Plisket', category: 'women', price: 399000, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85', alt: 'Rok midi berlipit', badge: '' },
  { id: 'denim-jacket-w', name: 'Jaket Denim Klasik', category: 'women', price: 649000, image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=85', alt: 'Jaket denim biru', badge: '' },
  { id: 'wide-leg-pants', name: 'Celana Wide Leg', category: 'women', price: 479000, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85', alt: 'Celana potongan lebar', badge: '' },
  { id: 'soft-cardigan', name: 'Cardigan Nyaman', category: 'women', price: 529000, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=85', alt: 'Cardigan rajut warna netral', badge: '' },
  { id: 'polo-shirt', name: 'Polo Katun', category: 'men', price: 349000, image: 'https://images.unsplash.com/photo-1625910513413-5fc4e5c4db2d?auto=format&fit=crop&w=900&q=85', alt: 'Kaos polo pria', badge: '' },
  { id: 'chino-pants', name: 'Celana Chino', category: 'men', price: 469000, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85', alt: 'Celana chino kasual', badge: 'Baru' },
  { id: 'cotton-hoodie', name: 'Hoodie Katun', category: 'men', price: 559000, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', alt: 'Hoodie kasual', badge: '' },
  { id: 'denim-jacket-m', name: 'Jaket Denim Pria', category: 'men', price: 699000, image: 'https://images.unsplash.com/photo-1527016021513-b09758b777bd?auto=format&fit=crop&w=900&q=85', alt: 'Jaket denim pria', badge: '' },
  { id: 'linen-shirt-m', name: 'Kemeja Linen Pria', category: 'men', price: 449000, image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=85', alt: 'Kemeja linen pria', badge: '' },
  { id: 'summer-shorts', name: 'Celana Pendek Santai', category: 'men', price: 289000, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85', alt: 'Celana pendek pria', badge: '' },
  { id: 'knit-sweater-m', name: 'Sweater Rajut', category: 'men', price: 579000, image: 'https://images.unsplash.com/photo-1618354691229-88d47f285158?auto=format&fit=crop&w=900&q=85', alt: 'Sweater rajut pria', badge: '' },
  { id: 'crossbody-bag', name: 'Tas Selempang Mini', category: 'accessories', price: 329000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85', alt: 'Tas selempang kecil', badge: 'Baru' },
  { id: 'leather-belt', name: 'Ikat Pinggang Klasik', category: 'accessories', price: 219000, image: 'https://images.unsplash.com/photo-1624222247344-550fb8b1f5a1?auto=format&fit=crop&w=900&q=85', alt: 'Ikat pinggang kulit klasik', badge: '' },
  { id: 'baseball-cap', name: 'Topi Baseball', category: 'accessories', price: 179000, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85', alt: 'Topi baseball kasual', badge: '' },
  { id: 'silk-scarf', name: 'Syal Motif', category: 'accessories', price: 199000, image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85', alt: 'Syal dengan motif elegan', badge: '' },
  { id: 'everyday-wallet', name: 'Dompet Minimalis', category: 'accessories', price: 269000, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85', alt: 'Dompet minimalis', badge: '' },
  { id: 'gold-hoops', name: 'Anting Hoop', category: 'accessories', price: 159000, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85', alt: 'Anting hoop sederhana', badge: '' },
];

const categoryNames = { all: 'Koleksi terbaru', women: 'Koleksi wanita', men: 'Koleksi pria', accessories: 'Aksesori' };
const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const cart = new Map();
const productGrid = document.querySelector('#product-grid');
const bagDialog = document.querySelector('#bag-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const toast = document.querySelector('#toast');
let activeCategory = 'all';

const fallbackPhotos = {
  women: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
  men: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
  accessories: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
};

function makeImagePlaceholder(category) {
  const shapes = {
    women: '<path d="M245 190 190 235l-55 245h110l55-160 55 160h110l-55-245-55-45-55 35z"/>',
    men: '<path d="m220 190-95 48-40 115 85 35 25-62v210h210V326l25 62 85-35-40-115-95-48-45 38h-70z"/>',
    accessories: '<path d="M155 300h290l-22 235H177zm75 0v-45a70 70 0 0 1 140 0v45h-35v-45a35 35 0 0 0-70 0v45z"/>',
  };
  const color = category === 'accessories' ? '#9a8068' : category === 'men' ? '#66746d' : '#a58c86';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><rect width="600" height="750" fill="#e9e5dc"/><circle cx="300" cy="340" r="220" fill="#f3f0e8"/><g fill="${color}" stroke="#171714" stroke-width="8" stroke-linejoin="round">${shapes[category] || shapes.women}</g><text x="300" y="630" text-anchor="middle" fill="#171714" font-family="Arial,sans-serif" font-size="25" letter-spacing="7">SELIMA</text><text x="300" y="668" text-anchor="middle" fill="#66655f" font-family="Arial,sans-serif" font-size="13" letter-spacing="3">IMAGE PREVIEW</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.addEventListener('error', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.category) return;
  if (image.dataset.fallbackStage === 'photo') {
    image.dataset.fallbackStage = 'illustration';
    image.alt = 'Ilustrasi sementara produk Selima';
    image.src = makeImagePlaceholder(image.dataset.category);
    return;
  }
  image.dataset.fallbackStage = 'photo';
  image.src = fallbackPhotos[image.dataset.category] || fallbackPhotos.women;
}, true);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function renderProducts() {
  const visible = products.filter((product) => activeCategory === 'all' || product.category === activeCategory);
  document.querySelector('#shop-title').textContent = categoryNames[activeCategory];
  document.querySelector('#product-count').textContent = `${visible.length} produk`;
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
        <img src="${product.image}" alt="${product.alt}" data-category="${product.category}" loading="lazy">
        <button class="quick-add" type="button" data-add="${product.id}">Tambah ke tas</button>
      </div>
      <div class="product-info"><h3>${product.name}</h3><p>${money.format(product.price)}</p></div>
      <div class="product-size-row">
        ${product.category === 'accessories'
          ? '<span class="one-size">One Size</span>'
          : `<label class="sr-only" for="size-${product.id}">Pilih ukuran ${product.name}</label>
             <select class="product-size" id="size-${product.id}" data-size-for="${product.id}" aria-label="Pilih ukuran ${product.name}">
               <option value="S">S</option><option value="M" selected>M</option><option value="L">L</option><option value="XL">XL</option>
             </select>
             <button class="inline-size-guide" type="button" data-open-size-guide>Bantuan ukuran</button>`}
      </div>
    </article>
  `).join('');
}

function cartQuantity() {
  return [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

function renderCart() {
  const items = [...cart.values()];
  document.querySelector('#bag-count').textContent = String(cartQuantity());
  document.querySelector('#bag-subtotal').textContent = money.format(cartTotal());
  document.querySelector('#bag-empty').hidden = items.length > 0;
  document.querySelector('#bag-footer').hidden = items.length === 0;
  document.querySelector('#bag-items').innerHTML = items.map(({ product, quantity, size, key }) => `
    <article class="bag-item">
      <img src="${product.image}" alt="" data-category="${product.category}" loading="lazy">
      <div class="bag-item-info">
        <h3>${product.name}</h3><p>${money.format(product.price)}</p>
        <p class="bag-size">Ukuran: <strong>${size === 'OS' ? 'One Size' : size}</strong></p>
        <div class="quantity-controls" aria-label="Jumlah ${product.name}, ukuran ${size}">
          <button type="button" data-quantity="${key}" data-change="-1" aria-label="Kurangi ${product.name}, ukuran ${size}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${key}" data-change="1" aria-label="Tambah ${product.name}, ukuran ${size}">+</button>
          <button class="remove-item" type="button" data-remove="${key}">Hapus</button>
        </div>
      </div>
      <strong>${money.format(product.price * quantity)}</strong>
    </article>
  `).join('');
}

function openSizeGuide() {
  document.querySelector('#size-dialog').showModal();
}

document.querySelector('.category-strip').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll('.category-filter').forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
});

productGrid.addEventListener('click', (event) => {
  const sizeGuideButton = event.target.closest('[data-open-size-guide]');
  if (sizeGuideButton) {
    openSizeGuide();
    return;
  }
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

document.querySelector('#open-bag').addEventListener('click', () => {
  renderCart();
  bagDialog.showModal();
});

document.querySelector('#bag-items').addEventListener('click', (event) => {
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    renderCart();
    return;
  }
  const quantityButton = event.target.closest('[data-quantity]');
  if (!quantityButton) return;
  const item = cart.get(quantityButton.dataset.quantity);
  if (!item) return;
  item.quantity += Number(quantityButton.dataset.change);
  if (item.quantity <= 0) cart.delete(quantityButton.dataset.quantity);
  renderCart();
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
    const dx = x - left;
    const dy = y - top;
    return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  };
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const finder = [[0, 0], [size - 7, 0], [0, size - 7]].find(([left, top]) => inFinder(x, y, left, top));
      const dark = finder ? finderOn(x, y, finder[0], finder[1]) : ((x * 7 + y * 11 + x * y) % 5 < 2);
      cells.push(`<i class="${dark ? 'dark' : ''}"></i>`);
    }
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
  cart.clear();
  renderCart();
});

document.querySelectorAll('[data-close-dialog]').forEach((button) => {
  button.addEventListener('click', () => document.querySelector(`#${button.dataset.closeDialog}`).close());
});

for (const dialog of [bagDialog, checkoutDialog, document.querySelector('#size-dialog')]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

checkoutDialog.addEventListener('close', () => {
  document.querySelector('#checkout-form').hidden = false;
  document.querySelector('#order-confirmation').hidden = true;
  document.querySelector('#checkout-form').reset();
  document.querySelector('#payment-method').dispatchEvent(new Event('change'));
});

document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email');
  showToast('Terima kasih sudah berlangganan!');
  email.value = '';
});

drawDemoQr();
renderProducts();
renderCart();
