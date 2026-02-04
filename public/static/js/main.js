/**
 * Vedha Jewels - Premium E-Commerce JavaScript
 * Main JavaScript File
 * =============================================
 */

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentHeroSlide = 1;
let heroInterval;
let arrivalsPosition = 0;

// ============================================
// PRELOADER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Hide preloader after page loads
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 1000);
    }
    
    // Initialize all components
    initNavbar();
    initBackToTop();
    initScrollAnimations();
});

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

// ============================================
// HERO CAROUSEL
// ============================================
function initHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    
    if (!slides.length) return;
    
    // Change slide function
    function changeSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index - 1].classList.add('active');
        dots[index - 1].classList.add('active');
        currentHeroSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        const next = currentHeroSlide >= slides.length ? 1 : currentHeroSlide + 1;
        changeSlide(next);
    }
    
    // Previous slide
    function prevSlide() {
        const prev = currentHeroSlide <= 1 ? slides.length : currentHeroSlide - 1;
        changeSlide(prev);
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideNum = parseInt(dot.dataset.slide);
            changeSlide(slideNum);
        });
    });
    
    // Auto-play
    heroInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => clearInterval(heroInterval));
        heroSection.addEventListener('mouseleave', () => {
            heroInterval = setInterval(nextSlide, 5000);
        });
    }
}

// ============================================
// ARRIVALS CAROUSEL
// ============================================
function initArrivalsCarousel() {
    const track = document.getElementById('arrivalsTrack');
    const prevBtn = document.getElementById('arrivalsPrev');
    const nextBtn = document.getElementById('arrivalsNext');
    
    if (!track) return;
    
    const cards = track.querySelectorAll('.arrival-card');
    if (!cards.length) return;
    
    let cardWidth = cards[0].offsetWidth + 30; // card + gap
    let visibleCards = getVisibleCards();
    let maxPosition = cards.length - visibleCards;
    
    function getVisibleCards() {
        const width = window.innerWidth;
        if (width <= 768) return 1;
        if (width <= 1024) return 2;
        return 4;
    }
    
    function updateCarousel() {
        track.style.transform = `translateX(-${arrivalsPosition * cardWidth}px)`;
    }
    
    function nextSlide() {
        if (arrivalsPosition < maxPosition) {
            arrivalsPosition++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (arrivalsPosition > 0) {
            arrivalsPosition--;
            updateCarousel();
        }
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // Update on resize
    window.addEventListener('resize', () => {
        cardWidth = cards[0].offsetWidth + 30;
        visibleCards = getVisibleCards();
        maxPosition = Math.max(0, cards.length - visibleCards);
        arrivalsPosition = Math.min(arrivalsPosition, maxPosition);
        updateCarousel();
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    if (!elements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check',
        error: 'fa-times',
        warning: 'fa-exclamation'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInLeft 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// CART FUNCTIONS
// ============================================
function addToCart(productId, quantity = 1) {
    fetch('/api/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            product_id: productId,
            quantity: quantity
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            updateCartBadge(data.cart_count);
            showToast('Added to cart successfully!', 'success');
        } else {
            showToast('Error adding to cart', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showToast('Error adding to cart', 'error');
    });
}

function updateCartBadge(count) {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = count;
        badge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            badge.style.transform = 'scale(1)';
        }, 200);
    }
}

// ============================================
// WISHLIST FUNCTIONS
// ============================================
function toggleWishlist(productId) {
    fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            product_id: productId
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Update UI
            const wishlistBtn = document.getElementById('wishlistBtn');
            if (wishlistBtn) {
                const icon = wishlistBtn.querySelector('i');
                const text = wishlistBtn.querySelector('span');
                
                if (data.in_wishlist) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    text.textContent = 'In Wishlist';
                    wishlistBtn.classList.add('active');
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    text.textContent = 'Add to Wishlist';
                    wishlistBtn.classList.remove('active');
                }
            }
            
            // Update all wishlist buttons for this product
            document.querySelectorAll(`.wishlist-btn`).forEach(btn => {
                const icon = btn.querySelector('i');
                if (btn.onclick && btn.onclick.toString().includes(productId)) {
                    if (data.in_wishlist) {
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                        btn.classList.add('active');
                    } else {
                        icon.classList.remove('fas');
                        icon.classList.add('far');
                        btn.classList.remove('active');
                    }
                }
            });
            
            const message = data.in_wishlist ? 'Added to wishlist!' : 'Removed from wishlist';
            showToast(message, 'success');
            
            // Reload page if on wishlist page
            if (window.location.pathname === '/wishlist' && !data.in_wishlist) {
                setTimeout(() => location.reload(), 500);
            }
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showToast('Error updating wishlist', 'error');
    });
}

// ============================================
// PRODUCTS PAGE FUNCTIONS
// ============================================
function initProductsPage() {
    initFilters();
    initViewToggle();
    initPriceRange();
}

function initFilters() {
    const filterToggle = document.getElementById('filterToggle');
    const filtersSidebar = document.getElementById('filtersSidebar');
    const filtersClose = document.getElementById('filtersClose');
    
    if (filterToggle && filtersSidebar) {
        filterToggle.addEventListener('click', () => {
            filtersSidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (filtersClose && filtersSidebar) {
        filtersClose.addEventListener('click', () => {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (filtersSidebar && 
            filtersSidebar.classList.contains('active') && 
            !filtersSidebar.contains(e.target) && 
            !filterToggle.contains(e.target)) {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-toggle .view-btn');
    const productsGrid = document.getElementById('productsGrid');
    
    if (!viewBtns.length || !productsGrid) return;
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.dataset.view === 'list') {
                productsGrid.classList.add('list-view');
            } else {
                productsGrid.classList.remove('list-view');
            }
        });
    });
}

function initPriceRange() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', () => {
            const value = parseInt(priceRange.value).toLocaleString('en-IN');
            priceValue.textContent = `₹${value}`;
        });
    }
}

function sortProducts() {
    const sortSelect = document.getElementById('sortSelect');
    const productsGrid = document.getElementById('productsGrid');
    
    if (!sortSelect || !productsGrid || typeof allProducts === 'undefined') return;
    
    const sortValue = sortSelect.value;
    let sortedProducts = [...allProducts];
    
    switch (sortValue) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            sortedProducts.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
            break;
        case 'featured':
        default:
            sortedProducts.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            break;
    }
    
    renderProducts(sortedProducts);
}

function applyQuickFilter() {
    const filterNew = document.getElementById('filterNew');
    const filterTrending = document.getElementById('filterTrending');
    const filterFeatured = document.getElementById('filterFeatured');
    
    if (typeof allProducts === 'undefined') return;
    
    let filteredProducts = [...allProducts];
    
    if (filterNew && filterNew.checked) {
        filteredProducts = filteredProducts.filter(p => p.is_new);
    }
    
    if (filterTrending && filterTrending.checked) {
        filteredProducts = filteredProducts.filter(p => p.trending);
    }
    
    if (filterFeatured && filterFeatured.checked) {
        filteredProducts = filteredProducts.filter(p => p.featured);
    }
    
    renderProducts(filteredProducts);
    updateProductsCount(filteredProducts.length);
}

function clearFilters() {
    // Reset checkboxes
    const checkboxes = document.querySelectorAll('.quick-filters input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    
    // Reset price range
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    if (priceRange) priceRange.value = 100000;
    if (priceValue) priceValue.textContent = '₹1,00,000';
    
    // Reset sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'featured';
    
    // Clear search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    
    // Redirect to products page without filters
    window.location.href = '/products';
}

function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1/-1;">
                <div class="no-products-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No Products Found</h3>
                <p>Try adjusting your filters or search criteria.</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" 
             data-id="${product.id}"
             data-category="${product.category}"
             data-price="${product.price}">
            <div class="product-image">
                <div class="product-badges">
                    ${product.is_new ? '<span class="badge badge-new">New</span>' : ''}
                    ${product.trending ? '<span class="badge badge-trending">Trending</span>' : ''}
                </div>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <div class="product-actions">
                        <button class="action-btn wishlist-btn" 
                                onclick="toggleWishlist(${product.id})"
                                aria-label="Add to wishlist">
                            <i class="far fa-heart"></i>
                        </button>
                        <a href="/product/${product.id}" 
                           class="action-btn view-btn"
                           aria-label="View product">
                            <i class="fas fa-eye"></i>
                        </a>
                        <button class="action-btn cart-btn" 
                                onclick="addToCart(${product.id})"
                                aria-label="Add to cart">
                            <i class="fas fa-shopping-bag"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">
                    <a href="/product/${product.id}">${product.name}</a>
                </h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.rating})</span>
                </div>
                <div class="product-price">
                    <span class="price">₹${product.price.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                </div>
                <p class="product-description">${product.description.substring(0, 100)}...</p>
                <button class="btn btn-primary btn-sm add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i < rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function updateProductsCount(count) {
    const productsCount = document.getElementById('productsCount');
    if (productsCount) {
        productsCount.textContent = count;
    }
}

// ============================================
// NEWSLETTER FORM
// ============================================
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const input = event.target.querySelector('input[type="email"]');
    
    if (input && input.value) {
        showToast('Thank you for subscribing!', 'success');
        input.value = '';
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
    }).format(amount);
}

// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', (e) => {
    // Close modals with Escape
    if (e.key === 'Escape') {
        // Close mobile menu
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.getElementById('navToggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Close filters sidebar
        const filtersSidebar = document.getElementById('filtersSidebar');
        if (filtersSidebar && filtersSidebar.classList.contains('active')) {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Close lightbox
        const lightbox = document.getElementById('lightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// CONSOLE BRANDING
// ============================================
console.log(
    '%c✨ Vedha Jewels %c\nElegance in Every Detail\n\n%cBuilt with ❤️ using Flask & JavaScript',
    'color: #D4AF37; font-size: 24px; font-weight: bold;',
    'color: #a0a0a0; font-size: 14px;',
    'color: #666; font-size: 12px;'
);
