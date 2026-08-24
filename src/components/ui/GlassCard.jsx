import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  initialOpacity = 0,
  delay = 0,
}) => {
  const CardComponent = hoverEffect ? motion.div : 'div';

  return (
    <CardComponent
      initial={{ opacity: initialOpacity, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverEffect ? { y: -6, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 ${
        hoverEffect ? 'hover:border-indigo-500/30 hover:shadow-indigo-500/10' : ''
      } ${className}`}
    >
      {/* Decorative ambient corner glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      {children}
    </CardComponent>
  );
};
