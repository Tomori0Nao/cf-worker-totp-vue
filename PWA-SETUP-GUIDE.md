# PWA 设置指南

本项目已添加 PWA (Progressive Web App) 支持，使应用可以像原生应用一样安装到设备上，并提供离线访问功能。本指南将帮助您完成 PWA 的设置和测试。

## 快速开始

按照以下步骤完成 PWA 设置：

1. 生成基本的 PWA 图标：
   ```bash
   npm run generate-icons
   ```

2. 按照生成的 HTML 文件中的指导，创建所需的 PNG 图标：
   - 在浏览器中打开 `public/generate-pwa-192x192.html`
   - 使用浏览器的截图功能捕获图标
   - 将截图保存为 `public/pwa-192x192.png`
   - 对其他图标文件重复此过程

3. 构建项目：
   ```bash
   npm run build
   ```

4. 预览构建结果：
   ```bash
   npm run preview
   ```

5. 在浏览器中打开预览 URL，测试 PWA 功能

## 所需的图标文件

为了完成 PWA 配置，您需要在 `public` 目录中提供以下图标文件：

- `pwa-192x192.png` - 192x192 像素的 PNG 图标
- `pwa-512x512.png` - 512x512 像素的 PNG 图标
- `favicon.ico` - 网站图标
- `apple-touch-icon.png` - 180x180 像素的 PNG 图标，用于 iOS 设备
- `masked-icon.svg` - SVG 格式的图标，用于某些平台的自适应图标

## 创建专业图标

如果您想创建专业的图标，而不是使用生成的占位符，请参考 `README-PWA.md` 文件，其中包含了创建和添加专业 PWA 图标的详细指南。

## 测试 PWA 功能

完成图标添加和项目构建后，您可以测试 PWA 功能：

1. 在 Chrome 浏览器中打开预览 URL
2. 打开开发者工具 (F12 或右键 -> 检查)
3. 切换到 "Application" 标签
4. 在左侧面板中查看 "Service Workers" 和 "Manifest" 部分，确认它们已正确配置
5. 在 Chrome 地址栏右侧，您应该能看到一个安装图标，点击它可以将应用安装到您的设备上

## PWA 功能

成功设置后，您的应用将具有以下 PWA 功能：

- **可安装性**：用户可以将应用添加到主屏幕
- **离线工作**：应用可以在没有网络连接的情况下工作
- **快速加载**：应用资源会被缓存，提供更快的加载体验
- **自动更新**：当有新版本可用时，应用会自动更新

## 故障排除

如果您在设置或测试 PWA 功能时遇到问题，请检查：

1. 所有必需的图标文件是否都已放置在 `public` 目录中
2. 图标文件的尺寸和格式是否正确
3. 构建过程是否成功完成，没有错误
4. 是否使用 HTTPS 或 localhost 访问应用（PWA 功能需要安全上下文）

## 进一步阅读

- [MDN Web Docs: Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [web.dev: Progressive Web Apps](https://web.dev/progressive-web-apps/)
- [Vite PWA Plugin Documentation](https://vite-pwa-org.netlify.app/)