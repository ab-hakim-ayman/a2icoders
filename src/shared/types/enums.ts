export const Status = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;
export type Status = (typeof Status)[keyof typeof Status];

export const EventFormat = {
  ONLINE: "ONLINE",
  OFFLINE: "OFFLINE",
  HYBRID: "HYBRID",
} as const;
export type EventFormat = (typeof EventFormat)[keyof typeof EventFormat];


export const ContactStatus = {
  NEW: "NEW",
  READ: "READ",
  REPLIED: "REPLIED",
  ARCHIVED: "ARCHIVED",
} as const;
export type ContactStatus = (typeof ContactStatus)[keyof typeof ContactStatus];

export const SubscriptionStatus = {
  SUBSCRIBED: "SUBSCRIBED",
  UNSUBSCRIBED: "UNSUBSCRIBED",
  ARCHIVED: "ARCHIVED",
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];

export const GalleryType = {
  IMAGE: "IMAGE",
  VIDEO: "VIDEO",
} as const;
export type GalleryType = (typeof GalleryType)[keyof typeof GalleryType];

export const AccountStatus = {
  INVITED: "INVITED",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED",
} as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];

export const AchievementType = {
  AWARD: "AWARD",
  CERTIFICATION: "CERTIFICATION",
  RECOGNITION: "RECOGNITION",
  MILESTONE: "MILESTONE",
  OTHER: "OTHER",
} as const;
export type AchievementType = (typeof AchievementType)[keyof typeof AchievementType];


export const UserRole = {
  OWNER: "OWNER",
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  HR: "HR",
  EMPLOYEE: "EMPLOYEE",
  CONTENT_MANAGER: "CONTENT_MANAGER",
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const JobType = {
  FULL_TIME: "FULL_TIME",
  PART_TIME: "PART_TIME",
  CONTRACT: "CONTRACT",
  REMOTE: "REMOTE",
  INTERNSHIP: "INTERNSHIP",
} as const;
export type JobType = (typeof JobType)[keyof typeof JobType];

export const ApplicationStatus = {
  PENDING: "PENDING",
  REVIEWED: "REVIEWED",
  SHORTLISTED: "SHORTLISTED",
  REJECTED: "REJECTED",
  HIRED: "HIRED",
} as const;
export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];

export const PartnerType = {
  TECHNOLOGY: "TECHNOLOGY",
  RESELLER: "RESELLER",
  ALLIANCE: "ALLIANCE",
  AFFILIATE: "AFFILIATE",
} as const;
export type PartnerType = (typeof PartnerType)[keyof typeof PartnerType];

export const TeamType = {
  LEADERSHIP: "LEADERSHIP",
  DEPARTMENT: "DEPARTMENT",
  PROJECT: "PROJECT",
  PUBLIC_GROUP: "PUBLIC_GROUP",
} as const;
export type TeamType = (typeof TeamType)[keyof typeof TeamType];

export const TeamMemberRole = {
  LEAD: "LEAD",
  MEMBER: "MEMBER",
  INTERN: "INTERN",
  ADVISOR: "ADVISOR",
} as const;
export type TeamMemberRole = (typeof TeamMemberRole)[keyof typeof TeamMemberRole];

export const MediaProvider = {
  CLOUDINARY: "CLOUDINARY",
} as const;
export type MediaProvider = (typeof MediaProvider)[keyof typeof MediaProvider];

export const QuoteType = {
  LEADERSHIP: "LEADERSHIP",
  FOUNDER_MESSAGE: "FOUNDER_MESSAGE",
  VISION: "VISION",
  CULTURE: "CULTURE",
  GENERAL: "GENERAL",
} as const;
export type QuoteType = (typeof QuoteType)[keyof typeof QuoteType];

export const CategoryScope = {
  BLOG: "BLOG",
  PROJECT: "PROJECT",
  SERVICE: "SERVICE",
  CASE_STUDY: "CASE_STUDY",
  TECHNOLOGY: "TECHNOLOGY",
  SKILL: "SKILL",
  FAQ: "FAQ",
} as const;
export type CategoryScope = (typeof CategoryScope)[keyof typeof CategoryScope];
