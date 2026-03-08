// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
import  {nodeProfilingIntegration}  from "@sentry/profiling-node"

Sentry.init({
  dsn: "",
  integrations: [
    nodeProfilingIntegration(),
    
  ],
  // Tracing
  // tracesSampleRate: 1.0, //  Capture 100% of the transactions
  // Set sampling rate for profiling - this is evaluated only once per SDK.init call
  // profileSessionSampleRate: 1.0,
});

// Profiling happens automatically after setting it up with `Sentry.init()`.
// All spans (unless those discarded by sampling) will have profiling data attached to them.
Sentry.startSpan({
  name: "My Span",
}, () => {
  // The code executed here will be profiled
});


// https://d9ea7b164c486c42a06d7b1187ac294d@o4510974555324416.ingest.us.sentry.io/4510992008347648