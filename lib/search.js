/**
 * 本地自然语言检索：轻量中英文同义词扩展 + 字段加权打分，无外部依赖。
 */

import { CATEGORY_LABELS } from './classify.js'

const STOP_LATIN = new Set([
  'a', 'an', 'the', 'for', 'of', 'to', 'in', 'on', 'with', 'and', 'or', 'is', 'are', 'was', 'were',
  'be', 'been', 'being', 'this', 'that', 'these', 'those', 'it', 'its', 'as', 'at', 'by', 'from',
  'into', 'about', 'how', 'what', 'which', 'who', 'when', 'where', 'why', 'can', 'could', 'should',
  'would', 'do', 'does', 'did', 'i', 'me', 'my', 'we', 'our', 'you', 'your', 'want', 'need', 'looking',
  'find', 'search', 'recommend', 'recommendation', 'recommendations', 'best', 'good', 'great', 'top',
  'project', 'projects', 'repo', 'repos', 'repository', 'repositories', 'github', 'library', 'libraries',
  'package', 'packages', 'framework', 'frameworks', 'open', 'source', 'opensource', 'using', 'use', 'uses',
  'used', 'based', 'build', 'built', 'make', 'made', 'free', 'please', 'some', 'any', 'like', 'similar',
  'alternative', 'alternatives', 'vs', 'versus', 'with', 'without', 'via', 'so', 'than', 'then', 'there',
])

const STOP_CJK = [
  '有什么', '有哪些', '怎么', '如何', '推荐', '好用的', '好用', '开源项目', '开源的', '开源', '项目', '仓库',
  '我想', '找一些', '查找', '搜索', '一下', '可以', '适合', '用于', '用来', '进行', '实现', '一个', '有没有',
  '哪些', '什么', '最好', '优秀项目', '优秀的', '优秀', '比较', '以及', '或者', '关于', '相关', '使用', '基于',
  '支持', '帮助', '需要', '能够', '通过', '这个', '那个', '这些', '那些', '其中', '里面', '下面', '上面', '一些',
  '然后', '而且', '但是', '因为', '所以', '如果', '就是', '还是', '只是', '真的', '非常', '很多', '更多', '帮我',
  '给我', '麻烦', '谢谢', '想要', '希望', '框架', '库', '的', '了', '吗', '呢', '吧', '和', '与', '及', '或', '在',
  '是', '有', '我', '你', '想', '要', '能', '会', '把', '被', '对', '给', '到', '从', '用', '做', '个', '这', '那',
  '哪', '里', '中', '上', '下', '还', '也', '就', '都', '很', '更', '最', '没', '不', '着', '过', '得', '地', '让',
  '使', '为', '以', '而', '但', '并', '且',
].sort((a, b) => b.length - a.length)

const CONCEPTS = [
  {
    keys: ['前端', 'frontend', 'front end', 'front-end', '网页', 'web ui', '界面'],
    terms: ['frontend', 'react', 'vue', 'ui', 'css'],
  },
  {
    keys: ['后端', 'server', '服务端', 'backend', 'back end', 'back-end'],
    terms: ['backend', 'api', 'server'],
  },
  {
    keys: ['ai', '人工智能', '机器学习', 'machine learning', 'ml', '大模型', 'llm', '深度学习', 'deep learning', '神经网络'],
    terms: ['ai', 'machine learning', 'llm', 'deep learning'],
  },
  {
    keys: ['智能体', 'agent', 'agents', '大模型应用', 'llm app', 'mcp', 'rag'],
    terms: ['agent', 'agents', 'llm', 'rag', 'mcp', 'langchain'],
  },
  {
    keys: ['数据库', 'database', 'db', '向量数据库'],
    terms: ['database', 'sql', 'nosql', 'vector database'],
  },
  {
    keys: ['命令行', 'cli', 'command line', 'terminal'],
    terms: ['cli', 'command-line', 'terminal', 'shell'],
  },
  {
    keys: ['开发工具', 'developer tools', 'devtools', '工具'],
    terms: ['devtools', 'cli', 'toolkit'],
  },
  {
    keys: ['文档', '教程', 'docs', 'documentation', 'tutorial', 'guide', '指南', '学习'],
    terms: ['docs', 'documentation', 'tutorial', 'guide', 'awesome', 'learning'],
  },
  {
    keys: ['部署', 'deploy', 'deployment', '运维', 'devops'],
    terms: ['deployment', 'devops', 'docker', 'kubernetes', 'cloud'],
  },
  {
    keys: ['容器', 'container', 'docker', 'kubernetes', 'k8s'],
    terms: ['docker', 'kubernetes', 'k8s', 'container'],
  },
  {
    keys: ['移动端', 'mobile', 'android', 'ios', 'flutter', '客户端'],
    terms: ['mobile', 'android', 'ios', 'flutter', 'react-native'],
  },
  {
    keys: ['桌面', 'desktop', 'electron', 'tauri', '桌面应用'],
    terms: ['desktop', 'electron', 'tauri', 'macos', 'windows'],
  },
  {
    keys: ['安全', 'security', '认证', 'authentication', '加密', 'auth'],
    terms: ['security', 'authentication', 'auth', 'encryption'],
  },
  {
    keys: ['自动化', 'automation', '工作流', 'workflow', '爬虫', 'scraper'],
    terms: ['automation', 'workflow', 'scraper', 'crawler', 'bot'],
  },
  {
    keys: ['动画', 'animation', 'motion'],
    terms: ['animation', 'motion', 'transition'],
  },
  {
    keys: ['可视化', 'visualization', '图表', 'chart'],
    terms: ['visualization', 'chart', 'graph', 'dashboard'],
  },
  {
    keys: ['编辑器', 'editor', 'ide'],
    terms: ['editor', 'ide', 'markdown'],
  },
  {
    keys: ['插件', 'plugin', '插件扩展', 'extension'],
    terms: ['plugin', 'extension'],
  },
  {
    keys: ['搜索', '检索', 'search', 'search engine'],
    terms: ['search', 'search-engine', 'query'],
  },
  {
    keys: ['监控', 'monitoring', 'observability', '可观测'],
    terms: ['monitoring', 'observability', 'prometheus', 'grafana'],
  },
  {
    keys: ['测试', 'testing', 'test'],
    terms: ['testing', 'test', 'jest', 'pytest'],
  },
  {
    keys: ['接口', 'api', 'rest', 'graphql'],
    terms: ['api', 'rest', 'graphql', 'grpc'],
  },
  {
    keys: ['向量', 'vector', 'embedding', '嵌入'],
    terms: ['vector', 'embedding', 'semantic'],
  },
  {
    keys: ['浏览器', 'browser', 'chrome', '扩展'],
    terms: ['browser', 'chrome', 'extension', 'playwright'],
  },
  {
    keys: ['精选', '合集', '资源', 'awesome', '列表', 'awesome list'],
    terms: ['awesome', 'list', 'curated', 'resources'],
  },
  {
    keys: ['自托管', 'self hosted', 'self-hosted', 'selfhosted', '私有化'],
    terms: ['self-hosted', 'selfhosted', 'docker'],
  },
  {
    keys: ['框架', 'framework'],
    terms: ['framework', 'react', 'vue', 'django', 'fastapi'],
  },
  {
    keys: ['机器人', 'bot', 'chatbot'],
    terms: ['bot', 'chatbot', 'automation'],
  },
  {
    keys: ['构建', 'build', 'bundler', '打包'],
    terms: ['build', 'bundler', 'vite', 'webpack'],
  },
  {
    keys: ['websocket', 'socket', '实时'],
    terms: ['websocket', 'socket', 'realtime'],
  },
]

const FIELD_WEIGHTS = {
  name: 8,
  fullName: 4,
  tags: 5,
  categories: 3,
  description: 4,
  note: 4,
  language: 3,
  readme: 1.2,
}

const MAX_TERMS = 28

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N}+#]+/gu, ' ')
    .trim()
}

function hasCjk(value) {
  return /[\u3400-\u9fff]/.test(value)
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function conceptMatches(normalized, rawKey) {
  const key = normalizeText(rawKey)
  if (!key) return false
  if (hasCjk(key)) return normalized.includes(key)
  const pattern = new RegExp(`(?:^|[^\\p{L}\\p{N}+#])${escapeRegex(key)}(?:$|[^\\p{L}\\p{N}+#])`, 'u')
  return pattern.test(normalized)
}

function stemVariants(term) {
  const variants = [term]
  if (term.length > 3 && term.endsWith('ies')) variants.push(`${term.slice(0, -3)}y`)
  else if (term.length > 3 && term.endsWith('s')) variants.push(term.slice(0, -1))
  return variants
}

function buildFields(item) {
  const categoryText = (item.categories || [])
    .map((id) => {
      const labels = CATEGORY_LABELS[id]
      return labels ? `${id} ${labels.zh} ${labels.en}` : id
    })
    .join(' ')
  const tagText = [...(item.topics || []), ...(item.tags || [])].join(' ')
  const raw = {
    name: item.name || '',
    fullName: item.fullName || '',
    tags: tagText,
    categories: categoryText,
    description: item.description || '',
    note: item.note || '',
    language: item.language || '',
    readme: item.readme || '',
  }
  const fields = []
  for (const [name, text] of Object.entries(raw)) {
    const normalized = normalizeText(text)
    if (!normalized) continue
    fields.push({
      name,
      weight: FIELD_WEIGHTS[name],
      normalized,
      tokens: normalized.split(' '),
    })
  }
  return fields
}

function termInField(field, term) {
  const { text, kind } = term
  if (kind === 'phrase' || text.includes(' ')) {
    const parts = text.split(' ')
    if (hasCjk(text)) return field.normalized.includes(text) ? 1 : 0
    for (let i = 0; i <= field.tokens.length - parts.length; i += 1) {
      let ok = true
      for (let j = 0; j < parts.length; j += 1) {
        if (field.tokens[i + j] !== parts[j]) {
          ok = false
          break
        }
      }
      if (ok) return 1
    }
    return 0
  }
  if (hasCjk(text)) return field.normalized.includes(text) ? 1 : 0
  let best = 0
  for (const variant of stemVariants(text)) {
    for (const token of field.tokens) {
      if (token === variant) best = Math.max(best, 1)
      else if (variant.length >= 3 && token.startsWith(variant)) best = Math.max(best, 0.6)
    }
  }
  return best
}

function addTerm(termMap, rawText, weight, kind) {
  const text = normalizeText(rawText)
  if (!text || text.length > 80) return
  if (kind === 'word' && !hasCjk(text) && STOP_LATIN.has(text)) return
  const resolvedKind = kind === 'word' && text.includes(' ') ? 'phrase' : kind
  const key = `${resolvedKind}:${text}`
  const current = termMap.get(key)
  if (!current || current.weight < weight) termMap.set(key, { text, kind: resolvedKind, weight })
}

export function buildQueryTerms(rawQuery) {
  const raw = String(rawQuery || '')
  const termMap = new Map()
  const normalizedRaw = raw
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[“”"]/g, ' ')
    .replace(/[^\p{L}\p{N}+#'\s-]+/gu, ' ')

  // 1. 引号短语
  const quotePattern = /["“”]([^"“”]+)["“”]/g
  let quoteMatch
  while ((quoteMatch = quotePattern.exec(raw)) !== null) {
    addTerm(termMap, quoteMatch[1], 1.3, 'phrase')
  }

  // 2. 英文词与数字；保留 C++ / C# 之类的符号
  for (const match of normalizedRaw.matchAll(/[a-z0-9+#]+/g)) {
    const word = match[0]
    if (STOP_LATIN.has(word)) continue
    addTerm(termMap, word, 1, 'word')
  }

  // 3. 中英文概念扩展
  const cjkOnly = normalizedRaw.replace(/[a-z0-9+#]+/g, ' ')
  const removedSpans = new Array(cjkOnly.length).fill(false)
  const normalizedForConcepts = normalizeText(normalizedRaw)
  for (const concept of CONCEPTS) {
    let matchedKey = false
    for (const rawKey of concept.keys) {
      const key = normalizeText(rawKey)
      if (!key) continue
      if (conceptMatches(normalizedForConcepts, key)) {
        matchedKey = true
        addTerm(termMap, key, hasCjk(key) ? 1 : 1.05, key.includes(' ') ? 'phrase' : 'word')
      }
      if (hasCjk(key) && cjkOnly.includes(key)) {
        matchedKey = true
        addTerm(termMap, key, 1, 'word')
        let from = 0
        while (from <= cjkOnly.length - key.length) {
          const index = cjkOnly.indexOf(key, from)
          if (index === -1) break
          for (let i = index; i < index + key.length; i += 1) removedSpans[i] = true
          from = index + key.length
        }
      }
    }
    if (matchedKey) {
      for (const expansion of concept.terms) {
        addTerm(termMap, expansion, 0.55, expansion.includes(' ') ? 'phrase' : 'word')
      }
    }
  }

  // 4. 去掉已识别概念和中文停用词后，剩余的连续中文按整体 + 二元组匹配
  let cjkRest = ''
  for (let i = 0; i < cjkOnly.length; i += 1) {
    cjkRest += removedSpans[i] ? ' ' : cjkOnly[i]
  }
  cjkRest = cjkRest.replace(/[a-z0-9+#]+/g, ' ')
  for (const stop of STOP_CJK) {
    cjkRest = cjkRest.split(stop).join(' ')
  }
  const cjkRuns = cjkRest.match(/[\u3400-\u9fff]+/g) || []
  for (const run of cjkRuns) {
    if (run.length < 2) continue
    addTerm(termMap, run, 0.75, 'word')
    if (run.length >= 3) {
      for (let i = 0; i < run.length - 1; i += 1) addTerm(termMap, run.slice(i, i + 2), 0.4, 'word')
    }
  }

  const terms = [...termMap.values()].sort((a, b) => b.weight - a.weight)
  return {
    raw,
    terms: terms.slice(0, MAX_TERMS),
  }
}

function itemMatchesFilters(item, filters) {
  if (Array.isArray(filters.categories) && filters.categories.length > 0) {
    const itemCategories = new Set(item.categories || [])
    if (!filters.categories.some((category) => itemCategories.has(category))) return false
  }
  if (Array.isArray(filters.tags) && filters.tags.length > 0) {
    const itemTags = new Set([...(item.topics || []), ...(item.tags || [])])
    if (!filters.tags.some((tag) => itemTags.has(tag))) return false
  }
  if (filters.language && item.language !== filters.language) return false
  if (filters.includeArchived === false && item.archived) return false
  return true
}

function scoreItem(item, terms) {
  if (!terms.length) return { score: 0, matchedFields: [] }
  const fields = buildFields(item)
  let score = 0
  const matchedFields = new Set()
  for (const term of terms) {
    let bestFieldScore = 0
    for (const field of fields) {
      const quality = termInField(field, term)
      if (quality <= 0) continue
      matchedFields.add(field.name)
      const value = field.weight * quality
      if (value > bestFieldScore) bestFieldScore = value
    }
    score += bestFieldScore * term.weight
  }
  return { score, matchedFields: [...matchedFields] }
}

export function searchItems(items, rawQuery = '', filters = {}) {
  const query = buildQueryTerms(rawQuery)
  const hasQuery = query.terms.length > 0
  const results = []
  for (const item of items) {
    if (!itemMatchesFilters(item, filters)) continue
    const { score, matchedFields } = scoreItem(item, query.terms)
    if (hasQuery && score <= 0) continue
    results.push({ item, score, matchedFields })
  }
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    const addedA = Date.parse(a.item.addedAt || 0) || 0
    const addedB = Date.parse(b.item.addedAt || 0) || 0
    if (addedB !== addedA) return addedB - addedA
    return (b.item.stars || 0) - (a.item.stars || 0)
  })
  return {
    query: query.raw,
    terms: query.terms.map((term) => term.text),
    items: results.map(({ item, score, matchedFields }) => ({ ...item, score, matchedFields })),
  }
}

