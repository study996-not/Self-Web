const profile = {
  name: "study996-not",
  shortName: "Self-Web",
  headline: "把学习、项目和工具实验，整理成一个持续进化的开源主页。",
  bio: "我希望这个主页像一个公开的工作台：项目能进入，能力能被扫描，学习轨迹能被回看，后续每一次更新都能自然接上。",
  email: "hello@example.com",
  emailText: "hello@example.com",
  github: "https://github.com/study996-not",
  githubText: "github.com/study996-not",
  repo: "https://github.com/study996-not/Self-Web",
  repoText: "github.com/study996-not/Self-Web",
};

const metrics = [
  { value: 3, suffix: "+", label: "项目方向" },
  { value: 6, suffix: "", label: "能力模块" },
  { value: 100, suffix: "%", label: "静态部署" },
];

const stack = [
  "GitHub Pages",
  "HTML",
  "CSS Motion",
  "JavaScript",
  "AI Workflow",
  "Notes",
  "Review",
  "Open Source",
];

const consoleLines = [
  ["init", "整理主页定位与内容入口"],
  ["style", "升级布局、色彩与动效系统"],
  ["ship", "保持零构建，直接适配 GitHub Pages"],
];

const filters = [
  { id: "all", label: "全部" },
  { id: "site", label: "主页" },
  { id: "ai", label: "AI" },
  { id: "notes", label: "记录" },
];

const projects = [
  {
    title: "Self-Web 个人主页",
    year: "2026",
    category: "site",
    image: "./assets/project-systems.webp",
    summary:
      "以 GitHub Pages 为发布载体，整理个人介绍、项目入口、能力关键词和长期记录，让主页从展示页变成可维护的个人档案。",
    tags: ["GitHub Pages", "Portfolio", "Static Site"],
    url: "https://github.com/study996-not/Self-Web",
  },
  {
    title: "AI 工具实验",
    year: "2026",
    category: "ai",
    image: "./assets/project-ai-tools.webp",
    summary:
      "记录 AI 工具在学习、编码、资料整理和创作流程里的应用方式，关注真实效率而不是单次演示效果。",
    tags: ["AI", "Workflow", "Prompt"],
    url: "#writing",
  },
  {
    title: "知识沉淀空间",
    year: "长期",
    category: "notes",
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
  ["03", "动效设计", "让入场、悬停、筛选和滚动反馈都服务于阅读节奏。"],
  ["04", "工具实验", "把 AI、自动化和效率工具放进真实学习与开发流程里验证。"],
  ["05", "项目复盘", "记录目标、过程、取舍和结果，让每个项目都能留下经验。"],
  ["06", "长期迭代", "把个人主页当作长期作品维护，随着内容增加持续调整结构。"],
];

const workflow = [
  {
    step: "Issue",
    title: "先定义问题",
    text: "明确主页要解决什么：别人为什么停留、从哪里进入项目、如何看到成长轨迹。",
  },
  {
    step: "Commit",
    title: "再提交结构",
    text: "把内容拆成首屏、项目、能力、路径、记录和联系，让每一屏都有明确职责。",
  },
  {
    step: "Review",
    title: "持续检查体验",
    text: "检查响应式、可读性、动效节奏和资源加载，避免只在桌面端好看。",
  },
  {
    step: "Deploy",
    title: "保持可发布",
    text: "不引入复杂构建链路，继续保持 GitHub Pages 可以直接发布。",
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
    title: "LaTeX 数学公式资源入口",
    text: "收纳 UinIO 的 LaTeX/MathJax 语法手册链接，作为写笔记、文档和网页公式时的快速索引。",
    url: "./resources.html",
  },
];

const projectGrid = document.querySelector("#project-grid");
const capabilityGrid = document.querySelector("#capability-grid");
const workflowList = document.querySelector("#workflow-list");
const writingList = document.querySelector("#writing-list");
const filterBar = document.querySelector("#project-filters");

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

const linkAttrs = (url) => (url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : "");

const renderMetrics = () => {
  const container = document.querySelector("#hero-metrics");
  if (!container) return;

  container.innerHTML = metrics
    .map(
      (item) => `
        <div class="metric-card" data-reveal>
          <strong><span data-count="${item.value}">0</span>${item.suffix}</strong>
          <span>${item.label}</span>
        </div>
      `,
    )
    .join("");
};

const renderStack = () => {
  const container = document.querySelector("#signal-stack");
  if (!container) return;

  const stackItems = [...stack, ...stack]
    .map((item) => `<span>${item}</span>`)
    .join("");
  container.innerHTML = `<div class="stack-track">${stackItems}</div>`;
};

const renderConsole = () => {
  const container = document.querySelector("#console-lines");
  if (!container) return;

  container.innerHTML = consoleLines
    .map(
      ([label, text], index) => `
        <div class="console-line" style="--line-index: ${index}">
          <span>${label}</span>
          <code>${text}</code>
        </div>
      `,
    )
    .join("");
};

const renderFilters = () => {
  if (!filterBar) return;

  filterBar.innerHTML = filters
    .map(
      (filter, index) => `
        <button class="filter-button${index === 0 ? " is-active" : ""}" type="button" data-filter="${filter.id}">
          ${filter.label}
        </button>
      `,
    )
    .join("");
};

const renderProjects = (activeFilter = "all") => {
  if (!projectGrid) return;

  const visibleProjects =
    activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter);

  projectGrid.innerHTML = visibleProjects
    .map(
      (project, index) => `
        <article class="project-card motion-card${index === 0 ? " featured" : ""}" data-reveal>
          <a class="project-image" href="${project.url}" ${linkAttrs(project.url)}>
            <img src="${project.image}" alt="${project.title} 项目视觉图" width="1200" height="900" loading="lazy">
          </a>
          <div class="project-body">
            <div class="project-meta">
              <span>${project.year}</span>
              <span>${project.category}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <ul class="tag-list" aria-label="${project.title} 标签">
              ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
            </ul>
            <a class="text-link" href="${project.url}" ${linkAttrs(project.url)}>查看详情</a>
          </div>
        </article>
      `,
    )
    .join("");

  initReveal();
  initCardMotion();
};

const renderCapabilities = () => {
  if (!capabilityGrid) return;

  capabilityGrid.innerHTML = capabilities
    .map(
      ([number, title, text]) => `
        <article class="capability-card motion-card" data-reveal>
          <span aria-hidden="true">${number}</span>
          <h3>${title}</h3>
          <p>${text}</p>
        </article>
      `,
    )
    .join("");
};

const renderWorkflow = () => {
  if (!workflowList) return;

  workflowList.innerHTML = workflow
    .map(
      (item) => `
        <li class="workflow-item" data-reveal>
          <span>${item.step}</span>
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
  if (!writingList) return;

  writingList.innerHTML = writing
    .map(
      (item) => `
        <article class="writing-card motion-card" data-reveal>
          <time>${item.date}</time>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
          <a class="text-link" href="${item.url}">${item.url.startsWith("./resources") ? "查看资源" : "预留入口"}</a>
        </article>
      `,
    )
    .join("");
};

const initFilters = () => {
  if (!filterBar) return;

  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    filterBar.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
    renderProjects(button.dataset.filter);
  });
};

const initReveal = () => {
  const revealItems = document.querySelectorAll("[data-reveal]:not([data-observed])");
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
    { threshold: 0.16, rootMargin: "0px 0px -40px" },
  );

  revealItems.forEach((item, index) => {
    item.dataset.observed = "true";
    item.style.setProperty("--reveal-delay", `${Math.min(index * 70, 360)}ms`);
    observer.observe(item);
  });
};

const initCounters = () => {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  if (!("IntersectionObserver" in window)) {
    counters.forEach((counter) => {
      counter.textContent = counter.dataset.count;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        const end = Number(target.dataset.count);
        const start = performance.now();
        const duration = 900;

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          target.textContent = Math.round(end * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.unobserve(target);
      });
    },
    { threshold: 0.7 },
  );

  counters.forEach((counter) => observer.observe(counter));
};

const initCardMotion = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll(".motion-card").forEach((card) => {
    if (card.dataset.motionReady) return;
    card.dataset.motionReady = "true";

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rotate-x", `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty("--rotate-y", `${(x * 5).toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rotate-x", "0deg");
      card.style.setProperty("--rotate-y", "0deg");
    });
  });
};

const initNavigation = () => {
  const button = document.querySelector(".menu-button");
  const mobileNav = document.querySelector("#mobile-nav");
  if (!button || !mobileNav) return;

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
    if (event.key === "Escape") closeMenu();
  });
};

const initHeaderElevation = () => {
  const header = document.querySelector("[data-elevate]");
  if (!header) return;

  const elevate = () => {
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };
  elevate();
  window.addEventListener("scroll", elevate, { passive: true });
};

const initScrollProgress = () => {
  const progress = document.querySelector(".scroll-progress");
  if (!progress) return;

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
};

const initActiveNav = () => {
  const navLinks = [...document.querySelectorAll(".site-nav a, .mobile-nav a")];
  if (!navLinks.length || !("IntersectionObserver" in window)) return;

  const sectionLinks = navLinks.filter((link) => link.getAttribute("href")?.startsWith("#"));
  const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 },
  );

  sections.forEach((section) => observer.observe(section));
};

setProfileContent();
renderMetrics();
renderStack();
renderConsole();
renderFilters();
renderProjects();
renderCapabilities();
renderWorkflow();
renderWriting();
initFilters();
initReveal();
initCounters();
initCardMotion();
initNavigation();
initHeaderElevation();
initScrollProgress();
initActiveNav();
const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
