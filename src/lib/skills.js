import Wikis from '@vicons/carbon/es/Wikis.js';
import DataBase from '@vicons/carbon/es/DataBase.js';
import Cloud from '@vicons/carbon/es/Cloud.js';
import Code from '@vicons/carbon/es/Code.js';
import MachineLearning from '@vicons/carbon/es/MachineLearning.js';
import Settings from '@vicons/carbon/es/Settings.js';
import Chip from '@vicons/carbon/es/Chip.js';

// Each node has landscape (1200 × 1440) and portrait (320 × 1920) coordinates.
export const categories = [
    {
        id: 'frontend',
        name: '前端开发',
        icon: Wikis,
        point: [826, 891], compact: [169, 1207],
        children: [
            { id: 'vue', name: 'Vue', level: 4, color: '#4fc08d', point: [1025, 808], compact: [288, 1162] },
            { id: 'react', name: 'React', level: 2, color: '#61dafb', point: [1129, 910], compact: [45, 1167] },
            { id: 'typescript', name: 'TypeScript', level: 4, color: '#3178c6', point: [809, 797], compact: [185, 1152] },
            { id: 'javascript', name: 'JavaScript', level: 4, color: '#f7df1e', point: [691, 1001], compact: [112, 1150] },
            { id: 'tailwindcss', name: 'Tailwind CSS', level: 4, color: '#38bdf8', point: [1019, 1015], compact: [62, 1256] },
            { id: 'nodejs', name: 'NodeJS', level: 4, color: '#5fa04e', point: [692, 803], compact: [273, 1254] },
        ]
    },
    {
        id: 'backend',
        name: '后端开发',
        icon: DataBase,
        point: [374, 891], compact: [166, 866],
        children: [
            { id: 'postgres', name: 'Postgres', level: 4, color: '#336791', point: [370, 758], compact: [168, 805] },
            { id: 'mysql', name: 'MySQL', level: 4, color: '#4479a1', point: [493, 811], compact: [278, 808] },
            { id: 'tidb', name: 'TiDB', level: 4, color: '#e30c34', point: [508, 988], compact: [115, 790] },
            { id: 'doris', name: 'Doris', level: 4, color: '#4c8dff', point: [213, 1018], compact: [282, 867] },
            { id: 'elasticsearch', name: 'ElasticSearch', level: 4, color: '#fec514', point: [224, 785], compact: [257, 930] },
            { id: 'kafka', name: 'Kafka', level: 4, color: '#20b2aa', point: [96, 852], compact: [51, 816] },
            { id: 'redis', name: 'Redis', level: 4, color: '#dc382d', point: [107, 964], compact: [55, 916] },
        ]
    },
    {
        id: 'infrastructure',
        name: '基础设施',
        icon: Cloud,
        point: [798, 1233], compact: [160, 1417],
        children: [
            { id: 'docker', name: 'Docker', level: 4, color: '#2496ed', point: [1047, 1352], compact: [51, 1335] },
            { id: 'kubernetes', name: 'Kubernetes', level: 4, color: '#326ce5', point: [980, 1127], compact: [157, 1533] },
            { id: 'nginx', name: 'Nginx', level: 4, color: '#009639', point: [718, 1375], compact: [256, 1333] },
        ]
    },
    {
        id: 'language',
        name: '编程语言',
        icon: Code,
        point: [396, 599], compact: [166, 716],
        children: [
            { id: 'rust', name: 'Rust', level: 4, color: '#ce422b', point: [280, 532], compact: [166, 663] },
            { id: 'python', name: 'Python', level: 4, color: '#3776ab', point: [105, 651], compact: [279, 673] },
            { id: 'java', name: 'Java', level: 4, color: '#ed8b00', point: [452, 518], compact: [279, 751] },
            { id: 'c', name: 'C', level: 4, color: '#a8b9cc', point: [145, 570], compact: [58, 670] },
            { id: 'go', name: 'Go', level: 4, color: '#00add8', point: [237, 683], compact: [53, 755] },
        ]
    },
    {
        id: 'ai',
        name: '人工智能',
        icon: MachineLearning,
        point: [804, 599], compact: [163, 1039],
        children: [
            { id: 'llm', name: 'LLM', level: 4, color: '#a8e6cf', point: [693, 507], compact: [91, 981] },
            { id: 'tts', name: 'TTS', level: 3, color: '#a8e6cf', point: [821, 479], compact: [39, 1016] },
            { id: 'ocr', name: 'OCR', level: 3, color: '#a8e6cf', point: [1135, 608], compact: [280, 1044] },
            { id: 'rag', name: 'RAG', level: 4, color: '#a8e6cf', point: [994, 557], compact: [228, 987] },
            { id: 'mcp', name: 'MCP', level: 3, color: '#a8e6cf', point: [927, 690], compact: [163, 1096] },
            { id: 'skills', name: 'Skills', level: 3, color: '#a8e6cf', point: [668, 683], compact: [279, 1099] },
            { id: 'agent', name: 'Agent', level: 3, color: '#a8e6cf', point: [1073, 695], compact: [51, 1093] },
        ]
    },
    {
        id: 'ops',
        name: '运维 / 工具',
        icon: Settings,
        point: [402, 1233], compact: [162, 1695],
        children: [
            { id: 'linux', name: 'Linux', level: 4, color: '#fcc624', point: [107, 1182], compact: [270, 1751] },
            { id: 'prometheus', name: 'Prometheus', level: 3, color: '#e6522c', point: [521, 1345], compact: [206, 1630] },
            { id: 'grafana', name: 'Grafana', level: 3, color: '#f46800', point: [264, 1376], compact: [42, 1639] },
            { id: 'git', name: 'Git', level: 4, color: '#f05032', point: [228, 1122], compact: [123, 1626] },
            { id: 'zed', name: 'Zed', level: 5, color: '#7c3aed', point: [110, 1327], compact: [53, 1768] },
            { id: 'nvim', name: 'Neovim', level: 3, color: '#57c7ff', point: [394, 1117], compact: [277, 1636] },
        ]
    },
    {
        id: 'embedded',
        name: '嵌入式',
        text: '用 ESP32-S3 驱动触控屏，接入语音唤醒。',
        article: '/blog/posts/post-56', read: '开发手记',
        icon: Chip,
        point: [223, 427], compact: [64, 338],
        children: [
            { id: 'esp32', name: 'ESP32', level: 3, color: '#e7352c', point: [85, 507], compact: [8, 421] },
            { id: 'pi', name: '树莓派', level: 3, color: '#c51a4a', point: [355, 459], compact: [89, 460] },
        ]
    },
];
