export interface ServiceDetail {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroHeadline: string;
  heroDescription: string;
  overview: string[];
  capabilities: string[];
  applicableSystems?: string[];
  sections?: {
    title: string;
    description: string;
    items?: string[];
    deliverables?: string[];
  }[];
  deliverables: string[];
  codes?: string[];
  benefits?: string[];
}

export interface ProjectEnquiryData {
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  country?: string;
  projectType: string;
  serviceRequired: string;
  projectDescription: string;
  expectedTimeline?: string;
  additionalInfo?: string;
}

export interface ServiceItemCard {
  number: string;
  title: string;
  slug: string;
  shortDescription: string;
  iconName: string;
  keyCapabilities: string[];
}

export interface IndustrySector {
  id: string;
  title: string;
  description: string;
  iconName: string;
  applications: string[];
}
