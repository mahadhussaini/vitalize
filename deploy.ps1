# Vitalize Health Companion - Vercel Deployment Script

Write-Host "🚀 Deploying Vitalize Health Companion to Vercel..." -ForegroundColor Green
Write-Host ""

# Check if Vercel CLI is installed
try {
    $vercelVersion = vercel --version 2>$null
    Write-Host "✅ Vercel CLI is installed" -ForegroundColor Green
} catch {
    Write-Host "📦 Installing Vercel CLI..." -ForegroundColor Yellow
    npm install -g vercel
}

# Build the project
Write-Host "🔨 Building the application..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed. Please fix the errors and try again." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful!" -ForegroundColor Green

# Deploy to Vercel
Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Yellow
vercel --prod

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 Deployment successful!" -ForegroundColor Green
    Write-Host "🌐 Your Vitalize Health Companion is now live on Vercel!" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "📱 Features available:" -ForegroundColor White
    Write-Host "   ✅ All 12 health tracking modules" -ForegroundColor Green
    Write-Host "   ✅ Responsive design for all devices" -ForegroundColor Green
    Write-Host "   ✅ Dark mode toggle" -ForegroundColor Green
    Write-Host "   ✅ Data persistence via local storage" -ForegroundColor Green
    Write-Host "   ✅ Offline functionality" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "❌ Deployment failed. Please check the error messages above." -ForegroundColor Red
    exit 1
}
