/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Stats from './components/Stats';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-blue text-white selection:bg-brand-gold/30 selection:text-brand-gold overflow-x-hidden relative" id="app-root">
      {/* Dynamic top ambient glow effect */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-brand-gold/10 to-transparent pointer-events-none z-10" />

      {/* Header Navigation */}
      <Header />

      {/* Main Sections */}
      <main id="main-content">
        
        {/* Core Hero Showcase Banner */}
        <Hero />

        {/* Corporate Numbers & Milestones */}
        <Stats />

        {/* Legal Advisory Core Services */}
        <Services />

        {/* Competitive Advantage / Values */}
        <WhyUs />

        {/* Communication and Form Booking Drawer */}
        <ContactForm />

      </main>

      {/* Corporate Signatures */}
      <Footer />
    </div>
  );
}
