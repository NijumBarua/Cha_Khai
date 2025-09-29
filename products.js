// Extended product data for products page
const extendedProducts = {
    'black-tea': {
        name: 'Premium Black Tea',
        description: 'Rich and full-bodied black tea leaves with a robust flavor profile. Perfect for morning tea or afternoon pick-me-up.',
        price: 24.99,
        originalPrice: 29.99,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'black',
        origin: 'Assam, India',
        brewingTime: '3-5 minutes',
        temperature: '95-100°C',
        inStock: true,
        weight: '100g'
    },
    'green-tea': {
        name: 'Organic Green Tea',
        description: 'Fresh and antioxidant-rich green tea with delicate flavors and numerous health benefits.',
        price: 19.99,
        originalPrice: null,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'green',
        origin: 'Japan',
        brewingTime: '2-3 minutes',
        temperature: '70-80°C',
        inStock: true,
        weight: '100g'
    },
    'oolong-tea': {
        name: 'Traditional Oolong Tea',
        description: 'Semi-fermented tea with complex flavors that bridge the gap between green and black tea.',
        price: 34.99,
        originalPrice: null,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'oolong',
        origin: 'Taiwan',
        brewingTime: '3-4 minutes',
        temperature: '85-95°C',
        inStock: true,
        weight: '100g'
    },
    'white-tea': {
        name: 'Delicate White Tea',
        description: 'Subtle and delicate white tea leaves with a light, refreshing taste and minimal processing.',
        price: 27.99,
        originalPrice: null,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'white',
        origin: 'Fujian, China',
        brewingTime: '4-6 minutes',
        temperature: '80-85°C',
        inStock: true,
        weight: '100g'
    },
    'earl-grey': {
        name: 'Earl Grey Tea',
        description: 'Classic black tea with bergamot oil, creating a distinctive and aromatic blend.',
        price: 22.99,
        originalPrice: null,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'black',
        origin: 'England',
        brewingTime: '3-4 minutes',
        temperature: '95-100°C',
        inStock: true,
        weight: '100g'
    },
    'jasmine-tea': {
        name: 'Jasmine Green Tea',
        description: 'Fragrant green tea scented with jasmine flowers for a delicate and floral taste.',
        price: 26.99,
        originalPrice: null,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'green',
        origin: 'China',
        brewingTime: '2-3 minutes',
        temperature: '75-85°C',
        inStock: true,
        weight: '100g'
    },
    'chamomile': {
        name: 'Chamomile Herbal Tea',
        description: 'Soothing herbal tea made from chamomile flowers, perfect for relaxation.',
        price: 18.99,
        originalPrice: null,
        rating: 4.4,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'herbal',
        origin: 'Egypt',
        brewingTime: '5-7 minutes',
        temperature: '95-100°C',
        inStock: true,
        weight: '100g'
    },
    'rooibos': {
        name: 'Rooibos Red Tea',
        description: 'Caffeine-free herbal tea from South Africa with a naturally sweet and nutty flavor.',
        price: 21.99,
        originalPrice: null,
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'herbal',
        origin: 'South Africa',
        brewingTime: '5-6 minutes',
        temperature: '95-100°C',
        inStock: true,
        weight: '100g'
    },
    'pu-erh': {
        name: 'Aged Pu-erh Tea',
        description: 'Fermented dark tea with earthy flavors and complex aging characteristics.',
        price: 45.99,
        originalPrice: null,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'black',
        origin: 'Yunnan, China',
        brewingTime: '3-5 minutes',
        temperature: '95-100°C',
        inStock: false,
        weight: '100g'
    },
    'matcha': {
        name: 'Premium Matcha Powder',
        description: 'Finely ground green tea powder with vibrant color and rich umami flavor.',
        price: 39.99,
        originalPrice: null,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        category: 'green',
        origin: 'Japan',
        brewingTime: '1-2 minutes',
        temperature: '70-80°C',
        inStock: true,
        weight: '50g'
    }
};

// Track packs for each product
const productPacks = {};
Object.keys(extendedProducts).forEach(pid => {
    productPacks[pid] = 10;
});

// Filter and pagination state
let currentFilter = 'all';
let currentPriceFilter = 'all';
let currentSort = 'name';
let currentView = 'grid';
let currentPage = 1;
const itemsPerPage = 9;

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
});

function initializeProductsPage() {
    // Add page header styles
    addPageHeaderStyles();
    
    // Load products
    loadProducts();
    
    // Initialize filters
    initializeFilters();
    
    // Initialize view toggle
    initializeViewToggle();
    
    // Initialize pagination
    initializePagination();
}

function addPageHeaderStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .page-header {
            background: linear-gradient(135deg, #2c5530 0%, #4a7c59 100%);
            color: white;
            padding: 120px 0 80px;
            text-align: center;
        }
        
        .page-header h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .page-header p {
            font-size: 1.2rem;
            opacity: 0.9;
        }
        
        .filter-section {
            background: #fff;
            padding: 2rem 0;
            border-bottom: 1px solid #eee;
        }
        
        .filter-controls {
            display: flex;
            align-items: center;
            gap: 2rem;
            flex-wrap: wrap;
        }
        
        .filter-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .filter-group label {
            font-weight: 600;
            color: #333;
        }
        
        .filter-group select {
            padding: 0.5rem 1rem;
            border: 1px solid #ddd;
            border-radius: 5px;
            outline: none;
            background: #fff;
        }
        
        .view-toggle {
            display: flex;
            gap: 0.5rem;
            margin-left: auto;
        }
        
        .view-btn {
            padding: 0.5rem;
            border: 1px solid #ddd;
            background: #fff;
            cursor: pointer;
            border-radius: 5px;
            transition: all 0.3s ease;
        }
        
        .view-btn.active {
            background: #2c5530;
            color: #fff;
            border-color: #2c5530;
        }
        
        .products-section {
            padding: 3rem 0;
            background: #f8f9fa;
        }
        
        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .products-grid.list-view {
            grid-template-columns: 1fr;
        }
        
        .products-grid.list-view .product-card {
            display: flex;
            flex-direction: row;
            align-items: center;
        }
        
        .products-grid.list-view .product-image {
            width: 200px;
            height: 150px;
            flex-shrink: 0;
        }
        
        .products-grid.list-view .product-info {
            flex: 1;
            padding: 1.5rem;
        }
        
        .pagination {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1rem;
        }
        
        .page-btn {
            padding: 0.5rem 1rem;
            border: 1px solid #ddd;
            background: #fff;
            cursor: pointer;
            border-radius: 5px;
            transition: all 0.3s ease;
        }
        
        .page-btn:hover:not(:disabled) {
            background: #2c5530;
            color: #fff;
            border-color: #2c5530;
        }
        
        .page-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .page-info {
            color: #666;
        }
        
        .out-of-stock {
            opacity: 0.6;
            position: relative;
        }
        
        .out-of-stock::after {
            content: 'Out of Stock';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            font-weight: bold;
        }
        
        .nav a.active {
            color: #2c5530;
            font-weight: 600;
        }
    `;
    document.head.appendChild(style);
}

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = getFilteredProducts();
    const paginatedProducts = getPaginatedProducts(filteredProducts);
    
    productsGrid.innerHTML = '';
    
    if (paginatedProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1; padding: 3rem;">No products found matching your criteria.</p>';
        return;
    }
    
    paginatedProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    updatePagination(filteredProducts.length);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = `product-card ${!product.inStock ? 'out-of-stock' : ''}`;
    
    const originalPriceHtml = product.originalPrice ? 
        `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : '';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-overlay">
                <button class="quick-view" data-product="${product.id}">Quick View</button>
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
            <div class="packs-left" style="margin:0.7rem 0 0.5rem 0;font-size:1.1rem;color:#2c5530;font-weight:600;background:#f7faf7;padding:0.3rem 0.7rem;border-radius:6px;">Packs left: <span id="packs-${product.id}">${productPacks[product.id]}</span></div>
            <button class="add-to-cart" data-product="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
        </div>
    `;
    
    return card;
}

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

function getFilteredProducts() {
    let filtered = Object.entries(extendedProducts).map(([id, product]) => ({
        id,
        ...product
    }));
    
    // Category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(product => product.category === currentFilter);
    }
    
    // Price filter
    if (currentPriceFilter !== 'all') {
        const [min, max] = currentPriceFilter.split('-').map(Number);
        filtered = filtered.filter(product => {
            if (max) {
                return product.price >= min && product.price <= max;
            } else {
                return product.price >= min;
            }
        });
    }
    
    // Sort
    filtered.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });
    
    return filtered;
}

function getPaginatedProducts(products) {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return products.slice(startIndex, endIndex);
}

function updatePagination(totalProducts) {
    const totalPages = Math.ceil(totalProducts / itemsPerPage);
    const currentPageElement = document.getElementById('currentPage');
    const totalPagesElement = document.getElementById('totalPages');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    currentPageElement.textContent = currentPage;
    totalPagesElement.textContent = totalPages;
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

function initializeFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    categoryFilter.addEventListener('change', function() {
        currentFilter = this.value;
        currentPage = 1;
        loadProducts();
    });
    
    priceFilter.addEventListener('change', function() {
        currentPriceFilter = this.value;
        currentPage = 1;
        loadProducts();
    });
    
    sortFilter.addEventListener('change', function() {
        currentSort = this.value;
        currentPage = 1;
        loadProducts();
    });
}

function initializeViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const productsGrid = document.getElementById('productsGrid');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentView = this.dataset.view;
            
            if (currentView === 'list') {
                productsGrid.classList.add('list-view');
            } else {
                productsGrid.classList.remove('list-view');
            }
        });
    });
}

function initializePagination() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            loadProducts();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        const totalProducts = getFilteredProducts().length;
        const totalPages = Math.ceil(totalProducts / itemsPerPage);
        
        if (currentPage < totalPages) {
            currentPage++;
            loadProducts();
        }
    });
}

// Decrease packs when ordered
productsGrid.addEventListener('click', function(event) {
    if (event.target.classList.contains('add-to-cart')) {
        const pid = event.target.getAttribute('data-product');
        if (productPacks[pid] > 0) {
            productPacks[pid]--;
            loadProducts();
        }
    }
});

// Override the products object in the main script
if (typeof products !== 'undefined') {
    Object.assign(products, extendedProducts);
}
