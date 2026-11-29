import posthog from "posthog-js";

let initialized = false;
let qaSession = false;

function isMarkedTest() {
  if (typeof window === "undefined") return false;
  // Keep the session marked after a client-side route change drops the query.
  qaSession ||= new URLSearchParams(window.location.search).has("tin_test");
  return qaSession;
}

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  isMarkedTest();
  posthog.init("phc_CbGQK3TZ2ux3zJQdbsVMiedurF5XWLmiAVvDnjHMSH5Q", {
    api_host: "https://us.i.posthog.com",
    persistence: "memory",
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_exceptions: false,
    disable_session_recording: true,
    person_profiles: "never",
    before_send: (event) => {
      // Keep fit answers and test markers in the URL out of analytics.
      event.properties.$current_url = window.location.origin + window.location.pathname;
      delete event.properties.$referrer;
      for (const [key, value] of Object.entries(event.properties)) {
        if (typeof value === "string" && value.includes("tin_test=")) {
          delete event.properties[key];
        }
      }
      return event;
    },
  });
  initialized = true;
}

export function capturePageview(route: string) {
  if (!initialized) return;
  posthog.capture(isMarkedTest() ? "tin_qa_pageview" : "$pageview", { route });
}

export function captureFunnelEvent(event: string, properties?: Record<string, string>) {
  if (!initialized) return;
  posthog.capture(isMarkedTest() ? `tin_qa_${event}` : event, properties);
}
