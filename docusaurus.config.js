// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Эфилизм',
  tagline: 'Философия прекращения страдания',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://efilism.example.com', // Замени на свой домен
  baseUrl: '/',

  organizationName: 'your-github-username', // Замени
  projectName: 'efilism-site', // Замени на имя репозитория

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // editUrl: 'https://github.com/your-username/efilism-site/tree/main/',
        },
        blog: false, // Отключаем блог, если не нужен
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
        title: 'Эфилизм',
        logo: {
          alt: 'Эфилизм',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Документация',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Разделы',
            items: [
              {
                label: 'Введение',
                to: '/docs/intro/about',
              },
              {
                label: 'Основные позиции',
                to: '/docs/positions/efilism',
              },
              {
                label: 'Аргументация',
                to: '/docs/arguments/main',
              },
            ],
          },
          {
            title: 'Дополнительно',
            items: [
              {
                label: 'Глоссарий',
                to: '/docs/additional/glossary',
              },
              {
                label: 'Источники',
                to: '/docs/additional/sources',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Эфилизм. Создано с помощью Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
