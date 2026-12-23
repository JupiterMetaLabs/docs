// Load .env file into process.env (falls back gracefully if file is missing)
require('dotenv').config();

// ── Generate docs-content.json for the AI chatbot ────────────────────────────
// Runs every time Docusaurus starts or builds. Reads all .md files from /docs
// and writes them to /static/docs-content.json so the widget can fetch them.
(function generateDocsContent() {
  const fs   = require('fs');
  const path = require('path');
  const docsDir   = path.join(__dirname, 'docs');
  const outputDir = path.join(__dirname, 'static');

  function slugify(text) {
    return text.toString().toLowerCase()
      .replace(/\s+/g, '-')           
      .replace(/[^\w\-]+/g, '')       
      .replace(/\-\-+/g, '-')         
      .replace(/^-+/, '')             
      .replace(/-+$/, '');            
  }

  try {
    const files = fs.readdirSync(docsDir)
      .filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
      .sort();

    const allSections = [];

    let sectionId = 0;
    files.forEach(file => {
      const content = fs.readFileSync(path.join(docsDir, file), 'utf-8');
      const fileName = file.replace(/\.mdx?$/, '');
      
      const lines = content.split('\n');
      let mainTitle = fileName.charAt(0).toUpperCase() + fileName.slice(1);
      const fmMatch = content.match(/^title: (.*)$/m);
      if (fmMatch) mainTitle = fmMatch[1].trim();

      let currentTitle = mainTitle;
      let currentContent = [];
      let currentAnchor = '';
      
      lines.forEach(line => {
        // Match headers #, ##, ### (ignoring # for main title if it matches mainTitle)
        const match = line.match(/^(#+)\s+(.*)$/);
        if (match) {
          const depth = match[1].length;
          const title = match[2].trim();

          // If we found a new header, push previous section
          if (currentContent.length > 0 || currentTitle !== mainTitle) {
            allSections.push({
              id: sectionId++,
              name: fileName,
              parentTitle: mainTitle,
              title: currentTitle,
              content: currentContent.join('\n').trim(),
              anchor: currentAnchor
            });
          }
          currentTitle = title;
          currentAnchor = slugify(currentTitle);
          currentContent = [];
        } else {
          // Filter out frontmatter delimiters
          if (line.trim() !== '---') {
            currentContent.push(line);
          }
        }
      });
      
      if (currentContent.length > 0 || currentTitle !== mainTitle) {
        allSections.push({
          id: sectionId++,
          name: fileName,
          parentTitle: mainTitle,
          title: currentTitle,
          content: currentContent.join('\n').trim(),
          anchor: currentAnchor
        });
      }
    });

    fs.writeFileSync(
      path.join(outputDir, 'docs-content.json'),
      JSON.stringify({ pages: allSections })
    );
    console.log(`[chatbot] Indexed ${allSections.length} doc sections → static/docs-content.json`);
  } catch (e) {
    console.warn('[chatbot] Could not generate docs-content.json:', e.message);
  }
})();

module.exports = {
    title: 'JMDT Documentation',

    // ── Chatbot Widget API Key ────────────────────────────────────────────────
    // Add your Gemini API key to .env:  GEMINI_API_KEY=your_key_here
    // .env is git-ignored — never commit it.
    customFields: {
        geminiApiKey: process.env.GEMINI_API_KEY || 'DT_GEMINI_API_KEY_PLACEHOLDER',
    },

    tagline: 'EVM-compatible Layer 2 network that settles to Ethereum',
    url: 'https://docs.jmdt.io',
    baseUrl: '/',
    onBrokenLinks: 'warn',
    onBrokenMarkdownLinks: 'warn',
    favicon: 'img/Frame_12.png',
    organizationName: 'JupiterMeta',
    projectName: 'docs',
    trailingSlash: false,

    headTags: [
        {
            tagName: 'link',
            attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
            tagName: 'link',
            attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        },
    ],

    themes: ['@docusaurus/theme-mermaid'],

    plugins: [
        // Webpack 5.114 validates webpackbar 6's display options as ProgressPlugin options.
        // Omit just the progress display while retaining Webpack's config checks.
        () => ({
            name: 'omit-incompatible-progress-display',
            configureWebpack(config) {
                config.plugins = config.plugins.filter(plugin => plugin?.constructor?.name !== 'WebpackBarPlugin');
                return {};
            },
        }),
        // X (Twitter) conversion tracking base code — headTags does not support
        // inline scripts, so this is injected via the plugin injectHtmlTags API.
        function xConversionPixel() {
            return {
                name: 'x-conversion-pixel',
                injectHtmlTags() {
                    return {
                        headTags: [
                            {
                                tagName: 'script',
                                innerHTML: `
(function () {
  // X inserts decorative conversion beacons asynchronously.
  function markPixel(img) {
    if (img instanceof HTMLImageElement && !img.hasAttribute('alt') &&
        (img.src.startsWith('https://t.co/1/i/adsct?') ||
         img.src.startsWith('https://analytics.twitter.com/1/i/adsct?'))) {
      img.alt = '';
    }
  }
  new MutationObserver(function (records) {
    for (const record of records) {
      if (record.type === 'attributes') markPixel(record.target);
      for (const node of record.addedNodes) {
        markPixel(node);
        if (node.firstElementChild) node.querySelectorAll('img').forEach(markPixel);
      }
    }
  }).observe(document.documentElement, {subtree: true, childList: true, attributeFilter: ['src']});
})();
!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');twq('config','recrv');`,
                            },
                        ],
                    };
                },
            };
        },
    ],

    themeConfig: {
        navbar: {
            title: '',
            logo: {
                alt: 'JMDT documentation home',
                src: 'icons/jmdt_logo.svg',
                srcDark: 'icons/jmdt_logo.svg',
            },
            items: [
                { type: 'doc', docId: 'intro', position: 'left', label: 'Docs' },
                { type: 'docsVersionDropdown', position: 'right' },
                { href: 'https://jmdt.io', label: 'jmdt.io', position: 'right' },
                { href: 'https://github.com/JupiterMetaLabs/docs', label: 'GitHub', position: 'right' },
            ],
        },
        footer: {
            // style: 'dark',
            links: [
                {
                    title: 'Links',
                    items: [
                        { label: 'JMDT', to: 'https://jmdt.io' },
                        { label: 'GitHub', to: 'https://github.com/JupiterMetaLabs/docs' },
                    ],
                },
                {
                    title: 'Community',
                    items: [
                        { label: 'LinkedIn', href: 'https://www.linkedin.com/company/jmdt-blockchain' },
                        { label: 'Twitter', href: 'https://x.com/jmdtblockchain' },
                        { label: 'Farcaster', href: 'https://farcaster.xyz/jmdt' },
                        { label: 'Discord', href: 'https://discord.gg/ntNU3Qed' },
                    ],
                },
            ],
            copyright: `© ${new Date().getFullYear()} JMDT. All Rights Reserved.`,
        },
        colorMode: {
            defaultMode: 'dark', // Ensuring default dark mode to match JMDT.io
            disableSwitch: false,
            respectPrefersColorScheme: true,
        },

        // ── SEO: Global default meta tags injected on every page ─────────────
        metadata: [
            { name: 'keywords', content: 'JMDT, Jupiter Meta Data Token, Ethereum Layer 2, EVM, AVC, Ordo, Auspex, STARK proofs, ThebeDB, Decentralized Identity, DID, L2 Blockchain, smart contracts, Web3' },
            { name: 'author', content: 'JupiterMetaLabs' },
            // Open Graph defaults for all doc pages
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: 'JMDT Documentation' },
            { property: 'og:image', content: 'https://docs.jmdt.io/img/og-new.png' },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            // Twitter Card defaults for all pages
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:site', content: '@JMDT' },
            { name: 'twitter:image', content: 'https://docs.jmdt.io/img/og-new.png' },
        ],
    },

    presets: [
        [
            '@docusaurus/preset-classic',
            {
                docs: {
                    sidebarPath: require.resolve('./sidebars.js'),
                    editUrl: 'https://github.com/JupiterMetaLabs/docs/edit/main/',
                    // ── AEO: Breadcrumb structured data for every doc page ─────────
                    breadcrumbs: true,
                    // Keep archived versions accessible for historical reference.
                    lastVersion: '3.0.0',
                    versions: {
                        current: { label: 'Next (unreleased)', path: 'next' },
                        '3.0.0': { label: '3.0.0 (current)' },
                        '2.0': { label: '2.0.x (unsupported)', banner: 'unmaintained' },
                        '1.x': { label: '1.x (unsupported)', banner: 'unmaintained' },
                    },
                },
                // ── SEO: Sitemap auto-generation ─────────────────────────────────
                sitemap: {
                    changefreq: 'weekly',
                    priority: 0.8,
                    ignorePatterns: ['/tags/**', '/docs/next/**'],
                    filename: 'sitemap.xml',
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            },
        ],
    ],

    markdown: { mermaid: true },
};