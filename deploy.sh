#!/bin/bash

# Vitalize Health Companion - Vercel Deployment Script

echo "🚀 Deploying Vitalize Health Companion to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Build the project
echo "🔨 Building the application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

echo "✅ Build successful!"

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Deployment successful!"
    echo "🌐 Your Vitalize Health Companion is now live on Vercel!"
    echo ""
    echo "📱 Features available:"
    echo "   ✅ All 12 health tracking modules"
    echo "   ✅ Responsive design for all devices"
    echo "   ✅ Dark mode toggle"
    echo "   ✅ Data persistence via local storage"
    echo "   ✅ Offline functionality"
    echo ""
else
    echo "❌ Deployment failed. Please check the error messages above."
    exit 1
fi
