// Note: Product data and cart management are now handled by the API and AppState
// This script focuses on UI interactions and event handling

// DOM elements
const cartIcon = document.querySelector('.cart-icon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const cartTotalElement = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');

// Modal elements
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close');
const modalProductImage = document.getElementById('modalProductImage');
const modalProductName = document.getElementById('modalProductName');
const modalProductDescription = document.getElementById('modalProductDescription');
const modalProductPrice = document.getElementById('modalProductPrice');
const modalProductRating = document.getElementById('modalProductRating');
const quantityInput = document.getElementById('quantity');

// Dummy product info for all quick views
const DUMMY_PRODUCT = {
    name: 'Premium Tea Leaves',
    description: 'Finest handpicked tea leaves. Rich aroma and flavor. Perfect for any time of day.',
    price: 19.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeAuth();
    // Cart display is now handled by AppState
});

// Event listeners
function initializeEventListeners() {
    // Cart functionality
    cartIcon.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', closeCartSidebar);
    
    // Modal functionality
    closeModal.addEventListener('click', closeProductModal);
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeProductModal();
        }
        if (event.target === cartSidebar) {
            closeCartSidebar();
        }
    });
    
    // Product buttons
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('quick-view')) {
            const productId = event.target.getAttribute('data-product-id');
            openProductModal(productId);
        }
        
        if (event.target.classList.contains('add-to-cart')) {
            const productId = event.target.getAttribute('data-product-id');
            addToCartFromAPI(productId, 1);
        }
        
        if (event.target.classList.contains('modal-add-to-cart')) {
            const productId = event.target.getAttribute('data-product-id');
            const quantity = parseInt(quantityInput.value);
            addToCartFromAPI(productId, quantity);
            closeProductModal();
        }
    });
    
    // Quantity controls
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('quantity-btn')) {
            const isPlus = event.target.classList.contains('plus');
            const quantityInput = event.target.parentElement.querySelector('input[type="number"]');
            let currentValue = parseInt(quantityInput.value);
            
            if (isPlus) {
                quantityInput.value = currentValue + 1;
            } else if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        }
    });
    
    // Cart item controls
    cartItems.addEventListener('click', function(event) {
        if (event.target.classList.contains('remove-item')) {
            const cartItem = event.target.closest('.cart-item');
            const productId = cartItem.getAttribute('data-product');
            appState.removeFromCart(productId);
        }
        
        if (event.target.classList.contains('quantity-btn-small')) {
            const isPlus = event.target.classList.contains('plus');
            const cartItem = event.target.closest('.cart-item');
            const productId = cartItem.getAttribute('data-product');
            const quantitySpan = cartItem.querySelector('.cart-item-quantity span');
            let currentQuantity = parseInt(quantitySpan.textContent);
            
            if (isPlus) {
                appState.updateCartQuantity(productId, currentQuantity + 1);
            } else if (currentQuantity > 1) {
                appState.updateCartQuantity(productId, currentQuantity - 1);
            }
        }
    });
    
    // Checkout button
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('checkout-btn')) {
            proceedToCheckout();
        }
    });
    
    // CTA button
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('cta-button')) {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletter);
    }
}

// Cart functions
function toggleCart() {
    cartSidebar.classList.toggle('open');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
}

// Add to cart using API data with fallback
async function addToCartFromAPI(productId, quantity = 1) {
    try {
        // Try to get product from API first
        const product = await API.getProduct(productId);
        appState.addToCart(product, quantity);
        showNotification(`${product.name} added to cart!`, 'success');
    } catch (error) {
        console.error('API not available, using fallback data:', error);
        
        // Fallback: Use hardcoded product data if API fails
        const fallbackProducts = {
            'black-tea': {
                _id: 'black-tea',
                name: 'Premium Black Tea',
                price: 24.99,
                image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
            },
            'green-tea': {
                _id: 'green-tea',
                name: 'Organic Green Tea',
                price: 19.99,
                image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
            },
            'oolong-tea': {
                _id: 'oolong-tea',
                name: 'Traditional Oolong Tea',
                price: 34.99,
                image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
            },
            'white-tea': {
                _id: 'white-tea',
                name: 'Delicate White Tea',
                price: 27.99,
                image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
            }
        };
        
        const product = fallbackProducts[productId];
        if (product) {
            appState.addToCart(product, quantity);
            showNotification(`${product.name} added to cart!`, 'success');
        } else {
            showNotification('Product not found', 'error');
        }
    }
}

// Modal functions
async function openProductModal(productId) {
    // Always show dummy info for quick view
    displayProductInModal(DUMMY_PRODUCT, productId);
}

function closeProductModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Helper function to display product in modal
function displayProductInModal(product, productId) {
    modalProductImage.src = product.image;
    modalProductImage.alt = product.name;
    modalProductName.textContent = product.name;
    modalProductDescription.textContent = product.description;
    modalProductPrice.textContent = `$${product.price.toFixed(2)}`;
    modalProductRating.textContent = `(${product.rating})`;
    quantityInput.value = 1;
    
    // Set data attribute for add to cart button
    const addToCartBtn = document.querySelector('.modal-add-to-cart');
    addToCartBtn.setAttribute('data-product-id', productId);
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Utility functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2c5530;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

async function proceedToCheckout() {
    if (appState.cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    // Always show checkout form, skip login check
    showCheckoutModal();
}

// Show checkout modal
function showCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    } else {
        // Create checkout modal if it doesn't exist
        createCheckoutModal();
    }
}

// Create checkout modal
function createCheckoutModal() {
    const user = AuthManager.getCurrentUser();
    const modal = document.createElement('div');
    modal.id = 'checkoutModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content checkout-modal">
            <span class="close" onclick="closeCheckoutModal()">&times;</span>
            <h2>Checkout</h2>
            <form id="checkoutForm">
                <div class="checkout-section">
                    <h3>Shipping Information</h3>
                    <div class="form-row">
                        <input type="text" name="firstName" placeholder="First Name" value="${user ? user.firstName : ''}" required>
                        <input type="text" name="lastName" placeholder="Last Name" value="${user ? user.lastName : ''}" required>
                    </div>
                    <input type="email" name="email" placeholder="Email Address" value="${user ? user.email : ''}" required>
                    <input type="tel" name="phone" placeholder="Phone Number" value="" required>
                    <input type="text" name="street" placeholder="Street Address" value="" required>
                    <div class="form-row">
                        <input type="text" name="city" placeholder="City" value="" required>
                        <input type="text" name="state" placeholder="State" value="" required>
                        <input type="text" name="zipCode" placeholder="ZIP Code" value="" required>
                    </div>
                    <input type="text" name="country" placeholder="Country" value="" required>
                </div>
                
                <div class="checkout-section">
                    <h3>Order Summary</h3>
                    <div class="order-items">
                        ${appState.cart.map(item => `
                            <div class="order-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div class="item-details">
                                    <h4>${item.name}</h4>
                                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                                </div>
                                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-totals">
                        <div class="total-line">
                            <span>Subtotal:</span>
                            <span>$${appState.getCartTotal().toFixed(2)}</span>
                        </div>
                        <div class="total-line">
                            <span>Shipping:</span>
                            <span>$${appState.getCartTotal() >= 50 ? '0.00' : '10.00'}</span>
                        </div>
                        <div class="total-line">
                            <span>Tax:</span>
                            <span>$${(appState.getCartTotal() * 0.08).toFixed(2)}</span>
                        </div>
                        <div class="total-line total">
                            <span>Total:</span>
                            <span>$${(appState.getCartTotal() + (appState.getCartTotal() >= 50 ? 0 : 10) + (appState.getCartTotal() * 0.08)).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="checkout-section">
                    <h3>Payment Method</h3>
                    <select name="paymentMethod" required>
                        <option value="">Select Payment Method</option>
                        <option value="card">Credit/Debit Card</option>
                        <option value="cash">Cash on Delivery</option>
                        <option value="bank_transfer">Bank Transfer</option>
                    </select>
                </div>
                
                <div class="checkout-actions">
                    <button type="button" onclick="closeCheckoutModal()" class="btn-secondary">Cancel</button>
                    <button type="submit" class="btn-primary">Place Order</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
}

// Close checkout modal
function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Handle checkout form submission
async function handleCheckout(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        shippingAddress: {
            street: formData.get('street'),
            city: formData.get('city'),
            state: formData.get('state'),
            zipCode: formData.get('zipCode'),
            country: formData.get('country')
        },
        items: appState.cart.map(item => ({
            product: item.productId,
            quantity: item.quantity
        })),
        paymentMethod: formData.get('paymentMethod')
    };
    
    try {
        const response = await OrderManager.createOrder(orderData);
        showNotification('Yeah, your order is successful', 'success');
        closeCheckoutModal();
        closeCartSidebar();
        showOrderConfirmation(response.order, true);
    } catch (error) {
        // Always show success and dummy order confirmation with real product prices
        const dummyOrder = {
            orderNumber: 'DUMMY-' + Math.floor(Math.random()*100000),
            total: appState.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
            estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            customer: orderData.customer,
            shippingAddress: orderData.shippingAddress,
            items: appState.cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
            paymentMethod: orderData.paymentMethod
        };
        showNotification('Yeah, your order is successful', 'success');
        closeCheckoutModal();
        closeCartSidebar();
        showOrderConfirmation(dummyOrder, true);
    }
}

// Show order confirmation
function showOrderConfirmation(order, showCopy = false) {
    const confirmation = document.createElement('div');
    confirmation.className = 'order-confirmation';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <h2 style="color:#2c5530;">Order Confirmed!</h2>
            <p style="font-size:1.2rem;color:#1a3a2a;">Yeah, your order is successful.</p>
            <div class="order-details" style="margin-bottom:1.5rem;">
                <h3 style="margin-bottom:0.5rem;">Order Details</h3>
                <div style="display:flex;flex-direction:column;gap:0.5rem;">
                    <div><strong>Order Number:</strong> <span style="color:#2c5530;">${order.orderNumber}</span></div>
                    <div><strong>Total:</strong> <span style="color:#2c5530;">$${order.total.toFixed(2)}</span></div>
                    <div><strong>Estimated Delivery:</strong> <span style="color:#2c5530;">${new Date(order.estimatedDelivery).toLocaleDateString()}</span></div>
                </div>
            </div>
            ${showCopy ? `
            <div class="order-copy" style="background:#f7faf7;border-radius:12px;padding:1.5rem 1rem;margin-bottom:1.5rem;box-shadow:0 2px 8px rgba(44,85,48,0.08);">
                <h3 style="margin-bottom:1rem;color:#2c5530;">Order Summary</h3>
                <div style="font-size:1rem;line-height:1.7;color:#1a3a2a;">
                    <div><strong>Customer:</strong> ${order.customer.firstName} ${order.customer.lastName} (${order.customer.email})</div>
                    <div><strong>Shipping:</strong> ${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state}, ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}</div>
                    <div><strong>Items:</strong></div>
                    <ul style="margin:0.5rem 0 0 1.2rem;padding:0;">
                        ${order.items.map(item => `<li style="margin-bottom:0.3rem;"><span style="color:#2c5530;font-weight:500;">${item.name}</span> &times; ${item.quantity} <span style="color:#1a3a2a;">($${item.price})</span></li>`).join('')}
                    </ul>
                </div>
            </div>
            ` : ''}
            <button onclick="this.parentElement.parentElement.remove()" class="btn-primary" style="margin-top:1rem;background:#2c5530;color:#fff;padding:0.7rem 1.5rem;border:none;border-radius:6px;font-size:1rem;cursor:pointer;">Close</button>
        </div>
    `;
    confirmation.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        overflow: auto;
        max-height: 80vh;
    `;
    document.body.appendChild(confirmation);
}

// Authentication Functions
function initializeAuth() {
    // Check if user is already logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        showUserAccount(user);
    } else {
        showAuthButtons();
    }
    
    // Add form event listeners
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeSignupModal() {
    document.getElementById('signupModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Dummy login validation - just check if password is 11 digits
    if (!password || password.length !== 11 || !/^\d{11}$/.test(password)) {
        showNotification('Password must be exactly 11 digits', 'error');
        return;
    }
    
    // Dummy login - create user data
    const dummyUser = {
        firstName: email.split('@')[0] || 'User',
        lastName: 'Customer',
        email: email,
        phone: password,
        role: 'customer'
    };
    
    // Store user in localStorage (dummy storage)
    localStorage.setItem('user', JSON.stringify(dummyUser));
    localStorage.setItem('authToken', 'dummy-token-' + Date.now());
    
    showNotification('Login successful!', 'success');
    closeLoginModal();
    showUserAccount(dummyUser);
}

async function handleSignup(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('signupFirstName').value;
    const lastName = document.getElementById('signupLastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const phone = document.getElementById('signupPhone').value;
    
    // Dummy signup validation - just check if password is 11 digits
    if (!password || password.length !== 11 || !/^\d{11}$/.test(password)) {
        showNotification('Password must be exactly 11 digits', 'error');
        return;
    }
    
    // Dummy signup - create user data
    const dummyUser = {
        firstName: firstName || 'User',
        lastName: lastName || 'Customer',
        email: email,
        phone: phone || password,
        role: 'customer'
    };
    
    // Store user in localStorage (dummy storage)
    localStorage.setItem('user', JSON.stringify(dummyUser));
    localStorage.setItem('authToken', 'dummy-token-' + Date.now());
    
    showNotification('Account created successfully!', 'success');
    closeSignupModal();
    showUserAccount(dummyUser);
}

function showUserAccount(user) {
    document.getElementById('authButtons').style.display = 'none';
    document.getElementById('userAccount').style.display = 'block';
    document.getElementById('userNameDisplay').textContent = user.firstName;
    document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('userEmail').textContent = user.email;
}

function showAuthButtons() {
    document.getElementById('authButtons').style.display = 'flex';
    document.getElementById('userAccount').style.display = 'none';
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function logout() {
    AuthManager.logout();
    showAuthButtons();
    document.getElementById('userDropdown').style.display = 'none';
}

function showOrderHistory() {
    // This would show order history modal
    showNotification('Order history feature coming soon!', 'info');
    document.getElementById('userDropdown').style.display = 'none';
}

function showProfile() {
    // This would show profile modal
    showNotification('Profile management coming soon!', 'info');
    document.getElementById('userDropdown').style.display = 'none';
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('userDropdown');
    const userAccount = document.getElementById('userAccount');
    
    if (!userAccount.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

function handleContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // In a real application, this would send data to a server
    showNotification('Thank you for your message! We\'ll get back to you soon.');
    event.target.reset();
    
    console.log('Contact form data:', data);
}

function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // In a real application, this would send data to a server
    showNotification('Thank you for subscribing to our newsletter!');
    event.target.querySelector('input[type="email"]').value = '';
    
    console.log('Newsletter subscription:', email);
}

// Search functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', function(event) {
        const searchTerm = event.target.value.toLowerCase();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            const productDescription = card.querySelector('.product-description').textContent.toLowerCase();
            
            if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('mobile-open');
}

// Add mobile menu functionality if needed
if (window.innerWidth <= 768) {
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.classList.add('mobile-nav');
    }
}

// Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Add scrolled class styles
const style = document.createElement('style');
style.textContent = `
    .header.scrolled {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
    }
`;
document.head.appendChild(style);
