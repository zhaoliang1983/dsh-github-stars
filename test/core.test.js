import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { suggestCategories, suggestTags, categoryLabel, cleanReadme } from '../lib/classify.js'
import { parseRepository } from '../lib/github.js'
import { buildQueryTerms, searchItems } from '../lib/search.js'
import { LibraryStore } from '../lib/store.js'
import { createApi } from '../lib/api.js'

function makeRepo(overrides = {}) {
  return {
    id: 'acme/demo',
    fullName: 'acme/demo',
    name: 'demo',
    owner: 'acme',
    htmlUrl: 'https://github.com/acme/demo',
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
    defaultBranch: 'main',
    createdAt: null,
    pushedAt: null,
    fetchedAt: new Date().toISOString(),
    addedAt: new Date().toISOString(),
    editedAt: null,
    metadataUnavailable: false,
    categories: [],
    tags: [],
    note: '',
    readme: '',
    ...overrides,
  }
}

test('parseRepository recognises common GitHub repository forms', () => {
  assert.deepEqual(parseRepository('https://github.com/facebook/react'), { owner: 'facebook', repo: 'react' })
  assert.deepEqual(parseRepository('https://github.com/facebook/react/tree/main/packages'), { owner: 'facebook', repo: 'react' })
  assert.deepEqual(parseRepository('github.com/vuejs/core'), { owner: 'vuejs', repo: 'core' })
  assert.deepEqual(parseRepository('git@github.com:vercel/next.js.git'), { owner: 'vercel', repo: 'next.js' })
  assert.deepEqual(parseRepository('owner/repo.git'), { owner: 'owner', repo: 'repo' })
  assert.equal(parseRepository('react animation library'), null)
  assert.equal(parseRepository('https://github.com/topics/awesome'), null)
  assert.equal(parseRepository('https://gitlab.com/owner/repo'), null)
  assert.equal(parseRepository('bad owner/repo'), null)
})

test('suggestCategories classifies common repositories', () => {
  const react = makeRepo({
    fullName: 'facebook/react',
    name: 'react',
    description: 'A declarative JavaScript library for building user interfaces.',
    topics: ['react', 'frontend', 'javascript'],
    language: 'JavaScript',
  })
  assert.ok(suggestCategories(react).includes('frontend'))

  const awesome = makeRepo({
    fullName: 'vinta/awesome-python',
    name: 'awesome-python',
    description: 'A curated list of awesome Python frameworks, libraries and software.',
    topics: ['awesome', 'awesome-list', 'python'],
    language: 'Python',
  })
  assert.ok(suggestCategories(awesome).includes('docs'))

  const vectorDb = makeRepo({
    fullName: 'acme/vector',
    name: 'vector',
    description: 'A vector database for embeddings',
    topics: ['vector-database', 'database', 'embeddings'],
    language: 'Rust',
  })
  assert.ok(suggestCategories(vectorDb).includes('data'))

  const bare = makeRepo({ fullName: 'acme/bare', name: 'bare', language: null })
  assert.deepEqual(suggestCategories(bare), ['other'])
  assert.equal(categoryLabel('frontend', 'zh'), '前端与界面')
  assert.equal(categoryLabel('frontend', 'en'), 'Frontend & UI')
  assert.deepEqual(suggestTags({ topics: ['React', 'react', 'vite'], language: 'TypeScript' }), ['react', 'vite', 'typescript'])
})

test('query expansion understands Chinese natural-language requests', () => {
  const terms = buildQueryTerms('有没有好用的前端动画库').terms.map((term) => term.text)
  assert.ok(terms.includes('frontend'))
  assert.ok(terms.includes('animation'))

  const items = [
    makeRepo({
      name: 'react-motion',
      fullName: 'acme/react-motion',
      description: 'A spring physics based React animation library',
      topics: ['react', 'animation', 'frontend'],
      categories: ['frontend'],
      tags: ['react', 'animation'],
      addedAt: '2026-01-02T00:00:00.000Z',
    }),
    makeRepo({
      id: 'acme/db',
      fullName: 'acme/db',
      name: 'db',
      description: 'A distributed database',
      topics: ['database'],
      categories: ['data'],
      addedAt: '2026-01-01T00:00:00.000Z',
    }),
  ]
  const result = searchItems(items, '有没有好用的前端动画库')
  assert.equal(result.items.length, 1)
  assert.equal(result.items[0].fullName, 'acme/react-motion')

  const noteResult = searchItems(
    [makeRepo({ fullName: 'acme/editor', name: 'editor', note: '适合视频剪辑，界面清爽', categories: ['frontend'] })],
    '视频剪辑',
  )
  assert.equal(noteResult.items.length, 1)
})

test('search supports quotes, filters, notes and empty queries', () => {
  const items = [
    makeRepo({
      fullName: 'acme/a',
      name: 'a',
      description: 'Fast static site generator',
      topics: ['static-site'],
      categories: ['devtools'],
      tags: ['generator'],
      language: 'Rust',
      archived: true,
      addedAt: '2026-01-03T00:00:00.000Z',
    }),
    makeRepo({
      fullName: 'acme/b',
      name: 'b',
      description: 'A fast web framework with static exports',
      topics: ['web'],
      categories: ['frontend'],
      tags: ['framework'],
      language: 'TypeScript',
      addedAt: '2026-01-04T00:00:00.000Z',
    }),
  ]
  assert.equal(searchItems(items, '"web framework"').items.length, 1)
  assert.equal(searchItems(items, '', { categories: ['frontend'] }).items.length, 1)
  assert.equal(searchItems(items, '', { language: 'Rust' }).items.length, 1)
  assert.equal(searchItems(items, '', { includeArchived: false }).items.length, 1)
  assert.equal(searchItems(items, '', { includeArchived: false }).items[0].fullName, 'acme/b')
})

test('cleanReadme removes markup and caps length', () => {
  const text = cleanReadme('# Title\n\n[link](https://x.test)\n\n```js\nconst a = 1\n```\n\n<!-- hidden -->', 1000)
  assert.ok(text.includes('Title'))
  assert.ok(text.includes('link'))
  assert.ok(!text.includes('const a'))
  assert.ok(!text.includes('hidden'))
  assert.equal(cleanReadme('x'.repeat(9000)).length, 8000)
})

test('store persists atomically and recovers from corrupt json', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'dsh-github-stars-'))
  try {
    const store = new LibraryStore({ dir })
    assert.deepEqual(await store.list(), [])
    await store.mutate((items) => {
      items.push({ fullName: 'acme/one', name: 'one', owner: 'acme' })
    })
    const store2 = new LibraryStore({ dir })
    const loaded = await store2.list()
    assert.equal(loaded.length, 1)
    assert.equal(loaded[0].id, 'acme/one')
    await fs.writeFile(path.join(dir, 'library.json'), '{bad json', 'utf8')
    const store3 = new LibraryStore({ dir })
    assert.deepEqual(await store3.list(), [])
    const files = await fs.readdir(dir)
    assert.ok(files.some((file) => file.includes('.corrupt-')))
  } finally {
    await fs.rm(dir, { recursive: true, force: true })
  }
})

function repoResponse(overrides = {}) {
  const data = {
    full_name: 'acme/demo',
    name: 'demo',
    owner: { login: 'acme' },
    html_url: 'https://github.com/acme/demo',
    description: 'A React animation library for the web',
    stargazers_count: 1234,
    forks_count: 56,
    open_issues_count: 7,
    language: 'TypeScript',
    topics: ['react', 'animation', 'frontend'],
    license: { spdx_id: 'MIT' },
    archived: false,
    is_template: false,
    homepage: 'https://demo.example',
    default_branch: 'main',
    created_at: '2020-01-01T00:00:00Z',
    pushed_at: '2026-01-01T00:00:00Z',
    ...overrides,
  }
  return new Response(JSON.stringify(data), { status: 200, headers: { 'content-type': 'application/json' } })
}

function installFetchMock(options = {}) {
  const calls = []
  const original = globalThis.fetch
  let failAll = Boolean(options.failAll)
  globalThis.fetch = async (url) => {
    const target = String(url)
    calls.push(target)
    if (failAll) throw new TypeError('network down')
    if (target.includes('/search/repositories')) {
      return new Response(JSON.stringify({
        total_count: 1,
        incomplete_results: false,
        items: [{
          full_name: 'acme/search-hit',
          name: 'search-hit',
          owner: { login: 'acme' },
          html_url: 'https://github.com/acme/search-hit',
          description: 'Search hit animation library',
          stargazers_count: 10,
          topics: ['animation'],
          language: 'JavaScript',
        }],
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    if (target.endsWith('/readme')) {
      return new Response('# Demo\n\nThis React animation library makes motion easy.', { status: 200 })
    }
    if (target.includes('/repos/acme/demo')) {
      return repoResponse(options.repoOverrides)
    }
    if (target.includes('/repos/acme/missing')) {
      return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404, headers: { 'content-type': 'application/json' } })
    }
    return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404 })
  }
  return {
    calls,
    setFailAll: (value) => { failAll = Boolean(value) },
    restore: () => { globalThis.fetch = original },
  }
}

async function readJson(response) {
  return JSON.parse(response.body)
}

test('API preview, save, search, update, refresh and remove', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'dsh-github-stars-api-'))
  const mock = installFetchMock()
  try {
    const store = new LibraryStore({ dir })
    const api = createApi({ store, config: { allowOfflineSave: true } })
    const meta = await readJson(await api.handle({ method: 'GET', url: '/meta' }))
    assert.equal(meta.hasToken, false)
    assert.ok(meta.categories.some((entry) => entry.id === 'frontend'))

    const preview = await readJson(await api.handle({ method: 'POST', url: '/preview', body: { input: 'https://github.com/acme/demo' } }))
    assert.equal(preview.mode, 'repo')
    assert.ok(preview.repo.suggestedCategories.includes('frontend'))
    assert.equal(preview.repo.readme, undefined)

    const saved = await readJson(await api.handle({
      method: 'POST',
      url: '/save',
      body: { repo: preview.repo, note: '用于首页动效研究' },
    }))
    assert.equal(saved.item.fullName, 'acme/demo')
    assert.ok(saved.item.categories.includes('frontend'))
    assert.ok(saved.item.tags.includes('react'))
    assert.equal(saved.autoClassified, true)

    const duplicate = await api.handle({
      method: 'POST',
      url: '/save',
      body: { repo: preview.repo },
    })
    assert.equal(duplicate.status, 409)
    assert.equal((await readJson(duplicate)).error.code, 'already_exists')

    const searchZh = await readJson(await api.handle({ method: 'GET', url: '/search?q=' + encodeURIComponent('前端动画') }))
    assert.equal(searchZh.items.length, 1)
    assert.equal(searchZh.items[0].fullName, 'acme/demo')
    assert.equal(searchZh.items[0].readme, undefined)

    const updated = await readJson(await api.handle({
      method: 'POST',
      url: '/items/update',
      body: { id: saved.item.id, note: '适合视频剪辑', categories: ['frontend', 'custom'], tags: ['React'] },
    }))
    assert.equal(updated.item.note, '适合视频剪辑')
    assert.deepEqual(updated.item.categories, ['frontend', 'custom'])
    assert.deepEqual(updated.item.tags, ['react'])

    const noteSearch = await readJson(await api.handle({ method: 'GET', url: '/search?q=' + encodeURIComponent('视频剪辑') }))
    assert.equal(noteSearch.items.length, 1)

    const refreshed = await readJson(await api.handle({ method: 'POST', url: '/items/refresh', body: { id: saved.item.id } }))
    assert.equal(refreshed.item.stars, 1234)
    assert.equal(refreshed.item.note, '适合视频剪辑')

    const keyword = await readJson(await api.handle({ method: 'POST', url: '/preview', body: { input: 'react animation' } }))
    assert.equal(keyword.mode, 'search')
    assert.equal(keyword.items.length, 1)
    assert.equal(keyword.items[0].fullName, 'acme/search-hit')

    const removed = await api.handle({ method: 'POST', url: '/items/remove', body: { id: saved.item.id } })
    assert.equal(removed.status, 200)
    const empty = await readJson(await api.handle({ method: 'GET', url: '/search?q=' }))
    assert.equal(empty.total, 0)
  } finally {
    mock.restore()
    await fs.rm(dir, { recursive: true, force: true })
  }
})

test('API supports offline save then refresh, and validates input', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'dsh-github-stars-offline-'))
  const failing = installFetchMock({ failAll: true })
  try {
    const store = new LibraryStore({ dir })
    const api = createApi({ store, config: { allowOfflineSave: true } })
    const offline = await readJson(await api.handle({ method: 'POST', url: '/preview', body: { input: 'acme/missing' } }))
    assert.equal(offline.mode, 'offline')
    assert.equal(offline.repo.metadataUnavailable, true)
    const saved = await readJson(await api.handle({ method: 'POST', url: '/save', body: { repo: offline.repo } }))
    assert.equal(saved.item.metadataUnavailable, true)
    assert.deepEqual(saved.item.categories, ['other'])

    failing.setFailAll(false)
    const missing = await api.handle({ method: 'POST', url: '/preview', body: { input: 'https://github.com/acme/missing' } })
    assert.equal(missing.status, 404)
    const badBody = await api.handle({ method: 'POST', url: '/save', body: { repo: {} } })
    assert.equal(badBody.status, 400)
    const noRoute = await api.handle({ method: 'GET', url: '/nope' })
    assert.equal(noRoute.status, 404)
  } finally {
    failing.restore()
    await fs.rm(dir, { recursive: true, force: true })
  }
})
