
export enum SubscriptionTier {
  FREE = 'free',
  PRO = 'pro'
}

export enum PageLayout {
  RESUME_1 = 'resume-1',
  RESUME_2 = 'resume-2',
  CV_3 = 'cv-3',
  CV_4 = 'cv-4'
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
}

export interface WorkExperience {
  job_title: string;
  company: string;
  duration: string;
  location: string;
  achievements: string[];
  relevance_score?: number;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  location: string;
}

export interface Skills {
  technical: string[];
  soft: string[];
  tools: string[];
  languages: string[];
}

export interface CVData {
  contact: ContactInfo;
  professional_summary: string;
  core_competencies: string[];
  work_experience: WorkExperience[];
  education: Education[];
  skills: Skills;
  certifications: string[];
  projects: string[];
}

export interface CoverLetter {
  date: string;
  company_address: string;
  salutation: string;
  body_paragraphs: string[];
  closing: string;
  signature: string;
}

export interface CSSGuide {
  primary_color: string;
  secondary_color: string;
  font_headings: string;
  font_body: string;
  layout: string;
  page_size: string;
  one_page_optimized: boolean;
}

export interface OptimizationMetrics {
  keyword_match: number;
  suggested_improvements: string[];
  estimated_ats_score: string;
}

export interface CVResult {
  operation: string;
  tier: string;
  cv_data: CVData;
  cover_letter?: CoverLetter;
  formatting: {
    selected_template: string;
    css_guide: CSSGuide;
    ats_notes: string[];
  };
  optimization_metrics: OptimizationMetrics;
}

export enum TemplateStyle {
  PROFESSIONAL = 'Professional',
  MODERN = 'Modern',
  BOLD = 'Bold',
  MINIMALIST = 'Minimalist',
  EXECUTIVE = 'Executive',
  CREATIVE = 'Creative',
  ACADEMIC = 'Academic',
  TECH = 'Tech',
  INTERNATIONAL = 'International',
  ATS_OPTIMAL = 'ATS-Optimal'
}
