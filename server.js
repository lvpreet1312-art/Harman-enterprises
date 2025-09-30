const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      frameSrc: ["'self'", "https://www.google.com"]
    }
  }
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 API requests per windowMs
  message: 'Too many API requests from this IP, please try again later.'
});

app.use(limiter);
app.use('/api/', apiLimiter);

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Email configuration (you'll need to configure this with your email service)
const transporter = nodemailer.createTransport({
  service: 'gmail', // or your preferred email service
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

// API Routes

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: process.env.CONTACT_EMAIL || 'info@harmanenterprises.com',
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);
    
    // Log the submission (in production, you might want to save to database)
    console.log('Contact form submission:', { name, email, phone, timestamp: new Date() });
    
    res.json({ 
      success: true, 
      message: 'Thank you for your message. We will get back to you soon!' 
    });
    
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'There was an error sending your message. Please try again later.' 
    });
  }
});

// Newsletter subscription endpoint
app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email is required' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please enter a valid email address' 
      });
    }

    // Send confirmation email to subscriber
    const subscriberMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: email,
      subject: 'Welcome to Harman Enterprises Newsletter',
      html: `
        <h2>Thank you for subscribing!</h2>
        <p>Welcome to Harman Enterprises newsletter. You'll receive updates about our services, special offers, and important announcements.</p>
        <p>If you have any questions, feel free to contact us at info@harmanenterprises.com</p>
        <br>
        <p>Best regards,<br>Harman Enterprises Team</p>
      `
    };

    // Notify admin about new subscription
    const adminMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: process.env.CONTACT_EMAIL || 'info@harmanenterprises.com',
      subject: 'New Newsletter Subscription',
      html: `
        <h2>New Newsletter Subscription</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subscribed at:</strong> ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(subscriberMailOptions);
    await transporter.sendMail(adminMailOptions);
    
    // Log the subscription
    console.log('Newsletter subscription:', { email, timestamp: new Date() });
    
    res.json({ 
      success: true, 
      message: 'Thank you for subscribing! Check your email for confirmation.' 
    });
    
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'There was an error processing your subscription. Please try again later.' 
    });
  }
});

// Appointment booking endpoint
app.post('/api/appointments', async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      service, 
      preferred_date, 
      preferred_time, 
      message 
    } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !service || !preferred_date || !preferred_time) {
      return res.status(400).json({ 
        success: false, 
        message: 'All required fields must be filled' 
      });
    }

    // Format the appointment details
    const appointmentDate = new Date(preferred_date).toLocaleDateString();
    const appointmentTime = preferred_time;

    // Email to admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: process.env.CONTACT_EMAIL || 'info@harmanenterprises.com',
      subject: `New Appointment Request - ${service}`,
      html: `
        <h2>New Appointment Request</h2>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Client Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Phone:</strong> ${phone}</li>
        </ul>
        <p><strong>Preferred Date:</strong> ${appointmentDate}</p>
        <p><strong>Preferred Time:</strong> ${appointmentTime}</p>
        ${message ? `<p><strong>Additional Notes:</strong> ${message}</p>` : ''}
        <hr>
        <p><em>Requested at: ${new Date().toLocaleString()}</em></p>
      `
    };

    // Confirmation email to client
    const clientMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: email,
      subject: 'Appointment Request Received - Harman Enterprises',
      html: `
        <h2>Appointment Request Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for your appointment request. We have received your request for <strong>${service}</strong> on <strong>${appointmentDate}</strong> at <strong>${appointmentTime}</strong>.</p>
        <p>Our team will review your request and contact you within 24 hours to confirm the appointment details.</p>
        <p>If you have any urgent questions, please call us at +91 12345 67890.</p>
        <br>
        <p>Best regards,<br>Harman Enterprises Team</p>
      `
    };

    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(clientMailOptions);
    
    // Log the appointment request
    console.log('Appointment request:', { 
      name, 
      email, 
      phone, 
      service, 
      preferred_date, 
      preferred_time, 
      timestamp: new Date() 
    });
    
    res.json({ 
      success: true, 
      message: 'Your appointment request has been submitted. We will contact you within 24 hours to confirm.' 
    });
    
  } catch (error) {
    console.error('Appointment booking error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'There was an error processing your appointment request. Please try again later.' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Harman Enterprises API'
  });
});

// Serve HTML files for all routes (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('API endpoints available:');
  console.log('- POST /api/contact');
  console.log('- POST /api/subscribe');
  console.log('- POST /api/appointments');
  console.log('- GET /api/health');
});

module.exports = app;