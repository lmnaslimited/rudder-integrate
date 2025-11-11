// /lib/rudderstack.ts
let isInitialized = false;

export const initRudderStack = () => {
  if (typeof window === "undefined" || isInitialized) return;

  const writeKey = process.env.NEXT_PUBLIC_RUDDERSTACK_WRITE_KEY!;
  const dataPlaneUrl = process.env.NEXT_PUBLIC_RUDDERSTACK_DATA_PLANE_URL!;

  // Create global rudderanalytics array
  (window as any).rudderanalytics = (window as any).rudderanalytics || [];

  const rudderanalytics = (window as any).rudderanalytics;

  // Load the RudderStack SDK
  rudderanalytics.load = function (
    writeKey: string,
    dataPlaneUrl: string,
    options: Record<string, any> = {}
  ) {
    const sdkUrl = `${dataPlaneUrl}/v1.1/rudder-analytics.min.js`;
    const script = document.createElement("script");
    script.async = true;
    script.src = sdkUrl;
    script.onload = () => console.log("✅ RudderStack SDK Loaded");
    document.head.appendChild(script);
  };

  // Initialize RudderStack
  rudderanalytics.load(writeKey, dataPlaneUrl, {
    logLevel: "DEBUG",
    integrations: { All: true },
    autoTrack: {
      enabled: true,
      trackClicks: true,
      trackForms: true,
      trackPageViews: true,
      trackPageLoad: true,
    },
  });

  // Trigger page() once SDK is ready
  rudderanalytics.ready(() => {
    rudderanalytics.page();
    console.log("✅ RudderStack initialized and page() called");
  });

  isInitialized = true;
};
