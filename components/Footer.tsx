'use client';

import { motion } from 'framer-motion';
import { GitHub, Twitter, Linkedin, Instagram, Facebook, Mail } from 'react-feather';

const socialLinks = [
  { icon: GitHub, href: 'https://github.com/AliAskariGithub', label: 'GitHub', color: '#888' },
  { icon: Twitter, href: 'https://x.com/aliaskaridev', label: 'X (Twitter)', color: '#1DA1F2' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/aliaskaridev', label: 'LinkedIn', color: '#0A66C2' },
  { icon: Instagram, href: 'https://www.instagram.com/aliaskaridev', label: 'Instagram', color: '#E4405F' },
  { icon: Facebook, href: 'https://www.facebook.com/aliaskaridev', label: 'Facebook', color: '#1877F2' },
  { icon: Mail, href: 'mailto:syedaliaskrizaidi1@gmail.com', label: 'Email', color: '#9D4CCC' },
];

export default function Footer() {
  return (
    <footer className="w-full py-16 flex flex-col items-center justify-center gap-6 text-center border-t border-white/5 mt-12">
      {/* Social Links */}
      <div className="flex flex-wrap justify-center items-center gap-4">
        {socialLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-400 transition-colors hover:text-white"
            whileHover={{ scale: 1.15, borderColor: link.color, color: link.color }}
            whileTap={{ scale: 0.95 }}
          >
            <link.icon size={16} />
          </motion.a>
        ))}
      </div>

      <p className="font-poppins text-sm" style={{ color: '#998f8f' }}>
        © 2026 Ali Askari — Agentic AI Developer & Full-Stack Engineer. All rights reserved.
      </p>
    </footer>
  );
}
