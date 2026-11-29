'use client';

import React from 'react';
import Image from 'next/image';
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiShadcnui,
  SiRadixui,
  SiGreensock,
  SiThreedotjs,
  SiOpengl,
  SiReacthookform,
  SiDocusaurus,
  SiRedux,
  SiFramer,
  SiFastapi,
  SiPython,
  SiNodedotjs,
  SiSocketdotio,
  SiClerk,
  SiStripe,
  SiResend,
  SiPostgresql,
  SiQdrant,
  SiFirebase,
  SiMongodb,
  SiGooglegemini,
  SiAnthropic,
  SiVercel,
  SiHuggingface,
  SiOllama,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiDocker,
  SiGoogleanalytics,
  SiLinux,
  SiMysql,
  SiGnubash,
  SiMarkdown,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';
import { TbApi, TbDatabaseSearch, TbRoute, TbCube, TbWaveSine } from 'react-icons/tb';

interface TechIconProps {
  title: string;
  className?: string;
  size?: number;
}

export default function TechIcon({ title, className = 'w-5 h-5', size = 20 }: TechIconProps) {
  const norm = title.toLowerCase().trim();

  // 1. Local SVGs for specialized tools in public/icons/tools/
  if (norm.includes('openai')) {
    return (
      <Image
        src="/icons/tools/openai.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm === 'neon') {
    return (
      <Image
        src="/icons/tools/neon.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm.includes('better auth')) {
    return (
      <Image
        src="/icons/tools/better-auth.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm.includes('indesign')) {
    return (
      <Image
        src="/icons/tools/indesign.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm === 'mcp' || norm.includes('mcp agent')) {
    return (
      <Image
        src="/icons/tools/mcp.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm.includes('jwt')) {
    return (
      <Image
        src="/icons/tools/jwt.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm.includes('prompt engineering')) {
    return (
      <Image
        src="/icons/tools/prompt-engineering.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }
  if (norm.includes('context engineering')) {
    return (
      <Image
        src="/icons/tools/context-engineering.svg"
        alt={title}
        width={size}
        height={size}
        className={`${className} object-contain`}
      />
    );
  }

  // 2. Custom inline SVGs for tools without direct react-icons
  if (norm.includes('photoshop')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#001E36" />
        <path
          d="M6 7.5h3.6c1.8 0 2.9 1 2.9 2.5s-1.1 2.5-2.9 2.5H7.7v4H6V7.5zm1.7 3.6h1.7c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1H7.7v2.2zm7.4 2.1c.7-.4 1.5-.6 2.3-.6.9 0 1.4.4 1.4 1s-.5.9-1.5 1.2c-1.8.5-2.8 1.2-2.8 2.5 0 1.5 1.3 2.5 3 2.5 1 0 1.9-.3 2.6-.8l-.5-1.3c-.6.4-1.3.6-2 .6-.9 0-1.4-.4-1.4-1s.5-.9 1.6-1.3c1.7-.5 2.7-1.2 2.7-2.4 0-1.6-1.3-2.5-2.9-2.5-1 0-1.9.3-2.5.7l.5 1.4z"
          fill="#31A8FF"
        />
      </svg>
    );
  }

  if (norm.includes('illustrator')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#330000" />
        <path
          d="M6.2 16.5l3.2-9h1.7l3.2 9h-1.8l-.8-2.3H8.3l-.7 2.3H6.2zm2.6-3.8h2.4l-1.2-3.7-1.2 3.7zm7.5-3.6h1.6v7.4h-1.6V9.1zm.8-2.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          fill="#FF9A00"
        />
      </svg>
    );
  }

  if (norm.includes('canva')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="11" fill="url(#canva_grad)" />
        <path
          d="M14.5 14.8c-.8.8-1.9 1.2-3.1 1.2-2.4 0-4.1-1.8-4.1-4.2s1.7-4.2 4.1-4.2c1.2 0 2.2.4 3 1.2l-1.1 1.2c-.5-.6-1.1-.9-1.9-.9-1.5 0-2.5 1.2-2.5 2.7s1 2.7 2.5 2.7c.8 0 1.4-.3 1.9-.8l1.2 1z"
          fill="#ffffff"
        />
        <defs>
          <linearGradient id="canva_grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (norm.includes('playwright')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#2EAD33" />
        <path
          d="M7 6c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2H7zm3 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-5 5.5c.8 1 2 1.5 3 1.5s2.2-.5 3-1.5"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (norm.includes('groq')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#F55036" />
        <path
          d="M13 3L6 13h5l-2 8 9-11h-5l2-7z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (norm.includes('zustand')) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#443E38" />
        <circle cx="9" cy="10" r="1.5" fill="#FFFFFF" />
        <circle cx="15" cy="10" r="1.5" fill="#FFFFFF" />
        <ellipse cx="12" cy="14" rx="2.5" ry="1.8" fill="#FFFFFF" />
        <path d="M7 6a2 2 0 0 1 2 2M17 6a2 2 0 0 0-2 2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 3. React Icons Mapping
  const iconProps = { size, className, style: { width: size, height: size } };

  if (norm === 'next.js' || norm.includes('next.js server actions')) {
    return <SiNextdotjs {...iconProps} color="#000000" />;
  }
  if (norm === 'react') {
    return <SiReact {...iconProps} color="#61DAFB" />;
  }
  if (norm.includes('typescript')) {
    return <SiTypescript {...iconProps} color="#3178C6" />;
  }
  if (norm.includes('javascript')) {
    return <SiJavascript {...iconProps} color="#F7DF1E" />;
  }
  if (norm.includes('tailwind')) {
    return <SiTailwindcss {...iconProps} color="#06B6D4" />;
  }
  if (norm.includes('html5')) {
    return <SiHtml5 {...iconProps} color="#E34F26" />;
  }
  if (norm.includes('css3') || norm === 'css') {
    return <FaCss3Alt {...iconProps} color="#1572B6" />;
  }
  if (norm.includes('shadcn')) {
    return <SiShadcnui {...iconProps} color="#000000" />;
  }
  if (norm.includes('radix')) {
    return <SiRadixui {...iconProps} color="#161618" />;
  }
  if (norm.includes('gsap')) {
    return <SiGreensock {...iconProps} color="#88CE02" />;
  }
  if (norm.includes('three.js')) {
    return <SiThreedotjs {...iconProps} color="#000000" />;
  }
  if (norm.includes('webgl') || norm.includes('ogl')) {
    return <SiOpengl {...iconProps} color="#5586A4" />;
  }
  if (norm.includes('lenis')) {
    return <TbWaveSine {...iconProps} color="#FF492D" />;
  }
  if (norm.includes('react hook form')) {
    return <SiReacthookform {...iconProps} color="#EC5990" />;
  }
  if (norm.includes('docusaurus')) {
    return <SiDocusaurus {...iconProps} color="#3ECC5F" />;
  }
  if (norm.includes('redux')) {
    return <SiRedux {...iconProps} color="#764ABC" />;
  }
  if (norm.includes('framer')) {
    return <SiFramer {...iconProps} color="#0055FF" />;
  }
  if (norm.includes('fastapi') || norm.includes('sqlmodel')) {
    return <SiFastapi {...iconProps} color="#009688" />;
  }
  if (norm.includes('python')) {
    return <SiPython {...iconProps} color="#3776AB" />;
  }
  if (norm.includes('node.js')) {
    return <SiNodedotjs {...iconProps} color="#5FA04E" />;
  }
  if (norm.includes('rest api')) {
    return <TbApi {...iconProps} color="#FF492D" />;
  }
  if (norm.includes('websocket')) {
    return <SiSocketdotio {...iconProps} color="#010101" />;
  }
  if (norm.includes('clerk') || norm.includes('nextauth') || norm.includes('neonauth')) {
    return <SiClerk {...iconProps} color="#6C47FF" />;
  }
  if (norm.includes('stripe')) {
    return <SiStripe {...iconProps} color="#635BFF" />;
  }
  if (norm.includes('resend') || norm.includes('web3forms')) {
    return <SiResend {...iconProps} color="#000000" />;
  }
  if (norm.includes('rag')) {
    return <TbDatabaseSearch {...iconProps} color="#FF492D" />;
  }
  if (norm.includes('openrouter')) {
    return <TbRoute {...iconProps} color="#6366F1" />;
  }
  if (norm.includes('spline')) {
    return <TbCube {...iconProps} color="#8B5CF6" />;
  }
  if (norm.includes('postgres') || norm.includes('pgvector')) {
    return <SiPostgresql {...iconProps} color="#4169E1" />;
  }
  if (norm.includes('qdrant')) {
    return <SiQdrant {...iconProps} color="#DC2626" />;
  }
  if (norm.includes('firebase')) {
    return <SiFirebase {...iconProps} color="#FFCA28" />;
  }
  if (norm.includes('mongodb')) {
    return <SiMongodb {...iconProps} color="#47A248" />;
  }
  if (norm.includes('gemini')) {
    return <SiGooglegemini {...iconProps} color="#8E75FF" />;
  }
  if (norm.includes('claude') || norm.includes('anthropic')) {
    return <SiAnthropic {...iconProps} color="#D97706" />;
  }
  if (norm.includes('vercel')) {
    return <SiVercel {...iconProps} color="#000000" />;
  }
  if (norm.includes('hugging face')) {
    return <SiHuggingface {...iconProps} color="#FFD21E" />;
  }
  if (norm.includes('ollama')) {
    return <SiOllama {...iconProps} color="#000000" />;
  }
  if (norm.includes('figma')) {
    return <SiFigma {...iconProps} color="#F24E1E" />;
  }
  if (norm.includes('actions') && norm.includes('github')) {
    return <SiGithubactions {...iconProps} color="#2088FF" />;
  }
  if (norm.includes('github')) {
    return <SiGithub {...iconProps} color="#181717" />;
  }
  if (norm.includes('git')) {
    return <SiGit {...iconProps} color="#F05032" />;
  }
  if (norm.includes('docker')) {
    return <SiDocker {...iconProps} color="#2496ED" />;
  }
  if (norm.includes('analytics')) {
    return <SiGoogleanalytics {...iconProps} color="#E37400" />;
  }
  if (norm.includes('linux') || norm.includes('wsl')) {
    return <SiLinux {...iconProps} color="#FCC624" />;
  }
  if (norm.includes('sql') && !norm.includes('model')) {
    return <SiMysql {...iconProps} color="#4479A1" />;
  }
  if (norm.includes('bash') || norm.includes('powershell')) {
    return <SiGnubash {...iconProps} color="#4EAA25" />;
  }
  if (norm.includes('markdown')) {
    return <SiMarkdown {...iconProps} color="#000000" />;
  }

  // 4. Default fallback: Clean letter badge
  const initials = title
    .split(/[\s./-]+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() || '')
    .join('');

  return (
    <span className="font-label font-bold text-[11px] text-[#0B0B0B] select-none tracking-tight">
      {initials || 'AI'}
    </span>
  );
}
