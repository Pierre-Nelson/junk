// src/analytics.ts
import { ApplicationInsights } from '@microsoft/applicationinsights-web';

const hardcodedConn =
  "InstrumentationKey=3bef6626-7d99-4e09-a498-21536f0fa5d7;IngestionEndpoint=https://eastus-8.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus.livediagnostics.monitor.azure.com/;ApplicationId=34443c5b-a2ae-4aac-bc80-e6f2a2b2d318";
let enabled = false;

export const appInsights = new ApplicationInsights({
  config: {
    connectionString: hardcodedConn,   // << hardcoded value here
    enableAutoRouteTracking: false,
    autoTrackPageVisitTime: true,
    samplingPercentage: 100,
  }
});

export function initAnalytics() {
  try {
    if (!hardcodedConn) return; // guard: do nothing if missing so the app never crashes
    if (!appInsights.core.isInitialized()) appInsights.loadAppInsights();
    enabled = true;
  } catch {
    // swallow – analytics must never take down the UI
  }
}

export function trackPage(name?: string, uri?: string) {
  if (!enabled) return;
  appInsights.trackPageView({ name, uri });
}

export function trackEvent(name: string, props?: Record<string, any>) {
  if (!enabled) return;
  appInsights.trackEvent({ name }, props);
}

export function trackError(error: Error, props?: Record<string, any>) {
  if (!enabled) return;
  appInsights.trackException({ error }, props);
}

// --- global shim so legacy calls like `analytics.trackEvent(...)` don't crash ---
declare global {
  interface Window {
    analytics?: {
      initAnalytics: typeof initAnalytics;
      trackPage: typeof trackPage;
      trackEvent: typeof trackEvent;
      trackError: typeof trackError;
    };
  }
}

// expose the named functions under window.analytics (non-breaking)
if (typeof window !== "undefined") {
  window.analytics = {
    initAnalytics,
    trackPage,
    trackEvent,
    trackError,
  };
}
