/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#050b14] border-t border-brand-gold/15 py-12" dir="rtl">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8" id="footer-inner-content">
          
          {/* Logo on one side */}
          <div className="flex-shrink-0" id="footer-logo">
            <Logo />
          </div>

          {/* Central Copyright info */}
          <div className="text-center text-sm text-gray-400 font-sans" id="footer-copyright">
            <p>
              جميع الحقوق محفوظة © {currentYear} مكتب البندر للمحاماة والاستشارات القانونية
            </p>
          </div>

          {/* Legal / Secondary Navigation Micro-Links */}
          <div className="flex items-center gap-6" id="footer-legal-links">
            <a
              href="#contact"
              className="text-xs text-gray-400 hover:text-brand-gold hover:underline transition-colors font-medium"
              id="footer-privacy"
            >
              سياسة الخصوصية
            </a>
            
            <div className="w-1.5 h-1.5 rotate-45 bg-brand-gold/40 border border-brand-gold/30" />

            <a
              href="#contact"
              className="text-xs text-gray-400 hover:text-brand-gold hover:underline transition-colors font-medium"
              id="footer-terms"
            >
              الشروط والأحكام
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
