/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Scale, Briefcase, ShieldAlert, Gavel, FileText, Users } from 'lucide-react';
import { SERVICES } from '../data';

// Custom component to resolve Lucide Icon statically
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const iconProps = { className: className || "w-8 h-8", strokeWidth: 1.5 };
  switch (name) {
    case 'Scale':
      return <Scale {...iconProps} />;
    case 'Briefcase':
      return <Briefcase {...iconProps} />;
    case 'ShieldAlert':
      return <ShieldAlert {...iconProps} />;
    case 'Gavel':
      return <Gavel {...iconProps} />;
    case 'FileText':
      return <FileText {...iconProps} />;
    case 'Users':
      return <Users {...iconProps} />;
    default:
      return <Scale {...iconProps} />;
  }
};

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="services" className="relative py-28 bg-[#070e1b] overflow-hidden">
      {/* Background elegant decoration */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-4" id="services-title">
            خدماتنا القانونية
          </h2>
          
          {/* Elegant gold geometric separator line with diamond center */}
          <div className="flex items-center gap-3 w-40 mt-1" id="services-separator">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-brand-gold/80" />
            <span className="w-2.5 h-2.5 rotate-45 bg-transparent border-2 border-brand-gold flex items-center justify-center">
              <span className="w-1 h-1 bg-brand-gold rounded-full" />
            </span>
            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-brand-gold/80" />
          </div>
        </div>

        {/* Responsive Grid with 6 Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="services-grid"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative flex flex-col items-center text-center p-8 bg-brand-blue-light/40 hover:bg-brand-blue-light/75 border border-brand-gold/10 hover:border-brand-gold/30 rounded-xl transition-all duration-300 shadow-xl overflow-hidden cursor-default"
              id={`service-card-${service.id}`}
            >
              {/* Glow overlay backplate */}
              <div className="absolute -inset-px bg-gradient-to-b from-brand-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl" />

              {/* Decorative side accent lines */}
              <div className="absolute top-0 right-1/2 translate-x-1/2 w-12 h-[2px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              
              {/* Icon Section with specialized gold border containers */}
              <div
                className="mb-6 p-4 rounded-full bg-brand-gold/5 group-hover:bg-brand-gold/10 text-brand-gold border border-brand-gold/20 group-hover:border-brand-gold/40 transition-all duration-300 shadow-inner group-hover:scale-110"
                id={`service-icon-container-${service.id}`}
              >
                <DynamicIcon name={service.iconName} className="w-8 h-8 text-brand-gold" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-brand-gold transition-colors duration-200 font-display">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 group-hover:text-gray-300 text-sm md:text-[14px] leading-relaxed transition-colors duration-200">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
