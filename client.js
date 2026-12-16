/* global window, fetch, Intl, document, navigator */
window.__ModuleLoader__.load({
  id: 'dsh-github-stars',
  factory: function (require) {
    'use strict'
    const React = require('react')
    const h = React.createElement
    const NS = 'github-stars'
    const PANEL_ID = 'github-stars'
    const API = '/github-stars/api'
    const EXAMPLES = {
      zh: ['前端动画库', '自托管 AI 工具', '命令行效率工具'],
      en: ['frontend animation library', 'self-hosted AI tool', 'command line productivity'],
    }

    const DICTS = {
      zh: {
        'panel.title': 'GitHub 收藏',
        'app.kicker': 'GITHUB STARS',
        'app.subtitle': '收藏值得留下的开源项目，自动读取仓库资料并归类。以后用一句话，就能把当时觉得有用的东西找回来。',
        'meta.tokenOn': '已配置 GitHub Token',
        'meta.tokenOff': '公开 API · 未配置 Token',
        'meta.tokenHint': '设置 GITHUB_TOKEN 或 GH_TOKEN 环境变量可提高 GitHub API 限额',
        'meta.count': '{count} 个项目',
        'meta.loading': '状态加载中…',
        'meta.error': '无法加载插件信息：{message}',
        'add.title': '添加项目',
        'add.subtitle': '粘贴仓库链接或 owner/repo，也可以输入关键词，在 GitHub 上即时搜索。',
        'add.placeholder': 'https://github.com/owner/repo 或 搜索关键词',
        'add.submit': '抓取 / 搜索',
        'add.loading': '正在检索…',
        'add.hint': '自动读取仓库元数据、README 与 topics，并生成分类和标签建议。',
        'preview.error': '检索失败：{message}',
        'preview.results': 'GitHub 搜索结果（按 Star 排序）',
        'preview.incomplete': '搜索结果可能不完整，请以 GitHub 为准。',
        'preview.more': '共 {total} 个结果，仅显示前 {shown} 个',
        'preview.select': '选择',
        'preview.selected': '已选择',
        'preview.empty': '没有找到相关项目，换个关键词试试。',
        'preview.pickHint': '从搜索结果里选择一个项目，确认分类与标签后收藏。',
        'draft.title': '保存到收藏',
        'draft.source': '来自 GitHub 搜索',
        'draft.categories': '分类（最多 4 个）',
        'draft.categoriesHint': '已按资料自动推荐，可点击调整。',
        'draft.tags': '标签（逗号分隔）',
        'draft.tagsPlaceholder': '例如：react, animation, ui',
        'draft.note': '备注',
        'draft.notePlaceholder': '为什么收藏它？适合什么场景？',
        'draft.save': '收藏',
        'draft.saving': '保存中…',
        'draft.cancel': '取消',
        'draft.duplicate': '这个仓库已经在收藏里了。',
        'draft.warning': '资料可能不完整：{warning}',
        'draft.saved': '已收藏 {name}',
        'draft.savedWarning': '已收藏 {name}。{warning}',
        'draft.metaMissing': '分类列表暂时不可用，仍可收藏，稍后会自动归类。',
        'library.title': '我的收藏',
        'library.subtitle': '用自然语言描述用途、技术栈或场景，支持中英文关键词。',
        'library.searchPlaceholder': '例如：有没有适合自托管的前端动画库？',
        'library.search': '搜索',
        'library.examples': '试试：',
        'library.terms': '已理解：{terms}',
        'library.results': '{count} 个结果',
        'library.category': '分类',
        'library.allCategories': '全部分类',
        'library.language': '语言',
        'library.languagePlaceholder': '如 Python、TypeScript',
        'library.includeArchived': '包含已归档',
        'library.clearFilters': '清空筛选',
        'library.loading': '正在检索…',
        'library.error': '检索失败：{message}',
        'library.retry': '重试',
        'library.emptyTitle': '还没有收藏',
        'library.emptyHint': '从左侧添加第一个项目吧，链接或关键词都可以。',
        'library.emptySearchTitle': '没有找到匹配的项目',
        'library.emptySearchHint': '试试放宽筛选条件，或用更自然的一句话描述用途。',
        'library.stars': '★ {count}',
        'library.updated': '更新于 {date}',
        'library.added': '收藏于 {date}',
        'library.open': '打开 GitHub',
        'library.edit': '编辑',
        'library.refresh': '刷新',
        'library.refreshing': '刷新中…',
        'library.remove': '移除',
        'library.confirmRemove': '确认移除这个项目？',
        'library.removeYes': '移除',
        'library.removeNo': '取消',
        'library.noDescription': '暂无项目描述',
        'library.archived': '已归档',
        'library.incomplete': '资料不完整',
        'library.save': '保存修改',
        'library.cancel': '取消',
        'library.noteLabel': '备注',
        'toast.error': '操作失败：{message}',
        'toast.updated': '已更新 {name}',
        'toast.refreshed': '已刷新 {name}',
        'toast.removed': '已移除 {name}',
        'errors.network': '无法连接插件服务，请确认插件已启用。',
        'errors.generic': '操作失败。',
        'errors.tooLarge': '请求内容过大。',
      },
      en: {
        'panel.title': 'GitHub Stars',
        'app.kicker': 'GITHUB STARS',
        'app.subtitle': 'Keep open-source projects worth remembering. Details are fetched and categorized automatically, so you can find them later with a sentence.',
        'meta.tokenOn': 'GitHub token configured',
        'meta.tokenOff': 'Public API · no token',
        'meta.tokenHint': 'Set GITHUB_TOKEN or GH_TOKEN to raise GitHub API limits',
        'meta.count': '{count} projects',
        'meta.loading': 'Loading status…',
        'meta.error': 'Could not load plugin info: {message}',
        'add.title': 'Add a project',
        'add.subtitle': 'Paste a repository URL or owner/repo, or search GitHub with keywords.',
        'add.placeholder': 'https://github.com/owner/repo or search keywords',
        'add.submit': 'Fetch / search',
        'add.loading': 'Searching…',
        'add.hint': 'Reads repository metadata, README, and topics, then suggests categories and tags.',
        'preview.error': 'Search failed: {message}',
        'preview.results': 'GitHub results (sorted by stars)',
        'preview.incomplete': 'Results may be incomplete; check GitHub for the full list.',
        'preview.more': '{total} results; showing the first {shown}',
        'preview.select': 'Select',
        'preview.selected': 'Selected',
        'preview.empty': 'No matching projects. Try other keywords.',
        'preview.pickHint': 'Select a result, review its categories and tags, then save it.',
        'draft.title': 'Save to library',
        'draft.source': 'From GitHub search',
        'draft.categories': 'Categories (up to 4)',
        'draft.categoriesHint': 'Suggested automatically; click to adjust.',
        'draft.tags': 'Tags (comma separated)',
        'draft.tagsPlaceholder': 'e.g. react, animation, ui',
        'draft.note': 'Note',
        'draft.notePlaceholder': 'Why save it? What is it useful for?',
        'draft.save': 'Save',
        'draft.saving': 'Saving…',
        'draft.cancel': 'Cancel',
        'draft.duplicate': 'This repository is already in your library.',
        'draft.warning': 'Details may be incomplete: {warning}',
        'draft.saved': 'Saved {name}',
        'draft.savedWarning': 'Saved {name}. {warning}',
        'draft.metaMissing': 'Category list is unavailable. You can still save; categories will be filled automatically.',
        'library.title': 'My library',
        'library.subtitle': 'Describe a use case, stack, or scenario in natural language. Chinese and English keywords both work.',
        'library.searchPlaceholder': 'e.g. a self-hosted frontend animation library',
        'library.search': 'Search',
        'library.examples': 'Try:',
        'library.terms': 'Matched: {terms}',
        'library.results': '{count} results',
        'library.category': 'Category',
        'library.allCategories': 'All categories',
        'library.language': 'Language',
        'library.languagePlaceholder': 'e.g. Python, TypeScript',
        'library.includeArchived': 'Include archived',
        'library.clearFilters': 'Clear filters',
        'library.loading': 'Searching…',
        'library.error': 'Search failed: {message}',
        'library.retry': 'Retry',
        'library.emptyTitle': 'No saved projects yet',
        'library.emptyHint': 'Add your first project from the left, by URL or keyword.',
        'library.emptySearchTitle': 'No matching projects',
        'library.emptySearchHint': 'Try removing filters or describing the use case in a full sentence.',
        'library.stars': '★ {count}',
        'library.updated': 'Updated {date}',
        'library.added': 'Saved {date}',
        'library.open': 'Open GitHub',
        'library.edit': 'Edit',
        'library.refresh': 'Refresh',
        'library.refreshing': 'Refreshing…',
        'library.remove': 'Remove',
        'library.confirmRemove': 'Remove this project?',
        'library.removeYes': 'Remove',
        'library.removeNo': 'Cancel',
        'library.noDescription': 'No description',
        'library.archived': 'Archived',
        'library.incomplete': 'Details incomplete',
        'library.save': 'Save changes',
        'library.cancel': 'Cancel',
        'library.noteLabel': 'Note',
        'toast.error': 'Action failed: {message}',
        'toast.updated': 'Updated {name}',
        'toast.refreshed': 'Refreshed {name}',
        'toast.removed': 'Removed {name}',
        'errors.network': 'Cannot reach the plugin service. Make sure the plugin is enabled.',
        'errors.generic': 'Action failed.',
        'errors.tooLarge': 'Request body is too large.',
      },
    }

    let localeAPI = null
    let boundT = null

    function currentLang() {
      try {
        const active = String(localeAPI?.getSnapshot?.()?.active || '').toLowerCase()
        if (active.startsWith('en')) return 'en'
        if (active) return 'zh'
      } catch {
        /* fall through */
      }
      return 'zh'
    }

    function rawDict() {
      return DICTS[currentLang()] || DICTS.zh
    }

    function interpolate(text, vars) {
      if (!vars) return text
      return String(text).replace(/\{(\w+)\}/g, (match, name) => (
        Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
      ))
    }

    function translate(key, vars) {
      let text = ''
      if (typeof boundT === 'function') {
        try {
          text = boundT(key)
        } catch {
          text = ''
        }
      }
      if (!text || text === key) {
        text = rawDict()[key] || DICTS.zh[key] || key
      }
      return interpolate(text, vars)
    }

    function useTranslator() {
      const [, force] = React.useReducer((value) => value + 1, 0)
      React.useEffect(() => {
        let off
        try {
          off = localeAPI?.subscribe?.(() => force())
        } catch {
          off = undefined
        }
        return () => {
          if (typeof off === 'function') {
            try { off() } catch { /* ignore */ }
          } else if (off && typeof off.dispose === 'function') {
            try { off.dispose() } catch { /* ignore */ }
          }
        }
      }, [])
      return translate
    }

    function formatCount(value) {
      const number = Number(value || 0)
      try {
        return new Intl.NumberFormat(currentLang() === 'en' ? 'en-US' : 'zh-CN').format(number)
      } catch {
        return String(number)
      }
    }

    function formatCompact(value) {
      const number = Number(value || 0)
      try {
        return new Intl.NumberFormat(currentLang() === 'en' ? 'en-US' : 'zh-CN', {
          notation: 'compact',
          maximumFractionDigits: 1,
        }).format(number)
      } catch {
        return String(number)
      }
    }

    function formatDate(value) {
      if (!value) return ''
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return ''
      try {
        return date.toLocaleDateString(currentLang() === 'en' ? 'en-US' : 'zh-CN', {
          year: 'numeric', month: 'short', day: 'numeric',
        })
      } catch {
        return date.toISOString().slice(0, 10)
      }
    }

    function categoryText(id, meta) {
      const entry = meta?.categories?.find((item) => item.id === id)
      if (!entry) return id
      return currentLang() === 'en' ? entry.en : entry.zh
    }

    function splitTags(value) {
      const seen = new Set()
      const tags = []
      String(value || '').split(/[,，\n]/).forEach((part) => {
        const tag = part.trim().toLowerCase().slice(0, 30)
        if (!tag || seen.has(tag)) return
        seen.add(tag)
        tags.push(tag)
      })
      return tags.slice(0, 12)
    }

    function collectTags(item) {
      const seen = new Set()
      const tags = []
      const values = [...(Array.isArray(item.tags) ? item.tags : []), ...(Array.isArray(item.topics) ? item.topics : [])]
      for (const value of values) {
        const tag = String(value || '').trim()
        if (!tag || seen.has(tag.toLowerCase())) continue
        seen.add(tag.toLowerCase())
        tags.push(tag)
        if (tags.length >= 10) break
      }
      return tags
    }

    function toggleCategory(selected, id) {
      if (!Array.isArray(selected)) return [id]
      if (selected.includes(id)) return selected.filter((entry) => entry !== id)
      if (selected.length >= 4) return selected
      return [...selected, id]
    }

    function errorMessage(error) {
      if (!error) return translate('errors.generic')
      if (error.code === 'already_exists') return translate('draft.duplicate')
      if (error.code === 'network') return translate('errors.network')
      if (error.code === 'payload_too_large') return translate('errors.tooLarge')
      return error.message || translate('errors.generic')
    }

    async function apiRequest(path, options = {}) {
      const init = { method: options.method || 'GET', headers: {} }
      if (options.body !== undefined) {
        init.headers['Content-Type'] = 'application/json'
        init.body = JSON.stringify(options.body)
      }
      let response
      try {
        response = await fetch(API + path, init)
      } catch {
        throw Object.assign(new Error(translate('errors.network')), { code: 'network' })
      }
      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }
      if (!response.ok) {
        const error = new Error(data?.error?.message || `HTTP ${response.status}`)
        error.code = data?.error?.code || 'http_error'
        error.status = response.status
        throw error
      }
      return data || {}
    }

    function Svg({ size = 16, children, ...rest }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        ...rest,
      }, children)
    }

    function StarIcon(props) {
      const size = props?.size || 16
      return h(Svg, {
        size,
        fill: props?.fill || 'none',
        strokeWidth: 1.7,
        'data-dsh-panel-entry': PANEL_ID,
      }, h('path', { d: 'M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.6l6.1-.9z' }))
    }

    function SearchIcon(props) {
      const size = props?.size || 16
      return h(Svg, { size }, h('circle', { cx: 11, cy: 11, r: 6.5 }), h('path', { d: 'M16 16l4 4' }))
    }

    function LinkIcon(props) {
      const size = props?.size || 14
      return h(Svg, { size }, h('path', { d: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2' }), h('path', { d: 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2' }))
    }

    function RefreshIcon(props) {
      const size = props?.size || 14
      return h(Svg, { size }, h('path', { d: 'M20 11a8 8 0 1 0-2.3 6.7' }), h('path', { d: 'M20 5v6h-6' }))
    }

    function EditIcon(props) {
      const size = props?.size || 14
      return h(Svg, { size }, h('path', { d: 'M4 20l4.2-1 10.3-10.3a2 2 0 0 0 0-2.8l-.4-.4a2 2 0 0 0-2.8 0L5 15.8 4 20z' }), h('path', { d: 'M13.5 6.5l4 4' }))
    }

    function TrashIcon(props) {
      const size = props?.size || 14
      return h(Svg, { size }, h('path', { d: 'M4 7h16' }), h('path', { d: 'M9 7V4.8c0-.4.4-.8.8-.8h4.4c.4 0 .8.4.8.8V7' }), h('path', { d: 'M6.5 7l.8 12.2c.1.9.8 1.6 1.7 1.6h6c.9 0 1.6-.7 1.7-1.6L17.5 7' }), h('path', { d: 'M10 11v5M14 11v5' }))
    }

    function Spinner(props) {
      return h('span', { className: `gs-spinner${props?.small ? ' gs-spinner-sm' : ''}`, 'aria-hidden': true })
    }

    function CategoryPicker({ selected, meta, onChange, disabled }) {
      const options = meta?.categories || []
      const known = new Set(options.map((option) => option.id))
      const extras = (Array.isArray(selected) ? selected : []).filter((id) => !known.has(id))
      const all = [
        ...options.map((option) => ({
          id: option.id,
          label: currentLang() === 'en' ? option.en : option.zh,
        })),
        ...extras.map((id) => ({ id, label: id })),
      ]
      if (!all.length) return h('span', { className: 'gs-muted' }, translate('draft.metaMissing'))
      return h('div', { className: 'gs-cats' }, all.map((option) => {
        const active = (selected || []).includes(option.id)
        return h('button', {
          key: option.id,
          type: 'button',
          className: `gs-chip${active ? ' is-on' : ''}`,
          'aria-pressed': active,
          disabled: Boolean(disabled) || (!active && (selected || []).length >= 4),
          onClick: () => onChange(toggleCategory(selected, option.id)),
        }, option.label)
      }))
    }

    function RepoSummary({ item, categories, meta }) {
      const categoryIds = Array.isArray(categories) ? categories : []
      return h('div', { className: 'gs-repo-main' },
        h('div', { className: 'gs-repo-head' },
          h('a', {
            className: 'gs-repo-name',
            href: item.htmlUrl || `https://github.com/${item.fullName}`,
            target: '_blank',
            rel: 'noreferrer noopener',
            title: translate('library.open'),
          }, item.fullName),
          h('div', { className: 'gs-repo-meta' },
            h('span', { className: 'gs-star' }, translate('library.stars', { count: formatCompact(item.stars || 0) })),
            item.language ? h('span', { className: 'gs-lang' }, item.language) : null,
          ),
        ),
        h('p', { className: 'gs-repo-desc' }, item.description || translate('library.noDescription')),
        categoryIds.length || item.archived || item.metadataUnavailable
          ? h('div', { className: 'gs-badges' },
            ...categoryIds.map((id) => h('span', { key: `cat-${id}`, className: 'gs-badge' }, categoryText(id, meta))),
            item.archived ? h('span', { className: 'gs-badge gs-badge-warn' }, translate('library.archived')) : null,
            item.metadataUnavailable ? h('span', { className: 'gs-badge gs-badge-muted' }, translate('library.incomplete')) : null,
          )
          : null,
      )
    }

    const CSS = `
.gs-root{box-sizing:border-box;height:100%;min-height:0;overflow:auto;background-color:var(--dsw-alias-bg-base);background-image:radial-gradient(1100px 420px at 10% -8%,color-mix(in srgb,var(--dsw-alias-state-business-primary) 11%,transparent),transparent 62%);color:var(--dsw-alias-label-primary);font-family:inherit;font-size:13px;line-height:1.5}
.gs-root *{box-sizing:border-box}
.gs-root a{text-decoration:none}
.gs-page{max-width:1240px;margin:0 auto;padding:26px 26px 52px}
.gs-header{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-bottom:18px}
.gs-hero{display:flex;align-items:flex-start;gap:14px;min-width:0}
.gs-mark{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none;color:var(--dsw-alias-state-business-primary);background-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,var(--dsw-alias-bg-layer-1));border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,var(--dsw-alias-border-l2))}
.gs-kicker{font-size:10px;font-weight:700;letter-spacing:.18em;color:var(--dsw-alias-label-tertiary);margin-bottom:2px;text-transform:uppercase}
.gs-title{margin:0;font-size:25px;line-height:1.2;font-weight:650;letter-spacing:-.01em}
.gs-subtitle{margin:6px 0 0;max-width:760px;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.6}
.gs-header-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gs-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11.5px;white-space:nowrap}
.gs-pill-ok{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,var(--dsw-alias-border-l2))}
.gs-pill-mini{padding:3px 8px;font-size:10.5px}
.gs-columns{display:grid;grid-template-columns:minmax(300px,380px) minmax(0,1fr);gap:18px;align-items:start}
.gs-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:18px;min-width:0}
.gs-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px}
.gs-card-title{margin:0;font-size:16px;line-height:1.3;font-weight:650}
.gs-card-sub{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55}
.gs-field{display:flex;flex-direction:column;gap:6px;margin-top:12px}
.gs-field-label{font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.gs-input,.gs-select,.gs-textarea{width:100%;font:inherit;font-size:13px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:8px 10px;outline:none;transition:border-color .15s,box-shadow .15s}
.gs-input::placeholder,.gs-textarea::placeholder{color:var(--dsw-alias-label-tertiary)}
.gs-input:focus,.gs-select:focus,.gs-textarea:focus{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.gs-textarea{min-height:74px;resize:vertical;line-height:1.55}
.gs-select{appearance:auto;padding-right:26px}
.gs-input-row{display:flex;align-items:stretch;gap:8px}
.gs-input-row .gs-input{flex:1;min-width:0}
.gs-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:12.5px;font-weight:550;line-height:1.2;border:1px solid transparent;border-radius:8px;padding:8px 12px;cursor:pointer;white-space:nowrap;transition:background-color .15s,border-color .15s,color .15s,opacity .15s}
.gs-btn:disabled{opacity:.5;cursor:not-allowed}
.gs-btn-primary{color:var(--dsw-alias-label-primary-foreground);background:var(--dsw-alias-button-primary-fill)}
.gs-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-button-primary-fill))}
.gs-btn-secondary{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l2)}
.gs-btn-secondary:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.gs-btn-ghost{color:var(--dsw-alias-label-secondary);background:transparent;padding:6px 8px}
.gs-btn-ghost:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.gs-btn-danger{color:var(--dsw-alias-state-error-primary);background:transparent;border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 30%,var(--dsw-alias-border-l2))}
.gs-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.gs-btn-sm{padding:5px 9px;font-size:11.5px;border-radius:7px}
.gs-btn:focus-visible,.gs-chip:focus-visible,.gs-example:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.gs-hint{margin:9px 0 0;color:var(--dsw-alias-label-tertiary);font-size:11.5px;line-height:1.55}
.gs-alert{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-top:10px;padding:8px 10px;border-radius:8px;font-size:12px;line-height:1.5}
.gs-alert-error{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,var(--dsw-alias-border-l2))}
.gs-alert-warn{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary) 28%,var(--dsw-alias-border-l2))}
.gs-muted{color:var(--dsw-alias-label-tertiary);font-size:12px}
.gs-spinner{display:inline-block;width:14px;height:14px;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-state-business-primary);border-radius:50%;flex:none;animation:gs-spin .8s linear infinite}
.gs-spinner-sm{width:12px;height:12px;border-width:1.5px}
@keyframes gs-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.gs-spinner{animation:none}}
.gs-loading-row{display:flex;align-items:center;gap:8px;margin-top:10px;color:var(--dsw-alias-label-secondary);font-size:12px}
.gs-cats{display:flex;flex-wrap:wrap;gap:6px}
.gs-chip{font:inherit;font-size:11.5px;line-height:1.2;padding:5px 9px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);cursor:pointer;transition:background-color .15s,border-color .15s,color .15s}
.gs-chip:hover:not(:disabled){border-color:var(--dsw-alias-border-l4);color:var(--dsw-alias-label-primary)}
.gs-chip.is-on{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 13%,var(--dsw-alias-bg-layer-2));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,var(--dsw-alias-border-l2));color:var(--dsw-alias-label-primary)}
.gs-chip:disabled{opacity:.38;cursor:not-allowed}
.gs-result-title{margin:14px 0 0;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.gs-preview-list{display:flex;flex-direction:column;gap:8px;max-height:360px;overflow-y:auto;margin-top:10px;padding-right:2px}
.gs-candidate{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-base);padding:10px 11px;min-width:0}
.gs-candidate.is-selected{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,var(--dsw-alias-bg-base))}
.gs-candidate-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;min-width:0}
.gs-candidate-name{color:var(--dsw-alias-label-primary);font-weight:650;font-size:12.5px;word-break:break-word;min-width:0}
.gs-candidate-name:hover{color:var(--dsw-alias-state-business-primary)}
.gs-candidate-desc{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gs-draft{margin-top:14px;padding-top:14px;border-top:1px dashed var(--dsw-alias-border-l2)}
.gs-draft-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.gs-draft-title{font-size:13px;font-weight:650}
.gs-draft .gs-repo-main{padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-base)}
.gs-search-wrap{position:relative;flex:1;min-width:0}
.gs-search-wrap .gs-input{padding-left:32px}
.gs-search-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-tertiary);pointer-events:none;display:flex}
.gs-searchbar{display:flex;align-items:stretch;gap:8px}
.gs-examples{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:9px;color:var(--dsw-alias-label-tertiary);font-size:11.5px}
.gs-example{font:inherit;font-size:11.5px;line-height:1.2;padding:3px 9px;border-radius:999px;border:1px dashed var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.gs-example:hover{border-style:solid;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.gs-filters{display:flex;align-items:flex-end;flex-wrap:wrap;gap:10px 14px;margin-top:12px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.gs-filter-field{display:flex;flex-direction:column;gap:4px;color:var(--dsw-alias-label-tertiary);font-size:11px;min-width:0}
.gs-filter-field .gs-select,.gs-filter-field .gs-input{padding-top:6px;padding-bottom:6px;font-size:12px}
.gs-filter-field .gs-select{min-width:132px}
.gs-filter-field .gs-input{width:148px}
.gs-check{display:inline-flex;align-items:center;gap:6px;padding-bottom:8px;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;user-select:none}
.gs-result-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px;color:var(--dsw-alias-label-tertiary);font-size:11.5px}
.gs-terms{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);max-width:100%;word-break:break-word}
.gs-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.gs-repo{border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-base);padding:14px;min-width:0;transition:border-color .15s,background-color .15s}
.gs-repo:hover{border-color:var(--dsw-alias-border-l4)}
.gs-repo-main{min-width:0}
.gs-repo-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;min-width:0}
.gs-repo-name{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:650;line-height:1.35;word-break:break-word;min-width:0}
.gs-repo-name:hover{color:var(--dsw-alias-state-business-primary)}
.gs-repo-meta{display:flex;align-items:center;flex-wrap:wrap;gap:5px 10px;color:var(--dsw-alias-label-tertiary);font-size:11.5px}
.gs-star{color:var(--dsw-alias-state-warn-primary,var(--dsw-alias-label-secondary));font-weight:600}
.gs-lang{padding:1px 6px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:10.5px}
.gs-repo-desc{margin:6px 0 0;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.gs-badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.gs-badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:10.5px;line-height:1.35;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,var(--dsw-alias-bg-layer-2));border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 20%,var(--dsw-alias-border-l2))}
.gs-badge-warn{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,var(--dsw-alias-bg-layer-2));border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 28%,var(--dsw-alias-border-l2))}
.gs-badge-muted{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l2)}
.gs-tags{display:flex;flex-wrap:wrap;gap:4px 9px;margin-top:9px;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:1.4}
.gs-tag{word-break:break-word}
.gs-note{margin-top:10px;padding:8px 10px;border-left:2px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-border-l2));border-radius:0 7px 7px 0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.gs-repo-actions{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-top:10px}
.gs-repo-actions .gs-btn-ghost{font-size:11.5px}
.gs-confirm{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;margin-left:2px;color:var(--dsw-alias-label-secondary);font-size:11.5px}
.gs-edit{margin-top:10px;padding-top:4px;border-top:1px dashed var(--dsw-alias-border-l2)}
.gs-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px}
.gs-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;margin-top:14px;padding:34px 18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:11px;color:var(--dsw-alias-label-secondary)}
.gs-empty-icon{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-tertiary);margin-bottom:2px}
.gs-empty-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
.gs-empty-hint{font-size:12px;line-height:1.55;max-width:420px}
.gs-toast{position:fixed;right:22px;bottom:22px;z-index:1000;display:flex;align-items:flex-start;gap:8px;max-width:min(440px,calc(100vw - 32px));padding:10px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary);box-shadow:0 8px 28px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent);font-size:12px;line-height:1.5}
.gs-toast.is-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 38%,var(--dsw-alias-border-l2))}
.gs-toast.is-warn{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 38%,var(--dsw-alias-border-l2))}
@media (max-width:980px){.gs-columns{grid-template-columns:1fr}.gs-page{padding:18px 16px 40px}}
@media (max-width:560px){.gs-title{font-size:21px}.gs-input-row{flex-direction:column}.gs-input-row .gs-btn{width:100%}.gs-searchbar{flex-direction:column}.gs-searchbar .gs-btn{width:100%}.gs-header-meta{width:100%}.gs-page{padding:14px 12px 36px}}
`

    function App() {
      const t = useTranslator()
      const [meta, setMeta] = React.useState(null)
      const [metaError, setMetaError] = React.useState('')
      const [metaTick, setMetaTick] = React.useState(0)
      const [query, setQuery] = React.useState('')
      const [filters, setFilters] = React.useState({ category: '', language: '', includeArchived: true })
      const [search, setSearch] = React.useState({ initialized: false, loading: true, error: '', items: [], total: 0, terms: [] })
      const [reloadTick, setReloadTick] = React.useState(0)
      const [addInput, setAddInput] = React.useState('')
      const [preview, setPreview] = React.useState({ loading: false, error: '', warning: '', mode: null, items: [], repo: null, query: '', totalCount: 0, incomplete: false })
      const [draft, setDraft] = React.useState(null)
      const [editing, setEditing] = React.useState(null)
      const [refreshing, setRefreshing] = React.useState(null)
      const [removing, setRemoving] = React.useState(null)
      const [confirmRemove, setConfirmRemove] = React.useState(null)
      const [toast, setToast] = React.useState(null)
      const searchSeq = React.useRef(0)
      const toastTimer = React.useRef(null)

      function notify(kind, message) {
        setToast({ kind, message })
        if (toastTimer.current) clearTimeout(toastTimer.current)
        toastTimer.current = setTimeout(() => setToast(null), 4600)
      }

      React.useEffect(() => () => {
        if (toastTimer.current) clearTimeout(toastTimer.current)
      }, [])

      React.useEffect(() => {
        let cancelled = false
        setMetaError('')
        apiRequest('/meta').then((data) => {
          if (!cancelled) setMeta(data)
        }).catch((error) => {
          if (!cancelled) setMetaError(errorMessage(error))
        })
        return () => { cancelled = true }
      }, [metaTick])

      async function loadLibrary() {
        const seq = ++searchSeq.current
        const params = new URLSearchParams()
        const cleanQuery = query.trim()
        if (cleanQuery) params.set('q', cleanQuery)
        if (filters.category) params.set('categories', filters.category)
        const language = filters.language.trim()
        if (language) params.set('language', language)
        params.set('includeArchived', filters.includeArchived ? '1' : '0')
        setSearch((previous) => ({ ...previous, loading: true, error: '' }))
        try {
          const data = await apiRequest(`/search?${params.toString()}`)
          if (seq !== searchSeq.current) return
          setSearch({
            initialized: true,
            loading: false,
            error: '',
            items: Array.isArray(data.items) ? data.items : [],
            total: Number(data.total) || 0,
            terms: Array.isArray(data.terms) ? data.terms : [],
          })
        } catch (error) {
          if (seq !== searchSeq.current) return
          setSearch((previous) => ({
            ...previous,
            initialized: true,
            loading: false,
            error: errorMessage(error),
          }))
        }
      }

      React.useEffect(() => {
        const timer = setTimeout(() => { void loadLibrary() }, 220)
        return () => clearTimeout(timer)
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [query, filters.category, filters.language, filters.includeArchived, reloadTick])

      function beginDraft(repo, warning = '') {
        const suggested = Array.isArray(repo.suggestedCategories)
          ? repo.suggestedCategories
          : (Array.isArray(repo.categories) ? repo.categories : [])
        const suggestedTags = Array.isArray(repo.suggestedTags) && repo.suggestedTags.length
          ? repo.suggestedTags
          : (Array.isArray(repo.tags) ? repo.tags : [])
        setDraft({
          repo,
          categories: suggested.slice(0, 4),
          tagsText: suggestedTags.join(', '),
          note: '',
          warning,
          error: '',
          saving: false,
        })
      }

      async function handlePreview(event) {
        event?.preventDefault?.()
        const input = addInput.trim()
        if (!input) return
        setPreview({ loading: true, error: '', warning: '', mode: null, items: [], repo: null, query: '', totalCount: 0, incomplete: false })
        setDraft(null)
        try {
          const data = await apiRequest('/preview', { method: 'POST', body: { input } })
          if (data.mode === 'search') {
            setPreview({
              loading: false,
              error: '',
              warning: '',
              mode: 'search',
              items: Array.isArray(data.items) ? data.items : [],
              repo: null,
              query: data.query || input,
              totalCount: Number(data.totalCount) || 0,
              incomplete: Boolean(data.incomplete),
            })
          } else {
            const repo = data.repo
            setPreview({
              loading: false,
              error: '',
              warning: data.warning || '',
              mode: data.mode || 'repo',
              items: [],
              repo,
              query: '',
              totalCount: 0,
              incomplete: false,
            })
            beginDraft(repo, data.warning || '')
          }
        } catch (error) {
          setPreview({ loading: false, error: errorMessage(error), warning: '', mode: null, items: [], repo: null, query: '', totalCount: 0, incomplete: false })
        }
      }

      function cancelDraft() {
        if (draft?.saving) return
        setDraft(null)
        if (preview.mode !== 'search') {
          setPreview({ loading: false, error: '', warning: '', mode: null, items: [], repo: null, query: '', totalCount: 0, incomplete: false })
        }
      }

      async function handleSaveDraft() {
        if (!draft || draft.saving) return
        setDraft((current) => current ? { ...current, saving: true, error: '' } : current)
        try {
          const data = await apiRequest('/save', {
            method: 'POST',
            body: {
              repo: draft.repo,
              categories: draft.categories,
              tags: splitTags(draft.tagsText),
              note: draft.note,
            },
          })
          const name = data.item?.fullName || draft.repo.fullName
          if (data.warning) notify('warn', t('draft.savedWarning', { name, warning: data.warning }))
          else notify('ok', t('draft.saved', { name }))
          setDraft(null)
          setPreview({ loading: false, error: '', warning: '', mode: null, items: [], repo: null, query: '', totalCount: 0, incomplete: false })
          setReloadTick((value) => value + 1)
          setMetaTick((value) => value + 1)
        } catch (error) {
          const message = errorMessage(error)
          setDraft((current) => current ? { ...current, saving: false, error: message } : current)
        }
      }

      function startEdit(item) {
        setConfirmRemove(null)
        setEditing({
          id: item.id,
          categories: Array.isArray(item.categories) ? item.categories.slice(0, 4) : [],
          tagsText: (Array.isArray(item.tags) ? item.tags : []).join(', '),
          note: item.note || '',
          saving: false,
          error: '',
        })
      }

      async function handleUpdate() {
        if (!editing || editing.saving) return
        setEditing((current) => current ? { ...current, saving: true, error: '' } : current)
        try {
          const data = await apiRequest('/items/update', {
            method: 'POST',
            body: {
              id: editing.id,
              categories: editing.categories,
              tags: splitTags(editing.tagsText),
              note: editing.note,
            },
          })
          notify('ok', t('toast.updated', { name: data.item?.fullName || editing.id }))
          setEditing(null)
          setReloadTick((value) => value + 1)
        } catch (error) {
          const message = errorMessage(error)
          setEditing((current) => current ? { ...current, saving: false, error: message } : current)
        }
      }

      async function handleRefresh(item) {
        if (refreshing) return
        setRefreshing(item.id)
        try {
          const data = await apiRequest('/items/refresh', { method: 'POST', body: { id: item.id } })
          if (data.warning) notify('warn', t('draft.savedWarning', { name: item.fullName, warning: data.warning }))
          else notify('ok', t('toast.refreshed', { name: item.fullName }))
          setReloadTick((value) => value + 1)
        } catch (error) {
          notify('error', t('toast.error', { message: errorMessage(error) }))
        } finally {
          setRefreshing(null)
        }
      }

      async function handleRemove(item) {
        if (removing) return
        setRemoving(item.id)
        try {
          await apiRequest('/items/remove', { method: 'POST', body: { id: item.id } })
          notify('ok', t('toast.removed', { name: item.fullName }))
          if (editing?.id === item.id) setEditing(null)
          setConfirmRemove(null)
          setReloadTick((value) => value + 1)
          setMetaTick((value) => value + 1)
        } catch (error) {
          notify('error', t('toast.error', { message: errorMessage(error) }))
        } finally {
          setRemoving(null)
        }
      }

      function renderCandidate(item) {
        const selected = Boolean(draft && draft.repo && String(draft.repo.fullName).toLowerCase() === String(item.fullName).toLowerCase())
        const suggestions = Array.isArray(item.suggestedCategories) ? item.suggestedCategories.slice(0, 2) : []
        return h('div', { key: item.fullName, className: `gs-candidate${selected ? ' is-selected' : ''}` },
          h('div', { className: 'gs-candidate-head' },
            h('a', {
              className: 'gs-candidate-name',
              href: item.htmlUrl || `https://github.com/${item.fullName}`,
              target: '_blank',
              rel: 'noreferrer noopener',
            }, item.fullName),
            h('button', {
              type: 'button',
              className: `gs-btn gs-btn-sm ${selected ? 'gs-btn-secondary' : 'gs-btn-primary'}`,
              disabled: Boolean(draft?.saving),
              onClick: () => beginDraft(item, ''),
            }, selected ? t('preview.selected') : t('preview.select')),
          ),
          h('p', { className: 'gs-candidate-desc' }, item.description || t('library.noDescription')),
          h('div', { className: 'gs-repo-meta' },
            h('span', { className: 'gs-star' }, t('library.stars', { count: formatCompact(item.stars || 0) })),
            item.language ? h('span', { className: 'gs-lang' }, item.language) : null,
            ...suggestions.map((id) => h('span', { key: id, className: 'gs-muted' }, categoryText(id, meta))),
          ),
        )
      }

      function renderDraft() {
        if (!draft) return null
        return h('div', { className: 'gs-draft' },
          h('div', { className: 'gs-draft-head' },
            h('span', { className: 'gs-draft-title' }, t('draft.title')),
            preview.mode === 'search' ? h('span', { className: 'gs-pill gs-pill-mini' }, t('draft.source')) : null,
          ),
          h(RepoSummary, { item: draft.repo, categories: draft.categories, meta }),
          draft.warning ? h('div', { className: 'gs-alert gs-alert-warn' }, t('draft.warning', { warning: draft.warning })) : null,
          h('div', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('draft.categories')),
            h(CategoryPicker, {
              selected: draft.categories,
              meta,
              disabled: draft.saving,
              onChange: (categories) => setDraft((current) => current ? { ...current, categories } : current),
            }),
            h('span', { className: 'gs-muted' }, t('draft.categoriesHint')),
          ),
          h('label', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('draft.tags')),
            h('input', {
              className: 'gs-input',
              value: draft.tagsText,
              maxLength: 500,
              placeholder: t('draft.tagsPlaceholder'),
              onChange: (event) => {
                const value = event.target.value
                setDraft((current) => current ? { ...current, tagsText: value } : current)
              },
            }),
          ),
          h('label', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('draft.note')),
            h('textarea', {
              className: 'gs-textarea',
              value: draft.note,
              maxLength: 4000,
              placeholder: t('draft.notePlaceholder'),
              onChange: (event) => {
                const value = event.target.value
                setDraft((current) => current ? { ...current, note: value } : current)
              },
            }),
          ),
          draft.error ? h('div', { className: 'gs-alert gs-alert-error' }, draft.error) : null,
          h('div', { className: 'gs-actions' },
            h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-primary',
              disabled: draft.saving,
              onClick: handleSaveDraft,
            }, draft.saving ? h(Spinner, { small: true }) : null, draft.saving ? t('draft.saving') : t('draft.save')),
            h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-secondary',
              disabled: draft.saving,
              onClick: cancelDraft,
            }, t('draft.cancel')),
          ),
        )
      }

      function renderPreview() {
        if (preview.loading) {
          return h('div', { className: 'gs-loading-row' },
            h(Spinner),
            h('span', null, t('add.loading')),
          )
        }
        const parts = []
        if (preview.error) parts.push(h('div', { key: 'error', className: 'gs-alert gs-alert-error' }, t('preview.error', { message: preview.error })))
        if (preview.mode === 'search') {
          if (preview.items.length) {
            parts.push(h('div', { key: 'title', className: 'gs-result-title' }, t('preview.results')))
            if (preview.incomplete) parts.push(h('div', { key: 'incomplete', className: 'gs-alert gs-alert-warn' }, t('preview.incomplete')))
            parts.push(h('div', { key: 'list', className: 'gs-preview-list' }, preview.items.map(renderCandidate)))
            if (preview.totalCount > preview.items.length) {
              parts.push(h('div', { key: 'more', className: 'gs-hint' }, t('preview.more', {
                total: formatCount(preview.totalCount),
                shown: formatCount(preview.items.length),
              })))
            }
            if (!draft) parts.push(h('div', { key: 'pick', className: 'gs-hint' }, t('preview.pickHint')))
          } else {
            parts.push(h('div', { key: 'empty', className: 'gs-hint' }, t('preview.empty')))
          }
        }
        if (draft) parts.push(h('div', { key: 'draft' }, renderDraft()))
        return parts.length ? h(React.Fragment, null, ...parts) : null
      }

      function renderRepoActions(item) {
        const busy = refreshing === item.id || removing === item.id
        const isConfirming = confirmRemove === item.id
        return h('div', { className: 'gs-repo-actions' },
          h('a', {
            className: 'gs-btn gs-btn-ghost gs-btn-sm',
            href: item.htmlUrl || `https://github.com/${item.fullName}`,
            target: '_blank',
            rel: 'noreferrer noopener',
          }, h(LinkIcon), t('library.open')),
          h('button', {
            type: 'button',
            className: 'gs-btn gs-btn-ghost gs-btn-sm',
            disabled: busy,
            onClick: () => startEdit(item),
          }, h(EditIcon), t('library.edit')),
          h('button', {
            type: 'button',
            className: 'gs-btn gs-btn-ghost gs-btn-sm',
            disabled: busy,
            onClick: () => { setConfirmRemove(null); void handleRefresh(item) },
          }, refreshing === item.id ? h(Spinner, { small: true }) : h(RefreshIcon),
          refreshing === item.id ? t('library.refreshing') : t('library.refresh')),
          isConfirming
            ? h('span', { className: 'gs-confirm' },
              h('span', null, t('library.confirmRemove')),
              h('button', {
                type: 'button',
                className: 'gs-btn gs-btn-danger gs-btn-sm',
                disabled: busy,
                onClick: () => void handleRemove(item),
              }, t('library.removeYes')),
              h('button', {
                type: 'button',
                className: 'gs-btn gs-btn-secondary gs-btn-sm',
                disabled: busy,
                onClick: () => setConfirmRemove(null),
              }, t('library.removeNo')),
            )
            : h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-danger gs-btn-sm',
              disabled: busy,
              onClick: () => { setEditing(null); setConfirmRemove(item.id) },
            }, removing === item.id ? h(Spinner, { small: true }) : h(TrashIcon), t('library.remove')),
        )
      }

      function renderEditForm(item) {
        if (!editing || editing.id !== item.id) return null
        return h('div', { className: 'gs-edit' },
          h('div', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('draft.categories')),
            h(CategoryPicker, {
              selected: editing.categories,
              meta,
              disabled: editing.saving,
              onChange: (categories) => setEditing((current) => current ? { ...current, categories } : current),
            }),
          ),
          h('label', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('draft.tags')),
            h('input', {
              className: 'gs-input',
              value: editing.tagsText,
              maxLength: 500,
              placeholder: t('draft.tagsPlaceholder'),
              onChange: (event) => {
                const value = event.target.value
                setEditing((current) => current ? { ...current, tagsText: value } : current)
              },
            }),
          ),
          h('label', { className: 'gs-field' },
            h('span', { className: 'gs-field-label' }, t('library.noteLabel')),
            h('textarea', {
              className: 'gs-textarea',
              value: editing.note,
              maxLength: 4000,
              placeholder: t('draft.notePlaceholder'),
              onChange: (event) => {
                const value = event.target.value
                setEditing((current) => current ? { ...current, note: value } : current)
              },
            }),
          ),
          editing.error ? h('div', { className: 'gs-alert gs-alert-error' }, editing.error) : null,
          h('div', { className: 'gs-actions' },
            h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-primary',
              disabled: editing.saving,
              onClick: handleUpdate,
            }, editing.saving ? h(Spinner, { small: true }) : null, editing.saving ? t('draft.saving') : t('library.save')),
            h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-secondary',
              disabled: editing.saving,
              onClick: () => setEditing(null),
            }, t('library.cancel')),
          ),
        )
      }

      function renderRepoCard(item) {
        const editingThis = editing?.id === item.id
        const tags = collectTags(item)
        const children = [h(RepoSummary, { key: 'summary', item, categories: item.categories, meta })]
        if (editingThis) {
          children.push(h('div', { key: 'edit' }, renderEditForm(item)))
          return h('article', { key: item.id, className: 'gs-repo' }, ...children)
        }
        if (tags.length) {
          children.push(h('div', { key: 'tags', className: 'gs-tags' }, tags.map((tag) => h('span', { key: tag, className: 'gs-tag' }, `#${tag}`))))
        }
        if (item.note) children.push(h('div', { key: 'note', className: 'gs-note' }, item.note))
        children.push(h('div', { key: 'actions' }, renderRepoActions(item)))
        return h('article', { key: item.id, className: 'gs-repo' }, ...children)
      }

      const hasFilters = Boolean(query.trim() || filters.category || filters.language.trim() || !filters.includeArchived)
      const filterActive = Boolean(filters.category || filters.language.trim() || !filters.includeArchived)
      const examples = currentLang() === 'en' ? EXAMPLES.en : EXAMPLES.zh
      const libraryCount = meta ? formatCount(meta.libraryCount || 0) : (metaError ? '—' : '…')
      let resultsContent
      if (!search.initialized || (search.loading && !search.items.length)) {
        resultsContent = h('div', { className: 'gs-loading-row' }, h(Spinner), h('span', null, t('library.loading')))
      } else if (search.items.length) {
        resultsContent = h('div', { className: 'gs-list' }, search.items.map(renderRepoCard))
      } else {
        resultsContent = h('div', { className: 'gs-empty' },
          h('div', { className: 'gs-empty-icon' }, h(SearchIcon, { size: 20 })),
          h('div', { className: 'gs-empty-title' }, hasFilters ? t('library.emptySearchTitle') : t('library.emptyTitle')),
          h('div', { className: 'gs-empty-hint' }, hasFilters ? t('library.emptySearchHint') : t('library.emptyHint')),
        )
      }

      return h('div', { className: 'gs-root', 'data-dsh-panel-entry': PANEL_ID },
        h('style', null, CSS),
        h('div', { className: 'gs-page' },
          h('header', { className: 'gs-header' },
            h('div', { className: 'gs-hero' },
              h('div', { className: 'gs-mark' }, h(StarIcon, { size: 22 })),
              h('div', null,
                h('div', { className: 'gs-kicker' }, t('app.kicker')),
                h('h1', { className: 'gs-title' }, t('panel.title')),
                h('p', { className: 'gs-subtitle' }, t('app.subtitle')),
              ),
            ),
            h('div', { className: 'gs-header-meta' },
              h('span', { className: 'gs-pill' }, t('meta.count', { count: libraryCount })),
              h('span', {
                className: `gs-pill${meta?.hasToken ? ' gs-pill-ok' : ''}`,
                title: t('meta.tokenHint'),
              }, meta ? (meta.hasToken ? t('meta.tokenOn') : t('meta.tokenOff')) : (metaError ? '—' : t('meta.loading'))),
            ),
          ),
          metaError ? h('div', { className: 'gs-alert gs-alert-error' },
            h('span', null, t('meta.error', { message: metaError })),
            h('button', {
              type: 'button',
              className: 'gs-btn gs-btn-secondary gs-btn-sm',
              onClick: () => setMetaTick((value) => value + 1),
            }, t('library.retry')),
          ) : null,
          h('div', { className: 'gs-columns' },
            h('section', { className: 'gs-card' },
              h('div', { className: 'gs-card-head' },
                h('div', null,
                  h('h2', { className: 'gs-card-title' }, t('add.title')),
                  h('p', { className: 'gs-card-sub' }, t('add.subtitle')),
                ),
              ),
              h('form', { onSubmit: handlePreview },
                h('div', { className: 'gs-input-row' },
                  h('input', {
                    className: 'gs-input',
                    value: addInput,
                    maxLength: 600,
                    placeholder: t('add.placeholder'),
                    'aria-label': t('add.title'),
                    onChange: (event) => setAddInput(event.target.value),
                  }),
                  h('button', {
                    type: 'submit',
                    className: 'gs-btn gs-btn-primary',
                    disabled: preview.loading || !addInput.trim(),
                  }, preview.loading ? h(Spinner, { small: true }) : null, t('add.submit')),
                ),
              ),
              h('p', { className: 'gs-hint' }, t('add.hint')),
              renderPreview(),
            ),
            h('section', { className: 'gs-card' },
              h('div', { className: 'gs-card-head' },
                h('div', null,
                  h('h2', { className: 'gs-card-title' }, t('library.title')),
                  h('p', { className: 'gs-card-sub' }, t('library.subtitle')),
                ),
              ),
              h('form', {
                className: 'gs-searchbar',
                onSubmit: (event) => { event.preventDefault(); void loadLibrary() },
              },
                h('div', { className: 'gs-search-wrap' },
                  h('span', { className: 'gs-search-icon' }, h(SearchIcon, { size: 15 })),
                  h('input', {
                    className: 'gs-input',
                    value: query,
                    maxLength: 500,
                    placeholder: t('library.searchPlaceholder'),
                    'aria-label': t('library.search'),
                    onChange: (event) => setQuery(event.target.value),
                  }),
                ),
                h('button', { type: 'submit', className: 'gs-btn gs-btn-primary' }, t('library.search')),
              ),
              h('div', { className: 'gs-examples' },
                h('span', null, t('library.examples')),
                ...examples.map((example) => h('button', {
                  key: example,
                  type: 'button',
                  className: 'gs-example',
                  onClick: () => setQuery(example),
                }, example)),
              ),
              h('div', { className: 'gs-filters' },
                h('label', { className: 'gs-filter-field' },
                  h('span', null, t('library.category')),
                  h('select', {
                    className: 'gs-select',
                    value: filters.category,
                    onChange: (event) => {
                      const value = event.target.value
                      setFilters((current) => ({ ...current, category: value }))
                    },
                  },
                    h('option', { value: '' }, t('library.allCategories')),
                    ...(meta?.categories || []).map((category) => h('option', {
                      key: category.id,
                      value: category.id,
                    }, currentLang() === 'en' ? category.en : category.zh)),
                  ),
                ),
                h('label', { className: 'gs-filter-field' },
                  h('span', null, t('library.language')),
                  h('input', {
                    className: 'gs-input',
                    value: filters.language,
                    maxLength: 60,
                    placeholder: t('library.languagePlaceholder'),
                    onChange: (event) => {
                      const value = event.target.value
                      setFilters((current) => ({ ...current, language: value }))
                    },
                  }),
                ),
                h('label', { className: 'gs-check' },
                  h('input', {
                    type: 'checkbox',
                    checked: filters.includeArchived,
                    onChange: (event) => {
                      const checked = event.target.checked
                      setFilters((current) => ({ ...current, includeArchived: checked }))
                    },
                  }),
                  h('span', null, t('library.includeArchived')),
                ),
                filterActive ? h('button', {
                  type: 'button',
                  className: 'gs-btn gs-btn-ghost gs-btn-sm',
                  onClick: () => setFilters({ category: '', language: '', includeArchived: true }),
                }, t('library.clearFilters')) : null,
              ),
              h('div', { className: 'gs-result-bar' },
                h('span', null, t('library.results', { count: formatCount(search.total) })),
                search.terms.length
                  ? h('span', { className: 'gs-terms' }, t('library.terms', { terms: search.terms.slice(0, 8).join(' · ') }))
                  : null,
              ),
              search.loading && search.items.length ? h('div', { className: 'gs-loading-row' }, h(Spinner), h('span', null, t('library.loading'))) : null,
              search.error ? h('div', { className: 'gs-alert gs-alert-error' },
                h('span', null, t('library.error', { message: search.error })),
                h('button', {
                  type: 'button',
                  className: 'gs-btn gs-btn-secondary gs-btn-sm',
                  onClick: () => void loadLibrary(),
                }, t('library.retry')),
              ) : null,
              resultsContent,
            ),
          ),
        ),
        toast ? h('div', {
          className: `gs-toast${toast.kind === 'error' ? ' is-error' : toast.kind === 'warn' ? ' is-warn' : ''}`,
          role: 'status',
        }, toast.message) : null,
      )
    }

    function apply(ctx) {
      localeAPI = ctx.locale
      try {
        boundT = ctx.locale.bind(NS)
      } catch {
        boundT = null
      }
      ctx.effect(() => ctx.locale.register(NS, DICTS))
      ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 30,
        label: () => translate('panel.title'),
      }, StarIcon)))
      ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        label: () => translate('panel.title'),
      }, App)))
    }

    return {
      name: 'dsh-github-stars',
      inject: ['slots', 'locale'],
      apply,
    }
  },
})
