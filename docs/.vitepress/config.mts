import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'pwn.college Dojos',
  description:
    'Beginner-friendly, permanent reference handbook for Introduction, Linux Luminarium, and Computing 101.',

  // Matches GitHub Pages repo URL: https://ym496.github.io/pwn-handbook/
  // If you rename your repository later, update this to match.
  base: '/pwn-handbook/',

  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#58a6ff' }],
  ],

  themeConfig: {
    siteTitle: 'pwn.college Dojos',

    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Dojos',
        items: [
          { text: 'Introduction', link: '/assembly-lectures/', activeMatch: '/assembly-lectures/' },
          { text: 'Linux Luminarium', link: '/linux-luminarium/', activeMatch: '/linux-luminarium/' },
          { text: 'Computing 101', link: '/computing-101/', activeMatch: '/computing-101/' },
        ],
      },
    ],

    sidebar: {
      '/computing-101/': [
        {
          text: 'Booklet',
          items: [
            { text: 'Overview', link: '/computing-101/' },
          ],
        },
        {
          text: 'Modules (13)',
          items: [
            { text: '01 · Your First Program', link: '/computing-101/modules/01-your-first-program' },
            { text: '02 · Computer Memory', link: '/computing-101/modules/02-computer-memory' },
            { text: '03 · The Stack', link: '/computing-101/modules/03-the-stack' },
            { text: '04 · Nibbling on Numbers', link: '/computing-101/modules/04-nibbling-on-numbers' },
            { text: '05 · Software Introspection', link: '/computing-101/modules/05-software-introspection' },
            { text: '06 · Output and Input', link: '/computing-101/modules/06-output-and-input' },
            { text: '07 · Control Flow', link: '/computing-101/modules/07-control-flow' },
            { text: '08 · Endian Escapades', link: '/computing-101/modules/08-endian-escapades' },
            { text: '09 · Assembly Assortment', link: '/computing-101/modules/09-assembly-assortment' },
            { text: '10 · The Stack, Revisited', link: '/computing-101/modules/10-the-stack-revisited' },
            { text: '11 · Numbers as Strings', link: '/computing-101/modules/11-numbers-as-strings' },
            { text: '12 · Debugging Refresher', link: '/computing-101/modules/12-debugging-refresher' },
            { text: '13 · Building a Web Server', link: '/computing-101/modules/13-building-a-web-server' },
          ],
        },
        {
          text: 'Quick Reference',
          items: [
            { text: 'x86-64 Instructions', link: '/computing-101/reference/instructions' },
            { text: 'Syscalls & Registers', link: '/computing-101/reference/syscalls' },
            { text: 'Terminal & GDB Commands', link: '/computing-101/reference/commands' },
            { text: 'Plain-English Glossary', link: '/computing-101/reference/glossary' },
          ],
        },
      ],

      '/linux-luminarium/': [
        {
          text: 'Booklet',
          items: [
            { text: 'Overview', link: '/linux-luminarium/' },
          ],
        },
        {
          text: 'Modules (16)',
          items: [
            { text: '01 · Hello Hackers', link: '/linux-luminarium/modules/01-hello-hackers' },
            { text: '02 · Pondering Paths', link: '/linux-luminarium/modules/02-pondering-paths' },
            { text: '03 · Comprehending Commands', link: '/linux-luminarium/modules/03-comprehending-commands' },
            { text: '04 · Digesting Documentation', link: '/linux-luminarium/modules/04-digesting-documentation' },
            { text: '05 · File Globbing', link: '/linux-luminarium/modules/05-file-globbing' },
            { text: '06 · Practicing Piping', link: '/linux-luminarium/modules/06-practicing-piping' },
            { text: '07 · Shell Variables', link: '/linux-luminarium/modules/07-shell-variables' },
            { text: '08 · Data Manipulation', link: '/linux-luminarium/modules/08-data-manipulation' },
            { text: '09 · Processes and Jobs', link: '/linux-luminarium/modules/09-processes-and-jobs' },
            { text: '10 · Untangling Users', link: '/linux-luminarium/modules/10-untangling-users' },
            { text: '11 · Perceiving Permissions', link: '/linux-luminarium/modules/11-perceiving-permissions' },
            { text: '12 · Chaining Commands', link: '/linux-luminarium/modules/12-chaining-commands' },
            { text: '13 · Terminal Multiplexing', link: '/linux-luminarium/modules/13-terminal-multiplexing' },
            { text: '14 · Pondering PATH', link: '/linux-luminarium/modules/14-pondering-path' },
            { text: '15 · Silly Shenanigans', link: '/linux-luminarium/modules/15-silly-shenanigans' },
            { text: '16 · Daring Destruction', link: '/linux-luminarium/modules/16-daring-destruction' },
          ],
        },
        {
          text: 'Quick Reference',
          items: [
            { text: 'Command Cheatsheet', link: '/linux-luminarium/reference/commands' },
            { text: 'Operators & Shortcuts', link: '/linux-luminarium/reference/shortcuts' },
            { text: 'Plain-English Glossary', link: '/linux-luminarium/reference/glossary' },
          ],
        },
      ],

      '/assembly-lectures/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Overview', link: '/assembly-lectures/' },
          ],
        },
        {
          text: 'Slide-Illustrated Guides',
          items: [
            { text: '01 · Computer Architecture', link: '/assembly-lectures/lectures/01-computer-architecture' },
            { text: '02 · Assembly Language', link: '/assembly-lectures/lectures/02-assembly' },
            { text: '03 · Registers', link: '/assembly-lectures/lectures/03-registers' },
            { text: '04 · Memory', link: '/assembly-lectures/lectures/04-memory' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    docFooter: {
      prev: 'Previous',
      next: 'Next',
    },

    footer: {
      message: 'Built with VitePress for pwn.college study & quick reference.',
      copyright: 'ym496 · Cybersecurity Notes',
    },
  },
})
