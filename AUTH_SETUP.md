# Authentication Setup Guide - Cha Khai Tea E-commerce

## 🔐 Complete Login/Signup System

I've added a complete authentication system with MongoDB integration. Here's how to set it up and use it.

## 🚀 Quick Setup

### 1. Start the Backend Server
```bash
# Windows
start.bat

# Mac/Linux
./start.sh

# Or manually
npm install
npm run create-users
npm start
```

### 2. Access the Website
- **Website:** `http://localhost:3000`
- **Admin Dashboard:** `http://localhost:3000/admin`

## 👥 Test User Accounts

The system creates these test accounts automatically:

### Customer Accounts:
- **Email:** john@example.com
- **Password:** password123
- **Email:** jane@example.com  
- **Password:** password123

### Admin Account:
- **Email:** admin@chakhai.com
- **Password:** admin123

## 🛒 How Authentication Works

### For Customers:
1. **Browse Products** - No login required
2. **Add to Cart** - Works without login
3. **Checkout** - Requires login (shows login modal)
4. **Login/Signup** - Click buttons in header
5. **User Account** - Click user avatar for dropdown menu

### For Admins:
1. **Go to Admin Dashboard** - `http://localhost:3000/admin`
2. **Login with Admin Credentials** - admin@chakhai.com / admin123
3. **Manage Everything** - Products, orders, customers

## 🔧 Features Added

### ✅ **Frontend Authentication:**
- **Login Modal** - Email/password login
- **Signup Modal** - Create new account with full details
- **User Dropdown** - Account management menu
- **Auto-login** - Remembers logged-in users
- **Form Validation** - Proper input validation

### ✅ **Backend Integration:**
- **MongoDB User Storage** - All users stored in database
- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcryptjs for security
- **API Endpoints** - Complete auth API

### ✅ **Checkout Integration:**
- **Login Required** - Must be logged in to checkout
- **Auto-fill Forms** - Pre-fills user data in checkout
- **Order Storage** - Orders linked to user accounts

## 📊 Database Structure

### Users Collection:
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (customer/admin),
  addresses: Array,
  preferences: Object,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection:
```javascript
{
  orderNumber: String (unique),
  customer: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String
  },
  shippingAddress: Object,
  items: Array,
  total: Number,
  status: String,
  paymentMethod: String,
  createdAt: Date
}
```

## 🎯 How to Test

### 1. **Test Customer Flow:**
1. Open `http://localhost:3000`
2. Add products to cart
3. Click "Proceed to Checkout"
4. Login modal appears - use john@example.com / password123
5. Checkout form pre-fills with user data
6. Complete order

### 2. **Test Admin Flow:**
1. Go to `http://localhost:3000/admin`
2. Login with admin@chakhai.com / admin123
3. View dashboard, manage products, orders

### 3. **Test Signup:**
1. Click "Sign Up" in header
2. Fill out registration form
3. New account created and logged in automatically

## 🔧 Customization

### Adding New User Fields:
1. **Update User Model** (`models/User.js`)
2. **Update Signup Form** (`index.html`)
3. **Update API** (`routes/auth.js`)

### Changing Authentication Requirements:
1. **Modify Checkout Process** (`script.js` - `proceedToCheckout()`)
2. **Add Role-based Access** (check user.role in functions)

### Styling Changes:
1. **Auth Modals** - `.auth-modal` in `styles.css`
2. **User Dropdown** - `.user-dropdown` in `styles.css`
3. **Auth Buttons** - `.btn-login`, `.btn-signup` in `styles.css`

## 🚨 Troubleshooting

### "Please login to proceed with checkout" but no login button:
- **Solution:** Refresh the page, login/signup buttons should appear in header

### Login not working:
- **Check:** MongoDB is running
- **Check:** Backend server is running
- **Check:** User exists in database

### Signup not working:
- **Check:** Email is unique (not already registered)
- **Check:** Password is at least 6 characters
- **Check:** All required fields are filled

### User data not saving:
- **Check:** MongoDB connection
- **Check:** User model validation
- **Check:** API endpoints are working

## 📝 API Endpoints

### Authentication:
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Orders:
- `POST /api/orders` - Create new order
- `GET /api/orders/customer/:email` - Get customer orders

### Admin:
- `GET /api/admin/dashboard` - Admin dashboard data
- `GET /api/admin/orders` - All orders
- `GET /api/admin/customers` - All customers

## 🎉 What's Working Now

✅ **Complete Authentication System**  
✅ **MongoDB Integration**  
✅ **User Registration & Login**  
✅ **Checkout with Login Required**  
✅ **Admin Dashboard Access**  
✅ **Order Management**  
✅ **User Account Management**  
✅ **Responsive Design**  

The authentication system is now fully integrated with MongoDB and ready for production use!
