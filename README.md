# 个人作品集网站

这是一个零构建的个人作品集静态站，适合直接部署到 GitHub Pages。页面内容中文优先，首版使用高质量占位信息，后续替换成真实姓名、项目、文章和联系方式即可。

## 文件结构

- `index.html`：网站入口，GitHub Pages 会直接访问这个文件。
- `styles.css`：页面视觉与响应式布局。
- `script.js`：个人信息、项目、能力、时间线、文章列表的数据与轻交互。
- `assets/`：首屏与项目视觉资源。
- `.nojekyll`：让 GitHub Pages 按普通静态文件发布。

## 替换个人信息

打开 `script.js`，优先替换顶部的 `profile`：

```js
const profile = {
  name: "你的姓名",
  shortName: "简称",
  headline: "你的个人标题",
  bio: "你的简介",
  email: "you@example.com",
  github: "https://github.com/yourname",
  linkedin: "https://www.linkedin.com/in/yourname",
};
```

然后替换 `projects`、`capabilities`、`timeline` 和 `writing` 中的占位内容。图片可以放到 `assets/` 目录，再把对应路径改成 `./assets/your-image.webp`。

## GitHub Pages 部署

1. 在 GitHub 新建一个仓库，或使用已有仓库。
2. 把这些文件推送到仓库的 `main` 分支根目录。
3. 打开仓库的 `Settings` → `Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub Pages 发布完成。

发布后，GitHub 会给出一个可访问的网址。如果仓库名是 `portfolio`，地址通常类似：

```text
https://yourname.github.io/portfolio/
```

如果仓库名是 `yourname.github.io`，地址通常是：

```text
https://yourname.github.io/
```
