"""
Vedha Jewels - Premium E-Commerce Flask Application
A luxury boutique store for clothing and jewellery
"""

from flask import Flask, render_template, request, redirect, url_for, session, jsonify, flash
import json
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'vedha_jewels_secret_key_2024'

# ============================================
# DATA LOADING
# ============================================

def load_products():
    """Load products from JSON file"""
    data_path = os.path.join(os.path.dirname(__file__), 'data', 'products.json')
    with open(data_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def get_product_by_id(product_id):
    """Get a single product by ID"""
    products = load_products()
    for product in products:
        if product['id'] == product_id:
            return product
    return None

def get_featured_products():
    """Get featured products (marked as featured)"""
    products = load_products()
    return [p for p in products if p.get('featured', False)][:6]

def get_new_arrivals():
    """Get new arrival products (marked as new)"""
    products = load_products()
    return [p for p in products if p.get('is_new', False)][:8]

def get_trending_products():
    """Get trending products"""
    products = load_products()
    return [p for p in products if p.get('trending', False)][:6]

def get_products_by_category(category):
    """Filter products by category"""
    products = load_products()
    if category and category != 'all':
        return [p for p in products if p['category'].lower() == category.lower()]
    return products

def search_products(query):
    """Search products by name or description"""
    products = load_products()
    query = query.lower()
    return [p for p in products if query in p['name'].lower() or query in p['description'].lower()]

# ============================================
# CART MANAGEMENT
# ============================================

def get_cart():
    """Get cart from session"""
    return session.get('cart', {})

def save_cart(cart):
    """Save cart to session"""
    session['cart'] = cart
    session.modified = True

def add_to_cart(product_id, quantity=1):
    """Add product to cart"""
    cart = get_cart()
    product_id = str(product_id)
    if product_id in cart:
        cart[product_id]['quantity'] += quantity
    else:
        product = get_product_by_id(int(product_id))
        if product:
            cart[product_id] = {
                'id': product['id'],
                'name': product['name'],
                'price': product['price'],
                'image': product['image'],
                'quantity': quantity
            }
    save_cart(cart)
    return cart

def update_cart_quantity(product_id, quantity):
    """Update quantity of item in cart"""
    cart = get_cart()
    product_id = str(product_id)
    if product_id in cart:
        if quantity > 0:
            cart[product_id]['quantity'] = quantity
        else:
            del cart[product_id]
    save_cart(cart)
    return cart

def remove_from_cart(product_id):
    """Remove item from cart"""
    cart = get_cart()
    product_id = str(product_id)
    if product_id in cart:
        del cart[product_id]
    save_cart(cart)
    return cart

def get_cart_total():
    """Calculate total cart value"""
    cart = get_cart()
    total = sum(item['price'] * item['quantity'] for item in cart.values())
    return total

def get_cart_count():
    """Get total number of items in cart"""
    cart = get_cart()
    return sum(item['quantity'] for item in cart.values())

# ============================================
# WISHLIST MANAGEMENT
# ============================================

def get_wishlist():
    """Get wishlist from session"""
    return session.get('wishlist', [])

def add_to_wishlist(product_id):
    """Add product to wishlist"""
    wishlist = get_wishlist()
    if product_id not in wishlist:
        wishlist.append(product_id)
        session['wishlist'] = wishlist
        session.modified = True
    return wishlist

def remove_from_wishlist(product_id):
    """Remove product from wishlist"""
    wishlist = get_wishlist()
    if product_id in wishlist:
        wishlist.remove(product_id)
        session['wishlist'] = wishlist
        session.modified = True
    return wishlist

# ============================================
# CONTEXT PROCESSOR
# ============================================

@app.context_processor
def inject_cart_count():
    """Inject cart count into all templates"""
    return dict(cart_count=get_cart_count(), current_year=datetime.now().year)

# ============================================
# ROUTES - PAGES
# ============================================

@app.route('/')
def home():
    """Home page with hero, featured products, and new arrivals"""
    featured = get_featured_products()
    new_arrivals = get_new_arrivals()
    trending = get_trending_products()
    return render_template('home.html', 
                         featured_products=featured, 
                         new_arrivals=new_arrivals,
                         trending_products=trending)

@app.route('/products')
def products():
    """Products listing page with filters"""
    category = request.args.get('category', 'all')
    search_query = request.args.get('search', '')
    
    if search_query:
        product_list = search_products(search_query)
    else:
        product_list = get_products_by_category(category)
    
    categories = ['all', 'Boutique Clothing', 'Fancy Jewellery']
    return render_template('products.html', 
                         products=product_list, 
                         categories=categories,
                         current_category=category,
                         search_query=search_query)

@app.route('/product/<int:product_id>')
def product_detail(product_id):
    """Single product detail page"""
    product = get_product_by_id(product_id)
    if not product:
        flash('Product not found', 'error')
        return redirect(url_for('products'))
    
    # Get related products from same category
    all_products = load_products()
    related = [p for p in all_products if p['category'] == product['category'] and p['id'] != product_id][:4]
    
    wishlist = get_wishlist()
    is_in_wishlist = product_id in wishlist
    
    return render_template('product_detail.html', 
                         product=product, 
                         related_products=related,
                         is_in_wishlist=is_in_wishlist)

@app.route('/cart')
def cart():
    """Shopping cart page"""
    cart_items = get_cart()
    total = get_cart_total()
    return render_template('cart.html', cart_items=cart_items, total=total)

@app.route('/checkout', methods=['GET', 'POST'])
def checkout():
    """Checkout page with form"""
    cart_items = get_cart()
    total = get_cart_total()
    
    if not cart_items:
        flash('Your cart is empty', 'warning')
        return redirect(url_for('products'))
    
    if request.method == 'POST':
        # Process mock checkout
        name = request.form.get('name')
        phone = request.form.get('phone')
        address = request.form.get('address')
        
        # Clear cart after successful order
        session['cart'] = {}
        session['last_order'] = {
            'name': name,
            'total': total,
            'items_count': sum(item['quantity'] for item in cart_items.values())
        }
        session.modified = True
        
        return redirect(url_for('order_success'))
    
    return render_template('checkout.html', cart_items=cart_items, total=total)

@app.route('/order-success')
def order_success():
    """Order success page with animation"""
    order = session.get('last_order', {})
    if not order:
        return redirect(url_for('home'))
    return render_template('order_success.html', order=order)

@app.route('/about')
def about():
    """About page with brand story"""
    return render_template('about.html')

@app.route('/wishlist')
def wishlist():
    """Wishlist page"""
    wishlist_ids = get_wishlist()
    products = load_products()
    wishlist_products = [p for p in products if p['id'] in wishlist_ids]
    return render_template('wishlist.html', products=wishlist_products)

# ============================================
# ROUTES - API ENDPOINTS
# ============================================

@app.route('/api/cart/add', methods=['POST'])
def api_add_to_cart():
    """API: Add product to cart"""
    data = request.get_json()
    product_id = data.get('product_id')
    quantity = data.get('quantity', 1)
    
    if product_id:
        cart = add_to_cart(product_id, quantity)
        return jsonify({
            'success': True,
            'cart_count': get_cart_count(),
            'cart_total': get_cart_total()
        })
    return jsonify({'success': False, 'error': 'Invalid product ID'})

@app.route('/api/cart/update', methods=['POST'])
def api_update_cart():
    """API: Update cart quantity"""
    data = request.get_json()
    product_id = data.get('product_id')
    quantity = data.get('quantity', 1)
    
    cart = update_cart_quantity(product_id, quantity)
    return jsonify({
        'success': True,
        'cart_count': get_cart_count(),
        'cart_total': get_cart_total(),
        'cart': cart
    })

@app.route('/api/cart/remove', methods=['POST'])
def api_remove_from_cart():
    """API: Remove item from cart"""
    data = request.get_json()
    product_id = data.get('product_id')
    
    cart = remove_from_cart(product_id)
    return jsonify({
        'success': True,
        'cart_count': get_cart_count(),
        'cart_total': get_cart_total()
    })

@app.route('/api/wishlist/toggle', methods=['POST'])
def api_toggle_wishlist():
    """API: Toggle product in wishlist"""
    data = request.get_json()
    product_id = data.get('product_id')
    
    wishlist = get_wishlist()
    if product_id in wishlist:
        remove_from_wishlist(product_id)
        in_wishlist = False
    else:
        add_to_wishlist(product_id)
        in_wishlist = True
    
    return jsonify({
        'success': True,
        'in_wishlist': in_wishlist,
        'wishlist_count': len(get_wishlist())
    })

@app.route('/api/products/search')
def api_search_products():
    """API: Search products"""
    query = request.args.get('q', '')
    category = request.args.get('category', 'all')
    
    if query:
        results = search_products(query)
    else:
        results = get_products_by_category(category)
    
    return jsonify({
        'success': True,
        'products': results,
        'count': len(results)
    })

# ============================================
# ADMIN ROUTES (Local Only)
# ============================================

@app.route('/admin')
def admin():
    """Simple admin page to view/add products"""
    products = load_products()
    return render_template('admin.html', products=products)

@app.route('/admin/add-product', methods=['POST'])
def admin_add_product():
    """Add a new product (local only, stored in session)"""
    data = request.form
    products = load_products()
    
    new_product = {
        'id': max(p['id'] for p in products) + 1,
        'name': data.get('name'),
        'price': float(data.get('price', 0)),
        'description': data.get('description'),
        'category': data.get('category'),
        'image': data.get('image', '/static/images/placeholder.jpg'),
        'featured': 'featured' in data,
        'is_new': 'is_new' in data,
        'trending': 'trending' in data
    }
    
    # Save to JSON file
    products.append(new_product)
    data_path = os.path.join(os.path.dirname(__file__), 'data', 'products.json')
    with open(data_path, 'w', encoding='utf-8') as f:
        json.dump(products, f, indent=2)
    
    flash('Product added successfully!', 'success')
    return redirect(url_for('admin'))

# ============================================
# ERROR HANDLERS
# ============================================

@app.errorhandler(404)
def page_not_found(e):
    """Custom 404 page"""
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_error(e):
    """Custom 500 page"""
    return render_template('500.html'), 500

# ============================================
# RUN APPLICATION
# ============================================

if __name__ == '__main__':
    app.run(debug=True, port=5000)
