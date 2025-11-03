// nuxt.config.ts

import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";

export default defineNuxtConfig({
  app: {
    head: {
      title: "تمك - تمويلك أصبح أسهل وأسرع | ربطك بالممولين الموثوقين",
      htmlAttrs: {
        lang: "ar",
      },
      meta: [
        {
          name: "description",
          content:
            "تمك هي منصتك الموثوقة للحصول على التمويل بسهولة وسرعة. نقدم لك أفضل العروض التمويلية من الممولين الموثوقين عبر منصة آمنة وسهلة الاستخدام.",
        },
        {
          name: "google-site-verification",
          content: "HbdVvaFcFb1V3BGV17gjvegbcwY8El5_dwZBxPJ2gdI",
        }, // Google Search Console Verification
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/logo.svg" },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css",
        },
      ],

      script: [
        {
          hid: "organization-schema", // Unique identifier
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            url: "https://tammk.com/",
            logo: "https://tammk.com/logo.png",
          }),
        },
        // Google Tag Manager Script
        {
          hid: "gtm-script",
          innerHTML: `
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MVCRRXCJ');
          `,
          type: "text/javascript",
          async: true,
        },
        // Google Analytics Script
        {
          hid: "ga-script",
          src: "https://www.googletagmanager.com/gtag/js?id=G-19JR1N5RE9",
          async: true,
        },
        {
          hid: "ga-script",
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-19JR1N5RE9');
          `,
          type: "text/javascript",
          async: true,
        },
      ],
      __dangerouslyDisableSanitizersByTagID: {
        "gtm-script": ["innerHTML"],
      },
    },
  },

  css: [
    "@fortawesome/fontawesome-svg-core/styles.css",
    "bootstrap/dist/css/bootstrap.rtl.css",
    "primevue/resources/themes/lara-light-green/theme.css",
    "primeicons/primeicons.css",
    "/node_modules/primeflex/primeflex.css",
    "~/assets/sass/main.scss",
  ],

  build: {
    analyze: process.env.NODE_ENV === "production", // Enable bundle analysis only in production
    plugins: [
      new BundleAnalyzerPlugin({
        analyzerMode: "static",
        openAnalyzer: false, // Do not automatically open in browser
      }),
    ],
    transpile: [
      "@fortawesome/vue-fontawesome",
      "@fortawesome/fontawesome-svg-core",
      "@fortawesome/free-solid-svg-icons",
      "@fortawesome/free-regular-svg-icons",
      "@fortawesome/free-brands-svg-icons",
    ],
    terser: {
      terserOptions: {
        compress: {
          drop_console: true, // Remove console.log and console.warn
        },
      },
    },
  },

  modules: [
    "nuxt-primevue",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/sitemap",
    "nuxt-gtag",
    "@nuxt/scripts",
  ],

  gtag: {
    id: "G-19JR1N5RE9",
    enabled: process.env.NODE_ENV === "production",
  },

  gtm: {
    id: "GTM-MVCRRXCJ", // Google Tag Manager ID
    pageTracking: true,
    enabled: process.env.NODE_ENV === "production", // Enable GTM only in production
  },

  runtimeConfig: {
    public: {
      googleAnalyticsId: process.env.GA_ID || "G-19JR1N5RE9",
    },
  },

  router: {
    middleware: ["redirectRoot"],
  },

  devtools: { enabled: false },

  // For static site generation (SSG)
  target: "static",

  // Add the GA tracking plugin
  // plugins: ['~/plugins/ga-tracking.client.ts'],c
  generate: {
    fallback: false, // Disable fallback
    prerender: false, // Disable prerendering
  },

  compatibilityDate: "2025-01-06",
});
