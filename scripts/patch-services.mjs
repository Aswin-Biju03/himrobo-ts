import fs from 'node:fs';
import path from 'node:path';

const CSS_RULES = `
/* --- HIM Robotics: Swiss-Industrial Services Precision Console --- */

/* Deck Container */
.him-services-deck-wrap {
  position: relative !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
  width: 100% !important;
  max-width: 540px !important;
  margin-bottom: 24px !important;
  justify-self: end !important;
  grid-column: 1 / -1 !important;
  z-index: 10 !important;
  opacity: 0;
  transform: translate3d(48px, 0, 0);
  transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) !important;
  will-change: transform, opacity;
}

.him-services-deck-wrap.him-in-view {
  opacity: 1 !important;
  transform: translate3d(0, 0, 0) !important;
}

/* Unified 4-Segment Index Rail */
.him-tabs-grid {
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 4px !important;
  width: 100% !important;
  padding: 4px !important;
  background: rgba(255, 255, 255, 0.94) !important;
  backdrop-filter: blur(18px) saturate(160%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(160%) !important;
  border: 1px solid rgba(6, 26, 30, 0.14) !important;
  border-radius: 16px !important;
  box-shadow: 0 12px 32px -8px rgba(6, 26, 30, 0.1) !important;
}

.him-tab-btn {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  gap: 2px !important;
  padding: 8px 10px !important;
  border-radius: 11px !important;
  cursor: pointer !important;
  transition: background-color 0.22s ease, color 0.22s ease !important;
  text-align: left !important;
  border: none !important;
  background: transparent !important;
  color: #061a1e !important;
  outline: none !important;
}

.him-tab-btn:hover {
  background: rgba(224, 92, 0, 0.08) !important;
}

.him-tab-btn:hover .him-tab-num {
  color: #e05c00 !important;
}

.him-tab-btn.active {
  background: #e05c00 !important;
  color: #ffffff !important;
  box-shadow: 0 4px 12px rgba(224, 92, 0, 0.26) !important;
}

.him-tab-num {
  font-family: var(--font-mono) !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em !important;
  color: rgba(6, 26, 30, 0.45) !important;
  line-height: 1 !important;
  transition: color 0.22s ease !important;
}

.him-tab-btn.active .him-tab-num {
  color: rgba(255, 255, 255, 0.85) !important;
}

.him-tab-title {
  width: 100% !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  font-size: 11.5px !important;
  font-weight: 700 !important;
  letter-spacing: -0.015em !important;
  line-height: 1.25 !important;
}

/* Cards Stack Deck Area */
.him-cards-deck {
  position: relative !important;
  display: grid !important;
  grid-template-areas: "card" !important;
  width: 100% !important;
  min-height: 310px !important;
  perspective: 1200px !important;
}

/* Individual Architectural Service Card */
.him-service-card {
  grid-area: card !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 14px !important;
  background: rgba(255, 255, 255, 0.96) !important;
  backdrop-filter: blur(22px) saturate(160%) !important;
  -webkit-backdrop-filter: blur(22px) saturate(160%) !important;
  border: 1px solid rgba(6, 26, 30, 0.14) !important;
  border-radius: 24px !important;
  box-shadow: 0 24px 56px -12px rgba(6, 26, 30, 0.12) !important;
  padding: 24px 28px 22px !important;
  will-change: transform, opacity;
  transform-origin: center right !important;
}

/* Active Card */
.him-service-card.is-active {
  transform: translate3d(0, 0, 0) scale(1) !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
  z-index: 10 !important;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

/* Next Cards */
.him-service-card.is-next {
  transform: translate3d(110%, 0, 0) scale(0.96) !important;
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
  z-index: 15 !important;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

/* Previous Cards */
.him-service-card.is-prev {
  transform: translate3d(-20px, -10px, 0) scale(0.96) !important;
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
  z-index: 2 !important;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

/* Card Header */
.him-card-header {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  padding-bottom: 12px !important;
  border-bottom: 1px solid rgba(6, 26, 30, 0.1) !important;
}

.him-live-dot {
  width: 7px !important;
  height: 7px !important;
  background-color: #e05c00 !important;
  border-radius: 999px !important;
  display: inline-block !important;
  box-shadow: 0 0 0 3px rgba(224, 92, 0, 0.16) !important;
}

.him-badge-text {
  font-family: var(--font-mono) !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  letter-spacing: 0.1em !important;
  text-transform: uppercase !important;
  color: #e05c00 !important;
}

.him-step-badge {
  font-family: var(--font-mono) !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  letter-spacing: 0.08em !important;
  color: rgba(6, 26, 30, 0.5) !important;
}

/* Card Title */
.him-card-title,
.him-card-title.text-heading-4 {
  font-size: 2.6rem !important;
  font-weight: 700 !important;
  line-height: 1.12 !important;
  color: #061a1e !important;
  letter-spacing: -0.035em !important;
  margin: 0 !important;
}

/* Card Description */
.him-card-desc,
.him-card-desc p,
.him-card-desc.text-paragraph-medium,
.him-card-desc.text-paragraph-medium p,
.him-card-desc * {
  font-size: 1.48rem !important;
  line-height: 1.62 !important;
  color: rgba(6, 26, 30, 0.78) !important;
  font-weight: 450 !important;
  margin: 0 !important;
}

/* Capability Chips Row */
.him-card-caps {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 6px !important;
  margin-top: 2px !important;
}

.him-card-cap {
  font-family: var(--font-mono) !important;
  font-size: 10.5px !important;
  font-weight: 600 !important;
  letter-spacing: 0.03em !important;
  padding: 4px 10px !important;
  border-radius: 9999px !important;
  background: #f6f4f0 !important;
  border: 1px solid rgba(6, 26, 30, 0.14) !important;
  color: #061a1e !important;
  line-height: 1.3 !important;
}

/* Card Footer */
.him-card-footer {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  padding-top: 14px !important;
  margin-top: auto !important;
  border-top: 1px solid rgba(6, 26, 30, 0.1) !important;
}

.him-card-progress-wrap {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
}

.him-card-dots {
  display: flex !important;
  align-items: center !important;
  gap: 5px !important;
}

.him-card-dot {
  width: 10px !important;
  height: 5px !important;
  border-radius: 999px !important;
  background: rgba(6, 26, 30, 0.16) !important;
  transition: width 0.3s ease, background-color 0.3s ease !important;
}

.him-card-dot.active {
  width: 28px !important;
  background: #e05c00 !important;
}

.him-card-hint {
  font-family: var(--font-mono) !important;
  font-size: 10px !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  color: rgba(6, 26, 30, 0.42) !important;
}

/* Detail Button */
.him-detail-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 9px 18px !important;
  border-radius: 999px !important;
  border: none !important;
  background: #e05c00 !important;
  color: #ffffff !important;
  cursor: pointer !important;
  font-size: 12.5px !important;
  font-weight: 700 !important;
  letter-spacing: -0.01em !important;
  box-shadow: 0 4px 14px rgba(224, 92, 0, 0.26) !important;
  transition: background-color 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease !important;
}

.him-detail-btn:hover {
  background: #c94f00 !important;
  box-shadow: 0 6px 18px rgba(224, 92, 0, 0.36) !important;
  transform: translateY(-1px) !important;
}

.him-detail-btn svg {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

.him-detail-btn:hover svg {
  transform: translateX(3px) !important;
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

/* Hide legal & privacy choices buttons in footer */
footer div.tablet\:gap-2 > nav,
footer nav[aria-label*="Legal"],
footer a[href*="/privacy"],
footer a[href*="/terms-of-use"] {
  display: none !important;
}

@media (max-width: 860px) {
  .him-nav-link {
    padding: 6px 12px !important;
    font-size: 12.5px !important;
  }
}

@media (max-width: 600px) {
  .him-navbar {
    display: none !important;
  }
}

@media (max-width: 640px) {
  .him-services-deck-wrap {
    max-width: 100% !important;
  }
  .him-tabs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
  .him-card-title,
  .him-card-title.text-heading-4 {
    font-size: 2rem !important;
  }
  .him-card-desc,
  .him-card-desc p,
  .him-card-desc.text-paragraph-medium,
  .him-card-desc.text-paragraph-medium p {
    font-size: 1.32rem !important;
  }
  .him-card-hint {
    display: none !important;
  }
}
`;

export function patchServicesCSS() {
  const cssPaths = [
    path.resolve('public/assets/static/chunks/37fpd4kkizi5r.css'),
    path.resolve('vendor/_next/static/chunks/37fpd4kkizi5r.css'),
    path.resolve('.next/static/chunks/37fpd4kkizi5r.css'),
  ];

  for (const p of cssPaths) {
    if (fs.existsSync(p)) {
      let content = fs.readFileSync(p, 'utf8');
      const startMarker = '/* --- HIM Robotics:';
      const startIdx = content.indexOf(startMarker);
      if (startIdx !== -1) {
        content = content.substring(0, startIdx) + CSS_RULES.trim();
      } else {
        content += '\n' + CSS_RULES.trim();
      }
      fs.writeFileSync(p, content, 'utf8');
      console.log(`[patch-services] Updated services styles in ${p}`);
    }
  }
}

export function patchServicesJS() {
  const jsPaths = [
    path.resolve('public/assets/static/chunks/2tvcy0m4g8gry.js'),
    path.resolve('vendor/_next/static/chunks/2tvcy0m4g8gry.js'),
    path.resolve('.next/static/chunks/2tvcy0m4g8gry.js'),
  ];

  const helperCode = `
/*HIM-SERVICES-INTRO-START*/
function dtRenderServicesTabsHeader(N, onSelect) {
  var tabs = [
    { num: "01", name: "Consulting" },
    { num: "02", name: "Tech Solutions" },
    { num: "03", name: "Recommender" },
    { num: "04", name: "Labs / Research" }
  ];
  return (0, a.jsx)("div", {
    className: "him-tabs-grid",
    role: "tablist",
    "aria-label": "Services Navigation",
    children: tabs.map(function(t, idx) {
      var isActive = idx === N;
      return (0, a.jsxs)("button", {
        key: t.num,
        type: "button",
        role: "tab",
        "aria-selected": isActive,
        className: "him-tab-btn" + (isActive ? " active" : ""),
        onClick: function() { onSelect(idx); },
        title: t.name,
        children: [
          (0, a.jsx)("span", { className: "him-tab-num", children: t.num }),
          (0, a.jsx)("span", { className: "him-tab-title", children: t.name })
        ]
      }, idx);
    })
  });
}

function dtRenderServiceCard(svc, idx, N, onExplore, a, eh, dtReady) {
  var isActive = idx === N;
  var isNext = idx > N;
  var isPrev = idx < N;
  var stateClass = isActive ? " is-active" : (isNext ? " is-next" : " is-prev");
  var tagNames = ["Consulting", "Tech Solutions", "Recommender", "Labs / Research"];
  var capLists = [
    ["DFAA & Cost Reduction", "FEA / CFD Analysis", "PLC & Actuators"],
    ["Industrial & Defence", "Custom DAQ & IoT", "ML Analytics"],
    ["Risk Prediction", "De-Skilling AI", "Anomaly Detection"],
    ["Gesture Interfaces", "Camera / Laser / IR", "Adaptive AI"]
  ];
  var tag = tagNames[idx] || "Service";
  var caps = capLists[idx] || [];

  return (0, a.jsxs)("div", {
    "data-is-active": isActive,
    "data-card-index": idx,
    className: "him-service-card" + stateClass,
    children: [
      (0, a.jsxs)("div", {
        className: "him-card-header",
        children: [
          (0, a.jsxs)("div", {
            style: { display: "flex", alignItems: "center", gap: "8px" },
            children: [
              (0, a.jsx)("span", { className: "him-live-dot" }),
              (0, a.jsx)("span", { className: "him-badge-text", children: "0" + (idx + 1) + " // " + tag })
            ]
          }),
          (0, a.jsx)("span", { className: "him-step-badge", children: "0" + (idx + 1) + " — 04" })
        ]
      }),
      (0, a.jsx)("h3", { className: "him-card-title text-heading-4", children: svc.title }),
      (0, a.jsx)("div", {
        className: "him-card-desc text-paragraph-medium",
        children: (0, a.jsx)(eh.Body, { data: svc.text })
      }),
      (0, a.jsx)("div", {
        className: "him-card-caps",
        children: caps.map(function(cap, capIdx) {
          return (0, a.jsx)("span", { className: "him-card-cap", children: cap }, capIdx);
        })
      }),
      (0, a.jsxs)("div", {
        className: "him-card-footer",
        children: [
          (0, a.jsxs)("div", {
            className: "him-card-progress-wrap",
            children: [
              (0, a.jsx)("div", {
                className: "him-card-dots",
                children: [0, 1, 2, 3].map(function(dotIdx) {
                  return (0, a.jsx)("span", {
                    key: dotIdx,
                    className: "him-card-dot" + (dotIdx === idx ? " active" : "")
                  });
                })
              }),
              (0, a.jsx)("span", { className: "him-card-hint", children: "Scroll / Select" })
            ]
          }),
          dtReady ? (0, a.jsxs)("button", {
            type: "button",
            className: "him-detail-btn",
            onClick: function() { onExplore(idx); },
            title: "Explore " + svc.title + " Specs",
            children: [
              (0, a.jsx)("span", { children: "Explore Specs" }),
              (0, a.jsx)("svg", {
                width: "15",
                height: "15",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.4",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: (0, a.jsx)("path", { d: "M5 12h14M13 6l6 6-6 6" })
              })
            ]
          }) : null
        ]
      })
    ]
  }, idx);
}
/*HIM-SERVICES-INTRO-END*/
`;

  for (const p of jsPaths) {
    if (fs.existsSync(p)) {
      let code = fs.readFileSync(p, 'utf8');

      // 1. Inject or update helper
      if (!code.includes('/*HIM-SERVICES-INTRO-START*/')) {
        const marker = '/*HIM-SVC-DETAILS-END*/';
        if (code.includes(marker)) {
          code = code.replace(marker, helperCode + marker);
        }
      } else {
        code = code.replace(/\/\*HIM-SERVICES-INTRO-START\*\/[\s\S]*?\/\*HIM-SERVICES-INTRO-END\*\//, helperCode.trim());
      }

      // 2. Ensure triggerOnce: !0 in useIsInView for the factory section so it only triggers ONCE
      code = code.replace(/t=\{threshold:\.25\}/g, 't={threshold:.05,triggerOnce:!0}');

      // 3. Replace card item rendering in v = j.map(e) to render dtRenderServiceCard
      const targetE = 'M[17]!==N?(e=(e,t)=>(0,a.jsxs)("div",{"data-is-active":t===N,className:"tablet:gap-6 invisible flex flex-col gap-4 opacity-0 transition-[opacity,visibility] duration-200 ease-in-out data-[is-active=true]:visible data-[is-active=true]:opacity-100 motion-reduce:transition-none",children:[(0,a.jsx)("h3",{className:"text-heading-4",children:e.title}),(0,a.jsx)("div",{className:"text-paragraph-medium",children:(0,a.jsx)(eh.Body,{data:e.text})})]},t),M[17]=N,M[18]=e):e=M[18]';
      const replacementE = 'M[17]!==N?(e=(e,t)=>dtRenderServiceCard(e,t,N,dtSet,a,eh,dtReady),M[17]=N,M[18]=e):e=M[18]';
      if (code.includes(targetE)) {
        code = code.replace(targetE, replacementE);
      }

      // 4. Replace b deck container
      code = code.replace('b=(0,a.jsx)("div",{className:"grid-pile",children:v})', 'b=(0,a.jsx)("div",{className:"him-cards-deck",children:v})');

      // 5. Replace _ outer container
      const startIdx = code.indexOf('_=(0,a.jsxs)("div",{"aria-live":"polite"');
      const endMarker = 'dtSet(null)}}):null]})';
      const endIdx = code.indexOf(endMarker, startIdx);
      const replacement_ = '_=(0,a.jsxs)("div",{"aria-live":"polite",className:"him-services-deck-wrap tablet:max-w-100 col-span-full flex w-full flex-col gap-4 justify-self-end"+(P?" him-in-view":""),children:[dtReady?dtRenderServicesTabsHeader(N,I):null,b,dtReady?(0,a.jsx)(dtDetailDialog,{open:dtOpen!=null,svc:dtOpen==null?null:dtSVCFor(j,dtOpen),onClose:function(){dtSet(null)}}):null]})';

      if (startIdx !== -1 && endIdx !== -1) {
        code = code.substring(0, startIdx) + replacement_ + code.substring(endIdx + endMarker.length);
      }

      // 6. Ensure id="services" on the section element
      code = code.replace(
        '(0,a.jsx)("section",{ref:T,className:"bg-grey-100 relative h-[400lvh] border-t"',
        '(0,a.jsx)("section",{ref:T,id:"services",className:"bg-grey-100 relative h-[400lvh] border-t"'
      );

      fs.writeFileSync(p, code, 'utf8');
      console.log(`[patch-services] Updated JS in ${p}`);
    }
  }
}

patchServicesCSS();
patchServicesJS();
