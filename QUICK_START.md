# Quick Start Guide - Cha Khai Tea E-commerce

## 🚀 Get Started in 3 Steps

### Option 1: Run with Backend (Full Features)
1. **Double-click `start.bat`** (Windows) or run `./start.sh` (Mac/Linux)
2. **Open your browser** and go to `http://localhost:3000`
3. **Start shopping!** Add products to cart and place orders

### Option 2: Run Frontend Only (Basic Features)
1. **Open `index.html`** directly in your browser
2. **Add to cart works immediately** with fallback data
3. **No backend setup required**

## 🛒 How to Use

### For Customers:
- **Browse Products:** Click on product cards to view details
- **Add to Cart:** Click "Add to Cart" button on any product
- **View Cart:** Click the cart icon in the top right
- **Checkout:** Click "Proceed to Checkout" in the cart

### For Admins:
- **Go to:** `http://localhost:3000/admin`
- **Login:** admin@chakhai.com / admin123
- **Manage:** Products, orders, and customers

## 🔧 Troubleshooting

### "Error adding product to cart" message:
- **Solution:** The website now has fallback data, so this should work immediately
- **If still showing:** Make sure you're using the correct product IDs

### Backend not working:
- **Check:** MongoDB is running on your system
- **Alternative:** Use the frontend-only version by opening `index.html` directly

### Cart not updating:
- **Check:** Browser console for any JavaScript errors
- **Refresh:** The page and try again

## 📁 File Structure
```
Chakhai/
├── index.html          # Main website (open this in browser)
├── start.bat           # Windows startup script
├── start.sh            # Mac/Linux startup script
├── server.js           # Backend server
├── api.js              # API integration
├── script.js           # Frontend JavaScript
├── styles.css          # Website styling
└── README.md           # Full documentation
```

## 🎯 Features Working Right Now

✅ **Product Display** - View all tea products  
✅ **Add to Cart** - Add products to shopping cart  
✅ **Cart Management** - View, update, remove items  
✅ **Product Details** - Click "Quick View" for details  
✅ **Responsive Design** - Works on mobile and desktop  
✅ **Order Placement** - Complete checkout process  

## 🚀 Next Steps

1. **Test the cart functionality** - Add some products and see them in the cart
2. **Try the checkout** - Fill out the order form
3. **Explore the admin panel** - Manage products and orders
4. **Customize the design** - Edit `styles.css` to match your brand

---

**Need help?** Check the full `SETUP.md` for detailed instructions or open `index.html` directly in your browser for immediate use!
