#!/bin/bash

echo "Starting Cha Khai Tea E-commerce Server..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is running
echo "Checking MongoDB connection..."
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/chakhai', {useNewUrlParser: true, useUnifiedTopology: true}).then(() => {console.log('MongoDB connected successfully'); process.exit(0);}).catch(err => {console.log('MongoDB connection failed:', err.message); process.exit(1);});" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "Warning: MongoDB is not running or not accessible"
    echo "The website will work with fallback data, but database features won't be available"
    echo "To enable full functionality, please start MongoDB"
    echo
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "Error: Failed to install dependencies"
        exit 1
    fi
fi

# Start the server
echo "Starting server..."
echo
echo "Website will be available at: http://localhost:3000"
echo "Admin dashboard: http://localhost:3000/admin"
echo
echo "Press Ctrl+C to stop the server"
echo

npm start
