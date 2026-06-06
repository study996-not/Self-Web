const profile = {
  name: "Hang",
  shortName: "Hang",
  headline: "把复杂想法做成清晰、可靠、好用的产品体验。",
  bio: "这里是你的个人作品集首版。它适合展示工程能力、产品判断、审美品味与长期思考，后续只需替换姓名、项目、链接和图片即可上线。",
  email: "hello@example.com",
  emailText: "hello@example.com",
  github: "https://github.com/yourname",
  githubText: "github.com/yourname",
  linkedin: "https://www.linkedin.com/in/yourname",
  linkedinText: "linkedin.com/in/yourname",
};

const projects = [
  {
    title: "智能运营系统",
    year: "2026",
    image: "./assets/project-systems.webp",
    summary:
      "一个面向复杂流程的系统化产品项目，占位用于展示你在架构、数据、权限、效率工具上的能力。",
    tags: ["Product", "System Design", "Dashboard"],
    url: "#contact",
  },
  {
    title: "AI 创作工具",
    year: "2025",
    image: "./assets/project-ai-tools.webp",
    summary:
      "一个围绕人机协作的工具型项目，占位用于展示你如何把模型能力转化为稳定、可理解的用户体验。",
    tags: ["AI", "Workflow", "UX"],
    url: "#contact",
  },
  {
    title: "知识沉淀空间",
    year: "2024",
    image: "./assets/project-notes.webp",
    summary:
      "一个关于笔记、研究和长期学习的内容产品，占位用于展示你的信息组织和表达能力。",
    tags: ["Knowledge", "Writing", "Design"],
    url: "#writing",
  },
];

const capabilities = [
  ["01", "产品判断", "把含混目标拆成清晰路径，优先处理真正影响体验和结果的部分。"],
  ["02", "前端体验", "关注状态、节奏、响应式布局和细节一致性，让页面长期可维护。"],
  ["03", "系统设计", "在信息结构、数据流和边界条件之间找到稳妥的工程表达。"],
  ["04", "AI 工具化", "把模型能力嵌入真实工作流，而不是停留在演示效果。"],
  ["05", "内容表达", "用清楚的叙事解释复杂问题，让作品、方案和复盘都更容易被理解。"],
  ["06", "协作交付", "把讨论、计划、实现和验证串起来，减少模糊地带带来的损耗。"],
];

const timeline = [
  {
    time: "现在",
    title: "个人网站首版上线",
    text: "建立一个可以持续更新的个人品牌入口，用作品、思考和联系方式形成稳定的公开名片。",
  },
  {
    time: "近期",
    title: "整理精选项目与复盘",
    text: "把项目从结果展示扩展到问题、过程、取舍和影响，形成更完整的可信叙事。",
  },
  {
    time: "长期",
    title: "持续记录创造轨迹",
    text: "把网站作为长期作品库，让能力变化和审美判断有一个可被看见的载体。",
  },
];

const writing = [
  {
    date: "Essay 01",
    title: "如何把一个模糊想法推进到可交付",
    text: "关于需求收束、原型验证和工程落地之间的连接方式。",
    url: "#contact",
  },
  {
    date: "Essay 02",
    title: "AI 产品不是按钮，而是工作流",
    text: "记录一次把模型能力嵌入真实任务的设计思考。",
    url: "#contact",
  },
  {
    date: "Essay 03",
    title: "个人网站作为长期作品系统",
    text: "为什么作品集不只是展示页，也可以是持续迭代的表达系统。",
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
      (project) => `
        <article class="project-card" data-reveal>
          <img src="${project.image}" alt="${project.title} 项目视觉占位图" width="1200" height="900" loading="lazy">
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
            <a class="text-link" href="${project.url}">查看详情</a>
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
