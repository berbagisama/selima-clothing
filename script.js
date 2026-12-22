const products = [
  { id: 'linen-dress', name: 'Gaun Linen Santai', category: 'women', price: 489000, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', alt: 'Busana musim panas bernuansa krem', badge: 'Baru' },
  { id: 'sculpted-blazer', name: 'Blazer Modern', category: 'women', price: 799000, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85', alt: 'Tampilan busana hitam yang rapi', badge: '' },
  { id: 'everyday-shirt', name: 'Kemeja Esensial', category: 'men', price: 429000, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', alt: 'Kemeja pria warna netral', badge: 'Baru' },
  { id: 'relaxed-overshirt', name: 'Overshirt Santai', category: 'men', price: 589000, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85', alt: 'Atasan kasual pria', badge: '' },
  { id: 'everyday-tote', name: 'Tote Kanvas', category: 'accessories', price: 189000, image: 'https://images.unsplash.com/photo-1590875948510-7e7b5d4e5e44?auto=format&fit=crop&w=900&q=85', alt: 'Tas tote sederhana', badge: 'Favorit' },
  { id: 'classic-sunglasses', name: 'Kacamata Klasik', category: 'accessories', price: 249000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', alt: 'Kacamata hitam klasik', badge: '' },
];

const categoryNames = { all: 'Koleksi terbaru', women: 'Koleksi wanita', men: 'Koleksi pria', accessories: 'Aksesori' };
const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const cart = new Map();
const productGrid = document.querySelector('#product-grid');
const bagDialog = document.querySelector('#bag-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const toast = document.querySelector('#toast');
let activeCategory = 'all';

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
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        <button class="quick-add" type="button" data-add="${product.id}">Tambah ke tas</button>
      </div>
      <div class="product-info"><h3>${product.name}</h3><p>${money.format(product.price)}</p></div>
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
  document.querySelector('#bag-items').innerHTML = items.map(({ product, quantity }) => `
    <article class="bag-item">
      <img src="${product.image}" alt="" loading="lazy">
      <div class="bag-item-info">
        <h3>${product.name}</h3><p>${money.format(product.price)}</p>
        <div class="quantity-controls" aria-label="Jumlah ${product.name}">
          <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Kurangi ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Tambah ${product.name}">+</button>
          <button class="remove-item" type="button" data-remove="${product.id}">Hapus</button>
        </div>
      </div>
      <strong>${money.format(product.price * quantity)}</strong>
    </article>
  `).join('');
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
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  if (!product) return;
  const item = cart.get(product.id) || { product, quantity: 0 };
  item.quantity += 1;
  cart.set(product.id, item);
  renderCart();
  showToast(`${product.name} ditambahkan ke tas`);
});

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

for (const dialog of [bagDialog, checkoutDialog]) {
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
  showToast(`Terima kasih sudah berlangganan!`);
  email.value = '';
});

drawDemoQr();
renderProducts();
renderCart();
