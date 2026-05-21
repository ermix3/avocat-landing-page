/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Award, Activity } from 'lucide-react';
import { BENEFITS } from '../data';

// Component to dynamically resolve Lucide icons
const BenefitIcon = ({ name, className }: { name: string; className?: string }) => {
  const iconProps = { className: className || "w-7 h-7", strokeWidth: 1.5 };
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck {...iconProps} />;
    case 'Zap':
      return <Zap {...iconProps} />;
    case 'Award':
      return <Award {...iconProps} />;
    case 'Activity':
      return <Activity {...iconProps} />;
    default:
      return <ShieldCheck {...iconProps} />;
  }
};

export default function WhyUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="why-us" className="relative py-28 bg-[#050b14] overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-4" id="whyus-title">
            لماذا نحن ؟
          </h2>
          
          {/* Custom golden separator */}
          <div className="flex items-center gap-3 w-40 mt-1" id="whyus-separator">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-brand-gold/80" />
            <span className="w-2.5 h-2.5 rotate-45 bg-transparent border-2 border-brand-gold flex items-center justify-center">
              <span className="w-1 h-1 bg-brand-gold rounded-full" />
            </span>
            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-brand-gold/80" />
          </div>
        </div>

        {/* 4 Items Layout Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          id="whyus-grid"
        >
          {BENEFITS.map((benefit) => (
            <motion.div
              key={benefit.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className="flex flex-col items-center text-center p-8 bg-brand-blue-light/20 hover:bg-brand-blue-light/40 border border-brand-gold/5 hover:border-brand-gold/20 rounded-xl transition-all duration-300 relative group"
              id={`whyus-item-${benefit.id}`}
            >
              {/* Highlight bar inside card */}
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon component with background radial rings */}
              <div
                className="mb-6 w-16 h-16 rounded-full flex items-center justify-center text-brand-gold bg-brand-gold/5 border border-brand-gold/15 group-hover:bg-brand-gold/10 group-hover:border-brand-gold/30 transition-all duration-300 relative shadow-inner group-hover:rotate-12"
                id={`whyus-icon-${benefit.id}`}
              >
                <BenefitIcon name={benefit.iconName} className="w-7 h-7 text-brand-gold" />
                <div className="absolute inset-0 rounded-full border border-brand-gold/10 scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-ping" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-gold transition-colors duration-200 font-display">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-200">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
