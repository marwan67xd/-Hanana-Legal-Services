import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { firmData } from '@/lib/data';

// Form validation schema — mirrors the client-side schema in ContactForm.tsx
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  contactMethod: z.enum(['whatsapp', 'line', 'phone', 'email']),
  service: z.string().min(1),
  message: z.string().min(10),
  // Honeypot: real users never fill this; bots do.
  website: z.string().optional(),
});

// Simple in-memory rate limit (per server instance).
// For production at scale, swap this for Redis or Vercel KV.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX_REQUESTS) return false;

  record.count++;
  return true;
}

// Escape user input before inserting into the HTML email body.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    // Rate limit by client IP (best effort behind proxies).
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const data = contactSchema.parse(body);

    // Honeypot filled -> pretend success so bots get no signal.
    if (data.website) {
      return NextResponse.json({ success: true });
    }

    const serviceName =
      firmData.services.find((s) => s.id === data.service)?.title || data.service;

    const html = `
      <h2>New Contact Form Submission — ${escapeHtml(firmData.name)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td><strong>Preferred contact</strong></td><td>${escapeHtml(data.contactMethod)}</td></tr>
        <tr><td><strong>Service needed</strong></td><td>${escapeHtml(serviceName)}</td></tr>
      </table>
      <h3>Message</h3>
      <p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>
      <hr>
      <p style="color:#888;font-size:12px">Sent from the website contact form.</p>
    `;

    // --- Email sending via Resend ---
    // Set RESEND_API_KEY in .env.local. See .env.example for setup.
    // RESEND_FROM must be a verified sender domain, or use the default
    // onboarding@resend.dev which can only send TO your own Resend account email.
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL_TO || firmData.contact.email;
    const from =
      process.env.RESEND_FROM ||
      `${firmData.name} Website <onboarding@resend.dev>`;

    if (apiKey) {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: data.email,
        subject: `New enquiry: ${serviceName} — ${data.name}`,
        html,
      });
      if (error) {
        console.error('Resend error:', error);
        return NextResponse.json(
          { error: 'Failed to send message. Please call us directly.' },
          { status: 502 }
        );
      }
    } else {
      // No API key configured yet — log the submission so nothing is lost in dev.
      console.log('Contact form submission (email not configured):', {
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: serviceName,
        message: data.message,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid form data', details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
