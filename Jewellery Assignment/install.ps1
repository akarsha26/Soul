Write-Host "Installing MongoDB dependencies..." -ForegroundColor Green
npm install mongoose express cors dotenv bcryptjs jsonwebtoken express-validator
Write-Host "Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create .env file with your MongoDB URL" -ForegroundColor White
Write-Host "2. Run: npm run seed" -ForegroundColor White
Write-Host "3. Run: npm run start:mongodb" -ForegroundColor White
Read-Host "Press Enter to continue"


