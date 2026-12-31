import DataBase from '@vicons/carbon/es/DataBase.js';
import Phone from '@vicons/carbon/es/Phone.js';
import TextLinkAnalysis from '@vicons/carbon/es/TextLinkAnalysis.js';
import Search from '@vicons/carbon/es/Search.js';
import ChatBot from '@vicons/carbon/es/ChatBot.js';
import Certificate from '@vicons/carbon/es/Certificate.js';
import Badge from '@vicons/carbon/es/Badge.js';
import Idea from '@vicons/carbon/es/Idea.js';
import Book from '@vicons/carbon/es/Book.js';
import { categories } from './skills.js';

// Project and article evidence is distinct from general technical compatibility.
export const extra = {
    wifi: 'Wi-Fi', wakenet: 'WakeNet', qdrant: 'Qdrant',
    crm: '电信 CRM', nlp: '行业 NLP', qa: '知识问答', assistant: 'AI 助手',
};
export const membership = categories.flatMap(group => group.children.map(skill => [group.id, skill.id]));

const esp = categories.find(group => group.id === 'embedded').article;
const qdrantPost = '/blog/posts/post-24';
export const experience = '/resume#experience';
export const practice = [
    ['embedded', 'esp32', 'ESP32-S3 主控', esp + '#section-1'],
    ['embedded', 'wifi', '联网校时与资讯同步', esp + '#section-4'],
    ['embedded', 'wakenet', '语音唤醒', esp + '#section-7'],
    ['embedded', 'pi', '固件编译与串口烧录', esp + '#section-3'],
    ['pi', 'qdrant', '树莓派运行向量库', qdrantPost + '#section-1'],
    ['qdrant', 'rust', '用 Rust 客户端写入和查询数据', qdrantPost + '#section-4'],
    ['pi', 'docker', '启动向量检索服务', qdrantPost + '#section-1'],
    ['docker', 'qdrant', '部署向量库并挂载数据', qdrantPost + '#section-1'],
    ['crm', 'java', '电信 CRM 微服务', experience],
    ['crm', 'mysql', '电信 CRM 数据库', experience],
    ['crm', 'redis', '部署电信 CRM 服务', experience],
    ['crm', 'kafka', '部署电信 CRM 服务', experience],
    ['nlp', 'react', '行业业务应用', experience],
    ['nlp', 'kubernetes', '管理集群并部署微服务', experience],
    ['nlp', 'tidb', '行业数据处理', experience],
    ['nlp', 'elasticsearch', '行业应用检索栈', experience],
    ['qa', 'elasticsearch', '历史案例检索', experience],
    ['assistant', 'python', '模型集成与业务编排', experience],
    ['vue', 'qa', 'Vue 2 问答界面', experience],
    ['qa', 'rag', '历史案例检索', experience],
    ['rag', 'llm', 'PageIndex 笔记 · 分块与上下文', '/blog/posts/post-48'],
    ['qa', 'docker', '问答平台容器化部署', experience],
    ['rust', 'assistant', '高性能知识库', experience],
    ['assistant', 'mcp', '工具接入', experience],
    ['assistant', 'llm', 'Qwen 与 DeepSeek', experience],
    ['assistant', 'agent', '助手编排', experience],
];

// Projects here belong to the four jobs in the résumé.
export const projects = [
    {
        id: 'crm', owner: 'asia', icon: Phone, point: [78, 81], compact: [40, 35],
        text: '电信 CRM 3.0 · 前后端开发与服务部署。', article: experience, read: '项目经历',
    },
    {
        id: 'nlp', owner: 'rich', icon: TextLinkAnalysis, point: [81, 231], compact: [47, 268],
        text: '行业数据标准化处理与业务应用后端。', article: experience, read: '项目经历',
    },
    {
        id: 'qa', owner: 'recall', icon: Search, point: [1069, 108], compact: [275, 67],
        text: '200 例 · Top-5 命中率 50% → 90%', article: experience, read: '项目经历',
    },
    {
        id: 'assistant', owner: 'office', icon: ChatBot, point: [1133, 237], compact: [276, 278],
        text: '公文初稿从约 8 小时缩短到 5 分钟，人工定稿。', article: experience, read: '项目经历',
    },
];
const components = [
    { id: 'wifi', point: [121, 474], compact: [34, 382] },
    { id: 'wakenet', point: [226, 417], compact: [101, 382] },
    { id: 'qdrant', icon: DataBase, point: [517, 602], compact: [205, 588],
      text: '树莓派上部署向量库，用 Rust 读写。', article: qdrantPost, read: '向量搜索手记' },
];
// The dates belong to the student or employee, not to pairs of institutions.
export const timeline = [
    { id: 'university', name: '电子科技大学', period: '2014 — 2018', text: '软件工程 · 本科', point: [600, 94], compact: [152, 45], article: '/resume' },
    { id: 'asia', name: '亚信科技', period: '2018 — 2020', point: [289, 83], compact: [44, 95], text: '全栈工程师 · 电信 CRM 3.0' },
    { id: 'rich', name: '北京睿企', period: '2020 — 2021', point: [282, 231], compact: [51, 172], text: '后端 / 全栈工程师 · NLP 数据处理' },
    { id: 'recall', name: '华为', period: '2021 — 2024', point: [924, 92], compact: [277, 118], text: '软件工程师 · CI 工程师' },
    { id: 'office', name: '中科南京人工智能创新研究院', period: '2025 — 至今', point: [901, 217], compact: [246, 194], text: '架构师 / 研发经理' },
];
export const personal = [
    { id: 'me', kind: 'person', name: '42tr', point: [600, 235], compact: [149, 166], text: '南京 · 全栈开发', article: '/resume', read: '完整简历' },
    ...timeline.map(job => ({ kind: 'milestone', article: experience, read: '简历', ...job })),
    { id: 'exam', name: '软考', kind: 'award', icon: Certificate, point: [438, 62], compact: [96, 85] },
    { id: 'nvidia', name: 'NVIDIA 认证', kind: 'award', icon: Badge, point: [760, 86], compact: [190, 95] },
    { id: 'patent', name: '专利申请', kind: 'award', icon: Idea, point: [1148, 41], compact: [272, 17], text: '多路召回方法、训练方法及处理设备' },
    { id: 'leetcode', name: 'LeetCode', kind: 'practice-hub', point: [814, 495], compact: [187, 444] },
    { id: 'dsu', name: '并查集', kind: 'note', icon: Book, point: [1032, 473], compact: [285, 382], text: '管理分组，判断连通性。', article: '/blog/posts/post-49' },
    { id: 'kruskal', name: 'Kruskal', kind: 'note', icon: Book, point: [1070, 635], compact: [280, 560], text: '用并查集避免成环，求最小生成树。', article: '/blog/posts/post-50' },
    { id: 'pageindex', name: 'PageIndex', kind: 'note', icon: Book, point: [807, 768], compact: [274, 989], text: '文档分块与上下文', article: '/blog/posts/post-48' },
];

const connections = [
    ['me', 'embedded', '业余嵌入式开发', 'domain'],
    ['me', 'exam', '软考资格', 'credential'], ['me', 'nvidia', '深度学习认证', 'credential'],
    ['me', 'leetcode', '算法练习', 'activity'],
    ['qa', 'patent', '多路召回重排序', 'achievement'],
    ['leetcode', 'dsu', '算法笔记', 'topic'], ['leetcode', 'kruskal', '算法笔记', 'topic'],
    ['dsu', 'kruskal', '用并查集判断环路', 'topic'], ['rag', 'pageindex', '检索与文档分块', 'topic'], ['llm', 'pageindex', '模型上下文', 'topic'],
];
export const nodes = [
    ...personal,
    ...projects.map(node => ({ ...node, name: extra[node.id], kind: 'project' })),
    ...components.map(node => ({ ...node, name: extra[node.id], kind: 'component' })),
    ...categories.flatMap(group => [
        { ...group, kind: 'category', text: group.text || group.children.length + ' 项技能' },
        ...group.children.map(skill => ({ ...skill, kind: 'skill', parent: group.id })),
    ]),
];

export const technology = [
    ['vue', 'typescript', '定义组件属性与事件类型'],
    ['react', 'typescript', '定义组件属性与状态类型'],
    ['typescript', 'javascript', '编译为 JavaScript'],
    ['vue', 'tailwindcss', '用工具类编写模板样式'],
    ['javascript', 'nodejs', '在浏览器外运行脚本'],
    ['nodejs', 'linux', '运行 NodeJS 服务'],
    ['nodejs', 'nginx', '反向代理 NodeJS 请求'],
    ['typescript', 'rust', '前端调用 Rust 编译的 WebAssembly'],
    ['typescript', 'mcp', '开发 MCP 工具服务'],
    ['python', 'postgres', '通过驱动查询数据库'],
    ['postgres', 'mysql', '都支持 SQL，方言有差异'],
    ['mysql', 'tidb', 'TiDB 兼容 MySQL 协议'],
    ['mysql', 'java', '通过 JDBC 访问 MySQL'],
    ['doris', 'kafka', '持续导入 Kafka 事件'],
    ['java', 'kafka', '发送和消费消息'],
    ['elasticsearch', 'rag', '检索文档，补充生成上下文'],
    ['redis', 'go', '缓存热点查询'],
    ['docker', 'redis', '在容器中运行 Redis'],
    ['docker', 'kubernetes', '部署 Docker 构建的镜像'],
    ['nginx', 'kubernetes', '提供集群 HTTP 入口'],
    ['rust', 'c', '通过 C ABI 调用函数'],
    ['rust', 'python', '将 Rust 封装为 Python 扩展'],
    ['python', 'tts', '调用语音合成模型'],
    ['python', 'ocr', '预处理图像并提取文字'],
    ['ocr', 'rag', '将扫描件文字编入检索库'],
    ['llm', 'tts', '将模型输出转换为语音'],
    ['agent', 'llm', '调用模型规划下一步操作'],
    ['agent', 'skills', '按需加载操作说明和资源'],
    ['agent', 'mcp', '发现和调用外部工具'],
    ['git', 'zed', '在编辑器里查看和提交变更'],
    ['git', 'nvim', '在编辑器里查看文件差异'],
    ['git', 'linux', '在终端管理源代码'],
    ['prometheus', 'grafana', '查询并绘制时序指标'],
    ['kubernetes', 'prometheus', '采集集群服务指标'],
    ['prometheus', 'go', '通过 HTTP 暴露监控指标'],
    ['linux', 'pi', '运行 Linux 系统'],
    ['esp32', 'c', '编写嵌入式固件'],
    ['esp32', 'linux', '通过串口读取调试日志'],
    ['pi', 'python', '读取外接传感器数据'],
    ['go', 'kubernetes', '通过 API 管理集群资源'],
];

// These links join the skill groups and notes into one visible network.
// Additional technical and practice relationships are revealed on focus.
const bridges = new Set([
    'esp32 c', 'mysql java', 'elasticsearch rag', 'typescript mcp',
    'nodejs nginx', 'kubernetes prometheus',
    'pi qdrant', 'qdrant rust', 'leetcode dsu', 'dsu kruskal', 'rag pageindex',
]);
// On wide screens the two rows also meet at the monitoring branch.
const wideBridges = new Set(['prometheus go']);
const pair = (a, b) => a + ' ' + b;
function visibility({ from, to, kind }) {
    const key = pair(from, to);
    if (wideBridges.has(key)) return 'wide';
    return !['practice', 'tech', 'topic'].includes(kind) || from === 'embedded' || bridges.has(key);
}

// A skill can be both a category member and a documented part of the build.
// Render that pair once, retaining its article and section link.
const sourced = new Set(practice.map(([a, b]) => pair(a, b)));
export const relations = [
    ...timeline.map(job => {
        const student = job.id === 'university';
        return { from: 'me', to: job.id, kind: student ? 'education' : 'employment',
            detail: (student ? '就读' : '任职') + ' · ' + job.period + ' · ' + job.text };
    }),
    ...projects.map(({ id, owner }) => ({ from: owner, to: id, kind: 'work',
        detail: '任职期间参与的项目' })),
    ...practice.map(([from, to, detail, href]) => ({ from, to, detail, href, kind: 'practice' })),
    ...technology.map(([from, to, detail]) => ({ from, to, detail, kind: 'tech' })),
    ...membership.filter(([a, b]) => !sourced.has(pair(a, b)))
        .map(([from, to]) => ({ from, to, kind: 'category' })),
    ...connections.map(([from, to, detail, kind]) => ({ from, to, detail, kind })),
].map(edge => ({ ...edge, overview: visibility(edge) }));
