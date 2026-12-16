import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ChevronDown, Mail, MapPin, Phone, Send, Star } from 'lucide-react';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const faqs = [
  ['How do I place an order?', 'Add dishes to your bag, choose Delivery or Dine-in, sign in, and click Confirm & Place Order.'],
  ['Do you offer home delivery?', 'Yes. Enter a complete address and 10-digit phone number during checkout.'],
  ['Can I order for dine-in?', 'Yes. Select Dine-in / Table and enter your table number during checkout.'],
  ['How can I track my order?', 'Sign in and open My Orders. Live updates appear automatically as the kitchen changes status.'],
  ['Can I cancel an order?', 'Please contact our support team immediately. Orders already being prepared may not be cancellable.'],
  ['Do you provide vegetarian dishes?', 'Yes. Use the menu category filters to find vegetarian dishes marked with a green indicator.'],
  ['Can I request less spicy food?', 'Yes. Enter your preference in the Special Kitchen Notes field at checkout.'],
  ['What payment methods are accepted?', 'This demo currently supports cash on delivery or cash payment for dine-in.'],
  ['How do I update my account details?', 'Sign out and contact Support with the changes you need.'],
  ['Who can access the Pantry dashboard?', 'Only users with Staff, Chef, or Admin roles can access the kitchen Pantry.'],
];

export function HelpPage() {
  const [open, setOpen] = useState(0);
  return (
    <main className="subpage info-page">
      <div className="page-title">
        <span className="eyebrow">Help Centre</span>
        <h1>Frequently Asked Questions</h1>
        <p className="muted">Quick answers to help you order and dine with Bonedi Heshel.</p>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <article className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
            <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
              <span>{question}</span><ChevronDown size={18} />
            </button>
            {open === index && <p>{answer}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}

export function SupportPage() {
  return (
    <main className="subpage info-page">
      <div className="page-title">
        <span className="eyebrow">Customer Support</span>
        <h1>We’re Here to Help</h1>
        <p className="muted">Contact our team for orders, delivery, or account assistance.</p>
      </div>
      <div className="info-card-grid">
        <a className="info-card" href="tel:+919876543210">
          <Phone size={24} /><span>Phone / WhatsApp</span><strong>+91 98765 43210</strong><small>Daily: 10:00 AM – 11:00 PM</small>
        </a>
        <a className="info-card" href="mailto:support@bonediheshel.com">
          <Mail size={24} /><span>Email Support</span><strong>support@bonediheshel.com</strong><small>Replies within 24 hours</small>
        </a>
        <div className="info-card">
          <MapPin size={24} /><span>Restaurant Address</span><strong>14 Heritage Lane, Kolkata</strong><small>West Bengal 700001, India</small>
        </div>
      </div>
    </main>
  );
}

export function CareersPage() {
  return (
    <main className="subpage info-page">
      <div className="page-title">
        <span className="eyebrow">Careers</span>
        <h1>Join the Bonedi Heshel Family</h1>
        <p className="muted">Build your career with a team that celebrates authentic Bengali food and hospitality.</p>
      </div>
      <div className="career-grid">
        {[
          ['Chef — Bengali Cuisine', 'Full-time · Kolkata', 'Experience with traditional Bengali recipes, mise en place, and kitchen hygiene.'],
          ['Restaurant Service Staff', 'Full-time · Kolkata', 'Friendly guest service, table management, and order coordination skills.'],
          ['Delivery Partner', 'Flexible · Kolkata', 'Own two-wheeler, valid license, and reliable knowledge of city routes.'],
        ].map(([title, detail, description]) => (
          <article className="career-card" key={title}>
            <Briefcase size={22} /><h3>{title}</h3><span>{detail}</span><p>{description}</p>
            <a className="button button-outline" href={`mailto:careers@bonediheshel.com?subject=${encodeURIComponent(`Application: ${title}`)}`}>Apply by Email</a>
          </article>
        ))}
      </div>
    </main>
  );
}

export function FeedbackPage({ user }) {
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    body.rating = rating;
    try {
      const response = await fetch(`${API}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Could not send feedback.');
      event.target.reset();
      setRating(5);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="subpage info-page">
      <div className="feedback-layout">
        <div className="page-title">
          <span className="eyebrow">Share Your Experience</span>
          <h1>Feedback</h1>
          <p className="muted">Your feedback is sent directly to the Bonedi Heshel owner and helps us improve.</p>
          <div className="rating-picker" aria-label="Choose a rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button type="button" key={value} onClick={() => setRating(value)} aria-label={`${value} stars`}>
                <Star size={26} fill={value <= rating ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
        </div>
        <form className="feedback-form form-stack" onSubmit={submit}>
          <div className="form-grid">
            <label>Your Name <span className="req">*</span><input name="name" required defaultValue={user?.name || ''} placeholder="Full name" /></label>
            <label>Email Address <span className="req">*</span><input name="email" type="email" required defaultValue={user?.email || ''} placeholder="you@example.com" /></label>
          </div>
          <label>Feedback Category
            <select name="category" defaultValue="Service">
              <option>Food</option><option>Delivery</option><option>Website</option><option>Service</option><option>Other</option>
            </select>
          </label>
          <label>Your Feedback <span className="req">*</span>
            <textarea name="message" rows="5" required maxLength="1000" placeholder="Tell us what we did well or how we can improve..." />
          </label>
          <button className="button button-primary" disabled={busy}>{busy ? 'Sending…' : 'Send Feedback'} <Send size={16} /></button>
        </form>
      </div>
    </main>
  );
}
