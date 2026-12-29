// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'djay Pro Docs Proposal',
  tagline: 'Proposed information architecture and starter docs for Algoriddim djay Pro',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // GitHub Pages production URL & base path
  url: 'https://disastrid.github.io',
  baseUrl: '/djay-pro-docs-proposal/',

  // GitHub Pages deployment config
  organizationName: 'disastrid',
  projectName: 'djay-pro-docs-proposal',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/disastrid/djay-pro-docs-proposal/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'djay Pro Docs Proposal',
        logo: {
          alt: 'djay Pro Docs Proposal Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Docs',
          },
          {
            type: 'custom-platformDropdown',
            position: 'left',
          },
          {
            href: 'https://github.com/disastrid/djay-pro-docs-proposal',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Get Started',
                to: '/docs/first-steps',
              },
              {
                label: 'Crossfader FX (PRO)',
                to: '/docs/modulation/crossfader-fx',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'Algoriddim Help Center',
                href: 'https://help.algoriddim.com/',
              },
              {
                label: 'Free vs Pro',
                href: 'https://help.algoriddim.com/topic/first-steps/free-vs-pro',
              },
            ],
          },
          {
            title: 'Project',
            items: [
              {
                label: 'Assessment Notes',
                to: '/docs/assessment/task-1-rationale',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/disastrid/djay-pro-docs-proposal',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} djay Pro Docs Proposal. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
