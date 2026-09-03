'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

export default function ContactForm() {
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

  const inputClass =
    'w-full focus:outline-none focus:ring-2 focus:ring-purple/50 focus:border-purple transition-all';

  const inputStyle = {
    background: 'rgba(182,180,189,0.20)',
    border: '1px solid transparent',
    minHeight: '48px',
    padding: '12px 14px',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontFamily: 'Poppins, sans-serif',
  };

  const labelStyle = {
    fontSize: '12px',
    color: '#888888',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: 500,
    marginBottom: '6px',
    display: 'block',
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 sm:gap-5"
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex gap-4 sm:gap-5 flex-col sm:flex-row">
        <div className="flex-1">
          <label htmlFor="name" style={labelStyle}>Name</label>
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
          <label htmlFor="email" style={labelStyle}>Email</label>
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
        <label htmlFor="reason" style={labelStyle}>Reason</label>
        <select
          id="reason"
          required
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          style={{ ...inputStyle, height: 'auto' }}
          className={inputClass}
        >
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="">Looking for...</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="web-development">web development</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="brand-design">brand design</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="digital-marketing">digital marketing</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="seo">SEO</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="video-editing">video editing</option>
          <option className='text-white/45 hover:text-white bg-bg transition-all duration-150' value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" style={labelStyle}>Message</label>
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
        className="w-full min-h-[48px] rounded-lg font-poppins font-bold text-sm text-white transition-colors disabled:opacity-70"
        style={{ background: status === 'success' ? '#22c55e' : status === 'error' ? '#ef4444' : '#9D4CCC' }}
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
      >
        {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : status === 'error' ? 'Error - Try Again' : 'Send Message'}
      </motion.button>
    </motion.form>
  );
}