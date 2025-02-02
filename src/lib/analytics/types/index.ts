// Tipos base para identificación
export type LeadId = string;
export type SessionId = string;
export type EventId = string;

// Tipos de eventos
export type EventType =
  | "pageview"
  | "click"
  | "form_start"
  | "form_step"
  | "form_complete"
  | "form_abandon"
  | "blog_read"
  | "blog_scroll"
  | "blog_engagement"
  | "blog_complete"
  | "heatmap_interaction"
  | "performance_metric"
  | "performance_navigation"
  | "performance_resources"
  | "custom"
  | "identify";

// Interfaces principales
export interface Lead {
  id?: LeadId;
  email?: string;
  name?: string;
  company?: string;
  role?: string;
  source?: string;
}

export interface AnalyticsEvent {
  id?: EventId;
  leadId?: LeadId;
  sessionId: SessionId;
  type: EventType;
  page?: string;
  data?: Record<string, unknown>;
  timestamp?: Date;
}

export interface FormProgress {
  leadId?: LeadId;
  sessionId: SessionId;
  currentStep: string;
  formData?: Record<string, unknown>;
  timeSpent: number;
  completed: boolean;
}

export interface BlogRead {
  leadId?: LeadId;
  sessionId: SessionId;
  postSlug: string;
  readTime: number;
  completionRate: number;
}

// Configuración
export interface AnalyticsConfig {
  debug?: boolean;
  sessionDuration?: number; // en minutos
  trackClicks?: boolean;
  trackForms?: boolean;
  trackBlog?: boolean;
  onEvent?: (event: AnalyticsEvent) => void;
  onError?: (error: Error) => void;
}

// Provider Props
export interface AnalyticsProviderProps {
  config?: AnalyticsConfig;
  children: React.ReactNode;
} 