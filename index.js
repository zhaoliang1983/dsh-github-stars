import path from 'node:path'
import { createApi } from './lib/api.js'
import { LibraryStore, defaultDataDir } from './lib/store.js'

export const name = 'dsh-github-stars'
export const inject = ['webServer']

export const API_PREFIX = '/github-stars/api'
const MAX_BODY_BYTES = 2 * 1024 * 1024

function writeJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(body)
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk))
    size += buffer.length
    if (size > MAX_BODY_BYTES) {
      throw Object.assign(new Error('请求体过大。'), { status: 413, code: 'payload_too_large' })
    }
    chunks.push(buffer)
  }
  return Buffer.concat(chunks).toString('utf8')
}

export function apply(ctx, config = {}) {
  const dataDir = config.dataDir ? path.resolve(String(config.dataDir)) : defaultDataDir()
  const store = new LibraryStore({ dir: dataDir })
  const api = createApi({ store, config })

  const handler = async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://dsh.local')
      let relPath = url.pathname
      if (relPath === API_PREFIX) relPath = '/'
      else if (relPath.startsWith(`${API_PREFIX}/`)) relPath = relPath.slice(API_PREFIX.length)
      else relPath = '/'
      const method = String(req.method || 'GET').toUpperCase()
      const body = method === 'POST' ? await readBody(req) : undefined
      const result = await api.handle({
        method,
        url: `${relPath}${url.search}`,
        body,
      })
      res.writeHead(result.status, {
        ...result.headers,
        'cache-control': 'no-store',
      })
      res.end(result.body)
    } catch (error) {
      if (error?.status === 413) {
        writeJson(res, 413, { error: { code: 'payload_too_large', message: '请求内容过大。' } })
        return
      }
      console.error('[dsh-github-stars] request failed:', error)
      if (!res.headersSent) {
        writeJson(res, 500, { error: { code: 'internal_error', message: '插件内部错误，请查看 DSH 日志后重试。' } })
      } else if (!res.writableEnded) {
        res.end()
      }
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: API_PREFIX,
    auth: 'required',
    handler,
  }))
  ctx.logger?.info?.(`[dsh-github-stars] 已加载，数据目录：${dataDir}`)
}
