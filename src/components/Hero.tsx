/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Calendar, ChevronDown } from 'lucide-react';
import { CONTACT_DATA } from '../data';

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-brand-blue"
    >
      {/* Background Image with elegant Dark Blue / Navy overlay */}
      <div className="absolute inset-0 z-0 select-none overflow-hidden" id="hero-bg-container">
        <img
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1920&auto=format&fit=crop"
          alt="Al Bandar Law Firm Background"
          className="w-full h-full object-cover scale-105 transition-transform duration-[10000ms] ease-out object-center"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
        {/* Dark solid overlay + luxury color grading */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/90 to-brand-blue/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-brand-blue/80 to-brand-blue" />
        
        {/* Subtle ambient gold glowing sphere in background */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
        {/* Golden diamond divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
          id="hero-mini-gold-divider"
        >
          <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-brand-gold/70" />
          <div className="w-1.5 h-1.5 rotate-45 bg-brand-gold border border-brand-gold/50" />
          <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-brand-gold/70" />
        </motion.div>

        {/* Huge elegant displays for primary Arabic tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4 select-none tracking-tight font-display"
          id="hero-main-title"
        >
          <div className="text-brand-gold mb-2 drop-shadow-md">حلول قانونية</div>
          <div className="text-white drop-shadow-md lg:text-7xl font-extrabold">باحترافية وثقة</div>
        </motion.h1>

        {/* Subtitle with spacious padding and readable text colors */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
          id="hero-subtitle"
        >
          نقدم خدمات قانونية متكاملة للأفراد والشركات والمنشآت التجارية، 
          بحماية حقوقكم وتحقيق مصالحكم بأعلى درجات الالتزام المهني والمسؤولية.
        </motion.p>

        {/* Grouped responsive call-to-actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none"
          id="hero-cta-buttons"
        >
          {/* Solid Gold Button: Local booking */}
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="flex items-center justify-center gap-2.5 px-8 py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-bold rounded-lg transition-all duration-300 text-sm w-full sm:w-auto shadow-lg hover:shadow-brand-gold/20 hover:scale-[1.02] active:scale-[0.98] text-[#050b14]"
            id="hero-btn-book"
          >
            <Calendar className="w-4.5 h-4.5" />
            <span>احجز استشارة</span>
          </a>

          {/* Outlined Custom Link: WhatsApp */}
          <a
            href={CONTACT_DATA.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-8 py-4 border border-brand-gold/40 hover:border-brand-gold bg-brand-blue/30 hover:bg-brand-gold/10 text-brand-gold font-bold rounded-lg transition-all duration-300 text-sm w-full sm:w-auto shadow-sm hover:scale-[1.02] active:scale-[0.98]"
            id="hero-btn-whatsapp"
          >
            {/* Custom elegant SVG render for WhatsApp matching mock styling */}
            <svg
              className="w-4.5 h-4.5 currentColor"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.819 1.452 5.4 0 9.792-4.394 9.795-9.799.002-2.618-1.01-5.08-2.859-6.93C16.538 2.03 14.08 1.012 11.47 1.01c-5.4 0-9.792 4.394-9.795 9.799-.001 1.733.454 3.424 1.316 4.925l-.893 3.26 3.328-.868c1.477.81 3.111 1.238 4.73 1.238zm10.74-7.534c-.34-.17-2.01-.99-2.321-1.103-.311-.112-.538-.17-.766.17-.227.34-.878 1.103-1.077 1.33-.197.227-.397.254-.737.084-.34-.17-1.436-.53-2.735-1.688-1.01-.9-1.693-2.014-1.892-2.353-.198-.34-.022-.524.148-.693.153-.153.34-.397.51-.595.17-.198.227-.34.34-.566.113-.227.056-.425-.028-.595-.085-.17-.766-1.843-1.05-2.529-.276-.665-.558-.57-.766-.58l-.65-.01c-.227 0-.595.084-.907.425-.312.34-1.19 1.16-1.19 2.827s1.218 3.284 1.388 3.51c.17.226 2.398 3.663 5.807 5.132.81.35 1.443.559 1.936.717.814.259 1.556.223 2.142.135.653-.098 2.01-.82 2.293-1.611.283-.791.283-1.47.198-1.611-.085-.14-.312-.227-.652-.397z" />
            </svg>
            <span>تواصل واتساب</span>
          </a>
        </motion.div>

      </div>

      {/* Infinite scrolling bottom helper indicator */}
      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        href="#services"
        onClick={handleScrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs text-brand-gold font-bold tracking-widest cursor-pointer hover:opacity-100 transition-opacity z-20"
        id="hero-scroll-indicator"
      >
        <span>خدماتنا</span>
        <ChevronDown className="w-4 h-4 text-brand-gold animate-bounce" />
      </motion.a>
    </section>
  );
}
