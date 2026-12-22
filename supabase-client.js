(() => {
  const config = window.SELIMA_SUPABASE || {};
  const sessionKey = 'selima-supabase-session';

  function isConfigured() {
    return Boolean(config.url && config.anonKey);
  }

  function getSavedSession() {
    try {
      return JSON.parse(localStorage.getItem(sessionKey) || 'null');
    } catch {
      return null;
    }
  }

  function saveSession(session) {
    if (session) localStorage.setItem(sessionKey, JSON.stringify(session));
    else localStorage.removeItem(sessionKey);
  }

  async function request(path, { method = 'GET', body, token, headers = {} } = {}) {
    if (!isConfigured()) throw new Error('Supabase belum dikonfigurasi.');
    let bearer = token;
    if (!bearer) {
      const saved = getSavedSession();
      bearer = saved
        ? (await getSession())?.access_token
        : config.anonKey;
    }
    const response = await fetch(`${config.url.replace(/\/$/, '')}${path}`, {
      method,
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${bearer || config.anonKey}`,
        ...(body instanceof Blob ? { 'Content-Type': body.type || 'application/octet-stream' } : {}),
        ...(body && !(body instanceof Blob) ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body instanceof Blob ? body : body ? JSON.stringify(body) : undefined,
    });
    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }
    if (!response.ok) {
      const message = data && typeof data === 'object'
        ? data.message || data.msg || data.error_description || data.error
        : data;
      throw new Error(message || `Permintaan gagal (${response.status}).`);
    }
    return data;
  }

  async function getSession() {
    const session = getSavedSession();
    if (!session) return null;
    if (session.expires_at && session.expires_at > Math.floor(Date.now() / 1000) + 60) return session;
    if (!session.refresh_token) {
      saveSession(null);
      return null;
    }
    try {
      const refreshed = await request('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        body: { refresh_token: session.refresh_token },
        token: config.anonKey,
      });
      refreshed.expires_at = Math.floor(Date.now() / 1000) + refreshed.expires_in;
      saveSession(refreshed);
      return refreshed;
    } catch (error) {
      saveSession(null);
      throw error;
    }
  }

  async function signIn(email, password) {
    const session = await request('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: { email, password },
      token: config.anonKey,
    });
    session.expires_at = Math.floor(Date.now() / 1000) + session.expires_in;
    saveSession(session);
    return session;
  }

  async function signOut() {
    const session = await getSession();
    try {
      if (session) await request('/auth/v1/logout', { method: 'POST' });
    } finally {
      saveSession(null);
    }
  }

  async function getProducts() {
    return request('/rest/v1/products?select=*&order=category.asc,subcategory.asc,name.asc');
  }

  async function getStoreProducts() {
    return request('/rest/v1/products?select=*&is_active=eq.true&order=category.asc,subcategory.asc,name.asc', {
      token: config.anonKey,
    });
  }

  async function getPaymentSettings() {
    const rows = await request('/rest/v1/store_settings?select=*&id=eq.main', { token: config.anonKey });
    return rows[0] || null;
  }

  async function savePaymentSettings(settings) {
    const rows = await request('/rest/v1/store_settings?on_conflict=id', {
      method: 'POST',
      body: { id: 'main', ...settings, updated_at: new Date().toISOString() },
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    });
    if (!Array.isArray(rows) || rows.length !== 1) {
      throw new Error('Pengaturan tidak tersimpan. Periksa izin seller dan jalankan migrasi database.');
    }
    return rows[0];
  }

  async function insertProducts(products) {
    return request('/rest/v1/products', {
      method: 'POST',
      body: products,
      headers: { Prefer: 'return=representation' },
    });
  }

  async function insertProduct(product) {
    return request('/rest/v1/products', {
      method: 'POST',
      body: product,
      headers: { Prefer: 'return=representation' },
    });
  }

  async function updateProduct(id, changes) {
    return request(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: changes,
      headers: { Prefer: 'return=representation' },
    });
  }

  async function deleteProduct(id) {
    return request(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }

  async function uploadProductImage(file) {
    const session = await getSession();
    if (!session) throw new Error('Sesi login berakhir. Silakan masuk kembali.');
    const extension = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const path = `${crypto.randomUUID()}.${extension}`;
    await request(`/storage/v1/object/product-images/${path}`, {
      method: 'POST',
      body: file,
      token: session.access_token,
      headers: { 'x-upsert': 'true' },
    });
    return `${config.url.replace(/\/$/, '')}/storage/v1/object/public/product-images/${path}`;
  }

  window.SelimaBackend = {
    isConfigured,
    getSession,
    signIn,
    signOut,
    getProducts,
    getStoreProducts,
    getPaymentSettings,
    savePaymentSettings,
    insertProducts,
    insertProduct,
    updateProduct,
    deleteProduct,
    uploadProductImage,
  };
})();
