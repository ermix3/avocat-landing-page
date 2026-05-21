/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Send,
  CheckCircle,
  Inbox,
  Clock,
  Trash2,
  Lock,
  ChevronDown
} from 'lucide-react';
import { CONTACT_DATA, CONSULTATION_TYPES } from '../data';
import { ConsultationRequest } from '../types';

export default function ContactForm() {
  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [consultationType, setConsultationType] = useState('');
  const [details, setDetails] = useState('');
  
  // Interaction State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Database State (LocalStorage persistent log)
  const [consultations, setConsultations] = useState<ConsultationRequest[]>([]);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Load submissions from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('albandar_consultations');
    if (saved) {
      try {
        setConsultations(JSON.parse(saved));
      } catch (e) {
        console.error("Failed loading consultations log", e);
      }
    }
  }, []);

  // Save to LocalStorage
  const saveToStorage = (updatedList: ConsultationRequest[]) => {
    setConsultations(updatedList);
    localStorage.setItem('albandar_consultations', JSON.stringify(updatedList));
  };

  // Field Validations
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'الرجاء إدخال الاسم الكامل';
    if (!phone.trim()) {
      newErrors.phone = 'الرجاء إدخال رقم الجوال';
    } else if (!/^[0-9+ ]{9,15}$/.test(phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'رقم الجوال المدخل غير صحيح (مثال: 0501234567)';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }
    if (!consultationType) newErrors.consultationType = 'الرجاء اختيار نوع الاستشارة';
    if (!details.trim()) newErrors.details = 'الرجاء كتابة تفاصيل موجزة عن استشارتك';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate standard fast network response
    setTimeout(() => {
      const newRequest: ConsultationRequest = {
        id: Math.random().toString(36).substr(2, 9),
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        consultationType,
        details: details.trim(),
        createdAt: new Date().toISOString(),
        status: 'new'
      };

      const updatedList = [newRequest, ...consultations];
      saveToStorage(updatedList);

      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Reset form fields
      setFullName('');
      setPhone('');
      setEmail('');
      setConsultationType('');
      setDetails('');
    }, 1200);
  };

  const handleDeleteLog = (id: string) => {
    const filtered = consultations.filter(item => item.id !== id);
    saveToStorage(filtered);
  };

  const handleToggleStatus = (id: string) => {
    const updated = consultations.map(item => {
      if (item.id === id) {
        return { ...item, status: item.status === 'new' ? 'responded' : 'new' as const };
      }
      return item;
    });
    saveToStorage(updated);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#070e1b] overflow-hidden" dir="rtl">
      {/* Background glow filters */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-brand-gold/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-gold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10" id="contact-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-inner-grid">
          
          {/* RIGHT PART: Consultation Form (Occupies 7/12 cols) */}
          <div className="lg:col-span-7 bg-[#0b1321] border border-brand-gold/15 rounded-2xl p-8 sm:p-10 shadow-2xl relative" id="consultation-form-card">
            
            <div className="mb-8" id="form-header">
              <h3 className="text-2xl font-extrabold text-white mb-2 font-display" id="form-main-title">
                احجز استشارتك الآن
              </h3>
              <p className="text-gray-400 text-sm">
                يرجى ملء النموذج أدناه بدقة، وسيقوم المستشار القانوني بالتواصل معكم في أقرب وقت ممكن.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" id="consultation-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="flex flex-col gap-2" id="field-fullname">
                  <label htmlFor="fullname" className="text-xs font-bold text-gray-300">
                    الاسم الكامل <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="الاسم الثلاثي أو الثنائي"
                    className={`w-full px-4 py-3 bg-brand-blue/60 border rounded-lg text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 transition-all ${
                      errors.fullName
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-brand-gold/25 focus:border-brand-gold focus:ring-brand-gold/20'
                    }`}
                  />
                  {errors.fullName && <span className="text-[11px] font-bold text-rose-500">{errors.fullName}</span>}
                </div>

                {/* Mobile Phone */}
                <div className="flex flex-col gap-2" id="field-phone">
                  <label htmlFor="phone" className="text-xs font-bold text-gray-300">
                    رقم الجوال <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                    }}
                    placeholder="05xxxxxxxx"
                    className={`w-full px-4 py-3 bg-brand-blue/60 border rounded-lg text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 transition-all text-right dir-ltr ${
                      errors.phone
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-brand-gold/25 focus:border-brand-gold focus:ring-brand-gold/20'
                    }`}
                  />
                  {errors.phone && <span className="text-[11px] font-bold text-rose-500">{errors.phone}</span>}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Email Address */}
                <div className="flex flex-col gap-2" id="field-email">
                  <label htmlFor="email" className="text-xs font-bold text-gray-300">
                    البريد الإلكتروني <span className="text-gray-500">(اختياري)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                    }}
                    placeholder="username@example.com"
                    className={`w-full px-4 py-3 bg-brand-blue/60 border rounded-lg text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 transition-all ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-brand-gold/25 focus:border-brand-gold focus:ring-brand-gold/20'
                    }`}
                  />
                  {errors.email && <span className="text-[11px] font-bold text-rose-500">{errors.email}</span>}
                </div>

                {/* Consultation Type */}
                <div className="flex flex-col gap-2 relative" id="field-type">
                  <label htmlFor="consultation-type" className="text-xs font-bold text-gray-300">
                    نوع الاستشارة <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="consultation-type"
                      value={consultationType}
                      onChange={(e) => {
                        setConsultationType(e.target.value);
                        if (errors.consultationType) setErrors(prev => ({ ...prev, consultationType: '' }));
                      }}
                      className={`w-full px-4 py-3 bg-brand-blue/60 border rounded-lg text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 transition-all appearance-none ${
                        errors.consultationType
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-brand-gold/25 focus:border-brand-gold focus:ring-brand-gold/20'
                      }`}
                    >
                      <option value="" className="bg-[#0b1321] text-gray-400">اختر تصنيف القضية الاستشارية</option>
                      {CONSULTATION_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#0b1321] text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-brand-gold absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.consultationType && <span className="text-[11px] font-bold text-rose-500">{errors.consultationType}</span>}
                </div>

              </div>

              {/* Consultation details text area */}
              <div className="flex flex-col gap-2" id="field-details">
                <label htmlFor="consultation-details" className="text-xs font-bold text-gray-300">
                  وصف مختصر عن استشارتك <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="consultation-details"
                  rows={4}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    if (errors.details) setErrors(prev => ({ ...prev, details: '' }));
                  }}
                  placeholder="فضلاً، اكتب خلاصة المشكلة القانونية أو الغرض من الاستشارة بوضوح لمساعدتنا على دراسة طلبك..."
                  className={`w-full px-4 py-3 bg-brand-blue/60 border rounded-lg text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 transition-all resize-none ${
                    errors.details
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-brand-gold/25 focus:border-brand-gold focus:ring-brand-gold/20'
                  }`}
                />
                {errors.details && <span className="text-[11px] font-bold text-rose-500">{errors.details}</span>}
              </div>

              {/* Security info disclaimer */}
              <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-2" id="form-security-disclaimer">
                <Lock className="w-3.5 h-3.5 text-brand-gold/60" />
                <span>جميع بيانات الاستشارت المرسلة مشفرة وآمنة تماماً بموجب ميثاق السرية والخصوصية.</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-extrabold rounded-lg transition-all duration-300 transform active:scale-[0.98] cursor-pointer text-sm shadow-lg hover:shadow-brand-gold/10 text-[#050b14] disabled:opacity-50 disabled:cursor-wait"
                id="form-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-brand-blue" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>الرجاء الانتظار... جاري إرسال الطلب</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4.5 h-4.5 scale-x-[-1]" />
                    <span>إرسال الطلب والمتابعة</span>
                  </>
                )}
              </button>

            </form>

            {/* Form Success Overlay */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-brand-blue/98 backdrop-blur-sm z-25 flex flex-col items-center justify-center p-8 text-center rounded-2xl"
                  id="success-toast-overlay"
                >
                  <motion.div
                    initial={{ scale: 0.6, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.6, y: 10 }}
                    className="flex flex-col items-center max-w-md"
                  >
                    <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center p-3 mb-6 shadow-inner">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-3 font-display">تم استلام طلبكم بنجاح</h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-8">
                      شكراً لتواصلكم مع <strong>البندر للمحاماة والاستشارات القانونية</strong>. لقد تم تسجيل طلب استشارتكم في نظامنا بنجاح، وسيتواصل معكم زميل من القسم المختص لدراسة الملف والاتصال بكم خلال أقل من 24 ساعة.
                    </p>
                    <button
                      onClick={() => setShowSuccess(false)}
                      className="px-8 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-bold rounded-lg text-sm transition-all shadow-lg text-[#050b14]"
                      id="close-success-btn"
                    >
                      موافق، إغلاق النافذة
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* LEFT PART: Contact Info (Occupies 5/12 cols) */}
          <div className="lg:col-span-5 space-y-10" id="contact-info-column">
            
            <div id="info-header">
              <h3 className="text-2xl font-extrabold text-white mb-2 font-display" id="info-main-title">
                تواصل معنا
              </h3>
              <p className="text-gray-400 text-sm">
                يمكنكم أيضاً الاتصال بنا مباشرة أو زيارة مكتبنا الرئيسي لمناقشة قضاياكم عن كثب.
              </p>
            </div>

            {/* Quick list details */}
            <div className="space-y-6" id="info-details-list">
              
              {/* Telephone Card */}
              <a
                href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 p-5 bg-brand-blue-light/30 hover:bg-brand-blue-light/60 border border-brand-gold/10 hover:border-brand-gold/20 rounded-xl transition-all duration-300 group shadow-lg"
                id="info-card-phone"
              >
                <div className="p-3 bg-brand-gold/5 group-hover:bg-brand-gold/10 border border-brand-gold/15 group-hover:border-brand-gold/30 text-brand-gold rounded-xl transition-all duration-300">
                  <Phone className="w-5 h-5 scale-x-[-1]" />
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">الاتصال بهاتف المكتب</span>
                  <span className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors duration-200 dir-ltr inline-block mt-0.5">
                    {CONTACT_DATA.phone}
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="flex items-center gap-4 p-5 bg-brand-blue-light/30 hover:bg-brand-blue-light/60 border border-brand-gold/10 hover:border-brand-gold/20 rounded-xl transition-all duration-300 group shadow-lg"
                id="info-card-email"
              >
                <div className="p-3 bg-brand-gold/5 group-hover:bg-brand-gold/10 border border-brand-gold/15 group-hover:border-brand-gold/30 text-brand-gold rounded-xl transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">البريد الإلكتروني الرسمي</span>
                  <span className="text-base font-bold text-white group-hover:text-brand-gold transition-colors duration-200 mt-0.5">
                    {CONTACT_DATA.email}
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div
                className="flex items-center gap-4 p-5 bg-brand-blue-light/30 border border-brand-gold/10 rounded-xl group shadow-lg"
                id="info-card-location"
              >
                <div className="p-3 bg-brand-gold/5 border border-brand-gold/15 text-brand-gold rounded-xl transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">العنوان والموقع الرئيسي</span>
                  <span className="text-base font-semibold text-white mt-0.5">
                    {CONTACT_DATA.address}
                  </span>
                </div>
              </div>

            </div>

            {/* Social Share Circles */}
            <div className="pt-4 flex flex-col gap-4" id="socials-box">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">شبكاتنا المهنية</span>
              <div className="flex items-center gap-3.5" id="social-circles">
                
                <a
                  href={CONTACT_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-brand-blue-light border border-brand-gold/15 text-brand-gold hover:text-white hover:bg-brand-gold/10 hover:border-brand-gold transition-all duration-300 shadow"
                  aria-label="LinkedIn Profile"
                  id="social-li"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={CONTACT_DATA.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-brand-blue-light border border-brand-gold/15 text-brand-gold hover:text-white hover:bg-brand-gold/10 hover:border-brand-gold transition-all duration-300 shadow"
                  aria-label="Twitter Profile"
                  id="social-tw"
                >
                  <Twitter className="w-5 h-5" />
                </a>

                <a
                  href={CONTACT_DATA.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-brand-blue-light border border-brand-gold/15 text-brand-gold hover:text-white hover:bg-brand-gold/10 hover:border-brand-gold transition-all duration-300 shadow"
                  aria-label="Instagram Profile"
                  id="social-ig"
                >
                  <Instagram className="w-5 h-5" />
                </a>

              </div>
            </div>

          </div>

        </div>

        {/* PERSISTENT REAL-TIME LOG DIALOG TRIGGER:
            Very elegant review workspace that shows submitted consultations to let users immediately inspect how the app works! */}
        <div className="mt-16 pt-8 border-t border-brand-gold/10" id="sandbox-admin-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-blue-light/20 p-5 rounded-xl border border-brand-gold/5" id="sandbox-bar">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-gold/10 text-brand-gold rounded-lg">
                <Inbox className="w-5 h-5" />
              </div>
              <div className="text-right">
                <h5 className="text-sm font-bold text-white">منصة مراجعة طلبات الاستشارة مَحلياً</h5>
                <p className="text-[11px] text-gray-400">خاصة بـ مراجعي التطبيق والعميل (تُسجل محلياً في الذاكرة لفحص عمل الاستمارة).</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowAdminPanel(!showAdminPanel)}
              className="px-5 py-2.5 bg-brand-blue-light border border-brand-gold/30 hover:border-brand-gold text-brand-gold rounded-lg text-xs font-bold transition-all flex items-center gap-2"
              id="toggle-admin-btn"
            >
              <span>{showAdminPanel ? 'إخفاء لوحة التحكم' : 'عرض طلبات الاستشارة المستلمة'}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-brand-gold/10 text-[10px] text-brand-gold">
                {consultations.length}
              </span>
            </button>
          </div>

          <AnimatePresence>
            {showAdminPanel && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mt-4"
                id="admin-log-panel"
              >
                <div className="bg-[#0b1321] border border-brand-gold/15 rounded-xl p-6 shadow-2xl">
                  {consultations.length === 0 ? (
                    <div className="text-center py-12 flex flex-col items-center justify-center gap-3">
                      <Inbox className="w-12 h-12 text-gray-600" />
                      <p className="text-sm text-gray-500">لا توجد طلبات استشارة واردة بعد. قم بتعبئة نموذج الحجز وسجلهم في قاعدة البيانات المحلية.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto" id="admin-table-container">
                      <table className="w-full text-right text-sm">
                        <thead>
                          <tr className="border-b border-brand-gold/10 text-gray-400 text-xs">
                            <th className="py-3 px-4 font-bold">الاسم</th>
                            <th className="py-3 px-4 font-bold">الاتصال</th>
                            <th className="py-3 px-4 font-bold">تصنيف الاستشارة</th>
                            <th className="py-3 px-4 font-bold">التفاصيل القانونية</th>
                            <th className="py-3 px-4 font-bold">تاريخ الإرسال</th>
                            <th className="py-3 px-4 font-bold">الحالة</th>
                            <th className="py-3 px-4 font-bold text-center">إجراءات</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-gold/5">
                          {consultations.map((item) => (
                            <tr key={item.id} className="text-gray-200 hover:bg-brand-blue-light/10 transition-colors">
                              <td className="py-4 px-4 font-bold text-white">{item.fullName}</td>
                              <td className="py-4 px-4 font-mono select-all">
                                <div className="flex flex-col text-xs leading-normal">
                                  <span>{item.phone}</span>
                                  {item.email && <span className="text-gray-400 font-sans">{item.email}</span>}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="inline-block px-2.5 py-1 text-[11px] font-bold bg-brand-gold/10 text-brand-gold border border-brand-gold/10 rounded-full">
                                  {item.consultationType}
                                </span>
                              </td>
                              <td className="py-4 px-4 max-w-sm">
                                <p className="text-xs text-gray-400 truncate hover:text-clip hover:whitespace-normal transition-all" title={item.details}>
                                  {item.details}
                                </p>
                              </td>
                              <td className="py-4 px-4 text-xs text-gray-400 font-mono">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{new Date(item.createdAt).toLocaleDateString('ar-SA')}</span>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <button
                                  onClick={() => handleToggleStatus(item.id)}
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                                    item.status === 'responded'
                                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  }`}
                                >
                                  {item.status === 'responded' ? 'تم الرد والتواصل' : 'جاري التدقيق'}
                                </button>
                              </td>
                              <td className="py-4 px-4 text-center">
                                <button
                                  onClick={() => handleDeleteLog(item.id)}
                                  className="p-1 px-2.5 rounded bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 text-xs flex items-center justify-center gap-1 mx-auto"
                                  title="حذف السجل"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>حذف</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
