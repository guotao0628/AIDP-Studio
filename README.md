# AIDP Studio

《智能体AI设计模式》官方网站，基于 Astro、Vue 和 TypeScript 构建。网站围绕图书内容、前沿研究、配套资源与 AIDP Studio 产品路线展开。

- 在线地址：https://guotao0628.github.io/AIDP-Studio/
- 中文首页与 `/en/` 英文入口
- 深色 / 浅色主题与响应式导航
- 5 个部分、6 类设计模式和 30 章完整目录
- 多关键词站内检索、相关度排序与关键词高亮
- 配套资料在线阅读与 Word 下载

## 本地运行

需要 Node.js 24 或更高版本。

```powershell
corepack.cmd pnpm install --frozen-lockfile
corepack.cmd pnpm dev
```

构建检查：

```powershell
corepack.cmd pnpm check
corepack.cmd pnpm build
```

默认输出到 `dist/`。如需在本地模拟 GitHub Pages 子路径构建：

```powershell
$env:SITE_BASE = '/AIDP-Studio/'
$env:SITE_URL = 'https://guotao0628.github.io'
corepack.cmd pnpm build
```

## 发布

推送 `main` 分支后，`.github/workflows/deploy.yml` 会使用 Astro 官方 Action 构建并发布到 GitHub Pages，也可以在 GitHub Actions 中手动触发。
