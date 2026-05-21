/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Calendar, ChevronLeft } from 'lucide-react';
import Logo from './Logo';
import { CONTACT_DATA } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'الرئيسية', href: '#hero' },
    { label: 'الخدمات', href: '#services' },
    { label: 'لماذا نحن؟', href: '#why-us' },
    { label: 'تواصل معنا', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-blue/95 backdrop-blur-md border-b border-brand-gold/15 py-3 shadow-lg'
          : 'bg-gradient-to-b from-brand-blue/90 to-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          
          {/* Right: Brand Logo */}
          <a href="#hero" onClick={(e) => handleScrollTo(e, '#hero')} className="flex-shrink-0" id="header-logo-link">
            <Logo />
          </a>

          {/* Center: Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {menuItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`text-sm font-medium transition-all duration-200 relative group py-2 ${
                  index === 0
                    ? 'text-brand-gold font-bold'
                    : 'text-gray-300 hover:text-white'
                }`}
                id={`nav-link-${item.href.replace('#', '')}`}
              >
                {item.label}
                {/* Underline Hover Animation */}
                <span className={`absolute bottom-0 right-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full ${
                  index === 0 ? 'w-full' : ''
                }`} />
              </a>
            ))}
          </nav>

          {/* Left: Desktop Phone and Booking Buttons */}
          <div className="hidden md:flex items-center gap-6" id="header-cta-desktop">
            {/* Phone */}
            <a
              href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2.5 text-gray-200 hover:text-brand-gold transition-colors duration-200 text-sm font-semibold dir-ltr"
              id="header-phone-link"
            >
              <span>{CONTACT_DATA.phone}</span>
              <div className="p-2 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20" id="phone-icon-bg">
                <Phone className="w-4 h-4 scale-x-[-1]" />
              </div>
            </a>

            {/* Quick Consultation Booking Button */}
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="flex items-center gap-2 px-5 py-2.5 border border-brand-gold/40 hover:border-brand-gold hover:bg-brand-gold/5 text-brand-gold rounded-md text-xs font-bold transition-all duration-200"
              id="quick-book-btn"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>احجز استشارة</span>
            </a>
          </div>

          {/* Hamburger Menu button (tablet & mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md lg:hidden text-gray-300 hover:text-white hover:bg-brand-blue-light/50 border border-transparent hover:border-brand-gold/10 transition-all duration-200"
            aria-label="Toggle menu"
            id="mobile-menu-btn"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-nav-panel"
        className={`lg:hidden fixed top-[73px] inset-x-0 bg-brand-blue/98 border-b border-brand-gold/15 backdrop-blur-lg transition-all duration-300 ease-in-out origin-top overflow-hidden shadow-2xl ${
          isOpen ? 'max-h-screen opacity-100 py-6 scale-y-100' : 'max-h-0 opacity-0 scale-y-0'
        }`}
      >
        <div className="container mx-auto px-6 flex flex-col gap-5">
          {/* Navigation Items */}
          <div className="flex flex-col gap-2">
            {menuItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors duration-200 ${
                  index === 0
                    ? 'bg-brand-gold/10 text-brand-gold font-bold border-r-4 border-brand-gold'
                    : 'text-gray-200 hover:bg-brand-blue-light/70 hover:text-brand-gold'
                }`}
                id={`mobile-nav-link-${item.href.replace('#', '')}`}
              >
                <span>{item.label}</span>
                <ChevronLeft className="w-4 h-4 opacity-70" />
              </a>
            ))}
          </div>

          <div className="h-[1px] bg-brand-gold/10 my-1" />

          {/* Action Call & Book */}
          <div className="flex flex-col sm:flex-row gap-4 px-4">
            <a
              href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-3 py-3.5 bg-brand-blue-light border border-brand-gold/15 hover:border-brand-gold/40 text-gray-200 rounded-lg text-sm font-bold transition-colors"
              id="mobile-phone-call"
            >
              <Phone className="w-4 h-4 text-brand-gold scale-x-[-1]" />
              <span className="dir-ltr">{CONTACT_DATA.phone}</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="flex items-center justify-center gap-2 py-3.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue text-sm font-bold rounded-lg transition-colors text-center text-[#050b14]"
              id="mobile-book-call"
            >
              <Calendar className="w-4 h-4" />
              <span>احجز استشارتك الآن</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
