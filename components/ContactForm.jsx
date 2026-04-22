'use client';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { site } from '@/lib/site';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');

  function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData(e.currentTarget);
    const name = data.get('name');
    const email = data.get('email');
    const phone = data.get('phone') || '—';
    const subject = data.get('subject') || 'Website enquiry';
    const message = data.get('message');
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    // Opens user's mail client — no backend required. Replace with API route later.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    setTimeout(() => setStatus('sent'), 600);
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 md:p-8 space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" />
        <Field label="Subject" name="subject" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message *</label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
          placeholder="Tell us how we can help or how you'd like to partner with us..."
        />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full md:w-auto">
        {status === 'sent' ? (<><CheckCircle2 className="h-4 w-4" /> Message ready — check your email app</>) : (<><Send className="h-4 w-4" /> Send Message</>)}
      </button>
      <p className="text-xs text-slate-500">
        We respect your privacy. Your details are used only to reply to your message.
      </p>
    </form>
  );
}

function Field({ label, name, type = 'text', required }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}{required && ' *'}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
      />
    </div>
  );
}
