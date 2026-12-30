import { defineConfig } from "vitepress-theme-async/config";
// import links from "./data/links.json";

export default defineConfig({
  srcDir: "./",
  rewrites: {
    "posts/(.*)": "(.*)",
  },
  title: "白云苍狗",
  titleTemplate: ":title - 白云苍狗的小站",
  description: "这里是白云苍狗的小站，记录着一些日常、作品、笔记、小工具。",
  sitemap: {
    hostname: "https://www.imalun.com",
  },
  cleanUrls: true,
  markdown: {
    theme: {
      light: "github-light",
      dark: "one-dark-pro",
    },
    config(md) {
      const defaultRender = md.renderer.rules.image;

      if (!defaultRender) return;

      md.renderer.rules.image = (tokens, idx, options, env, self) => {
        tokens[idx].attrSet("referrerpolicy", "no-referrer");
        return defaultRender(tokens, idx, options, env, self);
      };
    },
  },
  head: [
    [
      'script',
      { id: 'baidutongji' },
      `var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?bbad9d8e1fd8e044d365c2ce0d114c73";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();`
    ]
  ],
  themeConfig: {
    author: "白云苍狗",
    user: {
      name: "白云苍狗",
      firstName: "",
      lastName: "",
      email: "admin@imalun.com",
      domain: "https://www.imalun.com",
      avatar: "https://www.imalun.com/images/avatar.jpg?v=2",
      describe: "醒，亦在人间；梦，亦在人间。",
      ruleText: "暂不接受个人博客以外的友链申请，确保您的网站内容积极向上，文章至少30篇，原创70%以上，独立域名并且部署HTTPS。",
    },
    favicon: {
      logo: "https://counter.imalun.com/www.imalun.com?theme=rule34",
      icon16: "/favicon-16x16.png",
      icon32: "/favicon-32x32.png",
      appleTouchIcon: "/apple-touch-icon.png",
      webmanifest: "/site.webmanifest",
      visibilitychange: true,
    },
    topBars: [
      {
        title: "Home",
        url: "/",
      },
      {
        title: "Archives",
        url: "/archives/",
      },
      {
        title: "Links",
        url: "/links/",
      },
      {
        title: "Projects",
        url: "/projects/",
      },
      {
        title: "About",
        url: "/about/",
      },
    ],
    page: {
      archives: "/archives/",
    },
    banner: {
     type: "video",
     bgurl: "//cdn.moji.com/websrc/video/autumn20190924.mp4",
    },
    sidebar: {
      typedTextPrefix: "I`m",
      typedText: ["Web Developer"],
      info: [
        {
          key: "residence",
          val: "Mars",
        },
        {
          key: "city",
          val: "WuHan",
        },
        {
          key: "age",
          val: "18",
        },
      ],
      social: [
        {
          icon: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M32 524.18q0 155.64 89.52 279.84t232.02 173.91q5.64 0.93 9.39 0.93t6.09-1.41 3.75-2.82 1.89-4.68 0.48-4.68v-94.23q-34.68 3.75-61.89-0.48t-42.66-13.14-27.18-22.02-15.93-23.91-8.43-22.5-5.16-13.59q-8.43-14.07-25.32-25.77t-25.32-18.75-1.89-13.59q46.89-24.39 105.93 61.89 31.89 47.82 111.57 28.14 9.39-38.43 37.5-65.64Q307.61 722 255.11 661.04t-52.5-148.14q0-81.57 51.57-141.57-20.64-60.93 5.64-128.43 27.18-1.89 60.93 10.77t47.34 21.57 23.91 16.41q53.43-15 120.48-15t121.41 15q12.18-8.43 27.18-17.82t45.93-20.16 57.18-8.91q25.32 66.57 6.57 126.57 52.5 60 52.5 141.57 0 87.18-53.43 148.59t-161.25 80.16q40.32 40.32 40.32 97.5v120.93q0 0.93 0.93 2.82 0 5.64 0.48 8.43t4.23 5.64 11.25 2.82q143.43-48.75 234.84-173.91t91.41-281.73q0-97.5-37.98-186.57t-102.18-153.27-153.27-102.18T512.03 44.15 325.46 82.13 172.19 184.31t-102.18 153.27-37.98 186.57z"></path></svg>`,
          url: "https://github.com/MaLuns",
          name: "Github",
        },
        {
          icon: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M512 962C263.46464844 962 62 760.53535156 62 512S263.46464844 62 512 62s450 201.46464844 450 450-201.46464844 450-450 450z m227.76767578-499.99482422h-255.53320312a22.23017578 22.23017578 0 0 0-22.22929688 22.23017578l-0.02285156 55.55214844c0 12.2625 9.94482422 22.23017578 22.20732422 22.23017578h155.5875c12.28535156 0 22.23017578 9.94482422 22.23017578 22.20732422v11.11464844a66.66767578 66.66767578 0 0 1-66.66767578 66.66767578h-211.13964844a22.23017578 22.23017578 0 0 1-22.20732422-22.23017578V428.68232422a66.66767578 66.66767578 0 0 1 66.64482422-66.66767578h311.08535156a22.23017578 22.23017578 0 0 0 22.20732422-22.22929688l0.06767578-55.55302734a22.23017578 22.23017578 0 0 0-22.20820312-22.23017578H428.6375a166.65820313 166.65820313 0 0 0-166.65820313 166.68017578V739.76855469c0 12.28447266 9.94570313 22.23017578 22.23105469 22.23017578h327.77929688a149.98535156 149.98535156 0 0 0 149.98535156-149.98535156V484.2125a22.23017578 22.23017578 0 0 0-22.23017578-22.20732422z"></path></svg>`,
          url: "https://gitee.com/ml13",
          name: "Gitee",
        },
        {
          icon: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M360.896 183.968L269.984 95.872s-14.208-17.472 9.824-37.248c24.16-19.648 25.376-10.912 33.504-5.472s135.2 130.816 135.2 130.816h-87.616z m301.952 3.264l90.912-88.096s14.208-17.472-9.824-37.248c-24.032-19.648-25.376-10.912-33.504-5.472s-135.2 130.816-135.2 130.816h87.616z m341.152 163.104c-3.264-137.984-123.168-164.192-123.168-164.192s-614.336-4.96-742.496 0C10.176 222.304 20 350.336 20 350.336s1.696 274.272-0.128 413.12c13.824 138.848 120.864 160.928 120.864 160.928s42.72 0.864 73.92 0.864c3.264 8.992 5.696 52.544 54.24 52.544 48.416 0 54.24-52.544 54.24-52.544s354.88-1.696 384.352-1.696c1.696 14.816 8.992 54.976 57.536 54.24 48.416-0.864 51.712-57.536 51.712-57.536s16.384-1.696 65.664 0c114.944-21.376 121.6-156.064 121.6-156.064s-1.568-275.872 0-413.856z m-98.912 439.232c0 21.728-17.248 39.456-38.464 39.456H167.2c-21.248 0-38.464-17.6-38.464-39.456V326.336c0-21.728 17.248-39.456 38.464-39.456h699.424c21.248 0 38.464 17.6 38.464 39.456v463.232zM202.4 457.152l205.344-39.456 15.52 77.184-203.648 39.456z m638.976 0l-205.344-39.456-15.648 77.184 203.776 39.456z m-418.08 191.392s45.152 81.312 95.264-26.336c48.416 105.088 101.824 27.904 101.824 27.904l30.336 19.776s-56.672 91.136-131.424 22.208c-63.232 68.928-129.728-21.952-129.728-21.952l33.728-21.6z"></path></svg>`,
          url: "https://space.bilibili.com/12763040/channel/seriesdetail?sid=3170241",
          name: "Weibo",
        },
        {
          icon: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M162.47466667 69.26791111h699.05066666a93.20675555 93.20675555 0 0 1 93.20675556 93.20675556v559.24053333c0 128.69522773-104.32166115 233.01688889-233.01688889 233.01688889H302.2848c-128.69522773 0-233.01688889-104.32166115-233.01688889-233.01688889V162.47466667a93.20675555 93.20675555 0 0 1 93.20675556-93.20675556z m139.81013333 745.65404444a93.20675555 93.20675555 0 1 0 0-186.4135111 93.20675555 93.20675555 0 0 0 0 186.4135111z m512.63715555-46.60337777c0-308.86388622-250.37664711-559.24053333-559.24053333-559.24053333a46.60337778 46.60337778 0 1 0 0 93.20675555c257.39045547 0 466.03377778 208.64332231 466.03377778 466.03377778a46.60337778 46.60337778 0 1 0 93.20675555 0z m-209.7152 0c0-193.03119075-156.49414258-349.52533333-349.52533333-349.52533333a46.60337778 46.60337778 0 1 0 0 93.20675555c141.55776 0 256.31857778 114.76081778 256.31857778 256.31857778a46.60337778 46.60337778 0 1 0 93.20675555 0z"></path></svg>`,
          url: "/atom.xml",
          name: "RSS",
        },
      ],
    },
    footer: {
      powered: {
        enable: true,
      },
      beian: {
        enable: false,
      },
      copyrightYear: "2019",
      liveTime: {
        enable: true,
        prefix: "footer.tips",
        startTime: "11/19/2019 17:00:00",
      },
    },
    cover: {
      default: "/images/logo/def_post_cover.png",
    },
    links: "https://api.imalun.com/api/links",
    rightside: {
      readmode: true,
      aside: false,
    },
    outline: {
      level: [2, 6],
    },
    indexGenerator: {
      perPage: 8,
      static: true,
    },
    archiveGenerator: {
      dateFmt: "YYYY",
      static: true,
    },
    rss: {
      enable: true,
      baseUrl: "https://www.imalun.com",
      fileName: "atom.xml",
    },
    noticeOutdate: {
      enable: true,
    },
    search: {
      provider: "local",
    },
    reward: {
      methods: [
        { name: "微信", path: "/images/reward/wx_pay.jpg" },
        { name: "支付宝", path: "/images/reward/alipay.jpg" },
        { name: "QQ", path: "/images/reward/qq_pay.jpg" },
      ],
    },
  },
});
