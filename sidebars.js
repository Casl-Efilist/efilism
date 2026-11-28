// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: '1. Введение',
      items: [
        'intro/about',
        'intro/how-to-use',
      ],
    },
    {
      type: 'category',
      label: '2. Основные позиции',
      items: [
        'positions/efilism',
        'positions/antinatalism',
        'positions/difference',
      ],
    },
    {
      type: 'category',
      label: '3. Аргументация',
      items: [
        'arguments/main',
        'arguments/benatar',
        'arguments/other',
      ],
    },
    {
      type: 'category',
      label: '4. Возражения и ответы',
      items: [
        'objections/common',
      ],
    },
    {
      type: 'category',
      label: '5. Разборы',
      items: [
        'analyses/example',
      ],
    },
    {
      type: 'category',
      label: '6. Дополнительно',
      items: [
        'additional/glossary',
        'additional/sources',
      ],
    },
  ],
};

export default sidebars;
