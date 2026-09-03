'use client';

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';
import { Home, Folder, Briefcase, Tool, Edit, User } from 'react-feather';
import { usePathname } from 'next/navigation';
import { useState, useRef } from 'react';

interface NavItem {
  icon: typeof Home;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: Home,      label: 'Home',       href: '/' },
  { icon: User,      label: 'About',      href: '/about' },
  { icon: Folder,    label: 'Projects',   href: '/projects' },
  { icon: Briefcase, label: 'Experience', href: '/experience' },
  { icon: Tool,      label: 'Tools',      href: '/tools' },
  { icon: Edit,      label: 'Thoughts',   href: '/blog' },
];

/* ── Individual Desktop Dock Item with proximity magnification ─ */
function DesktopDockItem({
  item,
  mouseX,
  isActive,
}: {
  item: NavItem;
  mouseX: MotionValue<number>;
  isActive: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Calculate horizontal distance from cursor to this item's center
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - (bounds.x + bounds.width / 2);
  });

  // Smooth magnification curve: 44px default -> 58px peak
  const sizeSync = useTransform(distance, [-130, 0, 130], [44, 58, 44]);
  const size = useSpring(sizeSync, { mass: 0.1, stiffness: 360, damping: 24 });

  // Icon scale: 1 -> 1.32 peak
  const iconScaleSync = useTransform(distance, [-130, 0, 130], [1, 1.3, 1]);
  const iconScale = useSpring(iconScaleSync, { mass: 0.1, stiffness: 360, damping: 24 });

  const Icon = item.icon;

  return (
    <div className="relative flex flex-col items-center">
      {/* Tooltip on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute -top-10 pointer-events-none z-30"
            initial={{ opacity: 0, y: 5, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.88 }}
            transition={{ duration: 0.15 }}
          >
            <div
              className="px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap shadow-xl"
              style={{
                background: 'rgba(18, 18, 24, 0.96)',
                border: '1px solid rgba(157, 76, 204, 0.35)',
                color: '#f0eef8',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.5), 0 0 8px rgba(157, 76, 204, 0.2)',
              }}
            >
              {item.label}
              <div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
                style={{
                  background: 'rgba(18, 18, 24, 0.96)',
                  borderRight: '1px solid rgba(157, 76, 204, 0.35)',
                  borderBottom: '1px solid rgba(157, 76, 204, 0.35)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dock Item Button */}
      <motion.a
        ref={ref}
        href={item.href}
        style={{ width: size, height: size }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center justify-center rounded-xl cursor-pointer select-none"
        whileTap={{ scale: 0.9 }}
        aria-label={item.label}
      >
        {/* Active Pill Background */}
        {isActive ? (
          <motion.div
            layoutId="activeDockGlow"
            className="absolute inset-0 rounded-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(157,76,204,0.32), rgba(120,50,170,0.18))',
              border: '1px solid rgba(157, 76, 204, 0.45)',
              boxShadow: '0 0 16px rgba(157,76,204,0.28), inset 0 0 8px rgba(157,76,204,0.22)',
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        ) : (
          <div
            className={`absolute inset-0 rounded-xl transition-all duration-200 ${
              isHovered
                ? 'bg-white/[0.08] border border-white/10'
                : 'bg-transparent border border-transparent'
            }`}
          />
        )}

        {/* Icon */}
        <motion.div style={{ scale: iconScale }} className="relative z-10 flex items-center justify-center">
          <Icon
            size={19}
            strokeWidth={isActive ? 2.2 : 1.8}
            className={`transition-colors duration-200 ${
              isActive ? 'text-[#c47ef5]' : isHovered ? 'text-white' : 'text-[#888396]'
            }`}
          />
        </motion.div>

        {/* macOS Dock dot under active app */}
        {isActive && (
          <span
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
            style={{
              background: '#9D4CCC',
              boxShadow: '0 0 8px #9D4CCC, 0 0 2px #ffffff',
            }}
          />
        )}
      </motion.a>
    </div>
  );
}

/* ── Main Dock Component ────────────────────────────────────── */
export default function NavBar() {
  const pathname = usePathname();
  const mouseX = useMotionValue(Infinity);

  return (
    <>
      {/* ── DESKTOP DOCK (md screens and up) ──────────────────── */}
      <nav className="hidden md:block fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          onMouseMove={e => mouseX.set(e.pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="relative flex items-end gap-1.5 px-3 py-2 rounded-2xl"
          style={{
            background: 'rgba(12, 12, 16, 0.78)',
            backdropFilter: 'blur(24px) saturate(190%)',
            WebkitBackdropFilter: 'blur(24px) saturate(190%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow:
              '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(157, 76, 204, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          }}
          initial={{ opacity: 0, y: -24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Subtle top reflection sheen */}
          <div
            className="absolute top-0 left-6 right-6 h-px rounded-full pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), rgba(157,76,204,0.3), transparent)',
            }}
          />

          {/* Dock Items */}
          {navItems.map(item => (
            <DesktopDockItem
              key={item.href}
              item={item}
              mouseX={mouseX}
              isActive={pathname === item.href}
            />
          ))}

          {/* Dock divider */}
          <div className="w-px h-7 mx-1 self-center bg-white/10" />

          {/* Quick Hire Action */}
          <motion.a
            href="/#contact"
            className="flex items-center gap-1.5 px-3 h-10 rounded-xl font-mono text-xs font-medium cursor-pointer transition-all self-center select-none"
            style={{
              background: 'linear-gradient(135deg, rgba(157,76,204,0.22), rgba(120,50,170,0.12))',
              border: '1px solid rgba(157, 76, 204, 0.4)',
              color: '#c47ef5',
            }}
            whileHover={{
              scale: 1.05,
              background: 'linear-gradient(135deg, rgba(157,76,204,0.35), rgba(120,50,170,0.25))',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span>Hire</span>
          </motion.a>
        </motion.div>
      </nav>

      {/* ── MOBILE DOCK (compact floating pill) ───────────────── */}
      <nav className="md:hidden fixed top-3 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]">
        <motion.div
          className="relative flex items-center gap-1 px-2 py-1.5 rounded-2xl"
          style={{
            background: 'rgba(12, 12, 16, 0.88)',
            backdropFilter: 'blur(24px) saturate(190%)',
            WebkitBackdropFilter: 'blur(24px) saturate(190%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow:
              '0 12px 32px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(157, 76, 204, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
          }}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {navItems.map(item => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <motion.a
                key={item.href}
                href={item.href}
                className="relative flex items-center justify-center w-10 h-10 rounded-xl"
                whileTap={{ scale: 0.86 }}
                aria-label={item.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveDock"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'rgba(157, 76, 204, 0.25)',
                      border: '1px solid rgba(157, 76, 204, 0.45)',
                    }}
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={isActive ? 'text-[#c47ef5]' : 'text-[#8a8599]'}
                />
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#9D4CCC]"
                  />
                )}
              </motion.a>
            );
          })}
        </motion.div>
      </nav>
    </>
  );
}
