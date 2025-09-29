// Admin Dashboard JavaScript
class AdminDashboard {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentUser = null;
        this.orders = [];
        this.products = [];
        this.customers = [];
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.checkAuth();
    }

    setupEventListeners() {
        // Login form
        document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
            this.handleLogin(e);
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(item.dataset.section);
            });
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Filters
        document.getElementById('orderStatusFilter')?.addEventListener('change', () => {
            this.loadOrders();
        });

        document.getElementById('orderSearch')?.addEventListener('input', () => {
            this.loadOrders();
        });

        document.getElementById('customerRoleFilter')?.addEventListener('change', () => {
            this.loadCustomers();
        });

        document.getElementById('customerSearch')?.addEventListener('input', () => {
            this.loadCustomers();
        });

        // Product form
        document.getElementById('productForm')?.addEventListener('submit', (e) => {
            this.handleProductSubmit(e);
        });

        document.getElementById('addProductBtn')?.addEventListener('click', () => {
            this.openProductForm();
        });
    }

    async checkAuth() {
        const token = localStorage.getItem('authToken');
        if (!token) {
            this.showLogin();
            return;
        }

        try {
            const response = await API.getProfile();
            if (response.role !== 'admin') {
                this.showLogin();
                return;
            }
            this.currentUser = response;
            this.showDashboard();
            await this.loadDashboardData();
        } catch (error) {
            this.showLogin();
        }
    }

    async handleLogin(event) {
        event.preventDefault();
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;

        try {
            const response = await API.login({ email, password });
            if (response.user.role !== 'admin') {
                showNotification('Admin access required', 'error');
                return;
            }
            this.currentUser = response.user;
            this.showDashboard();
            await this.loadDashboardData();
        } catch (error) {
            showNotification('Login failed: ' + error.message, 'error');
        }
    }

    showLogin() {
        document.getElementById('loginForm').style.display = 'flex';
        document.getElementById('adminMain').style.display = 'none';
    }

    showDashboard() {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminMain').style.display = 'block';
    }

    logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        this.currentUser = null;
        this.showLogin();
    }

    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.admin-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(section).classList.add('active');

        this.currentSection = section;

        // Load section data
        switch (section) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'customers':
                this.loadCustomers();
                break;
        }
    }

    async loadDashboardData() {
        try {
            const response = await API.request('/admin/dashboard');
            this.updateDashboardStats(response.overview);
            this.displayRecentOrders(response.recentOrders);
            this.displayLowStockProducts(response.lowStockProducts);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
            showNotification('Error loading dashboard data', 'error');
        }
    }

    updateDashboardStats(stats) {
        document.getElementById('totalProducts').textContent = stats.totalProducts || 0;
        document.getElementById('totalOrders').textContent = stats.totalOrders || 0;
        document.getElementById('totalCustomers').textContent = stats.totalUsers || 0;
        document.getElementById('totalRevenue').textContent = `$${(stats.totalRevenue || 0).toFixed(2)}`;
    }

    displayRecentOrders(orders) {
        const container = document.getElementById('recentOrdersList');
        if (!orders || orders.length === 0) {
            container.innerHTML = '<p>No recent orders</p>';
            return;
        }

        container.innerHTML = orders.map(order => `
            <div class="order-item" onclick="adminDashboard.viewOrderDetails('${order.orderNumber}')">
                <div class="order-info">
                    <h4>${order.orderNumber}</h4>
                    <p>${order.customer.firstName} ${order.customer.lastName}</p>
                    <p>$${order.total.toFixed(2)}</p>
                </div>
                <div class="order-status">
                    <span class="status-badge ${order.status}">${order.status}</span>
                </div>
            </div>
        `).join('');
    }

    displayLowStockProducts(products) {
        const container = document.getElementById('lowStockList');
        if (!products || products.length === 0) {
            container.innerHTML = '<p>No low stock products</p>';
            return;
        }

        container.innerHTML = products.map(product => `
            <div class="product-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>Stock: ${product.stockQuantity}</p>
                </div>
            </div>
        `).join('');
    }

    async loadOrders() {
        try {
            const status = document.getElementById('orderStatusFilter').value;
            const search = document.getElementById('orderSearch').value;
            
            const params = new URLSearchParams();
            if (status) params.append('status', status);
            if (search) params.append('search', search);

            const response = await API.request(`/admin/orders?${params.toString()}`);
            this.orders = response.orders;
            this.displayOrders(response.orders);
        } catch (error) {
            console.error('Error loading orders:', error);
            showNotification('Error loading orders', 'error');
        }
    }

    displayOrders(orders) {
        const container = document.getElementById('ordersTable');
        if (!orders || orders.length === 0) {
            container.innerHTML = '<p>No orders found</p>';
            return;
        }

        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Order #</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(order => `
                        <tr>
                            <td>${order.orderNumber}</td>
                            <td>${order.customer.firstName} ${order.customer.lastName}</td>
                            <td>$${order.total.toFixed(2)}</td>
                            <td>
                                <span class="status-badge ${order.status}">${order.status}</span>
                            </td>
                            <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                            <td>
                                <button onclick="adminDashboard.viewOrderDetails('${order.orderNumber}')" class="btn-small">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button onclick="adminDashboard.updateOrderStatus('${order.orderNumber}')" class="btn-small">
                                    <i class="fas fa-edit"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async viewOrderDetails(orderNumber) {
        try {
            const order = await API.getOrder(orderNumber);
            this.displayOrderDetails(order);
        } catch (error) {
            console.error('Error loading order details:', error);
            showNotification('Error loading order details', 'error');
        }
    }

    displayOrderDetails(order) {
        const modal = document.getElementById('orderDetailsModal');
        const content = document.getElementById('orderDetailsContent');
        
        content.innerHTML = `
            <h2>Order Details - ${order.orderNumber}</h2>
            <div class="order-details">
                <div class="order-section">
                    <h3>Customer Information</h3>
                    <p><strong>Name:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
                    <p><strong>Email:</strong> ${order.customer.email}</p>
                    <p><strong>Phone:</strong> ${order.customer.phone}</p>
                </div>
                
                <div class="order-section">
                    <h3>Shipping Address</h3>
                    <p>${order.shippingAddress.street}</p>
                    <p>${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}</p>
                    <p>${order.shippingAddress.country}</p>
                </div>
                
                <div class="order-section">
                    <h3>Order Items</h3>
                    <div class="order-items">
                        ${order.items.map(item => `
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
                </div>
                
                <div class="order-section">
                    <h3>Order Summary</h3>
                    <div class="order-totals">
                        <div class="total-line">
                            <span>Subtotal:</span>
                            <span>$${order.subtotal.toFixed(2)}</span>
                        </div>
                        <div class="total-line">
                            <span>Shipping:</span>
                            <span>$${order.shippingCost.toFixed(2)}</span>
                        </div>
                        <div class="total-line">
                            <span>Tax:</span>
                            <span>$${order.tax.toFixed(2)}</span>
                        </div>
                        <div class="total-line total">
                            <span>Total:</span>
                            <span>$${order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="order-section">
                    <h3>Status Management</h3>
                    <div class="status-controls">
                        <select id="statusSelect">
                            <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                            <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                            <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                            <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                        <input type="text" id="trackingNumber" placeholder="Tracking Number" value="${order.trackingNumber || ''}">
                        <button onclick="adminDashboard.saveOrderStatus('${order.orderNumber}')" class="btn-primary">Update Status</button>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }

    async saveOrderStatus(orderNumber) {
        const status = document.getElementById('statusSelect').value;
        const trackingNumber = document.getElementById('trackingNumber').value;
        
        try {
            await API.request(`/orders/${orderNumber}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status, trackingNumber })
            });
            
            showNotification('Order status updated successfully', 'success');
            this.loadOrders();
            closeOrderDetailsModal();
        } catch (error) {
            console.error('Error updating order status:', error);
            showNotification('Error updating order status', 'error');
        }
    }

    async loadProducts() {
        try {
            const response = await API.request('/admin/products');
            this.products = response.products;
            this.displayProducts(response.products);
        } catch (error) {
            console.error('Error loading products:', error);
            showNotification('Error loading products', 'error');
        }
    }

    displayProducts(products) {
        const container = document.getElementById('productsTable');
        if (!products || products.length === 0) {
            container.innerHTML = '<p>No products found</p>';
            return;
        }

        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(product => `
                        <tr>
                            <td><img src="${product.image}" alt="${product.name}" class="product-thumb"></td>
                            <td>${product.name}</td>
                            <td>${product.category}</td>
                            <td>$${product.price.toFixed(2)}</td>
                            <td>${product.stockQuantity}</td>
                            <td>
                                <span class="status-badge ${product.inStock ? 'active' : 'inactive'}">
                                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </td>
                            <td>
                                <button onclick="adminDashboard.editProduct('${product._id}')" class="btn-small">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="adminDashboard.deleteProduct('${product._id}')" class="btn-small btn-danger">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    openProductForm(productId = null) {
        const modal = document.getElementById('productFormModal');
        const form = document.getElementById('productForm');
        const title = document.getElementById('productFormTitle');
        
        if (productId) {
            const product = this.products.find(p => p._id === productId);
            if (product) {
                title.textContent = 'Edit Product';
                this.populateProductForm(product);
            }
        } else {
            title.textContent = 'Add Product';
            form.reset();
        }
        
        form.dataset.productId = productId || '';
        modal.style.display = 'block';
    }

    populateProductForm(product) {
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stockQuantity;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productOrigin').value = product.origin;
        document.getElementById('productWeight').value = product.weight;
    }

    async handleProductSubmit(event) {
        event.preventDefault();
        const form = event.target;
        const productId = form.dataset.productId;
        
        const productData = {
            name: document.getElementById('productName').value,
            category: document.getElementById('productCategory').value,
            description: document.getElementById('productDescription').value,
            price: parseFloat(document.getElementById('productPrice').value),
            stockQuantity: parseInt(document.getElementById('productStock').value),
            image: document.getElementById('productImage').value,
            origin: document.getElementById('productOrigin').value,
            weight: document.getElementById('productWeight').value,
            inStock: parseInt(document.getElementById('productStock').value) > 0
        };

        try {
            if (productId) {
                await API.request(`/admin/products/${productId}`, {
                    method: 'PUT',
                    body: JSON.stringify(productData)
                });
                showNotification('Product updated successfully', 'success');
            } else {
                await API.request('/admin/products', {
                    method: 'POST',
                    body: JSON.stringify(productData)
                });
                showNotification('Product created successfully', 'success');
            }
            
            this.loadProducts();
            closeProductFormModal();
        } catch (error) {
            console.error('Error saving product:', error);
            showNotification('Error saving product: ' + error.message, 'error');
        }
    }

    editProduct(productId) {
        this.openProductForm(productId);
    }

    async deleteProduct(productId) {
        if (!confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            await API.request(`/admin/products/${productId}`, {
                method: 'DELETE'
            });
            showNotification('Product deleted successfully', 'success');
            this.loadProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            showNotification('Error deleting product', 'error');
        }
    }

    async loadCustomers() {
        try {
            const role = document.getElementById('customerRoleFilter').value;
            const search = document.getElementById('customerSearch').value;
            
            const params = new URLSearchParams();
            if (role) params.append('role', role);
            if (search) params.append('search', search);

            const response = await API.request(`/admin/customers?${params.toString()}`);
            this.customers = response.users;
            this.displayCustomers(response.users);
        } catch (error) {
            console.error('Error loading customers:', error);
            showNotification('Error loading customers', 'error');
        }
    }

    displayCustomers(customers) {
        const container = document.getElementById('customersTable');
        if (!customers || customers.length === 0) {
            container.innerHTML = '<p>No customers found</p>';
            return;
        }

        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${customers.map(customer => `
                        <tr>
                            <td>${customer.firstName} ${customer.lastName}</td>
                            <td>${customer.email}</td>
                            <td>${customer.phone || 'N/A'}</td>
                            <td>${customer.role}</td>
                            <td>
                                <span class="status-badge ${customer.isActive ? 'active' : 'inactive'}">
                                    ${customer.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </td>
                            <td>
                                <button onclick="adminDashboard.toggleCustomerStatus('${customer._id}', ${customer.isActive})" class="btn-small">
                                    <i class="fas fa-${customer.isActive ? 'ban' : 'check'}"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async toggleCustomerStatus(customerId, currentStatus) {
        try {
            await API.request(`/admin/customers/${customerId}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ isActive: !currentStatus })
            });
            
            showNotification('Customer status updated successfully', 'success');
            this.loadCustomers();
        } catch (error) {
            console.error('Error updating customer status:', error);
            showNotification('Error updating customer status', 'error');
        }
    }
}

// Modal functions
function closeOrderDetailsModal() {
    document.getElementById('orderDetailsModal').style.display = 'none';
}

function closeProductFormModal() {
    document.getElementById('productFormModal').style.display = 'none';
}

// Initialize admin dashboard
const adminDashboard = new AdminDashboard();

