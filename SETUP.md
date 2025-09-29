# Cha Khai Tea E-commerce Setup Guide

This guide will help you set up the complete Cha Khai tea e-commerce website with MongoDB database integration and order management.

## Prerequisites

Before starting, make sure you have the following installed:

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (version 4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download here](https://git-scm.com/)

## Installation Steps

### 1. Install Dependencies

Open your terminal/command prompt in the project directory and run:

```bash
npm install
```

This will install all the required packages including:
- Express.js (web framework)
- Mongoose (MongoDB ODM)
- CORS (cross-origin resource sharing)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- And other dependencies

### 2. Set Up Environment Variables

Create a `.env` file in the root directory and add the following:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/chakhai

# Server Configuration
PORT=3000

# JWT Secret (change this to a secure random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Stripe Configuration (for payments)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
mongod
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Seed the Database

Run the database seeding script to populate the database with sample data:

```bash
npm run seed
```

This will create:
- Sample tea products
- An admin user (email: admin@chakhai.com, password: admin123)
- Product categories and data

### 5. Start the Server

Start the development server:

```bash
npm run dev
```

Or for production:

```bash
npm start
```

The server will start on `http://localhost:3000`

## Accessing the Website

### Customer Website
- **URL:** `http://localhost:3000`
- **Features:** Browse products, add to cart, place orders, view order history

### Admin Dashboard
- **URL:** `http://localhost:3000/admin`
- **Login:** admin@chakhai.com / admin123
- **Features:** Manage products, orders, customers, view analytics

## Features Overview

### 🛍️ **Customer Features**
- **Product Browsing:** View all tea products with filtering and search
- **Shopping Cart:** Add/remove products, adjust quantities
- **Order Placement:** Complete checkout with shipping information
- **Order Tracking:** View order status and details
- **User Authentication:** Register/login system
- **Responsive Design:** Works on all devices

### 🔧 **Admin Features**
- **Dashboard:** Overview of sales, orders, and inventory
- **Product Management:** Add, edit, delete products
- **Order Management:** View and update order status
- **Customer Management:** View and manage customer accounts
- **Analytics:** Sales reports and statistics

### 🗄️ **Database Features**
- **MongoDB Integration:** Full database support
- **Data Models:** Products, Orders, Users
- **API Endpoints:** RESTful API for all operations
- **Data Validation:** Input validation and error handling

## API Endpoints

### Products
- `GET /api/products` - Get all products with filtering
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:orderNumber` - Get order details
- `GET /api/orders/customer/:email` - Get customer orders
- `PATCH /api/orders/:orderNumber/status` - Update order status

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/products` - Get all products
- `GET /api/admin/customers` - Get all customers

## File Structure

```
Chakhai/
├── models/                 # Database models
│   ├── Product.js         # Product schema
│   ├── Order.js           # Order schema
│   └── User.js            # User schema
├── routes/                 # API routes
│   ├── products.js        # Product endpoints
│   ├── orders.js          # Order endpoints
│   ├── auth.js            # Authentication endpoints
│   └── admin.js           # Admin endpoints
├── scripts/               # Utility scripts
│   └── seedDatabase.js    # Database seeding
├── public/                # Static files (if needed)
├── index.html             # Homepage
├── products.html          # Products page
├── about.html             # About page
├── contact.html           # Contact page
├── admin.html             # Admin dashboard
├── styles.css             # Main stylesheet
├── script.js              # Main JavaScript
├── api.js                 # API integration
├── admin.js               # Admin dashboard JavaScript
├── server.js              # Express server
├── package.json           # Dependencies
└── README.md              # Documentation
```

## Customization

### Adding New Products
1. Use the admin dashboard to add products
2. Or modify `scripts/seedDatabase.js` to add more sample data
3. Products support categories: black, green, oolong, white, herbal

### Styling Changes
1. Edit `styles.css` for global styles
2. Modify color scheme by changing CSS variables
3. Update fonts by changing Google Fonts import

### Adding New Features
1. Create new API endpoints in the `routes/` directory
2. Add corresponding frontend functionality
3. Update the database models if needed

## Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
- Ensure MongoDB is running
- Check the MONGODB_URI in your .env file
- Verify MongoDB is accessible on the default port (27017)

**2. Port Already in Use**
- Change the PORT in your .env file
- Or kill the process using the port: `lsof -ti:3000 | xargs kill`

**3. Module Not Found Errors**
- Run `npm install` to ensure all dependencies are installed
- Check that you're in the correct directory

**4. Admin Login Issues**
- Make sure you've run `npm run seed` to create the admin user
- Default admin credentials: admin@chakhai.com / admin123

### Getting Help

If you encounter issues:
1. Check the console for error messages
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check that all environment variables are set correctly

## Production Deployment

For production deployment:

1. **Set up a production MongoDB instance** (MongoDB Atlas recommended)
2. **Update environment variables** with production values
3. **Use a process manager** like PM2
4. **Set up SSL/HTTPS** for security
5. **Configure a reverse proxy** (nginx recommended)
6. **Set up monitoring and logging**

## Security Considerations

- Change default JWT secret
- Use strong passwords
- Implement rate limiting
- Set up CORS properly
- Use HTTPS in production
- Regular security updates

## Support

For questions or issues:
- Check the console for error messages
- Review the API documentation
- Ensure all setup steps are completed
- Verify database connectivity

---

**Cha Khai** - Premium Tea Leaves for the Discerning Tea Lover
