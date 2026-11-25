import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const css = fs.readFileSync(path.join(__dirname, 'css', 'app.css'), 'utf-8');
const logos = fs.readFileSync(path.join(__dirname, 'js', 'data', 'logos.js'), 'utf-8');
const mockData = fs.readFileSync(path.join(__dirname, 'js', 'data', 'mockData.js'), 'utf-8');
const toast = fs.readFileSync(path.join(__dirname, 'js', 'components', 'toast.js'), 'utf-8');
const uiEnhancements = fs.readFileSync(path.join(__dirname, 'js', 'components', 'uiEnhancements.js'), 'utf-8');
const modal = fs.readFileSync(path.join(__dirname, 'js', 'components', 'modal.js'), 'utf-8');
const table = fs.readFileSync(path.join(__dirname, 'js', 'components', 'table.js'), 'utf-8');
const emptyState = fs.readFileSync(path.join(__dirname, 'js', 'components', 'emptyState.js'), 'utf-8');
const sidebar = fs.readFileSync(path.join(__dirname, 'js', 'components', 'sidebar.js'), 'utf-8');
const tabBar = fs.readFileSync(path.join(__dirname, 'js', 'components', 'tabBar.js'), 'utf-8');
const breadcrumbs = fs.readFileSync(path.join(__dirname, 'js', 'components', 'breadcrumbs.js'), 'utf-8');
const header = fs.readFileSync(path.join(__dirname, 'js', 'components', 'header.js'), 'utf-8');
const charts = fs.readFileSync(path.join(__dirname, 'js', 'components', 'charts.js'), 'utf-8');
const skeleton = fs.readFileSync(path.join(__dirname, 'js', 'components', 'skeleton.js'), 'utf-8');
const mobileNav = fs.readFileSync(path.join(__dirname, 'js', 'components', 'mobileNav.js'), 'utf-8');
const notificationService = fs.readFileSync(path.join(__dirname, 'js', 'services', 'notificationService.js'), 'utf-8');
const appSettings = fs.readFileSync(path.join(__dirname, 'js', 'services', 'appSettings.js'), 'utf-8');


const homeView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'homeView.js'), 'utf-8');
const loginView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'loginView.js'), 'utf-8');
const purchaseView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'purchaseView.js'), 'utf-8');
const preprocessingView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'preprocessingView.js'), 'utf-8');
const qcView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'qcView.js'), 'utf-8');
const productionView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'productionView.js'), 'utf-8');
const coldstoreView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'coldstoreView.js'), 'utf-8');
const inventoryView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'inventoryView.js'), 'utf-8');
const salesView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'salesView.js'), 'utf-8');
const reportsView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'reportsView.js'), 'utf-8');
const setupView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'setupView.js'), 'utf-8');
const helpView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'helpView.js'), 'utf-8');
const superAdminDashboardView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'superAdminDashboardView.js'), 'utf-8');
const superAdminReportsView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'superAdminReportsView.js'), 'utf-8');
const settingsView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'settingsView.js'), 'utf-8');
const notificationsView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'notificationsView.js'), 'utf-8');
const profileView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'profileView.js'), 'utf-8');
const configurationView = fs.readFileSync(path.join(__dirname, 'js', 'views', 'configurationView.js'), 'utf-8');
const app = fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf-8');

function cleanCode(code) {
  return code
    .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
    .replace(/export\s+const\s+/g, 'const ')
    .replace(/export\s+class\s+/g, 'class ')
    .replace(/export\s+function\s+/g, 'function ')
    .replace(/export\s+default\s+/g, '');
}

const combinedJS = `
(function() {
  // Logos
  ${cleanCode(logos)}

  // Mock Data
  ${cleanCode(mockData)}

  // Components
  ${cleanCode(toast)}
  ${cleanCode(uiEnhancements)}
  ${cleanCode(modal)}
  ${cleanCode(table)}
  ${cleanCode(emptyState)}
  ${cleanCode(sidebar)}
  ${cleanCode(tabBar)}
  ${cleanCode(breadcrumbs)}
  ${cleanCode(header)}
  ${cleanCode(charts)}
  ${cleanCode(skeleton)}
  ${cleanCode(mobileNav)}

  // App Services
  ${cleanCode(notificationService)}
  ${cleanCode(appSettings)}

  // Views
  ${cleanCode(homeView)}
  ${cleanCode(loginView)}
  ${cleanCode(purchaseView)}
  ${cleanCode(preprocessingView)}
  ${cleanCode(qcView)}
  ${cleanCode(productionView)}
  ${cleanCode(coldstoreView)}
  ${cleanCode(inventoryView)}
  ${cleanCode(salesView)}
  ${cleanCode(reportsView)}
  ${cleanCode(setupView)}
  ${cleanCode(helpView)}
  ${cleanCode(superAdminDashboardView)}
  ${cleanCode(superAdminReportsView)}
  ${cleanCode(settingsView)}
  ${cleanCode(notificationsView)}
  ${cleanCode(profileView)}
  ${cleanCode(configurationView)}

  // App Controller
  ${cleanCode(app)}
})();
`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Devi Fisheries Limited ERP — Enterprise Seafood Processing & Export SaaS</title>
  
  <!-- SEO Meta Tags -->
  <meta name="description" content="Devi Fisheries Limited ERP is a next-generation enterprise management platform for seafood processing, aquaculture supply chains, cold storage management, customs clearance, and global seafood export logistics." />
  <meta name="keywords" content="Devi Fisheries, seafood ERP, aquaculture ERP, seafood export SaaS, seafood processing, cold chain management, customs invoice, shipping bill EDI, ISF 10+2, FDA clearance, Vannamei shrimp" />
  <meta name="author" content="Devi Fisheries Limited" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <meta name="theme-color" content="#00A4B7" />
  <link rel="canonical" href="https://devifisheries.com/erp/" />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://devifisheries.com/erp/" />
  <meta property="og:title" content="Devi Fisheries Limited ERP — Enterprise Seafood Processing & Export SaaS" />
  <meta property="og:description" content="Enterprise cloud management platform for seafood processing, cold chain logistics, inventory traceability, and global export operations." />
  <meta property="og:site_name" content="Devi Fisheries ERP" />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Devi Fisheries Limited ERP — Enterprise Seafood Processing & Export SaaS" />
  <meta name="twitter:description" content="Enterprise cloud management platform for seafood processing, cold chain logistics, inventory traceability, and global export operations." />

  <!-- Structured Data (JSON-LD) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Devi Fisheries ERP",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All modern browsers (Chrome, Edge, Safari, Firefox)",
        "description": "Comprehensive enterprise seafood processing, aquaculture supply chain, and export compliance software solution.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR"
        }
      },
      {
        "@type": "Organization",
        "name": "Devi Fisheries Limited",
        "url": "https://devifisheries.com",
        "sameAs": [
          "https://www.linkedin.com/company/devi-fisheries-limited"
        ]
      }
    ]
  }
  </script>
  
  <!-- Single Unified Google Font: Noto Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&display=swap" rel="stylesheet">

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    if (typeof tailwind !== 'undefined') {
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['"Noto Sans"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
              mono: ['"Noto Sans"', 'sans-serif']
            },
            fontSize: {
              'xs': ['14px', { lineHeight: '1.25rem' }],
              'sm': ['16px', { lineHeight: '1.375rem' }],
              'base': ['18px', { lineHeight: '1.5rem' }],
              'lg': ['20px', { lineHeight: '1.75rem' }],
              'xl': ['22px', { lineHeight: '1.875rem' }],
              '2xl': ['26px', { lineHeight: '2.125rem' }],
              '3xl': ['32px', { lineHeight: '2.375rem' }]
            },
            colors: {
              brand: {
                50: '#F0F9FF',
                100: '#E0F2FE',
                200: '#BAE6FD',
                300: '#7DD3FC',
                400: '#38BDF8',
                500: '#0EA5E9',
                600: '#0284C7',
                700: '#00A4B7',
                800: '#075985',
                900: '#0C4A6E'
              },
              neutral: {
                50: '#FAFBFC',
                100: '#F4F5F7',
                200: '#EBECF0',
                300: '#DFE1E6',
                400: '#C1C7D0',
                500: '#A5ADBA',
                600: '#7A869A',
                700: '#5E6C84',
                800: '#42526E',
                900: '#172B4D',
                950: '#091E42'
              }
            }
          }
        }
      };
    }
  </script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    ${css}
  </style>
</head>
<body class="bg-[#F2F5F9] text-[#0F172A] antialiased overflow-x-hidden min-h-screen">
  <div id="app-root"></div>
  <script>
    ${combinedJS}
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'standalone.html'), html, 'utf-8');
console.log('standalone.html rebuilt with Lottie animations successfully!');
