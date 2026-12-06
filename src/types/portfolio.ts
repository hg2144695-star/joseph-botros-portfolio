/**
 * Typed ViewModels / DTOs mapped cleanly for future ASP.NET Core MVC integration.
 */

export interface ProfileDto {
  fullName: string;
  shortBrand: string;
  primaryTitle: string;
  secondaryTitle: string;
  yearLabel: string;
  university: string;
  location: string;
  availability: string;
  introBio: string;
  bioHeadline: string;
  bioParagraphOne: string;
  bioParagraphTwo: string;
  statementHeadline: string;
  statementSubcopy: string;
  portraitUrl: string;
  portraitAlt: string;
  resumeUrl: string;
  email: string;
  web3FormsAccessKey?: string;
  phone: string;
  githubUrl: string;
  githubLabel: string;
  linkedInUrl: string;
  linkedInLabel: string;
}

export interface WaveDescriptorNode {
  id: string;
  label: string;
  progressThreshold: number;
}

export interface SkillGroupDto {
  id: string;
  indexNumber: string;
  title: string;
  items: string[];
}

export interface ProjectDto {
  id: string;
  indexNumber: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  artworkUrl: string;
  artworkAlt: string;
}

export interface ExperienceDto {
  id: string;
  indexNumber: string;
  period: string;
  organization: string;
  role: string;
  bullets: string[];
  tag: string;
}

export type CertificateCategory = 'all' | 'data' | 'ai';

export interface CertificateDto {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'all'>;
  url?: string;
}

export interface ContactSubmissionDto {
  name: string;
  email: string;
  message: string;
}

export interface PortfolioViewModel {
  profile: ProfileDto;
  waveDescriptors: WaveDescriptorNode[];
  skillGroups: SkillGroupDto[];
  allSkillsMarquee: string[];
  projects: ProjectDto[];
  experiences: ExperienceDto[];
  certificates: CertificateDto[];
}
