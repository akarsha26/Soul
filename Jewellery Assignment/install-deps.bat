@echo off
echo Installing MongoDB dependencies...
npm install mongoose express cors dotenv bcryptjs jsonwebtoken express-validator
echo.
echo Dependencies installed successfully!
echo.
echo Next steps:
echo 1. Create .env file with your MongoDB URL
echo 2. Run: npm run seed
echo 3. Run: npm run start:mongodb
pause


