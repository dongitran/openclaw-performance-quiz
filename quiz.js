/** Performance & Optimization Quiz - 100 Questions for Senior Fullstack Developers */
const quizData = [
    // ========== FRONTEND PERFORMANCE (IDs 1-20) ==========
    {
        id: 1,
        category: "Core Web Vitals",
        question: "What does LCP (Largest Contentful Paint) measure?",
        options: ["Time to first byte from the server", "Time until the largest visible content element is rendered", "Time until the page becomes interactive", "Time until all images are fully decoded"],
        correct: 1,
        explanation: "<strong>LCP</strong> measures the render time of the largest image, video, or text block visible <em>within the viewport</em>. A good LCP score is under 2.5 seconds."
    },
    {
        id: 2,
        category: "Core Web Vitals",
        question: "What is the recommended target for CLS (Cumulative Layout Shift)?",
        options: ["CLS < 0.1", "CLS < 0.25", "CLS < 1.0", "CLS < 0.5"],
        correct: 0,
        explanation: "<strong>CLS < 0.1</strong> is considered good. CLS measures visual stability - how much content shifts unexpectedly. Scores above 0.25 indicate poor user experience."
    },
    {
        id: 3,
        category: "Core Web Vitals",
        question: "What replaced FID (First Input Delay) in 2024?",
        options: ["TTFB", "INP", "FCP", "TBT"],
        correct: 1,
        explanation: "<strong>INP (Interaction to Next Paint)</strong> replaced FID in March 2024. INP measures the latency of all interactions throughout the page lifecycle."
    },
    {
        id: 4,
        category: "Frontend Optimization",
        question: "What is the purpose of code splitting in JavaScript applications?",
        options: ["To split code into multiple files", "To load only the code needed for the current route", "To separate frontend and backend", "To convert JS to WebAssembly"],
        correct: 1,
        explanation: "<strong>Code splitting</strong> allows splitting bundles into smaller chunks loaded on demand. Instead of loading a 2MB bundle upfront, users only download code for the current page."
    },
    {
        id: 5,
        category: "Frontend Optimization",
        question: "What is tree shaking?",
        options: ["Removing unused CSS", "Eliminating dead code by analyzing ES module imports", "Compressing images", "Splitting bundles by device"],
        correct: 1,
        explanation: "<strong>Tree shaking</strong> is a dead code elimination technique that works with ES modules. The bundler removes code that's never imported."
    },
    {
        id: 6,
        category: "Image Optimization",
        question: "Which image format provides best compression for photographs with transparency?",
        options: ["PNG-24", "WebP", "AVIF", "JPEG 2000"],
        correct: 2,
        explanation: "<strong>AVIF</strong> offers the best compression ratio, often 50% smaller than JPEG and 30% smaller than WebP, while supporting transparency."
    },
    {
        id: 7,
        category: "Image Optimization",
        question: "What is the purpose of loading=lazy on images?",
        options: ["To defer loading until image enters viewport", "To load asynchronously", "To compress automatically", "To enable progressive JPEG"],
        correct: 0,
        explanation: "<strong>loading='lazy'</strong> defers loading of offscreen images until the user scrolls near them. This reduces initial page load and improves LCP."
    },
    {
        id: 8,
        category: "Frontend Optimization",
        question: "What is Critical CSS?",
        options: ["CSS for security", "CSS needed to render above-the-fold content inline", "CSS variables", "Minimum CSS for functionality"],
        correct: 1,
        explanation: "<strong>Critical CSS</strong> is the minimal CSS needed to render above-the-fold content. Inlining it eliminates render-blocking CSS requests."
    },
    {
        id: 9,
        category: "Resource Hints",
        question: "Which resource hint is for resources needed on the NEXT navigation?",
        options: ["preload", "prefetch", "preconnect", "prerender"],
        correct: 1,
        explanation: "<strong>prefetch</strong> tells the browser to fetch resources that might be needed for future navigations. preload is for current page critical resources."
    },
    {
        id: 10,
        category: "Frontend Optimization",
        question: "What causes render-blocking resources?",
        options: ["Large JavaScript files", "CSS and synchronous JS in head", "Images not sized", "Third-party scripts"],
        correct: 1,
        explanation: "<strong>Render-blocking resources</strong> are CSS and synchronous JavaScript in the head that the browser must download before rendering."
    },
    {
        id: 11,
        category: "Bundle Optimization",
        question: "What is the benefit of module/nomodule pattern?",
        options: ["Separates code by features", "Serves modern ES modules to modern browsers and legacy bundles to old browsers", "Enables CSS modules", "Allows tree shaking"],
        correct: 1,
        explanation: "The <strong>module/nomodule pattern</strong> serves ES modules to modern browsers (smaller, faster) and transpiled bundles to older browsers."
    },
    {
        id: 12,
        category: "Image Optimization",
        question: "What is srcset used for?",
        options: ["Lazy loading", "Providing different resolutions for different devices", "Fallback formats", "Preloading images"],
        correct: 1,
        explanation: "<strong>srcset</strong> provides multiple image resolutions. The browser selects optimal one based on device pixel density and viewport size."
    },
    {
        id: 13,
        category: "Core Web Vitals",
        question: "What does TTFB measure?",
        options: ["Click to server receive", "Browser request to first byte", "Time to interactive", "DNS resolution time"],
        correct: 1,
        explanation: "<strong>TTFB</strong> measures time from browser HTTP request to receiving the first byte of response. Good TTFB is under 600ms."
    },
    {
        id: 14,
        category: "Frontend Optimization",
        question: "Which CSS properties cause performance issues?",
        options: ["transform and opacity", "box-shadow and border-radius", "will-change and contain", "display and visibility"],
        correct: 1,
        explanation: "<strong>box-shadow and border-radius</strong> are expensive to paint. transform and opacity are GPU-accelerated and cheaper."
    },
    {
        id: 15,
        category: "Frontend Optimization",
        question: "What does defer attribute on script do?",
        options: ["Download async but execute after HTML parsing", "Delay until user interaction", "Lazy load", "Prevent blocking"],
        correct: 0,
        explanation: "<strong>defer</strong> downloads script in parallel but executes after HTML is fully parsed, preserving execution order."
    },
    {
        id: 16,
        category: "Bundle Optimization",
        question: "What is chunk splitting in webpack?",
        options: ["Breaking CSS", "Separating vendor from app code", "Splitting by function names", "Dividing images"],
        correct: 1,
        explanation: "<strong>Chunk splitting</strong> separates vendor code (node_modules) from app code. Vendor changes less and can be cached longer."
    },
    {
        id: 17,
        category: "Image Optimization",
        question: "What is Content-Aware Image Resizing?",
        options: ["Cropping to center", "Seam carving removing less important pixels", "Text preservation compression", "PNG to WebP conversion"],
        correct: 1,
        explanation: "<strong>Seam carving</strong> intelligently removes pixels along paths of least importance to resize without distorting subjects."
    },
    {
        id: 18,
        category: "Frontend Optimization",
        question: "What is typically the LCP element?",
        options: ["Largest JS bundle", "Largest image or text block in viewport", "Hero video", "Navigation menu"],
        correct: 1,
        explanation: "<strong>LCP</strong> typically measures hero images, heading text blocks, or large background images visible in the viewport."
    },
    {
        id: 19,
        category: "Frontend Optimization",
        question: "What causes high INP scores?",
        options: ["Large images", "Long JavaScript tasks blocking main thread", "Slow DNS", "CSS animations"],
        correct: 1,
        explanation: "<strong>High INP</strong> is caused by long tasks on the main thread delaying event handlers. Common culprits: heavy computation, large re-renders."
    },
    {
        id: 20,
        category: "Frontend Optimization",
        question: "What is requestIdleCallback()?",
        options: ["Schedule non-critical work when browser is idle", "Defer image loading", "Pause JS execution", "Measure idle time"],
        correct: 0,
        explanation: "<strong>requestIdleCallback()</strong> queues tasks to run during browser idle periods when main thread is not busy."
    },

    // ========== BACKEND PERFORMANCE (IDs 21-35) ==========
    {
        id: 21,
        category: "Caching",
        question: "What is the difference between Cache-Aside and Write-Through caching?",
        options: ["Cache-Aside is faster", "Cache-Aside: app manages cache; Write-Through: cache updates with DB", "Write-Through is only for Redis", "Cache-Aside requires DB support"],
        correct: 1,
        explanation: "<strong>Cache-Aside</strong>: App checks cache, loads from DB on miss. <strong>Write-Through</strong>: Data written to cache and DB synchronously."
    },
    {
        id: 22,
        category: "Database Optimization",
        question: "What is a covering index?",
        options: ["Index covering all columns", "Index with all columns needed for query", "Clustered index", "Multi-table index"],
        correct: 1,
        explanation: "A <strong>covering index</strong> includes all columns referenced in a query. The database can satisfy the query entirely from the index."
    },
    {
        id: 23,
        category: "Connection Pooling",
        question: "Why is database connection pooling important?",
        options: ["Reduces memory on DB server", "Reuses connections avoiding creation overhead", "Auto-shards data", "Provides failover"],
        correct: 1,
        explanation: "<strong>Connection pooling</strong> maintains reusable connections. Creating connections involves TCP handshake, TLS, auth - expensive operations."
    },
    {
        id: 24,
        category: "API Optimization",
        question: "What is the N+1 query problem?",
        options: ["N queries plus one backup", "Fetching N items then N more queries for related data", "Pagination duplicate", "N+1 parallel threads"],
        correct: 1,
        explanation: "<strong>N+1 problem</strong>: Fetch N records (1 query), then for each record query related data (N queries) = N+1 total! Fix with eager loading."
    },
    {
        id: 25,
        category: "Async Processing",
        question: "When to use message queues like RabbitMQ?",
        options: ["For all DB queries", "For background tasks and decoupling services", "Only for chat apps", "For ACID transactions"],
        correct: 1,
        explanation: "<strong>Message queues</strong> excel at decoupling services, handling background tasks, and absorbing traffic spikes."
    },
    {
        id: 26,
        category: "Caching",
        question: "What is cache stampede and how to prevent it?",
        options: ["Too many writes; rate limit", "Many requests hit DB when cache expires; use staggered TTL", "Server overload; add servers", "Key collisions"],
        correct: 1,
        explanation: "<strong>Cache stampede</strong> occurs when cache expires and multiple requests simultaneously hit DB. Solutions: staggered TTL, mutex locks."
    },
    {
        id: 27,
        category: "Database Optimization",
        question: "What is database query plan analysis?",
        options: ["Creating schemas", "Understanding how DB executes queries", "Generating test data", "Migrating versions"],
        correct: 1,
        explanation: "<strong>Query plans</strong> show execution strategies: index usage, join order, scan types. Essential for finding bottlenecks."
    },
    {
        id: 28,
        category: "API Optimization",
        question: "What is the benefit of cursor-based pagination?",
        options: ["Easier to implement", "More efficient for large datasets", "Uses less memory", "Works better with caching"],
        correct: 1,
        explanation: "<strong>Cursor pagination</strong> uses a pointer instead of OFFSET. O(1) performance regardless of page number, prevents duplicates."
    },
    {
        id: 29,
        category: "Caching",
        question: "What is Redis TTL?",
        options: ["Track Redis uptime", "Automatically expire keys after set time", "Limit query time", "Measure latency"],
        correct: 1,
        explanation: "<strong>TTL</strong> automatically removes keys after specified duration. Essential for cache expiration and temporary locks."
    },
    {
        id: 30,
        category: "Database Optimization",
        question: "What is database denormalization?",
        options: ["Removing indexes", "Intentionally adding redundancy", "Normalizing to 1NF", "Compressing files"],
        correct: 1,
        explanation: "<strong>Denormalization</strong> intentionally duplicates data to eliminate expensive JOINs. Use for read-heavy systems."
    },
    {
        id: 31,
        category: "API Optimization",
        question: "What is request batching in DataLoader?",
        options: ["Parallel HTTP connections", "Combining requests into single query", "Batching writes", "Grouping endpoints"],
        correct: 1,
        explanation: "<strong>Request batching</strong> combines multiple data requests into a single batched query, eliminating N+1 problems."
    },
    {
        id: 32,
        category: "Async Processing",
        question: "Difference between at-least-once and at-most-once delivery?",
        options: ["At-least-once is faster", "At-least-once: delivered 1+ times; At-most-once: 0 or 1 times", "At-most-once requires idempotency", "At-least-once only for Kafka"],
        correct: 1,
        explanation: "<strong>At-least-once</strong>: Messages may be delivered multiple times. <strong>At-most-once</strong>: May be lost but never duplicated."
    },
    {
        id: 33,
        category: "Database Optimization",
        question: "What is connection pool exhaustion?",
        options: ["Running out of disk", "All connections in use, new requests wait or fail", "Too many CPU cores", "Memory leak in pool"],
        correct: 1,
        explanation: "<strong>Pool exhaustion</strong> occurs when all connections are checked out. New requests queue or fail. Solutions: increase pool, optimize queries."
    },
    {
        id: 34,
        category: "Caching",
        question: "What is cache warming?",
        options: ["Heating servers", "Pre-populating cache with hot data", "Clearing cache", "Compressing entries"],
        correct: 1,
        explanation: "<strong>Cache warming</strong> pre-populates cache with expected hot data before traffic hits. Prevents cache misses during spikes."
    },
    {
        id: 35,
        category: "API Optimization",
        question: "What is API response compression for?",
        options: ["Encrypt data", "Reduce payload size", "Validate format", "Enable caching"],
        correct: 1,
        explanation: "<strong>Response compression</strong> (gzip/brotli) reduces payload by 60-80%. Brotli achieves 15-25% better than gzip."
    },

    // ========== NETWORK OPTIMIZATION (IDs 36-45) ==========
    {
        id: 36,
        category: "HTTP/2 & HTTP/3",
        question: "What is HTTP/2 multiplexing?",
        options: ["Multiple web servers", "Multiple requests over single TCP connection", "Compressing headers", "Caching versions"],
        correct: 1,
        explanation: "<strong>HTTP/2 multiplexing</strong> sends multiple requests/responses concurrently over one TCP connection, solving head-of-line blocking."
    },
    {
        id: 37,
        category: "HTTP/2 & HTTP/3",
        question: "What is HTTP/3's main advantage?",
        options: ["Better compression", "Uses QUIC over UDP eliminating TCP head-of-line blocking", "Larger headers", "Fewer resources"],
        correct: 1,
        explanation: "<strong>HTTP/3</strong> uses <strong>QUIC</strong> over UDP. Unlike TCP, QUIC handles packet loss per-stream, eliminating head-of-line blocking."
    },
    {
        id: 38,
        category: "CDN",
        question: "What is edge caching?",
        options: ["Caching at origin", "Storing content at CDN edge servers near users", "Caching image edges", "DB caching"],
        correct: 1,
        explanation: "<strong>Edge caching</strong> stores content at CDN edge locations near users. Reduces latency and offloads origin servers."
    },
    {
        id: 39,
        category: "Compression",
        question: "When to use Brotli over gzip?",
        options: ["For real-time streaming", "For static assets where compression ratio matters", "For WebSocket messages", "For API under 1KB"],
        correct: 1,
        explanation: "<strong>Brotli</strong> achieves 15-25% better compression than gzip but is slower. Best for pre-compressed static assets."
    },
    {
        id: 40,
        category: "Resource Hints",
        question: "Difference between dns-prefetch and preconnect?",
        options: ["No difference", "dns-prefetch: only DNS; preconnect: DNS + TCP + TLS", "preconnect only HTTP/1.1", "dns-prefetch deprecated"],
        correct: 1,
        explanation: "<strong>dns-prefetch</strong>: Only resolves DNS. <strong>preconnect</strong>: Does DNS + TCP handshake + TLS negotiation."
    },
    {
        id: 41,
        category: "HTTP/2 & HTTP/3",
        question: "What is HTTP/2 Server Push status?",
        options: ["Widely used", "Deprecated in favor of Early Hints", "WebSocket alternative", "Push API for mobile"],
        correct: 1,
        explanation: "<strong>HTTP/2 Server Push</strong> let servers push resources before browser asked. Often caused inefficiencies and was deprecated."
    },
    {
        id: 42,
        category: "Network",
        question: "What is QUIC?",
        options: ["New compression", "UDP-based transport protocol", "New encryption", "Query language for HTTP"],
        correct: 1,
        explanation: "<strong>QUIC</strong> is UDP-based. Benefits: 0-RTT resumption, no TCP head-of-line blocking, built-in TLS 1.3, connection migration."
    },
    {
        id: 43,
        category: "CDN",
        question: "What is stale-while-revalidate?",
        options: ["Always use stale", "Serve cached immediately while refreshing in background", "Validation method", "Revalidation schedule"],
        correct: 1,
        explanation: "<strong>stale-while-revalidate</strong> lets browsers serve stale cached content immediately while fetching fresh in background."
    },
    {
        id: 44,
        category: "Resource Hints",
        question: "When to use preload?",
        options: ["For next page", "For critical current page resources", "For analytics", "For below-fold images"],
        correct: 1,
        explanation: "<strong>preload</strong> is for critical current-page resources discovered late: fonts, CSS background images, dynamic JS."
    },
    {
        id: 45,
        category: "HTTP/2 & HTTP/3",
        question: "What is HTTP/2 header compression?",
        options: ["Using gzip", "HPACK/QPACK with tables and Huffman coding", "Removing headers", "Base64 encoding"],
        correct: 1,
        explanation: "<strong>HPACK/QPACK</strong> uses static/dynamic tables and Huffman coding to significantly reduce header size."
    },

    // ========== MEMORY MANAGEMENT (IDs 46-55) ==========
    {
        id: 46,
        category: "Memory Leaks",
        question: "Common cause of JS memory leaks?",
        options: ["Using const", "Uncleared listeners, closures, forgotten timers", "Too many functions", "Too many comments"],
        correct: 1,
        explanation: "Common leaks: <strong>uncleared event listeners</strong>, <strong>closures</strong>, <strong>forgotten timers</strong>, <strong>detached DOM nodes</strong>."
    },
    {
        id: 47,
        category: "Memory Profiling",
        question: "What does Chrome DevTools Heap Snapshot show?",
        options: ["CPU usage", "All objects in memory with retainers", "Network sizes", "Frame times"],
        correct: 1,
        explanation: "<strong>Heap Snapshots</strong> show all objects, their size, and retainers. Compare snapshots to find leaks."
    },
    {
        id: 48,
        category: "Garbage Collection",
        question: "How does JS GC determine collectable objects?",
        options: ["Fixed time period", "Not reachable from root", "Out of block scope", "Reference count zero"],
        correct: 1,
        explanation: "JS uses <strong>mark-and-sweep</strong>: GC starts from roots, marks reachable objects, sweeps unmarked ones."
    },
    {
        id: 49,
        category: "Memory Leaks",
        question: "What is detached DOM node leak?",
        options: ["Invisible nodes", "Nodes removed from tree but still JS referenced", "Nodes too large", "Inline styles"],
        correct: 1,
        explanation: "<strong>Detached DOM nodes</strong> are removed from document but still referenced by JS. Can't be garbage collected."
    },
    {
        id: 50,
        category: "Node.js",
        question: "What is Node.js --inspect flag?",
        options: ["Check syntax", "Start with debugging for Chrome DevTools", "Inspect npm packages", "Validate env vars"],
        correct: 1,
        explanation: "<strong>--inspect</strong> starts Node with V8 inspector. Connect Chrome DevTools to debug, profile CPU/memory."
    },
    {
        id: 51,
        category: "Garbage Collection",
        question: "What is generational GC in V8?",
        options: ["GC per hardware generation", "Young and old generations with different strategies", "By creation year", "Manual trigger"],
        correct: 1,
        explanation: "<strong>Generational GC</strong>: New objects in Young Gen (frequently collected). Survivors move to Old Gen (less frequent)."
    },
    {
        id: 52,
        category: "Memory Profiling",
        question: "What is Chrome Performance Memory timeline?",
        options: ["Website traffic", "Heap allocation over time", "CPU temperature", "Function count"],
        correct: 1,
        explanation: "The <strong>Memory timeline</strong> shows heap allocation over time. Rising line indicates memory leak."
    },
    {
        id: 53,
        category: "Memory Leaks",
        question: "What is WeakMap/WeakSet?",
        options: ["Faster than Map", "Hold weak references not preventing GC", "Auto-clear", "Use less memory"],
        correct: 1,
        explanation: "<strong>WeakMap/WeakSet</strong> hold weak references. If object only referenced by WeakMap, it can still be collected."
    },
    {
        id: 54,
        category: "Node.js",
        question: "What is V8 heap size limit?",
        options: ["512MB fixed", "~1.4GB, increased with --max-old-space-size", "Unlimited", "256MB"],
        correct: 1,
        explanation: "Default heap limit is ~1.4GB on 64-bit. Increase with --max-old-space-size=4096 (4GB)."
    },
    {
        id: 55,
        category: "Memory Profiling",
        question: "What does Retained Size mean?",
        options: ["Current object size", "Memory freed if object is GC'd", "Prototype chain size", "Compressed size"],
        correct: 1,
        explanation: "<strong>Retained Size</strong> is memory freed if this object is GC'd, including all it exclusively retains."
    },

    // ========== MONITORING & MEASUREMENT (IDs 56-65) ==========
    {
        id: 56,
        category: "RUM",
        question: "What is RUM vs synthetic monitoring?",
        options: ["RUM is faster", "RUM: real users; Synthetic: scripted tests", "RUM only errors", "RUM needs extensions"],
        correct: 1,
        explanation: "<strong>RUM</strong> collects from real users. <strong>Synthetic</strong> runs controlled tests from specific locations."
    },
    {
        id: 57,
        category: "Performance Budgets",
        question: "What is a performance budget?",
        options: ["Financial budget for hosting", "Limits on metrics like bundle size", "Time estimate", "Hiring budget"],
        correct: 1,
        explanation: "<strong>Performance budgets</strong> set quantifiable limits: JS bundle < 200KB, LCP < 2.5s. Enforced in CI/CD."
    },
    {
        id: 58,
        category: "RUM",
        question: "What is Navigation Timing API?",
        options: ["Track navigation through site", "Measure page load timing", "SPA routing", "Preload resources"],
        correct: 1,
        explanation: "<strong>Navigation Timing API</strong> provides page load metrics: DNS, TCP, TTFB, DOM parsing, load events."
    },
    {
        id: 59,
        category: "A/B Testing",
        question: "What is A/B testing for performance?",
        options: ["Comparing browsers", "Testing versions to measure business impact", "Splitting traffic", "Alpha/beta testing"],
        correct: 1,
        explanation: "<strong>Performance A/B testing</strong> compares metrics between versions to quantify business impact."
    },
    {
        id: 60,
        category: "Synthetic Monitoring",
        question: "Good use case for synthetic monitoring?",
        options: ["Device diversity", "Consistent baseline measurements", "Long-term behavior", "Search traffic"],
        correct: 1,
        explanation: "<strong>Synthetic monitoring</strong> runs controlled, consistent tests. Best for regression detection and SLA monitoring."
    },
    {
        id: 61,
        category: "RUM",
        question: "What is Core Web Vitals report in Search Console?",
        options: ["Manual testing", "Aggregated real-user data", "Synthetic dashboard", "Server CPU"],
        correct: 1,
        explanation: "The <strong>Core Web Vitals report</strong> shows aggregated real-user data from Chrome, directly impacting search rankings."
    },
    {
        id: 62,
        category: "Monitoring",
        question: "What is distributed tracing?",
        options: ["Line-by-line JS", "Tracking requests across services", "Memory patterns", "User clicks"],
        correct: 1,
        explanation: "<strong>Distributed tracing</strong> follows a request across multiple services, identifying which is slowing things down."
    },
    {
        id: 63,
        category: "Performance Budgets",
        question: "How to enforce budgets in CI/CD?",
        options: ["Manual review", "Lighthouse CI, bundlesize to fail builds", "Cannot automate", "Weekly reports"],
        correct: 1,
        explanation: "<strong>Lighthouse CI</strong> and <strong>bundlesize</strong> can run in CI and fail builds when budgets are exceeded."
    },
    {
        id: 64,
        category: "RUM",
        question: "What is Resource Timing API?",
        options: ["Schedule loading", "Measure timing for individual resources", "Limit usage", "Preload all"],
        correct: 1,
        explanation: "<strong>Resource Timing API</strong> provides detailed timing for every fetched resource: DNS, TCP, request, response."
    },
    {
        id: 65,
        category: "Monitoring",
        question: "What is an SLO for performance?",
        options: ["Legal contract", "Target reliability metric", "Database index", "Monitoring tool"],
        correct: 1,
        explanation: "An <strong>SLO</strong> is a target like 99% of API requests complete in < 200ms. Different from SLA (contractual)."
    },

    // ========== ARCHITECTURE PATTERNS (IDs 66-70) ==========
    {
        id: 66,
        category: "Service Workers",
        question: "What is a Service Worker?",
        options: ["Background thread for push only", "Proxy enabling caching and offline", "Server-side worker", "Web worker for computation"],
        correct: 1,
        explanation: "<strong>Service Workers</strong> are proxy scripts enabling offline access, background sync, and intelligent caching for PWAs."
    },
    {
        id: 67,
        category: "Edge Computing",
        question: "What is edge computing?",
        options: ["Running on user devices", "Running code at CDN edge locations", "Edge-cached DBs", "Browser caching"],
        correct: 1,
        explanation: "<strong>Edge computing</strong> runs code at CDN edge nodes near users. Reduces latency and improves global performance."
    },
    {
        id: 68,
        category: "Micro-frontends",
        question: "Performance consideration for micro-frontends?",
        options: ["Always improve", "Duplicate dependencies across MFEs", "Require less JS", "Eliminate caching"],
        correct: 1,
        explanation: "<strong>Micro-frontend challenges</strong>: Duplicate dependencies, increased bundles, runtime overhead. Use module federation."
    },
    {
        id: 69,
        category: "Load Balancing",
        question: "Purpose of load balancer?",
        options: ["Compress responses", "Distribute traffic across servers", "Cache static assets", "Handle DB queries"],
        correct: 1,
        explanation: "<strong>Load balancers</strong> distribute traffic across multiple servers for scalability, availability, and performance."
    },
    {
        id: 70,
        category: "PWA",
        question: "What is App Shell architecture?",
        options: ["Native app wrapper", "Cache minimal UI shell for instant load", "Mobile framework", "Server-side rendering"],
        correct: 1,
        explanation: "<strong>App Shell</strong> caches minimal UI structure for instant rendering, then loads content dynamically."
    },

    // ========== SCENARIO-BASED (IDs 71-100) ==========
    {
        id: 71,
        category: "Scenario: Core Web Vitals",
        type: "open",
        question: "SCENARIO: Your e-commerce LCP is 4.2s. LCP element is hero banner image 2400px wide displayed at 800px, JPEG loaded normally. What are 3 optimizations?",
        explanation: "1. Responsive sizing: use srcset to serve 800w instead of 2400w (~70% less data). 2. Convert to WebP/AVIF with quality 80-85. 3. Preload with fetchpriority='high' in head."
    },
    {
        id: 72,
        category: "Scenario: Bundle Optimization",
        type: "open",
        question: "SCENARIO: React app bundle is 850KB. Analysis shows lodash 70KB, moment.js 230KB, @material-ui/icons 180KB. How to reduce?",
        explanation: "1. Lodash: import specific methods or use lodash-es. 2. Moment.js: replace with date-fns or dayjs. 3. Material-UI: use direct imports, not barrel. 4. Implement React.lazy() for route splitting."
    },
    {
        id: 73,
        category: "Scenario: Caching",
        type: "open",
        question: "SCENARIO: News site 500K articles. Popular get 10K views/hr, old get 10/day. DB struggling. Design multi-layer caching.",
        explanation: "1. Browser: max-age=3600, stale-while-revalidate=86400. 2. CDN: 24hr with surrogate keys. 3. Redis: hot articles 5min TTL, regular 30min. 4. Event-driven invalidation on updates. 5. Pre-warm trending on deploy."
    },
    {
        id: 74,
        category: "Scenario: Database",
        type: "open",
        question: "SCENARIO: PostgreSQL query with pagination: SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 20 OFFSET 10000. Table has 50M rows. EXPLAIN shows sequential scan. How to optimize?",
        explanation: "1. Add composite index: (user_id, created_at DESC). 2. Replace OFFSET with cursor: WHERE (user_id, created_at) < (last_user, last_date). 3. Use covering index with INCLUDE. 4. Consider partitioning by date."
    },
    {
        id: 75,
        category: "Scenario: Memory Leak",
        type: "open",
        question: "SCENARIO: React app heap grows 50MB to 400MB over 8 hours. DevTools shows detached DOM nodes increasing. What to do?",
        explanation: "1. Take heap snapshots every 2 hours, compare. 2. Remove event listeners in useEffect cleanup. 3. Unsubscribe from Redux/observables. 4. Clear DOM refs. 5. Avoid capturing large objects in closures. 6. Use eslint-plugin-react-hooks."
    },
    {
        id: 76,
        category: "Scenario: API Design",
        type: "open",
        question: "SCENARIO: Mobile app makes 15 API calls on home screen. Slow 3G users see 8+ second load. How to redesign?",
        explanation: "1. Create Backend for Frontend: /home-screen aggregates all data. 2. Prioritize: critical blocking, secondary deferred, tertiary on interaction. 3. Use GraphQL with DataLoader. 4. Compress with Brotli. 5. Implement stale-while-revalidate."
    },
    {
        id: 77,
        category: "Scenario: CDN",
        type: "open",
        question: "SCENARIO: Critical bug fix deployed but users see old version hours later. Cache-Control: public, max-age=31536000, immutable. How to fix?",
        explanation: "1. Immediate: change filename/URL to bypass cache. 2. Long-term: use content-hash in filenames (app.a3f2b1c.js). 3. Never cache index.html. 4. Use Service Worker with skipWaiting. 5. Gradual rollout: new assets first, then index.html."
    },
    {
        id: 78,
        category: "Scenario: HTTP/2",
        type: "open",
        question: "SCENARIO: API serves many small JSON responses over HTTP/1.1 with domain sharding. How do HTTP/2 and HTTP/3 improve this?",
        explanation: "1. Remove domain sharding - HTTP/2 multiplexes over single connection. 2. HTTP/2 benefits: multiplexing, header compression. 3. HTTP/3 benefits: QUIC over UDP, no head-of-line blocking, 0-RTT resumption, connection migration. 4. Consolidate to single domain."
    },
    {
        id: 79,
        category: "Scenario: Async Processing",
        type: "open",
        question: "SCENARIO: Checkout sends confirmation emails synchronously. During sales, email latency 2-5s causes timeouts. Design async solution.",
        explanation: "1. Use message queue (RabbitMQ/SQS) to decouple. 2. Multiple workers with auto-scaling. 3. Dead Letter Queue for failures. 4. At-least-once delivery with idempotency. 5. Retry with exponential backoff. 6. Fallback: write to DB if queue down."
    },
    {
        id: 80,
        category: "Scenario: Service Workers",
        type: "open",
        question: "SCENARIO: News PWA needs offline with latest cached articles. Users see week-old content when online. Design caching strategy.",
        explanation: "1. App Shell: Cache-first (instant). 2. Articles: Network-first with cache fallback. 3. Background sync when online. 4. Show 'Last updated' timestamp. 5. Stale-while-revalidate: serve stale 5min while fetching fresh. 6. LRU cache eviction."
    },
    {
        id: 81,
        category: "Scenario: Connection Pooling",
        type: "open",
        question: "SCENARIO: Node.js API creates new connection per request. 1000 concurrent users exhaust max_connections=100. How to fix?",
        explanation: "1. Implement connection pooling with max 20 connections. 2. Formula: (core_count * 2) + effective_spindles. 3. Keep connections short, release promptly. 4. Track pool.waitingCount. 5. Use circuit breaker. 6. Consider read replicas."
    },
    {
        id: 82,
        category: "Scenario: Image Optimization",
        type: "open",
        question: "SCENARIO: Media gallery serves 50 high-res images per page. Mobile: 80MB data, 15+ second load. Various formats uploaded. Design pipeline.",
        explanation: "1. On upload: convert to WebP, generate 200w/800w/1600w variants. 2. Store original in cold storage. 3. Use picture element with srcset. 4. Lazy load below-fold. 5. Use image CDN (Cloudinary/Imgix). 6. Blur-up placeholders (LQIP)."
    },
    {
        id: 83,
        category: "Scenario: N+1 Problem",
        type: "open",
        question: "SCENARIO: GraphQL posts query returns 100 posts. Each has author resolved separately. Monitoring shows 101 DB queries. Fix with DataLoader.",
        explanation: "1. Create authorLoader that batches queries: SELECT * FROM users WHERE id = ANY(authorIds). 2. In resolver: author: (post) => authorLoader.load(post.authorId). 3. DataLoader collects all loads in one tick, batches into single query. 4. New DataLoader per request to prevent data leaks."
    },
    {
        id: 84,
        category: "Scenario: Performance Budget",
        type: "open",
        question: "SCENARIO: Marketing wants 5 new analytics scripts (150KB). Current: LCP 2.3s, TTI 4.5s, JS 180KB. How to evaluate?",
        explanation: "1. Impact: +150KB = ~1s TTI on 3G. 2. Ask business metrics impact. 3. Compromises: load conditionally, lazy load after LCP, consolidate via GTM, selective loading by page. 4. A/B test measuring conversion vs performance. 5. Rollback if metrics degrade."
    },
    {
        id: 85,
        category: "Scenario: Cache Invalidation",
        type: "open",
        question: "SCENARIO: Product catalog 10K SKUs, prices change daily. Redis TTL 1hr, CDN 24hr. Users see stale prices. Design invalidation.",
        explanation: "1. Use surrogate key purging by product ID. 2. Redis: del on price update. 3. Event-driven: publish 'price.changed', listeners purge caches. 4. Stale-while-revalidate for grace period. 5. Pre-warm cache after invalidation. 6. Show 'Price updated' badge."
    },
    {
        id: 86,
        category: "Scenario: Micro-frontends",
        type: "open",
        question: "SCENARIO: Header uses React 17, product page React 18, cart Vue 3. Users download 3 frameworks. How to optimize?",
        explanation: "1. Module Federation with shared dependencies (singleton: true). 2. Standardize on one React version. 3. Lazy load MFEs on route change. 4. For frequently accessed together: build-time composition. 5. Monitor total JS per route. 6. Set budget: shared deps loaded once."
    },
    {
        id: 87,
        category: "Scenario: Database Sharding",
        type: "open",
        question: "SCENARIO: User table 500M rows, sharded by user_id. Queries by email are slow (full scan). How to handle?",
        explanation: "1. Create email_to_userid lookup table sharded by email hash. 2. Lookup: query email index → get user_id → query user shard. 3. Or use Elasticsearch for email lookups. 4. Ensure data consistency with transactions or saga. 5. Consider co-location if email and user on same shard."
    },
    {
        id: 88,
        category: "Scenario: Load Balancing",
        type: "open",
        question: "SCENARIO: E-commerce has flash sale spikes (10x load). Round-robin overwhelms slow servers while fast ones idle. Better strategy?",
        explanation: "1. Use least connections or least response time routing. 2. Auto-scale when CPU > 70%. 3. Queue-based load leveling (SQS). 4. Circuit breaker for failing servers. 5. Geographic distribution to nearest healthy region. 6. Rate limiting for excess requests."
    },
    {
        id: 89,
        category: "Scenario: Edge Computing",
        type: "open",
        question: "SCENARIO: JWT validation checks DB on every request (50ms latency). How does edge computing reduce this?",
        explanation: "1. Validate JWT at edge (Cloudflare Workers) without DB lookup. 2. Cache session validation at edge (60s TTL) in Workers KV. 3. Origin DB only for: initial login, token revocation, permission changes. 4. Sub-millisecond lookup vs 50ms DB. 5. Use short-lived tokens (5-15 min)."
    },
    {
        id: 90,
        category: "Scenario: Garbage Collection",
        type: "open",
        question: "SCENARIO: Node.js API has periodic latency spikes every few minutes. Response times jump 50ms to 2+s. GC activity correlates. How to fix?",
        explanation: "1. Run with --trace-gc to identify GC patterns. 2. Stream large responses instead of buffering. 3. Fix memory leaks causing frequent full GCs. 4. Use --max-old-space-size=4096. 5. Object pooling for frequent allocations. 6. Cluster mode: 4 workers x 1GB vs 1 x 4GB."
    },
    {
        id: 91,
        category: "Scenario: Compression",
        type: "open",
        question: "SCENARIO: API returns JSON averaging 500KB. On slow mobile, takes 5+ seconds. Gzip reduces to 80KB. How to optimize further?",
        explanation: "1. Use Brotli for 15-25% better compression (Brotli-4 for dynamic). 2. Field selection via query params. 3. Pagination: return 20 items not 1000. 4. Consider Protocol Buffers or MessagePack (50-70% smaller). 5. Pre-compress static responses. 6. Stream JSON progressively."
    },
    {
        id: 92,
        category: "Scenario: RUM vs Synthetic",
        type: "open",
        question: "SCENARIO: Lighthouse shows LCP 1.8s (excellent) but Search Console shows 65% users have Poor LCP (>4s). Why the discrepancy?",
        explanation: "1. Lighthouse: fast connection, powerful CPU, warmed cache. 2. Real users: slow 3G, budget devices, cold cache. 3. Segment RUM by: connection type, device, geography, page template. 4. Tools: CrUX Dashboard, Web Vitals library. 5. Goal: optimize for 75th percentile of real users."
    },
    {
        id: 93,
        category: "Scenario: CSS Optimization",
        type: "open",
        question: "SCENARIO: Site loads 1.2MB CSS across 8 stylesheets. PageSpeed flags 85% unused. Users see FOUC. How to optimize?",
        explanation: "1. Extract critical CSS inline in head (< 14KB). 2. PurgeCSS or Tailwind JIT to remove unused (1.2MB → 50KB). 3. Split CSS by route. 4. Load full CSS asynchronously. 5. Prevent FOUC: inline critical styles or opacity transition. 6. Component-based CSS for long-term."
    },
    {
        id: 94,
        category: "Scenario: WebSocket Scaling",
        type: "open",
        question: "SCENARIO: Chat app has 100K concurrent WebSockets on single Node.js server. Need to scale to 1M+. How?",
        explanation: "1. Horizontal scaling: Redis Pub/Sub for cross-server routing, sticky sessions. 2. Use uWebSockets.js for 10x more connections. 3. Architecture: Load Balancer → WebSocket Pool ↔ Redis Pub/Sub ↔ API. 4. Binary protocols (MessagePack). 5. Gradual: WebSocket for active, polling for inactive."
    },
    {
        id: 95,
        category: "Scenario: Third-party Scripts",
        type: "open",
        question: "SCENARIO: Site loads 15 third-party scripts (400KB) blocking rendering 2+ seconds. How to load without hurting Core Web Vitals?",
        explanation: "1. Use async/defer strategically. 2. Preconnect to third-party origins. 3. Lazy load non-critical (chat widget on click). 4. Facades: load placeholder, real widget on interaction. 5. Partytown: run third-party in web worker. 6. Only load analytics after consent."
    },
    {
        id: 96,
        category: "Scenario: Image CDN",
        type: "open",
        question: "SCENARIO: Media site serves 5M images, originals 4000x3000px 3-5MB each. High bandwidth costs, slow mobile. Design CDN strategy.",
        explanation: "1. Use Cloudinary/Imgix for on-the-fly transformation. 2. URL-based: /w_800,q_auto,f_webp/image.jpg. 3. Client-hints for automatic sizing. 4. Format negotiation: AVIF → WebP → JPEG. 5. Cache transformed at edge. 6. Results: 3MB → 80KB mobile (~95% savings)."
    },
    {
        id: 97,
        category: "Scenario: SSR",
        type: "open",
        question: "SCENARIO: React SPA has LCP 4.5s, content fetched client-side, SEO suffering. Considering Next.js SSR. Trade-offs and optimal implementation?",
        explanation: "1. Trade-offs: SSR better LCP/FCP/SEO but higher TTFB; CSR better TTFB but poor LCP. 2. Next.js modes: SSG (best), SSR (fresh data), ISR (hybrid), Streaming. 3. Strategy: home/product SSG, user-specific SSR, heavy components client-side. 4. Selective hydration. 5. Monitor server render + hydration time."
    },
    {
        id: 98,
        category: "Scenario: INP Optimization",
        type: "open",
        question: "SCENARIO: Dashboard INP 450ms (Needs Improvement). Users report sluggish buttons. Profiling shows 100-200ms tasks from chart re-renders. How to improve?",
        explanation: "1. Yield to main thread: await scheduler.yield(). 2. Virtualization: react-window for lists (1000 → 10 items). 3. Memoization: useMemo, React.memo. 4. Web Workers for data processing. 5. Optimistic UI: show change immediately, update charts async. 6. Debounce inputs (300ms), cancel in-flight."
    },
    {
        id: 99,
        category: "Scenario: PWA Offline",
        type: "open",
        question: "SCENARIO: Field service app needs offline in no-connectivity areas. View work orders, submit forms that sync when online. Design architecture.",
        explanation: "1. Service Worker: App Shell cache-first, Work Orders network-first. 2. IndexedDB for structured data, Cache API for assets. 3. Queue mutations offline, background sync when online. 4. Conflict resolution: last-write-wins or operational transform. 5. UX: online/offline indicator, sync pending badge, allow form submission anytime."
    },
    {
        id: 100,
        category: "Scenario: Performance Culture",
        type: "open",
        question: "SCENARIO: Tech lead establishing performance culture. Features ship without review, regressions caught in production. Design process.",
        explanation: "1. Definition of Done: performance budget compliance required. 2. CI/CD: Lighthouse CI, bundlesize, fail builds on violations. 3. Team budgets with dashboard. 4. Education: training, DevTools workshops, Performance Champion role. 5. Monitoring: RUM dashboard, alerts on degradation. 6. Business case: correlate with conversion, share case studies (100ms = 1% revenue)."
    }
];

// Category Emojis Mapping
const categoryEmojis = {
    'Core Web Vitals': '⚡',
    'Frontend Optimization': '🎨',
    'Image Optimization': '🖼️',
    'Bundle Optimization': '📦',
    'Resource Hints': '🔔',
    'Backend Performance': '🔧',
    'Caching': '🗄️',
    'Database Optimization': '💾',
    'Connection Pooling': '🔌',
    'API Optimization': '🔁',
    'Async Processing': '⏳',
    'HTTP/2 & HTTP/3': '🌐',
    'CDN': '📡',
    'Compression': '🗜️',
    'Memory Leaks': '💧',
    'Memory Profiling': '🔍',
    'Garbage Collection': '♻️',
    'Node.js': '🟢',
    'RUM': '📊',
    'Performance Budgets': '💰',
    'A/B Testing': '🧪',
    'Synthetic Monitoring': '🤖',
    'Service Workers': '⚙️',
    'Edge Computing': '▶️',
    'Micro-frontends': '🧩',
    'Load Balancing': '⚖️',
    'PWA': '📱'
};

// Quiz State
let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);
let shuffledQuizData = [];

// Fisher-Yates Shuffle Algorithm
function fisherYatesShuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Shuffle questions and options
function shuffleQuiz() {
    const shuffledQuestions = fisherYatesShuffle(quizData);
    shuffledQuizData = shuffledQuestions.map(q => {
        if (q.type === 'open') return q;
        const optionsWithIndex = q.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
        const shuffledOptions = fisherYatesShuffle(optionsWithIndex);
        const newCorrectIndex = shuffledOptions.findIndex(opt => opt.originalIndex === q.correct);
        return { ...q, options: shuffledOptions.map(opt => opt.text), correct: newCorrectIndex };
    });
}

// DOM Elements
const questionCounter = document.getElementById('questionCounter');
const categoryBadge = document.getElementById('categoryBadge');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const showAnswerBtn = document.getElementById('showAnswerBtn');
const quizComplete = document.getElementById('quizComplete');
const quizCard = document.querySelector('.quiz-card');
const body = document.body;
const answerModal = document.getElementById('answerModal');
const correctAnswer = document.getElementById('correctAnswer');
const explanation = document.getElementById('explanation');

// Initialize
function init() {
    shuffleQuiz();
    userAnswers = new Array(shuffledQuizData.length).fill(null);
    renderQuestion();
    updateNavigation();
}

// Render current question
function renderQuestion() {
    const q = shuffledQuizData[currentQuestion];
    questionCounter.textContent = `Question ${currentQuestion + 1}/${shuffledQuizData.length}`;
    const emoji = categoryEmojis[q.category] || '💡';
    categoryBadge.textContent = `${emoji} ${q.category}`;
    categoryBadge.setAttribute('data-category', q.category);
    questionText.textContent = q.question;
    optionsContainer.innerHTML = '';
    
    if (q.type === 'open') {
        const hintEl = document.createElement('div');
        hintEl.className = 'open-question-hint';
        hintEl.innerHTML = `<div style="padding: 16px; background: rgba(255,255,255,0.1); border-radius: 12px; border: 1px dashed rgba(255,255,255,0.3);"><p style="color: rgba(255,255,255,0.7); font-style: italic; margin: 0;">💡 Scenario-based question. Think about your approach, then click Show Answer.</p></div>`;
        optionsContainer.appendChild(hintEl);
    } else {
        const labels = ['A', 'B', 'C', 'D'];
        q.options.forEach((option, index) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'option';
            optionEl.innerHTML = `<span class="option-letter">${labels[index]}</span><span class="option-text">${option}</span>`;
            optionEl.onclick = () => selectOption(index);
            optionsContainer.appendChild(optionEl);
        });
    }
}

// Select option
function selectOption(index) {
    const q = shuffledQuizData[currentQuestion];
    if (q.type === 'open') return;
    userAnswers[currentQuestion] = index;
    const optionEls = optionsContainer.querySelectorAll('.option');
    optionEls.forEach((el, i) => {
        el.classList.remove('selected');
        if (i === q.correct) el.classList.add('correct');
        else if (i === index && i !== q.correct) el.classList.add('wrong');
        el.onclick = null;
        el.style.cursor = 'default';
    });
}

// Show answer
function showAnswer() {
    const q = shuffledQuizData[currentQuestion];
    const labels = ['A', 'B', 'C', 'D'];
    if (q.type === 'open' && userAnswers[currentQuestion] === null) {
        userAnswers[currentQuestion] = -1;
    }
    if (q.type === 'open') {
        correctAnswer.innerHTML = `<div style="background: linear-gradient(135deg, rgba(102,126,234,0.2) 0%, rgba(118,75,162,0.2) 100%); padding: 16px; border-radius: 12px; border-left: 4px solid #667eea; margin-bottom: 16px;"><strong style="color: #1e40af; display: block; margin-bottom: 8px;">📝 Answer:</strong><div style="color: #1e293b; line-height: 1.6;">${q.explanation}</div></div>`;
        explanation.innerHTML = '';
    } else {
        correctAnswer.textContent = `Correct answer: ${labels[q.correct]}`;
        explanation.innerHTML = q.explanation;
    }
    answerModal.classList.add('active');
}

// Close modal
function closeModal(event) {
    if (!event || event.target === answerModal) {
        answerModal.classList.remove('active');
    }
}

// Navigation
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
        updateNavigation();
    }
}

function nextQuestion() {
    if (currentQuestion < shuffledQuizData.length - 1) {
        currentQuestion++;
        renderQuestion();
        updateNavigation();
    } else {
        showCompletion();
    }
}

function updateNavigation() {
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = currentQuestion === shuffledQuizData.length - 1 ? 'Finish →' : 'Next →';
}

function showCompletion() {
    let correctCount = 0;
    for (let i = 0; i < shuffledQuizData.length; i++) {
        const q = shuffledQuizData[i];
        if (q.type === 'open') {
            if (userAnswers[i] !== null) correctCount++;
        } else {
            if (userAnswers[i] === q.correct) correctCount++;
        }
    }
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('totalCount').textContent = shuffledQuizData.length;
    const percentage = (correctCount / shuffledQuizData.length) * 100;
    const messageEl = document.getElementById('resultMessage');
    if (percentage === 100) messageEl.textContent = '🌟 Perfect! Performance master!';
    else if (percentage >= 80) messageEl.textContent = '🎉 Excellent! You know your performance!';
    else if (percentage >= 60) messageEl.textContent = '👍 Good job! Keep practicing!';
    else messageEl.textContent = '💪 Keep learning! You will improve!';
    quizCard.style.display = 'none';
    quizComplete.style.display = 'block';
}

function restartQuiz() {
    shuffleQuiz();
    currentQuestion = 0;
    userAnswers = new Array(shuffledQuizData.length).fill(null);
    quizCard.style.display = 'flex';
    quizCard.style.flexDirection = 'column';
    quizComplete.style.display = 'none';
    renderQuestion();
    updateNavigation();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (quizComplete.style.display === 'block') return;
    if (e.key === 'Escape' && answerModal.classList.contains('active')) {
        closeModal();
        return;
    }
    if (e.key === 'ArrowLeft' && !prevBtn.disabled) prevQuestion();
    else if (e.key === 'ArrowRight') nextQuestion();
    else if (e.key >= '1' && e.key <= '4') selectOption(parseInt(e.key) - 1);
    else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        showAnswer();
    }
});

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', init);
