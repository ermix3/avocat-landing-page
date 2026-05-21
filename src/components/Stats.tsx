/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Users, Scale, Star, ThumbsUp } from 'lucide-react';
import { STATS } from '../data';

// Helper to dynamically render stat icon
const StatIcon = ({ name, className }: { name: string; className?: string }) => {
  const iconProps = { className: className || "w-6 h-6", strokeWidth: 1.5 };
  switch (name) {
    case 'Users':
      return <Users {...iconProps} />;
    case 'Scale':
      return <Scale {...iconProps} />;
    case 'Star':
      return <Star {...iconProps} />;
    case 'ThumbsUp':
      return <ThumbsUp {...iconProps} />;
    default:
      return <Star {...iconProps} />;
  }
};

export default function Stats() {
  return (
    <section id="stats" className="relative py-12 bg-[#0c1523] border-y border-brand-gold/15 overflow-hidden">
      {/* Decorative radial overlay */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12" id="stats-grid">
          {STATS.map((stat, index) => (
            <div
              key={stat.id}
              className={`flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-right ${
                index !== STATS.length - 1 ? 'lg:border-l lg:border-brand-gold/15' : ''
              }`}
              id={`stat-item-${stat.id}`}
            >
              {/* Stat Icon */}
              <div className="p-3.5 rounded-xl bg-brand-gold/10 text-brand-gold border border-brand-gold/10 shadow-lg flex-shrink-0" id={`stat-icon-${stat.id}`}>
                <StatIcon name={stat.iconName} className="w-6 h-6 text-brand-gold" />
              </div>

              {/* Number and Label information */}
              <div className="flex flex-col" id={`stat-content-${stat.id}`}>
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display bg-gradient-to-r from-white to-gray-200 bg-clip-text"
                >
                  {stat.value}
                </motion.span>
                <span className="text-gray-400 text-xs md:text-sm font-semibold mt-1">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
