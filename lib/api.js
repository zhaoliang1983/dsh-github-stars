import { AppError } from './errors.js'
import { LibraryStore } from './store.js'
import {
  cleanReadme,
  suggestCategories,
  suggestTags,
  CATEGORY_LABELS,
  sanitizeCategoryList,
  sanitizeTagList,
} from './classify.js'
import {
  fetchRepository,
  minimalRepository,
  parseRepository,
  searchRepositories,
} from './github.js'
import { searchItems } from './search.js'

const LIMITS = {
  input: 600,
  note: 4000,
  categories: 4,
  tags: 12,
  searchResults: 8,
}

function json(status, data) {
  return {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
    body: JSON.stringify(data),
  }
}

function stripReadme(item) {
  if (!item || typeof item !== 'object') return item
  const { readme, ...rest } = item
  return rest
}

function asString(value, maxLength, field) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') throw new AppError(`${field} 必须是文本。`, { code: 'invalid_input' })
  const text = value.trim()
  if (text.length > maxLength) throw new AppError(`${field} 不能超过 ${maxLength} 个字符。`, { code: 'invalid_input' })
  return text
}

function sanitizeTopics(value) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const topics = []
  for (const entry of value) {
    const topic = String(entry || '').trim().toLowerCase()
    if (!topic || topic.length > 50 || seen.has(topic)) continue
    seen.add(topic)
    topics.push(topic)
    if (topics.length >= 20) break
  }
  return topics
}

function optionalNumber(value) {
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0
}

function optionalString(value, maxLength = 500) {
  if (typeof value !== 'string') return null
  const text = value.trim()
  return text ? text.slice(0, maxLength) : null
}

function validDate(value) {
  if (typeof value !== 'string') return null
  return Number.isNaN(Date.parse(value)) ? null : value
}

function repoFromClient(raw, ref) {
  const source = raw && typeof raw === 'object' ? raw : {}
  const base = minimalRepository(ref)
  return {
    ...base,
    description: optionalString(source.description, 1000) || '',
    stars: optionalNumber(source.stars),
    forks: optionalNumber(source.forks),
    openIssues: optionalNumber(source.openIssues),
    language: optionalString(source.language, 60),
    topics: sanitizeTopics(source.topics),
    license: optionalString(source.license, 60),
    archived: Boolean(source.archived),
    isTemplate: Boolean(source.isTemplate),
    homepage: optionalString(source.homepage, 500),
    defaultBranch: optionalString(source.defaultBranch, 200),
    createdAt: validDate(source.createdAt),
    pushedAt: validDate(source.pushedAt),
    fetchedAt: validDate(source.fetchedAt) || new Date().toISOString(),
    metadataUnavailable: true,
    readme: cleanReadme(source.readme, 8000),
  }
}

function withSuggestions(repo) {
  return {
    ...stripReadme(repo),
    suggestedCategories: suggestCategories(repo),
    suggestedTags: suggestTags(repo),
  }
}

export function createApi({ store = new LibraryStore(), config = {} } = {}) {
  const token = () => config.token || process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
  const allowOfflineSave = config.allowOfflineSave !== false

  async function getMeta() {
    const items = await store.list()
    return {
      categories: Object.entries(CATEGORY_LABELS).map(([id, labels]) => ({ id, ...labels })),
      limits: LIMITS,
      allowOfflineSave,
      hasToken: Boolean(token()),
      libraryCount: items.length,
    }
  }

  async function search(query) {
    const rawQuery = asString(query.q, 500, '检索词')
    const categories = String(query.categories || '')
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .slice(0, 8)
    const tags = String(query.tags || '')
      .split(',')
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 8)
    const language = asString(query.language, 60, '语言')
    const includeArchived = query.includeArchived !== '0' && query.includeArchived !== 'false'
    const items = await store.list()
    const result = searchItems(items, rawQuery, {
      categories,
      tags,
      language: language || undefined,
      includeArchived,
    })
    return {
      query: result.query,
      terms: result.terms,
      total: result.items.length,
      items: result.items.map(stripReadme),
      filters: { categories, tags, language, includeArchived },
    }
  }

  async function preview(body) {
    const input = asString(body.input, LIMITS.input, '输入内容')
    if (!input) throw new AppError('请输入 GitHub 仓库链接、owner/repo 或搜索关键词。', { code: 'invalid_input' })
    const ref = parseRepository(input)
    if (ref) {
      try {
        const { repo } = await fetchRepository(ref, { token: token() })
        return { mode: 'repo', repo: withSuggestions(repo) }
      } catch (error) {
        if (error?.code === 'not_found' || error?.code === 'github_auth' || error?.code === 'github_search_invalid') throw error
        if (!allowOfflineSave) throw error
        const repo = minimalRepository(ref)
        return {
          mode: 'offline',
          repo: withSuggestions(repo),
          warning: `${error?.message || '未能获取仓库资料'} 可以先离线收藏，稍后再刷新资料。`,
        }
      }
    }
    const result = await searchRepositories(input, { token: token(), limit: LIMITS.searchResults })
    return {
      mode: 'search',
      query: input,
      totalCount: result.totalCount,
      incomplete: result.incomplete,
      items: result.items.map((item) => withSuggestions(item)),
    }
  }

  async function save(body) {
    const rawRepo = body.repo && typeof body.repo === 'object' ? body.repo : null
    if (!rawRepo) throw new AppError('缺少仓库资料。', { code: 'invalid_input' })
    const fullNameInput = asString(rawRepo.fullName, 300, '仓库名')
    const ref = parseRepository(fullNameInput)
    if (!ref) throw new AppError('仓库名格式不正确，应为 owner/repo。', { code: 'invalid_input' })
    const note = asString(body.note, LIMITS.note, '备注')
    const categoriesProvided = body.categories !== undefined
    const tagsProvided = body.tags !== undefined
    if (categoriesProvided && !Array.isArray(body.categories)) {
      throw new AppError('categories 必须是数组。', { code: 'invalid_input' })
    }
    if (tagsProvided && !Array.isArray(body.tags)) {
      throw new AppError('tags 必须是数组。', { code: 'invalid_input' })
    }
    let categories = categoriesProvided ? sanitizeCategoryList(body.categories) : []
    let tags = tagsProvided ? sanitizeTagList(body.tags) : []

    const items = await store.list()
    const id = `${ref.owner}/${ref.repo}`.toLowerCase()
    if (items.some((item) => item.id === id)) {
      const existing = items.find((item) => item.id === id)
      throw new AppError(`仓库 ${existing.fullName} 已在收藏中。`, {
        code: 'already_exists',
        status: 409,
      })
    }

    let repo
    let warning = null
    try {
      const fetched = await fetchRepository(ref, { token: token() })
      repo = fetched.repo
      warning = fetched.warning
    } catch (error) {
      if (error?.code === 'not_found' || error?.code === 'github_auth' || error?.code === 'github_search_invalid') throw error
      if (!allowOfflineSave) throw error
      repo = repoFromClient(rawRepo, ref)
      warning = `${error?.message || '未能获取仓库资料'} 已按已有资料保存，稍后可以刷新。`
    }
    const now = new Date().toISOString()
    const item = {
      id,
      ...repo,
      fullName: repo.fullName || `${ref.owner}/${ref.repo}`,
      addedAt: now,
      editedAt: null,
      categories: categoriesProvided ? categories : suggestCategories(repo),
      tags: tagsProvided ? tags : suggestTags(repo),
      note,
    }
    if (!item.categories.length) item.categories = ['other']
    await store.mutate((current) => {
      if (current.some((entry) => entry.id === id)) {
        throw new AppError(`仓库 ${item.fullName} 已在收藏中。`, { code: 'already_exists', status: 409 })
      }
      current.push(item)
    })
    return { item: stripReadme(item), warning, autoClassified: !categoriesProvided }
  }

  async function update(body) {
    const id = asString(body.id, 300, '仓库 ID').toLowerCase()
    if (!id) throw new AppError('缺少仓库 ID。', { code: 'invalid_input' })
    const patch = {}
    if (body.categories !== undefined) {
      if (!Array.isArray(body.categories)) {
        throw new AppError('categories 必须是数组。', { code: 'invalid_input' })
      }
      patch.categories = sanitizeCategoryList(body.categories)
      if (!patch.categories.length) patch.categories = ['other']
    }
    if (body.tags !== undefined) {
      if (!Array.isArray(body.tags)) throw new AppError('tags 必须是数组。', { code: 'invalid_input' })
      patch.tags = sanitizeTagList(body.tags)
    }
    if (body.note !== undefined) patch.note = asString(body.note, LIMITS.note, '备注')
    if (!Object.keys(patch).length) throw new AppError('没有需要更新的内容。', { code: 'invalid_input' })
    const result = await store.mutate((items) => {
      const item = items.find((entry) => entry.id === id)
      if (!item) throw new AppError('未找到该收藏，可能已被删除。', { code: 'not_found', status: 404 })
      Object.assign(item, patch, { editedAt: new Date().toISOString() })
      return { ...item }
    })
    return { item: stripReadme(result) }
  }

  async function remove(body) {
    const id = asString(body.id, 300, '仓库 ID').toLowerCase()
    if (!id) throw new AppError('缺少仓库 ID。', { code: 'invalid_input' })
    const removed = await store.mutate((items) => {
      const index = items.findIndex((entry) => entry.id === id)
      if (index === -1) throw new AppError('未找到该收藏，可能已被删除。', { code: 'not_found', status: 404 })
      return items.splice(index, 1)[0]
    })
    return { removed: { id: removed.id, fullName: removed.fullName } }
  }

  async function refresh(body) {
    const id = asString(body.id, 300, '仓库 ID').toLowerCase()
    if (!id) throw new AppError('缺少仓库 ID。', { code: 'invalid_input' })
    const items = await store.list()
    const existing = items.find((entry) => entry.id === id)
    if (!existing) throw new AppError('未找到该收藏，可能已被删除。', { code: 'not_found', status: 404 })
    const ref = parseRepository(`${existing.owner}/${existing.name}`)
    if (!ref) throw new AppError('该收藏的仓库名无效。', { code: 'invalid_input' })
    const fetched = await fetchRepository(ref, { token: token() })
    const updated = await store.mutate((list) => {
      const item = list.find((entry) => entry.id === id)
      if (!item) throw new AppError('未找到该收藏，可能已被删除。', { code: 'not_found', status: 404 })
      const preserved = {
        id: item.id,
        addedAt: item.addedAt,
        editedAt: item.editedAt,
        categories: item.categories,
        tags: item.tags,
        note: item.note,
      }
      Object.assign(item, fetched.repo, preserved)
      return { ...item }
    })
    return { item: stripReadme(updated), warning: fetched.warning }
  }

  async function route(request) {
    const method = String(request.method || 'GET').toUpperCase()
    const target = request.url || request.path || '/'
    const url = new URL(target, 'http://dsh.local')
    const query = Object.assign(Object.fromEntries(url.searchParams), request.query || {})
    let body = request.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body)
      } catch {
        throw new AppError('请求体不是合法的 JSON。', { code: 'invalid_body', status: 400 })
      }
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) body = {}
    const pathname = url.pathname.replace(/\/+$/, '') || '/'

    if (method === 'GET' && (pathname === '/' || pathname === '/health')) {
      return json(200, { ok: true, app: 'dsh-github-stars' })
    }
    if (method === 'GET' && pathname === '/meta') return json(200, await getMeta())
    if (method === 'GET' && (pathname === '/search' || pathname === '/items')) {
      return json(200, await search(query))
    }
    if (method === 'POST' && pathname === '/preview') return json(200, await preview(body))
    if (method === 'POST' && pathname === '/save') return json(200, await save(body))
    if (method === 'POST' && pathname === '/items/update') return json(200, await update(body))
    if (method === 'POST' && pathname === '/items/remove') return json(200, await remove(body))
    if (method === 'POST' && pathname === '/items/refresh') return json(200, await refresh(body))
    throw new AppError('未找到接口。', { code: 'route_not_found', status: 404 })
  }

  return {
    async handle(request) {
      try {
        return await route(request)
      } catch (error) {
        if (error?.isAppError) {
          return json(error.status || 400, { error: { code: error.code || 'app_error', message: error.message } })
        }
        console.error('[dsh-github-stars] API error:', error)
        return json(500, {
          error: {
            code: 'internal_error',
            message: '插件内部错误，请查看 DSH 日志后重试。',
          },
        })
      }
    },
  }
}
