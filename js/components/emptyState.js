const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[character]);

export const NO_DATA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="160" height="120" role="img" aria-label="Animated empty state document and magnifying glass search illustration">
  <defs>
    <g id="plus-mark" stroke="#cecece" stroke-width="2.4" stroke-linecap="round">
      <line x1="-6" y1="0" x2="6" y2="0"></line>
      <line x1="0" y1="-6" x2="0" y2="6"></line>
    </g>
    <style>
      .blob-breath { animation: blobPulse 7s ease-in-out infinite; transform-origin: 185px 145px; }
      @keyframes blobPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
      .doc-float { animation: docBob 5s ease-in-out infinite; }
      @keyframes docBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
      .floor-shadow { animation: shadowSync 5s ease-in-out infinite; transform-origin: 192px 274px; }
      @keyframes shadowSync { 0%, 100% { transform: scaleX(1); opacity: 0.95; } 50% { transform: scaleX(0.93); opacity: 0.65; } }
      .magnifier-scan { animation: scanLoop 4.8s ease-in-out infinite; transform-origin: 278px 90px; }
      @keyframes scanLoop {
        0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
        25% { transform: translate(-18px, 12px) rotate(-6deg); }
        50% { transform: translate(-6px, 24px) rotate(3deg); }
        75% { transform: translate(10px, 8px) rotate(6deg); }
      }
      .dot-1 { animation: dotPulse 2.4s ease-in-out 0s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-2 { animation: dotPulse 2.4s ease-in-out 0.25s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-3 { animation: dotPulse 2.4s ease-in-out 0.5s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-4 { animation: dotPulse 2.4s ease-in-out 0.35s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-5 { animation: dotPulse 2.4s ease-in-out 0.6s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-6 { animation: dotPulse 2.4s ease-in-out 0.85s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-7 { animation: dotPulse 2.4s ease-in-out 0.7s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-8 { animation: dotPulse 2.4s ease-in-out 0.95s infinite; transform-box: fill-box; transform-origin: center; }
      .dot-9 { animation: dotPulse 2.4s ease-in-out 1.2s infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes dotPulse {
        0%, 100% { opacity: 0.7; transform: scale(1); }
        40% { opacity: 1; transform: scale(1.12); fill: #bdbdbd; }
        80% { opacity: 0.7; transform: scale(1); }
      }
      .sparkle-a { animation: sparkleTwinkle 3.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      .sparkle-b { animation: sparkleTwinkle 4.2s ease-in-out -1.8s infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes sparkleTwinkle { 0%, 100% { opacity: 0.45; transform: scale(0.82) rotate(0deg); } 50% { opacity: 1; transform: scale(1.15) rotate(12deg); } }
      .dot-twinkle-a { animation: dotTwinkle 3.2s ease-in-out infinite; }
      .dot-twinkle-b { animation: dotTwinkle 3.8s ease-in-out -1.5s infinite; }
      @keyframes dotTwinkle { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
    </style>
  </defs>
  <rect x="0" y="0" width="400" height="300" fill="transparent"></rect>
  <path class="blob-breath" d="M 88,58 C 122,52 172,70 226,80 C 282,90 332,96 330,158 C 328,208 296,238 250,236 C 204,234 150,218 104,196 C 58,174 30,144 34,104 C 38,72 60,62 88,58 Z" fill="#f2f2f2"></path>
  <g transform="translate(132,14)"><use href="#plus-mark" class="sparkle-a"></use></g>
  <g transform="translate(336,230)"><use href="#plus-mark" class="sparkle-b"></use></g>
  <circle class="dot-twinkle-a" cx="260" cy="17" r="2.8" fill="#cccccc"></circle>
  <circle class="dot-twinkle-b" cx="48" cy="176" r="2.6" fill="#cccccc"></circle>
  <ellipse class="floor-shadow" cx="192" cy="274" rx="92" ry="5.5" fill="#f0f0f0"></ellipse>
  <g class="doc-float">
    <path d="M 120,38 L 256,38 C 262,38 267,43 267,49 L 267,214 C 267,220 262,225 256,225 L 101,225 C 95,225 90,220 90,214 L 90,68 Z" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8" stroke-linejoin="round"></path>
    <path d="M 90,68 L 114,68 C 117.5,68 120,65.5 120,62 L 120,38 Z" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8" stroke-linejoin="round"></path>
    <rect x="132" y="128" width="130" height="7" fill="#cccccc"></rect>
    <rect x="132" y="182" width="130" height="7" fill="#cccccc"></rect>
    <rect x="118" y="81" width="156" height="48" rx="10" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8"></rect>
    <circle class="dot-1" cx="146" cy="105" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-2" cx="172" cy="105" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-3" cx="198" cy="105" r="8.5" fill="#d3d3d3"></circle>
    <rect x="118" y="135" width="156" height="48" rx="10" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8"></rect>
    <circle class="dot-4" cx="146" cy="159" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-5" cx="172" cy="159" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-6" cx="198" cy="159" r="8.5" fill="#d3d3d3"></circle>
    <rect x="118" y="189" width="156" height="48" rx="10" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8"></rect>
    <circle class="dot-7" cx="146" cy="213" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-8" cx="172" cy="213" r="8.5" fill="#d3d3d3"></circle>
    <circle class="dot-9" cx="198" cy="213" r="8.5" fill="#d3d3d3"></circle>
  </g>
  <g class="magnifier-scan">
    <line x1="313" y1="127" x2="326" y2="140" stroke="#b8b8b8" stroke-width="2.8" stroke-linecap="round"></line>
    <rect x="326" y="131.5" width="56" height="17" rx="6" transform="rotate(45 326 140)" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8"></rect>
    <circle cx="277" cy="91" r="52" fill="#ffffff" stroke="#b8b8b8" stroke-width="2.8"></circle>
  </g>
</svg>`;

export function renderNoDataSvg(width = 160, height = 120) {
  return NO_DATA_SVG.replace('width="160" height="120"', `width="${width}" height="${height}"`);
}

if (typeof window !== 'undefined') {
  window.NO_DATA_SVG = NO_DATA_SVG;
  window.renderNoDataSvg = renderNoDataSvg;
}

export const PAGE_NOT_FOUND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="260" height="260" role="img" aria-label="Animated 404 Page Not Found Rocket and Astronaut Illustration">
  <defs>
    <clipPath id="zeroClip">
      <text x="250" y="308" text-anchor="middle" font-family="'Arial Black', 'Segoe UI', system-ui, sans-serif" font-size="168" font-weight="900">0</text>
    </clipPath>
    <path id="tiny-star" d="M 0,-5 L 1.2,-1.2 L 5,0 L 1.2,1.2 L 0,5 L -1.2,1.2 L -5,0 L -1.2,-1.2 Z"></path>
    <style>
      .blob-breath { animation: blobPulse 8s ease-in-out infinite; transform-origin: 215px 225px; }
      @keyframes blobPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.025); } }
      .rocket-flight { animation: rocketHover 3.4s ease-in-out infinite; transform-origin: 210px 292px; }
      @keyframes rocketHover { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(7px, -7px); } }
      .flame-outer { animation: flameFlicker 0.65s ease-in-out infinite; transform-box: fill-box; transform-origin: top right; }
      .flame-inner { animation: flameFlickerInner 0.5s ease-in-out -0.2s infinite; transform-box: fill-box; transform-origin: top right; }
      @keyframes flameFlicker { 0%, 100% { transform: scale(1, 1) skewX(0deg); opacity: 0.96; } 50% { transform: scale(1.07, 1.1) skewX(-2deg); opacity: 1; } }
      @keyframes flameFlickerInner { 0%, 100% { transform: scale(0.95, 0.95); opacity: 0.85; } 50% { transform: scale(1.1, 1.14); opacity: 1; } }
      .astro-drift { animation: astroFloat 5.2s ease-in-out infinite; transform-origin: 325px 140px; }
      @keyframes astroFloat { 0%, 100% { transform: translate(0px, 0px) rotate(0deg); } 50% { transform: translate(5px, -10px) rotate(3.2deg); } }
      .astro-wave { animation: handWave 2.6s ease-in-out infinite; transform-origin: 304px 109px; }
      @keyframes handWave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } }
      .tether-sway { animation: tetherFlex 5.2s ease-in-out infinite; transform-origin: 315px 250px; }
      @keyframes tetherFlex { 0%, 100% { transform: translate(0px, 0px) scale(1); } 50% { transform: translate(3px, -4px) scale(1.008); } }
      .moon-float { animation: moonBob 6.4s ease-in-out infinite; transform-origin: 141px 116px; }
      @keyframes moonBob { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-7px) rotate(4deg); } }
      .planet-float { animation: planetBob 5.8s ease-in-out -1.5s infinite; transform-origin: 382px 376px; }
      @keyframes planetBob { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(-4deg); } }
      .small-moon-float { animation: smallMoonBob 7s ease-in-out -2.2s infinite; }
      @keyframes smallMoonBob { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(3px, -5px); } }
      .twinkle-a { animation: twinkle 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      .twinkle-b { animation: twinkle 3.8s ease-in-out -1.4s infinite; transform-box: fill-box; transform-origin: center; }
      .twinkle-c { animation: twinkle 4.4s ease-in-out -2.6s infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes twinkle { 0%, 100% { opacity: 0.35; transform: scale(0.75); } 50% { opacity: 1; transform: scale(1.18); } }
    </style>
  </defs>
  <rect x="0" y="0" width="500" height="500" fill="#ffffff" rx="16"></rect>
  <path class="blob-breath" d="M 116,128 C 154,84 214,92 252,144 C 282,185 316,216 332,258 C 344,292 318,324 276,338 C 228,354 176,356 142,324 C 108,292 84,230 98,172 C 102,152 108,138 116,128 Z" fill="#ecf2ff"></path>
  <g>
    <circle class="twinkle-a" cx="171" cy="68" r="2.2" fill="#b3caff"></circle>
    <circle class="twinkle-b" cx="199" cy="145" r="2.2" fill="#a2c0ff"></circle>
    <circle class="twinkle-c" cx="73" cy="216" r="1.8" fill="#b3caff"></circle>
    <circle class="twinkle-a" cx="422" cy="96" r="2" fill="#b3caff"></circle>
    <circle class="twinkle-b" cx="277" cy="136" r="1.8" fill="#b3caff"></circle>
    <circle class="twinkle-c" cx="336" cy="332" r="2" fill="#a2c0ff"></circle>
    <circle class="twinkle-a" cx="291" cy="408" r="2.2" fill="#b3caff"></circle>
    <circle class="twinkle-b" cx="60" cy="404" r="1.6" fill="#d9e5ff"></circle>
    <g transform="translate(87,100)"><use href="#tiny-star" class="twinkle-b" fill="#dde4f0"></use></g>
    <g transform="translate(226,112) scale(0.85)"><use href="#tiny-star" class="twinkle-c" fill="#dde4f0"></use></g>
    <g transform="translate(437,328) scale(1.1)"><use href="#tiny-star" class="twinkle-a" fill="#e6ecf5"></use></g>
    <g transform="translate(373,422) scale(1.15)"><use href="#tiny-star" class="twinkle-b" fill="#e6ecf5"></use></g>
  </g>
  <g class="moon-float">
    <circle cx="141" cy="116" r="22.5" fill="#acc5ff"></circle>
    <path d="M 148,95 A 22.5,22.5 0 0 1 148,137 A 18,22.5 0 0 0 148,95 Z" fill="#c7d8ff" opacity="0.65"></path>
    <circle cx="136" cy="127" r="4.6" fill="#89abff"></circle>
    <circle cx="148" cy="118" r="3.4" fill="#89abff"></circle>
    <circle cx="130" cy="107" r="2.3" fill="#89abff"></circle>
    <circle cx="152" cy="106" r="1.8" fill="#89abff"></circle>
  </g>
  <g font-family="'Arial Black', 'Segoe UI', system-ui, sans-serif" font-size="168" font-weight="900" fill="#3b7bff">
    <text x="140" y="308" text-anchor="middle">4</text>
    <text x="250" y="308" text-anchor="middle">0</text>
    <text x="364" y="308" text-anchor="middle">4</text>
  </g>
  <g clip-path="url(#zeroClip)">
    <path d="M 285,244 L 252,316 L 234,316 L 266,256 Z" fill="#2357c9" opacity="0.45"></path>
  </g>
  <g class="tether-sway">
    <path d="M 336,125 C 362,154 396,134 414,133 C 426,133 428,158 408,171 C 362,199 312,226 306,296 C 301,354 272,374 238,365 C 224,361 217,351 212,344" fill="none" stroke="#4d85ff" stroke-width="2.3" stroke-linecap="round"></path>
  </g>
  <g class="rocket-flight">
    <g class="flame-outer">
      <path d="M 156,348 C 142,334 118,342 111,364 C 107,378 106,390 97,399 C 95,402 99,405 106,404 C 122,402 135,394 143,384 C 144,389 142,395 144,396 C 148,396 158,386 164,373 C 167,364 164,354 156,348 Z" fill="#6695ff"></path>
      <path class="flame-inner" d="M 154,351 C 143,343 128,349 122,364 C 119,373 118,382 112,388 C 124,387 134,380 140,372 C 148,368 156,359 154,351 Z" fill="#8db4ff"></path>
    </g>
    <g transform="translate(205,295) rotate(-45)">
      <path d="M -52,-18 C -30,-38 2,-46 28,-40 L 10,-16 Z" fill="#263238"></path>
      <path d="M -52,18 C -30,38 2,46 28,40 L 10,16 Z" fill="#263238"></path>
      <polygon points="-58,-15 -72,-23 -72,23 -58,15" fill="#3b7bff"></polygon>
      <path d="M -58,-18 C -20,-30 34,-26 106,0 C 34,26 -20,30 -58,18 Z" fill="#b3caff"></path>
      <path d="M -58,0 L 106,0 C 34,26 -20,30 -58,18 Z" fill="#90b2ff"></path>
      <path d="M -42,-21 C -45,-7 -45,7 -42,21 L -58,18 L -58,-18 Z" fill="#a2c0ff"></path>
      <circle cx="24" cy="0" r="13.5" fill="#ffffff"></circle>
      <circle cx="24" cy="0" r="8.2" fill="#3b7bff"></circle>
    </g>
  </g>
  <g class="astro-drift">
    <rect x="322" y="106" width="15" height="23" rx="5" transform="rotate(-22 329 117)" fill="#5b8eff"></rect>
    <path d="M 326,102 C 337,108 343,118 346,128" fill="none" stroke="#d9e5ff" stroke-width="8.5" stroke-linecap="round"></path>
    <circle cx="347" cy="129" r="3.8" fill="#c1d4ff"></circle>
    <g class="astro-wave">
      <path d="M 304,109 C 292,118 286,115 276,103" fill="none" stroke="#c1d4ff" stroke-width="8.5" stroke-linecap="round"></path>
      <circle cx="275" cy="102" r="4" fill="#d9e5ff"></circle>
    </g>
    <path d="M 330,136 C 337,154 348,162 366,167" fill="none" stroke="#d9e5ff" stroke-width="11" stroke-linecap="round"></path>
    <path d="M 366,162 L 376,166 C 379,170 378,176 374,179 L 365,172 Z" fill="#d9e5ff"></path>
    <line x1="366" y1="163" x2="365" y2="173" stroke="#99b9ff" stroke-width="1.6"></line>
    <path d="M 317,138 C 319,161 325,174 337,190" fill="none" stroke="#c6d8ff" stroke-width="11" stroke-linecap="round"></path>
    <path d="M 332,190 L 341,185 L 346,193 C 345,198 339,202 335,202 Z" fill="#c6d8ff"></path>
    <line x1="333" y1="191" x2="342" y2="186" stroke="#99b9ff" stroke-width="1.6"></line>
    <path d="M 302,104 C 301,98 320,92 325,99 L 336,133 L 311,141 Z" fill="#d9e5ff"></path>
    <path d="M 302,104 L 311,141 L 320,138 L 310,102 Z" fill="#c6d8ff" opacity="0.6"></path>
    <line x1="311" y1="138" x2="335" y2="130" stroke="#92b4ff" stroke-width="2.4" stroke-linecap="round"></line>
    <g transform="translate(312,115) rotate(-18)">
      <rect x="-7.5" y="-6.5" width="15" height="13" rx="2" fill="#ffffff"></rect>
      <circle cx="-3.5" cy="1.5" r="1.8" fill="#8fb2ff"></circle>
      <line x1="-4" y1="-2.5" x2="4" y2="-2.5" stroke="#b3caff" stroke-width="1.3" stroke-linecap="round"></line>
      <line x1="0" y1="1.5" x2="4" y2="1.5" stroke="#b3caff" stroke-width="1.3" stroke-linecap="round"></line>
    </g>
    <circle cx="307" cy="91" r="11" fill="#d9e5ff"></circle>
    <ellipse cx="305" cy="90" rx="7.5" ry="7.8" transform="rotate(-18 305 90)" fill="#263238"></ellipse>
    <path d="M 304,84.5 C 308,84.5 310.5,87 310.5,90" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"></path>
  </g>
  <g class="planet-float">
    <ellipse cx="382" cy="376" rx="31" ry="8" transform="rotate(-15 382 376)" fill="none" stroke="#3b7bff" stroke-width="4"></ellipse>
    <circle cx="382" cy="376" r="19" fill="#6293ff"></circle>
    <path d="M 374,359 A 19,19 0 0 0 368,389 A 15,19 0 0 1 374,359 Z" fill="#8cb3ff" opacity="0.7"></path>
    <path d="M 352,384 A 31,8 -15 0 0 412,368" fill="none" stroke="#3b7bff" stroke-width="6.5" stroke-linecap="round"></path>
  </g>
  <g class="small-moon-float">
    <circle cx="206" cy="416" r="7.5" fill="#e4e7ec"></circle>
    <path d="M 206,408.5 A 7.5,7.5 0 0 1 206,423.5 A 5,7.5 0 0 0 206,408.5 Z" fill="#d5d9e0" opacity="0.6"></path>
  </g>
</svg>`;

export function renderEmptyState({
  moduleName = 'Module',
  tabName = 'Section',
  title = `No ${tabName} data available`,
  description = `There are no ${moduleName} records available in this section yet.`
} = {}) {
  return `
    <section class="min-h-[300px] flex items-center justify-center px-4 py-10 animate-fade-in" role="status">
      <div class="max-w-xl text-center flex flex-col items-center">
        <div class="mb-2">${renderNoDataSvg(180, 135)}</div>
        <p class="text-[11px] font-bold uppercase tracking-wider text-[#00A4B7]">No data</p>
        <h2 class="mt-2 text-lg font-bold text-[#172B4D]">${escapeHtml(title)}</h2>
        <p class="mt-2 text-sm leading-relaxed text-[#5E6C84]">${escapeHtml(description)}</p>
      </div>
    </section>
  `;
}

export function renderRouteMessage({
  code,
  title,
  message,
  actionLabel = 'Go to dashboard',
  actionHref = '#/purchase/dashboard/rm-dashboard'
}) {
  return `
    <section class="min-h-[55vh] flex items-center justify-center px-4 py-10 animate-fade-in" role="alert">
      <div class="max-w-xl text-center flex flex-col items-center">
        <div class="mb-2">${PAGE_NOT_FOUND_SVG}</div>
        <h1 class="mt-1 text-xl font-extrabold text-[#172B4D] tracking-tight">${escapeHtml(title)}</h1>
        <p class="mt-2 text-sm leading-relaxed text-[#5E6C84]">${escapeHtml(message)}</p>
        <a href="${escapeHtml(actionHref)}" class="btn-primary inline-flex items-center justify-center mt-5 px-5 py-2 rounded-full font-bold text-xs bg-[#00A4B7] hover:bg-[#008F9F] text-white shadow-xs transition-all">${escapeHtml(actionLabel)}</a>
      </div>
    </section>
  `;
}
