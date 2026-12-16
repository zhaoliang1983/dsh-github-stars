/**
 * GitHub 仓库解析、资料抓取与关键词搜索。
 * 使用 Node 内置 fetch，无需第三方依赖；token 可选。
 */

import { AppError } from './errors.js'
import { cleanReadme } from './classify.js'

const API_BASE = 'https://api.github.com'
const RESERVED_OWNERS = new Set([
  'search', 'topics', 'trending', 'explore', 'sponsors', 'settings', 'notifications', 'marketplace',
  'orgs', 'users', 'login', 'signup', 'features', 'pricing', 'collections', 'events', 'about',
])

function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

/**
 * 接受完整链接、github.com/owner/repo、git@github.com:owner/repo.git、owner/repo。
 * 解析失败则视为关键词搜索。
 */
export function parseRepository(input) {
  if (typeof input !== 'string') return null
  let value = input.trim()
  if (!value || value.length > 1000) return null
  if (/^git@github\.com:/i.test(value)) {
    value = value.replace(/^git@github\.com:/i, '')
  } else if (/^ssh:\/\/git@github\.com\//i.test(value)) {
    value = value.replace(/^ssh:\/\/git@github\.com\//i, '')
  } else if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value)
      if (!/^(www\.)?github\.com$/i.test(url.hostname)) return null
      value = url.pathname.replace(/^\/+/, '')
    } catch {
      return null
    }
  } else {
    value = value.replace(/^(?:www\.)?github\.com\//i, '')
  }
  value = value.split(/[?#]/)[0]
  const parts = value.split('/').filter(Boolean)
  if (parts.length < 2) return null
  const owner = safeDecode(parts[0])
  let repo = safeDecode(parts[1]).replace(/\.git$/i, '')
  if (RESERVED_OWNERS.has(owner.toLowerCase())) return null
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(owner)) return null
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(repo) || repo === '.' || repo === '..') return null
  return { owner, repo }
}

function timeoutSignal(ms) {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms)
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}

function rateLimitMessage(response, data) {
  const retryAfter = response.headers.get('retry-after')
  if (retryAfter && /^\d+$/.test(retryAfter)) {
    return `GitHub API 暂时限流，请在约 ${Math.ceil(Number(retryAfter) / 60)} 分钟后重试。`
  }
  const reset = response.headers.get('x-ratelimit-reset')
  if (reset && /^\d+$/.test(reset)) {
    const when = new Date(Number(reset) * 1000)
    const formatted = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'short', timeStyle: 'short' }).format(when)
    return `GitHub API 请求次数已达上限，请在 ${formatted} 后重试，或配置 GITHUB_TOKEN 提高额度。`
  }
  const message = typeof data?.message === 'string' ? data.message : ''
  if (/rate limit/i.test(message)) {
    return 'GitHub API 请求次数已达上限，请稍后重试，或配置 GITHUB_TOKEN 提高额度。'
  }
  return 'GitHub API 暂时拒绝了请求，请稍后重试。'
}

async function readErrorJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

async function githubRequest(url, { token, accept = 'application/vnd.github+json', timeoutMs = 18000 } = {}) {
  const headers = {
    Accept: accept,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'dsh-github-stars',
  }
  if (token) headers.Authorization = `Bearer ${token}`
  let response
  try {
    response = await fetch(url, { headers, signal: timeoutSignal(timeoutMs), redirect: 'follow' })
  } catch (error) {
    const abort = error?.name === 'TimeoutError' || error?.name === 'AbortError'
    throw new AppError(
      abort ? '请求 GitHub 超时，请检查网络后重试。' : '无法连接 GitHub，请检查网络后重试。',
      { code: abort ? 'github_timeout' : 'github_unreachable', status: 502 },
    )
  }
  if (response.ok) return response
  const data = await readErrorJson(response)
  const remaining = response.headers.get('x-ratelimit-remaining')
  if (response.status === 404) {
    throw new AppError('GitHub 仓库不存在，或为私有仓库。', { code: 'not_found', status: 404 })
  }
  if (response.status === 401) {
    throw new AppError('GitHub Token 无效或已过期，请更新 GITHUB_TOKEN。', { code: 'github_auth', status: 502 })
  }
  if (response.status === 403 || response.status === 429) {
    const rateLimited = remaining === '0' || response.status === 429 || /rate limit/i.test(String(data?.message || ''))
    if (rateLimited) {
      throw new AppError(rateLimitMessage(response, data), { code: 'github_rate_limit', status: 429 })
    }
    throw new AppError('GitHub 拒绝了本次请求（403），请检查网络或稍后重试。', { code: 'github_forbidden', status: 502 })
  }
  if (response.status === 422) {
    throw new AppError('GitHub 无法理解该搜索条件，请尝试简化关键词。', { code: 'github_search_invalid', status: 400 })
  }
  throw new AppError(`GitHub API 请求失败（HTTP ${response.status}）。`, { code: 'github_error', status: 502 })
}

function repositoryFromApi(data, fallback = {}, readme = '') {
  const owner = data?.owner?.login || fallback.owner || ''
  const name = data?.name || fallback.repo || ''
  const fullName = data?.full_name || (owner && name ? `${owner}/${name}` : fallback.fullName || '')
  const topics = Array.isArray(data?.topics)
    ? data.topics.map((topic) => String(topic).trim().toLowerCase()).filter(Boolean).slice(0, 20)
    : []
  return {
    fullName,
    name,
    owner,
    htmlUrl: data?.html_url || `https://github.com/${fullName}`,
    description: String(data?.description || '').trim(),
    stars: Number.isFinite(Number(data?.stargazers_count)) ? Number(data.stargazers_count) : 0,
    forks: Number.isFinite(Number(data?.forks_count)) ? Number(data.forks_count) : 0,
    openIssues: Number.isFinite(Number(data?.open_issues_count)) ? Number(data.open_issues_count) : 0,
    language: data?.language || null,
    topics,
    license: data?.license?.spdx_id || data?.license?.name || null,
    archived: Boolean(data?.archived),
    isTemplate: Boolean(data?.is_template),
    homepage: typeof data?.homepage === 'string' && data.homepage.trim() ? data.homepage.trim() : null,
    defaultBranch: data?.default_branch || null,
    createdAt: data?.created_at || null,
    pushedAt: data?.pushed_at || null,
    fetchedAt: new Date().toISOString(),
    metadataUnavailable: false,
    readme,
  }
}

export function minimalRepository({ owner, repo }) {
  const fullName = `${owner}/${repo}`
  return {
    fullName,
    name: repo,
    owner,
    htmlUrl: `https://github.com/${fullName}`,
    description: '',
    stars: 0,
    forks: 0,
    openIssues: 0,
    language: null,
    topics: [],
    license: null,
    archived: false,
    isTemplate: false,
    homepage: null,
    defaultBranch: null,
    createdAt: null,
    pushedAt: null,
    fetchedAt: new Date().toISOString(),
    metadataUnavailable: true,
    readme: '',
  }
}

export async function fetchRepository({ owner, repo }, { token = '' } = {}) {
  const apiUrl = `${API_BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
  const response = await githubRequest(apiUrl, { token })
  let data
  try {
    data = await response.json()
  } catch {
    throw new AppError('GitHub 返回了无法解析的仓库资料。', { code: 'github_bad_response', status: 502 })
  }
  let readme = ''
  let warning = null
  try {
    const readmeResponse = await githubRequest(`${apiUrl}/readme`, {
      token,
      accept: 'application/vnd.github.raw',
      timeoutMs: 12000,
    })
    readme = cleanReadme(await readmeResponse.text(), 8000)
  } catch (error) {
    if (error?.code !== 'not_found') {
      warning = `README 未能获取，搜索信息可能不完整：${error?.message || '未知错误'}`
    }
  }
  return { repo: repositoryFromApi(data, { owner, repo }, readme), warning }
}

export async function searchRepositories(query, { token = '', limit = 8 } = {}) {
  const cleanQuery = String(query || '').trim().slice(0, 256)
  const perPage = Math.max(1, Math.min(20, Math.floor(limit) || 8))
  const url = `${API_BASE}/search/repositories?q=${encodeURIComponent(cleanQuery)}&sort=stars&order=desc&per_page=${perPage}`
  const response = await githubRequest(url, { token })
  let data
  try {
    data = await response.json()
  } catch {
    throw new AppError('GitHub 返回了无法解析的搜索结果。', { code: 'github_bad_response', status: 502 })
  }
  const items = Array.isArray(data?.items) ? data.items.map((item) => repositoryFromApi(item, {})) : []
  return {
    items,
    totalCount: Number(data?.total_count) || items.length,
    incomplete: Boolean(data?.incomplete_results),
  }
}

