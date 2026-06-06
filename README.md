# Self-Web

`Self-Web` 是 study996-not 的个人主页静态站，用于展示项目实践、学习轨迹、工具实验和长期思考。它可以直接部署到 GitHub Pages，不需要构建流程。

## 这次改版方向

- 修正主页从通用模板到个人主页的表达，让首屏更快说明“我是谁、这里展示什么”。
- 强化项目区，把项目卡片改成真正的作品入口，并保留后续替换真实案例的空间。
- 调整视觉系统，使用更清爽的浅色背景、克制的青绿/珊瑚/靛蓝点缀和稳定的卡片比例。
- 优化移动端布局，确保首屏、卡片、导航和联系入口在窄屏下不横向溢出。

## 文件结构

- `index.html`：网站入口和页面结构。
- `styles.css`：视觉系统、布局和响应式样式。
- `script.js`：个人信息、项目、能力、时间线和记录列表的数据。
- `assets/`：首屏和项目视觉资源。
- `.nojekyll`：让 GitHub Pages 按普通静态文件发布。

## 替换个人信息

打开 `script.js`，优先替换顶部的 `profile`：

```js
const profile = {
  name: "你的名称",
  shortName: "主页简称",
  headline: "你的个人标题",
  bio: "你的简介",
  email: "you@example.com",
  github: "https://github.com/yourname",
};
```

然后继续替换 `projects`、`capabilities`、`timeline` 和 `writing` 中的内容。图片可以放到 `assets/` 目录，再把对应路径改成 `./assets/your-image.webp`。

## GitHub Pages 部署

1. 把文件推送到仓库的 `main` 分支根目录。
2. 打开仓库的 `Settings` -> `Pages`。
3. 在 `Build and deployment` 中选择 `Deploy from a branch`。
4. Branch 选择 `main`，目录选择 `/root`。
5. 保存后等待 GitHub Pages 发布完成。

当前仓库发布地址通常为：

```text
https://study996-not.github.io/Self-Web/
```
