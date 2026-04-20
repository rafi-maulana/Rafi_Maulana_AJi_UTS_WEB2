// ===== CART MANAGEMENT =====

const Cart = {
  getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  },

  saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartBadge();
  },

  addItem(product, qty = 1) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }
    this.saveCart(cart);
    showToast(`${product.name} ditambahkan ke cart!`);
  },

  removeItem(productId) {
    const cart = this.getCart().filter(item => item.id !== productId);
    this.saveCart(cart);
  },

  updateQty(productId, qty) {
    const cart = this.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
      item.qty = parseInt(qty);
      if (item.qty <= 0) return this.removeItem(productId);
    }
    this.saveCart(cart);
  },

  getTotal() {
    return this.getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  },

  clear() {
    localStorage.removeItem('cart');
    this.updateCartBadge();
  },

  updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      const count = this.getCount();
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    }
  }
};
