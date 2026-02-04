const quizData = [
    // ========== FRONTEND OPTIMIZATION (25 questions) ==========
    {
        id: 1,
        category: "Core Web Vitals",
        question: "What is the recommended threshold for Largest Contentful Paint (LCP) to achieve a 'good' user experience?",
        options: [
            "Under 1.0 seconds",
            "Under 2.5 seconds",
            "Under 4.0 seconds",
            "Under 5.0 seconds"
        ],
        correct: 1,
        explanation: "<strong>LCP</strong> measures loading performance. To provide a good user experience, LCP should occur <strong>within 2.5 seconds</strong> of when the page first starts loading. 2.5-4.0s needs improvement, over 4.0s is poor."
    },
    {
        id: 2,
        category: "Core Web Vitals",
        question: "What does First Input Delay (FID) measure and what is the 'good' threshold?",
        options: [
            "Time to first byte, under 600ms",
            "Time until page is interactive, under 3.8s",
            "Time from user's first interaction to browser response, under 100ms",
            "Time until DOM is fully loaded, under 1.5s"
        ],
        correct: 2,
        explanation: "<strong>FID</strong> measures <strong>interactivity</strong> - the time from when a user first interacts with a page to the time when the browser can respond. Good: &lt;100ms, Needs improvement: 100-300ms, Poor: &gt;300ms."
    },
    {
        id: 3,
        category: "Core Web Vitals",
        question: "What is Cumulative Layout Shift (CLS) and what is the recommended 'good' score?",
        options: [
            "Page loading speed metric, under 2.0s",
            "Visual stability metric measuring unexpected layout shifts, under 0.1",
            "JavaScript execution time, under 50ms",
            "Image optimization score, under 0.5"
        ],
        correct: 1,
        explanation: "<strong>CLS</strong> measures <strong>visual stability</strong> - how much page content unexpectedly shifts during loading. Good: &lt;0.1, Needs improvement: 0.1-0.25, Poor: &gt;0.25. Caused by images without dimensions, web fonts, injected content."
    },
    {
        id: 4,
        category: "Frontend Optimization",
        question: "What is the critical rendering path and why does it matter for performance?",
        options: [
            "The sequence of CSS files loaded, matters for caching",
            "The sequence of steps browser takes to convert HTML/CSS/JS to pixels on screen, optimizing it reduces Time to First Paint",
            "The order of API calls made by the application",
            "The build process for JavaScript bundles"
        ],
        correct: 1,
        explanation: "The <strong>critical rendering path</strong> is the sequence of steps browsers take: HTML → DOM, CSS → CSSOM, JavaScript execution, Render Tree → Layout → Paint → Composite. Optimizing it (inline critical CSS, defer non-critical JS, preload key resources) reduces <strong>Time to First Paint</strong>."
    },
    {
        id: 5,
        category: "Frontend Optimization",
        question: "What is the difference between 'preload', 'prefetch', and 'preconnect' resource hints?",
        options: [
            "They are synonyms for the same functionality",
            "Preload=fetches current page resources with high priority; Prefetch=fetches future page resources with low priority; Preconnect=establishes early connections to origins",
            "Preload is for CSS, prefetch for JS, preconnect for images",
            "They only work with HTTP/2 servers"
        ],
        correct: 1,
        explanation: "<strong>Preload</strong>: Fetch critical resources needed for current page (high priority).<br><strong>Prefetch</strong>: Fetch resources for next navigation (low priority, during idle time).<br><strong>Preconnect</strong>: Establish early connection (DNS + TCP + TLS) to third-party origins before requests are made."
    },
    {
        id: 6,
        category: "Lazy Loading",
        question: "What is the native lazy loading mechanism in modern browsers for images and iframes?",
        options: [
            "Using JavaScript Intersection Observer API only",
            "Using the 'loading=lazy' HTML attribute",
            "Using CSS 'content-visibility: auto'",
            "Using the 'defer' attribute on img tags"
        ],
        correct: 1,
        explanation: "<strong>loading='lazy'</strong> is the native browser lazy loading attribute. It defers loading of images/iframes until they approach the viewport. Browsers automatically calculate distance threshold (varies by network: 4G≈3000px, 3G≈4000px)."
    },
    {
        id: 7,
        category: "Lazy Loading",
        question: "What is the Intersection Observer API used for in lazy loading?",
        options: [
            "To detect when elements enter/exit the viewport efficiently without scroll event listeners",
            "To observe CSS intersection properties",
            "To monitor network intersection between client and server",
            "To detect when two DOM elements overlap"
        ],
        correct: 0,
        explanation: "<strong>Intersection Observer API</strong> asynchronously observes changes in intersection between target elements and viewport (or ancestor). It's more performant than scroll event listeners because it runs off the main thread and only fires callbacks when thresholds are crossed."
    },
    {
        id: 8,
        category: "Bundle Optimization",
        question: "What is tree shaking in JavaScript bundlers and how does it improve performance?",
        options: [
            "Removing console.log statements from production code",
            "Dead code elimination - removing unused exports from ES modules during build",
            "Compressing images by removing metadata",
            "Minifying CSS by removing whitespace"
        ],
        correct: 1,
        explanation: "<strong>Tree shaking</strong> is a <strong>dead code elimination</strong> technique that removes unused exports from ES modules during the build process. It relies on ES6 module syntax (import/export) static structure to determine what code is actually used, reducing bundle size."
    },
    {
        id: 9,
        category: "Bundle Optimization",
        question: "What is code splitting and what are its main benefits?",
        options: [
            "Splitting code into multiple files for easier reading",
            "Breaking bundles into smaller chunks loaded on demand, reducing initial load time",
            "Separating HTML, CSS, and JS into different folders",
            "Converting JavaScript to TypeScript"
        ],
        correct: 1,
        explanation: "<strong>Code splitting</strong> breaks large bundles into smaller chunks that can be loaded on demand (route-based, component-based, or dynamic imports). Benefits: <strong>reduced initial bundle size</strong>, faster Time to Interactive, better caching (changes to one chunk don't invalidate others)."
    },
    {
        id: 10,
        category: "Bundle Optimization",
        question: "What is the difference between gzip and Brotli compression for web assets?",
        options: [
            "They are identical compression algorithms",
            "Brotli typically achieves 20-26% better compression than gzip, especially for text assets",
            "Gzip is newer and more efficient than Brotli",
            "Brotli only works with WebP images"
        ],
        correct: 1,
        explanation: "<strong>Brotli</strong> (developed by Google) typically achieves <strong>20-26% better compression</strong> than gzip, especially for text assets (CSS, JS, HTML). Brotli has slower compression speed (acceptable for static assets) but similar decompression speed. Most modern browsers support both."
    },
    {
        id: 11,
        category: "Rendering",
        question: "What causes 'layout thrashing' and how can it be avoided?",
        options: [
            "Too many CSS animations, fixed by using will-change property",
            "Alternating reads and writes to DOM that force synchronous reflows, fixed by batching DOM operations",
            "Memory leaks in JavaScript, fixed by garbage collection",
            "Large images loading slowly, fixed by lazy loading"
        ],
        correct: 1,
        explanation: "<strong>Layout thrashing</strong> occurs when JavaScript alternates between reading DOM properties (offsetHeight, clientWidth) and writing DOM properties, forcing <strong>synchronous reflows</strong>. Solution: <strong>Batch reads</strong> together, then <strong>batch writes</strong> together, or use requestAnimationFrame."
    },
    {
        id: 12,
        category: "Rendering",
        question: "What is the purpose of the CSS 'will-change' property and when should it be used?",
        options: [
            "To enable hardware acceleration for elements that will animate, but should be used sparingly",
            "To change CSS variables dynamically",
            "To force browser to cache the element",
            "To prevent memory leaks"
        ],
        correct: 0,
        explanation: "<strong>will-change</strong> hints to the browser that an element will change (transform, opacity), allowing it to set up optimizations (like layer promotion) beforehand. Should be used <strong>sparingly</strong> as each layer consumes memory; add before animation, remove after."
    },
    {
        id: 13,
        category: "Rendering",
        question: "What is the difference between GPU-accelerated properties (transform, opacity) and layout-triggering properties (width, height, top, left)?",
        options: [
            "No difference, they perform the same",
            "GPU properties don't trigger layout/reflow, only compositing; layout properties trigger expensive reflows",
            "GPU properties only work on mobile devices",
            "Layout properties are always hardware accelerated"
        ],
        correct: 1,
        explanation: "<strong>GPU-accelerated properties</strong> (transform, opacity) only trigger <strong>compositing</strong> (cheap, on GPU). <strong>Layout properties</strong> (width, height, top, left, margin) trigger <strong>layout → paint → composite</strong> (expensive, on CPU). For smooth 60fps animations, prefer transform/opacity."
    },
    {
        id: 14,
        category: "Images",
        question: "What are the benefits of using WebP format over JPEG/PNG and what are the considerations?",
        options: [
            "WebP is always larger file size",
            "WebP typically offers 25-35% smaller file sizes than JPEG/PNG with similar quality; consideration: Safari added support in v14",
            "WebP only works for transparent images",
            "WebP is not supported by any browser"
        ],
        correct: 1,
        explanation: "<strong>WebP</strong> offers <strong>25-35% smaller</strong> files than JPEG/PNG with similar visual quality, supporting both lossy and lossless compression + transparency. <strong>Consideration</strong>: Safari added full support in iOS 14/macOS 11 Big Sur (late 2020); use picture element with fallback."
    },
    {
        id: 15,
        category: "Images",
        question: "What is responsive image optimization using srcset and sizes attributes?",
        options: [
            "Loading different images based on user's network speed",
            "Serving appropriately sized images based on device pixel density and viewport width",
            "Changing image format based on browser support",
            "Compressing images on the fly"
        ],
        correct: 1,
        explanation: "<strong>srcset</strong> defines available image sources with width descriptors (w) or pixel density (x). <strong>sizes</strong> tells browser which source to pick based on viewport conditions. This ensures devices download only the appropriately sized image, saving bandwidth and improving LCP."
    },
    {
        id: 16,
        category: "Images",
        question: "What is the AVIF image format and how does it compare to WebP?",
        options: [
            "AVIF is an older format with worse compression",
            "AVIF (based on AV1 video codec) typically offers 50% smaller files than JPEG and better than WebP, but encoding is slower",
            "AVIF is only for video files",
            "AVIF is not supported by any browser"
        ],
        correct: 1,
        explanation: "<strong>AVIF</strong> (AV1 Image File Format) offers <strong>~50% smaller files</strong> than JPEG and better compression than WebP. Based on AV1 video codec. Tradeoffs: slower encoding (acceptable for static generation), limited browser support (Chrome 85+, Firefox 93+, Safari 16+)."
    },
    {
        id: 17,
        category: "JavaScript",
        question: "What is the main thread and why should long-running JavaScript tasks be avoided on it?",
        options: [
            "Main thread handles network requests; long tasks block API calls",
            "Main thread handles UI rendering and user input; long tasks (>50ms) block interactivity causing jank",
            "Main thread is only for CSS processing",
            "Long tasks on main thread improve performance"
        ],
        correct: 1,
        explanation: "The <strong>main thread</strong> handles <strong>JavaScript execution, layout, painting, and user input</strong>. Long tasks (&gt;50ms) block the main thread, causing:<br>• Delayed user input response<br>• Dropped frames (jank)<br>• Poor INP (Interaction to Next Paint) scores.<br>Use Web Workers or yield control with setTimeout/scheduler.yield()."
    },
    {
        id: 18,
        category: "JavaScript",
        question: "What is the purpose of requestIdleCallback and when should it be used?",
        options: [
            "To schedule non-critical work during browser idle periods",
            "To pause JavaScript execution",
            "To force garbage collection",
            "To preload resources"
        ],
        correct: 0,
        explanation: "<strong>requestIdleCallback</strong> schedules non-critical/background work to run during browser <strong>idle periods</strong> (when main thread is free). Ideal for: analytics sending, non-essential data prefetching, low-priority DOM updates. Provides a deadline object to check remaining time."
    },
    {
        id: 19,
        category: "CSS",
        question: "What is CSS containment and how does it improve performance?",
        options: [
            "Limiting CSS file size, improves download speed",
            "Using 'contain' property to limit scope of layout/style/paint changes to a subtree, preventing global recalculations",
            "Compressing CSS with gzip only",
            "Restricting CSS to specific browsers"
        ],
        correct: 1,
        explanation: "<strong>CSS containment</strong> (contain property with values: layout, paint, content, strict, size) creates a boundary that prevents changes inside an element from triggering layout/style/paint recalculations outside that boundary. Significantly improves performance in complex apps."
    },
    {
        id: 20,
        category: "CSS",
        question: "What is the CSS 'content-visibility' property and its performance benefit?",
        options: [
            "Controls visibility of content like display:none",
            "Allows browser to skip rendering work for off-screen content until needed, significantly improving initial load",
            "Only works with hidden attributes",
            "Affects only text content"
        ],
        correct: 1,
        explanation: "<strong>content-visibility: auto</strong> tells browser it can <strong>skip rendering work</strong> (layout, paint) for off-screen content until it approaches viewport. Combined with contain-intrinsic-size, it preserves scroll position. Can reduce initial render time by 5-10x on content-heavy pages."
    },
    {
        id: 21,
        category: "Fonts",
        question: "What is FOIT, FOUT, and FOIT with font-display strategies?",
        options: [
            "Different font file formats",
            "Flash Of Invisible Text, Flash Of Unstyled Text - controlled by font-display CSS property",
            "Font loading APIs",
            "Typography design principles"
        ],
        correct: 1,
        explanation: "<strong>FOIT</strong> (Flash Of Invisible Text): Text invisible while font loads.<br><strong>FOUT</strong> (Flash Of Unstyled Text): Fallback font shown first, then swaps.<br>Controlled by <strong>font-display</strong>:<br>• auto - browser default<br>• swap - always show fallback first (FOUT)<br>• block - short invisible period (FOIT)<br>• fallback - brief block, then swap<br>• optional - only use if cached"
    },
    {
        id: 22,
        category: "Fonts",
        question: "What is subsetting fonts and how does it improve performance?",
        options: [
            "Loading multiple font files in parallel",
            "Creating a font file with only the characters needed, drastically reducing file size",
            "Using smaller font sizes in CSS",
            "Compressing fonts with gzip"
        ],
        correct: 1,
        explanation: "<strong>Font subsetting</strong> creates a font file containing only the specific characters/glyphs needed (e.g., only Latin characters, or only characters used on a page). Can reduce font files from 200KB+ to 10-30KB. Tools: glyphhanger, subfont, Google Fonts text= parameter."
    },
    {
        id: 23,
        category: "Service Workers",
        question: "What are Service Workers and how can they improve performance?",
        options: [
            "JavaScript workers for heavy computations",
            "Proxy scripts that intercept network requests, enable caching strategies, offline support, and background sync",
            "CSS preprocessors",
            "Server-side rendering engines"
        ],
        correct: 1,
        explanation: "<strong>Service Workers</strong> are JavaScript files that act as <strong>proxies between web app and network</strong>. They enable:<br>• Cache strategies (Cache First, Network First, Stale While Revalidate)<br>• Offline functionality<br>• Background sync<br>• Push notifications<br>Run in separate thread, don't block main thread."
    },
    {
        id: 24,
        category: "HTTP",
        question: "What is HTTP/2 Server Push and why is it being deprecated?",
        options: [
            "Pushing data from client to server; deprecated due to security issues",
            "Server proactively sending resources before client requests; deprecated because often caused cache inefficiencies and is being replaced by 103 Early Hints + preload",
            "A type of WebSocket connection",
            "Server sending multiple responses for single request"
        ],
        correct: 1,
        explanation: "<strong>HTTP/2 Server Push</strong> allowed servers to proactively send resources (CSS, JS) before browser requested them. Being <strong>deprecated</strong> because:<br>• Often pushed resources were already cached<br>• No way for server to know what's in browser cache<br>Being replaced by <strong>103 Early Hints</strong> + resource hints."
    },
    {
        id: 25,
        category: "HTTP",
        question: "What is the 103 Early Hints HTTP status code and how does it improve performance?",
        options: [
            "An error code for slow servers",
            "Informational response sent before main response, allowing browser to preload critical resources while server processes",
            "A redirect status code",
            "A caching directive"
        ],
        correct: 1,
        explanation: "<strong>103 Early Hints</strong> is an <strong>informational response</strong> sent before the final response (e.g., 200 OK). It allows servers to send Link headers with preload/prefetch hints while still processing the main request. Browsers can start loading critical resources earlier, improving LCP."
    },
    // ========== BACKEND PERFORMANCE (25 questions) ==========
    {
        id: 26,
        category: "Caching",
        question: "What are the differences between browser caching (Cache-Control), CDN caching, and application caching?",
        options: [
            "They are the same type of caching",
            "Browser caches in user agent; CDN caches at edge locations; Application cache (Redis/Memcached) caches computed data/db queries at server",
            "Browser cache is only for images; CDN for HTML; Application for CSS",
            "Only browser caching exists"
        ],
        correct: 1,
        explanation: "<strong>3 layers of caching:</strong><br>• <strong>Browser</strong>: Controlled by Cache-Control headers, stores in user's browser<br>• <strong>CDN</strong>: Distributed edge servers cache content close to users<br>• <strong>Application</strong>: In-memory stores (Redis, Memcached) cache expensive computations, DB query results, sessions at application server level"
    },
    {
        id: 27,
        category: "Caching",
        question: "What is cache invalidation and what are common strategies (TTL, explicit, event-based)?",
        options: [
            "Clearing browser history",
            "Removing stale data from cache; strategies: TTL (time-based), explicit (manual deletion), event-based (triggered by data changes)",
            "Validating cache files exist",
            "Checking cache size limits"
        ],
        correct: 1,
        explanation: "<strong>Cache invalidation</strong> removes stale data. Strategies:<br>• <strong>TTL</strong> (Time To Live): Auto-expire after set time<br>• <strong>Explicit</strong>: Manual deletion when known stale<br>• <strong>Event-based</strong>: Cache cleared when underlying data changes (via message queues, webhooks)<br>• <strong>Write-through</strong>: Update cache when DB updates"
    },
    {
        id: 28,
        category: "Caching",
        question: "What is the thundering herd problem in caching and how is it mitigated?",
        options: [
            "Too many users accessing a website at once",
            "When cache expires and multiple requests simultaneously hit the database; mitigated by cache warming, staggered TTL, or single-flight pattern",
            "Server overload from DDoS attacks",
            "Database connection pool exhaustion"
        ],
        correct: 1,
        explanation: "<strong>Thundering herd</strong> occurs when cached item expires and <strong>multiple concurrent requests</strong> simultaneously hit the database to repopulate the cache. Mitigation:<br>• <strong>Staggered TTL</strong>: Add randomness to expiration times<br>• <strong>Cache warming</strong>: Proactive refresh<br>• <strong>Single-flight</strong>: Only one request processes, others wait"
    },
    {
        id: 29,
        category: "Caching",
        question: "What is the difference between LRU, LFU, and FIFO cache eviction policies?",
        options: [
            "They are all the same policy",
            "LRU (Least Recently Used), LFU (Least Frequently Used), FIFO (First In First Out) - different strategies for removing items when cache is full",
            "Different compression algorithms",
            "Different cache sizes"
        ],
        correct: 1,
        explanation: "<strong>Cache eviction policies</strong> determine what to remove when cache is full:<br>• <strong>LRU</strong>: Removes least recently accessed items (good for temporal locality)<br>• <strong>LFU</strong>: Removes least frequently accessed items (good for popularity)<br>• <strong>FIFO</strong>: Removes oldest items regardless of access pattern"
    },
    {
        id: 30,
        category: "Database Optimization",
        question: "What is database connection pooling and why is it important for performance?",
        options: [
            "Connecting multiple databases together",
            "Maintaining a pool of reusable connections to avoid the overhead of creating new connections per request",
            "Pooling query results in memory",
            "Sharing one connection across all users"
        ],
        correct: 1,
        explanation: "<strong>Connection pooling</strong> maintains a pool of <strong>reusable database connections</strong>. Benefits:<br>• Avoids expensive TCP handshake + authentication per request<br>• Limits concurrent connections to database capacity<br>• Reduces memory usage (connections are reused)<br>Common pools: HikariCP (Java), PgBouncer (PostgreSQL), connection pool middleware."
    },
    {
        id: 31,
        category: "Database Optimization",
        question: "What are covering indexes and how do they improve query performance?",
        options: [
            "Indexes that cover all tables in the database",
            "Indexes that contain all columns needed for a query, avoiding table lookups entirely",
            "Indexes that protect data with encryption",
            "Indexes that automatically cover expired data"
        ],
        correct: 1,
        explanation: "<strong>Covering index</strong> contains <strong>all columns</strong> needed to satisfy a query (both WHERE conditions and SELECT columns). The database can answer the query entirely from the index without accessing the main table (Index Only Scan), significantly reducing I/O."
    },
    {
        id: 32,
        category: "Database Optimization",
        question: "What is the N+1 query problem and how can it be solved?",
        options: [
            "Having N+1 database tables; solved by reducing tables",
            "Executing N+1 queries when 1 or 2 would suffice (1 for list, N for related data); solved by JOINs, eager loading, or data loader batching",
            "Running too many queries in parallel",
            "A query that takes N+1 seconds"
        ],
        correct: 1,
        explanation: "<strong>N+1 query problem</strong>: 1 query fetches main records, then N additional queries fetch related data for each record. Solutions:<br>• <strong>JOINs</strong>: Single query with JOIN<br>• <strong>Eager loading</strong>: ORM loads relationships in 2 queries<br>• <strong>DataLoader</strong>: Batches and deduplicates requests<br>• <strong>SELECT IN</strong>: Fetch related data in one query"
    },
    {
        id: 33,
        category: "Database Optimization",
        question: "What is query plan analysis (EXPLAIN) and what key metrics should be examined?",
        options: [
            "Explaining queries to users; no metrics needed",
            "Analyzing how database executes queries; examine: scan type (index vs sequential), rows examined, cost estimates, join methods",
            "Documenting SQL syntax only",
            "Checking query length"
        ],
        correct: 1,
        explanation: "<strong>EXPLAIN</strong> shows query execution plan. Key metrics:<br>• <strong>Scan type</strong>: Index scan (good) vs Sequential scan (bad for large tables)<br>• <strong>Rows examined</strong>: How many rows processed<br>• <strong>Cost</strong>: Database's estimated cost<br>• <strong>Join method</strong>: Nested loop, hash join, merge join<br>• <strong>Buffer usage</strong>: Shared hits vs disk reads"
    },
    {
        id: 34,
        category: "Database Optimization",
        question: "What is database denormalization and when should it be considered?",
        options: [
            "Removing all indexes from database",
            "Intentionally adding redundancy to improve read performance at cost of write complexity and storage",
            "Normalizing data to 1NF only",
            "Deleting old records"
        ],
        correct: 1,
        explanation: "<strong>Denormalization</strong> intentionally adds <strong>data redundancy</strong> to reduce JOINs and improve read performance. Consider when:<br>• Read-heavy workloads with expensive JOINs<br>• Real-time analytics needed<br>• Cache invalidation is manageable<br>Tradeoffs: Increased storage, complex writes, data consistency challenges"
    },
    {
        id: 35,
        category: "Database Optimization",
        question: "What is read/write splitting in database architecture?",
        options: [
            "Splitting large tables into smaller ones",
            "Routing read queries to read replicas and write queries to primary database",
            "Separating SQL and NoSQL databases",
            "Dividing database by geographic regions"
        ],
        correct: 1,
        explanation: "<strong>Read/write splitting</strong> routes <strong>read queries</strong> to <strong>read replicas</strong> (multiple, scalable) and <strong>write queries</strong> to the <strong>primary database</strong> (single source of truth). Benefits: Horizontal scaling of reads, reduced primary load. Consideration: Replication lag for read-after-write consistency."
    },
    {
        id: 36,
        category: "Async Processing",
        question: "What is the difference between synchronous and asynchronous processing in backend systems?",
        options: [
            "No difference, they are the same",
            "Synchronous blocks until completion; asynchronous allows other work during waiting, improving throughput",
            "Synchronous is faster",
            "Asynchronous doesn't work with databases"
        ],
        correct: 1,
        explanation: "<strong>Synchronous</strong>: Request blocks, waits for complete response, ties up resources.<br><strong>Asynchronous</strong>: Request initiates operation, continues processing other work, receives callback/notification when complete.<br>Async improves <strong>throughput</strong> and resource utilization for I/O-bound operations (API calls, DB queries, file I/O)."
    },
    {
        id: 37,
        category: "Async Processing",
        question: "What are message queues (RabbitMQ, Kafka, SQS) used for in scalable systems?",
        options: [
            "Only for logging purposes",
            "Decoupling services, handling async tasks, load leveling, and ensuring reliable message delivery",
            "Replacing databases entirely",
            "Storing user session data"
        ],
        correct: 1,
        explanation: "<strong>Message queues</strong> enable:<br>• <strong>Decoupling</strong>: Services communicate asynchronously<br>• <strong>Load leveling</strong>: Absorb traffic spikes<br>• <strong>Reliability</strong>: Guaranteed delivery, retry logic<br>• <strong>Scalability</strong>: Multiple consumers process in parallel<br>• <strong>Background processing</strong>: Move heavy work off request path"
    },
    {
        id: 38,
        category: "Async Processing",
        question: "What is the difference between at-most-once, at-least-once, and exactly-once message delivery semantics?",
        options: [
            "They are all the same",
            "Different guarantees: at-most-once (may lose messages), at-least-once (may duplicate), exactly-once (hardest to achieve, requires idempotency)",
            "Different message sizes",
            "Different queue sizes"
        ],
        correct: 1,
        explanation: "<strong>Delivery semantics:</strong><br>• <strong>At-most-once</strong>: Messages may be lost but never duplicated (fire-and-forget)<br>• <strong>At-least-once</strong>: Messages are delivered, may be duplicated (acknowledgment-based)<br>• <strong>Exactly-once</strong>: Hardest - requires idempotent consumers + deduplication (e.g., Kafka transactions)"
    },
    {
        id: 39,
        category: "Load Balancing",
        question: "What are common load balancing algorithms and when to use each?",
        options: [
            "Only round-robin exists",
            "Round-robin (equal distribution), Least connections (long connections), IP hash (session stickiness), Weighted (unequal capacity)",
            "Random only",
            "First-come-first-serve only"
        ],
        correct: 1,
        explanation: "<strong>Load balancing algorithms:</strong><br>• <strong>Round-robin</strong>: Even distribution, good for equal-capacity servers<br>• <strong>Least connections</strong>: Best for long-lived connections (WebSocket)<br>• <strong>IP hash</strong>: Same client → same server (session persistence)<br>• <strong>Weighted</strong>: Account for different server capacities<br>• <strong>Least response time</strong>: Route to fastest server"
    },
    {
        id: 40,
        category: "Load Balancing",
        question: "What is the difference between Layer 4 (Transport) and Layer 7 (Application) load balancing?",
        options: [
            "No difference",
            "Layer 4 uses TCP/UDP info (faster); Layer 7 inspects HTTP content (can route by URL, headers, cookies)",
            "Layer 4 is only for UDP, Layer 7 for TCP",
            "Layer 7 is faster than Layer 4"
        ],
        correct: 1,
        explanation: "<strong>Layer 4</strong> (Transport): Uses IP + port, faster, less resource intensive, can handle any TCP/UDP traffic.<br><strong>Layer 7</strong> (Application): Inspects HTTP content, can route by URL path, headers, cookies, enable SSL termination, apply WAF rules. More flexible but higher overhead."
    },
    {
        id: 41,
        category: "API Design",
        question: "What is API rate limiting and what are common strategies (token bucket, leaky bucket, sliding window)?",
        options: [
            "Limiting API response size",
            "Controlling request rate to prevent abuse/overload; strategies: token bucket (burst allowed), leaky bucket (smooth rate), sliding window (precise time windows)",
            "Limiting number of API endpoints",
            "Restricting API to certain users only"
        ],
        correct: 1,
        explanation: "<strong>Rate limiting</strong> controls request rate. Algorithms:<br>• <strong>Token bucket</strong>: Tokens added at fixed rate, allows bursts<br>• <strong>Leaky bucket</strong>: Fixed output rate, smooths bursts<br>• <strong>Sliding window</strong>: Precise time window tracking, most accurate<br>• <strong>Fixed window</strong>: Simple but allows burst at window boundaries"
    },
    {
        id: 42,
        category: "API Design",
        question: "What is GraphQL's N+1 problem and how does DataLoader solve it?",
        options: [
            "GraphQL doesn't have an N+1 problem",
            "Resolvers fetch related data causing multiple queries; DataLoader batches requests within single tick and caches results",
            "Too many GraphQL types defined",
            "N+1 API endpoints created"
        ],
        correct: 1,
        explanation: "<strong>GraphQL N+1</strong>: Each resolver for related data may trigger a separate database query. <strong>DataLoader</strong> solves this by:<br>• <strong>Batching</strong>: Collecting IDs during event loop tick, issuing single query<br>• <strong>Caching</strong>: Deduplicating repeated loads within request<br>• <strong>Coalescing</strong>: Multiple requests for same ID → single query"
    },
    {
        id: 43,
        category: "API Design",
        question: "What is the difference between REST pagination strategies: offset/limit vs cursor-based?",
        options: [
            "They are identical",
            "Offset/limit: simple but slow with large offsets, misses inserts; Cursor-based: consistent performance, handles real-time changes but complex",
            "Offset is always better",
            "Cursor only works with GraphQL"
        ],
        correct: 1,
        explanation: "<strong>Offset/limit</strong>: Easy to implement, but O(n) cost grows with offset, susceptible to <strong>skipped/duplicated items</strong> if data changes during pagination.<br><strong>Cursor-based</strong> (keyset): Uses indexed column value as pointer, consistent O(log n) performance, handles real-time data changes, but complex and can't jump to arbitrary page."
    },
    {
        id: 44,
        category: "Microservices",
        question: "What is the circuit breaker pattern and when should it be used?",
        options: [
            "Breaking electrical circuits in data centers",
            "Failing fast when downstream service is unhealthy, preventing cascade failures and allowing recovery",
            "Breaking monolith into microservices",
            "Disabling API endpoints temporarily"
        ],
        correct: 1,
        explanation: "<strong>Circuit breaker</strong> pattern:<br>• <strong>Closed</strong>: Normal operation, requests pass through<br>• <strong>Open</strong>: After threshold failures, requests fail fast (no waiting)<br>• <strong>Half-open</strong>: Test if service recovered<br>Prevents cascade failures, gives failing services time to recover, provides graceful degradation. Used for inter-service calls."
    },
    {
        id: 45,
        category: "Microservices",
        question: "What is the saga pattern for distributed transactions?",
        options: [
            "A storytelling technique for documentation",
            "Managing distributed transactions through sequence of local transactions with compensating transactions for rollback",
            "A caching strategy",
            "A load balancing algorithm"
        ],
        correct: 1,
        explanation: "<strong>Saga pattern</strong> manages transactions across multiple services:<br>• <strong>Choreography</strong>: Services emit events, others react<br>• <strong>Orchestration</strong>: Central coordinator manages flow<br>Each step has a <strong>compensating transaction</strong> for rollback if subsequent steps fail. Alternative to 2PC (two-phase commit) which doesn't scale well."
    },
    {
        id: 46,
        category: "Compression",
        question: "What is the difference between lossy and lossless compression?",
        options: [
            "No difference",
            "Lossy discards data for smaller files (images/audio); lossless preserves all data (text, code)",
            "Lossy is only for text",
            "Lossless is always smaller"
        ],
        correct: 1,
        explanation: "<strong>Lossy compression</strong>: Permanently removes data deemed less important. Smaller files, irreversible. Used for: JPEG images, MP3 audio, video codecs.<br><strong>Lossless compression</strong>: Preserves all data, reversible. Used for: Text, code, PNG images, ZIP files, Gzip/Brotli for web assets."
    },
    {
        id: 47,
        category: "Compression",
        question: "When should you use response compression (gzip/Brotli) and when should you avoid it?",
        options: [
            "Always use it for everything",
            "Use for text assets (HTML, CSS, JS, JSON); avoid for already-compressed formats (JPEG, PNG, WebP, video) and very small files",
            "Never use compression",
            "Only use for images"
        ],
        correct: 1,
        explanation: "<strong>Use compression for:</strong> Text-based assets (HTML, CSS, JS, JSON, SVG) - typically 60-80% reduction.<br><strong>Avoid for:</strong><br>• Already compressed formats (JPEG, PNG, WebP, GIF, video)<br>• Very small files (&lt;1KB) - overhead exceeds benefit<br>• Real-time streaming where latency matters"
    },
    {
        id: 48,
        category: "I/O Optimization",
        question: "What is zero-copy and how does it improve I/O performance?",
        options: [
            "Copying files with zero size",
            "Transferring data between kernel and application without copying through user space, reducing CPU and memory overhead",
            "A backup strategy",
            "Removing all file copies"
        ],
        correct: 1,
        explanation: "<strong>Zero-copy</strong> techniques (sendfile, splice, mmap) transfer data <strong>directly between kernel buffers</strong> without copying through user space. Used for:<br>• Serving static files from web servers<br>• Proxying data<br>• Streaming<br>Eliminates CPU cycles and memory bandwidth for copying."
    },
    {
        id: 49,
        category: "I/O Optimization",
        question: "What is the difference between blocking I/O, non-blocking I/O, and asynchronous I/O?",
        options: [
            "They are all the same",
            "Blocking: thread waits; Non-blocking: returns immediately with status; Async: operation completes independently, notifies when done",
            "Blocking is always faster",
            "Async I/O doesn't exist"
        ],
        correct: 1,
        explanation: "<strong>Blocking I/O</strong>: Thread waits until operation completes.<br><strong>Non-blocking I/O</strong>: Returns immediately (may return 'not ready'), thread must poll/check status.<br><strong>Asynchronous I/O</strong>: Initiates operation, continues execution, receives notification (callback/completion port) when done. Most scalable for high-concurrency."
    },
    {
        id: 50,
        category: "Backend",
        question: "What is database sharding and what are the tradeoffs?",
        options: [
            "Breaking database tables into smaller tables",
            "Distributing data across multiple database instances; tradeoffs: complex queries, rebalancing challenges, but enables horizontal scaling",
            "Encrypting database connections",
            "A backup strategy"
        ],
        correct: 1,
        explanation: "<strong>Sharding</strong> splits data across multiple database servers (horizontal partitioning).<br><strong>Benefits:</strong> Horizontal scaling, improved write throughput, reduced index size per shard.<br><strong>Tradeoffs:</strong><br>• Cross-shard queries are complex/slow<br>• Rebalancing data is difficult<br>• Increased operational complexity<br>Strategies: hash-based, range-based, directory-based"
    },
    // ========== MEMORY MANAGEMENT & PROFILING (25 questions) ==========
    {
        id: 51,
        category: "Memory Management",
        question: "What is a memory leak in JavaScript and what are common causes?",
        options: [
            "Running out of disk space",
            "Memory that is no longer needed but not released, caused by: undeclared variables, forgotten timers/callbacks, DOM references, closures",
            "Using too many variables",
            "Large array sizes"
        ],
        correct: 1,
        explanation: "<strong>Memory leak</strong> = memory allocated but no longer needed, not garbage collected. Common causes:<br>• <strong>Global variables</strong> (undeclared assignments)<br>• <strong>Forgotten timers/callbacks</strong> (setInterval, event listeners)<br>• <strong>DOM references</strong> (holding refs to removed DOM nodes)<br>• <strong>Closures</strong> (unexpected variable retention)<br>• <strong>Console logs</strong> (objects retained in console)"
    },
    {
        id: 52,
        category: "Memory Management",
        question: "How does JavaScript garbage collection work (mark-and-sweep algorithm)?",
        options: [
            "Manual memory deallocation by developers",
            "Marks reachable objects from roots, sweeps unmarked objects as garbage",
            "Deletes all objects every 5 seconds",
            "Only works with primitive types"
        ],
        correct: 1,
        explanation: "<strong>Mark-and-sweep</strong> garbage collection:<br>1. <strong>Mark</strong>: Starting from roots (global object, stack), traverse and mark all reachable objects<br>2. <strong>Sweep</strong>: Iterate heap, remove unmarked objects<br>3. <strong>Compact</strong> (optional): Defragment memory<br>Modern engines (V8) use generational GC: young generation (Scavenge - fast, frequent) + old generation (Mark-Sweep - slower, less frequent)"
    },
    {
        id: 53,
        category: "Memory Management",
        question: "What is the difference between stack memory and heap memory?",
        options: [
            "They are the same thing",
            "Stack: fast, fixed-size, stores primitives and function calls; Heap: larger, stores objects, managed by garbage collector",
            "Stack is for databases, heap is for caching",
            "Stack is slower than heap"
        ],
        correct: 1,
        explanation: "<strong>Stack</strong>:<br>• Fast allocation/deallocation (LIFO)<br>• Fixed size per thread<br>• Stores: primitives, function calls, local variables, execution context<br>• Automatically managed<br><br><strong>Heap</strong>:<br>• Larger, dynamic size<br>• Stores: objects, closures, complex data<br>• Slower access<br>• Managed by garbage collector"
    },
    {
        id: 54,
        category: "Memory Management",
        question: "What are memory snapshots in Chrome DevTools and how are they used?",
        options: [
            "Screenshots of web pages",
            "Heap dumps showing all objects in memory at a point in time; used to find leaks by comparing snapshots",
            "Browser cache contents",
            "JavaScript source code backups"
        ],
        correct: 1,
        explanation: "<strong>Heap snapshots</strong> in Chrome DevTools:<br>• Capture complete memory state at a moment<br>• Show object counts, sizes, retention paths<br>• <strong>Comparison view</strong>: Compare 2 snapshots to find growing objects (leaks)<br>• <strong>Containment view</strong>: See what's holding references<br>• <strong>Dominator tree</strong>: Find objects keeping others alive"
    },
    {
        id: 55,
        category: "Memory Management",
        question: "What is the Retained Size vs Shallow Size in memory profiling?",
        options: [
            "They are the same",
            "Shallow size = object itself; Retained size = object + all objects it keeps alive (dominated by this object)",
            "Shallow size is for arrays only",
            "Retained size is always smaller"
        ],
        correct: 1,
        explanation: "<strong>Shallow Size</strong>: Memory held by the object itself (its own properties).<br><strong>Retained Size</strong>: Memory that would be freed if this object is garbage collected = shallow size + all child objects only reachable through this object.<br>High retained size = object is important in memory graph, may be leak source."
    },
    {
        id: 56,
        category: "Memory Management",
        question: "What is a closure in JavaScript and how can it cause memory leaks?",
        options: [
            "A way to close browser windows",
            "Function retaining access to outer scope variables; can leak if closures unexpectedly hold large objects",
            "A database connection close method",
            "A way to end loops"
        ],
        correct: 1,
        explanation: "<strong>Closure</strong>: Function + its lexical environment (outer variables).<br><strong>Leak scenario</strong>:<br>• Inner function holds reference to outer scope<br>• If inner function is long-lived (event handler, callback), entire outer scope is retained<br>• Can accidentally retain large objects (arrays, DOM nodes) that weren't intended to persist<br>Solution: Nullify references when done, use weak references (WeakMap/WeakSet)"
    },
    {
        id: 57,
        category: "Memory Management",
        question: "What are WeakMap and WeakSet and how do they help with memory management?",
        options: [
            "They are weak data structures that break easily",
            "They hold weak references to objects, allowing garbage collection when no other references exist",
            "They are deprecated JavaScript features",
            "They only work with strings"
        ],
        correct: 1,
        explanation: "<strong>WeakMap/WeakSet</strong>:<br>• Hold <strong>weak references</strong> to objects (keys in WeakMap, values in WeakSet)<br>• Don't prevent garbage collection<br>• If object has no other references, GC can collect it even if in WeakMap<br>• <strong>Use cases</strong>: Private data associated with DOM nodes, caching without memory leaks, metadata storage<br>• Not enumerable (no iteration methods)"
    },
    {
        id: 58,
        category: "Memory Management",
        question: "What is the V8 engine's generational garbage collection?",
        options: [
            "GC that only works on old code",
            "Separates objects into young (short-lived) and old (long-lived) generations with different collection strategies",
            "GC that runs once per generation of hardware",
            "A deprecated GC algorithm"
        ],
        correct: 1,
        explanation: "<strong>V8 Generational GC</strong>:<br>• <strong>Young generation</strong>: New, short-lived objects. Uses <strong>Scavenge</strong> (fast, copy live objects to new space, discard dead). Split into Nursery and Intermediate.<br>• <strong>Old generation</strong>: Survived multiple young GC cycles. Uses <strong>Mark-Sweep-Compact</strong> (slower, less frequent).<br>Observation: Most objects die young."
    },
    {
        id: 59,
        category: "Memory Management",
        question: "What is memory fragmentation and how does it affect performance?",
        options: [
            "Breaking memory into smaller pieces intentionally",
            "Free memory scattered in small chunks; can prevent allocation of large contiguous blocks even when total free memory is sufficient",
            "Memory leaks only",
            "Using too much memory"
        ],
        correct: 1,
        explanation: "<strong>Memory fragmentation</strong>: Free memory is broken into small, non-contiguous chunks. Problem:<br>• Can't allocate large contiguous blocks even if total free memory > requested size<br>• Leads to premature out-of-memory errors<br>• Slows allocation (searching for suitable blocks)<br>Mitigation: Compaction (defragmentation), smart allocators, object pooling"
    },
    {
        id: 60,
        category: "Memory Management",
        question: "What is object pooling and when should it be used?",
        options: [
            "Storing objects in swimming pools",
            "Reusing objects instead of creating/destroying them, useful for frequently created/destroyed objects (particles, connections, buffers)",
            "A memory leak prevention technique only",
            "Storing all objects in a single array"
        ],
        correct: 1,
        explanation: "<strong>Object pooling</strong>: Pre-create and reuse objects instead of frequent alloc/dealloc.<br><strong>Use cases</strong>:<br>• Game development (bullets, particles)<br>• Database connections (connection pools)<br>• Buffer reuse in high-throughput systems<br>• DOM node recycling<br><strong>Benefits</strong>: Reduces GC pressure, predictable memory usage, eliminates alloc/dealloc overhead"
    },
    {
        id: 61,
        category: "Profiling",
        question: "What is the Chrome DevTools Performance tab used for?",
        options: [
            "Only for checking page load time",
            "Recording and analyzing runtime performance: CPU usage, rendering, JavaScript execution, layout shifts",
            "Only for debugging CSS",
            "Managing browser extensions"
        ],
        correct: 1,
        explanation: "<strong>Performance tab</strong>:<br>• Record runtime performance traces<br>• Analyze: CPU usage, JS execution time, rendering (paint/layout), network, main thread activity<br>• Identify: Long tasks, forced reflows, layout thrashing, expensive animations<br>• View: Flame charts, call trees, event logs, frame rates<br>• Find opportunities for optimization"
    },
    {
        id: 62,
        category: "Profiling",
        question: "What is the difference between CPU profiling and Memory profiling?",
        options: [
            "They are the same",
            "CPU profiling shows where time is spent executing code; Memory profiling shows how memory is allocated and retained",
            "CPU profiling is only for servers",
            "Memory profiling is deprecated"
        ],
        correct: 1,
        explanation: "<strong>CPU Profiling</strong>:<br>• Shows which functions consume most CPU time<br>• Identifies hot paths and bottlenecks<br>• Flame charts show call stacks<br><br><strong>Memory Profiling</strong>:<br>• Shows memory allocation patterns<br>• Identifies memory leaks and retention paths<br>• Heap snapshots and allocation timelines"
    },
    {
        id: 63,
        category: "Profiling",
        question: "What is the Long Tasks API and why is it important for performance monitoring?",
        options: [
            "API for creating long tasks",
            "Monitors tasks on main thread >50ms that block user input; important for measuring INP (Interaction to Next Paint)",
            "API for background tasks only",
            "A task management tool"
        ],
        correct: 1,
        explanation: "<strong>Long Tasks API</strong>:<br>• Reports tasks on main thread taking >50ms<br>• Long tasks block: user input, rendering, other JavaScript<br>• Directly impacts <strong>INP (Interaction to Next Paint)</strong> metric<br>• Attribution shows what scripts caused long tasks<br>• Helps identify code to optimize or move to workers"
    },
    {
        id: 64,
        category: "Profiling",
        question: "What is the User Timing API (performance.mark/measure) used for?",
        options: [
            "Setting timers for user sessions",
            "Creating custom performance marks and measures for application-specific timing analysis",
            "Only for measuring server response time",
            "Tracking user mouse movements"
        ],
        correct: 1,
        explanation: "<strong>User Timing API</strong>:<br>• <strong>performance.mark()</strong>: Create named timestamp<br>• <strong>performance.measure()</strong>: Calculate duration between marks<br>• Custom instrumentation for:<br>  - Component render times<br>  - Function execution duration<br>  - Business logic timing<br>• Appears in DevTools Performance tab and Web Vitals reports"
    },
    {
        id: 65,
        category: "Profiling",
        question: "What is the Resource Timing API and what performance data does it provide?",
        options: [
            "Only for tracking CPU resources",
            "Detailed timing for each resource fetch: DNS, TCP, TLS, TTFB, download times",
            "For tracking user time on page only",
            "Deprecated API replaced by Navigation Timing"
        ],
        correct: 1,
        explanation: "<strong>Resource Timing API</strong>:<br>• Detailed breakdown of resource loading:<br>  - redirectStart/End<br>  - domainLookupStart/End (DNS)<br>  - connectStart/End (TCP)<br>  - secureConnectionStart (TLS)<br>  - requestStart, responseStart/End<br>  - TTFB (Time To First Byte)<br>• Identify slow resources and network bottlenecks"
    },
    {
        id: 66,
        category: "Node.js",
        question: "What is the Node.js event loop and how does it enable high concurrency?",
        options: [
            "A physical loop in the server",
            "Single-threaded loop handling callbacks through phases (timers, I/O callbacks, idle, poll, check, close), enabling async non-blocking I/O",
            "A loop that runs JavaScript code multiple times",
            "A way to create infinite loops"
        ],
        correct: 1,
        explanation: "<strong>Node.js Event Loop</strong>:<br>• Single-threaded with event-driven architecture<br>• <strong>Phases</strong>: timers → I/O callbacks → idle → poll (incoming I/O) → check (setImmediate) → close callbacks<br>• Offloads I/O to thread pool (libuv)<br>• Enables handling thousands of concurrent connections without blocking"
    },
    {
        id: 67,
        category: "Node.js",
        question: "What is the difference between process.nextTick() and setImmediate() in Node.js?",
        options: [
            "They are the same",
            "nextTick runs before current operation completes; setImmediate runs after I/O events on next event loop iteration",
            "setImmediate is faster than nextTick",
            "nextTick only works with promises"
        ],
        correct: 1,
        explanation: "<strong>process.nextTick()</strong>:<br>• Executes callback <strong>before</strong> current operation completes<br>• Runs immediately after current JS execution, before event loop continues<br>• Can starve I/O if overused<br><br><strong>setImmediate()</strong>:<br>• Executes on <strong>check phase</strong> of next event loop iteration<br>• After I/O callbacks, timers<br>• Allows I/O to be processed"
    },
    {
        id: 68,
        category: "Node.js",
        question: "What is Node.js cluster mode and how does it improve performance?",
        options: [
            "A database clustering feature",
            "Spawning multiple Node.js processes to utilize all CPU cores, sharing a single port",
            "A way to cluster JavaScript objects",
            "Only for microservices"
        ],
        correct: 1,
        explanation: "<strong>Node.js Cluster</strong>:<br>• Master process spawns worker processes (one per CPU core)<br>• Workers share server ports via OS load balancing<br>• Each worker runs in separate process with own event loop<br>• <strong>Benefits</strong>: Utilizes all CPU cores, fault tolerance (worker dies, master restarts), zero-downtime restarts<br>• Modern alternative: PM2 cluster mode"
    },
    {
        id: 69,
        category: "Node.js",
        question: "What is the difference between streams and buffers in Node.js?",
        options: [
            "They are the same",
            "Buffers store fixed-size binary data in memory; Streams process data incrementally without loading everything into memory",
            "Streams are faster for all operations",
            "Buffers only work with strings"
        ],
        correct: 1,
        explanation: "<strong>Buffer</strong>: Fixed-size chunk of memory for binary data.<br><strong>Stream</strong>: Abstract interface for working with streaming data:<br>• Readable, Writable, Duplex, Transform streams<br>• Process data in chunks (chunked transfer)<br>• Memory efficient (don't load entire file)<br>• Pipe operations together<br>• Use for: files, HTTP requests, compression, encryption"
    },
    {
        id: 70,
        category: "Node.js",
        question: "What is the purpose of the worker_threads module in Node.js?",
        options: [
            "To create web workers in browser",
            "Running JavaScript in parallel threads for CPU-intensive tasks without blocking the main thread",
            "Managing database worker connections",
            "A deprecated module"
        ],
        correct: 1,
        explanation: "<strong>worker_threads</strong> module:<br>• Enables true parallel execution in Node.js<br>• Each Worker runs in separate thread with own V8 instance and event loop<br>• Communicate via MessagePort (MessageChannel)<br>• <strong>Use for</strong>: CPU-intensive tasks (image processing, complex calculations, data compression)<br>• Don't use for I/O (use async I/O instead)"
    },
    {
        id: 71,
        category: "Profiling",
        question: "What is flame graph profiling and how does it help identify performance bottlenecks?",
        options: [
            "A graph showing CPU temperature",
            "Visualization of call stacks showing time spent in each function; wider bars = more time",
            "A memory usage chart only",
            "A network latency visualization"
        ],
        correct: 1,
        explanation: "<strong>Flame graphs</strong>:<br>• Visualizes call stack samples over time<br>• <strong>Y-axis</strong>: Stack depth (who called whom)<br>• <strong>X-axis</strong>: Time/samples (not chronological, but population)<br>• <strong>Width</strong>: Proportional to time spent in function<br>• <strong>Color</strong>: Often random or by type<br>• Quickly identify hot code paths and unexpected time sinks"
    },
    {
        id: 72,
        category: "Profiling",
        question: "What is APM (Application Performance Monitoring) and what metrics does it typically track?",
        options: [
            "Only server CPU usage",
            "Comprehensive monitoring: response times, throughput, error rates, resource utilization, transaction tracing",
            "Only memory usage",
            "Only database queries"
        ],
        correct: 1,
        explanation: "<strong>APM tools</strong> (New Relic, Datadog, Dynatrace):<br>• <strong>Metrics</strong>: Response time percentiles (p50, p95, p99), throughput (RPM/RPS), error rates, resource utilization<br>• <strong>Distributed tracing</strong>: Follow requests across services<br>• <strong>Profiling</strong>: Code-level performance<br>• <strong>Alerting</strong>: Anomaly detection<br>• <strong>RUM</strong>: Real user monitoring (browser)"
    },
    {
        id: 73,
        category: "Profiling",
        question: "What is distributed tracing and why is it important in microservices?",
        options: [
            "Tracing distributed databases only",
            "Following a request across multiple services to understand latency contributions and identify bottlenecks",
            "A type of logging only",
            "Tracing only frontend performance"
        ],
        correct: 1,
        explanation: "<strong>Distributed tracing</strong>:<br>• Assigns unique <strong>trace ID</strong> to requests<br>• Each service adds <strong>span</strong> with timing info<br>• Visualizes entire request path across services<br>• Identifies: slow services, cascading failures, latency bottlenecks<br>• Tools: Jaeger, Zipkin, OpenTelemetry, AWS X-Ray<br>• Critical for debugging microservices performance"
    },
    {
        id: 74,
        category: "Profiling",
        question: "What is the Navigation Timing API and what key metrics does it provide for page load analysis?",
        options: [
            "Only for GPS navigation",
            "Detailed page load timing: navigationStart, DOMContentLoaded, loadEventEnd, and derived metrics like TTFB, DOM Ready",
            "Only for tracking user navigation clicks",
            "Deprecated in favor of Resource Timing"
        ],
        correct: 1,
        explanation: "<strong>Navigation Timing API</strong>:<br>• <strong>navigationStart</strong>: Start time<br>• <strong>responseStart/End</strong>: TTFB and download<br>• <strong>domLoading/Interactive/Complete</strong>: DOM milestones<br>• <strong>loadEventStart/End</strong>: Page fully loaded<br>• Derived metrics: TTFB, DOM Ready, Time to Interactive<br>• Replaced by Navigation Timing Level 2 (PerformanceNavigationTiming)"
    },
    {
        id: 75,
        category: "Memory Management",
        question: "What is a finalizer or WeakRef in JavaScript and when might it be useful?",
        options: [
            "Functions that finalize code execution",
            "WeakRef holds weak reference to object; Finalizer runs callback when object garbage collected; use with caution for cleanup",
            "Ways to prevent garbage collection",
            "Only for Node.js"
        ],
        correct: 1,
        explanation: "<strong>WeakRef</strong>: Holds weak reference (deref() returns object or undefined if collected).<br><strong>FinalizationRegistry</strong>: Register object + callback, callback runs when object is GC'd.<br><strong>Use cases</strong>: Cleanup of external resources (file handles, WebGL textures), caching.<br><strong>Caution</strong>: Non-deterministic timing, don't rely on for critical cleanup."
    },
    // ========== CDN & EDGE COMPUTING (15 questions) ==========
    {
        id: 76,
        category: "CDN",
        question: "What is a CDN (Content Delivery Network) and how does it improve performance?",
        options: [
            "A database network",
            "Distributed network of edge servers that cache content close to users, reducing latency and load on origin",
            "Only for video streaming",
            "A type of load balancer"
        ],
        correct: 1,
        explanation: "<strong>CDN (Content Delivery Network)</strong>:<br>• Distributed network of edge servers worldwide<br>• Caches static content (images, CSS, JS, video) close to users<br>• <strong>Benefits</strong>: Reduced latency (shorter distance), lower origin load, DDoS protection, higher availability<br>• Examples: Cloudflare, Fastly, AWS CloudFront, Akamai"
    },
    {
        id: 77,
        category: "CDN",
        question: "What is edge caching and how does it differ from browser caching?",
        options: [
            "They are the same",
            "Edge caching stores content on CDN servers; browser caching stores content locally on user's device",
            "Edge caching is only for mobile devices",
            "Browser caching is faster than edge caching"
        ],
        correct: 1,
        explanation: "<strong>Edge caching</strong>: Content cached on CDN edge servers, shared among users in same region.<br><strong>Browser caching</strong>: Content cached locally on individual user's device (private).<br><strong>Hierarchy</strong>: Browser cache (fastest) → Edge cache (fast) → Origin (slowest).<br>Both use Cache-Control headers but edge caches may respect s-maxage (shared max-age)."
    },
    {
        id: 78,
        category: "CDN",
        question: "What is cache hit ratio and what is considered a good ratio for a CDN?",
        options: [
            "Ratio of cache size to origin size",
            "Percentage of requests served from cache vs origin; good ratio is 90%+ for static content",
            "Speed of cache lookup",
            "Number of cached files"
        ],
        correct: 1,
        explanation: "<strong>Cache hit ratio</strong> = (Cache Hits / Total Requests) × 100<br>• <strong>Hit</strong>: Served from CDN edge cache<br>• <strong>Miss</strong>: Fetched from origin<br><strong>Good ratios</strong>:<br>• Static content: 90-95%<br>• Dynamic content: 70-85%<br>Low ratio indicates: poor cache policies, high unique content, short TTLs"
    },
    {
        id: 79,
        category: "CDN",
        question: "What is the difference between pull CDN and push CDN?",
        options: [
            "No difference",
            "Pull: CDN fetches from origin on first request; Push: content proactively uploaded to CDN",
            "Pull is faster than push",
            "Push only works with videos"
        ],
        correct: 1,
        explanation: "<strong>Pull CDN (Origin Pull)</strong>:<br>• CDN fetches content from origin on cache miss<br>• Automatic, easy setup<br>• Good for dynamic/static mixed content<br><br><strong>Push CDN</strong>:<br>• Content proactively uploaded to CDN<br>• Better for large files, predictable content<br>• More control over what gets cached<br>• Requires integration with build process"
    },
    {
        id: 80,
        category: "CDN",
        question: "What are stale-while-revalidate and stale-if-error cache directives?",
        options: [
            "Error codes",
            "Serve stale cached content while fetching fresh content (reducing latency) or when origin errors",
            "Ways to delete cache",
            "Only for browser caching"
        ],
        correct: 1,
        explanation: "<strong>stale-while-revalidate</strong>: Serve stale cached response while asynchronously updating cache in background. Improves perceived performance.<br><strong>stale-if-error</strong>: Serve stale content when origin returns error (availability over freshness).<br>Both improve resilience and user experience."
    },
    {
        id: 81,
        category: "Edge Computing",
        question: "What is edge computing and how does it differ from traditional cloud computing?",
        options: [
            "Computing at the edge of the network (closer to users) rather than centralized data centers",
            "Only for CDN caching",
            "A type of database computing",
            "Computing on mobile devices only"
        ],
        correct: 0,
        explanation: "<strong>Edge computing</strong>: Processing data at the 'edge' of network, close to data source/users.<br><strong>vs Cloud</strong>:<br>• Cloud: Centralized data centers (higher latency)<br>• Edge: Distributed edge locations (lower latency)<br><strong>Benefits</strong>: Reduced latency, bandwidth savings, data sovereignty, offline capability<br><strong>Examples</strong>: Cloudflare Workers, AWS Lambda@Edge, Vercel Edge Functions"
    },
    {
        id: 82,
        category: "Edge Computing",
        question: "What are edge functions (Cloudflare Workers, Lambda@Edge) and what are their use cases?",
        options: [
            "Database functions only",
            "Serverless functions running at CDN edge for low-latency processing: A/B testing, auth, personalization, request modification",
            "Only for image optimization",
            "Deprecated serverless technology"
        ],
        correct: 1,
        explanation: "<strong>Edge functions</strong>: Serverless code running on CDN edge servers.<br><strong>Use cases</strong>:<br>• Request/response modification<br>• A/B testing and feature flags<br>• Authentication/authorization at edge<br>• Personalization (geo-targeting, language)<br>• API aggregation<br>• Bot protection<br>• <strong>Limitations</strong>: Short execution time, limited resources"
    },
    {
        id: 83,
        category: "Edge Computing",
        question: "What is the cold start problem in serverless/edge functions and how can it be mitigated?",
        options: [
            "Servers being physically cold",
            "Latency from initializing runtime/container on first invocation; mitigated by provisioned concurrency, keep-warm pings, smaller bundles",
            "Only happens with databases",
            "A security issue"
        ],
        correct: 1,
        explanation: "<strong>Cold start</strong>: Initial latency when function hasn't run recently (runtime initialization, container startup).<br><strong>Mitigation</strong>:<br>• <strong>Provisioned concurrency</strong>: Keep instances warm (AWS)<br>• <strong>Keep-warm</strong>: Scheduled pings<br>• <strong>Smaller bundles</strong>: Faster initialization<br>• <strong>Edge functions</strong>: Generally lower cold start than traditional serverless<br>• <strong>V8 isolates</strong>: Faster than containers"
    },
    {
        id: 84,
        category: "Edge Computing",
        question: "What is geo-routing in CDNs and how can it improve user experience?",
        options: [
            "GPS routing for mobile apps",
            "Routing users to nearest edge server or specific origin based on geographic location for reduced latency and compliance",
            "Only for load balancing",
            "A deprecated feature"
        ],
        correct: 1,
        explanation: "<strong>Geo-routing</strong>: Directing users based on geographic location.<br><strong>Benefits</strong>:<br>• Route to nearest edge (lowest latency)<br>• Serve localized content (language, currency)<br>• Data sovereignty compliance (GDPR - keep EU data in EU)<br>• Geo-blocking/allowlisting<br>• A/B testing by region"
    },
    {
        id: 85,
        category: "Edge Computing",
        question: "What is Anycast routing and how do CDNs use it?",
        options: [
            "Routing to any available server",
            "Same IP advertised from multiple locations; BGP routes to nearest location automatically",
            "A type of multicast",
            "Only for DNS"
        ],
        correct: 1,
        explanation: "<strong>Anycast</strong>: Multiple servers advertise same IP address via BGP.<br>• Internet routers choose nearest (shortest path) destination<br>• Automatic load distribution and failover<br>• Resilient to server failures (traffic reroutes)<br>• DDoS mitigation (attacks distributed across network)<br>• Used by most major CDNs and DNS providers"
    },
    {
        id: 86,
        category: "Edge Computing",
        question: "What is the difference between edge SSR (Server-Side Rendering) and traditional SSR?",
        options: [
            "No difference",
            "Edge SSR renders at CDN edge close to user (lower TTFB); traditional SSR renders at origin data center",
            "Edge SSR is slower",
            "Edge SSR only works with static sites"
        ],
        correct: 1,
        explanation: "<strong>Edge SSR</strong>:<br>• Render at CDN edge locations (hundreds of locations worldwide)<br>• Lower TTFB (Time to First Byte)<br>• Reduced origin load<br>• Dynamic personalization at edge<br><strong>Traditional SSR</strong>:<br>• Render at origin server or centralized data center<br>• Higher latency for distant users<br>• More origin load"
    },
    {
        id: 87,
        category: "Edge Computing",
        question: "What are the limitations and considerations when using edge functions?",
        options: [
            "No limitations",
            "Limited execution time, restricted APIs, smaller memory limits, statelessness; not suitable for long computations or databases",
            "Only works with JavaScript",
            "Unlimited resources"
        ],
        correct: 1,
        explanation: "<strong>Edge function limitations</strong>:<br>• <strong>Execution time</strong>: Often 50ms-5min limits<br>• <strong>Memory</strong>: Smaller than traditional serverless<br>• <strong>API restrictions</strong>: Limited Node.js APIs<br>• <strong>Statelessness</strong>: No local persistence<br>• <strong>Debugging</strong>: Harder than local development<br>• <strong>Vendor lock-in</strong>: Platform-specific APIs<br>Not suitable for: long computations, heavy processing, stateful operations"
    },
    {
        id: 88,
        category: "CDN",
        question: "What is Brotli compression support in CDNs and why does it matter?",
        options: [
            "CDNs don't support compression",
            "CDNs can serve Brotli-compressed assets (20-26% smaller than gzip), reducing transfer size and improving LCP",
            "Brotli only works with images",
            "A deprecated compression format"
        ],
        correct: 1,
        explanation: "<strong>Brotli on CDN</strong>:<br>• Brotli: 20-26% better compression than gzip for text<br>• <strong>Origin compression</strong>: Origin serves Brotli, CDN caches and serves<br>• <strong>CDN compression</strong>: CDN compresses on the fly<br>• Improves: transfer size, bandwidth costs, LCP<br>• Check Accept-Encoding: br support"
    },
    {
        id: 89,
        category: "CDN",
        question: "What is image optimization at the edge and what transformations do CDNs typically offer?",
        options: [
            "Only resizing images",
            "On-the-fly image transformation: resize, format conversion (WebP/AVIF), quality adjustment, crop, rotate",
            "Only for JPEG images",
            "A deprecated feature"
        ],
        correct: 1,
        explanation: "<strong>CDN image optimization</strong>:<br>• URL-based transformations: ?w=800&h=600&q=80&fm=webp<br>• <strong>Format conversion</strong>: Auto-serve WebP/AVIF based on Accept header<br>• <strong>Responsive images</strong>: Multiple sizes<br>• <strong>Compression</strong>: Quality adjustment<br>• <strong>Smart crop</strong>: Face detection, focal point<br>• <strong>Lazy processing</strong>: Transform on first request, cache result<br>Services: Cloudinary, Imgix, Cloudflare Images"
    },
    {
        id: 90,
        category: "CDN",
        question: "What is the purpose of Vary headers when using a CDN?",
        options: [
            "To vary the content randomly",
            "Tell CDN to cache different versions based on request headers (Accept-Encoding, User-Agent, Accept-Language)",
            "To disable caching",
            "Only for authentication"
        ],
        correct: 1,
        explanation: "<strong>Vary header</strong>: Tells CDN to create separate cache entries based on request headers.<br><strong>Examples</strong>:<br>• Vary: Accept-Encoding (separate gzip and Brotli versions)<br>• Vary: Accept-Language (different language versions)<br>• Vary: User-Agent (mobile vs desktop)<br>Caution: Too many variations reduce cache hit ratio. Use only when necessary."
    },
    // ========== SYSTEM ARCHITECTURE & MONITORING (10 questions) ==========
    {
        id: 91,
        category: "Observability",
        question: "What are the three pillars of observability (logs, metrics, traces) and what do they capture?",
        options: [
            "Only logs matter",
            "Logs (discrete events), Metrics (numeric aggregates over time), Traces (request flow across services)",
            "Only metrics and traces",
            "Database, cache, and CDN"
        ],
        correct: 1,
        explanation: "<strong>Three Pillars of Observability</strong>:<br>• <strong>Logs</strong>: Timestamped discrete events (errors, requests). High cardinality, detailed.<br>• <strong>Metrics</strong>: Numeric data aggregated over time (CPU%, latency percentiles). Efficient for trends and alerting.<br>• <strong>Traces</strong>: End-to-end request flow across services. Shows latency contributions and dependencies.<br>Together provide complete system visibility."
    },
    {
        id: 92,
        category: "Observability",
        question: "What is RED monitoring methodology (Rate, Errors, Duration)?",
        options: [
            "Only for frontend monitoring",
            "Request rate, Error rate, Duration - key metrics for every service endpoint",
            "Only for database monitoring",
            "A type of log aggregation"
        ],
        correct: 1,
        explanation: "<strong>RED Method</strong> (for request-driven services):<br>• <strong>Rate</strong>: Requests per second (throughput)<br>• <strong>Errors</strong>: Number/percentage of failed requests<br>• <strong>Duration</strong>: Time to handle requests (percentiles: p50, p95, p99)<br>Complements USE method (for resources). Provides clear service health indicators."
    },
    {
        id: 93,
        category: "Observability",
        question: "What is USE monitoring methodology (Utilization, Saturation, Errors)?",
        options: [
            "Only for API monitoring",
            "Utilization (% time busy), Saturation (queue depth/work), Errors (failure count) - for resource monitoring",
            "Only for user tracking",
            "A logging format"
        ],
        correct: 1,
        explanation: "<strong>USE Method</strong> (for resources: CPU, memory, disk, network):<br>• <strong>Utilization</strong>: % time resource was busy (0-100%)<br>• <strong>Saturation</strong>: Amount of queued/overflow work (queue depth)<br>• <strong>Errors</strong>: Count of error events<br>Complements RED method. Helps identify resource bottlenecks."
    },
    {
        id: 94,
        category: "Observability",
        question: "What is the difference between monitoring and observability?",
        options: [
            "They are the same thing",
            "Monitoring: watching known metrics; Observability: ability to understand internal state from external outputs, enabling unknown-unknown exploration",
            "Monitoring is only for servers",
            "Observability is deprecated"
        ],
        correct: 1,
        explanation: "<strong>Monitoring</strong>: Watching known indicators, predefined dashboards and alerts. Answers: 'Is system healthy?'<br><strong>Observability</strong>: Ability to understand internal system state from external outputs. Enables:<br>• Exploring unknown-unknowns<br>• Debugging novel issues<br>• Understanding 'why' not just 'what'<br>Requires: high-cardinality data, structured logs, distributed tracing"
    },
    {
        id: 95,
        category: "Observability",
        question: "What are SLIs, SLOs, and SLAs in site reliability engineering?",
        options: [
            "Different types of load balancers",
            "SLI (indicator metric), SLO (objective/target), SLA (agreement/contract with consequences)",
            "Only for database queries",
            "Security protocols"
        ],
        correct: 1,
        explanation: "<strong>SRE Hierarchy</strong>:<br>• <strong>SLI (Service Level Indicator)</strong>: Metric (e.g., request latency, error rate, throughput)<br>• <strong>SLO (Service Level Objective)</strong>: Target for SLI (e.g., p99 latency < 200ms)<br>• <strong>SLA (Service Level Agreement)</strong>: Contract with users including consequences for missing SLO<br>Example: 99.9% availability SLO with credits if SLA breached"
    },
    {
        id: 96,
        category: "Performance",
        question: "What is synthetic monitoring vs Real User Monitoring (RUM)?",
        options: [
            "Synthetic is fake monitoring",
            "Synthetic: simulated tests from specific locations; RUM: actual user experience data collected from browsers",
            "Only RUM exists",
            "Synthetic is only for load testing"
        ],
        correct: 1,
        explanation: "<strong>Synthetic Monitoring</strong>:<br>• Simulated tests from controlled locations<br>• Consistent, repeatable baselines<br>• Alerts on outages from specific points<br>• Doesn't capture real user conditions<br><br><strong>RUM (Real User Monitoring)</strong>:<br>• Data from actual users' browsers<br>• Real network conditions, devices, locations<br>• Captures Core Web Vitals<br>• Shows actual user experience variation"
    },
    {
        id: 97,
        category: "Performance",
        question: "What is load testing, stress testing, and soak testing?",
        options: [
            "They are the same",
            "Load: normal expected load; Stress: beyond capacity to find breaking point; Soak: sustained load to find memory leaks",
            "Only load testing matters",
            "Only for frontend testing"
        ],
        correct: 1,
        explanation: "<strong>Load Testing</strong>: Expected load, verify performance under normal conditions.<br><strong>Stress Testing</strong>: Beyond capacity until failure, find breaking point and recovery behavior.<br><strong>Soak Testing</strong>: Sustained load over extended time (hours/days), detect memory leaks, connection pool exhaustion, resource degradation."
    },
    {
        id: 98,
        category: "Architecture",
        question: "What is the difference between horizontal scaling (scaling out) and vertical scaling (scaling up)?",
        options: [
            "They are the same",
            "Horizontal: add more machines; Vertical: add more power (CPU/RAM) to existing machines",
            "Vertical is always better",
            "Horizontal only works with databases"
        ],
        correct: 1,
        explanation: "<strong>Vertical Scaling (Scale Up)</strong>:<br>• Add more power to existing server<br>• Simpler, single node<br>• Physical limits, single point of failure<br>• Often requires downtime<br><br><strong>Horizontal Scaling (Scale Out)</strong>:<br>• Add more servers to distribute load<br>• Virtually unlimited<br>• More complex (statelessness, load balancing, data distribution)<br>• Higher availability"
    },
    {
        id: 99,
        category: "Architecture",
        question: "What is the CAP theorem and how does it apply to distributed systems?",
        options: [
            "A security theorem",
            "Consistency, Availability, Partition tolerance - can only guarantee two during network partitions",
            "Only applies to databases",
            "A deprecated concept"
        ],
        correct: 1,
        explanation: "<strong>CAP Theorem</strong>: In distributed systems, during network partitions, you can only guarantee two of:<br>• <strong>Consistency</strong>: All nodes see same data<br>• <strong>Availability</strong>: Every request receives response<br>• <strong>Partition Tolerance</strong>: System continues despite network failures<br>Since partitions are inevitable, choose CP (Consistent + Partition-tolerant) or AP (Available + Partition-tolerant)"
    },
    {
        id: 100,
        category: "Architecture",
        question: "What are the key differences between monolithic and microservices architectures in terms of performance?",
        options: [
            "No performance differences",
            "Monolith: faster internal calls but scales as unit; Microservices: network overhead but independent scaling, deployment, technology choices",
            "Microservices are always faster",
            "Monoliths are always faster"
        ],
        correct: 1,
        explanation: "<strong>Monolith Performance</strong>:<br>• Fast in-process calls<br>• Single database<br>• Scales as unit (all or nothing)<br>• Simpler transactions<br><br><strong>Microservices Performance</strong>:<br>• Network latency between services<br>• Multiple databases (eventual consistency)<br>• Independent scaling of bottlenecks<br>• Technology diversity per service<br>• Distributed tracing needed<br>• Complexity: circuit breakers, retries, timeouts"
    }
];

// Quiz State
let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);
let shuffledQuizData = [];

// Fisher-Yates Shuffle
function fisherYatesShuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function shuffleQuiz() {
    const shuffledQuestions = fisherYatesShuffle(quizData);
    shuffledQuizData = shuffledQuestions.map(q => {
        const optionsWithIndex = q.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
        const shuffledOptions = fisherYatesShuffle(optionsWithIndex);
        const newCorrectIndex = shuffledOptions.findIndex(opt => opt.originalIndex === q.correct);
        return { ...q, options: shuffledOptions.map(opt => opt.text), correct: newCorrectIndex };
    });
}

// Category Emojis for Performance & Optimization
const categoryEmojis = {
    'Core Web Vitals': '⚡',
    'Frontend Optimization': '🚀',
    'Lazy Loading': '💤',
    'Bundle Optimization': '📦',
    'Rendering': '🎨',
    'Images': '🖼️',
    'JavaScript': '📜',
    'CSS': '🎭',
    'Fonts': '🔤',
    'Service Workers': '🔧',
    'HTTP': '🌐',
    'Caching': '💾',
    'Database Optimization': '🗄️',
    'Async Processing': '⏳',
    'Load Balancing': '⚖️',
    'API Design': '🔌',
    'Microservices': '🏗️',
    'Compression': '📉',
    'I/O Optimization': '💿',
    'Backend': '⚙️',
    'Memory Management': '🧠',
    'Profiling': '🔍',
    'Node.js': '🟢',
    'Edge Computing': '📡',
    'CDN': '🌎',
    'Observability': '👁️',
    'Performance': '🚀',
    'Architecture': '🏛️',
    'System Design': '📐'
};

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

function updateBackgroundGradient() {
    const totalQuestions = shuffledQuizData.length || 100;
    const progress = currentQuestion / (totalQuestions - 1);
    const startHue = 220;
    const endHue = 380;
    const hue = startHue + (progress * (endHue - startHue));
    const normalizedHue = hue % 360;
    const secondHue = (normalizedHue + 40) % 360;
    const color1 = `hsl(${normalizedHue}, 55%, 88%)`;
    const color2 = `hsl(${secondHue}, 60%, 85%)`;
    body.style.background = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
}

function init() {
    console.log('Initializing quiz...');
    const questionTextEl = document.getElementById('questionText');
    const questionCounterEl = document.getElementById('questionCounter');
    const categoryBadgeEl = document.getElementById('categoryBadge');
    const optionsContainerEl = document.getElementById('optionsContainer');
    
    if (!quizData || quizData.length === 0) {
        console.error('Quiz data is empty!');
        if (questionTextEl) questionTextEl.textContent = 'Error: Quiz data not found';
        return;
    }
    
    console.log('Quiz data loaded:', quizData.length, 'questions');
    shuffleQuiz();
    userAnswers = new Array(shuffledQuizData.length).fill(null);
    renderQuestion();
    updateNavigation();
    updateBackgroundGradient();
}

function renderQuestion() {
    const questionTextEl = document.getElementById('questionText');
    const questionCounterEl = document.getElementById('questionCounter');
    const categoryBadgeEl = document.getElementById('categoryBadge');
    const optionsContainerEl = document.getElementById('optionsContainer');
    
    if (!shuffledQuizData || shuffledQuizData.length === 0) {
        console.error('Quiz data not loaded yet');
        return;
    }
    
    const q = shuffledQuizData[currentQuestion];
    if (!q) {
        console.error('Question not found at index', currentQuestion);
        return;
    }

    if (questionCounterEl) {
        questionCounterEl.textContent = `Question ${currentQuestion + 1}/${shuffledQuizData.length}`;
    }
    
    const emoji = categoryEmojis[q.category] || '💡';
    if (categoryBadgeEl) {
        categoryBadgeEl.textContent = `${emoji} ${q.category.toUpperCase()}`;
        categoryBadgeEl.setAttribute('data-category', q.category);
    }
    
    if (questionTextEl) {
        questionTextEl.textContent = q.question;
    }
    
    if (optionsContainerEl) {
        optionsContainerEl.innerHTML = '';
        const labels = ['A', 'B', 'C', 'D'];
        q.options.forEach((option, index) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'option';
            optionEl.innerHTML = `
                <span class="option-letter">${labels[index]}</span>
                <span class="option-text">${option}</span>
            `;
            optionEl.onclick = () => selectOption(index);
            optionsContainerEl.appendChild(optionEl);
        });
    }
}

function selectOption(index) {
    const q = shuffledQuizData[currentQuestion];
    userAnswers[currentQuestion] = index;
    const optionsContainerEl = document.getElementById('optionsContainer');
    const optionEls = optionsContainerEl ? optionsContainerEl.querySelectorAll('.option') : [];
    
    optionEls.forEach((el, i) => {
        el.classList.remove('selected');
        if (i === q.correct) {
            el.classList.add('correct');
        } else if (i === index && i !== q.correct) {
            el.classList.add('wrong');
        }
        el.onclick = null;
        el.style.cursor = 'default';
    });
}

function showAnswer() {
    const q = shuffledQuizData[currentQuestion];
    const labels = ['A', 'B', 'C', 'D'];
    const correctAnswerEl = document.getElementById('correctAnswer');
    const explanationEl = document.getElementById('explanation');
    
    if (correctAnswerEl) {
        correctAnswerEl.textContent = `Correct answer: ${labels[q.correct]}`;
    }
    if (explanationEl) {
        explanationEl.innerHTML = q.explanation;
    }
    answerModal.classList.add('active');
}

function closeModal(event) {
    if (!event || event.target === answerModal) {
        answerModal.classList.remove('active');
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
        updateNavigation();
        updateBackgroundGradient();
    }
}

function nextQuestion() {
    if (currentQuestion < shuffledQuizData.length - 1) {
        currentQuestion++;
        renderQuestion();
        updateNavigation();
        updateBackgroundGradient();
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
        if (userAnswers[i] === q.correct) {
            correctCount++;
        }
    }
    
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('totalCount').textContent = shuffledQuizData.length;
    
    const percentage = (correctCount / shuffledQuizData.length) * 100;
    const messageEl = document.getElementById('resultMessage');
    
    if (percentage === 100) {
        messageEl.textContent = '🌟 Perfect score! You\'re a performance master!';
    } else if (percentage >= 80) {
        messageEl.textContent = '🎉 Excellent! You really know performance optimization!';
    } else if (percentage >= 60) {
        messageEl.textContent = '👍 Good job! Keep practicing to improve!';
    } else {
        messageEl.textContent = '💪 Keep learning! You\'ll get better with practice!';
    }
    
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
    updateBackgroundGradient();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (quizComplete.style.display === 'block') return;
    if (e.key === 'Escape' && answerModal.classList.contains('active')) {
        closeModal();
        return;
    }
    if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
        prevQuestion();
    } else if (e.key === 'ArrowRight') {
        nextQuestion();
    } else if (e.key >= '1' && e.key <= '4') {
        selectOption(parseInt(e.key) - 1);
    } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        showAnswer();
    }
});

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    try {
        init();
    } catch (error) {
        console.error('Failed to initialize quiz:', error);
        const questionText = document.getElementById('questionText');
        if (questionText) questionText.textContent = 'Failed to load quiz. Please refresh the page.';
    }
});
