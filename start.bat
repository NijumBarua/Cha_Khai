@echo off
echo Starting Cha Khai Tea E-commerce Server...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if MongoDB is running
echo Checking MongoDB connection...
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/chakhai', {useNewUrlParser: true, useUnifiedTopology: true}).then(() => {console.log('MongoDB connected successfully'); process.exit(0);}).catch(err => {console.log('MongoDB connection failed:', err.message); process.exit(1);});" 2>nul
if %errorlevel% neq 0 (
    echo Warning: MongoDB is not running or not accessible
    echo The website will work with fallback data, but database features won't be available
    echo To enable full functionality, please start MongoDB
    echo.
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install dependencies
        pause
        exit /b 1
    )
)

REM Create test users if they don't exist
echo Creating test users...
npm run create-users

REM Start the server
echo Starting server...
echo.
echo Website will be available at: http://localhost:3000
echo Admin dashboard: http://localhost:3000/admin
echo.
echo Press Ctrl+C to stop the server
echo.

npm start
