# AIDP Studio

《智能体AI设计模式》官方网站，基于 Astro、Vue 和 TypeScript 构建。网站围绕图书内容、六类设计模式、前沿研究、配套资源与 AIDP Studio 产品路线展开。

- 在线地址：https://guotao0628.github.io/AIDP-Studio/
- 中文首页与 `/en/` 英文入口
- 深色 / 浅色主题与响应式导航
- 5 个部分、6 类设计模式和 30 章完整目录
- 多关键词站内检索、相关度排序与关键词高亮
- 配套资料在线阅读与 Word 下载
- 版本与公开路线、FAQ、许可边界、RSS、站点地图和公开状态接口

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
corepack.cmd pnpm version:check
```

默认输出到 `dist/`。如需在本地模拟 GitHub Pages 子路径构建：

```powershell
$env:SITE_BASE = '/AIDP-Studio/'
$env:SITE_URL = 'https://guotao0628.github.io'
corepack.cmd pnpm build
```

## 发布

推送 `main` 分支后，`.github/workflows/deploy.yml` 会使用 Astro 官方 Action 构建并发布到 GitHub Pages，也可以在 GitHub Actions 中手动触发。

## 公开内容规约

官网采用 Static First 模式，只公开已经批准的图书信息、设计模式、前沿文章、配套资料和 AIDP Studio 公开路线，不公开内部实现、接口、提示词、测试记录、未授权书稿内容或未发行软件包。

每次上传前必须同步更新：

- `package.json` 的 `version`；
- `src/data/site.ts` 的 `siteMeta.version` 和 `updatedAt`；
- `src/data/releases.ts` 的公开版本记录。

随后执行 `pnpm version:check`、`pnpm check` 和 `pnpm build`。完整边界见 [PUBLIC_CONTENT_POLICY.md](PUBLIC_CONTENT_POLICY.md)，网站结构见 [ARCHITECTURE.md](ARCHITECTURE.md)。
