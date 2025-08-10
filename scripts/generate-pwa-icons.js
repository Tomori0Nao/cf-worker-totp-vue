// 简单的PWA图标生成脚本
// 使用方法: node scripts/generate-pwa-icons.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件的目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 确保public目录存在
const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 创建一个简单的SVG图标
const createSvgIcon = (size, color = '#1976D2') => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${size / 4}" fill="${color}"/>
  <text x="${size / 2}" y="${size / 2}" font-family="Arial" font-size="${size / 4}" fill="white" text-anchor="middle" dominant-baseline="middle">TOTP</text>
</svg>`;
};

// 创建SVG图标文件
const createIconFile = (filename, size, color) => {
  const filePath = path.join(publicDir, filename);
  fs.writeFileSync(filePath, createSvgIcon(size, color));
  console.log(`Created ${filename}`);
};

// 创建一个简单的HTML文件，可以用来生成PNG图标
const createHtmlForPng = (size, filename) => {
  const html = `<!DOCTYPE html>
<html>
<head>
  <title>PWA Icon ${size}x${size}</title>
  <style>
    body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; background: white; }
    .icon { width: ${size}px; height: ${size}px; background: #1976D2; border-radius: ${size / 4}px; display: flex; justify-content: center; align-items: center; color: white; font-family: Arial; font-size: ${size / 4}px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="icon">TOTP</div>
  <script>
    // 提示用户如何保存为PNG
    alert('请使用浏览器的截图功能捕获此图标，然后保存为 ${filename}');
  </script>
</body>
</html>`;

  const filePath = path.join(publicDir, `generate-${filename.replace('.png', '.html')}`);
  fs.writeFileSync(filePath, html);
  console.log(`Created HTML template for ${filename} at ${filePath}`);
};

// 生成所需的图标文件
console.log('生成PWA图标占位符...');

// 创建SVG图标
createIconFile('masked-icon.svg', 512);

// 创建HTML模板，用于生成PNG图标
createHtmlForPng(192, 'pwa-192x192.png');
createHtmlForPng(512, 'pwa-512x512.png');
createHtmlForPng(180, 'apple-touch-icon.png');

console.log('\n图标生成完成！');
console.log('\n请按照以下步骤完成图标创建：');
console.log('1. 在浏览器中打开生成的HTML文件');
console.log('2. 使用浏览器的截图功能捕获图标');
console.log('3. 将截图保存为相应的PNG文件名');
console.log('4. 将PNG文件放在public目录中');
console.log('\n或者，您可以按照README-PWA.md中的指南创建专业的图标。');