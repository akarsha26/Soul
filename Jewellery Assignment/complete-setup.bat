@echo off
echo ========================================
echo   SoulSpark MongoDB Complete Setup
echo ========================================
echo.

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies. Trying alternative method...
    call npm install --force
)

echo.
echo Step 2: Creating .env file...
echo MONGODB_URI=mongodb+srv://akarsha21bce7139_db_user:1W5EUkFjaJxJYSnJ@cluster0.wkrkrea.mongodb.net/?retryWrites=true^&w=majority^&appName=Cluster0 > .env
echo JWT_SECRET=soulspark_jewellery_super_secure_jwt_secret_key_2024 >> .env
echo PORT=3000 >> .env
echo NODE_ENV=development >> .env
echo EMAIL_USER=your_email@gmail.com >> .env
echo EMAIL_PASS=your_app_password >> .env
echo RAZORPAY_KEY_ID=your_razorpay_key_id >> .env
echo RAZORPAY_KEY_SECRET=your_razorpay_key_secret >> .env
echo .env file created successfully!

echo.
echo Step 3: Testing MongoDB connection...
call npm run test:connection
if %errorlevel% neq 0 (
    echo Connection test failed. Please check your internet connection.
    pause
    exit /b 1
)

echo.
echo Step 4: Seeding database with sample products...
call npm run seed
if %errorlevel% neq 0 (
    echo Seeding failed. Please check your MongoDB connection.
    pause
    exit /b 1
)

echo.
echo Step 5: Starting MongoDB server...
echo ========================================
echo   Setup Complete! Starting Server...
echo ========================================
echo.
echo Your MongoDB backend is now running!
echo Open your browser and go to: http://localhost:3000/api/health
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run start:mongodb


