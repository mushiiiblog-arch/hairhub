import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, message } = body;

    if (!name || !phone || !service) {
      return NextResponse.json({ error: 'Name, phone, and service are required' }, { status: 400 });
    }

    const emailBody = `
New Lead from HairHub Website
==============================
Name: ${name}
Phone/WhatsApp: ${phone}
Email: ${email || 'Not provided'}
Service Needed: ${service}
Message: ${message || 'None'}

Time: ${new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })}
Source: hairhub.com.pk Contact Form
    `.trim();

    // Using fetch to send email via a free SMTP service
    // For Vercel deployment, you can add SMTP credentials as env variables
    // and use nodemailer, or use a service like Resend, Mailgun, etc.
    // For now we'll use a webhook approach that works out of the box
    
    // Option: Send via Formspree (free, no setup needed)
    // Replace 'YOUR_FORM_ID' with your Formspree form ID
    const formspreeId = process.env.FORMSPREE_ID || 'YOUR_FORM_ID';
    
    if (formspreeId !== 'YOUR_FORM_ID') {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, phone, email, service, message,
          _subject: `New Hair Transplant Lead: ${name} - ${service}`,
          _replyto: email || phone,
        }),
      });
      if (!res.ok) throw new Error('Email send failed');
    }

    // Log lead to console (visible in Vercel logs)
    console.log('NEW LEAD:', { name, phone, email, service, message, timestamp: new Date().toISOString() });

    return NextResponse.json({ success: true, message: 'Lead received successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
