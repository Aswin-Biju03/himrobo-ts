import fs from 'node:fs';
import path from 'node:path';

const htmlPath = path.resolve('content/index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const CSS_RULES = `    <style id="him-services-style">
        /* Native Smooth Scrolling (Zero External Libraries) */
        html {
            scroll-behavior: smooth !important;
        }

        @media (prefers-reduced-motion: reduce) {
            html {
                scroll-behavior: auto !important;
            }
        }

        /* --- HIM Robotics: Separate Services Cards & Fly-In Animation --- */
        .him-services-deck-wrap {
            position: relative !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 14px !important;
            width: 100% !important;
            max-width: 480px !important;
            margin-bottom: 32px !important;
            justify-self: end !important;
            grid-column: 1 / -1 !important;
            z-index: 10 !important;
            opacity: 0;
            transform: translate3d(80px, 0, 0);
            transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) !important;
            will-change: transform, opacity;
        }

        .him-services-deck-wrap.him-in-view {
            opacity: 1 !important;
            transform: translate3d(0, 0, 0) !important;
        }

        /* 4 Interactive Service Tabs (top of cards) */
        .him-tabs-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
            width: 100% !important;
        }

        .him-tab-btn {
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
            padding: 8px 12px !important;
            border-radius: 10px !important;
            font-size: 12px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
            text-align: left !important;
            border: 1px solid rgba(0, 0, 0, 0.08) !important;
            background: rgba(255, 255, 255, 0.85) !important;
            backdrop-filter: blur(12px) !important;
            -webkit-backdrop-filter: blur(12px) !important;
            color: #3f3f46 !important;
            outline: none !important;
        }

        .him-tab-btn:hover {
            background: #ffffff !important;
            color: #e05c00 !important;
            border-color: #e05c00 !important;
            box-shadow: 0 2px 10px rgba(224, 92, 0, 0.18) !important;
            transform: translateY(-1px) !important;
        }

        .him-tab-btn.active {
            background: linear-gradient(135deg, #e05c00 0%, #ff7315 100%) !important;
            color: #ffffff !important;
            border-color: #e05c00 !important;
            box-shadow: 0 4px 14px rgba(224, 92, 0, 0.4) !important;
            transform: translateY(-2px) scale(1.02) !important;
        }

        .him-tab-num {
            font-size: 11px !important;
            font-weight: 800 !important;
            letter-spacing: 0.04em !important;
            opacity: 0.9 !important;
        }

        .him-tab-title {
            flex: 1 !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            font-size: 11.5px !important;
        }

        /* Cards Stack Deck Area */
        .him-cards-deck {
            position: relative !important;
            display: grid !important;
            grid-template-areas: "card" !important;
            width: 100% !important;
            min-height: 290px !important;
            perspective: 1200px !important;
        }

        /* Individual Separate Service Card */
        .him-service-card {
            grid-area: card !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 14px !important;
            background: rgba(255, 255, 255, 0.98) !important;
            backdrop-filter: blur(24px) !important;
            -webkit-backdrop-filter: blur(24px) !important;
            border: 1.5px solid rgba(224, 92, 0, 0.35) !important;
            border-top: 4.5px solid #e05c00 !important;
            border-radius: 20px !important;
            box-shadow: 0 24px 50px -10px rgba(0, 0, 0, 0.2), 0 0 32px rgba(224, 92, 0, 0.14) !important;
            padding: 24px 28px !important;
            will-change: transform, opacity;
            transform-origin: center right !important;
        }

        /* ========================================================
           SEPARATE CARDS ANIMATE FROM SIDE ONE BY ONE ON SCROLL
           ======================================================== */

        /* Active Card: Slid into place from side, fully visible & interactive */
        .him-service-card.is-active {
            transform: translate3d(0, 0, 0) scale(1) !important;
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
            z-index: 10 !important;
            transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                        opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                        box-shadow 0.3s ease !important;
        }

        /* Next Cards (upcoming): waiting to the side (off to the right) */
        .him-service-card.is-next {
            transform: translate3d(120%, 0, 0) scale(0.95) !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
            z-index: 15 !important;
            transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                        opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        /* Previous Cards (scrolled past): recessed back into a neat stack */
        .him-service-card.is-prev {
            transform: translate3d(-24px, -12px, 0) scale(0.95) !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
            z-index: 2 !important;
            transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                        opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        /* Card Header */
        .him-card-header {
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding-bottom: 10px !important;
            border-bottom: 1px solid rgba(0, 0, 0, 0.07) !important;
        }

        .him-live-dot {
            width: 8px !important;
            height: 8px !important;
            background-color: #e05c00 !important;
            border-radius: 999px !important;
            display: inline-block !important;
            box-shadow: 0 0 10px #e05c00 !important;
            animation: himDotPulse 1.6s infinite ease-in-out !important;
        }

        @keyframes himDotPulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.45); opacity: 0.45; }
        }

        .him-badge-text {
            font-size: 11px !important;
            font-weight: 800 !important;
            letter-spacing: 0.08em !important;
            text-transform: uppercase !important;
            color: #e05c00 !important;
        }

        .him-step-badge {
            font-size: 11px !important;
            font-weight: 700 !important;
            letter-spacing: 0.06em !important;
            color: #71717a !important;
            background: rgba(0, 0, 0, 0.04) !important;
            padding: 3px 10px !important;
            border-radius: 999px !important;
            border: 1px solid rgba(0, 0, 0, 0.06) !important;
        }

        /* Card Title */
        .him-card-title,
        .him-card-title.text-heading-4 {
            font-size: 1.85rem !important;
            font-weight: 800 !important;
            line-height: 1.25 !important;
            color: #111827 !important;
            letter-spacing: -0.025em !important;
            margin: 0 !important;
        }

        /* Card Description */
        .him-card-desc,
        .him-card-desc p,
        .him-card-desc.text-paragraph-medium,
        .him-card-desc.text-paragraph-medium p,
        .him-card-desc * {
            font-size: 1.22rem !important;
            line-height: 1.72 !important;
            color: #374151 !important;
            font-weight: 450 !important;
            flex: 1 !important;
            margin: 0 !important;
        }

        /* Card Footer */
        .him-card-footer {
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding-top: 8px !important;
            margin-top: auto !important;
        }

        /* Mini dots inside card */
        .him-card-dots {
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
        }

        .him-card-dot {
            width: 8px !important;
            height: 8px !important;
            border-radius: 999px !important;
            background: #d4d4d8 !important;
            transition: all 0.3s ease !important;
        }

        .him-card-dot.active {
            width: 24px !important;
            background: #e05c00 !important;
            box-shadow: 0 0 10px rgba(224, 92, 0, 0.4) !important;
        }

        /* Detail Button inside each card */
        .him-detail-btn {
            display: inline-flex !important;
            align-items: center !important;
            gap: 8px !important;
            padding: 8px 16px !important;
            border-radius: 999px !important;
            border: none !important;
            background: linear-gradient(135deg, #e05c00 0%, #ff7315 100%) !important;
            color: #fff !important;
            cursor: pointer !important;
            box-shadow: 0 4px 16px rgba(224, 92, 0, 0.38) !important;
            font-size: 12px !important;
            font-weight: 700 !important;
            letter-spacing: 0.02em !important;
            transition: all 0.2s ease !important;
        }

        .him-detail-btn:hover {
            transform: translateY(-2px) scale(1.02) !important;
            box-shadow: 0 6px 20px rgba(224, 92, 0, 0.5) !important;
        }

        /* --- HIM Robotics: Center Header Navbar --- */
        header.z-header {
            align-items: center !important;
        }

        .him-navbar {
            display: inline-flex !important;
            align-items: center !important;
            background: rgba(255, 255, 255, 0.88) !important;
            backdrop-filter: blur(18px) saturate(180%) !important;
            -webkit-backdrop-filter: blur(18px) saturate(180%) !important;
            border: 1px solid rgba(0, 0, 0, 0.08) !important;
            border-radius: 9999px !important;
            padding: 5px 8px !important;
            box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.04) !important;
            pointer-events: auto !important;
            z-index: 50 !important;
            margin: 0 auto !important;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        .him-navbar:hover {
            background: rgba(255, 255, 255, 0.96) !important;
            border-color: rgba(224, 92, 0, 0.25) !important;
            box-shadow: 0 8px 30px -4px rgba(0, 0, 0, 0.12), 0 0 15px rgba(224, 92, 0, 0.08) !important;
        }

        .him-nav-list {
            display: flex !important;
            align-items: center !important;
            list-style: none !important;
            padding: 0 !important;
            margin: 0 !important;
            gap: 4px !important;
        }

        .him-nav-list li {
            list-style: none !important;
            padding: 0 !important;
            margin: 0 !important;
            display: flex !important;
            align-items: center !important;
        }

        .him-nav-link {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 7px 18px !important;
            border-radius: 9999px !important;
            font-size: 13.5px !important;
            font-weight: 600 !important;
            line-height: 1.2 !important;
            letter-spacing: -0.01em !important;
            color: #4b5563 !important;
            text-decoration: none !important;
            cursor: pointer !important;
            transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
            position: relative !important;
            user-select: none !important;
            white-space: nowrap !important;
        }

        .him-nav-link:hover {
            color: #e05c00 !important;
            background: rgba(224, 92, 0, 0.08) !important;
        }

        .him-nav-link.active {
            color: #ffffff !important;
            background: #061a1e !important;
            box-shadow: 0 2px 10px rgba(6, 26, 30, 0.28) !important;
        }

        .him-nav-link.active:hover {
            color: #ffffff !important;
            background: #e05c00 !important;
            box-shadow: 0 3px 12px rgba(224, 92, 0, 0.35) !important;
        }

        section#about,
        section#services,
        section#case-studies,
        section#careers {
            scroll-margin-top: 0px !important;
        }

        @media (max-width: 820px) {
            .him-navbar {
                display: none !important;
            }
        }
    </style>\n`;

// 1. Update styleBlock in head
if (html.includes('id="him-services-style"')) {
  html = html.replace(/<style id="him-services-style">[\s\S]*?<\/style>/, CSS_RULES.trim());
} else {
  html = html.replace('</head>', `${CSS_RULES}</head>`);
}

// 1.5 Enhance SEO: title, canonical, robots, og:url, and Schema.org JSON-LD
const SEO_TITLE = '<title>HIM Robotics - Intelligent Autonomous Solutions & AI Engineering</title>';
html = html.replace(/<title>.*?<\/title>/, SEO_TITLE);

// Preload primary 3D robotics arm model for immediate background fetch
const MODEL_PRELOAD = '    <link rel="preload" href="/models/arm.glb" as="fetch" crossorigin="anonymous" />';
if (!html.includes('href="/models/arm.glb"')) {
  html = html.replace('<link rel="stylesheet"', `${MODEL_PRELOAD}\n    <link rel="stylesheet"`);
}

const SEO_META = `    <link rel="canonical" href="https://himrobo.com/" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta property="og:url" content="https://himrobo.com/" />`;

if (!html.includes('rel="canonical"')) {
  html = html.replace('<meta name="description"', `${SEO_META}\n    <meta name="description"`);
}

const JSON_LD = `    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://himrobo.com/#organization",
          "name": "HIM Robotics",
          "url": "https://himrobo.com",
          "logo": "https://himrobo.com/favicon.svg",
          "description": "HIM Robotics provides expert technology solutions aiming to improve engineering productivity and reduce product cost.",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-8975758372",
            "contactType": "sales",
            "email": "sales@himrobo.com",
            "areaServed": ["IN", "EU", "US"],
            "availableLanguage": "English"
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Pune",
            "addressCountry": "IN"
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://himrobo.com/#website",
          "url": "https://himrobo.com",
          "name": "HIM Robotics",
          "publisher": {
            "@id": "https://himrobo.com/#organization"
          }
        }
      ]
    }
    </script>`;

if (!html.includes('application/ld+json')) {
  html = html.replace('</head>', `${JSON_LD}\n</head>`);
}

// Ensure og:image and twitter:image use absolute URLs (critical for Discord/WhatsApp/Slack link previews)
html = html.replace(/content="\/images\/share-image\.png"/g, 'content="https://himrobotics.vercel.app/images/share-image.png"');
html = html.replace(/content="Home"/g, 'content="HIM Robotics - Intelligent Autonomous Solutions"');

// 2. Replace single card with the 4 Separate Cards Deck in HTML
const deckHTML = `<div aria-live="polite"
    class="him-services-deck-wrap tablet:max-w-100 col-span-full flex w-full flex-col gap-4 justify-self-end him-in-view">
    <!-- Top 4 interactive tabs -->
    <div class="him-tabs-grid" role="tablist" aria-label="Services Navigation">
        <button type="button" role="tab" aria-selected="true" class="him-tab-btn active" title="Consulting" data-tab="0">
            <span class="him-tab-num">01</span><span class="him-tab-title">Consulting</span>
        </button>
        <button type="button" role="tab" aria-selected="false" class="him-tab-btn" title="Tech Solutions" data-tab="1">
            <span class="him-tab-num">02</span><span class="him-tab-title">Tech Solutions</span>
        </button>
        <button type="button" role="tab" aria-selected="false" class="him-tab-btn" title="Recommender" data-tab="2">
            <span class="him-tab-num">03</span><span class="him-tab-title">Recommender</span>
        </button>
        <button type="button" role="tab" aria-selected="false" class="him-tab-btn" title="Labs / Research" data-tab="3">
            <span class="him-tab-num">04</span><span class="him-tab-title">Labs / Research</span>
        </button>
    </div>

    <!-- Cards Deck: 4 Separate Physical Cards -->
    <div class="him-cards-deck">
        <!-- Card 01 -->
        <div class="him-service-card is-active" data-card-index="0" data-is-active="true">
            <div class="him-card-header">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="him-live-dot"></span>
                    <span class="him-badge-text">01 • Consulting</span>
                </div>
                <span class="him-step-badge">01 / 04</span>
            </div>
            <h3 class="him-card-title text-heading-4">Knowledge based consulting</h3>
            <div class="him-card-desc text-paragraph-medium">
                <p>Design and manufacturing intelligence: product improvements that reduce part
                    count and cost, engineering problem solving through analysis, optimum part
                    handling solutions, and automation with PLCs, sensors and actuators.</p>
            </div>
            <div class="him-card-footer">
                <div class="him-card-dots">
                    <span class="him-card-dot active"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                </div>
                <button type="button" class="him-detail-btn" data-him-detail="0" aria-label="Explore Specs for Knowledge based consulting" title="Explore Specs">
                    <span>Explore Specs</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Card 02 -->
        <div class="him-service-card is-next" data-card-index="1" data-is-active="false">
            <div class="him-card-header">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="him-live-dot"></span>
                    <span class="him-badge-text">02 • Tech Solutions</span>
                </div>
                <span class="him-step-badge">02 / 04</span>
            </div>
            <h3 class="him-card-title text-heading-4">Technology Solutions</h3>
            <div class="him-card-desc text-paragraph-medium">
                <p>Robotics and Internet of Things: industrial, commercial and defence / nuclear
                    applications, sensor selection with circuitry for data capture, and data
                    analytics from transformation to machine-learning insight.</p>
            </div>
            <div class="him-card-footer">
                <div class="him-card-dots">
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot active"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                </div>
                <button type="button" class="him-detail-btn" data-him-detail="1" aria-label="Explore Specs for Technology Solutions" title="Explore Specs">
                    <span>Explore Specs</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Card 03 -->
        <div class="him-service-card is-next" data-card-index="2" data-is-active="false">
            <div class="him-card-header">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="him-live-dot"></span>
                    <span class="him-badge-text">03 • Recommender</span>
                </div>
                <span class="him-step-badge">03 / 04</span>
            </div>
            <h3 class="him-card-title text-heading-4">Recommender Systems</h3>
            <div class="him-card-desc text-paragraph-medium">
                <p>Manufacturing and assembly risk prediction, engineering de-skilling to reduce
                    human error, and anomaly detection with actionable early warning of
                    failures.</p>
            </div>
            <div class="him-card-footer">
                <div class="him-card-dots">
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot active"></span>
                    <span class="him-card-dot"></span>
                </div>
                <button type="button" class="him-detail-btn" data-him-detail="2" aria-label="Explore Specs for Recommender Systems" title="Explore Specs">
                    <span>Explore Specs</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Card 04 -->
        <div class="him-service-card is-next" data-card-index="3" data-is-active="false">
            <div class="him-card-header">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="him-live-dot"></span>
                    <span class="him-badge-text">04 • Labs / Research</span>
                </div>
                <span class="him-step-badge">04 / 04</span>
            </div>
            <h3 class="him-card-title text-heading-4">Labs / Research</h3>
            <div class="him-card-desc text-paragraph-medium">
                <p>Gesture recognition for intuitive interfaces, visual inspection with camera,
                    laser and IR sensors, and custom AI that combines sensors and data into
                    adaptive systems.</p>
            </div>
            <div class="him-card-footer">
                <div class="him-card-dots">
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot"></span>
                    <span class="him-card-dot active"></span>
                </div>
                <button type="button" class="him-detail-btn" data-him-detail="3" aria-label="Explore Specs for Labs / Research" title="Explore Specs">
                    <span>Explore Specs</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                </button>
            </div>
        </div>
    </div>
</div>`;

// Replace whatever is currently in content/index.html between aria-live="polite" and the closing tag
const oldCardRegex = /<div aria-live="polite"\s+class="(?:him-services-card|him-services-deck-wrap)[\s\S]*?<\/div>\s*<\/div>\s*(?:<\/div>\s*)?(?=<ul|<\/div>\s*<\/div>\s*<\/section>)/;
if (oldCardRegex.test(html)) {
  html = html.replace(oldCardRegex, deckHTML);
} else {
  // Fallback: replace from <div aria-live="polite" up to the specs button / ul
  const start = html.indexOf('<div aria-live="polite"');
  if (start !== -1) {
    const endMarker = '</button>\n                        </div>';
    const end = html.indexOf(endMarker, start);
    if (end !== -1) {
      html = html.substring(0, start) + deckHTML + html.substring(end + endMarker.length);
    }
  }
}

// Also remove old CarouselDots <ul> if still directly after
html = html.replace(/<ul class="flex gap-0\.75">[\s\S]*?<\/ul>\s*(?:<button data-him-detail="true"[\s\S]*?<\/button>\s*<\/div>)?/, '');

// 3. Ensure Section IDs for navigation anchor links
if (!html.includes('id="about"')) {
  html = html.replace(
    /<section class="layout-grid laptop:grid-rows-\[auto_1fr\] py-\(--spacer-medium\)">\s*<h2 class="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175"><span\s*class="tablet:gap-0\.75 laptop:gap-1\.25 flex flex-col gap-0\.5"><span\s*class="flex flex-wrap gap-\[inherit\]"><span\s*class="grid-pile-inline h-\(--tag-height\) overflow-clip rounded-\[calc\(var\(--tag-height\)\/2\)\] whitespace-nowrap \*:rounded-\[inherit\] \[--tag-height:4rem\] tablet:\[--tag-height:6rem\] laptop:\[--tag-height:8rem\] text-heading-2"><span\s*class="tag-module__QuwtYa__layer flex h-full items-center leading-\(--tag-height\) px-\(--tag-padding-inline\) self-stretch text-white"\s*style="background-color:#061A1E">Built on<\/span>/,
    '<section id="about" class="layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)">\n                <h2 class="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175"><span\n                        class="tablet:gap-0.75 laptop:gap-1.25 flex flex-col gap-0.5"><span\n                            class="flex flex-wrap gap-[inherit]"><span\n                                class="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2"><span\n                                    class="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-white"\n                                    style="background-color:#061A1E">Built on</span>'
  );
}

if (!html.includes('id="services"')) {
  html = html.replace(
    '<section class="bg-grey-100 relative h-[400lvh] border-t" style="border-top-color:#d3d0c5">',
    '<section id="services" class="bg-grey-100 relative h-[400lvh] border-t" style="border-top-color:#d3d0c5">'
  );
}

if (!html.includes('id="case-studies"')) {
  html = html.replace(
    /<section class="layout-grid laptop:grid-rows-\[auto_1fr\] py-\(--spacer-medium\)">\s*<h2 class="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175"><span\s*class="tablet:gap-0\.75 laptop:gap-1\.25 flex flex-col gap-0\.5"><span\s*class="flex flex-wrap gap-\[inherit\]"><span\s*class="grid-pile-inline h-\(--tag-height\) overflow-clip rounded-\[calc\(var\(--tag-height\)\/2\)\] whitespace-nowrap \*:rounded-\[inherit\] \[--tag-height:4rem\] tablet:\[--tag-height:6rem\] laptop:\[--tag-height:8rem\] aspect-square"><span\s*class="tag-module__QuwtYa__layer flex h-full items-center leading-\(--tag-height\) self-stretch text-black"\s*style="background-color:#e05c00"><\/span><\/span><span\s*class="grid-pile-inline h-\(--tag-height\) overflow-clip rounded-\[calc\(var\(--tag-height\)\/2\)\] whitespace-nowrap \*:rounded-\[inherit\] \[--tag-height:4rem\] tablet:\[--tag-height:6rem\] laptop:\[--tag-height:8rem\] text-heading-2"><span\s*class="tag-module__QuwtYa__layer flex h-full items-center leading-\(--tag-height\) px-\(--tag-padding-inline\) self-stretch text-white"\s*style="background-color:#061A1E">Case Studies<\/span>/,
    '<section id="case-studies" class="layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)">\n                <h2 class="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175"><span\n                        class="tablet:gap-0.75 laptop:gap-1.25 flex flex-col gap-0.5"><span\n                            class="flex flex-wrap gap-[inherit]"><span\n                                class="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] aspect-square"><span\n                                    class="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) self-stretch text-black"\n                                    style="background-color:#e05c00"></span></span><span\n                                class="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2"><span\n                                    class="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-white"\n                                    style="background-color:#061A1E">Case Studies</span>'
  );
}

// 4. Insert Center Navbar HTML between HIM Robotics logo and action buttons nav
const navbarHTML = `        <nav class="him-navbar pointer-events-auto" aria-label="Main Navigation">
            <ul class="him-nav-list">
                <li><a href="#about" class="him-nav-link" data-nav-target="about">About</a></li>
                <li><a href="#services" class="him-nav-link" data-nav-target="services">Services</a></li>
                <li><a href="#case-studies" class="him-nav-link" data-nav-target="case-studies">Case Studies</a></li>
                <li><a href="#careers" class="him-nav-link" data-nav-target="careers">Careers</a></li>
            </ul>
        </nav>`;

if (html.includes('class="him-navbar')) {
  html = html.replace(/<nav class="him-navbar[\s\S]*?<\/nav>/, navbarHTML.trim());
} else {
  const headerStart = html.indexOf('<header');
  if (headerStart !== -1) {
    const actionNavStart = html.indexOf('<nav>', headerStart);
    if (actionNavStart !== -1) {
      html = html.substring(0, actionNavStart) + navbarHTML + '\n        ' + html.substring(actionNavStart);
    }
  }
}

// 5. Update RSC payload for header so React's virtual DOM includes him-navbar!
const rscTarget = '[\\"$\\",\\"nav\\",null,{\\"children\\":[\\"$\\",\\"ul\\",null,{\\"className\\":\\"tablet:gap-2 flex flex-wrap items-end justify-end gap-1\\"';

const rscNavNode = '[\\"$\\",\\"nav\\",null,{\\"className\\":\\"him-navbar pointer-events-auto\\",\\"aria-label\\":\\"Main Navigation\\",\\"children\\":[\\"$\\",\\"ul\\",null,{\\"className\\":\\"him-nav-list\\",\\"children\\":[[\\"$\\",\\"li\\",\\"nav-0\\",{\\"children\\":[\\"$\\",\\"a\\",null,{\\"href\\":\\"#about\\",\\"className\\":\\"him-nav-link\\",\\"data-nav-target\\":\\"about\\",\\"children\\":\\"About\\"}]}],[\\"$\\",\\"li\\",\\"nav-1\\",{\\"children\\":[\\"$\\",\\"a\\",null,{\\"href\\":\\"#services\\",\\"className\\":\\"him-nav-link\\",\\"data-nav-target\\":\\"services\\",\\"children\\":\\"Services\\"}]}],[\\"$\\",\\"li\\",\\"nav-2\\",{\\"children\\":[\\"$\\",\\"a\\",null,{\\"href\\":\\"#case-studies\\",\\"className\\":\\"him-nav-link\\",\\"data-nav-target\\":\\"case-studies\\",\\"children\\":\\"Case Studies\\"}]}],[\\"$\\",\\"li\\",\\"nav-3\\",{\\"children\\":[\\"$\\",\\"a\\",null,{\\"href\\":\\"#careers\\",\\"className\\":\\"him-nav-link\\",\\"data-nav-target\\":\\"careers\\",\\"children\\":\\"Careers\\"}]}]]}]}],';

if (html.includes(rscTarget) && !html.includes('him-navbar pointer-events-auto')) {
  html = html.replace(rscTarget, rscNavNode + rscTarget);
}

// Ensure section IDs in RSC stream for About and Case Studies
const rscAboutTarget = '"1e:[\\"$\\",\\"section\\",null,{\\"className\\":\\"layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)\\",\\"children\\":';
const rscAboutReplacement = '"1e:[\\"$\\",\\"section\\",null,{\\"id\\":\\"about\\",\\"className\\":\\"layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)\\",\\"children\\":';
if (html.includes(rscAboutTarget)) {
  html = html.replace(rscAboutTarget, rscAboutReplacement);
}

const rscCaseTarget = '"21:[\\"$\\",\\"section\\",null,{\\"className\\":\\"layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)\\",\\"children\\":';
const rscCaseReplacement = '"21:[\\"$\\",\\"section\\",null,{\\"id\\":\\"case-studies\\",\\"className\\":\\"layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium)\\",\\"children\\":';
if (html.includes(rscCaseTarget)) {
  html = html.replace(rscCaseTarget, rscCaseReplacement);
}

// 6. Interactive scroll, tab & navbar script
const scrollSyncScript = `<script id="him-services-scroll-sync">
(function() {
  function init() {
    // ----------------------------------------------------
    // 1. HIM Center Navbar Setup & Hydration Guardian
    // ----------------------------------------------------
    var navbarHtml = '<ul class="him-nav-list">' +
      '<li><a href="#about" class="him-nav-link" data-nav-target="about">About</a></li>' +
      '<li><a href="#services" class="him-nav-link" data-nav-target="services">Services</a></li>' +
      '<li><a href="#case-studies" class="him-nav-link" data-nav-target="case-studies">Case Studies</a></li>' +
      '<li><a href="#careers" class="him-nav-link" data-nav-target="careers">Careers</a></li>' +
      '</ul>';

    function ensureNavbar() {
      var header = document.querySelector('header.z-header') || document.querySelector('header');
      if (!header) return;
      var existing = header.querySelector('.him-navbar');
      if (!existing) {
        var nav = document.createElement('nav');
        nav.className = 'him-navbar pointer-events-auto';
        nav.setAttribute('aria-label', 'Main Navigation');
        nav.innerHTML = navbarHtml;
        var allNavs = header.querySelectorAll('nav');
        var actionNav = null;
        for (var i = 0; i < allNavs.length; i++) {
          if (!allNavs[i].classList.contains('him-navbar')) {
            actionNav = allNavs[i];
            break;
          }
        }
        if (actionNav) {
          header.insertBefore(nav, actionNav);
        } else {
          header.appendChild(nav);
        }
      }
    }

    function ensureSectionIds() {
      if (!document.getElementById('about')) {
        var h2List = document.querySelectorAll('h2');
        for (var i = 0; i < h2List.length; i++) {
          if (h2List[i].textContent.includes('Built on')) {
            var s = h2List[i].closest('section');
            if (s) s.id = 'about';
            break;
          }
        }
      }
      if (!document.getElementById('services')) {
        var secS = document.querySelector('section.h-\\[400lvh\\]') || document.querySelector('section[class*="400lvh"]');
        if (secS) secS.id = 'services';
      }
      if (!document.getElementById('case-studies')) {
        var h2List = document.querySelectorAll('h2');
        for (var i = 0; i < h2List.length; i++) {
          if (h2List[i].textContent.includes('Case Studies')) {
            var s = h2List[i].closest('section');
            if (s) s.id = 'case-studies';
            break;
          }
        }
      }
    }

    ensureNavbar();
    ensureSectionIds();

    var attempts = 0;
    var timer = setInterval(function() {
      ensureNavbar();
      ensureSectionIds();
      attempts++;
      if (attempts > 30) clearInterval(timer);
    }, 100);

    if (window.MutationObserver && document.body) {
      var bodyObs = new MutationObserver(function() {
        ensureNavbar();
        ensureSectionIds();
      });
      bodyObs.observe(document.body, { childList: true, subtree: true });
    }

    function scrollToSection(targetEl, targetId) {
      if (!targetEl) return;
      var rect = targetEl.getBoundingClientRect();
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var targetY = rect.top + scrollTop;

      window.scrollTo({
        top: Math.round(targetY),
        behavior: 'smooth'
      });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', '#' + targetId);
      }
    }

    // Smooth scroll click handler for navbar anchor links
    document.addEventListener('click', function(e) {
      var link = e.target.closest('.him-nav-link');
      if (link && link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        var targetId = link.getAttribute('href').slice(1);
        ensureSectionIds();
        var targetEl = document.getElementById(targetId);

        // Fallback target resolution
        if (!targetEl) {
          if (targetId === 'about') {
            var h2 = Array.from(document.querySelectorAll('h2')).find(function(el) { return el.textContent.includes('Built on'); });
            if (h2) targetEl = h2.closest('section');
          } else if (targetId === 'services') {
            targetEl = document.querySelector('section.h-\\[400lvh\\]') || document.querySelector('section[class*="400lvh"]');
          } else if (targetId === 'case-studies') {
            var h2 = Array.from(document.querySelectorAll('h2')).find(function(el) { return el.textContent.includes('Case Studies'); });
            if (h2) targetEl = h2.closest('section');
          } else if (targetId === 'careers') {
            targetEl = document.getElementById('careers');
          }
          if (targetEl) targetEl.id = targetId;
        }

        scrollToSection(targetEl, targetId);
      }
    });

    // Scroll-Spy for Navbar Active Section Indicator
    var navSections = [
      { id: 'about', el: null },
      { id: 'services', el: null },
      { id: 'case-studies', el: null },
      { id: 'careers', el: null }
    ];

    function updateNavScrollSpy() {
      navSections.forEach(function(s) {
        if (!s.el) s.el = document.getElementById(s.id);
      });

      var scrollY = window.scrollY || window.pageYOffset;
      var probeY = scrollY + window.innerHeight * 0.35;
      var activeId = '';

      for (var i = 0; i < navSections.length; i++) {
        var sec = navSections[i];
        if (sec.el) {
          var top = sec.el.offsetTop;
          var height = sec.el.offsetHeight;
          if (probeY >= top && probeY < top + height) {
            activeId = sec.id;
          }
        }
      }

      if ((window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 60)) {
        activeId = 'careers';
      }

      var links = document.querySelectorAll('.him-nav-link');
      links.forEach(function(lnk) {
        if (lnk.getAttribute('data-nav-target') === activeId) {
          lnk.classList.add('active');
        } else {
          lnk.classList.remove('active');
        }
      });
    }

    window.addEventListener('scroll', updateNavScrollSpy, { passive: true });
    updateNavScrollSpy();

    // ----------------------------------------------------
    // 2. Services Cards Scroll & Deck Sync
    // ----------------------------------------------------
    var sec = document.querySelector('section.h-\\\\[400lvh\\\\]') || document.querySelector('section.h-\\[400lvh\\]');
    var deck = document.querySelector('.him-services-deck-wrap');
    if (!sec || !deck) return;

    // Trigger deck entrance once reached
    var obs = new IntersectionObserver(function(e) {
      if (e[0].isIntersecting) {
        deck.classList.add('him-in-view');
        obs.disconnect();
      }
    }, { threshold: 0.05 });
    obs.observe(sec);

    // Sync active card and tab as user scrolls through the 400lvh section
    function onScroll() {
      var rect = sec.getBoundingClientRect();
      var total = sec.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      var progress = Math.max(0, Math.min(1, -rect.top / total));
      var activeIdx = Math.min(3, Math.max(0, Math.floor(progress * 4)));

      var cards = document.querySelectorAll('.him-service-card');
      var tabs = document.querySelectorAll('.him-tab-btn');

      cards.forEach(function(c, i) {
        c.classList.remove('is-active', 'is-next', 'is-prev');
        if (i === activeIdx) {
          c.classList.add('is-active');
        } else if (i > activeIdx) {
          c.classList.add('is-next');
        } else {
          c.classList.add('is-prev');
        }
      });

      tabs.forEach(function(t, i) {
        if (i === activeIdx) {
          t.classList.add('active');
          t.setAttribute('aria-selected', 'true');
        } else {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Tab click smooth scroll to service
    document.addEventListener('click', function(e) {
      var tabBtn = e.target.closest('.him-tab-btn');
      if (tabBtn && tabBtn.hasAttribute('data-tab')) {
        var idx = parseInt(tabBtn.getAttribute('data-tab'), 10);
        var rect = sec.getBoundingClientRect();
        var total = sec.offsetHeight - window.innerHeight;
        var targetY = window.scrollY + rect.top + (total * (idx / 4)) + 10;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
</script>`;

if (html.includes('id="him-services-inview"')) {
  html = html.replace(/<script id="him-services-inview">[\s\S]*?<\/script>\s*/, '');
}

if (!html.includes('id="him-services-scroll-sync"')) {
  html = html.replace('</body>', `${scrollSyncScript}\n</body>`);
} else {
  html = html.replace(/<script id="him-services-scroll-sync">[\s\S]*?<\/script>/, scrollSyncScript);
}

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('[patch-html] Successfully updated content/index.html with navbar, separate cards deck & scroll animation');
