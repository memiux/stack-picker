const CATEGORIES = [
	{ id: "runtime", name: "Runtime", desc: "Where JS executes" },
	{ id: "pkgmgr", name: "Package manager", desc: "Dependency management" },
	{ id: "types", name: "Type system", desc: "Static typing" },
	{ id: "transpiler", name: "Transpiler / compiler", desc: "Transform source code" },
	{ id: "bundler", name: "Bundler / build tool", desc: "Bundle for production" },
	{ id: "ui", name: "UI library", desc: "Rendering & components" },
	{ id: "meta", name: "Meta-framework", desc: "Full-stack: routing + SSR + bundling" },
	{ id: "server", name: "Server / HTTP framework", desc: "Backend request handling" },
	{ id: "routing", name: "Client-side routing", desc: "SPA navigation" },
	{ id: "api", name: "API / data fetching", desc: "Client-server communication" },
	{ id: "graphql", name: "GraphQL ecosystem", desc: "Schema, client, server, codegen" },
	{ id: "state", name: "State management", desc: "App-level state" },
	{ id: "forms", name: "Forms & validation", desc: "Input handling, schema validation" },
	{ id: "styling", name: "Styling", desc: "CSS-in-JS, utility, preprocessors" },
	{ id: "components", name: "Component libraries", desc: "Pre-built UI kits" },
	{ id: "testing", name: "Testing", desc: "Unit, integration, E2E" },
	{ id: "lint", name: "Linter / formatter", desc: "Code quality" },
	{ id: "orm", name: "ORM / query builder", desc: "Database access" },
	{ id: "auth", name: "Auth", desc: "Authentication & authorization" },
	{ id: "deploy", name: "Deployment / hosting", desc: "Where your app runs" },
	{ id: "monorepo", name: "Monorepo tooling", desc: "Multi-package orchestration" },
	{ id: "misc", name: "Miscellaneous", desc: "i18n, dates, utilities, and more" },
];

const TOOLS = [
	// Runtime
	{ name: "Node.js", layers: ["runtime"], desc: "V8 engine, massive ecosystem, de facto standard for server-side JS.", alts: "Deno, Bun" },
	{ name: "Deno", layers: ["runtime", "types"], desc: "Secure-by-default runtime. Built-in TypeScript, web-standard APIs, permissions model.", alts: "Node.js, Bun" },
	{ name: "Bun", layers: ["runtime", "pkgmgr", "bundler", "transpiler"], desc: "All-in-one: runtime + package manager + bundler + transpiler. JavaScriptCore engine.", alts: "Node.js + npm + Vite" },
	{ name: "Browser", layers: ["runtime"], desc: "The original JS runtime. V8 (Chrome), SpiderMonkey (Firefox), JSC (Safari).", alts: "" },

	// Package managers
	{ name: "npm", layers: ["pkgmgr"], desc: "Default Node.js package manager. Largest registry.", alts: "pnpm, yarn" },
	{ name: "pnpm", layers: ["pkgmgr"], desc: "Fast, disk-efficient via hard links. Great monorepo support (workspaces).", alts: "npm, yarn" },
	{ name: "yarn", layers: ["pkgmgr"], desc: "Facebook's alternative. Plug'n'Play mode avoids node_modules.", alts: "npm, pnpm" },

	// Type system
	{ name: "TypeScript", layers: ["types", "transpiler"], desc: "Microsoft's typed superset. Industry standard. Also transpiles to JS.", alts: "Flow, JSDoc" },
	{ name: "Flow", layers: ["types"], desc: "Facebook's type checker. Largely superseded by TypeScript.", alts: "TypeScript" },
	{ name: "JSDoc", layers: ["types"], desc: "Type annotations in comments. No build step, works with TS tooling.", alts: "TypeScript" },

	// Transpilers
	{ name: "Babel", layers: ["transpiler"], desc: "The original transpiler. Transforms modern JS/JSX. Plugin ecosystem.", alts: "SWC, esbuild" },
	{ name: "SWC", layers: ["transpiler"], desc: "Rust-based, extremely fast. Used by Next.js internally.", alts: "Babel, esbuild" },
	{ name: "esbuild", layers: ["transpiler", "bundler"], desc: "Go-based, blazing fast bundler + transpiler. Engine inside Vite dev.", alts: "SWC + Rollup" },

	// Bundlers
	{ name: "Vite", layers: ["bundler"], desc: "esbuild for dev, Rollup for prod. HMR, SSR. Framework-agnostic. The modern default.", alts: "Webpack, Parcel" },
	{ name: "Webpack", layers: ["bundler"], desc: "The OG. Extremely configurable, massive plugin ecosystem. Complex config.", alts: "Vite, Rspack" },
	{ name: "Rollup", layers: ["bundler"], desc: "ES module-first. Best for libraries. Tree-shaking pioneer. Used by Vite prod.", alts: "esbuild, Webpack" },
	{ name: "Parcel", layers: ["bundler"], desc: "Zero-config bundler. Auto-detects everything. Great for small projects.", alts: "Vite" },
	{ name: "Turbopack", layers: ["bundler"], desc: "Rust-based by Vercel, built for Next.js. Incremental computation model.", alts: "Vite, Webpack" },
	{ name: "Rspack", layers: ["bundler"], desc: "Rust-based Webpack-compatible bundler. 5-10x faster, drop-in replacement.", alts: "Webpack, Vite" },

	// UI libraries
	{ name: "React", layers: ["ui"], desc: "Meta's library. Virtual DOM, JSX, hooks. Largest ecosystem.", alts: "Vue, Svelte, Solid" },
	{ name: "Vue", layers: ["ui"], desc: "Progressive framework. Template syntax, reactivity, Composition API.", alts: "React, Svelte" },
	{ name: "Svelte", layers: ["ui", "transpiler"], desc: "Compile-time. No virtual DOM, compiles to vanilla JS. Smallest bundles.", alts: "React, Solid" },
	{ name: "Solid", layers: ["ui"], desc: "Fine-grained reactivity, no VDOM. JSX syntax, different mental model. Very fast.", alts: "React, Svelte" },
	{ name: "Angular", layers: ["ui", "bundler", "transpiler", "routing", "forms"], desc: "Google's opinionated full framework. Includes router, forms, HTTP, DI, CLI.", alts: "React + ecosystem" },
	{ name: "Preact", layers: ["ui"], desc: "3KB React alternative. Same API, fraction of the size.", alts: "React" },
	{ name: "Lit", layers: ["ui"], desc: "Google's Web Components library. Standards-based, framework-agnostic.", alts: "React, Svelte" },
	{ name: "htmx", layers: ["ui"], desc: "HTML-over-the-wire. Server renders HTML, htmx swaps it in. No build step.", alts: "Alpine.js" },
	{ name: "Alpine.js", layers: ["ui"], desc: "Minimal reactivity sprinkled on HTML. Tailwind for JS. No build step.", alts: "htmx, Vue" },

	// Meta-frameworks
	{ name: "Next.js", layers: ["meta", "bundler", "server", "routing"], desc: "React meta-framework. SSR/SSG/ISR, file routing, API routes, Turbopack/Webpack.", alts: "Remix, Astro" },
	{ name: "Nuxt", layers: ["meta", "bundler", "server", "routing"], desc: "Vue meta-framework. Nitro server, auto-imports, file routing.", alts: "Next.js (for Vue)" },
	{ name: "SvelteKit", layers: ["meta", "bundler", "server", "routing"], desc: "Svelte meta-framework. Vite-based, file routing, SSR/SSG, adapter system.", alts: "Next.js (for Svelte)" },
	{ name: "Remix", layers: ["meta", "server", "routing"], desc: "React. Web standards, nested routes, progressive enhancement, loaders/actions.", alts: "Next.js" },
	{ name: "Astro", layers: ["meta", "bundler"], desc: "Content-focused. Islands architecture: zero JS by default. Any UI lib.", alts: "Next.js, Gatsby" },
	{ name: "Qwik", layers: ["meta", "ui"], desc: "Resumability instead of hydration. Lazy-loads everything including handlers.", alts: "Next.js, Astro" },
	{ name: "TanStack Start", layers: ["meta", "routing"], desc: "Full-stack React framework by TanStack. Built on TanStack Router + Vinxi.", alts: "Next.js, Remix" },

	// Server frameworks
	{ name: "Express", layers: ["server"], desc: "The original Node.js server. Minimal, middleware-based. Massive ecosystem.", alts: "Fastify, Hono" },
	{ name: "Fastify", layers: ["server"], desc: "Fast, low-overhead. Schema-based validation, plugin system, great TS support.", alts: "Express, Hono" },
	{ name: "Hono", layers: ["server"], desc: "Ultra-light, runs everywhere: Node, Deno, Bun, Workers, Lambda. Web-standard.", alts: "Express, Fastify" },
	{ name: "Koa", layers: ["server"], desc: "By Express creators. Smaller, async/await native, no bundled middleware.", alts: "Express" },
	{ name: "Elysia", layers: ["server"], desc: "Bun-first. End-to-end type safety, very fast. Eden for typed client.", alts: "Hono" },
	{ name: "H3", layers: ["server"], desc: "Minimal HTTP by UnJS. Powers Nitro (Nuxt). Platform-agnostic.", alts: "Hono" },
	{ name: "Nest.js", layers: ["server"], desc: "Opinionated Node framework. Decorators, DI, modules. Angular-inspired architecture.", alts: "Express, Fastify" },

	// Client routing
	{ name: "React Router", layers: ["routing"], desc: "De facto React routing. v7 adds framework features (loaders, actions). By Remix team.", alts: "TanStack Router" },
	{ name: "TanStack Router", layers: ["routing"], desc: "Fully type-safe routing for React. Search params validation, built-in devtools.", alts: "React Router" },
	{ name: "Vue Router", layers: ["routing"], desc: "Official Vue router. Navigation guards, dynamic matching, nested routes.", alts: "" },
	{ name: "Wouter", layers: ["routing"], desc: "Tiny (~2KB) React router. Hook-based, zero deps. Good for small apps.", alts: "React Router" },

	// API / data fetching
	{ name: "fetch", layers: ["api"], desc: "Built-in browser/Node/Deno/Bun API. No dependencies. Streaming, AbortController. The baseline.", alts: "Axios, ky" },
	{ name: "tRPC", layers: ["api"], desc: "End-to-end typesafe APIs. No schema, types flow from server to client automatically.", alts: "GraphQL, REST + OpenAPI" },
	{ name: "TanStack Query", layers: ["api", "state"], desc: "Async state management. Caching, refetching, pagination. Framework-agnostic.", alts: "SWR, Apollo Client" },
	{ name: "SWR", layers: ["api"], desc: "React Hooks for data fetching by Vercel. Stale-while-revalidate strategy.", alts: "TanStack Query" },
	{ name: "Axios", layers: ["api"], desc: "Promise-based HTTP client. Interceptors, transforms, cancellation.", alts: "ky, fetch" },
	{ name: "ky", layers: ["api"], desc: "Tiny HTTP client built on fetch. Retries, hooks, JSON shorthand.", alts: "Axios, fetch" },
	{ name: "OpenAPI / Swagger", layers: ["api"], desc: "REST API spec + codegen. Auto-generate typed clients from your API schema.", alts: "tRPC, GraphQL" },
	{ name: "Orval", layers: ["api"], desc: "Generates typed API clients from OpenAPI specs. React Query/SWR/Axios output.", alts: "openapi-typescript" },

	// GraphQL
	{ name: "Apollo Client", layers: ["graphql", "state"], desc: "Full GraphQL client: cache, state, devtools. Most popular GQL solution.", alts: "urql, Relay" },
	{ name: "Apollo Server", layers: ["graphql", "server"], desc: "Production GraphQL server. Federation, subscriptions, plugins.", alts: "Yoga, Mercurius" },
	{ name: "urql", layers: ["graphql"], desc: "Lightweight GraphQL client. Extensible via exchanges. Smaller than Apollo.", alts: "Apollo Client" },
	{ name: "Relay", layers: ["graphql"], desc: "Meta's GraphQL client. Compiler-driven, fragment colocation, pagination.", alts: "Apollo Client" },
	{ name: "GraphQL Yoga", layers: ["graphql", "server"], desc: "Fully-featured GraphQL server by The Guild. Runs everywhere, plugin system.", alts: "Apollo Server" },
	{ name: "GraphQL Code Generator", layers: ["graphql"], desc: "Auto-generates types & hooks from GQL schema + operations. Essential DX.", alts: "gql.tada" },
	{ name: "gql.tada", layers: ["graphql"], desc: "TypeScript-first: infers GQL types from queries at compile time. No codegen step.", alts: "GraphQL Code Generator" },
	{ name: "Pothos", layers: ["graphql"], desc: "Code-first GraphQL schema builder for TS. Type-safe, plugin system.", alts: "Nexus, SDL-first" },

	// State management
	{ name: "Redux / RTK", layers: ["state"], desc: "Predictable state. Single store, actions, reducers. RTK eliminates boilerplate.", alts: "Zustand, Jotai" },
	{ name: "Zustand", layers: ["state"], desc: "Tiny, fast React state. No boilerplate, no providers. Just hooks.", alts: "Redux, Jotai" },
	{ name: "Jotai", layers: ["state"], desc: "Atomic state for React. Bottom-up, compose atoms. Minimal API.", alts: "Zustand, Recoil" },
	{ name: "Pinia", layers: ["state"], desc: "Vue's official state. Replaced Vuex. Type-safe, devtools.", alts: "Vuex (legacy)" },
	{ name: "MobX", layers: ["state"], desc: "Observable-based. Auto dependency tracking. Less boilerplate than Redux.", alts: "Redux, Zustand" },
	{ name: "XState", layers: ["state"], desc: "State machines & statecharts. Model complex logic explicitly. Framework-agnostic.", alts: "Zustand" },
	{ name: "Valtio", layers: ["state"], desc: "Proxy-based state for React. Mutate directly, reads are tracked. Simple mental model.", alts: "Zustand, Jotai" },
	{ name: "Signals", layers: ["state"], desc: "Fine-grained reactivity primitive. Built into Solid, Preact, Angular. TC39 proposal.", alts: "Hooks" },
	{ name: "Legend State", layers: ["state"], desc: "Observable-based, extremely fast. Auto-persist, sync, fine-grained reactivity.", alts: "Zustand, MobX" },
	{ name: "nanostores", layers: ["state"], desc: "Tiny state manager (< 1KB). Framework-agnostic. Great for shared libs.", alts: "Zustand, Jotai" },

	// Forms & validation
	{ name: "React Hook Form", layers: ["forms"], desc: "Performant React forms. Uncontrolled inputs, minimal re-renders. Resolver pattern for schema validation.", alts: "Formik, TanStack Form" },
	{ name: "Formik", layers: ["forms"], desc: "Declarative React forms. Mature, widely used. More re-renders than RHF.", alts: "React Hook Form" },
	{ name: "TanStack Form", layers: ["forms"], desc: "Framework-agnostic, type-safe forms. Fine-grained reactivity, async validation.", alts: "React Hook Form" },
	{ name: "Zod", layers: ["forms", "misc"], desc: "TypeScript-first schema validation. Parse, don't validate. Also useful for API responses, config, env vars.", alts: "Yup, Valibot, ArkType" },
	{ name: "Yup", layers: ["forms"], desc: "Schema validation. Expressive API, widely used with Formik. Runtime only.", alts: "Zod, Joi" },
	{ name: "Valibot", layers: ["forms"], desc: "Modular schema library. Tree-shakeable (tiny bundles). Zod-like API.", alts: "Zod" },
	{ name: "ArkType", layers: ["forms"], desc: "Type-safe validation with TypeScript syntax. 100x faster than Zod at runtime.", alts: "Zod, Valibot" },
	{ name: "Joi", layers: ["forms"], desc: "Schema validation for Node. Mature, powerful. Commonly used server-side.", alts: "Zod, Yup" },
	{ name: "VeeValidate", layers: ["forms"], desc: "Vue form validation. Composition API, Zod/Yup integration.", alts: "FormKit" },
	{ name: "FormKit", layers: ["forms"], desc: "Vue form framework. Schema-driven, built-in validation, accessible.", alts: "VeeValidate" },
	{ name: "Superforms", layers: ["forms"], desc: "SvelteKit form library. Server validation, progressive enhancement, type-safe.", alts: "" },

	// Styling
	{ name: "Tailwind", layers: ["styling"], desc: "Utility-first CSS. Huge ecosystem (shadcn/ui, DaisyUI). Dominant approach.", alts: "CSS Modules, UnoCSS" },
	{ name: "CSS Modules", layers: ["styling"], desc: "Scoped CSS. Unique class names per file. No runtime cost.", alts: "Tailwind, Styled Components" },
	{ name: "Styled Components", layers: ["styling"], desc: "CSS-in-JS for React. Tagged template literals. Runtime cost.", alts: "Emotion, CSS Modules" },
	{ name: "Emotion", layers: ["styling"], desc: "CSS-in-JS. Both styled API and css prop. Used by MUI internally.", alts: "Styled Components" },
	{ name: "Sass / SCSS", layers: ["styling"], desc: "CSS preprocessor. Variables, nesting, mixins. Still widely used.", alts: "PostCSS, Tailwind" },
	{ name: "PostCSS", layers: ["styling", "transpiler"], desc: "CSS transformation tool. Autoprefixer, nesting. Used by most bundlers.", alts: "Sass" },
	{ name: "UnoCSS", layers: ["styling"], desc: "Instant on-demand atomic CSS engine. Tailwind-compatible presets.", alts: "Tailwind" },
	{ name: "Panda CSS", layers: ["styling"], desc: "Build-time CSS-in-JS. Type-safe tokens, zero runtime. By Chakra team.", alts: "Tailwind" },
	{ name: "vanilla-extract", layers: ["styling"], desc: "Zero-runtime CSS-in-TypeScript. Type-safe tokens, build-time extraction.", alts: "Panda CSS, Tailwind" },
	{ name: "StyleX", layers: ["styling"], desc: "Meta's CSS-in-JS. Compile-time, atomic output, type-safe. Used in Facebook.", alts: "Tailwind, Panda CSS" },

	// Component libraries
	{ name: "shadcn/ui", layers: ["components"], desc: "Not a library: copy-paste React components. Radix + Tailwind. You own the code.", alts: "Radix, MUI" },
	{ name: "Radix", layers: ["components"], desc: "Unstyled, accessible React primitives. Foundation for shadcn/ui. Headless.", alts: "Headless UI, Ark UI" },
	{ name: "MUI", layers: ["components"], desc: "Material Design for React. Huge component set. Enterprise-grade.", alts: "Ant Design, shadcn/ui" },
	{ name: "Ant Design", layers: ["components"], desc: "Enterprise React components. Chinese origin, huge in Asia. Very complete.", alts: "MUI" },
	{ name: "Headless UI", layers: ["components"], desc: "Unstyled components by Tailwind team. React + Vue. Accessibility built-in.", alts: "Radix, Ark UI" },
	{ name: "Ark UI", layers: ["components"], desc: "Headless component library by Chakra team. React, Vue, Solid. State machines.", alts: "Radix" },
	{ name: "DaisyUI", layers: ["components"], desc: "Tailwind component classes. Pre-styled, themeable. Adds semantic class names.", alts: "shadcn/ui" },
	{ name: "Mantine", layers: ["components"], desc: "React component library + hooks. 100+ components. Great DX.", alts: "MUI, Chakra" },
	{ name: "PrimeVue", layers: ["components"], desc: "Rich Vue component library. 80+ components, themes, accessibility.", alts: "Vuetify" },
	{ name: "Vuetify", layers: ["components"], desc: "Material Design for Vue. Comprehensive, opinionated. Enterprise-ready.", alts: "PrimeVue, Quasar" },

	// Testing
	{ name: "Vitest", layers: ["testing"], desc: "Vite-native test runner. Jest-compatible API, blazing fast.", alts: "Jest" },
	{ name: "Jest", layers: ["testing"], desc: "Meta's test framework. Mature, snapshots. Slower than Vitest.", alts: "Vitest" },
	{ name: "Playwright", layers: ["testing"], desc: "Microsoft's E2E. Multi-browser, auto-wait, codegen.", alts: "Cypress" },
	{ name: "Cypress", layers: ["testing"], desc: "E2E and component testing. Time-travel debugging. Chromium-focused.", alts: "Playwright" },
	{ name: "Testing Library", layers: ["testing"], desc: "DOM testing utilities. Test behavior, not implementation. Works with Jest/Vitest.", alts: "Enzyme (legacy)" },
	{ name: "MSW", layers: ["testing"], desc: "Mock Service Worker. API mocking at the network level. Works in browser + Node.", alts: "nock" },
	{ name: "Storybook", layers: ["testing", "components"], desc: "UI component workshop. Develop, test, document components in isolation.", alts: "Ladle, Histoire" },

	// Linters
	{ name: "ESLint", layers: ["lint"], desc: "Standard linter. Pluggable rules, huge ecosystem. New flat config.", alts: "Biome, oxlint" },
	{ name: "Prettier", layers: ["lint"], desc: "Opinionated formatter. Handles formatting so ESLint handles logic.", alts: "Biome" },
	{ name: "Biome", layers: ["lint", "transpiler"], desc: "Rust-based linter + formatter. Fast, replaces ESLint + Prettier.", alts: "ESLint + Prettier" },
	{ name: "oxlint", layers: ["lint"], desc: "Rust-based linter. 50-100x faster than ESLint. Growing rule set.", alts: "ESLint, Biome" },

	// ORM / DB
	{ name: "Prisma", layers: ["orm"], desc: "Type-safe ORM. Declarative schema, auto-generated client, migrations.", alts: "Drizzle, Kysely" },
	{ name: "Drizzle", layers: ["orm"], desc: "TypeScript ORM that feels like SQL. Lightweight, no codegen.", alts: "Prisma, Kysely" },
	{ name: "Kysely", layers: ["orm"], desc: "Type-safe SQL query builder. You write SQL, it types it.", alts: "Drizzle, Knex" },
	{ name: "Knex", layers: ["orm"], desc: "SQL query builder. Mature. Powers Objection.js ORM.", alts: "Kysely, Drizzle" },
	{ name: "Mongoose", layers: ["orm"], desc: "MongoDB ODM. Schema modeling, validation, middleware. De facto for Mongo.", alts: "Prisma (Mongo)" },

	// Auth
	{ name: "Auth.js (NextAuth)", layers: ["auth"], desc: "Framework-agnostic auth. OAuth providers, JWT/session, database adapters.", alts: "Lucia, Clerk" },
	{ name: "Lucia", layers: ["auth"], desc: "Lightweight auth library. Session-based, framework-agnostic. No magic.", alts: "Auth.js" },
	{ name: "Clerk", layers: ["auth"], desc: "Managed auth service. Pre-built UI, user management, SSO. Drop-in.", alts: "Auth0, Auth.js" },
	{ name: "Auth0", layers: ["auth"], desc: "Enterprise auth platform. Universal login, MFA, RBAC. Paid SaaS.", alts: "Clerk, Supabase Auth" },
	{ name: "Supabase Auth", layers: ["auth"], desc: "Part of Supabase. Row-level security, social login, magic links.", alts: "Auth.js, Clerk" },
	{ name: "Passport.js", layers: ["auth"], desc: "Express middleware for auth. 500+ strategies. Mature but verbose.", alts: "Auth.js" },
	{ name: "better-auth", layers: ["auth"], desc: "Modern auth toolkit. Framework-agnostic, plugins, type-safe.", alts: "Auth.js, Lucia" },

	// Deploy
	{ name: "Vercel", layers: ["deploy"], desc: "Deploy from Git. Optimized for Next.js. Serverless functions, edge.", alts: "Netlify, Cloudflare" },
	{ name: "Netlify", layers: ["deploy"], desc: "Git-based deploy. Functions, forms, identity. Great for static + serverless.", alts: "Vercel" },
	{ name: "Cloudflare Workers", layers: ["deploy", "server"], desc: "Edge runtime. V8 isolates, KV/D1/R2 storage. Global by default.", alts: "Vercel Edge, Deno Deploy" },
	{ name: "Fly.io", layers: ["deploy"], desc: "Deploy Docker containers globally. Long-running processes, SQLite at edge.", alts: "Railway" },
	{ name: "Railway", layers: ["deploy"], desc: "Deploy anything from Git. Databases included. Simple PaaS.", alts: "Fly.io, Render" },
	{ name: "AWS Lambda", layers: ["deploy"], desc: "Serverless functions. Pay-per-invocation. Part of AWS ecosystem.", alts: "Cloudflare Workers" },
	{ name: "Docker + VPS", layers: ["deploy"], desc: "Full control. Run anywhere: DigitalOcean, Hetzner, Linode. DIY orchestration.", alts: "Railway, Fly.io" },
	{ name: "Deno Deploy", layers: ["deploy"], desc: "Global edge hosting for Deno. Zero config, Git deploy.", alts: "Cloudflare Workers" },

	// Monorepo
	{ name: "Turborepo", layers: ["monorepo"], desc: "By Vercel. Remote caching, task orchestration. Simple config.", alts: "Nx" },
	{ name: "Nx", layers: ["monorepo"], desc: "Full monorepo toolkit. Caching, dep graph, generators. More opinionated.", alts: "Turborepo" },
	{ name: "Lerna", layers: ["monorepo"], desc: "Original monorepo tool. Now maintained by Nx. Versioning + publishing.", alts: "Turborepo, changesets" },
	{ name: "changesets", layers: ["monorepo"], desc: "Version management + changelogs for monorepos. Often paired with pnpm.", alts: "Lerna" },

	// Miscellaneous
	{ name: "i18next", layers: ["misc"], desc: "Full i18n framework. Plurals, interpolation, namespaces. Framework adapters for React/Vue/Svelte.", alts: "FormatJS, Lingui" },
	{ name: "FormatJS (react-intl)", layers: ["misc"], desc: "ICU message format for React. By Yahoo/Meta. Standards-based i18n.", alts: "i18next, Lingui" },
	{ name: "Lingui", layers: ["misc"], desc: "Lightweight i18n with ICU syntax. Macro-based extraction. React/Vue.", alts: "i18next, FormatJS" },
	{ name: "date-fns", layers: ["misc"], desc: "Modular date utility library. Tree-shakeable, immutable, pure functions.", alts: "Day.js, Temporal" },
	{ name: "Day.js", layers: ["misc"], desc: "2KB Moment.js alternative. Same API, immutable. Plugin system.", alts: "date-fns, Luxon" },
	{ name: "Luxon", layers: ["misc"], desc: "Modern date/time library by Moment.js author. Immutable, timezone-aware, Intl-based.", alts: "date-fns, Day.js" },
	{ name: "Lodash", layers: ["misc"], desc: "Utility belt: deep clone, debounce, groupBy, merge. Still useful despite modern JS.", alts: "Radash, es-toolkit" },
	{ name: "Radash", layers: ["misc"], desc: "Modern Lodash alternative. TypeScript-first, tree-shakeable, no legacy baggage.", alts: "Lodash, es-toolkit" },
	{ name: "es-toolkit", layers: ["misc"], desc: "Lodash replacement by Toss. 2-3x faster, smaller bundles, TypeScript-native.", alts: "Lodash, Radash" },
	{ name: "Socket.IO", layers: ["misc"], desc: "Real-time bidirectional communication. WebSocket + fallbacks. Rooms, namespaces.", alts: "ws, Partykit" },
	{ name: "ws", layers: ["misc"], desc: "Simple, fast WebSocket implementation for Node. No bloat, no fallbacks.", alts: "Socket.IO" },
	{ name: "Partykit", layers: ["misc"], desc: "Real-time multiplayer infrastructure. Serverless WebSockets, state management.", alts: "Socket.IO" },
	{ name: "Sharp", layers: ["misc"], desc: "High-performance image processing for Node. Resize, convert, transform. libvips-based.", alts: "Jimp" },
	{ name: "Cheerio", layers: ["misc"], desc: "Server-side HTML parsing & manipulation. jQuery-like API. Great for scraping.", alts: "JSDOM" },
	{ name: "Puppeteer", layers: ["misc"], desc: "Headless Chrome automation by Google. Scraping, screenshots, PDF generation.", alts: "Playwright" },
	{ name: "Bull / BullMQ", layers: ["misc"], desc: "Redis-based job queue for Node. Priorities, retries, rate limiting, scheduling.", alts: "Agenda, pg-boss" },
	{ name: "Winston", layers: ["misc"], desc: "Versatile Node.js logger. Transports, levels, formatting. The most popular logger.", alts: "Pino" },
	{ name: "Pino", layers: ["misc"], desc: "Extremely fast Node.js logger. JSON output, low overhead. 5x faster than Winston.", alts: "Winston" },
	{ name: "dotenv", layers: ["misc"], desc: "Load .env files into process.env. Simple, ubiquitous. Often replaced by framework built-ins.", alts: "@t3-oss/env" },
	{ name: "nanoid", layers: ["misc"], desc: "Tiny, secure, URL-friendly unique ID generator. 130 bytes. Replaces UUID for most cases.", alts: "uuid, cuid2" },
	{ name: "uuid", layers: ["misc"], desc: "RFC-compliant UUID generation. v4 (random), v7 (time-sortable). The standard.", alts: "nanoid, cuid2" },
	{ name: "Marked", layers: ["misc"], desc: "Fast Markdown parser/compiler. Extensible, GFM support. Browser + Node.", alts: "markdown-it, remark" },
	{ name: "D3.js", layers: ["misc"], desc: "Data visualization powerhouse. binddata-to-DOM, SVG charts, maps, animations.", alts: "Chart.js, Recharts" },
	{ name: "Chart.js", layers: ["misc"], desc: "Simple, flexible charting. Canvas-based, responsive. Good enough for most dashboards.", alts: "Recharts, D3.js" },
	{ name: "Recharts", layers: ["misc"], desc: "React charting library built on D3. Declarative components. Popular in React apps.", alts: "Chart.js, Nivo" },
];

const URLS = {
	"Node.js": "https://nodejs.org",
	"Deno": "https://deno.com",
	"Bun": "https://bun.sh",
	"Browser": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
	"npm": "https://www.npmjs.com",
	"pnpm": "https://pnpm.io",
	"yarn": "https://yarnpkg.com",
	"TypeScript": "https://www.typescriptlang.org",
	"Flow": "https://flow.org",
	"JSDoc": "https://jsdoc.app",
	"Babel": "https://babeljs.io",
	"SWC": "https://swc.rs",
	"esbuild": "https://esbuild.github.io",
	"Vite": "https://vite.dev",
	"Webpack": "https://webpack.js.org",
	"Rollup": "https://rollupjs.org",
	"Parcel": "https://parceljs.org",
	"Turbopack": "https://turbo.build/pack",
	"Rspack": "https://rspack.dev",
	"React": "https://react.dev",
	"Vue": "https://vuejs.org",
	"Svelte": "https://svelte.dev",
	"Solid": "https://www.solidjs.com",
	"Angular": "https://angular.dev",
	"Preact": "https://preactjs.com",
	"Lit": "https://lit.dev",
	"htmx": "https://htmx.org",
	"Alpine.js": "https://alpinejs.dev",
	"Next.js": "https://nextjs.org",
	"Nuxt": "https://nuxt.com",
	"SvelteKit": "https://svelte.dev/docs/kit",
	"Remix": "https://remix.run",
	"Astro": "https://astro.build",
	"Qwik": "https://qwik.dev",
	"TanStack Start": "https://tanstack.com/start",
	"Express": "https://expressjs.com",
	"Fastify": "https://fastify.dev",
	"Hono": "https://hono.dev",
	"Koa": "https://koajs.com",
	"Elysia": "https://elysiajs.com",
	"H3": "https://h3.unjs.io",
	"Nest.js": "https://nestjs.com",
	"React Router": "https://reactrouter.com",
	"TanStack Router": "https://tanstack.com/router",
	"Vue Router": "https://router.vuejs.org",
	"Wouter": "https://github.com/molefrog/wouter",
	"fetch": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
	"tRPC": "https://trpc.io",
	"TanStack Query": "https://tanstack.com/query",
	"SWR": "https://swr.vercel.app",
	"Axios": "https://axios-http.com",
	"ky": "https://github.com/sindresorhus/ky",
	"OpenAPI / Swagger": "https://swagger.io/specification",
	"Orval": "https://orval.dev",
	"Apollo Client": "https://www.apollographql.com/docs/react",
	"Apollo Server": "https://www.apollographql.com/docs/apollo-server",
	"urql": "https://commerce.nearform.com/open-source/urql",
	"Relay": "https://relay.dev",
	"GraphQL Yoga": "https://the-guild.dev/graphql/yoga-server",
	"GraphQL Code Generator": "https://the-guild.dev/graphql/codegen",
	"gql.tada": "https://gql-tada.0no.co",
	"Pothos": "https://pothos-graphql.dev",
	"Redux / RTK": "https://redux-toolkit.js.org",
	"Zustand": "https://zustand.docs.pmnd.rs",
	"Jotai": "https://jotai.org",
	"Pinia": "https://pinia.vuejs.org",
	"MobX": "https://mobx.js.org",
	"XState": "https://xstate.js.org",
	"Valtio": "https://valtio.dev",
	"Signals": "https://github.com/tc39/proposal-signals",
	"Legend State": "https://legendapp.com/open-source/state",
	"nanostores": "https://github.com/nanostores/nanostores",
	"React Hook Form": "https://react-hook-form.com",
	"Formik": "https://formik.org",
	"TanStack Form": "https://tanstack.com/form",
	"Zod": "https://zod.dev",
	"Yup": "https://github.com/jquense/yup",
	"Valibot": "https://valibot.dev",
	"ArkType": "https://arktype.io",
	"Joi": "https://joi.dev",
	"VeeValidate": "https://vee-validate.logaretm.com",
	"FormKit": "https://formkit.com",
	"Superforms": "https://superforms.rocks",
	"Tailwind": "https://tailwindcss.com",
	"CSS Modules": "https://github.com/css-modules/css-modules",
	"Styled Components": "https://styled-components.com",
	"Emotion": "https://emotion.sh",
	"Sass / SCSS": "https://sass-lang.com",
	"PostCSS": "https://postcss.org",
	"UnoCSS": "https://unocss.dev",
	"Panda CSS": "https://panda-css.com",
	"vanilla-extract": "https://vanilla-extract.style",
	"StyleX": "https://stylexjs.com",
	"shadcn/ui": "https://ui.shadcn.com",
	"Radix": "https://www.radix-ui.com",
	"MUI": "https://mui.com",
	"Ant Design": "https://ant.design",
	"Headless UI": "https://headlessui.com",
	"Ark UI": "https://ark-ui.com",
	"DaisyUI": "https://daisyui.com",
	"Mantine": "https://mantine.dev",
	"PrimeVue": "https://primevue.org",
	"Vuetify": "https://vuetifyjs.com",
	"Vitest": "https://vitest.dev",
	"Jest": "https://jestjs.io",
	"Playwright": "https://playwright.dev",
	"Cypress": "https://www.cypress.io",
	"Testing Library": "https://testing-library.com",
	"MSW": "https://mswjs.io",
	"Storybook": "https://storybook.js.org",
	"ESLint": "https://eslint.org",
	"Prettier": "https://prettier.io",
	"Biome": "https://biomejs.dev",
	"oxlint": "https://oxc.rs/docs/guide/usage/linter",
	"Prisma": "https://www.prisma.io",
	"Drizzle": "https://orm.drizzle.team",
	"Kysely": "https://kysely.dev",
	"Knex": "https://knexjs.org",
	"Mongoose": "https://mongoosejs.com",
	"Auth.js (NextAuth)": "https://authjs.dev",
	"Lucia": "https://lucia-auth.com",
	"Clerk": "https://clerk.com",
	"Auth0": "https://auth0.com",
	"Supabase Auth": "https://supabase.com/docs/guides/auth",
	"Passport.js": "https://www.passportjs.org",
	"better-auth": "https://www.better-auth.com",
	"Vercel": "https://vercel.com",
	"Netlify": "https://www.netlify.com",
	"Cloudflare Workers": "https://workers.cloudflare.com",
	"Fly.io": "https://fly.io",
	"Railway": "https://railway.com",
	"AWS Lambda": "https://aws.amazon.com/lambda",
	"Docker + VPS": "https://docs.docker.com",
	"Deno Deploy": "https://deno.com/deploy",
	"Turborepo": "https://turbo.build/repo",
	"Nx": "https://nx.dev",
	"Lerna": "https://lerna.js.org",
	"changesets": "https://github.com/changesets/changesets",
	"i18next": "https://www.i18next.com",
	"FormatJS (react-intl)": "https://formatjs.io",
	"Lingui": "https://lingui.dev",
	"date-fns": "https://date-fns.org",
	"Day.js": "https://day.js.org",
	"Luxon": "https://moment.github.io/luxon",
	"Lodash": "https://lodash.com",
	"Radash": "https://radash-docs.vercel.app",
	"es-toolkit": "https://es-toolkit.slash.page",
	"Socket.IO": "https://socket.io",
	"ws": "https://github.com/websockets/ws",
	"Partykit": "https://www.partykit.io",
	"Sharp": "https://sharp.pixelplumbing.com",
	"Cheerio": "https://cheerio.js.org",
	"Puppeteer": "https://pptr.dev",
	"Bull / BullMQ": "https://bullmq.io",
	"Winston": "https://github.com/winstonjs/winston",
	"Pino": "https://getpino.io",
	"dotenv": "https://github.com/motdotla/dotenv",
	"nanoid": "https://github.com/ai/nanoid",
	"uuid": "https://github.com/uuidjs/uuid",
	"Marked": "https://marked.js.org",
	"D3.js": "https://d3js.org",
	"Chart.js": "https://www.chartjs.org",
	"Recharts": "https://recharts.org",
};

const CONFLICTS = [
	// Meta-framework requires its UI lib
	{ tool: "Next.js", requires: ["React"], msg: "Next.js is a React meta-framework" },
	{ tool: "Nuxt", requires: ["Vue"], msg: "Nuxt is a Vue meta-framework" },
	{ tool: "SvelteKit", requires: ["Svelte"], msg: "SvelteKit is a Svelte meta-framework" },
	{ tool: "Remix", requires: ["React"], msg: "Remix is a React meta-framework" },
	{ tool: "Qwik", requiresNone: true, msg: "Qwik has its own UI layer, doesn't pair with React/Vue/Svelte" },
	{ tool: "TanStack Start", requires: ["React"], msg: "TanStack Start is built on React" },

	// Router ↔ UI lib
	{ tool: "React Router", requires: ["React", "Preact"], msg: "React Router needs React (or Preact)" },
	{ tool: "TanStack Router", requires: ["React"], msg: "TanStack Router currently targets React" },
	{ tool: "Vue Router", requires: ["Vue"], msg: "Vue Router needs Vue" },
	{ tool: "Wouter", requires: ["React", "Preact"], msg: "Wouter needs React (or Preact)" },

	// State ↔ UI lib
	{ tool: "Pinia", requires: ["Vue"], msg: "Pinia is Vue's state manager" },
	{ tool: "Zustand", requires: ["React", "Preact"], msg: "Zustand is React-focused" },
	{ tool: "Jotai", requires: ["React", "Preact"], msg: "Jotai is React-focused" },
	{ tool: "Redux / RTK", requires: ["React", "Preact"], msg: "Redux is typically used with React" },
	{ tool: "MobX", requires: ["React", "Preact", "Vue", "Angular"], msg: "MobX needs a UI framework binding" },
	{ tool: "Valtio", requires: ["React", "Preact"], msg: "Valtio is React-focused" },
	{ tool: "Legend State", requires: ["React", "Preact"], msg: "Legend State is React-focused" },

	// Forms ↔ UI lib
	{ tool: "React Hook Form", requires: ["React", "Preact"], msg: "React Hook Form needs React" },
	{ tool: "Formik", requires: ["React", "Preact"], msg: "Formik needs React" },
	{ tool: "VeeValidate", requires: ["Vue"], msg: "VeeValidate needs Vue" },
	{ tool: "FormKit", requires: ["Vue"], msg: "FormKit needs Vue" },
	{ tool: "Superforms", requires: ["Svelte"], msg: "Superforms needs SvelteKit" },

	// Component libs ↔ UI lib
	{ tool: "shadcn/ui", requires: ["React"], msg: "shadcn/ui is built for React" },
	{ tool: "Radix", requires: ["React"], msg: "Radix targets React" },
	{ tool: "MUI", requires: ["React"], msg: "MUI targets React" },
	{ tool: "Ant Design", requires: ["React"], msg: "Ant Design targets React" },
	{ tool: "Mantine", requires: ["React"], msg: "Mantine targets React" },
	{ tool: "PrimeVue", requires: ["Vue"], msg: "PrimeVue needs Vue" },
	{ tool: "Vuetify", requires: ["Vue"], msg: "Vuetify needs Vue" },
	{ tool: "DaisyUI", requires: ["Tailwind"], msg: "DaisyUI is a Tailwind plugin" },
	{ tool: "Recharts", requires: ["React"], msg: "Recharts is React-only" },

	// Styling ↔ UI lib
	{ tool: "Styled Components", requires: ["React", "Preact"], msg: "Styled Components is React-focused" },
	{ tool: "Emotion", requires: ["React", "Preact"], msg: "Emotion is React-focused" },
	{ tool: "StyleX", requires: ["React"], msg: "StyleX is built for React" },

	// Apollo
	{ tool: "Apollo Client", requires: ["React", "Vue", "Svelte", "Angular"], msg: "Apollo Client needs a UI framework" },
	{ tool: "Apollo Server", requiresAny: ["Express", "Fastify", "Koa", "Hono", "H3", "Next.js", "Nuxt"], msg: "Apollo Server needs a Node.js server or meta-framework" },

	// GraphQL codegen ↔ GraphQL
	{ tool: "GraphQL Code Generator", requiresAny: ["Apollo Client", "urql", "Relay"], msg: "Codegen needs a GraphQL client" },
	{ tool: "gql.tada", requiresAny: ["Apollo Client", "urql"], msg: "gql.tada needs a GraphQL client" },
	{ tool: "Pothos", requiresAny: ["Apollo Server", "GraphQL Yoga"], msg: "Pothos needs a GraphQL server" },

	// Data fetching ↔ UI lib
	{ tool: "SWR", requires: ["React", "Preact"], msg: "SWR is React-only" },
	{ tool: "TanStack Form", requires: ["React", "Vue", "Solid", "Angular"], msg: "TanStack Form needs a UI framework" },

	// Bundler overlap warnings
	{ tool: "Turbopack", warns: ["Vite", "Webpack", "Parcel", "Rspack"], msg: "Turbopack replaces other bundlers when using Next.js" },

	// Elysia ↔ Bun
	{ tool: "Elysia", requires: ["Bun"], msg: "Elysia is Bun-only" },

	// Storybook
	{ tool: "Storybook", requires: ["React", "Vue", "Svelte", "Angular", "Lit", "Preact", "Solid"], msg: "Storybook needs a UI framework" },

	// Auth
	{ tool: "Auth.js (NextAuth)", requiresAny: ["Next.js", "Nuxt", "SvelteKit", "Remix", "Express", "Fastify", "Hono"], msg: "Auth.js needs a server/meta-framework" },
	{ tool: "Passport.js", requiresAny: ["Express", "Fastify", "Koa", "Nest.js"], msg: "Passport.js needs an Express-like server" },
	{ tool: "Supabase Auth", requiresNone: true, msg: "Supabase Auth is a managed service, no server framework needed" },
];

const NOTES = {
	runtime: "Node.js is the safe default. Bun is faster but younger. Deno is great for new projects that want security + built-in TS.",
	pkgmgr: "pnpm for monorepos and disk efficiency. npm if you want zero setup. yarn if your team already uses it.",
	types: "TypeScript is the industry standard. JSDoc is a no-build-step alternative if you only want editor hints.",
	transpiler: "Usually chosen for you by your bundler/meta-framework. SWC (Next.js) and esbuild (Vite) are the fast defaults.",
	bundler: "Vite is the modern default. Webpack if you need deep plugin compatibility. Meta-frameworks include their own bundler.",
	ui: "React has the largest ecosystem. Vue is gentler to learn. Svelte compiles away the framework. htmx if you want server-rendered HTML.",
	meta: "Pick based on your UI lib: Next.js (React), Nuxt (Vue), SvelteKit (Svelte). Astro for content sites with any UI lib.",
	server: "Express is battle-tested. Hono is the modern pick (runs everywhere). Fastify for performance. Skip if using a meta-framework with API routes.",
	routing: "Meta-frameworks include routing. Only needed for SPAs: React Router (standard) or TanStack Router (type-safe).",
	api: "fetch is built-in and sufficient for most cases. TanStack Query adds caching/refetching on top. tRPC for end-to-end type safety without GraphQL.",
	graphql: "Apollo is the full-featured choice. urql is lighter. gql.tada or Codegen for type safety. Pothos for code-first schemas.",
	state: "Zustand is the easiest React state lib. Redux/RTK for complex apps with devtools needs. Jotai for atomic state. Skip if TanStack Query handles your server state.",
	forms: "React Hook Form + Zod is the dominant React combo. Zod alone works for any validation. VeeValidate for Vue, Superforms for SvelteKit.",
	styling: "Tailwind is dominant. CSS Modules for zero-runtime scoped CSS. Styled Components / Emotion for CSS-in-JS. Panda CSS for zero-runtime CSS-in-JS.",
	components: "shadcn/ui (copy-paste, Tailwind) is the React default. Radix/Headless UI for unstyled accessible primitives. MUI for Material Design.",
	testing: "Vitest + Testing Library for unit/integration. Playwright for E2E. MSW for API mocking. Storybook for component development.",
	lint: "ESLint + Prettier is the proven combo. Biome is the fast all-in-one replacement. oxlint for speed if you don't need every rule.",
	orm: "Prisma for schema-first DX. Drizzle if you want to think in SQL. Kysely for a pure query builder. Mongoose for MongoDB.",
	auth: "Auth.js for self-hosted OAuth. Clerk for managed auth with UI. Lucia for lightweight session-based. better-auth for modern self-hosted.",
	deploy: "Vercel for Next.js. Netlify for static + serverless. Cloudflare Workers for edge. Fly.io / Railway for containers. Docker + VPS for full control.",
	monorepo: "Turborepo for simple task orchestration + caching. Nx for large orgs wanting generators and dep graph. changesets for versioning.",
	misc: "Pick as needed. date-fns or Day.js for dates. Lodash/es-toolkit for utilities. i18next for i18n. Pino for fast logging.",
};

// State
const selections = {};
let expandedCats = new Set(["runtime", "ui", "meta"]);
let focusedTool = null;
let searchQuery = "";

function getSelectedNames() {
	const names = new Set();
	for (const items of Object.values(selections)) {
		for (const name of items) names.add(name);
	}
	return names;
}

function isToolSelectedAnywhere(toolName) {
	for (const items of Object.values(selections)) {
		if (items.has(toolName)) return true;
	}
	return false;
}

function toggleSelection(catId, toolName) {
	if (!selections[catId]) selections[catId] = new Set();

	if (selections[catId].has(toolName)) {
		selections[catId].delete(toolName);
		// Also remove from all other categories this tool spans
		const tool = TOOLS.find(t => t.name === toolName);
		if (tool) {
			for (const layer of tool.layers) {
				if (selections[layer]) selections[layer].delete(toolName);
			}
		}
	} else {
		selections[catId].add(toolName);
		// Auto-select in other categories this tool spans
		const tool = TOOLS.find(t => t.name === toolName);
		if (tool) {
			for (const layer of tool.layers) {
				if (!selections[layer]) selections[layer] = new Set();
				selections[layer].add(toolName);
			}
		}
	}

	render();
}

function toggleCategory(catId) {
	if (expandedCats.has(catId)) expandedCats.delete(catId);
	else expandedCats.add(catId);
	render();
}

function setFocus(toolName) {
	focusedTool = focusedTool === toolName ? null : toolName;
	render();
}

function clearAll() {
	for (const key of Object.keys(selections)) selections[key] = new Set();
	focusedTool = null;
	render();
}

function copyStack() {
	const lines = [];
	for (const cat of CATEGORIES) {
		const catSel = selections[cat.id];
		if (!catSel || catSel.size === 0) continue;
		lines.push(`${cat.name}: ${[...catSel].join(', ')}`);
	}
	const text = lines.join('\n');
	navigator.clipboard.writeText(text).then(() => {
		const btn = document.querySelector('.stack-copy');
		const original = btn.textContent;
		btn.textContent = 'copied!';
		setTimeout(() => { btn.textContent = original; }, 1500);
	});
}

function handleSearch(query) {
	searchQuery = query.toLowerCase().trim();
	// Auto-expand categories that have matching tools
	if (searchQuery) {
		for (const cat of CATEGORIES) {
			const tools = TOOLS.filter(t => t.layers.includes(cat.id));
			if (tools.some(t => t.name.toLowerCase().includes(searchQuery) || t.desc.toLowerCase().includes(searchQuery))) {
				expandedCats.add(cat.id);
			}
		}
	}
	render();
}

function getWarnings() {
	const selected = getSelectedNames();
	if (selected.size === 0) return [];
	const warnings = [];
	const seen = new Set();

	for (const rule of CONFLICTS) {
		if (!selected.has(rule.tool)) continue;

		if (rule.requires) {
			const met = rule.requires.some(dep => selected.has(dep));
			if (!met) {
				const key = `req:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "missing", needs: rule.requires });
				}
			}
		}

		if (rule.requiresAny) {
			const met = rule.requiresAny.some(dep => selected.has(dep));
			if (!met) {
				const key = `reqany:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "missing", needs: rule.requiresAny });
				}
			}
		}

		if (rule.warns) {
			for (const other of rule.warns) {
				if (selected.has(other)) {
					const key = `warn:${rule.tool}:${other}`;
					if (!seen.has(key)) {
						seen.add(key);
						warnings.push({ tool: rule.tool, msg: rule.msg, type: "overlap" });
					}
				}
			}
		}
	}

	return warnings;
}

function render() {
	const catsEl = document.getElementById("categories");
	const selectedNames = getSelectedNames();

	let html = "";
	for (const cat of CATEGORIES) {
		const tools = TOOLS.filter(t => t.layers.includes(cat.id));
		const filteredTools = searchQuery
			? tools.filter(t => t.name.toLowerCase().includes(searchQuery) || t.desc.toLowerCase().includes(searchQuery) || t.layers.some(l => l.includes(searchQuery)))
			: tools;

		if (searchQuery && filteredTools.length === 0) continue;

		const isOpen = expandedCats.has(cat.id);
		const catSelections = selections[cat.id] || new Set();
		const hasSel = catSelections.size > 0;
		const isOverlap = (t) => t.layers.length > 1;
		const isCrossHighlight = (t) => {
			if (catSelections.has(t.name)) return false;
			return isToolSelectedAnywhere(t.name);
		};

		html += `<div class="category ${isOpen ? "open" : ""} ${hasSel ? "has-selection" : ""}">`;
		html += `<div class="cat-header" onclick="toggleCategory('${cat.id}')">`;
		html += `<span class="cat-arrow">&#9654;</span>`;
		html += `<span class="cat-name">${cat.name}</span>`;
		html += `<span class="cat-desc">${cat.desc}</span>`;
		html += `<span class="cat-count">${catSelections.size}</span>`;
		html += `</div>`;

		html += `<div class="cat-body">`;
		const note = NOTES[cat.id];
		if (note) html += `<div class="cat-note">${note}</div>`;
		html += `<div class="cat-items">`;
		for (const tool of filteredTools) {
			const selected = catSelections.has(tool.name);
			const cross = isCrossHighlight(tool);
			const overlap = isOverlap(tool);
			const cls = ["pill"];
			if (selected) cls.push("selected");
			if (cross) cls.push("cross-highlight");

			html += `<span class="${cls.join(" ")}" onclick="event.stopPropagation(); toggleSelection('${cat.id}', '${tool.name.replace(/'/g, "\\'")}')" oncontextmenu="event.preventDefault(); event.stopPropagation(); setFocus('${tool.name.replace(/'/g, "\\'")}')" title="Right-click for details">`;
			html += tool.name;
			if (overlap) html += `<span class="overlap-dot"></span>`;
			html += `</span>`;
		}
		html += `</div>`;

		// Detail pane for focused tool
		if (focusedTool) {
			const ft = filteredTools.find(t => t.name === focusedTool);
			if (ft) {
				const layerNames = ft.layers.map(lid => CATEGORIES.find(c => c.id === lid)?.name || lid);
				html += `<div class="detail-pane open">`;
				html += `<div class="d-name">${ft.name}</div>`;
				html += `<div class="d-desc">${ft.desc}</div>`;
				if (ft.layers.length > 1) {
					html += `<div class="d-row"><span class="d-label">Layers</span><div class="d-chips">${layerNames.map(n => `<span class="d-chip">${n}</span>`).join("")}</div></div>`;
				}
				if (ft.alts) {
					html += `<div class="d-row"><span class="d-label">Alts</span><span class="d-alts">${ft.alts}</span></div>`;
				}
				const url = URLS[ft.name];
				if (url) {
					html += `<div class="d-row" style="margin-top:6px"><a class="d-link" href="${url}" target="_blank" rel="noopener">${url.replace(/^https?:\/\/(www\.)?/, '')} &#x2197;</a></div>`;
				}
				html += `</div>`;
			}
		}

		html += `</div></div>`;
	}

	catsEl.innerHTML = html;

	// Stack summary
	const summaryEl = document.getElementById("stack-summary");
	const stackItemsEl = document.getElementById("stack-items");
	const stackCountEl = document.getElementById("stack-count");

	const allSelected = [];
	for (const cat of CATEGORIES) {
		const catSel = selections[cat.id] || new Set();
		for (const name of catSel) {
			allSelected.push({ name, catId: cat.id, catName: cat.name });
		}
	}

	if (allSelected.length > 0) {
		summaryEl.classList.add("visible");
		const uniqueTools = new Set(allSelected.map(i => i.name));
		stackCountEl.textContent = `${uniqueTools.size} tool${uniqueTools.size > 1 ? "s" : ""} across ${allSelected.length} layer${allSelected.length > 1 ? "s" : ""}`;
		stackItemsEl.innerHTML = allSelected.map(item =>
			`<span class="stack-chip sc-${item.catId}">` +
			`<span class="sc-label">${item.catName}</span> ${item.name}` +
			`<span class="sc-remove" onclick="removeFromStackCat('${item.catId}', '${item.name.replace(/'/g, "\\'")}')">&times;</span>` +
			`</span>`
		).join("");
	} else {
		summaryEl.classList.remove("visible");
	}

	const warningsEl = document.getElementById("stack-warnings");
	const warnings = getWarnings();
	if (warnings.length > 0) {
		warningsEl.innerHTML = warnings.map(w =>
			`<div class="stack-warning"><span class="sw-icon">&#9888;</span> <strong>${w.tool}</strong>: ${w.msg}</div>`
		).join("");
		warningsEl.style.display = "";
	} else {
		warningsEl.innerHTML = "";
		warningsEl.style.display = "none";
	}

	requestAnimationFrame(() => {
		const isVisible = summaryEl.classList.contains('visible');
		document.querySelector('.app').style.paddingBottom = isVisible ? (summaryEl.offsetHeight + 24) + 'px' : '';
	});
}

function removeFromStackCat(catId, toolName) {
	if (selections[catId]) selections[catId].delete(toolName);
	render();
}

function removeFromStack(toolName) {
	for (const key of Object.keys(selections)) {
		selections[key].delete(toolName);
	}
	render();
}

const appEl = document.querySelector('.app');
const summaryObserver = new ResizeObserver(entries => {
	for (const entry of entries) {
		const summaryEl = entry.target;
		const isVisible = summaryEl.classList.contains('visible');
		appEl.style.paddingBottom = isVisible ? (summaryEl.offsetHeight + 24) + 'px' : '';
	}
});
summaryObserver.observe(document.getElementById('stack-summary'));

render();
