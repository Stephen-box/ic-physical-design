import { defineConfig } from 'vitepress'
import { katex } from '@mdit/plugin-katex'

export default defineConfig({
  base: '/ic-physical-design/',
  cleanUrls: true,
  lastUpdated: true,

  markdown: {
    config: (md) => {
      md.use(katex)
    }
  },

  head: [
    ['meta', { name: 'author', content: 'Bogues Huang' }],
    ['meta', { name: 'keywords', content: 'IC Physical Design, Digital Backend, FinFET, Standard Cell, EDA, VLSI, Innovus, Fusion Compiler' }]
  ],

  themeConfig: {
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Stephen-box/ic-physical-design' }
    ]
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'IC Physical Design',
      description: 'First-principles notes on Digital Backend, Physical Design & EDA by Bogues Huang',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: '01 · Device & Standard Cell', link: '/01-device-and-stdcell/finfet-and-standard-cell' }
        ],
        sidebar: [
          {
            text: '01 · Device & Standard Cell',
            items: [
              {
                text: 'FinFET Device Physics & Standard Cell Layout',
                link: '/01-device-and-stdcell/finfet-and-standard-cell'
              }
            ]
          }
        ],
        outline: {
          level: [2, 3],
          label: 'On this page'
        },
        footer: {
          message: 'Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> · Non-commercial reposting requires attribution and a link to the original.',
          copyright: 'Copyright © 2026 Bogues Huang'
        }
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'IC 物理设计手册',
      description: '数字后端、物理设计与 EDA 深度工程笔记 · Bogues Huang',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '01 · 器件与标准单元', link: '/zh/01-device-and-stdcell/finfet-and-standard-cell' }
        ],
        sidebar: [
          {
            text: '01 · 器件物理与标准单元',
            items: [
              {
                text: 'FinFET 器件物理与标准单元版图结构',
                link: '/zh/01-device-and-stdcell/finfet-and-standard-cell'
              }
            ]
          }
        ],
        outline: {
          level: [2, 3],
          label: '本页目录'
        },
        docFooter: {
          prev: '上一篇',
          next: '下一篇'
        },
        lastUpdated: {
          text: '最后更新'
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '目录',
        darkModeSwitchLabel: '外观',
        footer: {
          message: '本文档采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> 协议发布 · 非商业转载须保留署名与原文链接，严禁商用与洗稿。',
          copyright: 'Copyright © 2026 Bogues Huang'
        }
      }
    }
  }
})
