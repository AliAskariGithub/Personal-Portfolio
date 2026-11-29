'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

export default function ContactForm({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const isLight = variant === 'light';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const resetStatusSoon = () => {
    setTimeout(() => setStatus('idle'), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_API_KEY,
          name: formData.name,
          email: formData.email,
          reason: formData.reason,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        Swal.fire({
          title: 'Success!',
          text: 'Message has been sent successfully! You will be contacted soon.',
          icon: 'success',
        });
        setFormData({ name: '', email: '', reason: '', message: '' });
      } else {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      Swal.fire({
        title: 'Error!',
        text: 'Failed to send your message. Please try again later.',
        icon: 'error',
      });
    } finally {
      resetStatusSoon();
    }
  };

  const inputClass = isLight
    ? 'w-full font-sans bg-[#F5F5F5] border border-black/[0.08] focus:border-[#FF492D] focus:bg-white focus:outline-none transition-all text-[#0B0B0B] placeholder:text-[#9A9A9A]'
    : 'w-full font-sans focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all';

  const labelClass = 'font-label font-semibold block mb-1.5 tracking-[0.12em] uppercase text-[10.5px]';

  const inputStyle = isLight
    ? {
        minHeight: '48px',
        padding: '12px 14px',
        borderRadius: '8px',
        fontSize: '14px',
      }
    : {
        background: 'rgba(182,180,189,0.20)',
        border: '1px solid transparent',
        minHeight: '48px',
        padding: '12px 14px',
        borderRadius: '8px',
        color: 'white',
        fontSize: '14px',
      };

  const labelStyle = isLight
    ? {
        color: '#8C8C8C',
      }
    : {
        color: '#888888',
      };

  const optionClass = isLight
    ? 'text-[#0B0B0B] bg-white'
    : 'text-white/45 hover:text-white bg-bg transition-all duration-150';

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 sm:gap-5"
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex gap-4 sm:gap-5 flex-col sm:flex-row">
        <div className="flex-1">
          <label htmlFor="name" className={labelClass} style={labelStyle}>Name</label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={inputStyle}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div className="flex-1">
          <label htmlFor="email" className={labelClass} style={labelStyle}>Email</label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={inputStyle}
            className={inputClass}
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className={labelClass} style={labelStyle}>Reason</label>
        <select
          id="reason"
          required
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          style={{ ...inputStyle, height: 'auto' }}
          className={inputClass}
        >
          <option className={optionClass} value="">Looking for...</option>
          <option className={optionClass} value="web-development">web development</option>
          <option className={optionClass} value="brand-design">brand design</option>
          <option className={optionClass} value="digital-marketing">digital marketing</option>
          <option className={optionClass} value="seo">SEO</option>
          <option className={optionClass} value="video-editing">video editing</option>
          <option className={optionClass} value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass} style={labelStyle}>Message</label>
        <textarea
          id="message"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          style={{ ...inputStyle, minHeight: '110px', resize: 'vertical' }}
          className={inputClass}
          placeholder="Tell me about your project..."
        />
      </div>

      <motion.button
        type="submit"
        disabled={status === 'loading'}
        className="w-full min-h-[48px] rounded-full font-label font-semibold uppercase tracking-[0.12em] text-[12px] text-white transition-colors disabled:opacity-70"
        style={{ background: status === 'success' ? '#22c55e' : status === 'error' ? '#ef4444' : '#FF492D' }}
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.98 }}
      >
        {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : status === 'error' ? 'Error - Try Again' : 'Send Message'}
      </motion.button>
    </motion.form>
  );
}