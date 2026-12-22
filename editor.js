const backend = window.SelimaBackend;
const message = document.querySelector('#editor-message');
const setupNotice = document.querySelector('#setup-notice');
const loginPanel = document.querySelector('#login-panel');
const dashboard = document.querySelector('#dashboard');
const productList = document.querySelector('#product-list');
const productSearch = document.querySelector('#product-search');
const categoryFilter = document.querySelector('#category-filter');
const stockFilter = document.querySelector('#stock-filter');
const paymentSettingsForm = document.querySelector('#payment-settings-form');
const contactSettingsForm = document.querySelector('#contact-settings-form');
const customPaymentForm = document.querySelector('#custom-payment-form');
let products = [];
let customCategories = [];
let customPaymentMethods = [];
const defaultCategories = [
  { id: 'women', label: 'Wanita' },
  { id: 'men', label: 'Pria' },
  { id: 'accessories', label: 'Aksesori' },
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function showMessage(text, kind = 'error') {
  message.textContent = text;
  message.className = `notice ${kind === 'success' ? 'notice-success' : ''}`;
  message.hidden = false;
}

function clearMessage() {
  message.hidden = true;
  message.textContent = '';
}

function setBusy(button, busy, label) {
  button.disabled = busy;
  if (busy && !button.dataset.busy) {
    button.dataset.originalText = button.textContent;
    button.textContent = label;
    button.dataset.busy = 'true';
  } else if (!busy && button.dataset.originalText) {
    button.textContent = button.dataset.originalText;
    delete button.dataset.originalText;
    delete button.dataset.busy;
  }
}

function requireSeller(session) {
  if (session?.user?.app_metadata?.role !== 'seller') {
    throw new Error('Akun ini belum diberi peran seller. Minta pemilik Supabase mengatur app_metadata.role = seller.');
  }
}

function productStatus(product) {
  if (!product.is_active) return { text: 'Disembunyikan', className: 'hidden' };
  if (Number(product.stock_quantity) <= 0) return { text: 'Stok habis', className: 'out' };
  return { text: `Tersedia · ${product.stock_quantity}`, className: '' };
}

function getCategories(selectedId = '') {
  const categories = [...defaultCategories, ...customCategories];
  if (selectedId && !categories.some((category) => category.id === selectedId)) {
    categories.push({ id: selectedId, label: selectedId });
  }
  return categories;
}

function renderCategoryControls() {
  const selectedFilter = categoryFilter.value || 'all';
  categoryFilter.innerHTML = '<option value="all">Semua kategori</option>' + getCategories()
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.label)}</option>`).join('');
  if ([...categoryFilter.options].some((option) => option.value === selectedFilter)) categoryFilter.value = selectedFilter;

  const newProductCategory = document.querySelector('#new-product-category');
  const selectedNewCategory = newProductCategory.value;
  newProductCategory.innerHTML = getCategories()
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.label)}</option>`).join('');
  if ([...newProductCategory.options].some((option) => option.value === selectedNewCategory)) {
    newProductCategory.value = selectedNewCategory;
  }

  document.querySelector('#custom-category-list').innerHTML = getCategories()
    .map((category) => `<li>${escapeHtml(category.label)}</li>`).join('');
}

function categorySelectOptions(selectedId) {
  return getCategories(selectedId).map((category) => `
    <option value="${escapeHtml(category.id)}" ${category.id === selectedId ? 'selected' : ''}>${escapeHtml(category.label)}</option>
  `).join('');
}

function renderProducts() {
  const search = productSearch.value.trim().toLocaleLowerCase('id');
  const category = categoryFilter.value;
  const stock = stockFilter.value;
  const visible = products.filter((product) => {
    const matchesText = !search || `${product.name} ${product.subcategory_label} ${product.description}`
      .toLocaleLowerCase('id').includes(search);
    const matchesCategory = category === 'all' || product.category === category;
    const matchesStock = stock === 'all'
      || (stock === 'in' && product.is_active && Number(product.stock_quantity) > 0)
      || (stock === 'low' && product.is_active && Number(product.stock_quantity) > 0 && Number(product.stock_quantity) <= 5)
      || (stock === 'out' && product.is_active && Number(product.stock_quantity) <= 0)
      || (stock === 'hidden' && !product.is_active);
    return matchesText && matchesCategory && matchesStock;
  });
  document.querySelector('#product-count').textContent = `${products.length} produk`;
  document.querySelector('#empty-state').hidden = visible.length > 0;
  productList.innerHTML = visible.map((product) => {
    const status = productStatus(product);
    const image = product.image_url
      ? `<img src="${escapeHtml(product.image_url)}" alt="${escapeHtml(product.alt || product.name)}" loading="lazy">`
      : '<span>Belum ada foto</span>';
    return `
      <article class="product-card" data-product-card="${escapeHtml(product.id)}">
        <div>
          <div class="product-photo">${image}</div>
          <div class="photo-tools">
            <input type="url" name="image_url" aria-label="URL gambar ${escapeHtml(product.name)}"
              placeholder="Tempel URL foto" value="${escapeHtml(product.image_url || '')}">
            <button type="button" data-save-url>Simpan URL</button>
            <input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Unggah foto ${escapeHtml(product.name)}" data-image-file>
            <button type="button" data-upload-image disabled>Unggah foto (maks. 5 MB)</button>
          </div>
        </div>
        <div class="product-card-main">
          <div class="product-card-heading"><h2>${escapeHtml(product.name)}</h2><span class="stock-badge ${status.className}">${status.text}</span></div>
          <form class="product-form" data-product-form>
            <div class="product-fields">
              <label>Nama produk<input name="name" maxlength="120" required value="${escapeHtml(product.name)}"></label>
              <label>Harga (Rp)<input name="price" type="number" min="0" step="1000" required value="${escapeHtml(product.price)}"></label>
              <label>Sisa stok<input name="stock_quantity" type="number" min="0" step="1" required value="${escapeHtml(product.stock_quantity)}"></label>
              <label>Kategori<select name="category">${categorySelectOptions(product.category)}</select></label>
              <label>Subkategori<input name="subcategory" maxlength="50" required value="${escapeHtml(product.subcategory)}"></label>
              <label>Label subkategori<input name="subcategory_label" maxlength="50" required value="${escapeHtml(product.subcategory_label)}"></label>
              <label class="wide">Deskripsi<textarea name="description" maxlength="500">${escapeHtml(product.description)}</textarea></label>
              <label class="wide">Teks alternatif foto<input name="alt" maxlength="180" value="${escapeHtml(product.alt || '')}"></label>
              <label>Label produk<input name="badge" maxlength="30" value="${escapeHtml(product.badge || '')}" placeholder="contoh: Baru"></label>
              <label class="checkbox-field"><input name="is_active" type="checkbox" ${product.is_active ? 'checked' : ''}> Tampilkan di toko</label>
            </div>
            <div class="card-actions">
              <button class="save-button" type="submit">Simpan perubahan</button>
              <button type="button" data-mark-out ${Number(product.stock_quantity) <= 0 ? 'disabled' : ''}>Tandai stok habis</button>
              <button class="danger-button" type="button" data-delete-product>Hapus produk</button>
            </div>
          </form>
        </div>
      </article>
    `;
  }).join('');
}

async function loadProducts() {
  products = await backend.getProducts();
  document.querySelector('#import-catalog').hidden = products.length > 0;
  renderCategoryControls();
  renderProducts();
}

async function enterDashboard(session) {
  requireSeller(session);
  await loadProducts();
  loginPanel.hidden = true;
  dashboard.hidden = false;
  document.querySelector('#seller-email').textContent = session.user.email;
  document.querySelector('#seller-email').hidden = false;
  document.querySelector('#sign-out').hidden = false;
  try {
    await loadPaymentSettings();
  } catch (error) {
    populateStoreSettings();
    document.querySelector('#payment-migration-help').hidden = false;
    showMessage(`Pengaturan pembayaran belum siap: ${error.message}`);
  }
}

function mapSeedProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    subcategory: product.subcategory,
    subcategory_label: product.subcategoryLabel,
    price: product.price,
    description: '',
    image_seed: product.imageSeed,
    image_url: null,
    alt: product.alt,
    badge: product.badge || '',
    stock_quantity: 0,
    is_active: true,
  };
}

function readProductForm(form) {
  const data = new FormData(form);
  const stock = Number(data.get('stock_quantity'));
  const price = Number(data.get('price'));
  if (!Number.isInteger(stock) || stock < 0) throw new Error('Stok harus berupa bilangan bulat nol atau lebih.');
  if (!Number.isFinite(price) || price < 0) throw new Error('Harga harus berupa angka nol atau lebih.');
  return {
    name: String(data.get('name')).trim(),
    price,
    stock_quantity: stock,
    category: data.get('category'),
    subcategory: String(data.get('subcategory')).trim(),
    subcategory_label: String(data.get('subcategory_label')).trim(),
    description: String(data.get('description') || '').trim(),
    alt: String(data.get('alt') || '').trim(),
    badge: String(data.get('badge') || '').trim(),
    is_active: data.get('is_active') === 'on',
    updated_at: new Date().toISOString(),
  };
}

function updateLocalProduct(id, changes) {
  products = products.map((product) => product.id === id ? { ...product, ...changes } : product);
  renderProducts();
}

function showQrisPreview(url) {
  const preview = document.querySelector('#qris-editor-preview');
  if (!url) {
    preview.replaceChildren();
    preview.hidden = true;
    return;
  }
  const image = document.createElement('img');
  image.src = url;
  image.alt = 'Pratinjau gambar QRIS';
  preview.replaceChildren(image);
  preview.hidden = false;
}

function populatePaymentSettings(settings = {}) {
  for (const field of paymentSettingsForm.elements) {
    if (field.name) field.value = settings[field.name] || '';
  }
  showQrisPreview(settings.qris_image_url || '');
}

function populateContactSettings(settings = {}) {
  for (const field of contactSettingsForm.elements) {
    if (field.name) field.value = settings[field.name] || '';
  }
}

function normalizeCustomCategories(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((category) => category
    && typeof category.id === 'string'
    && typeof category.label === 'string')
    .map(({ id, label }) => ({ id, label }));
}

function normalizeCustomPaymentMethods(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((method) => method
    && typeof method.id === 'string'
    && /^custom-[a-zA-Z0-9-]+$/.test(method.id)
    && typeof method.name === 'string'
    && typeof method.destination === 'string')
    .map((method) => ({
      id: method.id,
      name: method.name,
      destination: method.destination,
      account_name: typeof method.account_name === 'string' ? method.account_name : '',
      instructions: typeof method.instructions === 'string' ? method.instructions : '',
    }));
}

function renderCustomPaymentMethods() {
  document.querySelector('#custom-payment-list').innerHTML = customPaymentMethods.map((method) => `
    <li>
      <div><strong>${escapeHtml(method.name)}</strong><span>${escapeHtml(method.destination)}</span>
        ${method.account_name ? `<span>${escapeHtml(method.account_name)}</span>` : ''}
        ${method.instructions ? `<span>${escapeHtml(method.instructions)}</span>` : ''}
      </div>
      <button type="button" data-remove-payment-method="${escapeHtml(method.id)}">Hapus</button>
    </li>
  `).join('');
}

function populateStoreSettings(settings = {}) {
  populatePaymentSettings(settings);
  populateContactSettings(settings);
  customCategories = normalizeCustomCategories(settings.custom_categories);
  customPaymentMethods = normalizeCustomPaymentMethods(settings.custom_payment_methods);
  renderCategoryControls();
  renderCustomPaymentMethods();
  renderProducts();
}

async function loadPaymentSettings() {
  const settings = await backend.getPaymentSettings();
  populateStoreSettings(settings || {});
}

function readPaymentSettingsForm() {
  const data = new FormData(paymentSettingsForm);
  const qrisImageUrl = String(data.get('qris_image_url') || '').trim();
  if (qrisImageUrl && !/^https:\/\//i.test(qrisImageUrl)) {
    throw new Error('URL gambar QRIS harus menggunakan HTTPS.');
  }
  return {
    ovo_number: String(data.get('ovo_number') || '').trim(),
    ovo_account_name: String(data.get('ovo_account_name') || '').trim(),
    dana_number: String(data.get('dana_number') || '').trim(),
    dana_account_name: String(data.get('dana_account_name') || '').trim(),
    bank_name: String(data.get('bank_name') || '').trim(),
    bank_account_number: String(data.get('bank_account_number') || '').trim(),
    bank_account_name: String(data.get('bank_account_name') || '').trim(),
    qris_image_url: qrisImageUrl,
    qris_merchant_name: String(data.get('qris_merchant_name') || '').trim(),
    payment_note: String(data.get('payment_note') || '').trim(),
  };
}

paymentSettingsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const button = paymentSettingsForm.querySelector('button[type="submit"]');
  setBusy(button, true, 'Menyimpan…');
  try {
    const saved = await backend.savePaymentSettings(readPaymentSettingsForm());
    populateStoreSettings(saved);
    showMessage('Tujuan pembayaran tersimpan dan akan ditampilkan di checkout pembeli.', 'success');
  } catch (error) {
    showMessage(`Tujuan pembayaran tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

contactSettingsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const button = contactSettingsForm.querySelector('button[type="submit"]');
  setBusy(button, true, 'Menyimpan…');
  try {
    const data = new FormData(contactSettingsForm);
    const settings = Object.fromEntries([...contactSettingsForm.elements]
      .filter((field) => field.name)
      .map((field) => [field.name, String(data.get(field.name) || '').trim()]));
    const saved = await backend.savePaymentSettings(settings);
    populateContactSettings(saved);
    showMessage('Kontak toko tersimpan dan tampil di bagian Hubungi pada toko.', 'success');
  } catch (error) {
    showMessage(`Kontak toko tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

customPaymentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const destination = String(data.get('destination') || '').trim();
  if (!name || !destination) {
    showMessage('Isi nama metode dan detail tujuan pembayaran.');
    return;
  }
  if (customPaymentMethods.length >= 20) {
    showMessage('Maksimal 20 metode pembayaran tambahan.');
    return;
  }
  if (['ovo', 'dana', 'mobile banking / transfer bank', 'qris'].includes(name.toLocaleLowerCase('id'))
      || customPaymentMethods.some((method) => method.name.toLocaleLowerCase('id') === name.toLocaleLowerCase('id'))) {
    showMessage('Nama metode tersebut sudah digunakan.');
    return;
  }

  setBusy(button, true, 'Menyimpan…');
  try {
    const method = {
      id: `custom-${crypto.randomUUID()}`,
      name,
      destination,
      account_name: String(data.get('account_name') || '').trim(),
      instructions: String(data.get('instructions') || '').trim(),
    };
    const saved = await backend.savePaymentSettings({
      custom_payment_methods: [...customPaymentMethods, method],
    });
    customPaymentMethods = normalizeCustomPaymentMethods(saved.custom_payment_methods);
    renderCustomPaymentMethods();
    form.reset();
    showMessage(`Metode pembayaran “${name}” berhasil ditambahkan.`, 'success');
  } catch (error) {
    showMessage(`Metode pembayaran tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

document.querySelector('#custom-payment-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-remove-payment-method]');
  if (!button) return;
  const methodId = button.dataset.removePaymentMethod;
  const method = customPaymentMethods.find((item) => item.id === methodId);
  if (!method || !window.confirm(`Hapus metode pembayaran “${method.name}”?`)) return;
  clearMessage();
  setBusy(button, true, 'Menghapus…');
  try {
    const nextMethods = customPaymentMethods.filter((item) => item.id !== methodId);
    const saved = await backend.savePaymentSettings({ custom_payment_methods: nextMethods });
    customPaymentMethods = normalizeCustomPaymentMethods(saved.custom_payment_methods);
    renderCustomPaymentMethods();
    showMessage(`Metode pembayaran “${method.name}” dihapus.`, 'success');
  } catch (error) {
    showMessage(`Metode pembayaran tidak dihapus: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

document.querySelector('#category-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = form.elements.namedItem('name').value.trim();
  if (!label) {
    showMessage('Masukkan nama kategori terlebih dahulu.');
    return;
  }
  if (getCategories().some((category) => category.label.toLocaleLowerCase('id') === label.toLocaleLowerCase('id'))) {
    showMessage('Kategori tersebut sudah ada. Pilih kategori itu saat menambahkan produk.');
    return;
  }

  setBusy(button, true, 'Menyimpan…');
  try {
    const nextCategories = [...customCategories, { id: `custom-${crypto.randomUUID()}`, label }];
    const saved = await backend.savePaymentSettings({ custom_categories: nextCategories });
    customCategories = normalizeCustomCategories(saved.custom_categories);
    renderCategoryControls();
    form.reset();
    showMessage(`Kategori “${label}” ditambahkan. Kategori yang ada tidak diubah.`, 'success');
  } catch (error) {
    showMessage(`Kategori tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

document.querySelector('#qris-image-file').addEventListener('change', (event) => {
  document.querySelector('#upload-qris-image').disabled = !event.currentTarget.files.length;
});

document.querySelector('#upload-qris-image').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const file = document.querySelector('#qris-image-file').files[0];
  if (!file) return;
  clearMessage();
  if (file.size > 5 * 1024 * 1024) {
    showMessage('Ukuran gambar QRIS maksimal 5 MB.');
    return;
  }
  setBusy(button, true, 'Mengunggah…');
  try {
    const imageUrl = await backend.uploadProductImage(file);
    paymentSettingsForm.elements.namedItem('qris_image_url').value = imageUrl;
    showQrisPreview(imageUrl);
    showMessage('Gambar diunggah. Klik “Simpan tujuan pembayaran” agar QRIS tampil di checkout.', 'success');
  } catch (error) {
    showMessage(`Gambar QRIS gagal diunggah: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

paymentSettingsForm.elements.namedItem('qris_image_url').addEventListener('input', (event) => {
  const url = event.currentTarget.value.trim();
  if (!url || /^https:\/\//i.test(url)) showQrisPreview(url);
});

document.querySelector('#login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const button = event.currentTarget.querySelector('button[type="submit"]');
  setBusy(button, true, 'Memeriksa…');
  try {
    const formData = new FormData(event.currentTarget);
    const session = await backend.signIn(formData.get('email').trim(), formData.get('password'));
    requireSeller(session);
    await enterDashboard(session);
    event.currentTarget.reset();
  } catch (error) {
    showMessage(error.message);
    if (error.message.includes('peran seller')) {
      try { await backend.signOut(); } catch { /* The role check already rejected this session. */ }
    }
  } finally {
    setBusy(button, false);
  }
});

document.querySelector('#sign-out').addEventListener('click', async () => {
  try {
    await backend.signOut();
    clearMessage();
  } catch (error) {
    showMessage(`Sesi dihapus dari browser, tetapi server tidak mengonfirmasi logout: ${error.message}`);
  } finally {
    dashboard.hidden = true;
    loginPanel.hidden = false;
    document.querySelector('#seller-email').hidden = true;
    document.querySelector('#sign-out').hidden = true;
  }
});

document.querySelector('#import-catalog').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  clearMessage();
  setBusy(button, true, 'Mengimpor…');
  try {
    await backend.insertProducts(window.selimaProducts.map(mapSeedProduct));
    await loadProducts();
    showMessage('130 produk awal berhasil diimpor. Stok awal disetel 0; isi jumlah stok sebelum produk bisa dibeli.', 'success');
  } catch (error) {
    showMessage(`Impor gagal: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

document.querySelector('#show-new-product').addEventListener('click', () => {
  const form = document.querySelector('#new-product-form');
  form.hidden = !form.hidden;
  if (!form.hidden) form.querySelector('[name="name"]').focus();
});
document.querySelector('#cancel-new-product').addEventListener('click', () => {
  document.querySelector('#new-product-form').reset();
  document.querySelector('#new-product-form').hidden = true;
});

document.querySelector('#new-product-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  setBusy(button, true, 'Menyimpan…');
  try {
    const data = new FormData(form);
    const category = data.get('category');
    const id = `custom-${crypto.randomUUID()}`;
    const product = {
      id,
      name: String(data.get('name')).trim(),
      category,
      subcategory: String(data.get('subcategory')).trim(),
      subcategory_label: String(data.get('subcategory_label')).trim(),
      price: Number(data.get('price')),
      description: '',
      image_seed: Math.floor(Math.random() * 10000),
      image_url: null,
      alt: String(data.get('name')).trim(),
      badge: '',
      stock_quantity: Number(data.get('stock_quantity')),
      is_active: true,
    };
    if (!Number.isFinite(product.price) || product.price < 0) throw new Error('Masukkan harga yang valid.');
    if (!Number.isInteger(product.stock_quantity) || product.stock_quantity < 0) throw new Error('Stok harus bilangan bulat nol atau lebih.');
    await backend.insertProduct(product);
    await loadProducts();
    form.reset();
    form.hidden = true;
    showMessage('Produk baru berhasil ditambahkan.', 'success');
  } catch (error) {
    showMessage(`Produk tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

productList.addEventListener('submit', async (event) => {
  const form = event.target.closest('[data-product-form]');
  if (!form) return;
  event.preventDefault();
  clearMessage();
  const card = form.closest('[data-product-card]');
  const button = form.querySelector('.save-button');
  setBusy(button, true, 'Menyimpan…');
  try {
    const changes = readProductForm(form);
    await backend.updateProduct(card.dataset.productCard, changes);
    updateLocalProduct(card.dataset.productCard, changes);
    showMessage('Perubahan produk tersimpan dan sudah tersambung ke toko.', 'success');
  } catch (error) {
    showMessage(`Perubahan tidak tersimpan: ${error.message}`);
  } finally {
    setBusy(button, false);
  }
});

productList.addEventListener('click', async (event) => {
  const card = event.target.closest('[data-product-card]');
  if (!card) return;
  const id = card.dataset.productCard;
  clearMessage();
  try {
    if (event.target.closest('[data-save-url]')) {
      const input = card.querySelector('[name="image_url"]');
      const value = input.value.trim();
      if (value && !/^https:\/\//i.test(value)) throw new Error('URL foto harus diawali https://.');
      const button = event.target.closest('[data-save-url]');
      setBusy(button, true, 'Menyimpan…');
      const changes = { image_url: value || null, updated_at: new Date().toISOString() };
      await backend.updateProduct(id, changes);
      updateLocalProduct(id, changes);
      showMessage('Foto produk diperbarui.', 'success');
      return;
    }
    if (event.target.closest('[data-upload-image]')) {
      const fileInput = card.querySelector('[data-image-file]');
      const file = fileInput.files[0];
      if (!file) throw new Error('Pilih file gambar terlebih dahulu.');
      if (file.size > 5 * 1024 * 1024) throw new Error('Ukuran foto maksimal 5 MB.');
      const button = event.target.closest('[data-upload-image]');
      setBusy(button, true, 'Mengunggah…');
      const imageUrl = await backend.uploadProductImage(file);
      const changes = { image_url: imageUrl, updated_at: new Date().toISOString() };
      await backend.updateProduct(id, changes);
      updateLocalProduct(id, changes);
      showMessage('Foto berhasil diunggah dan diperbarui di toko.', 'success');
      return;
    }
    if (event.target.closest('[data-mark-out]')) {
      await backend.updateProduct(id, { stock_quantity: 0, updated_at: new Date().toISOString() });
      updateLocalProduct(id, { stock_quantity: 0 });
      showMessage('Stok disetel habis; tombol beli di toko dinonaktifkan.', 'success');
      return;
    }
    if (event.target.closest('[data-delete-product]')) {
      const product = products.find((item) => item.id === id);
      if (!window.confirm(`Hapus "${product?.name || 'produk ini'}" dari katalog?`)) return;
      await backend.deleteProduct(id);
      products = products.filter((item) => item.id !== id);
      renderProducts();
      showMessage('Produk dihapus dari katalog.', 'success');
    }
  } catch (error) {
    showMessage(`Aksi gagal: ${error.message}`);
  } finally {
    const pending = card.querySelector('button[disabled][data-busy]');
    if (pending) setBusy(pending, false);
  }
});

productList.addEventListener('change', (event) => {
  const fileInput = event.target.closest('[data-image-file]');
  if (!fileInput) return;
  const uploadButton = fileInput.closest('.photo-tools').querySelector('[data-upload-image]');
  uploadButton.disabled = !fileInput.files.length;
});

for (const control of [productSearch, categoryFilter, stockFilter]) {
  control.addEventListener('input', renderProducts);
  control.addEventListener('change', renderProducts);
}

async function initializeEditor() {
  if (!backend.isConfigured()) {
    setupNotice.hidden = false;
    loginPanel.hidden = true;
    dashboard.hidden = true;
    return;
  }
  try {
    const session = await backend.getSession();
    if (!session) return;
    await enterDashboard(session);
  } catch (error) {
    if (error.message.includes('peran seller')) {
      try { await backend.signOut(); } catch { /* The role check already rejected this session. */ }
    }
    showMessage(`Editor belum dapat dimuat: ${error.message}`);
  }
}

initializeEditor();
