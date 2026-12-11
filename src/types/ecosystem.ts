export type Locale = "ar" | "en";

export interface BilingualText {
  ar: string;
  en: string;
}

export interface BilingualList {
  ar: string[];
  en: string[];
}

export type PublishStatus = "draft" | "published";

export type UserRole = "admin" | "client";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  photoURL?: string;
  role: UserRole;
  preferredLocale: Locale;
  emailVerified: boolean;
  deletionRequested?: boolean;
  deletionRequestedAt?: string | null;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProfileStat {
  id: string;
  value: string;
  label: BilingualText;
  visible: boolean;
}

export interface OwnerProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  headline: BilingualText;
  subHeadline: BilingualText;
  executiveSummary: BilingualText;
  aboutStory: BilingualText;
  workPhilosophy: BilingualText;
  leadershipNote: BilingualText;
  yearsOfExperience: number;
  strengths: BilingualList;
  administrativeHighlights: BilingualList;
  languages: {
    id: string;
    name: BilingualText;
    level: BilingualText;
    proficiency: number;
  }[];
  howIWork: {
    step: string;
    title: BilingualText;
    description: BilingualText;
  }[];
  stats: ProfileStat[];
  standingPortraitUrl: string;
  executivePortraitUrl: string;
  logoUrl: string;
  cvUrlAr?: string;
  cvUrlEn?: string;
  cvPublishedAr?: boolean;
  cvPublishedEn?: boolean;
  updatedAt?: unknown;
}

export type ExperienceCategory =
  | "marketing-management"
  | "real-estate"
  | "media-buying"
  | "business-development"
  | "software-development"
  | "creative-production"
  | "training-coaching";

export interface ExperienceItem {
  id: string;
  title: BilingualText;
  organization: BilingualText;
  period: BilingualText;
  category: ExperienceCategory;
  summary: BilingualText;
  responsibilities: BilingualList;
  industries?: BilingualList;
  order: number;
  status: PublishStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExpertiseItem {
  id: string;
  slug: string;
  title: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  skills: BilingualList;
  services: BilingualList;
  tools: string[];
  practicalExperience: BilingualText;
  relatedProjectCategories: ProjectCategory[];
  order: number;
  status: PublishStatus;
  seoTitle?: BilingualText;
  seoDescription?: BilingualText;
  updatedAt?: unknown;
}

export type SkillCategory =
  | "marketing"
  | "leadership"
  | "programming"
  | "design"
  | "creative"
  | "infrastructure"
  | "ai-automation";

export interface SkillItem {
  id: string;
  name: BilingualText;
  category: SkillCategory;
  level: number;
  description: BilingualText;
  tools?: string[];
  visible: boolean;
  order: number;
  updatedAt?: unknown;
}

export type ProjectCategory =
  | "real-estate"
  | "marketing-campaigns"
  | "media-buying"
  | "branding-graphic-design"
  | "web-development"
  | "mobile-applications"
  | "ui-ux"
  | "photography"
  | "video-production"
  | "ai-automation";

export interface ProjectItem {
  id: string;
  slug: string;
  title: BilingualText;
  category: ProjectCategory;
  coverImage: string;
  galleryImages: string[];
  videoUrl?: string;
  summary: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  role: BilingualText;
  technologies: string[];
  results: BilingualList;
  liveUrl?: string;
  repoUrl?: string;
  languageScope: "both" | "ar" | "en";
  featured: boolean;
  order: number;
  status: PublishStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertificationItem {
  id: string;
  title: BilingualText;
  issuer: BilingualText;
  issueDate: string;
  credentialType: "degree" | "certification" | "training";
  description: BilingualText;
  imageUrl?: string;
  pdfUrl?: string;
  order: number;
  status: PublishStatus;
  updatedAt?: unknown;
}

export interface TrainingProgram {
  id: string;
  title: BilingualText;
  category: BilingualText;
  institution: BilingualText;
  format: BilingualText;
  duration: BilingualText;
  description: BilingualText;
  topics: BilingualList;
  order: number;
  status: PublishStatus;
  updatedAt?: unknown;
}

export type ArticleCategory =
  | "marketing"
  | "real-estate-marketing"
  | "management"
  | "technology"
  | "programming"
  | "design"
  | "entrepreneurship";

export interface ArticleItem {
  id: string;
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  content: BilingualText;
  category: ArticleCategory;
  tags: string[];
  coverImage?: string;
  readingTimeMinutes: number;
  seoTitle?: BilingualText;
  seoDescription?: BilingualText;
  seoKeywords?: string[];
  status: PublishStatus;
  publishedAt?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CategoryItem {
  id: string;
  scope: "portfolio" | "articles" | "experience" | "skills";
  slug: string;
  name: BilingualText;
  order: number;
}

export interface TestimonialItem {
  id: string;
  authorName: BilingualText;
  authorRole: BilingualText;
  company?: BilingualText;
  quote: BilingualText;
  rating: number;
  order: number;
  status: PublishStatus;
  updatedAt?: unknown;
}

export type InquiryType =
  | "message"
  | "job"
  | "collaboration"
  | "service"
  | "consultation"
  | "training"
  | "partnership";

export type InquiryStatus = "new" | "reviewed" | "replied" | "converted" | "archived";

export interface InquiryItem {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  desiredRole?: string;
  budgetOrValue?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  locale: Locale;
  consentAccepted: boolean;
  honeypot?: string;
  status: InquiryStatus;
  priority: "low" | "normal" | "high" | "urgent";
  userId?: string | null;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ClientStage = "lead" | "prospect" | "active" | "partner" | "inactive" | "archived";

export interface ClientRecord {
  id: string;
  uid?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  source: "website-contact" | "client-portal" | "referral" | "direct" | "linkedin";
  interestType: OpportunityType | InquiryType;
  status: ClientStage;
  internalNotes: string;
  estimatedValue?: string;
  negotiationStage?: string;
  agreementStatus?: string;
  lastContactAt?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type OpportunityType =
  | "job_opportunity"
  | "marketing_project"
  | "real_estate_collaboration"
  | "media_buying"
  | "software_development"
  | "design_request"
  | "training_request"
  | "business_partnership"
  | "consultation"
  | "other";

export type OpportunityStatus =
  | "new"
  | "under_review"
  | "in_discussion"
  | "proposal_sent"
  | "in_progress"
  | "completed"
  | "rejected"
  | "archived";

export interface OpportunityItem {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  company?: string;
  type: OpportunityType;
  title: string;
  description: string;
  budgetOrSalary?: string;
  timeline?: string;
  status: OpportunityStatus;
  priority: "low" | "normal" | "high";
  attachmentUrls: string[];
  conversationId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ConversationItem {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  subject: string;
  opportunityId?: string;
  status: "open" | "archived";
  priority: "low" | "normal" | "high";
  unreadByAdmin: number;
  unreadByClient: number;
  lastMessagePreview: string;
  lastMessageAt?: unknown;
  createdAt?: unknown;
}

export interface MessageItem {
  id: string;
  conversationId: string;
  clientId: string;
  senderId: string;
  senderRole: UserRole;
  senderName: string;
  body: string;
  attachmentUrl?: string;
  attachmentName?: string;
  read: boolean;
  createdAt?: unknown;
}

export interface AttachmentRecord {
  id: string;
  name: string;
  folder: "profile" | "logos" | "portfolio" | "certificates" | "articles" | "cv" | "client-uploads";
  storagePath: string;
  downloadUrl: string;
  mimeType: string;
  sizeBytes: number;
  visibility: "public" | "private";
  uploadedBy: string;
  relatedCollection?: string;
  relatedId?: string;
  createdAt?: unknown;
}

export interface NotificationItem {
  id: string;
  recipientId: string;
  recipientRole: UserRole;
  type: string;
  title: BilingualText;
  body: BilingualText;
  link?: string;
  read: boolean;
  relatedId?: string;
  createdAt?: unknown;
}

export interface AppointmentItem {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  opportunityId?: string;
  topic: string;
  preferredDate: string;
  preferredTime: string;
  meetingType: "online" | "phone" | "in-person";
  meetingLink?: string;
  notes?: string;
  status: "requested" | "confirmed" | "rescheduled" | "completed" | "cancelled";
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  relatedClientId?: string;
  relatedOpportunityId?: string;
  dueDate?: string;
  priority: "low" | "medium" | "high";
  status: "todo" | "in_progress" | "done";
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PageSeoConfig {
  path: string;
  title: BilingualText;
  description: BilingualText;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface SiteSettings {
  id: string;
  siteName: BilingualText;
  domain: string;
  defaultLocale: Locale;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  contactEmail?: string;
  contactPhone?: string;
  whatsappUrl?: string;
  location?: BilingualText;
  socialLinks: {
    linkedin?: string;
    github?: string;
    x?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    snapchat?: string;
    telegram?: string;
    behance?: string;
  };
  gaMeasurementId?: string;
  homeSections: {
    showTestimonials: boolean;
    showArticles: boolean;
    showFeaturedProjects: boolean;
    showStats: boolean;
  };
  seoPages: PageSeoConfig[];
  updatedAt?: unknown;
}

export interface AnalyticsEvent {
  id: string;
  path: string;
  locale: Locale;
  referrer: string;
  deviceType: "mobile" | "tablet" | "desktop";
  timezone: string;
  eventType: "pageview" | "cv_download" | "inquiry_submit";
  createdAt?: unknown;
}

export interface ActivityLogItem {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: "create" | "update" | "delete" | "publish" | "sync" | "status_change";
  collectionName: string;
  targetId: string;
  summary: string;
  createdAt?: unknown;
}
