<script setup>
import Location from "@vicons/carbon/es/Location.js";
import Avatar from "../assets/avatar.webp?url";
import UESTC from "../assets/uestc.webp?url";
import asiainfo from "../assets/asiainfo.svg?url";
import Rich from "../assets/rich.webp?url";
import Huawei from "../assets/huawei.webp?url";
import Airia from "../assets/airia.png?url";

const profile = {
    name: "刘阳",
    location: "南京",
    titleEn: "AI APPLICATION ARCHITECT · FULL-STACK ENGINEER",
    summary: ["覆盖 Linux 底层、行业大数据与 AI 应用的研发经历。", "擅长将 Agent、RAG 与工程系统结合，完成从架构设计到部署交付的全流程。"],
    introPoints: [
        "业务路径横跨 Linux 底层、行业大数据与 AI 应用三类领域。",
        "既能独立交付完整产品，也能主导架构设计与研发管理。",
        "热衷技术研究，业余折腾嵌入式硬件与开源项目。",
    ],
    experienceYears: "8+",
    philosophy: "“技术的价值，不只在于能运行，更在于能持续创造结果。”",
    footerNote: "用系统思维解决问题，用工程能力交付结果。",
};

const contacts = [
    { label: "电话", value: "18936861530", href: "tel:18936861530", icon: "phone" },
    { label: "邮箱", value: "1055894396@qq.com", href: "mailto:1055894396@qq.com", icon: "mail" },
    { label: "GitHub", value: "github.com/42tr", href: "https://github.com/42tr", icon: "github" },
    { label: "个人网站", value: "42tr.cn", href: "https://42tr.cn", icon: "link" },
];

// 在线版与打印版直接使用同一份项目事实，避免独立文案发生偏差。
const experiences = [
    {
        company: "中科南京人工智能创新研究院",
        role: "架构师 · 研发经理",
        period: "2025.03 — 至今",
        periodStart: "2025-03",
        logo: Airia,
        accent: "violet",
        printClass: "print-job-hontor",
        projects: [
            {
                title: "AI 助手与智能办公平台",
                summary: "围绕真实业务场景搭建对话式 AI 助手与智能办公平台。",
                points: [
                    "将公文初稿生成耗时由约 <b>8 小时缩短至 5 分钟</b>，人工负责审核与定稿。",
                    "基于 Qwen、DeepSeek 等模型构建 Agent 与 MCP 能力，形成可组合的智能助手架构。",
                    "集成 CosyVoice、SenseVoice、MinerU，接入 <b>10 万+</b> 篇文档，落地知识库溯源、公文撰写、PPT / 脑图生成与智能会议。",
                    "使用 Python 完成模型集成与业务编排，使用 Rust 开发知识库等高性能组件。",
                ],
                stack: ["LLM", "Agent", "MCP", "Python", "Rust"],
            },
        ],
    },
    {
        company: "华为",
        shortName: "HUAWEI",
        role: "软件工程师 · CI 工程师",
        period: "2021.09 — 2024.11",
        periodStart: "2021-09",
        logo: Huawei,
        accent: "red",
        printClass: "print-job-huawei",
        projects: [
            {
                title: "研发运维知识检索与问答平台",
                summary: "面向历史案例检索与运维问答的 RAG 应用，作为整体设计者参与开发。",
                points: [
                    "带领 <b>10 个人的开发团队</b>，检索 <b>10 万+ 历史案例，包含多种类型多个版本</b>，负责设计整体架构、搭建前后端框架以及任务分配管理与代码 review。",
                    "融合关键词检索与向量化检索，提出多路召回重排序方案（申请公开号 <b>CN121301944A</b>），在 <b>200 个测试案例</b>中，将检索的 <b>Top-5 命中率由 50% 提升至 90%</b>。",
                    "完成内部聊天机器人接入与 Docker 化部署，服务 <b>200+</b> 工程师，获“数据通信研发部长奖”。"
                ],
                stack: ["Spring Boot", "Vue 2", "LangChain", "Elasticsearch", "RAG"],
            },
            {
                title: "AR 接入路由器",
                summary: "参与路由器协议与系统机制开发，兼顾底层实现和研发工具链。",
                points: [
                    "参与 SSH / TELNET / FTP / NETCONF、NCE 交互、补丁机制及系统模块开发维护。",
                    "维护并优化 Jenkins 门禁与 CI，MR 合入效率提升 <b>10%+</b>，构建发布效率提升 <b>20%+</b>。",
                    "实现开发补丁查重、构建网站和代码检查工具：查重覆盖 <b>13 种路由器 20+ 版本</b>，累计拦截 <b>100+</b> 个重复补丁，每年减少约 <b>2 人月</b>投入。",
                    "作为华为内部 Redis & cJSON PMC 成员参与定制归一与升级，获定制归一攻关激励团队奖。",
                ],
                stack: ["C", "Go", "Rust", "Python", "Jenkins", "Redis"],
            },
        ],
    },
    {
        company: "北京睿企",
        shortName: "睿企",
        role: "后端 / 全栈工程师",
        period: "2020.05 — 2021.07",
        periodStart: "2020-05",
        logo: Rich,
        accent: "blue",
        printClass: "print-job-rich print-job-small",
        projects: [
            {
                title: "公安行业 NLP 数据处理与应用开发",
                summary: "负责行业数据标准化处理与业务应用后端。",
                points: [
                    "参与 <b>10 亿+</b> 规模数据的处理与治理，负责 <b>ETL</b> 流程管理、数据清洗及标准化，支撑 <b>13 个地市</b>的业务数据处理与分析需求。",
                    "参与 <b>微服务架构设计与服务拆分</b>，负责 <b>Kubernetes 集群管理</b>与微服务容器化部署，基于 Spring Boot 开发质态监管、热词雷达、自动报告等核心业务模块，负责后端开发。",
                ],
                stack: ["Spring Boot", "React", "TiDB", "MinIO", "Kubernetes", "Elasticsearch"],
            },
        ],
    },
    {
        company: "亚信科技",
        shortName: "亚信科技",
        role: "全栈工程师",
        period: "2018.03 — 2020.05",
        periodStart: "2018-03",
        logo: asiainfo,
        accent: "orange",
        printClass: "print-job-asiainfo print-job-small",
        projects: [
            {
                title: "电信 CRM 3.0",
                summary: "负责前后端开发、数据库设计与服务部署。",
                points: [
                    "使用 Spring Boot + MyBatis 构建后端微服务，结合 Redis、Kafka、MySQL、Nginx 完成服务部署，支撑<b>江苏、吉林两省</b>业务。",
                    "前端使用 Vita-Plus 与 Electron 开发桌面及业务应用。",
                ],
                stack: ["Java", "Spring Boot", "MySQL", "Redis", "Kafka", "Electron"],
            },
        ],
    },
];

const skillGroups = [
    { title: "AI 应用工程", skills: ["Agent", "RAG", "MCP", "TTS / OCR"] },
    { title: "编程语言", skills: ["Python", "Rust", "Java", "Go", "C", "TypeScript"] },
    { title: "数据与检索", skills: ["ETL", "TiDB / MySQL", "Redis", "Kafka", "Elasticsearch"] },
    { title: "基础设施与交付", skills: ["Linux", "Kubernetes", "Docker", "Jenkins"] },
    { title: "前端与桌面", skills: ["Vue", "React", "Electron"] },
    { title: "嵌入式与边缘设备", skills: ["ESP32", "树莓派"] },
];

const education = {
    school: "电子科技大学",
    major: "软件工程 · 本科",
    period: "2014.09 — 2018.06",
    periodStart: "2014-09",
    award: "人民一等奖学金 · CET-4",
    logo: UESTC,
};

const credentials = [
    { level: "软考高级", title: "系统架构设计师" },
    { level: "软考中级", title: "软件设计师" },
    { level: "认证", title: "NVIDIA 深度学习" },
];
</script>

<template>
    <div class="resume-page">
        <nav class="reading-nav" aria-label="简历操作">
            <a href="/" aria-label="返回主页"><b aria-hidden="true">←</b>42tr 首页</a>
            <noscript>导出 PDF 请用浏览器打印（Ctrl+P / ⌘P）</noscript>
            <button class="nav-action print-action" type="button" data-print-resume aria-haspopup="dialog" aria-controls="resume-preview">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                    <path d="M6 14h12v8H6z" />
                </svg>
                <span>导出 PDF</span>
            </button>
        </nav>

        <main class="resume-sheet screen-resume" aria-label="个人简历 / RESUME">
            <header class="hero" aria-label="ARCH · 42TR">
                <div class="hero-copy">
                    <div class="profile-top">
                        <img class="avatar" :src="Avatar" alt="42tr 的头像" width="88" height="88" fetchpriority="high" />
                        <div>
                            <span class="prompt">RESUME / 关于我</span>
                            <h1>{{ profile.name }}<span class="brand-dot">.</span></h1>
                        </div>
                    </div>
                    <div class="title-row">
                        <p>AI 应用架构师 <span>/</span> 全栈工程师</p>
                        <p class="profile-location" :aria-label="`地点：${profile.location}`"><Location aria-hidden="true" />{{ profile.location }}</p>
                    </div>
                    <p class="hero-intro">{{ profile.summary.join('') }}</p>
                </div>

                <aside class="hero-focus" aria-label="当前方向">
                    <span class="eyebrow">CURRENT FOCUS / 当前方向</span>
                    <h2>从 Linux 底层，<br><span>到 AI 应用架构。</span></h2>
                    <p>Agent · MCP · 知识检索</p>
                    <span class="focus-note">用系统思维解决问题<span aria-hidden="true">_</span></span>
                </aside>

                <div class="hero-footer">
                    <div class="contact-list">
                        <a
                            v-for="contact in contacts"
                            :key="contact.label"
                            class="contact-item"
                            :href="contact.href"
                            :target="contact.icon === 'link' ? '_blank' : undefined"
                            :rel="contact.icon === 'link' ? 'noopener noreferrer' : undefined"
                        >
                            <svg v-if="contact.icon === 'phone'" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <svg v-else-if="contact.icon === 'mail'" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                                <path d="m22 6-10 7L2 6" />
                            </svg>
                            <svg v-else-if="contact.icon === 'github'" class="icon-fill" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                            </svg>
                            <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                            <span><small>{{ contact.label }}</small>{{ contact.value }}</span>
                        </a>
                    </div>

                    <div class="hero-metrics">
                        <div class="metric"><strong>8<span>+</span></strong><small>年研发经验</small></div>
                        <div class="metric"><strong>90<span>%</span></strong><small>检索 Top-5 命中率</small></div>
                        <div class="metric"><strong>200<span>+</span></strong><small>检索平台服务工程师</small></div>
                    </div>
                </div>
            </header>

            <div class="resume-content">
                <section id="experience" class="main-column" aria-labelledby="experience-title">
                    <div class="section-heading">
                        <span class="section-index">01 /</span>
                        <div>
                            <h2 id="experience-title">工作经历</h2>
                        </div>
                        <span class="section-caption">从系统开发，到智能应用</span>
                    </div>

                    <div class="experience-list">
                        <article
                            v-for="(experience, index) in experiences"
                            :aria-label="`0${index + 1} ${experience.company}`"
                            :key="experience.company"
                            class="experience"
                        >
                            <div class="experience-body">
                                <header class="company-header">
                                    <div class="company-identity">
                                        <span class="logo-wrap"><img :src="experience.logo" :alt="experience.shortName || experience.company" :class="{ airia: experience.logo === Airia }" /></span>
                                        <div>
                                            <h3>{{ experience.company }}</h3>
                                            <p>{{ experience.role }}</p>
                                        </div>
                                    </div>
                                    <time :datetime="experience.periodStart">{{ experience.period }}</time>
                                </header>

                                <div class="project-list">
                                    <section v-for="project in experience.projects" :key="project.title" class="project">
                                        <div class="project-heading">
                                            <h4>{{ project.title }}</h4>
                                            <time v-if="project.period" :datetime="project.periodStart">{{ project.period }}</time>
                                        </div>
                                        <p class="project-summary">{{ project.summary }}</p>
                                        <ul>
                                            <li v-for="point in project.points" :key="point" v-html="point"></li>
                                        </ul>
                                        <div class="stack-list" aria-label="技术栈">
                                            <span v-for="item in project.stack" :key="item">{{ item }}</span>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                <aside class="side-column">
                    <section class="side-section intro-card">
                        <span class="side-label">PROFILE / 个人档案</span>
                        <ul class="intro-points">
                            <li v-for="point in profile.introPoints" :key="point" v-html="point"></li>
                        </ul>
                        <div class="availability"><span></span> 当前专注 Agent 与 AI 应用</div>
                    </section>



                    <section class="side-section">
                        <div class="side-heading">
                            <span>02 /</span>
                            <h2>教育背景</h2>
                        </div>
                        <div class="education-card">
                            <img :src="education.logo" :alt="education.school" />
                            <div>
                                <time :datetime="education.periodStart">{{ education.period }}</time>
                                <h3>{{ education.school }}</h3>
                                <p>{{ education.major }}</p>
                            </div>
                        </div>
                        <p class="education-note">{{ education.award }}</p>
                    </section>

                    <section class="side-section">
                        <div class="side-heading">
                            <span>03 /</span>
                            <h2>资质与成果</h2>
                        </div>
                        <div class="credential-list">
                            <div v-for="credential in credentials" :key="credential.title" class="credential">
                                <span>{{ credential.level }}</span>
                                <strong>{{ credential.title }}</strong>
                            </div>
                        </div>
                    </section>

                    <section class="side-section">
                        <div class="side-heading">
                            <span>04 /</span>
                            <h2>能力矩阵</h2>
                        </div>
                        <div class="skill-groups">
                            <div v-for="group in skillGroups" :key="group.title" class="skill-group">
                                <h3>{{ group.title }}</h3>
                                <div class="skill-tags">
                                    <span v-for="skill in group.skills" :key="skill">{{ skill }}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="side-section philosophy-card">
                        <span>ENGINEERING PHILOSOPHY</span>
                        <blockquote>{{ profile.philosophy }}</blockquote>
                    </section>
                </aside>
            </div>

            <footer class="resume-footer">
                <div>
                    <a class="wordmark" href="/">42tr<span class="brand-dot">.</span></a>
                    <p>ARCHITECT · ENGINEER · BUILDER</p>
                </div>
                <p class="footer-note">{{ profile.footerNote }}</p>
            </footer>
        </main>

        <div class="print-resume" aria-label="刘阳简历打印版">
            <header class="print-header">
                <img class="print-avatar" :src="Avatar" alt="刘阳的头像" />
                <div>
                    <p class="print-kicker">{{ profile.titleEn }}</p>
                    <h1>{{ profile.name }}<span>.</span></h1>
                    <h2>AI 应用架构师 <span>/</span> 全栈工程师</h2>
                    <p class="print-summary">{{ profile.summary[0] }}<br />{{ profile.summary[1] }}</p>
                </div>
                <div class="print-contact">
                    <a v-for="contact in contacts" :key="contact.label" :href="contact.href">
                        <svg v-if="contact.icon === 'phone'" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <svg v-else-if="contact.icon === 'mail'" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                            <path d="m22 6-10 7L2 6" />
                        </svg>
                        <svg v-else-if="contact.icon === 'github'" class="icon-fill" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                        </svg>
                        <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                        <span>{{ contact.value }}</span>
                    </a>
                    <span class="print-location" :aria-label="`地点：${profile.location}`"><Location aria-hidden="true" />{{ profile.location }}</span>
                    <strong>{{ profile.experienceYears }} 年研发经验</strong>
                </div>
            </header>

            <div class="print-body">
                <section class="print-main">
                    <div class="print-section-title"><span>01</span><h2>工作经历</h2><i></i></div>

                    <div class="print-jobs">
                    <article
                        v-for="experience in experiences"
                        :key="experience.company"
                        class="print-job"
                        :class="experience.printClass"
                    >
                        <header>
                            <div class="print-company">
                                <span class="print-company-logo"><img :src="experience.logo" alt="" /></span>
                                <div><h3>{{ experience.company }}</h3><p>{{ experience.role }}</p></div>
                            </div>
                            <time :datetime="experience.periodStart">{{ experience.period }}</time>
                        </header>
                        <template v-for="(project, projectIndex) in experience.projects" :key="project.title">
                            <h4 :class="{ 'print-subproject': projectIndex > 0 }">
                                {{ project.title }}
                                <span v-if="project.period">{{ project.period }}</span>
                            </h4>
                            <ul>
                                <li v-for="point in project.points" :key="point" v-html="point"></li>
                            </ul>
                        </template>
                    </article>
                    </div>
                </section>

                <aside class="print-side">
                    <section>
                        <div class="print-section-title"><span>02</span><h2>教育背景</h2><i></i></div>
                        <div class="print-side-card">
                            <div class="print-education">
                                <img :src="education.logo" :alt="education.school" />
                                <div>
                                    <time :datetime="education.periodStart">{{ education.period }}</time>
                                    <h3>{{ education.school }}</h3>
                                    <p>{{ education.major }}</p>
                                </div>
                            </div>
                            <p class="print-award">{{ education.award }}</p>
                        </div>
                    </section>

                    <section>
                        <div class="print-section-title"><span>03</span><h2>资质与成果</h2><i></i></div>
                        <div class="print-side-card">
                            <div class="print-credentials">
                                <p v-for="credential in credentials" :key="credential.title"><span>{{ credential.level }}</span>{{ credential.title }}</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <div class="print-section-title"><span>04</span><h2>能力矩阵</h2><i></i></div>
                        <div class="print-side-card">
                            <div class="print-skills">
                                <div v-for="group in skillGroups" :key="group.title">
                                    <h3>{{ group.title }}</h3>
                                    <ul><li v-for="skill in group.skills" :key="skill">{{ skill }}</li></ul>
                                </div>
                            </div>
                        </div>
                    </section>

                </aside>
            </div>

            <footer class="print-footer"><a class="print-wordmark" href="https://42tr.cn">42tr<span>.</span></a><span>{{ profile.footerNote }}</span></footer>
        </div>
    </div>
</template>

<style scoped>
.resume-page, .resume-page * { box-sizing: border-box; }
.print-resume { display: none; }
.profile-location, .print-location { display: flex; align-items: center; gap: 6px; }
.reading-nav, .resume-sheet { width: min(1180px, 88%); margin-inline: auto; }
.reading-nav .print-action { cursor: pointer; background: transparent; border: 0; padding: 0; color: var(--home-accent); }
@media (scripting: none) { .reading-nav .print-action { display: none; } }
.reading-nav noscript { font-size: 12px; }
.nav-action svg, .contact-item svg { width: 17px; height: 17px; flex-shrink: 0; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.wordmark { font: 800 26px/1 var(--mono); letter-spacing: -.06em; color: #fff; }
.brand-dot, .title-row span, .focus-note span, .metric span, .contact-item svg { color: var(--home-accent); }
.resume-sheet { color: #c7cbce; font-size: 15px; line-height: 1.85; overflow-wrap: anywhere; }
.resume-sheet :is(h1,h2,h3,h4,p,ul,blockquote) { margin: 0; padding: 0; }
.resume-sheet :is(h1,h2,h3,h4), .resume-sheet :deep(b), .metric strong { color: #f7f5f1; }
.hero, .hero-footer, .resume-content { display: grid; grid-template-columns: minmax(0, 2fr) minmax(292px, 1fr); column-gap: clamp(42px, 6.5vw, 102px); }
.hero { padding: clamp(40px, 5vw, 74px) 0; row-gap: 32px; align-items: center; }
.profile-top, .title-row, .section-heading, .side-heading, .company-identity, .education-card, .resume-footer, .contact-item { display: flex; align-items: center; }
.profile-top { gap: 26px; }
.avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 2px solid #ffb67a; box-shadow: 0 0 0 6px #101113, 0 0 0 7px #ff81486b, 0 0 38px #ff712335; margin: 7px; }
.hero h1 { font-size: clamp(46px, 4.6vw, 72px); line-height: 1.2; letter-spacing: -.04em; }
.hero h1 .brand-dot { margin-left: .08em; }
.eyebrow, .side-label, .philosophy-card span { color: var(--home-accent); font: 600 13px/1.6 var(--mono); letter-spacing: .08em; }
.title-row { gap: 18px; margin: 22px 0 8px; flex-wrap: wrap; }
.title-row > p:first-child { font-size: clamp(19px, 2vw, 27px); font-weight: 600; color: white; line-height: 1.5; }
.profile-location { color: var(--home-muted); font-size: 14px; white-space: nowrap; }
.profile-location svg { width: 16px; height: 16px; fill: var(--cyan); }
.hero-intro { max-width: 42em; text-wrap: pretty; font-size: 16px; }
.hero-focus h2 { margin: 14px 0; font-size: clamp(26px, 2.6vw, 38px); line-height: 1.35; letter-spacing: -.04em; }
.hero-focus h2 span { color: var(--home-accent); }
.hero-focus p { color: var(--cyan); font-family: var(--mono); }
.focus-note { color: var(--home-muted); font-size: 14px; }
.hero-footer { grid-column: 1 / -1; align-items: center; }
.contact-list { display: flex; gap: 8px 22px; flex-wrap: wrap; justify-content: space-between; }
.contact-item { gap: 9px; min-height: 44px; color: inherit; font: 13px/1.65 var(--mono); }
.contact-item svg.icon-fill { fill: currentColor; stroke: none; }
.contact-item:hover { color: var(--cyan); }
.contact-item small, .metric small { display: block; color: var(--home-muted); font: 12px/1.7 -apple-system, sans-serif; }
.hero-metrics { display: flex; justify-content: space-between; gap: 10px; }
.metric strong { font: 600 clamp(26px, 2.5vw, 34px)/1.4 var(--mono); letter-spacing: -.06em; }
.metric span { font-size: .7em; }
.resume-content { padding-top: 32px; }
.section-heading, .side-heading { gap: 14px; margin-bottom: 26px; }
.section-index, .side-heading span { color: var(--home-accent); font: 15px/1.5 var(--mono); }
.section-heading h2, .side-heading h2 { font-size: 24px; line-height: 1.3; }
.section-caption { color: var(--home-muted); font-size: 13px; }
.experience { position: relative; }
.experience + .experience { padding-top: 52px; }
.experience:not(:last-child)::before { content: ""; position: absolute; width: 1px; top: 44px; bottom: -56px; left: 22px; background: linear-gradient(#ff804775, #75d5ca55 55%, #ff804775); }
.company-header, .project-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 5px 16px; flex-wrap: wrap; }
.company-header { align-items: center; }
.company-identity { gap: 20px; }
.company-identity h3 { font-size: 21px; line-height: 1.45; }
.company-identity p { color: var(--home-muted); font-size: 14px; }
.logo-wrap { position: relative; display: grid; place-items: center; flex: 0 0 44px; height: 44px; border-radius: 50%; background: #fffaf1; box-shadow: 0 0 0 5px #101113; }
.logo-wrap img { width: 31px; height: 31px; object-fit: contain; }
.logo-wrap:has(.airia) { background: #143264; box-shadow: 0 0 0 2px #90e9fb, 0 0 30px #54c4ff40; }
.logo-wrap img.airia { height: auto; aspect-ratio: 62 / 52; object-fit: cover; object-position: left; }
time { color: var(--home-muted); font: 13px/1.6 var(--mono); }
.company-header time, .education-card time { color: var(--cyan); }
.project-list { margin-left: 64px; }
.project { margin-top: 24px; }
.project + .project { margin-top: 32px; }
.project-heading h4 { font-size: 18px; line-height: 1.5; }
.project .project-summary { margin: 8px 0 12px; }
.resume-sheet ul { list-style: none; }
.resume-sheet li { position: relative; padding-left: 16px; margin: 6px 0; }
.resume-sheet li::before { content: ""; position: absolute; top: .8em; left: 0; height: 4px; width: 4px; border-radius: 50%; background: var(--home-accent); }
.stack-list, .skill-tags { display: flex; flex-wrap: wrap; gap: 4px 14px; color: var(--cyan); font: 13px/1.7 var(--mono); }
.stack-list { margin-top: 14px; }
.stack-list span::before { content: "#"; opacity: .55; }
.side-section + .side-section { margin-top: 46px; }
.intro-card .intro-points { margin: 14px 0; }
.availability { color: var(--cyan); font-size: 14px; }
.availability span { display: inline-block; width: 7px; height: 7px; background: currentColor; border-radius: 50%; margin-right: 6px; box-shadow: 0 0 10px #62ffdc88; }
.side-heading { margin-bottom: 20px; }
.side-heading h2 { font-size: 21px; }
.education-card { gap: 16px; }
.education-card img { width: 50px; height: 50px; }
.education-card h3 { font-size: 17px; }
.side-section .education-note { margin: 12px 0 0; color: var(--home-muted); }
.credential { display: flex; align-items: baseline; gap: 12px; margin: 8px 0; }
.credential span { color: var(--cyan); font-size: 14px; min-width: 4em; }
.credential strong { font-weight: 500; }
.skill-group { margin-top: 16px; }
.skill-group h3 { font-size: 15px; margin-bottom: 5px; }
.skill-tags { color: #b9ced0; font-size: 14px; }
.philosophy-card blockquote { margin-top: 12px; font-size: 19px; color: white; text-wrap: balance; }
.resume-footer { gap: 24px; justify-content: space-between; padding: 72px 0 30px; font: 12px/1.8 var(--mono); color: var(--home-muted); }
.resume-footer .footer-note { font-size: 13px; }
@media (max-width: 1200px) {
  .contact-list { display: grid; grid-template-columns: repeat(2, 1fr); }
  .company-header { display: block; }
  .company-header time { margin-left: 64px; }
}
@media (max-width: 900px) {
  .hero, .hero-footer, .resume-content { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .hero-focus { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 0 16px; }
  .hero-focus h2 { grid-column: 1; grid-row: 2 / 4; margin: 6px 0; }
  .hero-focus .eyebrow { grid-column: 1 / -1; }
  .hero-metrics { justify-content: start; gap: 12%; }
  .resume-content { padding-top: 12px; row-gap: 52px; }
}
@media (max-width: 600px) {
  .reading-nav, .resume-sheet { width: calc(100% - 44px); }
  .hero { padding: 28px 0 36px; gap: 22px; }
  .avatar { width: 72px; height: 72px; }
  .profile-top { gap: 16px; }
  .title-row { gap: 4px 12px; margin-top: 18px; }
  .hero-intro, .resume-sheet { font-size: 15px; }
  .hero-focus { display: block; }
  .hero-focus h2 { font-size: 21px; }
  .hero-focus br { display: none; }
  .hero-focus p, .focus-note { display: inline; font-size: 12px; }
  .focus-note { margin-left: 10px; }
  .hero-metrics { gap: 10px; justify-content: space-between; }
  .contact-list { grid-template-columns: auto auto; gap: 0 10px; }
  .contact-item { gap: 6px; font-size: 12px; }
  .contact-item svg { width: 14px; height: 14px; }
  .eyebrow, .side-label { font-size: 11px; }
  .section-heading { flex-wrap: wrap; gap: 8px; }
  .section-heading h2 { font-size: 22px; }
  .section-caption { font-size: 12px; }
  .company-identity { gap: 13px; }
  .company-identity h3 { font-size: 18px; }
  .company-header time { margin-left: 57px; }
  .project-list { margin-left: 0; }
  .experience::before { display: none; }
  .resume-footer { display: block; }
}
@media (max-width: 365px) {
  .company-identity h3 { font-size: 16px; text-wrap: balance; }
  .contact-item svg { display: none; }
  .contact-item { font-size: 11.5px; }
  .metric small { font-size: 11px; }
  .hero-focus h2 { font-size: 18px; }
  .focus-note { display: block; margin-left: 0; }
}

/* Safari 等忽略 @page margin:0 的浏览器：可打印区域更小，等比缩小保证仍是一页
   （zoom 影响布局本身；Chrome/Firefox 走 @page margin:0 不触发此规则） */
@media print and (max-width: 780px) {
    .print-resume { zoom: 0.88; }
}

@media print {
    @page { size: A4 portrait; margin: 0; }

    :global(html), :global(body), :global(#app) {
        margin: 0 !important;
        padding: 0 !important;
        background: #fff !important;
        color-scheme: light;
    }
    :global(body) { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    .resume-page { max-width: 210mm; min-height: 0; padding: 0; }
    .reading-nav, .screen-resume { display: none !important; }
    .print-resume {
        /* 不写死 210mm：浏览器忽略 @page margin:0 时自适应可打印宽度，避免横向裁切 */
        width: auto;
        max-width: 210mm;
        margin: 0 auto;
        /* 使用自然流页脚，预留打印安全边距。 */
        padding: 7mm 8mm 8mm;
        display: flex;
        flex-direction: column;
        gap: 2mm;
        --print-bg: #fff;
        --print-surface: #ffffff;
        --print-ink: #17171a;
        --print-text: #4d4c55;
        --print-muted: #55545f;
        --print-border: #d9d9df;
        --print-accent: #9c3b0a;
        --print-chip: #fff3eb;
        --print-chip-text: #854422;
        --print-logo: #f0f0f4;
        color: var(--print-ink);
        background: var(--print-bg);
        /* Chromium can encode common PingFang glyphs as Kangxi radicals on copy. */
        font-family: Arial, "Arial Unicode MS", "Microsoft YaHei", "PingFang SC", sans-serif;
    }
    .print-header, .print-job, .print-side-card {
        background: var(--print-surface);
        break-inside: avoid;
    }
    .print-header {
        position: relative;
        overflow: hidden;
        padding: 4mm;
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) 51mm;
        gap: 4mm;
    }
    .print-header { border-bottom: .4mm solid var(--print-border); }
    .print-header > div { position: relative; z-index: 1; }
    .print-avatar { position: relative; z-index: 1; width: 16mm; height: 16mm; align-self: center; object-fit: cover; border: .6mm solid #ffc69e; border-radius: 50%; background: #fff; }
    .print-kicker { margin: 0 0 2mm; color: var(--print-accent); font: 600 6pt/1.5 ui-monospace, monospace; letter-spacing: .1em; }
    .print-header h1 { margin: 0 0 1.6mm; font-size: 24pt; font-weight: 600; line-height: 1.1; }
    .print-header h1 span, .print-header h2 span { color: var(--print-accent); }
    .print-header h1 span { margin-left: 1mm; }
    .print-header h2 { margin: 0; font-size: 11.2pt; font-weight: 500; line-height: 1.5; }
    .print-summary { margin: 1.5mm 0 0; color: var(--print-muted); font-size: 8pt; line-height: 1.55; }
    .print-contact {
        padding-left: 5mm;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 1.5mm;
        border-left: .25mm solid var(--print-border);
        color: var(--print-text);
        font: 8pt/1.4 ui-monospace, monospace;
    }
    .print-contact a { display: flex; align-items: center; gap: 1.5mm; color: inherit; text-decoration: none; }
    .print-contact svg { width: 2.8mm; height: 2.8mm; flex-shrink: 0; fill: none; stroke: var(--print-accent); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
    .print-contact svg.icon-fill { fill: var(--print-accent); stroke: none; }
    .print-location svg { width: 2.8mm; height: 2.8mm; color: var(--print-accent); fill: currentColor; stroke: none; }
    .print-contact strong { margin-top: 1mm; padding: 2mm 3mm; border-radius: 1.5mm; color: var(--print-accent); background: var(--print-chip); font-size: 7.2pt; font-weight: 500; }
    .print-body { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: 3mm; }
    .print-main, .print-side { min-width: 0; }
    .print-main { display: flex; flex-direction: column; }
    .print-jobs { display: flex; flex-direction: column; gap: 2mm; }
    .print-jobs .print-job { flex-shrink: 0; }
    .print-section-title { display: flex; align-items: center; gap: 2mm; margin-bottom: 2.5mm; }
    .print-section-title span { color: var(--print-accent); font: 6.2pt/1 ui-monospace, monospace; }
    .print-section-title span::after { content: " /"; }
    .print-section-title h2 { margin: 0; font-size: 9.2pt; font-weight: 500; line-height: 1.2; }
    .print-section-title i { height: .25mm; flex: 1; background: linear-gradient(90deg, var(--print-border), transparent); }
    .print-job { margin-bottom: 0; padding: 2.5mm 3mm; border-left: 1mm solid var(--job-accent, var(--print-accent)); background: var(--print-surface); }
    .print-job-hontor { --job-accent: #9c3b0a; --job-tint: #fff3eb; }
    .print-job-huawei { --job-accent: #13726d; --job-tint: #fff3f3; }
    .print-job-rich { --job-accent: #13726d; --job-tint: #f1f7fc; }
    .print-job-asiainfo { --job-accent: #df7c2e; --job-tint: #fff6ed; }
    .print-job:last-child { margin-bottom: 0; }
    .print-job header { display: flex; justify-content: space-between; align-items: center; gap: 2mm; margin-bottom: 1.5mm; padding-bottom: 1.2mm; border-bottom: .25mm solid var(--print-border); }
    .print-company { min-width: 0; display: flex; align-items: center; gap: 2mm; }
    .print-company-logo { width: 6.4mm; height: 6.4mm; flex: 0 0 6.4mm; padding: 1mm; display: grid; place-items: center; border-radius: 1.5mm; background: var(--job-tint, var(--print-logo)); }
    .print-company-logo img { width: 100%; height: 100%; object-fit: contain; }
    .print-job-hontor .print-company-logo img { height: auto; aspect-ratio: 62 / 52; object-fit: cover; object-position: left; filter: brightness(.15); }
    .print-job header h3 { color: var(--print-ink); margin: 0 0 .8mm; font-size: 9pt; font-weight: 600; line-height: 1.4; }
    .print-job header p { margin: 0; color: var(--print-muted); font-size: 7.5pt; }
    .print-job time { color: var(--print-muted); white-space: nowrap; font: 7.5pt/1.4 ui-monospace, "Arial Unicode MS", monospace; }
    .print-job h4 { display: flex; align-items: baseline; justify-content: space-between; gap: 2mm; margin: 1.6mm 0 1.2mm; font-size: 8pt; font-weight: 500; }
    .print-job h4 span { color: var(--print-muted); white-space: nowrap; font: 5.6pt/1.4 ui-monospace, monospace; }
    .print-job h4.print-subproject { margin-top: 2mm; padding-top: 1.6mm; border-top: .25mm solid var(--print-border); }
    .print-job ul { list-style: none; margin: 0; padding: 0; }
    .print-job li { position: relative; margin: .45mm 0; padding-left: 2.5mm; color: var(--print-text); font-size: 8.5pt; line-height: 1.35; }
    .print-job li::before { content: ""; position: absolute; left: .2mm; top: 1.5mm; width: .7mm; height: .7mm; border-radius: 50%; background: var(--job-accent, var(--print-accent)); }
    .print-job li :deep(b) { color: var(--print-ink); font-weight: 600; }
    .print-side { display: flex; flex-direction: column; gap: 2.2mm; }
    .print-side-card { padding: 3mm; background: #fff; }
    .print-skills { display: grid; gap: 1.5mm; }
    .print-skills h3 { margin: 0 0 1.2mm; color: var(--print-muted); font-size: 8pt; font-weight: 600; }
    .print-skills ul { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 2mm; list-style: none; margin: 0; padding: 0; color: var(--print-text); font-size: 8pt; line-height: 1.55; }
    .print-skills li { margin: .3mm 0; overflow-wrap: break-word; }
    .print-skills li:last-child:nth-child(odd) { grid-column: 1 / -1; }
    .print-skills > div + div { padding-top: 1.5mm; border-top: .25mm solid var(--print-border); }
    .print-education { display: flex; align-items: center; gap: 2mm; }
    .print-education img { width: 8mm; height: 8mm; }
    .print-education time { color: var(--print-accent); font: 7.5pt/1.5 ui-monospace, monospace; }
    .print-education h3 { margin: 1mm 0; font-size: 7.8pt; font-weight: 500; }
    .print-education p, .print-award { margin: 0; color: var(--print-muted); font-size: 7.5pt; line-height: 1.6; }
    .print-award { margin-top: 2mm; padding-top: 1.6mm; border-top: .25mm solid var(--print-border); }
    .print-credentials { display: grid; gap: 1.5mm; }
    .print-credentials p { margin: 0; padding: 1.8mm 1.4mm; display: flex; align-items: center; gap: 1mm; font-size: 7.5pt; }
    .print-credentials span { flex: 0 0 4em; text-align: center; white-space: nowrap; color: var(--print-accent); font-size: 7.5pt; }
    .print-quote p { margin: 0; font-size: 8.4pt; line-height: 1.6; }
    .print-footer { margin-top: 1mm; padding-top: 2mm; display: flex; align-items: center; justify-content: space-between; gap: 4mm; border-top: .25mm solid var(--print-border); background: var(--print-bg); }
    .print-footer .print-wordmark { font: 800 13pt/1 ui-monospace, monospace; letter-spacing: -.06em; color: var(--print-ink); text-decoration: none; }
    .print-footer .print-wordmark span { color: var(--print-accent); }
    .print-footer > span { color: var(--print-muted); font-size: 6.2pt; }
}
</style>
