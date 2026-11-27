// Enterprise Animated Fish Loader + Shimmer Skeletons (Dashboard, DataTable, Details)

export const FISH_LOADER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="120" height="120" role="img" aria-label="Animated fish with rising bubbles outline icon">
  <defs>
    <clipPath id="circleClip">
      <circle cx="200" cy="200" r="181.5"/>
    </clipPath>
    <style><![CDATA[
      .fish-swim {
        animation: swimBob 2.2s ease-in-out infinite;
        transform-origin: 185px 235px;
      }
      @keyframes swimBob {
        0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
        25%      { transform: translate(-4px, -9px) rotate(2.2deg); }
        50%      { transform: translate(0px, -2px) rotate(0deg); }
        75%      { transform: translate(4px, 7px) rotate(-2.2deg); }
      }
      .tail-wag {
        animation: tailSwish 1.1s ease-in-out infinite;
        transform-origin: 274px 236px;
      }
      @keyframes tailSwish {
        0%, 100% { transform: scaleX(1) rotate(0deg); }
        25%      { transform: scaleX(0.84) rotate(5deg); }
        50%      { transform: scaleX(1) rotate(0deg); }
        75%      { transform: scaleX(0.86) rotate(-5deg); }
      }
      .pec-fin {
        animation: finRow 1.1s ease-in-out -0.25s infinite;
        transform-origin: 160px 245px;
      }
      @keyframes finRow {
        0%, 100% { transform: rotate(0deg) scaleX(1); }
        50%      { transform: rotate(-10deg) scaleX(0.92); }
      }
      .dorsal-fin {
        animation: dorsalFlex 1.1s ease-in-out -0.15s infinite;
        transform-origin: 205px 168px;
      }
      @keyframes dorsalFlex {
        0%, 100% { transform: skewX(0deg); }
        50%      { transform: skewX(4deg); }
      }
      .mouth-puff {
        animation: mouthPulse 2.2s ease-in-out infinite;
        transform-origin: 54px 236px;
      }
      @keyframes mouthPulse {
        0%, 100% { transform: scale(1); }
        18%      { transform: scale(1.12, 1.35); }
        34%      { transform: scale(1); }
      }
      .bubble-1 {
        animation: bubbleRise 2.4s ease-out 0s infinite;
        transform-origin: 50px 186px;
      }
      .bubble-2 {
        animation: bubbleRise 2.4s ease-out -1.2s infinite;
        transform-origin: 50px 186px;
      }
      @keyframes bubbleRise {
        0%   { transform: translate(0px, 14px) scale(0.32); opacity: 0; }
        15%  { transform: translate(0px, -16px) scale(0.68); opacity: 1; }
        52%  { transform: translate(42px, -78px) scale(1.06); opacity: 1; }
        82%  { transform: translate(34px, -130px) scale(1.18); opacity: 0.72; }
        100% { transform: translate(46px, -158px) scale(1.28); opacity: 0; }
      }
    ]]></style>
  </defs>
  <circle cx="200" cy="200" r="184" fill="#f3fbfc" stroke="#00A4B7" stroke-width="5"/>
  <g clip-path="url(#circleClip)">
    <g transform="translate(200, 204) scale(0.72) translate(-204, -208)">
      <g fill="none" stroke="#00A4B7" stroke-width="12">
        <circle class="bubble-1" cx="50" cy="186" r="18"/>
        <circle class="bubble-2" cx="50" cy="186" r="18"/>
      </g>
      <g class="fish-swim" fill="none" stroke="#00A4B7" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
        <path class="dorsal-fin" d="M 152,158 C 160,126 178,120 198,128 C 224,138 248,158 262,175 L 252,188"/>
        <path d="M 172,300 C 194,310 218,314 228,314 C 237,314 236,300 229,289"/>
        <path class="tail-wag" d="M 272,200 C 304,200 336,184 360,174 L 322,235 L 348,307 C 322,290 296,277 264,277"/>
        <path d="M 48,234 C 78,194 114,158 158,159 C 208,160 258,184 276,208 C 288,225 288,252 273,270 C 262,282 240,282 214,292 C 180,305 138,303 102,286 C 76,273 58,252 48,234 Z"/>
        <path d="M 96,186 C 122,205 133,222 132,240 C 131,257 120,273 98,284"/>
        <path class="mouth-puff" d="M 49,235 C 58,238 66,240 73,241"/>
        <circle cx="93" cy="222" r="9" fill="#00A4B7" stroke="none"/>
        <path class="pec-fin" d="M 159,236 C 178,226 208,222 214,236 C 219,248 214,264 198,266 C 184,268 170,264 159,258"/>
      </g>
    </g>
  </g>
</svg>`;

export const Skeleton = {
  renderFishIcon(size = 84) {
    return FISH_LOADER_SVG.replace('width="120" height="120"', `width="${size}" height="${size}"`);
  },

  // Default Application Animated Fish Loader
  renderLoader(label = 'Loading...') {
    return `
      <div class="min-h-[320px] w-full flex flex-col items-center justify-center gap-3 py-12 animate-fade-in select-none" role="status" aria-live="polite" aria-label="${label}">
        ${FISH_LOADER_SVG}
        <span class="text-xs font-bold text-[#5E6C84] tracking-wider uppercase">${label}</span>
      </div>
    `;
  },

  // Dashboard Skeleton Loader (KPI Cards + Charts Grid)
  renderDashboard() {
    return `
      <div class="space-y-4 animate-fade-in select-none">
        <div class="bg-white p-4 rounded-xl border border-[#DFE1E6] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="skeleton-shimmer h-6 w-52 rounded"></div>
            <div class="flex items-center gap-2">
              <div class="skeleton-shimmer h-8 w-8 rounded-full"></div>
              <div class="skeleton-shimmer h-8 w-8 rounded-full"></div>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 w-28 rounded-full"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          ${[1, 2, 3, 4].map(() => `
            <div class="bg-white border border-[#DFE1E6] rounded-xl p-4 flex items-center justify-between">
              <div class="space-y-2 flex-1 mr-3">
                <div class="skeleton-shimmer h-3 w-28 rounded"></div>
                <div class="skeleton-shimmer h-7 w-36 rounded"></div>
              </div>
              <div class="skeleton-shimmer w-9 h-9 rounded-xl shrink-0"></div>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${[1, 2].map(() => `
            <div class="bg-white p-4 rounded-xl border border-[#DFE1E6] space-y-3">
              <div class="flex justify-between items-center border-b border-[#F1F5F9] pb-3">
                <div class="skeleton-shimmer h-4 w-44 rounded"></div>
                <div class="skeleton-shimmer h-4 w-16 rounded-full"></div>
              </div>
              <div class="skeleton-shimmer h-64 w-full rounded-lg"></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderRoute(isDashboard = false) {
    return `
      <div role="status" aria-live="polite" aria-label="Loading page">
        <span class="sr-only">Loading page</span>
        ${isDashboard ? this.renderDashboard() : this.renderTable(7, 6)}
      </div>
    `;
  },

  // DataTable Skeleton Loader (Search & Filter Card + Toolbar + Rows + Pagination)
  renderTable(rows = 7, cols = 6) {
    const colWidths = ['w-24', 'w-36', 'w-28', 'w-32', 'w-20', 'w-16'];
    return `
      <div class="space-y-4 animate-fade-in select-none">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-0">
          <div class="skeleton-shimmer h-7 w-56 rounded"></div>
          <div class="skeleton-shimmer h-9 w-32 rounded-full"></div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-[#DFE1E6] space-y-3">
          <div class="flex items-center justify-between">
            <div class="skeleton-shimmer h-4 w-32 rounded"></div>
            <div class="flex items-center gap-2">
              <div class="skeleton-shimmer h-8 w-8 rounded-full"></div>
              <div class="skeleton-shimmer h-8 w-8 rounded-full"></div>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 rounded"></div>
            <div class="skeleton-shimmer h-8 w-24 rounded-full"></div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-[#DFE1E6] shadow-xs overflow-hidden">
          <div class="p-3 bg-[#FAFBFC] border-b border-[#DFE1E6] flex flex-wrap items-center justify-between gap-3">
            <div class="skeleton-shimmer h-8 w-64 rounded-md"></div>
            <div class="flex items-center gap-2">
              <div class="skeleton-shimmer h-8 w-20 rounded-full"></div>
              <div class="skeleton-shimmer h-8 w-24 rounded-full"></div>
            </div>
          </div>

          <div class="px-4 py-3 bg-[#F4F5F7] border-b border-[#DFE1E6] flex items-center justify-between gap-4">
            ${Array.from({ length: cols }).map((_, i) => `
              <div class="skeleton-shimmer h-3.5 ${colWidths[i % colWidths.length]} rounded flex-1"></div>
            `).join('')}
          </div>

          <div class="divide-y divide-[#F1F5F9]">
            ${Array.from({ length: rows }).map(() => `
              <div class="px-4 py-3.5 flex items-center justify-between gap-4">
                ${Array.from({ length: cols }).map((_, i) => `
                  <div class="skeleton-shimmer h-4 ${colWidths[i % colWidths.length]} rounded flex-1 opacity-75"></div>
                `).join('')}
              </div>
            `).join('')}
          </div>

          <div class="p-3 bg-[#FAFBFC] border-t border-[#DFE1E6] flex items-center justify-between">
            <div class="skeleton-shimmer h-4 w-32 rounded"></div>
            <div class="flex items-center gap-1.5">
              <div class="skeleton-shimmer h-7 w-7 rounded-full"></div>
              <div class="skeleton-shimmer h-7 w-7 rounded-full"></div>
              <div class="skeleton-shimmer h-7 w-7 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // Details Page / Modal Skeleton Loader (AGENTS.md Section 5 Hero Card + 4-Col Sections)
  renderDetails(sections = 2) {
    return `
      <div class="space-y-4 animate-fade-in select-none" role="status" aria-label="Loading details">
        <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#DFE1E6] flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="skeleton-shimmer w-10 h-10 rounded-xl shrink-0"></div>
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <div class="skeleton-shimmer h-5 w-36 rounded"></div>
                <div class="skeleton-shimmer h-4 w-20 rounded-full"></div>
              </div>
              <div class="skeleton-shimmer h-3 w-56 rounded"></div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <div class="skeleton-shimmer h-11 w-24 rounded-lg"></div>
            <div class="skeleton-shimmer h-11 w-24 rounded-lg"></div>
          </div>
        </div>

        ${Array.from({ length: sections }).map(() => `
          <div class="bg-white rounded-xl border border-[#DFE1E6] p-4 space-y-3">
            <div class="flex items-center gap-2 border-b border-[#F1F5F9] pb-2">
              <div class="skeleton-shimmer w-6 h-6 rounded-md"></div>
              <div class="skeleton-shimmer h-4 w-48 rounded"></div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              ${[1, 2, 3, 4, 5, 6, 7, 8].map(() => `
                <div class="space-y-1.5">
                  <div class="skeleton-shimmer h-2.5 w-20 rounded"></div>
                  <div class="skeleton-shimmer h-3.5 w-28 rounded"></div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderReportsGrid() {
    return this.renderLoader('Loading reports...');
  }
};

if (typeof window !== 'undefined') {
  window.Skeleton = Skeleton;
  window.FISH_LOADER_SVG = FISH_LOADER_SVG;
}
