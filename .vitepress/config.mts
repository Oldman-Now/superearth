import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '暖通动力资料站',
  description: '暖通空调、动力工程专业资料库 — 规范标准、设备样本、设计手册',

  // 启用本地全文搜索
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索资料'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除搜索',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      {
        text: '规范标准',
        items: [
          { text: '锅炉房设计', link: '/standards/boiler/' },
          { text: '暖通空调', link: '/standards/hvac/' },
          { text: '消防给排水', link: '/standards/fire/' }
        ]
      },
      {
        text: '设备样本',
        items: [
          { text: '风机', link: '/samples/fan/' },
          { text: '水泵', link: '/samples/pump/' },
          { text: '热泵机组', link: '/samples/heatpump/' }
        ]
      },
      { text: '设计手册', link: '/manuals/' },
      { text: '学习笔记', link: '/notes/' },
      { text: '计算工具', link: '/tools/' }
    ],

    // 侧边栏
    sidebar: {
      '/standards/': [
        {
          text: '规范标准',
          items: [
            { text: '总览', link: '/standards/' },
            { text: '锅炉房设计', link: '/standards/boiler/' },
            { text: '暖通空调', link: '/standards/hvac/' },
            { text: '消防给排水', link: '/standards/fire/' }
          ]
        }
      ],
      '/samples/': [
        {
          text: '设备样本',
          items: [
            { text: '总览', link: '/samples/' },
            { text: '风机样本', link: '/samples/fan/' },
            { text: '水泵样本', link: '/samples/pump/' },
            { text: '热泵机组', link: '/samples/heatpump/' }
          ]
        }
      ]
    },

    // 页脚
    footer: {
      message: '暖通动力工程资料站',
      copyright: 'Copyright © 2026 个人工作资料库'
    },

    // 社交链接（暂时不显示）
    socialLinks: [],

    // 上次更新
    lastUpdated: {
      text: '最后更新'
    },

    // 文档页脚导航
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 大纲
    outline: {
      label: '本页目录'
    }
  },

  // Markdown 配置
  markdown: {
    // 支持数学公式（暖通计算可能用到）
    // math: true
  },

  // 其他
  ignoreDeadLinks: true,
  lang: 'zh-CN',
  titleTemplate: ':title - 暖通动力资料站'
})
