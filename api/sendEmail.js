// Example Vercel/Netlify serverless function for contact form
// Path: /api/sendEmail.js (Vercel) or /functions/sendEmail.js (Netlify)

const fetch = require('node-fetch');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, subject, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // using SendGrid as example
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const SENDGRID_FROM = process.env.SENDGRID_FROM || 'noreply@landminesoft.com';

    const payload = {
      personalizations: [
        {
          to: [{ email: 'hello@landminesoft.com' }],
          subject: `Contact form: ${subject || 'General Inquiry'}`,
        },
      ],
      from: { email: SENDGRID_FROM, name: name || 'Guest' },
      content: [
        {
          type: 'text/plain',
          value: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage:\n${message}`,
        },
      ],
    };

    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('SendGrid error', text);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ message: 'Email sent' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};