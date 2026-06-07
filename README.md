# Self-Web

`Self-Web` 是 study996-not 的个人主页静态站，用于展示项目实践、学习轨迹、工具实验和长期思考。它可以直接部署到 GitHub Pages，不需要构建流程。

## 这次增强方向

这版改造参考了几个热门 GitHub 主页/作品集项目的优点：

- `saadpasta/developerFolio`：完整的一页式个人主页结构，强调首屏、项目、能力和联系入口。
- `cobiwave/simplefolio`：项目展示保持直接、清楚，不让装饰抢走内容。
- `anuraghazra/github-readme-stats`：用数据卡片和状态感增强 GitHub-native 气质。
- `abhisheknaiidu/awesome-github-profile-readme`：借鉴 Profile README 的标签化、技术栈和公开成长轨迹表达。

落地到本项目后，重点不是复制它们的外观，而是吸收它们的表达方式：

- 首屏改成暗色 GitHub 工作台风格，强化第一眼识别度。
- 添加仓库状态面板、动态技术栈、项目筛选、滚动进度、计数动画和卡片跟手动效。
- 项目区、能力区、路径区、记录区按“看定位 -> 看项目 -> 看能力 -> 看迭代 -> 联系”的逻辑组织。
- 保持零构建，仍然只依赖 `index.html`、`styles.css`、`script.js` 和 `assets/`。
- 添加 `prefers-reduced-motion` 降级，避免动效影响需要减少动态效果的用户。

## 文件结构

- `index.html`：网站入口和页面结构。
- `resources.html`：学习资源入口，目前收录 LaTeX/MathJax 数学公式参考资料。
- `styles.css`：视觉系统、布局、响应式样式和动画。
- `script.js`：个人信息、项目、能力、工作流、记录列表和轻交互。
- `assets/`：首屏和项目视觉资源。
- `.nojekyll`：让 GitHub Pages 按普通静态文件发布。

## 学习资源

新增的 `resources.html` 先作为轻量资源库使用，不搬运外部文章全文，只保存摘要、查阅场景和来源入口。

当前收录：

- Hank / UinIO.com 电子技术实验室：《通用 LaTeX 数学公式语法手册》
- 原文：`http://www.uinio.com/Math/LaTex/`
- 作者主页：`https://github.com/uinika`、`https://gitee.com/uinika`

该资源适合查阅 LaTeX/MathJax 中的希腊字母、运算符、分数、根式、积分、矩阵、方程组、括号、颜色和字体等常用写法。页面末尾保留引用与致谢说明。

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

然后继续替换 `projects`、`capabilities`、`workflow` 和 `writing` 中的内容。图片可以放到 `assets/` 目录，再把对应路径改成 `./assets/your-image.webp`。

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
