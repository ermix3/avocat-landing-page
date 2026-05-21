/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic-render corresponding Lucide icon
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  whatsapp: string;
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  consultationType: string;
  details: string;
  createdAt: string;
  status: 'new' | 'responded';
}
