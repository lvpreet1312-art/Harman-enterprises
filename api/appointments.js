const nodemailer = require('nodemailer');
require('dotenv').config();

// Email configuration
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false, 
      message: 'Method not allowed' 
    });
  }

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
}