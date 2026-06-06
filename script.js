const profile = {
  name: "study996-not",
  shortName: "Self-Web",
  headline: "把学习路径、项目实践和长期思考，整理成一个持续生长的个人主页。",
  bio: "这里展示我的工程实践、工具实验、学习笔记和复盘记录。页面本身也会作为一个小型产品持续迭代：结构清楚、更新方便、读起来不费力。",
  email: "hello@example.com",
  emailText: "hello@example.com",
  github: "https://github.com/study996-not",
  githubText: "github.com/study996-not",
  repo: "https://github.com/study996-not/Self-Web",
  repoText: "github.com/study996-not/Self-Web",
};

const projects = [
  {
    title: "Self-Web 个人主页",
    year: "2026",
    image: "./assets/project-systems.webp",
    summary:
      "以 GitHub Pages 为发布载体，整理个人介绍、项目入口、能力关键词和长期记录，让主页从展示页变成可维护的个人档案。",
    tags: ["GitHub Pages", "Portfolio", "Static Site"],
    url: "https://github.com/study996-not/Self-Web",
  },
  {
    title: "AI 工具实验",
    year: "2026",
    image: "./assets/project-ai-tools.webp",
    summary:
      "持续记录 AI 工具在学习、编码、资料整理和创作流程里的应用方式，关注真实效率而不是单次演示效果。",
    tags: ["AI", "Workflow", "Prompt"],
    url: "#writing",
  },
  {
    title: "知识沉淀空间",
    year: "长期",
    image: "./assets/project-notes.webp",
    summary:
      "把学习笔记、项目复盘和阶段性总结组织起来，形成可检索、可复用、可继续生长的知识系统。",
    tags: ["Notes", "Review", "Learning"],
    url: "#writing",
  },
];

const capabilities = [
  ["01", "信息整理", "把零散材料归纳成可阅读的结构，让页面先讲清楚重点。"],
  ["02", "前端实现", "用轻量 HTML、CSS 和 JavaScript 完成稳定、易部署的静态站点。"],
  ["03", "视觉打磨", "控制留白、字号、颜色和图片比例，让内容更有秩序感。"],
  ["04", "工具实验", "把 AI、自动化和效率工具放进真实学习与开发流程里验证。"],
  ["05", "项目复盘", "记录目标、过程、取舍和结果，让每个项目都能留下经验。"],
  ["06", "长期迭代", "把个人主页当作长期作品维护，随着内容增加持续调整结构。"],
];

const timeline = [
  {
    time: "现在",
    title: "完成主页视觉与结构升级",
    text: "先把首屏、项目区、能力区和联系入口打磨到清爽可信，减少模板感，建立一个更适合长期维护的起点。",
  },
  {
    time: "下一步",
    title: "替换真实项目和文章链接",
    text: "逐步把占位项目替换成真实案例，并补充项目背景、实现过程、截图和复盘。",
  },
  {
    time: "长期",
    title: "沉淀公开学习档案",
    text: "持续记录学习路径、工具实践和阶段总结，让主页成为可以回看成长轨迹的入口。",
  },
];

const writing = [
  {
    date: "Note 01",
    title: "如何让个人主页不只是好看",
    text: "主页的核心是降低理解成本：先让别人知道你是谁、做过什么、现在关注什么。",
    url: "#contact",
  },
  {
    date: "Note 02",
    title: "AI 工具进入日常学习流",
    text: "记录从资料整理、代码辅助到复盘输出的实践方式，筛掉看起来热闹但不可持续的部分。",
    url: "#contact",
  },
  {
    date: "Note 03",
    title: "把项目复盘写成可复用资产",
    text: "复盘不是补交作业，而是把问题、判断和解决路径整理成下一次可以复用的经验。",
    url: "#contact",
  },
];

const setProfileContent = () => {
  document.querySelectorAll("[data-profile]").forEach((element) => {
    const key = element.dataset.profile;
    if (profile[key]) {
      element.textContent = profile[key];
    }
  });

  document.querySelectorAll("[data-profile-href]").forEach((element) => {
    const key = element.dataset.profileHref;
    if (key === "email") {
      element.href = `mailto:${profile.email}`;
      return;
    }
    if (profile[key]) {
      element.href = profile[key];
    }
  });
};

const projectGrid = document.querySelector("#project-grid");
const capabilityGrid = document.querySelector("#capability-grid");
const timelineList = document.querySelector("#timeline-list");
const writingList = document.querySelector("#writing-list");

const renderProjects = () => {
  projectGrid.innerHTML = projects
    .map(
      (project, index) => `
        <article class="project-card${index === 0 ? " featured" : ""}" data-reveal>
          <a class="project-image" href="${project.url}" ${project.url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
            <img src="${project.image}" alt="${project.title} 项目视觉图" width="1200" height="900" loading="lazy">
          </a>
          <div class="project-body">
            <div class="project-meta">
              <span>${project.year}</span>
              <span>Case study</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <ul class="tag-list" aria-label="${project.title} 标签">
              ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
            </ul>
            <a class="text-link" href="${project.url}" ${project.url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>查看详情</a>
          </div>
        </article>
      `,
    )
    .join("");
};

const renderCapabilities = () => {
  capabilityGrid.innerHTML = capabilities
    .map(
      ([number, title, text]) => `
        <article class="capability-card" data-reveal>
          <span aria-hidden="true">${number}</span>
          <h3>${title}</h3>
          <p>${text}</p>
        </article>
      `,
    )
    .join("");
};

const renderTimeline = () => {
  timelineList.innerHTML = timeline
    .map(
      (item) => `
        <li data-reveal>
          <time>${item.time}</time>
          <div>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </div>
        </li>
      `,
    )
    .join("");
};

const renderWriting = () => {
  writingList.innerHTML = writing
    .map(
      (item) => `
        <article class="writing-card" data-reveal>
          <time>${item.date}</time>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
          <a class="text-link" href="${item.url}">预留入口</a>
        </article>
      `,
    )
    .join("");
};

const initReveal = () => {
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => observer.observe(item));
};

const initNavigation = () => {
  const button = document.querySelector(".menu-button");
  const mobileNav = document.querySelector("#mobile-nav");

  const closeMenu = () => {
    button.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
    document.body.classList.remove("nav-open");
  };

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.hidden = isOpen;
    document.body.classList.toggle("nav-open", !isOpen);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
};

const initHeaderElevation = () => {
  const header = document.querySelector("[data-elevate]");
  const elevate = () => {
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };
  elevate();
  window.addEventListener("scroll", elevate, { passive: true });
};

setProfileContent();
renderProjects();
renderCapabilities();
renderTimeline();
renderWriting();
initReveal();
initNavigation();
initHeaderElevation();
document.querySelector("#year").textContent = new Date().getFullYear();
