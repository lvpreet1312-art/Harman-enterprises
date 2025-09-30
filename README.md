# Harman Enterprises - Money Transfer & Government Services

A modern, responsive website for Harman Enterprises offering money transfer services, government documentation, and travel services.

## 🚀 Live Demo

Visit the live website: [Your Vercel URL]

## 📋 Features

- **Money Transfer Services**: MoneyGram, Western Union, Ria
- **Government Services**: Passport, Aadhaar, PAN Card assistance
- **Air Ticketing**: Domestic and international flight booking
- **Contact Forms**: Professional inquiry and appointment booking
- **Responsive Design**: Mobile-first approach with modern UI
- **Email Integration**: Automated email notifications for all forms

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js (Serverless functions for Vercel)
- **Email Service**: Nodemailer with Gmail
- **Deployment**: Vercel (Static + Serverless functions)
- **Styling**: Custom CSS with CSS Grid and Flexbox

## 🚀 Vercel Deployment

### Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Gmail Account**: For email functionality
3. **App Password**: Enable 2FA on Gmail and generate App Password

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/harman-enterprises)

### Manual Deployment Steps

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd harman-enterprises
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables in Vercel**:
   - Go to your Vercel project dashboard
   - Navigate to Settings > Environment Variables
   - Add the following variables:
     - `EMAIL_USER`: Your Gmail address
     - `EMAIL_PASS`: Your Gmail App Password
     - `CONTACT_EMAIL`: Email address to receive contact forms

4. **Deploy**:
   ```bash
   npm run deploy
   ```

### Environment Variables Setup

Create a `.env` file in the root directory:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
CONTACT_EMAIL=info@harmanenterprises.com
```

### Gmail App Password Setup

1. Enable 2-Factor Authentication on your Gmail account
2. Go to Google Account settings
3. Navigate to Security > 2-Step Verification > App passwords
4. Generate a new app password for "Mail"
5. Use this 16-character password as `EMAIL_PASS`

## 📁 Project Structure

```
├── api/                    # Vercel serverless functions
│   ├── contact.js         # Contact form handler
│   ├── subscribe.js       # Newsletter subscription
│   ├── appointments.js    # Appointment booking
│   └── health.js         # Health check endpoint
├── public/                # Static files
│   ├── index.html        # Homepage
│   ├── contact.html      # Contact page
│   ├── services.html     # Services page
│   ├── styles.css        # Main stylesheet
│   ├── scripts.js        # Frontend JavaScript
│   └── assets/           # Images and icons
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies and scripts
└── server.js            # Local development server
```

## 🔧 Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Visit**: http://localhost:3000

## 🎯 API Endpoints

- `POST /api/contact` - Contact form submission
- `POST /api/subscribe` - Newsletter subscription
- `POST /api/appointments` - Appointment booking
- `GET /api/health` - Health check

## 📱 Responsive Breakpoints

- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## 🔒 Security Features

- Helmet.js for security headers
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Environment variable protection

## 📈 Performance Features

- Optimized images and assets
- Minified CSS and JavaScript
- Fast loading times
- SEO optimized
- Mobile-first design

## 📧 Email Templates

The application includes professional email templates for:
- Contact form submissions
- Newsletter confirmations
- Appointment confirmations
- Admin notifications

## 🚨 Troubleshooting

### Common Issues

1. **Email not working**:
   - Check Gmail App Password is correct
   - Verify 2FA is enabled
   - Check environment variables in Vercel

2. **Deployment fails**:
   - Verify all environment variables are set
   - Check build logs in Vercel dashboard
   - Ensure all dependencies are listed in package.json

3. **API endpoints not working**:
   - Check function paths in vercel.json
   - Verify CORS settings
   - Check serverless function logs

## 📄 License

This project is licensed under the MIT License.

## 🤝 Support

For support and queries:
- Email: info@harmanenterprises.com
- Phone: +91 12345 67890

---

**Built with ❤️ for Harman Enterprises**