# 💎 Vedha Jewels - Premium E-Commerce Website

A luxurious, premium e-commerce website for **Vedha Jewels**, a boutique brand specializing in fancy jewellery and boutique clothing. Built with Python Flask and featuring an elegant black and gold theme.

![Vedha Jewels](static/images/hero/hero-1.svg)

## ✨ Features

### 🛍️ Shopping Experience
- **Product Catalog** - Browse 20+ premium products across jewellery and clothing categories
- **Product Filtering** - Filter by category, price range, and quick filters (New, Trending, Featured)
- **Product Search** - Real-time search functionality
- **Product Sorting** - Sort by price, name, newest, or featured items
- **Grid/List View** - Toggle between different product display modes

### 🛒 Cart & Checkout
- **Session-based Cart** - Add, update quantities, and remove items
- **Cart Summary** - Real-time cart totals and item counts
- **Multi-step Checkout** - Contact info, shipping, and payment steps
- **Promo Code Support** - Apply discount codes at checkout

### ❤️ Wishlist
- **Save Favorites** - Add products to your wishlist
- **Quick Add to Cart** - Move items from wishlist to cart

### 🎨 Premium Design
- **Luxury Theme** - Elegant black/charcoal with gold accents
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Smooth Animations** - Subtle hover effects and scroll animations
- **Premium Typography** - Cormorant Garamond + Montserrat fonts

### 📱 Additional Features
- **Hero Carousel** - Auto-advancing slideshow
- **New Arrivals Carousel** - Featured products slider
- **Newsletter Signup** - Email subscription form
- **Admin Panel** - Product management interface
- **Toast Notifications** - User feedback for actions
- **404/500 Error Pages** - Styled error handling

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- VS Code (recommended)

### Step 1: Open in VS Code
1. Open VS Code
2. Go to **File → Open Folder**
3. Navigate to `vedha-jewels` folder
4. Click **Select Folder**

### Step 2: Create Virtual Environment

Open a terminal in VS Code (`Ctrl + `` ` `` or **Terminal → New Terminal**):

```powershell
# Navigate to project folder (if not already there)
cd "d:\python frontend\vedha-jewels"

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
.\venv\Scripts\activate

# You should see (venv) at the start of your terminal prompt
```

### Step 3: Install Dependencies

```powershell
# Install Flask
pip install flask
```

### Step 4: Run the Application

```powershell
# Run Flask development server
python app.py
```

### Step 5: View the Website

Open your browser and navigate to:
```
http://127.0.0.1:5000
```

🎉 **That's it!** Your premium e-commerce site is now running!

---

## 📁 Project Structure

```
vedha-jewels/
├── app.py                    # Flask application
├── README.md                 # Documentation
├── data/
│   └── products.json         # Product data
├── static/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   ├── js/
│   │   └── main.js           # JavaScript functionality
│   └── images/
│       ├── hero/             # Hero carousel images
│       ├── categories/       # Category images
│       └── products/         # Product images
└── templates/
    ├── base.html             # Base template
    ├── home.html             # Homepage
    ├── products.html         # Product listing
    ├── product_detail.html   # Single product page
    ├── cart.html             # Shopping cart
    ├── checkout.html         # Checkout process
    ├── order_success.html    # Order confirmation
    ├── about.html            # About page
    ├── wishlist.html         # Wishlist page
    ├── admin.html            # Admin panel
    ├── 404.html              # Not found page
    └── 500.html              # Server error page
```

---

## 🎯 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, features, products, categories |
| Products | `/products` | Full product catalog with filters |
| Product Detail | `/product/<id>` | Single product with gallery |
| Cart | `/cart` | Shopping cart management |
| Checkout | `/checkout` | Multi-step checkout form |
| Order Success | `/order-success` | Order confirmation |
| About | `/about` | Brand story and values |
| Wishlist | `/wishlist` | Saved items |
| Admin | `/admin` | Product management |

---

## 🛠️ API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/cart/add` | POST | Add item to cart |
| `/api/cart/update` | POST | Update cart quantity |
| `/api/cart/remove` | POST | Remove cart item |
| `/api/wishlist/toggle` | POST | Toggle wishlist item |
| `/api/products/search` | GET | Search products |
| `/admin/add-product` | POST | Add new product |

---

## 🎨 Design System

### Colors
- **Primary Gold**: `#D4AF37`
- **Light Gold**: `#F4E4BA`
- **Dark Gold**: `#AA8C2C`
- **Background**: `#0d0d0d`
- **Surface**: `#1a1a1a`

### Typography
- **Headings**: Cormorant Garamond (Serif)
- **Body**: Montserrat (Sans-serif)

---

## 💻 Development

### Debug Mode
The app runs in debug mode by default, which enables:
- Auto-reload on code changes
- Detailed error messages
- Interactive debugger

### Adding Products
1. Go to `/admin`
2. Fill in the product form
3. Click "Add Product"

Or edit `data/products.json` directly.

### Customizing Styles
All styles are in `static/css/style.css`. Key sections:
- CSS Variables (lines 1-50)
- Navbar styles
- Product cards
- Cart/Checkout
- Responsive breakpoints

---

## 📝 Notes

- **No Database Required** - Uses JSON file for product data
- **Session-based Cart** - Cart clears on browser close
- **SVG Placeholders** - Replace with actual product images
- **Development Only** - Add proper security for production

---

## 🤝 Support

For issues or questions, please check the code comments or review the template files for implementation details.

---

<div align="center">

**✨ Vedha Jewels - Elegance in Every Detail ✨**

Made with ❤️ using Python Flask

</div>
