/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, BenefitItem, StatItem, ContactInfo } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'execution',
    title: 'التنفيذ',
    description: 'متابعة وتنفيذ الأحكام والقرارات القضائية والتحكيمية، واستيفاء كافة الحقوق والديون عبر المحاكم والجهات التنفيذية المختصة.',
    iconName: 'Scale', // Fits Gavel/Scales
  },
  {
    id: 'commercial',
    title: 'القضايا التجارية',
    description: 'حل النزاعات التجارية، وحماية وتأسيس الشركات، وصياغة لوائح الحوكمة، وتمثيل المنشآت أمام المحاكم التجارية بكفاءة.',
    iconName: 'Briefcase',
  },
  {
    id: 'criminal',
    title: 'القضايا الجنائية',
    description: 'الدفاع عن حقوق المتهمين أو المجني عليهم في كافة مراحل الدعوى الجنائية والتحقيق، والوقوف مع العميل أمام كافة المحاكم الجنائية.',
    iconName: 'ShieldAlert', // criminal / chains / shield representation
  },
  {
    id: 'administrative',
    title: 'القضايا الإدارية',
    description: 'تمثيل العملاء والموظفين والمقاولين أمام ديوان المظالم والجهات الإدارية، والتظلم من القرارات الإدارية والقرارات التأديبية.',
    iconName: 'Gavel', // Gavel for court
  },
  {
    id: 'contracts',
    title: 'صياغة العقود',
    description: 'صياغة ومراجعة العقود والاتفاقيات ومذكرات التفاهم التجارية والمدنية باحترافية عالية تضمن سلامتها القانونية وتفادي النزاعات مستقبلاً.',
    iconName: 'FileText',
  },
  {
    id: 'consultation',
    title: 'الاستشارات القانونية',
    description: 'تقديم استشارات قانونية دقيقة ومدروسة لحماية مصالحك، وتقييم المواقف القانونية لاتخاذ القرار السليم المبني على المعرفة.',
    iconName: 'Users',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'privacy',
    title: 'سرية وخصوصية',
    description: 'نلتزم بأعلى معايير سرية المعلومات وحماية سرية بيانات ومستندات عملائنا وخصوصية قضاياهم بالكامل.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'speed',
    title: 'سرعة في الإنجاز',
    description: 'نعمل بفاعلية وكفاءة للوصول لأفضل النتائج القانونية الممكنة لصالح موكلينا وفي أسرع الأوقات المتاحة.',
    iconName: 'Zap',
  },
  {
    id: 'experience',
    title: 'خبرة قانونية',
    description: 'فريق عمل متكامل من المحامين والمستشارين القانونيين المرخصين ذوي الخبرة الواسعة والكفاءة العلمية العالية.',
    iconName: 'Award',
  },
  {
    id: 'followup',
    title: 'متابعة مستمرة',
    description: 'نرافقك في كافة الإجراءات والخطوات القانونية، ونبقيك على اطلاع دائم بآخر مستجدات قضيتك أولاً بأول.',
    iconName: 'Activity',
  },
];

export const STATS: StatItem[] = [
  {
    id: 'consultations',
    value: '+500',
    label: 'استشارة قانونية',
    iconName: 'Users',
  },
  {
    id: 'won_cases',
    value: '+200',
    label: 'قضية ناجحة',
    iconName: 'Scale',
  },
  {
    id: 'years',
    value: '+10',
    label: 'سنوات الخبرة',
    iconName: 'Star',
  },
  {
    id: 'satisfaction',
    value: '95%',
    label: 'رضا العملاء',
    iconName: 'ThumbsUp',
  },
];

export const CONTACT_DATA: ContactInfo = {
  phone: '050 123 4567',
  email: 'info@albandarlaw.com',
  address: 'المملكة العربية السعودية - الرياض',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/966501234567',
};

export const CONSULTATION_TYPES = [
  'استشارة تجارية (شركات ومؤسسات)',
  'استشارة جنائية',
  'استشارة إدارية (ديوان المظالم)',
  'صياغة ومراجعة عقود',
  'قضايا تنفيذية وتحصيل أموال',
  'استشارة أحوال شخصية وأسرية',
  'استشارات عامة أخرى',
];
