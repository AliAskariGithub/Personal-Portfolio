'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import StaggeredMenu, {
  StaggeredMenuItem,
  StaggeredMenuSocialItem,
} from '@/components/motion/StaggeredMenu';

const MENU_ITEMS: StaggeredMenuItem[] = [
  { label: 'Home', ariaLabel: 'Go to homepage', link: '/' },
  { label: 'About', ariaLabel: 'About Ali Askari', link: '/about' },
  { label: 'Services', ariaLabel: 'Services and capabilities', link: '/services' },
  { label: 'Projects', ariaLabel: 'All projects and portfolio', link: '/projects' },
  { label: 'Blog', ariaLabel: 'Read engineering articles', link: '/blog' },
  { label: 'Contact', ariaLabel: 'Get in touch with Ali Askari', link: '/contact' },
];

const SOCIAL_ITEMS: StaggeredMenuSocialItem[] = [
  { label: 'GitHub', link: 'https://github.com/AliAskariGithub' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/aliaskaridev' },
  { label: 'X', link: 'https://x.com/aliaskaridev' },
  { label: 'Instagram', link: 'https://www.instagram.com/aliaskaridev' },
  { label: 'Facebook', link: 'https://www.facebook.com/aliaskaridev' },
];

export default function SiteMenu() {
  const pathname = usePathname();
  const [overLightSurface, setOverLightSurface] = useState(false);

  // Switch closed button ink dynamically between white (dark bands/footer/hero) and black (#FDFDFD sections)
  useEffect(() => {
    const updateContrast = () => {
      const surfaceEl =
        document.getElementById('about') || document.getElementById('page-surface');
      const footerEl = document.getElementById('site-footer');
      if (!surfaceEl) {
        setOverLightSurface(false);
        return;
      }
      const surfaceTop = surfaceEl.getBoundingClientRect().top;
      const footerTop = footerEl ? footerEl.getBoundingClientRect().top : Infinity;

      const overDarkSection = Array.from(
        document.querySelectorAll<HTMLElement>('[data-cursor-bg="dark"]')
      ).some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= 72 && rect.bottom > 72;
      });

      setOverLightSurface(surfaceTop <= 72 && footerTop > 72 && !overDarkSection);
    };

    updateContrast();
    window.addEventListener('scroll', updateContrast, { passive: true });
    window.addEventListener('resize', updateContrast, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateContrast);
      window.removeEventListener('resize', updateContrast);
    };
  }, [pathname]);

  return (
    <StaggeredMenu
      position="right"
      items={MENU_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials
      displayItemNumbering
      showLogo={false}
      isFixed
      menuButtonColor={overLightSurface ? '#0B0B0B' : '#FFFFFF'}
      openMenuButtonColor="#0B0B0B"
      changeMenuColorOnOpen
      colors={['#141414', '#FF492D']}
      accentColor="#FF492D"
      closeOnClickAway
    />
  );
}
