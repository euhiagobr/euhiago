
'use client';
import { motion } from 'framer-motion';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

interface LinkButtonProps {
  href: string;
  iconName: 'instagram' | 'whatsapp' | 'mail';
  label: string;
  delay?: number;
}

const iconMap = {
  instagram: Instagram,
  whatsapp: MessageCircle,
  mail: Mail,
};

export function LinkButton({ href, iconName, label, delay = 0 }: LinkButtonProps) {
  const Icon = iconMap[iconName];

  return (
    <motion.a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-full p-4 flex items-center gap-4 glass rounded-2xl transition-all duration-300 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] overflow-hidden"
    >
      {/* Efeito de brilho ao passar o mouse */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:animate-shine bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform" />
      
      <div className="relative p-2.5 rounded-xl bg-white/5 group-hover:bg-primary-blue/20 transition-colors duration-300">
        <Icon className="w-6 h-6 text-white group-hover:text-primary-blue transition-colors duration-300" />
      </div>
      
      <span className="relative flex-1 text-white font-medium text-[16px] md:text-lg tracking-wide truncate">
        {label}
      </span>
      
      <div className="relative w-8 h-8 flex items-center justify-center rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </motion.a>
  );
}
