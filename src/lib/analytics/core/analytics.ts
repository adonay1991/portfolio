import { v4 as uuidv4 } from "uuid";
import type {
  AnalyticsConfig,
  AnalyticsEvent,
  EventType,
  LeadId,
  SessionId,
  Lead,
} from "../types";

export class Analytics {
  private config: Required<AnalyticsConfig>;
  private sessionId: SessionId;
  private leadId?: LeadId;
  private queue: AnalyticsEvent[] = [];
  private flushInterval?: NodeJS.Timeout;

  constructor(config: AnalyticsConfig = {}) {
    this.config = {
      debug: false,
      sessionDuration: 30,
      trackClicks: true,
      trackForms: true,
      trackBlog: true,
      onEvent: () => {},
      onError: console.error,
      ...config,
    };

    this.sessionId = this.getStoredSessionId() || this.createNewSession();
    this.leadId = this.getStoredLeadId();
    this.setupFlushInterval();
  }

  // Gestión de sesiones
  private createNewSession(): SessionId {
    const sessionId = uuidv4();
    this.storeSessionId(sessionId);
    return sessionId;
  }

  private storeSessionId(sessionId: SessionId): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("analytics_session_id", sessionId);
      localStorage.setItem("analytics_session_timestamp", Date.now().toString());
    }
  }

  private getStoredSessionId(): SessionId | null {
    if (typeof window === "undefined") return null;

    const sessionId = localStorage.getItem("analytics_session_id");
    const timestamp = localStorage.getItem("analytics_session_timestamp");

    if (!sessionId || !timestamp) return null;

    const sessionAge = (Date.now() - Number.parseInt(timestamp, 10)) / 1000 / 60; // en minutos
    if (sessionAge > this.config.sessionDuration) return null;

    return sessionId;
  }

  // Gestión de leads
  private getStoredLeadId(): LeadId | undefined {
    if (typeof window === "undefined") return undefined;
    return localStorage.getItem("analytics_lead_id") || undefined;
  }

  private storeLeadId(leadId: LeadId): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("analytics_lead_id", leadId);
    }
  }

  // API Pública
  public identify(lead: Lead): void {
    this.leadId = lead.id || uuidv4();
    this.storeLeadId(this.leadId);
    this.track("identify", { lead });
  }

  public track(type: EventType, data?: Record<string, unknown>): void {
    const event: AnalyticsEvent = {
      id: uuidv4(),
      leadId: this.leadId,
      sessionId: this.sessionId,
      type,
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
      data,
      timestamp: new Date(),
    };

    if (this.config.debug) {
      console.log("[Analytics]", event);
    }

    this.queue.push(event);
    this.config.onEvent(event);
  }

  public async flush(): Promise<void> {
    if (this.queue.length === 0) return;

    try {
      // Aquí implementarías la lógica para enviar los eventos a tu backend
      const events = [...this.queue];
      this.queue = [];

      console.log("Flushing events to server:", events);

      // Ejemplo de envío a un endpoint
      const response = await fetch("/api/analytics/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ events }),
      });

      const data = await response.json();
      console.log("Server response:", data);

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}: ${JSON.stringify(data)}`);
      }
    } catch (error) {
      console.error("Error flushing events:", error);
      this.config.onError(error as Error);
      // Reintegrar eventos fallidos a la cola
      this.queue.unshift(...this.queue);
    }
  }

  private setupFlushInterval(): void {
    if (typeof window !== "undefined") {
      this.flushInterval = setInterval(() => {
        this.flush();
      }, 30000); // Flush cada 30 segundos
    }
  }

  public destroy(): void {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
    }
  }
} 