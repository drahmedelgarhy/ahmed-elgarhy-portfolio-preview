export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  landingPage?: string;
  referrer?: string;
  capturedAt?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
  }
}

const ATTRIBUTION_KEY = "ae_attribution_v1";

export function getTrackingConfig() {
  return {
    gtmId: (process.env.NEXT_PUBLIC_GTM_ID || "").trim(),
    ga4Id: (
      process.env.NEXT_PUBLIC_GA4_ID ||
      process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ||
      ""
    ).trim(),
    metaPixelId: (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim(),
  };
}

export function generateEventId(prefix = "evt"): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function getCookieValue(name: string): string {
  if (typeof document === "undefined") return "";
  const encoded = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(encoded)) {
      return decodeURIComponent(trimmed.slice(encoded.length));
    }
  }
  return "";
}

/**
 * Captures UTM parameters, ad click IDs (fbclid/gclid/ttclid), and landing context.
 * Preserves first-touch attribution unless fresh UTM/click parameters arrive.
 */
export function captureAttributionParams(): AttributionData | null {
  if (typeof window === "undefined") return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const keys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "fbclid",
      "gclid",
      "ttclid",
    ] as const;

    const incoming: Partial<AttributionData> = {};
    let hasCampaignSignal = false;
    for (const k of keys) {
      const val = params.get(k)?.trim();
      if (val) {
        incoming[k] = val.slice(0, 150);
        hasCampaignSignal = true;
      }
    }

    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AttributionData | null = existingRaw
      ? (JSON.parse(existingRaw) as AttributionData)
      : null;

    if (!existing || hasCampaignSignal) {
      const merged: AttributionData = {
        ...(existing || {}),
        ...incoming,
        landingPage: existing?.landingPage || window.location.pathname,
        referrer: existing?.referrer || document.referrer || "direct",
        capturedAt: new Date().toISOString(),
      };
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
      return merged;
    }

    return existing;
  } catch {
    return null;
  }
}

export function getStoredAttribution(): AttributionData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as AttributionData) : null;
  } catch {
    return null;
  }
}

export function formatAttributionSummary(): string {
  const data = getStoredAttribution();
  if (!data) return "";

  const segments: string[] = [];
  if (data.utm_source) segments.push(`Source: ${data.utm_source}`);
  if (data.utm_medium) segments.push(`Medium: ${data.utm_medium}`);
  if (data.utm_campaign) segments.push(`Campaign: ${data.utm_campaign}`);
  if (data.fbclid) segments.push("AdClick: Meta");
  if (data.gclid) segments.push("AdClick: Google");
  if (data.ttclid) segments.push("AdClick: TikTok");
  if (data.landingPage) segments.push(`Landing: ${data.landingPage}`);

  if (segments.length === 0) return "";
  return `[Attribution] ${segments.join(" | ")}`;
}

export function pushDataLayer(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

function fireGtag(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

function fireFbq(
  method: "track" | "trackCustom",
  eventName: string,
  params: Record<string, unknown> = {},
  eventId?: string
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (eventId) {
    window.fbq(method, eventName, params, { eventID: eventId });
  } else {
    window.fbq(method, eventName, params);
  }
}

export function trackPageView(path: string, locale: string) {
  if (typeof window === "undefined") return;
  const attribution = getStoredAttribution();
  pushDataLayer("virtual_pageview", {
    page_path: path,
    page_title: document.title,
    language: locale,
    utm_source: attribution?.utm_source,
    utm_campaign: attribution?.utm_campaign,
  });
  fireGtag("page_view", {
    page_path: path,
    page_title: document.title,
    language: locale,
  });
  fireFbq("track", "PageView");
}

export function trackViewContent(input: {
  contentName: string;
  contentCategory: string;
  contentId: string;
  locale: string;
}) {
  pushDataLayer("view_content", {
    content_name: input.contentName,
    content_category: input.contentCategory,
    content_id: input.contentId,
    language: input.locale,
  });
  fireGtag("view_item", {
    item_list_name: input.contentCategory,
    items: [{ item_id: input.contentId, item_name: input.contentName }],
  });
  fireFbq("track", "ViewContent", {
    content_name: input.contentName,
    content_category: input.contentCategory,
    content_ids: [input.contentId],
    content_type: "service",
  });
}

export function trackLeadConversion(input: {
  serviceSlug?: string;
  serviceName: string;
  packageName?: string;
  email?: string;
  phone?: string;
  locale: string;
  source: string;
}) {
  if (typeof window === "undefined") return;
  const eventId = generateEventId("lead");
  const attribution = getStoredAttribution();
  const category = input.serviceSlug || input.source;

  pushDataLayer("generate_lead", {
    event_id: eventId,
    service_slug: category,
    service_name: input.serviceName,
    package_name: input.packageName || "",
    lead_source: input.source,
    language: input.locale,
    utm_source: attribution?.utm_source,
    utm_medium: attribution?.utm_medium,
    utm_campaign: attribution?.utm_campaign,
  });

  fireGtag("generate_lead", {
    currency: "USD",
    value: 0,
    service_slug: category,
    service_name: input.serviceName,
    package_name: input.packageName || "",
  });

  fireFbq(
    "track",
    "Lead",
    {
      content_name: input.serviceName,
      content_category: category,
      content_ids: [category],
      package_name: input.packageName || "",
    },
    eventId
  );

  // Non-blocking server-side Meta Conversions API (CAPI) dispatch with shared eventId.
  fetch("/api/meta-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName: "Lead",
      eventId,
      eventSourceUrl: window.location.href,
      customData: {
        content_name: input.serviceName,
        content_category: category,
        package_name: input.packageName || "",
      },
      userData: {
        email: input.email || "",
        phone: input.phone || "",
        fbp: getCookieValue("_fbp"),
        fbc: getCookieValue("_fbc"),
      },
    }),
  }).catch(() => undefined);
}

export function trackWhatsAppClick(input: {
  source: string;
  serviceSlug?: string;
  label?: string;
}) {
  const eventId = generateEventId("wa");
  pushDataLayer("contact_whatsapp", {
    event_id: eventId,
    source: input.source,
    service_slug: input.serviceSlug || "general",
    cta_label: input.label || "whatsapp",
  });
  fireGtag("contact_whatsapp", {
    source: input.source,
    service_slug: input.serviceSlug || "general",
  });
  fireFbq(
    "track",
    "Contact",
    {
      content_name: input.serviceSlug || input.source,
      content_category: "whatsapp",
    },
    eventId
  );
}

export function trackPortfolioInteraction(input: {
  action: "case_study_view" | "visit_live" | "request_similar";
  projectSlug: string;
  projectTitle: string;
  liveUrl?: string;
}) {
  pushDataLayer(input.action, {
    project_slug: input.projectSlug,
    project_title: input.projectTitle,
    live_url: input.liveUrl || "",
  });
  fireGtag(input.action, {
    project_slug: input.projectSlug,
    project_title: input.projectTitle,
  });

  if (input.action === "request_similar") {
    fireFbq("track", "Contact", {
      content_name: input.projectTitle,
      content_category: "portfolio_request_similar",
    });
  } else {
    fireFbq("track", "ViewContent", {
      content_name: input.projectTitle,
      content_category: "portfolio",
      content_ids: [input.projectSlug],
    });
  }
}

export function trackCvEvent(action: "preview" | "download", locale: string) {
  const eventName = action === "download" ? "cv_download" : "cv_preview";
  pushDataLayer(eventName, { language: locale });
  fireGtag(eventName, { language: locale });
  fireFbq("trackCustom", eventName, { language: locale });
}

export function trackAuthEvent(
  action: "login" | "sign_up",
  method: "google" | "apple" | "email"
) {
  pushDataLayer(action, { method });
  fireGtag(action, { method });
  if (action === "sign_up") {
    fireFbq("track", "CompleteRegistration", { content_name: method });
  }
}

export function updateAnalyticsConsent(choice: "accepted" | "essential") {
  const granted = choice === "accepted" ? "granted" : "denied";
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: choice === "accepted" ? "granted" : "granted",
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
    });
  }
  pushDataLayer("consent_update", { consent_choice: choice });
}

export function trackDemoInteraction(input: {
  niche: string;
  action: "open_demo" | "add_to_cart" | "test_checkout" | "book_similar";
  value?: number;
  locale: string;
}) {
  if (typeof window === "undefined") return;
  const eventId = generateEventId("demo");

  pushDataLayer("store_demo_interaction", {
    event_id: eventId,
    demo_niche: input.niche,
    demo_action: input.action,
    value: input.value ?? 0,
    language: input.locale,
  });

  fireGtag("store_demo_interaction", {
    demo_niche: input.niche,
    demo_action: input.action,
    currency: "USD",
    value: input.value ?? 0,
  });

  fireFbq(
    "trackCustom",
    "StoreDemoEngagement",
    {
      content_category: "ecommerce_live_demo",
      demo_niche: input.niche,
      demo_action: input.action,
      currency: "USD",
      value: input.value ?? 0,
    },
    eventId
  );
}
