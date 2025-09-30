# Vercel Deployment Checklist

## ✅ Pre-deployment Checklist

### 1. Environment Setup
- [ ] Gmail account with 2FA enabled
- [ ] Gmail App Password generated
- [ ] Vercel account created
- [ ] Git repository set up

### 2. Project Configuration
- [ ] `vercel.json` configured for serverless functions
- [ ] API functions created in `/api` directory
- [ ] Static files organized in `/public` directory
- [ ] Package.json updated with deployment scripts

### 3. Environment Variables Prepared
- [ ] `EMAIL_USER` - Your Gmail address
- [ ] `EMAIL_PASS` - Gmail App Password (16 characters)
- [ ] `CONTACT_EMAIL` - Recipient email for contact forms

## 🚀 Deployment Steps

### Step 1: Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### Step 2: Connect to Vercel
- Option A: Use Vercel Dashboard (Recommended)
  1. Visit [vercel.com](https://vercel.com)
  2. Click "New Project"
  3. Import your Git repository
  
- Option B: Use CLI
  ```bash
  vercel login
  vercel
  ```

### Step 3: Set Environment Variables
In Vercel Dashboard:
1. Go to Project Settings
2. Click "Environment Variables"
3. Add each variable:
   - Name: `EMAIL_USER`
   - Value: `your-email@gmail.com`
   - Environment: All (Production, Preview, Development)
   
   - Name: `EMAIL_PASS`
   - Value: `your-app-password`
   - Environment: All
   
   - Name: `CONTACT_EMAIL`
   - Value: `info@harmanenterprises.com`
   - Environment: All

### Step 4: Deploy
- **Automatic**: Push to main branch (if connected to Git)
- **Manual**: Run `npm run deploy`

## 🧪 Post-deployment Testing

### Test API Endpoints
- [ ] `GET /api/health` - Should return status OK
- [ ] `POST /api/contact` - Test contact form
- [ ] `POST /api/subscribe` - Test newsletter subscription
- [ ] `POST /api/appointments` - Test appointment booking

### Test Static Pages
- [ ] Homepage (`/`) loads correctly
- [ ] Contact page (`/contact.html`) loads correctly
- [ ] Services page (`/services.html`) loads correctly
- [ ] Privacy policy (`/privacy-policy.html`) loads correctly

### Test Email Functionality
- [ ] Contact form sends emails
- [ ] Newsletter subscription works
- [ ] Appointment booking sends confirmations
- [ ] Admin notifications received

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. "Function Timeout" Error
**Problem**: Serverless functions timing out
**Solution**: 
- Check email credentials
- Verify Gmail App Password
- Increase function timeout in vercel.json

#### 2. "404 Not Found" for API Routes
**Problem**: API endpoints not found
**Solution**:
- Check `vercel.json` routes configuration
- Verify function file names match routes
- Ensure functions are in `/api` directory

#### 3. Email Not Sending
**Problem**: Forms submit but no emails received
**Solutions**:
- Verify Gmail App Password (not regular password)
- Check 2FA is enabled on Gmail
- Verify environment variables are set correctly
- Check spam folder

#### 4. CORS Errors
**Problem**: Cross-origin request blocked
**Solution**:
- Check CORS headers in API functions
- Verify domain is correct

#### 5. Build Fails
**Problem**: Deployment build fails
**Solutions**:
- Check package.json dependencies
- Verify all imports use correct syntax
- Check for syntax errors in API functions

## 📊 Monitoring

### Vercel Dashboard
- Monitor function invocations
- Check error rates
- View deployment logs
- Monitor bandwidth usage

### Email Logs
- Check Gmail sent folder for outgoing emails
- Monitor bounce rates
- Verify delivery to spam folders

## 🔒 Security Considerations

### Environment Variables
- [ ] Never commit `.env` files
- [ ] Use different credentials for production/staging
- [ ] Regularly rotate App Passwords
- [ ] Monitor for unauthorized access

### Rate Limiting
- [ ] API rate limits configured
- [ ] Monitor for abuse
- [ ] Set up alerts for unusual activity

## 📈 Optimization Tips

### Performance
- [ ] Enable compression in Vercel
- [ ] Optimize image sizes
- [ ] Use CDN for static assets
- [ ] Monitor Core Web Vitals

### Cost Optimization
- [ ] Monitor function execution time
- [ ] Optimize cold starts
- [ ] Use appropriate memory allocation
- [ ] Set up billing alerts

## 🎯 Success Criteria

### Technical
- [ ] All pages load within 3 seconds
- [ ] 99.9% uptime
- [ ] All forms working correctly
- [ ] Email delivery under 30 seconds

### Business
- [ ] Contact forms generating leads
- [ ] Newsletter subscriptions working
- [ ] Professional email templates
- [ ] Mobile responsive design

---

## 🆘 Emergency Contacts

If deployment issues persist:
1. Check Vercel Status Page
2. Review Vercel Documentation
3. Contact Vercel Support
4. Check GitHub Issues for similar problems

**Happy Deploying! 🚀**