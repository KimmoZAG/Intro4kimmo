# Intro4kimmo

张睿诚（Kimmo Zhang）的[个人主页](https://kimmozag.github.io/Intro4kimmo/)，包含实习、项目、教育经历和研究成果。

站点使用 React、TypeScript、Vite 和 lucide-react，支持按方向筛选项目及切换明暗主题。主页内容维护在 `src/portfolio.ts`。

## 本地开发

建议使用 Node.js 22。

```bash
npm ci
npm run dev
```

## 构建与部署

```bash
npm run build
```

构建产物位于 `dist/`。推送到 `main` 后，`.github/workflows/deploy.yml` 会自动部署到 GitHub Pages。仓库的 Settings → Pages 中，部署来源应为 GitHub Actions。
