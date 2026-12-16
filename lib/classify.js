/**
 * 规则式自动归类：按 topics / 名称 / 描述 / README / 语言 打分，
 * 不依赖外部 AI 服务，离线也能复现同一结果。
 */

export const CATEGORY_IDS = [
  'ai', 'agent', 'frontend', 'backend', 'devtools', 'data', 'mobile',
  'devops', 'security', 'systems', 'automation', 'docs', 'other',
]

export const CATEGORY_LABELS = {
  ai: { zh: 'AI 与机器学习', en: 'AI & Machine Learning' },
  agent: { zh: '大模型应用与 Agent', en: 'LLM Apps & Agents' },
  frontend: { zh: '前端与界面', en: 'Frontend & UI' },
  backend: { zh: '后端与服务', en: 'Backend & Services' },
  devtools: { zh: '开发工具', en: 'Developer Tools' },
  data: { zh: '数据与数据库', en: 'Data & Databases' },
  mobile: { zh: '移动与桌面', en: 'Mobile & Desktop' },
  devops: { zh: '运维与云原生', en: 'DevOps & Cloud' },
  security: { zh: '安全与隐私', en: 'Security & Privacy' },
  systems: { zh: '系统与基础设施', en: 'Systems & Infrastructure' },
  automation: { zh: '自动化与工作流', en: 'Automation & Workflow' },
  docs: { zh: '学习与资源', en: 'Learning & Resources' },
  other: { zh: '其他', en: 'Other' },
}

const CATEGORY_RULES = [
  {
    id: 'ai',
    keywords: [
      'ai', 'artificial-intelligence', 'machine-learning', 'deep-learning', 'ml', 'neural-network',
      'llm', 'large-language-model', 'language-model', 'nlp', 'natural-language-processing',
      'computer-vision', 'pytorch', 'tensorflow', 'transformer', 'transformers', 'diffusion',
      'stable-diffusion', 'generative-ai', 'inference', 'model', 'training', 'embedding', 'embeddings',
      'speech', 'voice', 'recommendation', 'huggingface', 'openai', 'fine-tuning', 'dataset',
      '人工智能', '机器学习', '深度学习', '大模型', '神经网络', '计算机视觉',
    ],
  },
  {
    id: 'agent',
    keywords: [
      'agent', 'agents', 'agentic', 'ai-agent', 'multi-agent', 'langchain', 'langgraph',
      'llamaindex', 'crewai', 'autogen', 'autogpt', 'mcp', 'model-context-protocol', 'rag',
      'retrieval-augmented', 'chatbot', 'copilot', 'function-calling', 'tool-use', 'autonomous',
      'browser-use', 'computer-use', '智能体', '大模型应用',
    ],
  },
  {
    id: 'frontend',
    keywords: [
      'react', 'reactjs', 'vue', 'vuejs', 'svelte', 'sveltejs', 'nextjs', 'next.js', 'nuxt',
      'angular', 'solidjs', 'tailwind', 'tailwindcss', 'css', 'html', 'ui', 'ux', 'component',
      'components', 'design-system', 'shadcn', 'vite', 'webpack', 'frontend', 'web-app', 'webapp',
      '浏览器', '前端', '界面', '组件',
    ],
  },
  {
    id: 'backend',
    keywords: [
      'api', 'rest', 'restful', 'graphql', 'grpc', 'server', 'microservice', 'microservices',
      'express', 'fastapi', 'django', 'flask', 'spring', 'spring-boot', 'rails', 'laravel',
      'nestjs', 'backend', 'web-framework', 'http-server', 'rpc', 'sdk', 'backend-service',
      '后端', '服务端', '接口',
    ],
  },
  {
    id: 'devtools',
    keywords: [
      'cli', 'command-line', 'terminal', 'developer-tools', 'devtools', 'linter', 'formatter',
      'debugger', 'testing', 'test', 'ide', 'editor', 'plugin', 'extension', 'package-manager',
      'build-tool', 'bundler', 'code-generation', 'git', 'shell', 'tool', 'toolkit', 'boilerplate',
      'template', 'starter', 'scaffold', 'snippets', 'dotfiles', '开发工具', '命令行', '编辑器', '插件',
    ],
  },
  {
    id: 'data',
    keywords: [
      'database', 'sql', 'nosql', 'postgres', 'postgresql', 'mysql', 'mongodb', 'redis', 'sqlite',
      'data-science', 'analytics', 'big-data', 'spark', 'kafka', 'etl', 'warehouse', 'pandas',
      'jupyter', 'data-engineering', 'vector-database', 'query', 'search-engine', 'olap', 'streaming',
      '数据', '数据库', '数据分析',
    ],
  },
  {
    id: 'mobile',
    keywords: [
      'android', 'ios', 'swiftui', 'flutter', 'react-native', 'kotlin', 'mobile', 'desktop',
      'electron', 'tauri', 'macos', 'windows', 'jetpack-compose', 'expo', 'mobile-app',
      'desktop-app', '移动端', '桌面应用', '客户端',
    ],
  },
  {
    id: 'devops',
    keywords: [
      'docker', 'kubernetes', 'k8s', 'helm', 'terraform', 'ansible', 'ci', 'cd', 'github-actions',
      'cloud', 'aws', 'azure', 'gcp', 'serverless', 'deployment', 'prometheus', 'grafana',
      'observability', 'nginx', 'devops', 'cloud-native', 'container', 'containers', 'sre',
      '运维', '云原生', '容器', '部署',
    ],
  },
  {
    id: 'security',
    keywords: [
      'security', 'cybersecurity', 'auth', 'authentication', 'authorization', 'oauth', 'encryption',
      'cryptography', 'vulnerability', 'pentest', 'malware', 'zero-trust', 'privacy', 'firewall',
      'sast', 'secret', 'secrets', 'password', '安全', '加密', '认证', '隐私',
    ],
  },
  {
    id: 'systems',
    keywords: [
      'operating-system', 'os', 'kernel', 'compiler', 'distributed-systems', 'networking', 'protocol',
      'tcp', 'runtime', 'virtual-machine', 'emulator', 'filesystem', 'embedded', 'firmware', 'driver',
      'low-level', 'programming-language', 'cpu', 'gpu', 'raft', 'consensus', 'concurrency', 'wasm',
      'webassembly', 'linux', '系统', '内核', '编译器', '分布式', '网络',
    ],
  },
  {
    id: 'automation',
    keywords: [
      'automation', 'workflow', 'cron', 'scheduler', 'task', 'bot', 'scraper', 'scraping', 'crawler',
      'rpa', 'n8n', 'zapier', 'no-code', 'low-code', 'pipeline', 'home-automation', 'automate',
      '自动化', '工作流', '爬虫', '定时任务',
    ],
  },
  {
    id: 'docs',
    keywords: [
      'awesome', 'awesome-list', 'tutorial', 'guide', 'documentation', 'docs', 'book', 'course',
      'learning', 'roadmap', 'interview', 'cheat-sheet', 'list', 'curated', 'awesome-resources',
      '教程', '文档', '学习', '资源', '指南',
    ],
  },
]

const LANGUAGE_HINTS = {
  TypeScript: { frontend: 1, backend: 1, devtools: 1 },
  JavaScript: { frontend: 1, backend: 1, devtools: 1 },
  Vue: { frontend: 1.5 },
  Svelte: { frontend: 1.5 },
  Astro: { frontend: 1.5 },
  CSS: { frontend: 1.5 },
  HTML: { frontend: 1.5 },
  Python: { ai: 1.5, backend: 1, data: 1, automation: 0.5 },
  'Jupyter Notebook': { data: 1.5, ai: 1 },
  Go: { backend: 1.5, devops: 1, systems: 1 },
  Rust: { systems: 1.5, backend: 1, devtools: 1 },
  Java: { backend: 1.5, mobile: 1, systems: 1 },
  Kotlin: { backend: 1, mobile: 1.5 },
  Swift: { mobile: 1.5 },
  'Objective-C': { mobile: 1.5 },
  Dart: { mobile: 1.5 },
  C: { systems: 1.5, backend: 0.5 },
  'C++': { systems: 1.5, backend: 0.5, ai: 0.5 },
  'C#': { backend: 1.5, mobile: 0.5, devtools: 1 },
  Ruby: { backend: 1.5 },
  PHP: { backend: 1.5 },
  Shell: { devops: 1.5, automation: 1 },
  Lua: { devtools: 1, automation: 0.5 },
  Elixir: { backend: 1.5, systems: 1 },
  Haskell: { systems: 1, devtools: 1 },
  Zig: { systems: 1.5 },
}

const WEIGHT = { topic: 4, name: 3, description: 2, readme: 0.4, readmeCap: 1.6, language: 1 }
const MIN_SCORE = 3
const MAX_CATEGORIES = 3

export function cleanReadme(text, maxLength = 8000) {
  if (typeof text !== 'string') return ''
  let value = text
    .replace(/\r\n?/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
  value = value.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim()
  return value.slice(0, maxLength)
}

function normalizeKeyword(keyword) {
  return String(keyword)
    .toLowerCase()
    .replace(/[_.]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function containsPhrase(text, keyword) {
  if (!text || !keyword) return false
  if (/^[a-z0-9 ]+$/.test(keyword)) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(keyword)}(?:$|[^a-z0-9])`, 'i')
    return pattern.test(text)
  }
  return text.includes(keyword)
}

function prepareRepoText(repo) {
  const name = String(repo.name || repo.fullName?.split('/')[1] || '')
    .toLowerCase()
    .replace(/[_.-]+/g, ' ')
  const description = String(repo.description || '').toLowerCase().replace(/[_.-]+/g, ' ')
  const readme = cleanReadme(repo.readme, 8000).toLowerCase().replace(/[_.-]+/g, ' ')
  const topics = Array.isArray(repo.topics)
    ? repo.topics.map((topic) => String(topic).toLowerCase().replace(/[_.-]+/g, ' '))
    : []
  return { name, description, readme, topics }
}

export function scoreCategories(repo) {
  const text = prepareRepoText(repo)
  const scores = new Map()
  for (const rule of CATEGORY_RULES) {
    const matched = new Set()
    let topicScore = 0
    let nameScore = 0
    let descriptionScore = 0
    let readmeMatches = 0
    for (const rawKeyword of rule.keywords) {
      const keyword = normalizeKeyword(rawKeyword)
      if (text.topics.some((topic) => containsPhrase(topic, keyword))) {
        matched.add(keyword)
        topicScore += WEIGHT.topic
      }
      if (containsPhrase(text.name, keyword)) {
        matched.add(keyword)
        nameScore += WEIGHT.name
      }
      if (containsPhrase(text.description, keyword)) {
        matched.add(keyword)
        descriptionScore += WEIGHT.description
      }
      if (text.readme && containsPhrase(text.readme, keyword)) {
        matched.add(keyword)
        readmeMatches += 1
      }
    }
    const readmeContribution = Math.min(readmeMatches * WEIGHT.readme, WEIGHT.readmeCap)
    let score = topicScore + nameScore + descriptionScore + readmeContribution
    const hint = LANGUAGE_HINTS[repo.language]
    if (hint && hint[rule.id]) score += hint[rule.id] * WEIGHT.language
    if (matched.size) scores.set(rule.id, { score, matched: [...matched] })
  }
  return [...scores.entries()]
    .map(([id, value]) => ({ id, ...value }))
    .sort((a, b) => b.score - a.score || CATEGORY_IDS.indexOf(a.id) - CATEGORY_IDS.indexOf(b.id))
}

export function suggestCategories(repo) {
  const ranked = scoreCategories(repo).filter((entry) => entry.score >= MIN_SCORE)
  if (!ranked.length) return ['other']
  return ranked.slice(0, MAX_CATEGORIES).map((entry) => entry.id)
}

export function suggestTags(repo, max = 12) {
  const seen = new Set()
  const tags = []
  const add = (value) => {
    const tag = String(value || '').trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff.+#-]+/g, '-').replace(/^-+|-+$/g, '')
    if (!tag || tag.length > 30 || seen.has(tag)) return
    seen.add(tag)
    tags.push(tag)
  }
  for (const topic of repo.topics || []) {
    if (tags.length >= max) break
    add(topic)
  }
  if (repo.language) add(repo.language)
  return tags.slice(0, max)
}

export function sanitizeCategoryList(value) {
  const list = Array.isArray(value) ? value : []
  const seen = new Set()
  const result = []
  for (const entry of list) {
    const label = String(entry || '').trim()
    if (!label || label.length > 40 || seen.has(label)) continue
    seen.add(label)
    result.push(label)
    if (result.length >= 4) break
  }
  return result
}

export function sanitizeTagList(value) {
  const list = Array.isArray(value) ? value : []
  const seen = new Set()
  const result = []
  for (const entry of list) {
    const label = String(entry || '').trim().toLowerCase().slice(0, 30)
    if (!label || seen.has(label)) continue
    seen.add(label)
    result.push(label)
    if (result.length >= 12) break
  }
  return result
}

export function categoryLabel(id, locale = 'zh') {
  const entry = CATEGORY_LABELS[id]
  if (!entry) return id
  return entry[locale] || entry.zh
}
