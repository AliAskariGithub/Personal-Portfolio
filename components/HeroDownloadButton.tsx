'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Check } from 'react-feather';

interface HeroDownloadButtonProps {
  href: string;
  downloadFilename?: string;
  label: string;
  completedLabel: string;
  variant: 'outline' | 'filled';
  initialX: number;
  delay: number;
}

export default function HeroDownloadButton({
  href,
  downloadFilename,
  label,
  completedLabel,
  variant,
  initialX,
  delay,
}: HeroDownloadButtonProps) {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);

  const handleDownload = () => {
    if (status !== 'idle') return;

    setStatus('downloading');
    setProgress(0);

    // Trigger actual browser download
    const link = document.createElement('a');
    link.href = href;
    if (downloadFilename) {
      link.download = downloadFilename;
    } else {
      link.download = href.split('/').pop() || 'download';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Progress animation over 2.2 seconds
    const duration = 2200;
    const intervalTime = 40;
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const currentPct = Math.min(100, Math.round((currentStep / totalSteps) * 100));
      setProgress(currentPct);

      if (currentStep >= totalSteps) {
        clearInterval(interval);
        setStatus('completed');
      }
    }, intervalTime);
  };

  const isOutline = variant === 'outline';
  const isCompleted = status === 'completed';
  const isDownloading = status === 'downloading';

  return (
    <motion.button
      type="button"
      onClick={handleDownload}
      disabled={isCompleted || isDownloading}
      className={`group relative flex items-center justify-center gap-3 p-4 rounded-xl flex-1 overflow-hidden select-none transition-all ${
        isCompleted
          ? 'cursor-not-allowed opacity-90'
          : isDownloading
          ? 'cursor-wait'
          : 'cursor-pointer'
      }`}
      style={{
        background: isCompleted
          ? isOutline
            ? 'rgba(157,76,204,0.12)'
            : 'linear-gradient(135deg, rgba(157,76,204,0.7), rgba(46,182,125,0.4))'
          : isOutline
          ? 'transparent'
          : '#9D4CCC',
        border: isCompleted
          ? '2px solid rgba(46, 213, 115, 0.6)'
          : isOutline
          ? '2px solid #9D4CCC'
          : '2px solid transparent',
        boxShadow: isCompleted
          ? '0 0 20px rgba(46, 213, 115, 0.25)'
          : isOutline
          ? 'none'
          : 'var(--shadow-card)',
      }}
      initial={{ opacity: 0, x: initialX }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        !isCompleted && !isDownloading
          ? { y: -5, scale: 1.02, background: isOutline ? 'rgba(157,76,204,0.12)' : '#8c3eb8' }
          : {}
      }
      whileTap={!isCompleted && !isDownloading ? { scale: 0.98 } : {}}
      aria-label={isCompleted ? completedLabel : label}
    >
      {/* Background Animated Pattern (for filled variant when idle) */}
      {!isOutline && !isDownloading && !isCompleted && (
        <motion.div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(255,255,255,0.4) 0%, transparent 60%)',
          }}
          animate={{ x: [0, -10, 0], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}

      {/* Progress Bar Fill during Downloading */}
      <AnimatePresence>
        {isDownloading && (
          <motion.div
            className="absolute left-0 top-0 bottom-0 pointer-events-none"
            style={{
              width: `${progress}%`,
              background: isOutline
                ? 'linear-gradient(90deg, rgba(157,76,204,0.3), rgba(196,126,245,0.45))'
                : 'linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.35))',
            }}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'linear', duration: 0.05 }}
          />
        )}
      </AnimatePresence>

      {/* Shimmer line on active progress edge */}
      {isDownloading && (
        <motion.div
          className="absolute top-0 bottom-0 w-1 pointer-events-none"
          style={{
            left: `${progress}%`,
            background: '#ffffff',
            boxShadow: '0 0 8px #ffffff',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center gap-2.5">
        {/* State Icon */}
        {isCompleted ? (
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            className="flex items-center justify-center w-5 h-5 rounded-full bg-green-400/20 text-green-400"
          >
            <Check size={14} strokeWidth={3} />
          </motion.div>
        ) : isDownloading ? (
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center"
          >
            <Download
              size={20}
              className={isOutline ? 'text-[#c47ef5]' : 'text-white'}
            />
          </motion.div>
        ) : (
          <Download
            size={20}
            className={isOutline ? 'text-purple' : 'text-white'}
          />
        )}

        {/* Text */}
        <span
          className={`font-poppins font-semibold text-sm sm:text-base transition-colors ${
            isCompleted
              ? 'text-green-300'
              : isOutline
              ? 'text-purple'
              : 'text-white'
          }`}
        >
          {isCompleted
            ? completedLabel
            : isDownloading
            ? `Downloading... ${progress}%`
            : label}
        </span>
      </div>
    </motion.button>
  );
}
