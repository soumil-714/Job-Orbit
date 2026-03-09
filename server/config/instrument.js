// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
// import * as Sentry from "@sentry/node"
// import  {nodeProfilingIntegration}  from "@sentry/profiling-node"

// Sentry.init({
//   dsn: "",
//   integrations: [
//     nodeProfilingIntegration(),
    
//   ],
//   // Tracing
//   // tracesSampleRate: 1.0, //  Capture 100% of the transactions
//   // Set sampling rate for profiling - this is evaluated only once per SDK.init call
//   // profileSessionSampleRate: 1.0,
// });

// // Profiling happens automatically after setting it up with `Sentry.init()`.
// // All spans (unless those discarded by sampling) will have profiling data attached to them.
// Sentry.startSpan({
//   name: "My Span",
// }, () => {
//   // The code executed here will be profiled
// });


// https://d9ea7b164c486c42a06d7b1187ac294d@o4510974555324416.ingest.us.sentry.io/4510992008347648




// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
import  {nodeProfilingIntegration}  from "@sentry/profiling-node"

Sentry.init({
  dsn: "https://d9ea7b164c486c42a06d7b1187ac294d@o4510974555324416.ingest.us.sentry.io/4510992008347648",
  integrations: [
    nodeProfilingIntegration(),
    Sentry.mongoIntegration()
  ],

  // Tracing
  // tracesSampleRate: 1.0, // Capture 100% of the transactions
});

// Manually call startProfiler and stopProfiler
// to profile the code in between
Sentry.profiler.startProfiler();

// Starts a transaction that will also be profiled
Sentry.startSpan(
  {
    name: "My First Transaction",
  },
  () => {
    // the code executing inside the transaction will be wrapped in a span and profiled
  }
);

// Calls to stopProfiling are optional - if you don't stop the profiler,
// it will keep profiling your application until the process exits
// or stopProfiling is called.
Sentry.profiler.stopProfiler();