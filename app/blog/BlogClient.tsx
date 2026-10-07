'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'react-feather';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import BlogCard from '@/components/BlogCard';
import Footer from '@/components/Footer';
import { blogPosts } from '@/data/blog';

export default function BlogClient() {
  return (
    <main className="pt-[90px] sm:pt-[120px] lg:pt-[160px] pb-20 px-4 sm:px-6 lg:px-0">
      <div className="max-w-[1140px] mx-auto">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-purple mb-8 hover:underline"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeading>AI & DESIGN THOUGHTS</SectionHeading>
          <p className="font-poppins mb-8 max-w-lg" style={{ color: '#998f8f', fontSize: '16px' }}>
            Insights on building intelligent systems, full-stack development, and the intersection of AI and design.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.slug} {...post} index={index} />
          ))}
        </div>

        <Footer />
      </div>
    </main>
  );
}
