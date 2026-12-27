# AIDP Studio

《大模型设计模式》官方网站，基于 Astro、Vue 和 TypeScript 构建。网站围绕图书内容、六类设计模式、前沿研究、配套资源与 AIDP Studio 产品路线展开。

- 在线地址：https://guotao0628.github.io/AIDP-Studio/
- 中文首页与 `/en/` 英文入口
- 深色、浅色和纸张主题，响应式导航与键盘快捷检索
- 5 个部分、6 类设计模式和 30 章完整目录
- 多关键词站内检索、相关度排序与关键词高亮
- 配套资料在线阅读与 Word 下载
- 版本与公开路线、FAQ、许可边界、RSS、站点地图和公开状态接口

## UI 3.1 Minimal 阅读与演示

- 在首页知识地图切换流程图、知识图谱、树状目录和列表。演示时用左右键切换模式家族，按 Esc 退出。SVG 与 PNG 导出完整六类图谱。
- 通过书本图标或手机菜单进入 `/reading/`。中英文页面共用当前浏览器的进度、收藏和笔记。进度按标为已读的章节计算，推荐序和专题文章单独记录。阅读目标为 1 至 30 章。
- 阅读记录保存在浏览器 localStorage。JSON 备份包含笔记明文，导入会覆盖已有记录。Markdown 只导出笔记。请妥善保管本地文件。
- 专题文章和推荐序支持字号、行距、宽度和专注模式。检索支持常见术语的拼音及别名，如 weitiao、zhinengti、RAG。
- Studio 页面展示规划中的三种形态。终端只解释 rag 和 agent 两个预设词，不执行系统命令。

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

## 视觉回归

生产构建后运行 `pnpm test:visual`。用 `pnpm test:contrast` 检查三套主题中可见 HTML 文本与纯色背景的对比度。自动检查不覆盖图片、复杂叠层、伪元素及所有交互状态。测试工具使用 Playwright、pngjs 和本机 Edge，运行时可从项目、Node 安装目录或 NODE_PATH 解析这两个测试包。独立安装测试工具时可在单独的工具目录安装它们并设置 NODE_PATH。它们不进入生产包。

测试遍历构建产物，检查不同视口宽度、图片说明、表单标签及重复 ID，再操作主题、图谱导出、阅读备份、检索与模拟终端。截图写入 `tmp/visual/`，按网格比较色彩和尺寸。人工核对视觉变化后可运行 `pnpm test:visual --update` 更新 `scripts/visual-baseline.json`。基线使用 Windows Edge 和系统字体，其他平台的字体差异可能触发告警。此测试不替代真实设备、无障碍审计或线上性能采样。

## 发布

推送 `main` 分支后，`.github/workflows/deploy.yml` 会使用 Astro 官方 Action 构建并发布到 GitHub Pages，也可以在 GitHub Actions 中手动触发。

## 公开内容规约

官网采用 Static First 模式，只公开已经批准的图书信息、设计模式、前沿文章、配套资料和 AIDP Studio 公开路线，不公开内部实现、接口、提示词、测试记录、未授权书稿内容或未发行软件包。

每次上传前必须同步更新：

- `package.json` 的 `version`；
- `src/data/site.ts` 的 `siteMeta.version` 和 `updatedAt`；
- `src/data/releases.ts` 的公开版本记录。

随后执行 `pnpm version:check`、`pnpm check` 和 `pnpm build`。完整边界见 [PUBLIC_CONTENT_POLICY.md](PUBLIC_CONTENT_POLICY.md)，网站结构见 [ARCHITECTURE.md](ARCHITECTURE.md)。
