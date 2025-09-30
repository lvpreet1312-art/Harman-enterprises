#!/usr/bin/env node

/**
 * Deployment Script for Harman Enterprises Website
 * This script helps prepare the website for production deployment
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Harman Enterprises Deployment Preparation');
console.log('==========================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

if (!fs.existsSync(envPath)) {
    console.log('⚠️  WARNING: .env file not found!');
    console.log('📋 Please copy .env.example to .env and configure your settings:');
    console.log('   cp .env.example .env\n');
    
    if (fs.existsSync(envExamplePath)) {
        const envExample = fs.readFileSync(envExamplePath, 'utf8');
        console.log('📄 Required environment variables:');
        const variables = envExample.match(/^[A-Z_]+=.*/gm);
        if (variables) {
            variables.forEach(variable => {
                const [key] = variable.split('=');
                console.log(`   - ${key}`);
            });
        }
    }
    console.log('');
} else {
    console.log('✅ .env file found');
    
    // Check if critical environment variables are set
    require('dotenv').config();
    const criticalVars = ['EMAIL_HOST', 'EMAIL_USER', 'EMAIL_PASS', 'EMAIL_FROM', 'EMAIL_TO'];
    const missingVars = criticalVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
        console.log('⚠️  WARNING: Missing critical environment variables:');
        missingVars.forEach(varName => console.log(`   - ${varName}`));
        console.log('');
    } else {
        console.log('✅ All critical environment variables are set');
    }
}

// Check if package.json exists and has required dependencies
const packagePath = path.join(__dirname, 'package.json');
if (fs.existsSync(packagePath)) {
    console.log('✅ package.json found');
    
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    const requiredDeps = ['express', 'nodemailer', 'cors', 'helmet', 'dotenv'];
    const missingDeps = requiredDeps.filter(dep => !packageJson.dependencies || !packageJson.dependencies[dep]);
    
    if (missingDeps.length > 0) {
        console.log('⚠️  WARNING: Missing required dependencies:');
        missingDeps.forEach(dep => console.log(`   - ${dep}`));
        console.log('   Run: npm install');
        console.log('');
    } else {
        console.log('✅ All required dependencies are present');
    }
} else {
    console.log('❌ package.json not found! Run: npm init');
}

// Check if assets directory exists
const assetsPath = path.join(__dirname, 'public', 'assets');
if (fs.existsSync(assetsPath)) {
    console.log('✅ Assets directory found');
    
    // Check for key asset files
    const keyAssets = [
        'logo.svg',
        'logo-footer.svg',
        'icons/moneygram.svg',
        'icons/ria.svg',
        'icons/western-union.svg'
    ];
    
    const missingAssets = keyAssets.filter(asset => 
        !fs.existsSync(path.join(assetsPath, asset))
    );
    
    if (missingAssets.length > 0) {
        console.log('⚠️  WARNING: Missing key asset files:');
        missingAssets.forEach(asset => console.log(`   - public/assets/${asset}`));
        console.log('');
    } else {
        console.log('✅ Key asset files are present');
    }
} else {
    console.log('❌ Assets directory not found at public/assets/');
}

// Check if all HTML files exist
const htmlFiles = ['index.html', 'services.html', 'contact.html', 'privacy-policy.html', 'terms-conditions.html'];
const publicPath = path.join(__dirname, 'public');
const missingHtml = htmlFiles.filter(file => 
    !fs.existsSync(path.join(publicPath, file))
);

if (missingHtml.length === 0) {
    console.log('✅ All HTML files are present');
} else {
    console.log('❌ Missing HTML files:');
    missingHtml.forEach(file => console.log(`   - public/${file}`));
}

// Check if SEO files exist
const seoFiles = ['robots.txt', 'sitemap.xml'];
const missingSeo = seoFiles.filter(file => 
    !fs.existsSync(path.join(publicPath, file))
);

if (missingSeo.length === 0) {
    console.log('✅ SEO files (robots.txt, sitemap.xml) are present');
} else {
    console.log('⚠️  WARNING: Missing SEO files:');
    missingSeo.forEach(file => console.log(`   - public/${file}`));
}

console.log('\n📋 Pre-Deployment Checklist:');
console.log('============================');
console.log('□ Configure .env file with your email credentials');
console.log('□ Update Google Analytics tracking ID');
console.log('□ Replace placeholder assets with real images');
console.log('□ Test all forms and email functionality');
console.log('□ Update sitemap.xml with your actual domain');
console.log('□ Configure your web server to serve static files');
console.log('□ Set up SSL certificate for HTTPS');
console.log('□ Configure domain DNS settings');

console.log('\n🚀 Deployment Commands:');
console.log('======================');
console.log('Development: npm run dev');
console.log('Production:  npm start');
console.log('Install:     npm install');

console.log('\n📞 Support:');
console.log('===========');
console.log('Business: Harman Enterprises');
console.log('Email: info@harmanenterprises.com');
console.log('Phone: +91 98765 43210');

console.log('\n✨ Deployment preparation complete!');