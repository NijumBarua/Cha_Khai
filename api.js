// API configuration
const API_BASE_URL = window.location.origin + '/api';

// API utility functions
class API {
  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      // Check if response is ok
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(errorData.message || 'Request failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Product API
  static async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/products?${queryString}`);
  }

  static async getProduct(id) {
    return this.request(`/products/${id}`);
  }

  static async searchProducts(query) {
    return this.request(`/products/search/${encodeURIComponent(query)}`);
  }

  static async getFeaturedProducts() {
    return this.request('/products/featured/list');
  }

  // Order API
  static async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  }

  static async getOrder(orderNumber) {
    return this.request(`/orders/${orderNumber}`);
  }

  static async getCustomerOrders(email) {
    return this.request(`/orders/customer/${encodeURIComponent(email)}`);
  }

  // Auth API
  static async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  static async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  }

  static async getProfile() {
    return this.request('/auth/profile');
  }

  static async updateProfile(profileData) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });
  }

  static async addAddress(addressData) {
    return this.request('/auth/address', {
      method: 'POST',
      body: JSON.stringify(addressData)
    });
  }

  static async changePassword(passwordData) {
    return this.request('/auth/password', {
      method: 'PUT',
      body: JSON.stringify(passwordData)
    });
  }
}

// Global state management
class AppState {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
    this.user = JSON.parse(localStorage.getItem('user')) || null;
    this.products = [];
    this.currentOrder = null;
  }

  // Cart management
  addToCart(product, quantity = 1) {
    const existingItem = this.cart.find(item => item.productId === product._id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    
    this.saveCart();
    this.updateCartDisplay();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.productId !== productId);
    this.saveCart();
    this.updateCartDisplay();
  }

  updateCartQuantity(productId, quantity) {
    const item = this.cart.find(item => item.productId === productId);
    if (item) {
      item.quantity = quantity;
      this.saveCart();
      this.updateCartDisplay();
    }
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
    this.updateCartDisplay();
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartItemCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  // User management
  setUser(user, token) {
    this.user = user;
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('authToken', token);
  }

  logout() {
    this.user = null;
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
  }

  // UI updates
  updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.getElementById('cartTotal');
    const cartItems = document.querySelector('.cart-items');

    if (cartCount) {
      cartCount.textContent = this.getCartItemCount();
    }

    if (cartTotal) {
      cartTotal.textContent = this.getCartTotal().toFixed(2);
    }

    if (cartItems) {
      this.renderCartItems(cartItems);
    }
  }

  renderCartItems(container) {
    if (this.cart.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
      return;
    }

    container.innerHTML = this.cart.map(item => `
      <div class="cart-item" data-product="${item.productId}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-quantity">
            <button class="quantity-btn-small minus">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn-small plus">+</button>
          </div>
          <button class="remove-item">Remove</button>
        </div>
      </div>
    `).join('');
  }
}

// Initialize global state
const appState = new AppState();

// Enhanced product management
class ProductManager {
  static async loadProducts(filters = {}) {
    try {
      const response = await API.getProducts(filters);
      appState.products = response.products;
      return response;
    } catch (error) {
      console.error('Error loading products:', error);
      showNotification('Error loading products', 'error');
      return { products: [], pagination: {} };
    }
  }

  static async loadFeaturedProducts() {
    try {
      const products = await API.getFeaturedProducts();
      return products;
    } catch (error) {
      console.error('Error loading featured products:', error);
      return [];
    }
  }

  static async searchProducts(query) {
    try {
      const products = await API.searchProducts(query);
      return products;
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  }
}

// Enhanced order management
class OrderManager {
  static async createOrder(orderData) {
    try {
      const response = await API.createOrder(orderData);
      appState.clearCart();
      appState.currentOrder = response.order;
      return response;
    } catch (error) {
      console.error('Error creating order:', error);
      showNotification('Error creating order: ' + error.message, 'error');
      throw error;
    }
  }

  static async getOrder(orderNumber) {
    try {
      const order = await API.getOrder(orderNumber);
      return order;
    } catch (error) {
      console.error('Error fetching order:', error);
      showNotification('Error fetching order', 'error');
      throw error;
    }
  }

  static async getCustomerOrders(email) {
    try {
      const response = await API.getCustomerOrders(email);
      return response;
    } catch (error) {
      console.error('Error fetching customer orders:', error);
      return { orders: [], pagination: {} };
    }
  }
}

// Enhanced authentication (Dummy System)
class AuthManager {
  static async login(email, password) {
    // Dummy login - just validate 11 digits
    if (!password || password.length !== 11 || !/^\d{11}$/.test(password)) {
      throw new Error('Password must be exactly 11 digits');
    }
    
    const dummyUser = {
      firstName: email.split('@')[0] || 'User',
      lastName: 'Customer',
      email: email,
      phone: password,
      role: 'customer'
    };
    
    appState.setUser(dummyUser, 'dummy-token-' + Date.now());
    return { user: dummyUser, token: 'dummy-token' };
  }

  static async register(userData) {
    // Dummy registration - just validate 11 digits
    if (!userData.password || userData.password.length !== 11 || !/^\d{11}$/.test(userData.password)) {
      throw new Error('Password must be exactly 11 digits');
    }
    
    const dummyUser = {
      firstName: userData.firstName || 'User',
      lastName: userData.lastName || 'Customer',
      email: userData.email,
      phone: userData.phone || userData.password,
      role: 'customer'
    };
    
    appState.setUser(dummyUser, 'dummy-token-' + Date.now());
    return { user: dummyUser, token: 'dummy-token' };
  }

  static logout() {
    appState.logout();
    showNotification('Logged out successfully', 'success');
  }

  static isLoggedIn() {
    return appState.user !== null;
  }

  static getCurrentUser() {
    return appState.user;
  }
}

// Enhanced notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  const typeClass = type === 'error' ? 'error' : type === 'success' ? 'success' : 'info';
  
  notification.className = `notification ${typeClass}`;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 3000;
    max-width: 300px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    animation: slideInRight 0.3s ease;
  `;

  // Set background color based on type
  if (type === 'error') {
    notification.style.background = '#e74c3c';
  } else if (type === 'success') {
    notification.style.background = '#27ae60';
  } else {
    notification.style.background = '#3498db';
  }

  notification.textContent = message;
  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize cart display
  appState.updateCartDisplay();
  
  // Load featured products on homepage
  if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
    loadFeaturedProducts();
  }
  
  // Load products on products page
  if (window.location.pathname === '/products.html') {
    loadProductsPage();
  }
});

// Load featured products for homepage
async function loadFeaturedProducts() {
  try {
    const products = await ProductManager.loadFeaturedProducts();
    const productGrid = document.querySelector('.product-grid');
    
    if (productGrid && products.length > 0) {
      productGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    }
  } catch (error) {
    console.error('Error loading featured products:', error);
  }
}

// Load products for products page
async function loadProductsPage() {
  try {
    const response = await ProductManager.loadProducts();
    const productGrid = document.getElementById('productsGrid');
    
    if (productGrid) {
      productGrid.innerHTML = response.products.map(product => createProductCard(product)).join('');
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

// Create product card HTML
function createProductCard(product) {
  const originalPriceHtml = product.originalPrice ? 
    `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : '';
  
  const discountBadge = product.discountPercentage > 0 ? 
    `<div class="discount-badge">-${product.discountPercentage}%</div>` : '';

  return `
    <div class="product-card ${!product.inStock ? 'out-of-stock' : ''}">
      ${discountBadge}
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-overlay">
          <button class="quick-view" data-product-id="${product._id}">Quick View</button>
        </div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">
          ${generateStarRating(product.rating)}
          <span>(${product.rating})</span>
        </div>
        <div class="product-price">
          <span class="current-price">$${product.price.toFixed(2)}</span>
          ${originalPriceHtml}
        </div>
        <div class="product-meta">
          <span class="origin">Origin: ${product.origin}</span>
          <span class="weight">Weight: ${product.weight}</span>
        </div>
        <button class="add-to-cart" data-product-id="${product._id}" ${!product.inStock ? 'disabled' : ''}>
          ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  `;
}

// Generate star rating HTML
function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }
  
  return stars;
}

// Export for use in other scripts
window.API = API;
window.AppState = AppState;
window.ProductManager = ProductManager;
window.OrderManager = OrderManager;
window.AuthManager = AuthManager;
window.showNotification = showNotification;
