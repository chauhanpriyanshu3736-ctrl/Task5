// E-commerce Web Application JavaScript
// Optimized for performance and cross-browser compatibility

// Global Variables
let products = [];
let cart = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 8;

// Product Database (In real app, this would come from an API)
const productDatabase = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 999,
        category: "smartphones",
        description: "Latest iPhone with advanced camera system and powerful A17 Pro chip.",
        image: "📱",
        rating: 4.8,
        reviews: 2847,
        specs: {
            "Display": "6.1-inch Super Retina XDR",
            "Processor": "A17 Pro chip",
            "Storage": "128GB",
            "Camera": "48MP Main + 12MP Ultra Wide",
            "Battery": "Up to 23 hours video playback"
        }
    },
    {
        id: 2,
        name: "MacBook Air M3",
        price: 1299,
        category: "laptops",
        description: "Incredibly thin and light laptop with M3 chip for exceptional performance.",
        image: "💻",
        rating: 4.7,
        reviews: 1923,
        specs: {
            "Display": "13.6-inch Liquid Retina",
            "Processor": "Apple M3 8-core CPU",
            "Memory": "8GB unified memory",
            "Storage": "256GB SSD",
            "Battery": "Up to 18 hours"
        }
    },
    {
        id: 3,
        name: "AirPods Pro 2",
        price: 249,
        category: "accessories",
        description: "Active noise cancelling earbuds with spatial audio and adaptive transparency.",
        image: "🎧",
        rating: 4.6,
        reviews: 5672,
        specs: {
            "Driver": "Custom high-dynamic range",
            "Chip": "H2 chip",
            "Battery": "6 hours (30 hours with case)",
            "Features": "Active Noise Cancellation",
            "Connectivity": "Bluetooth 5.3"
        }
    },
    {
        id: 4,
        name: "iPad Pro 12.9\"",
        price: 1099,
        category: "tablets",
        description: "Most advanced iPad with M2 chip and stunning Liquid Retina XDR display.",
        image: "📟",
        rating: 4.9,
        reviews: 1456,
        specs: {
            "Display": "12.9-inch Liquid Retina XDR",
            "Processor": "Apple M2 8-core CPU",
            "Storage": "128GB",
            "Camera": "12MP Wide + 10MP Ultra Wide",
            "Connectivity": "Wi-Fi 6E + 5G option"
        }
    },
    {
        id: 5,
        name: "PlayStation 5",
        price: 499,
        category: "gaming",
        description: "Next-gen gaming console with ultra-high speed SSD and ray tracing.",
        image: "🎮",
        rating: 4.5,
        reviews: 8932,
        specs: {
            "CPU": "AMD Zen 2 8-core",
            "GPU": "AMD RDNA 2",
            "Memory": "16GB GDDR6",
            "Storage": "825GB SSD",
            "Resolution": "Up to 8K"
        }
    },
    {
        id: 6,
        name: "Samsung Galaxy S24 Ultra",
        price: 1199,
        category: "smartphones",
        description: "Premium Android smartphone with S Pen and professional-grade cameras.",
        image: "📱",
        rating: 4.7,
        reviews: 3421,
        specs: {
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Processor": "Snapdragon 8 Gen 3",
            "Memory": "12GB RAM",
            "Storage": "256GB",
            "Camera": "200MP Main + 50MP Periscope"
        }
    },
    {
        id: 7,
        name: "Dell XPS 13",
        price: 899,
        category: "laptops",
        description: "Ultra-portable laptop with InfinityEdge display and long battery life.",
        image: "💻",
        rating: 4.4,
        reviews: 2156,
        specs: {
            "Display": "13.4-inch FHD+",
            "Processor": "Intel Core i5-1340P",
            "Memory": "8GB LPDDR5",
            "Storage": "512GB SSD",
            "Graphics": "Intel Iris Xe"
        }
    },
    {
        id: 8,
        name: "Magic Mouse",
        price: 79,
        category: "accessories",
        description: "Wireless mouse with Multi-Touch surface and rechargeable battery.",
        image: "🖱️",
        rating: 4.2,
        reviews: 892,
        specs: {
            "Connectivity": "Bluetooth + USB-C",
            "Battery": "Rechargeable lithium-ion",
            "Compatibility": "Mac + iPad",
            "Features": "Multi-Touch surface",
            "Weight": "99 grams"
        }
    },
    {
        id: 9,
        name: "Nintendo Switch OLED",
        price: 349,
        category: "gaming",
        description: "Hybrid gaming console with vibrant OLED screen for handheld play.",
        image: "🎮",
        rating: 4.6,
        reviews: 7234,
        specs: {
            "Display": "7-inch OLED touchscreen",
            "Resolution": "1280x720 handheld",
            "Storage": "64GB internal",
            "Battery": "4.5-9 hours",
            "Connectivity": "Wi-Fi + Bluetooth 4.1"
        }
    },
    {
        id: 10,
        name: "Apple Watch Series 9",
        price: 399,
        category: "accessories",
        description: "Advanced smartwatch with health monitoring and fitness tracking.",
        image: "⌚",
        rating: 4.8,
        reviews: 4567,
        specs: {
            "Display": "45mm Retina LTPO OLED",
            "Processor": "S9 SiP",
            "Storage": "64GB",
            "Battery": "Up to 18 hours",
            "Features": "ECG, Blood Oxygen, GPS"
        }
    },
    {
        id: 11,
        name: "Surface Laptop 5",
        price: 1299,
        category: "laptops",
        description: "Sleek Windows laptop with touchscreen and premium Alcantara keyboard.",
        image: "💻",
        rating: 4.3,
        reviews: 1678,
        specs: {
            "Display": "13.5-inch PixelSense touchscreen",
            "Processor": "Intel Core i7-1255U",
            "Memory": "16GB LPDDR5x",
            "Storage": "512GB SSD",
            "Graphics": "Intel Iris Xe"
        }
    },
    {
        id: 12,
        name: "Sony WH-1000XM5",
        price: 349,
        category: "accessories",
        description: "Industry-leading noise canceling wireless headphones with 30-hour battery.",
        image: "🎧",
        rating: 4.7,
        reviews: 3456,
        specs: {
            "Driver": "30mm dynamic drivers",
            "Battery": "30 hours with ANC",
            "Charging": "Quick charge (3 min = 3 hours)",
            "Features": "Adaptive Sound Control",
            "Weight": "250g"
        }
    }
];

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Lazy Loading for Images (simulated)
function lazyLoadImages() {
    const images = document.querySelectorAll('.product-image, .product-detail-image');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.remove('lazy-loading');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageEl = document.getElementById('notification-message');
    
    messageEl.textContent = message;
    notification.className = `notification ${type} show`;
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showNotification('Item removed from cart', 'warning');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity = Math.max(1, item.quantity + change);
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
    showNotification('Cart cleared', 'warning');
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '0.00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Product Display Functions
function createProductCard(product, isFeatured = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image lazy-loading">${product.image}</div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn btn-outline" onclick="showProductDetails(${product.id})">Details</button>
            </div>
        </div>
    `;
    
    // Add click event for product details
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            showProductDetails(product.id);
        }
    });
    
    return card;
}

function displayProducts() {
    const grid = document.getElementById('products-grid');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    // Calculate products to show
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    // Clear grid and add products
    grid.innerHTML = '';
    productsToShow.forEach(product => {
        grid.appendChild(createProductCard(product));
    });
    
    // Update load more button
    if (endIndex >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
    
    // Lazy load images
    setTimeout(lazyLoadImages, 100);
}

function displayFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products');
    const featured = products.slice(0, 4); // Show first 4 as featured
    
    featuredGrid.innerHTML = '';
    featured.forEach(product => {
        featuredGrid.appendChild(createProductCard(product, true));
    });
}

// Filter and Search Functions
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter').value;
    const priceFilter = document.getElementById('price-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    filteredProducts = products.filter(product => {
        // Category filter
        if (categoryFilter !== 'all' && product.category !== categoryFilter) {
            return false;
        }
        
        // Price filter
        if (priceFilter !== 'all') {
            const [min, max] = priceFilter.split('-').map(p => p.replace('+', ''));
            const minPrice = parseInt(min);
            const maxPrice = max ? parseInt(max) : Infinity;
            
            if (product.price < minPrice || product.price > maxPrice) {
                return false;
            }
        }
        
        // Search filter
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm) && 
            !product.description.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        return true;
    });
    
    // Reset pagination
    currentPage = 1;
    displayProducts();
}

function sortProducts() {
    const sortValue = document.getElementById('sort-filter').value;
    
    switch (sortValue) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    currentPage = 1;
    displayProducts();
}

// Product Details Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('product-modal-title');
    const body = document.getElementById('product-modal-body');
    
    title.textContent = product.name;
    body.innerHTML = `
        <div class="product-details">
            <div class="product-detail-image">${product.image}</div>
            <div class="product-detail-info">
                <h3>${product.name}</h3>
                <div class="product-detail-price">$${product.price}</div>
                <div class="product-detail-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                </div>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-specs">
                    <h4>Specifications</h4>
                    ${Object.entries(product.specs).map(([key, value]) => 
                        `<div class="spec-item">
                            <span><strong>${key}:</strong></span>
                            <span>${value}</span>
                        </div>`
                    ).join('')}
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal('product-modal')">Add to Cart</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Modal Functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigation Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Performance Optimization Functions
function optimizeImages() {
    // Simulate image optimization by adding loading states
    const images = document.querySelectorAll('.product-image, .product-detail-image');
    images.forEach(img => {
        img.classList.add('lazy-loading');
        // Simulate loading time
        setTimeout(() => {
            img.classList.remove('lazy-loading');
        }, Math.random() * 1000 + 500);
    });
}

function preloadCriticalResources() {
    // Preload next page of products
    const nextPageProducts = products.slice(currentPage * productsPerPage, (currentPage + 1) * productsPerPage);
    nextPageProducts.forEach(product => {
        // Simulate preloading product data
        console.log(`Preloading: ${product.name}`);
    });
}

// Search Functionality
function handleSearch() {
    filterProducts();
    if (document.getElementById('search-input').value) {
        scrollToSection('products');
    }
}

const debouncedSearch = debounce(handleSearch, 300);

// Form Handling
function handleContactForm(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    // Simulate form submission
    showNotification('Message sent successfully! We\'ll get back to you soon.');
    form.reset();
}

// Checkout Function
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    // Simulate checkout process
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Checkout initiated for ${total.toFixed(2)}. Redirecting to payment...`);
    
    // Clear cart after successful checkout
    setTimeout(() => {
        clearCart();
        closeModal('cart-modal');
    }, 2000);
}

// Initialize Application
function initializeApp() {
    // Copy products from database
    products = [...productDatabase];
    filteredProducts = [...products];
    
    // Display initial products
    displayProducts();
    displayFeaturedProducts();
    
    // Set up event listeners
    setupEventListeners();
    
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);
    
    // Initialize performance optimizations
    optimizeImages();
    preloadCriticalResources();
}

function setupEventListeners() {
    // Navigation toggle
    document.getElementById('nav-toggle').addEventListener('click', toggleMobileMenu);
    
    // Search functionality
    document.getElementById('search-input').addEventListener('input', debouncedSearch);
    document.getElementById('search-btn').addEventListener('click', handleSearch);
    
    // Filter controls
    document.getElementById('category-filter').addEventListener('change', filterProducts);
    document.getElementById('price-filter').addEventListener('change', filterProducts);
    document.getElementById('sort-filter').addEventListener('change', sortProducts);
    
    // Load more products
    document.getElementById('load-more-btn').addEventListener('click', () => {
        currentPage++;
        displayProducts();
    });
    
    // Cart functionality
    document.getElementById('cart-btn').addEventListener('click', () => {
        document.getElementById('cart-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    document.getElementById('close-cart').addEventListener('click', () => {
        closeModal('cart-modal');
    });
    
    document.getElementById('clear-cart').addEventListener('click', clearCart);
    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);
    
    // Product modal
    document.getElementById('close-product').addEventListener('click', () => {
        closeModal('product-modal');
    });
    
    // Contact form
    document.getElementById('contact-form').addEventListener('submit', handleContactForm);
    
    // Notification close
    document.getElementById('notification-close').addEventListener('click', () => {
        document.getElementById('notification').classList.remove('show');
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu if open
            document.getElementById('nav-menu').classList.remove('active');
        });
    });
    
    // Throttled scroll event for performance
    const throttledScroll = throttle(() => {
        // Add scroll-based animations or effects here
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        
        if (scrolled > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
    }, 16);
    
    window.addEventListener('scroll', throttledScroll);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // ESC to close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        // Enter to search
        if (e.key === 'Enter' && document.activeElement === document.getElementById('search-input')) {
            handleSearch();
        }
    });
}

// Performance Monitoring
function monitorPerformance() {
    // Measure page load time
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        
        // Log performance metrics
        if ('performance' in window && 'navigation' in performance) {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Performance Metrics:', {
                'DNS Lookup': perfData.domainLookupEnd - perfData.domainLookupStart,
                'TCP Connection': perfData.connectEnd - perfData.connectStart,
                'Request/Response': perfData.responseEnd - perfData.requestStart,
                'DOM Content Loaded': perfData.domContentLoadedEventEnd - perfData.navigationStart,
                'Load Complete': perfData.loadEventEnd - perfData.navigationStart
            });
        }
    });
}

// Cross-browser Compatibility Checks
function checkBrowserCompatibility() {
    const features = {
        'IntersectionObserver': 'IntersectionObserver' in window,
        'CSS Grid': CSS.supports('display', 'grid'),
        'CSS Custom Properties': CSS.supports('color', 'var(--test)'),
        'Fetch API': 'fetch' in window,
        'Local Storage': 'localStorage' in window,
        'Service Worker': 'serviceWorker' in navigator
    };
    
    console.log('Browser Compatibility:', features);
    
    // Fallbacks for older browsers
    if (!features['CSS Grid']) {
        document.body.classList.add('no-grid-support');
        console.warn('CSS Grid not supported, using flexbox fallback');
    }
    
    if (!features['IntersectionObserver']) {
        console.warn('IntersectionObserver not supported, disabling lazy loading');
    }
}

// Error Handling
function handleError(error, context) {
    console.error(`Error in ${context}:`, error);
    showNotification('Something went wrong. Please try again.', 'error');
}

// Service Worker Registration (for PWA features)
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    }
}

// Animation Utilities
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.product-card, .feature-item').forEach(el => {
        observer.observe(el);
    });
}

// Touch/Swipe Support for Mobile
function setupTouchSupport() {
    let startX, startY, distX, distY;
    const threshold = 100;
    
    document.addEventListener('touchstart', (e) => {
        const touch = e.changedTouches[0];
        startX = touch.pageX;
        startY = touch.pageY;
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
        if (!startX || !startY) return;
        
        const touch = e.changedTouches[0];
        distX = touch.pageX - startX;
        distY = touch.pageY - startY;
        
        // Swipe left to open cart (if on products page)
        if (Math.abs(distX) > threshold && Math.abs(distY) < threshold) {
            if (distX < 0 && window.pageYOffset > 500) {
                document.getElementById('cart-modal').classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
        
        startX = startY = null;
    }, { passive: true });
}

// Load More Products
function loadMoreProducts() {
    currentPage++;
    displayProducts();
    
    // Smooth scroll to new products
    setTimeout(() => {
        const newProducts = document.querySelectorAll('.product-card');
        if (newProducts.length > 0) {
            const lastProduct = newProducts[Math.min((currentPage - 1) * productsPerPage, newProducts.length - 1)];
            lastProduct.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
}

// Analytics and Tracking (simulated)
function trackEvent(eventName, eventData) {
    console.log(`Analytics Event: ${eventName}`, eventData);
    // In a real app, this would send data to analytics service
}

function trackProductView(productId) {
    const product = products.find(p => p.id === productId);
    trackEvent('product_view', {
        product_id: productId,
        product_name: product?.name,
        category: product?.category
    });
}

function trackAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    trackEvent('add_to_cart', {
        product_id: productId,
        product_name: product?.name,
        price: product?.price
    });
}

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', () => {
    try {
        checkBrowserCompatibility();
        initializeApp();
        monitorPerformance();
        animateOnScroll();
        setupTouchSupport();
        
        // Override addToCart to include tracking
        const originalAddToCart = window.addToCart;
        window.addToCart = function(productId) {
            trackAddToCart(productId);
            return originalAddToCart(productId);
        };
        
        // Override showProductDetails to include tracking
        const originalShowProductDetails = window.showProductDetails;
        window.showProductDetails = function(productId) {
            trackProductView(productId);
            return originalShowProductDetails(productId);
        };
        
    } catch (error) {
        handleError(error, 'App Initialization');
    }
});

// Window Load Event
window.addEventListener('load', () => {
    // All resources loaded, optimize further
    setTimeout(() => {
        // Remove loading states
        document.querySelectorAll('.lazy-loading').forEach(el => {
            el.classList.remove('lazy-loading');
        });
    }, 2000);
});

// Error Event Handling
window.addEventListener('error', (e) => {
    handleError(e.error, 'Global Error Handler');
});

// Unhandled Promise Rejection
window.addEventListener('unhandledrejection', (e) => {
    handleError(e.reason, 'Unhandled Promise Rejection');
    e.preventDefault();
});

// Offline/Online Detection
window.addEventListener('online', () => {
    showNotification('Connection restored!', 'success');
});

window.addEventListener('offline', () => {
    showNotification('You are offline. Some features may be limited.', 'warning');
});

// Memory Management
function cleanupResources() {
    // Clean up any intervals, timeouts, or event listeners when needed
    // This would be called when navigating away from the page
}

window.addEventListener('beforeunload', cleanupResources);

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.showProductDetails = showProductDetails;
window.closeModal = closeModal;
window.scrollToSection = scrollToSection;
window.loadMoreProducts = loadMoreProducts;

// Browser-specific optimizations
if (navigator.userAgent.includes('Safari') && !navigator.userAgent.includes('Chrome')) {
    // Safari-specific optimizations
    document.body.classList.add('safari-browser');
}

if (navigator.userAgent.includes('Firefox')) {
    // Firefox-specific optimizations
    document.body.classList.add('firefox-browser');
}

// Touch device detection
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.body.classList.add('touch-device');
}

// Reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduced-motion');
}