// Common types for the portfolio application

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface AnalyticsEvent {
  eventType: string;
  pagePath?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}
