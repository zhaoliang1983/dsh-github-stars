import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { sanitizeCategoryList, sanitizeTagList } from './classify.js'

export function defaultDataDir() {
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
  return process.env.DSH_GITHUB_STARS_DATA || path.join(home, 'github-stars')
}

function normalizeStoredItem(raw) {
  if (!raw || typeof raw !== 'object') return null
  const fullName = String(raw.fullName || '').trim()
  if (!/^[^/\s]+\/[^/\s]+$/.test(fullName)) return null
  const now = new Date().toISOString()
  const owner = String(raw.owner || fullName.split('/')[0])
  const name = String(raw.name || fullName.split('/')[1])
  return {
    id: String(raw.id || fullName.toLowerCase()),
    fullName,
    name,
    owner,
    htmlUrl: String(raw.htmlUrl || `https://github.com/${fullName}`),
    description: String(raw.description || ''),
    stars: Number.isFinite(Number(raw.stars)) ? Number(raw.stars) : 0,
    forks: Number.isFinite(Number(raw.forks)) ? Number(raw.forks) : 0,
    openIssues: Number.isFinite(Number(raw.openIssues)) ? Number(raw.openIssues) : 0,
    language: raw.language ? String(raw.language) : null,
    topics: Array.isArray(raw.topics) ? raw.topics.map(String).slice(0, 20) : [],
    license: raw.license ? String(raw.license) : null,
    archived: Boolean(raw.archived),
    isTemplate: Boolean(raw.isTemplate),
    homepage: raw.homepage ? String(raw.homepage) : null,
    defaultBranch: raw.defaultBranch ? String(raw.defaultBranch) : null,
    createdAt: raw.createdAt || null,
    pushedAt: raw.pushedAt || null,
    fetchedAt: raw.fetchedAt || now,
    addedAt: raw.addedAt || raw.fetchedAt || now,
    editedAt: raw.editedAt || null,
    metadataUnavailable: Boolean(raw.metadataUnavailable),
    categories: sanitizeCategoryList(raw.categories),
    tags: sanitizeTagList(raw.tags),
    note: String(raw.note || ''),
    readme: String(raw.readme || ''),
  }
}

export class LibraryStore {
  constructor({ dir = defaultDataDir() } = {}) {
    this.dir = dir
    this.file = path.join(dir, 'library.json')
    this.items = null
    this.loading = null
    this.queue = Promise.resolve()
  }

  async ensureLoaded() {
    if (this.items) return this.items
    if (this.loading) {
      await this.loading
      return this.items
    }
    this.loading = this.load()
    try {
      await this.loading
    } finally {
      this.loading = null
    }
    return this.items
  }

  async load() {
    await fs.mkdir(this.dir, { recursive: true, mode: 0o700 })
    let raw
    try {
      raw = await fs.readFile(this.file, 'utf8')
    } catch (error) {
      if (error?.code === 'ENOENT') {
        this.items = []
        return
      }
      throw error
    }
    try {
      const parsed = JSON.parse(raw)
      const list = Array.isArray(parsed) ? parsed : parsed?.items
      if (!Array.isArray(list)) throw new Error('library.json 格式不正确')
      const items = list.map(normalizeStoredItem).filter(Boolean)
      this.items = items
    } catch (error) {
      const backup = `${this.file}.corrupt-${Date.now()}`
      try {
        await fs.rename(this.file, backup)
      } catch {
        // 备份失败时仍然以空库启动，避免阻塞插件
      }
      console.warn(`[dsh-github-stars] 读取收藏库失败，已备份到 ${backup}：${error?.message || error}`)
      this.items = []
    }
  }

  async persist() {
    await fs.mkdir(this.dir, { recursive: true, mode: 0o700 })
    const tmp = `${this.file}.${process.pid}.${Date.now()}.tmp`
    const payload = JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), items: this.items }, null, 2)
    await fs.writeFile(tmp, payload, { encoding: 'utf8', mode: 0o600 })
    await fs.rename(tmp, this.file)
  }

  async list() {
    await this.queue
    return this.ensureLoaded()
  }

  async mutate(fn) {
    const run = this.queue.then(async () => {
      await this.ensureLoaded()
      const result = await fn(this.items)
      await this.persist()
      return result
    })
    this.queue = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }
}
