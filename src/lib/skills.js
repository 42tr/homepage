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
        point: [948, 1186], compact: [159, 1206],
        children: [
            { id: 'vue', name: 'Vue', level: 4, color: '#4fc08d', point: [1142, 1138], compact: [276, 1152] },
            { id: 'react', name: 'React', level: 2, color: '#61dafb', point: [990, 1340], compact: [48, 1158] },
            { id: 'typescript', name: 'TypeScript', level: 4, color: '#3178c6', point: [947, 1122], compact: [132, 1150] },
            { id: 'javascript', name: 'JavaScript', level: 4, color: '#f7df1e', point: [785, 1329], compact: [47, 1211] },
            { id: 'tailwindcss', name: 'Tailwind CSS', level: 4, color: '#38bdf8', point: [1103, 1208], compact: [133, 1254] },
            { id: 'nodejs', name: 'NodeJS', level: 4, color: '#5fa04e', point: [865, 1166], compact: [262, 1250] },
        ]
    },
    {
        id: 'backend',
        name: '后端开发',
        icon: DataBase,
        point: [593, 852], compact: [158, 866],
        children: [
            { id: 'postgres', name: 'Postgres', level: 4, color: '#336791', point: [481, 760], compact: [151, 807] },
            { id: 'mysql', name: 'MySQL', level: 4, color: '#4479a1', point: [460, 837], compact: [270, 808] },
            { id: 'tidb', name: 'TiDB', level: 4, color: '#e30c34', point: [588, 1013], compact: [43, 870] },
            { id: 'doris', name: 'Doris', level: 4, color: '#4c8dff', point: [706, 971], compact: [264, 873] },
            { id: 'elasticsearch', name: 'ElasticSearch', level: 4, color: '#fec514', point: [734, 847], compact: [245, 928] },
            { id: 'kafka', name: 'Kafka', level: 4, color: '#20b2aa', point: [468, 975], compact: [47, 814] },
            { id: 'redis', name: 'Redis', level: 4, color: '#dc382d', point: [619, 763], compact: [66, 929] },
        ]
    },
    {
        id: 'infrastructure',
        name: '基础设施',
        icon: Cloud,
        point: [600, 1260], compact: [160, 1420],
        children: [
            { id: 'docker', name: 'Docker', level: 4, color: '#2496ed', point: [605, 1375], compact: [51, 1335] },
            { id: 'kubernetes', name: 'Kubernetes', level: 4, color: '#326ce5', point: [534, 1207], compact: [157, 1533] },
            { id: 'nginx', name: 'Nginx', level: 4, color: '#009639', point: [702, 1178], compact: [256, 1333] },
        ]
    },
    {
        id: 'language',
        name: '编程语言',
        icon: Code,
        point: [209, 858], compact: [159, 719],
        children: [
            { id: 'rust', name: 'Rust', level: 4, color: '#ce422b', point: [303, 769], compact: [157, 671] },
            { id: 'python', name: 'Python', level: 4, color: '#3776ab', point: [75, 960], compact: [263, 676] },
            { id: 'java', name: 'Java', level: 4, color: '#ed8b00', point: [339, 852], compact: [274, 750] },
            { id: 'c', name: 'C', level: 4, color: '#a8b9cc', point: [104, 771], compact: [49, 671] },
            { id: 'go', name: 'Go', level: 4, color: '#00add8', point: [284, 1000], compact: [51, 744] },
        ]
    },
    {
        id: 'ai',
        name: '人工智能',
        icon: MachineLearning,
        point: [996, 857], compact: [158, 1036],
        children: [
            { id: 'llm', name: 'LLM', level: 4, color: '#a8e6cf', point: [1120, 770], compact: [64, 990] },
            { id: 'tts', name: 'TTS', level: 3, color: '#a8e6cf', point: [938, 764], compact: [38, 1043] },
            { id: 'ocr', name: 'OCR', level: 3, color: '#a8e6cf', point: [1137, 862], compact: [273, 1049] },
            { id: 'rag', name: 'RAG', level: 4, color: '#a8e6cf', point: [858, 843], compact: [175, 990] },
            { id: 'mcp', name: 'MCP', level: 3, color: '#a8e6cf', point: [987, 1000], compact: [160, 1098] },
            { id: 'skills', name: 'Skills', level: 3, color: '#a8e6cf', point: [854, 958], compact: [261, 1101] },
            { id: 'agent', name: 'Agent', level: 3, color: '#a8e6cf', point: [1122, 969], compact: [55, 1099] },
        ]
    },
    {
        id: 'ops',
        name: '运维 / 工具',
        icon: Settings,
        point: [234, 1200], compact: [154, 1699],
        children: [
            { id: 'linux', name: 'Linux', level: 4, color: '#fcc624', point: [118, 1205], compact: [277, 1743] },
            { id: 'prometheus', name: 'Prometheus', level: 3, color: '#e6522c', point: [380, 1155], compact: [130, 1627] },
            { id: 'grafana', name: 'Grafana', level: 3, color: '#f46800', point: [419, 1284], compact: [45, 1632] },
            { id: 'git', name: 'Git', level: 4, color: '#f05032', point: [89, 1117], compact: [42, 1738] },
            { id: 'zed', name: 'Zed', level: 5, color: '#7c3aed', point: [288, 1312], compact: [129, 1773] },
            { id: 'nvim', name: 'Neovim', level: 3, color: '#57c7ff', point: [182, 1120], compact: [274, 1654] },
        ]
    },
    {
        id: 'embedded',
        name: '嵌入式',
        text: '用 ESP32-S3 驱动触控屏，接入语音唤醒。',
        article: '/blog/posts/post-56', read: '开发手记',
        icon: Chip,
        point: [314, 504], compact: [74, 464],
        children: [
            { id: 'esp32', name: 'ESP32', level: 3, color: '#e7352c', point: [143, 644], compact: [29, 580] },
            { id: 'pi', name: '树莓派', level: 3, color: '#c51a4a', point: [425, 654], compact: [115, 580] },
        ]
    },
];
