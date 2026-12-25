# AIDP Studio 官网架构基线

## 定位

官网采用 Static First 模式，使用 Astro 生成静态页面，使用 Vue 支撑局部交互。公开页面只读取 `src/data/` 中已经批准公开的数据，不调用内部服务，也不上传访问者数据。

## 信息架构

- 首页：图书、设计模式、前沿研究、实践路线和公开状态的总入口；
- 图书：出版版目录、阅读框架和设计模式索引；
- 模式：按六类模式浏览工程问题与章节入口；
- 前沿：围绕模式、证据、边界和责任的研究文章；
- Studio：桌面端、CLI 和第三方库的公开规划；
- 公开信息：版本与路线、FAQ、许可边界和机器可读状态接口；
- 配套资料：在线阅读与下载入口，保留原有 URL 以维护外部链接。

## 数据边界

- `src/data/site.ts`：网站状态、版本、维护者、外部链接和学习路径；
- `src/data/releases.ts`：网站公开版本记录；
- `src/data/faq.ts`：公开问答；
- `src/data/book.ts`、`contents.ts`：图书和目录；
- `src/data/frontier.ts`：前沿文章；
- `src/data/platform.ts`：栏目和 Studio 路线。

## 发布流程

每次发布前依次执行：

```text
pnpm version:check
pnpm check
pnpm build
```

GitHub Actions 在推送 `main` 时检查版本是否相对上一次提交递增，并使用 `SITE_BASE` 与 `SITE_URL` 构建 GitHub Pages。
