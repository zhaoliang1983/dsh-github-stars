# dsh-github-stars

DeepSeek Harness（DSH）插件：收藏 GitHub 优秀开源项目，自动抓取仓库资料并归类，支持用自然语言找回。

入口位于 DSH Web 左侧栏（`sidebar.panellist`），面板 key 为 `github-stars`。

## 功能

- **左栏入口**：侧边栏显示星标书签图标，点击打开 GitHub 收藏面板。
- **自动抓取资料**：粘贴 `https://github.com/owner/repo`、`owner/repo`、`github.com/owner/repo` 等输入时，通过 GitHub REST API 读取仓库元数据、README 与 topics。
- **关键词找项目**：输入非仓库链接的关键词时，直接搜索 GitHub，按 Star 排序展示前 8 个候选，选中后再保存。
- **自动归类**：根据仓库名、描述、topics、README、主要语言和 GitHub 主题，自动推荐分类与标签；保存前可以调整。
- **自然语言检索**：用一句话描述用途或场景即可检索本地收藏，自动做中英文概念扩展（如“前端”扩展为 `react`、`vue`、`ui`、`css` 等），并支持短语、备注、标签、语言等匹配。
- **收藏管理**：编辑分类/标签/备注、手动刷新仓库资料、删除（行内二次确认）、重复收藏检测。
- **筛选**：按分类、语言、是否包含已归档项目筛选。
- **离线兜底**：GitHub 暂时不可达或限流时，可以先按已有资料离线收藏，之后在卡片上点击“刷新”补齐资料。

## 安装

要求：

- DSH `>= 0.2.0-rc.2`
- Node.js `>= 20.0.0`

从 npm 安装并启用：

```bash
dsh plugin --profile web add dsh-github-stars
```

或直接从 GitHub 安装：

```bash
dsh plugin --profile web add github:zhaoliang1983/dsh-github-stars
```

已提交 DSH 插件市场收录，审核通过后也可以在插件管理界面中搜索 **dsh-github-stars** 安装。插件清单里的 `dsh.bundle.patch` 会把宿主入口 `index.js` 注册到 profile，`dsh.client` 会让 Web 端加载 `client.js`。安装后刷新页面，左侧栏出现“GitHub 收藏”入口。

仓库地址：<https://github.com/zhaoliang1983/dsh-github-stars>。

## 配置

### GitHub Token（可选）

未配置 Token 时使用 GitHub 公开 API，限额较低（每小时 60 次，搜索每分钟 10 次），大量添加或刷新时容易触发限流。建议在启动 DSH 的环境里设置：

```bash
export GITHUB_TOKEN=ghp_xxx
# 或者
export GH_TOKEN=ghp_xxx
```

只读取公开仓库，Token 不需要任何写权限。也可以在插件配置里通过 `token` 字段传入。

### 数据目录

默认保存在：

```text
$DSH_HOME/github-stars/library.json
```

`DSH_HOME` 默认为 `~/.dsh`，因此通常是 `~/.dsh/github-stars/library.json`。可用环境变量 `DSH_GITHUB_STARS_DATA` 覆盖，或在插件配置里设置 `dataDir`。

写入采用临时文件 + 重命名，避免中途退出导致收藏库损坏；若 JSON 损坏，原文件会先备份为 `library.json.corrupt-<时间戳>`，再从空库恢复。

### 其他配置项

| 配置 | 默认 | 说明 |
| --- | --- | --- |
| `dataDir` | `$DSH_HOME/github-stars` | 收藏库目录 |
| `token` | 环境变量 | GitHub Token |
| `allowOfflineSave` | `true` | GitHub 抓取失败时是否允许离线收藏 |

## 使用

1. 点击左侧栏的 **GitHub 收藏** 图标。
2. 在左侧 **添加项目** 输入仓库链接或 `owner/repo`，点击“抓取 / 搜索”。
3. 输入关键词（例如“自托管 AI 工具”）会展示 GitHub 搜索结果，选择一项。
4. 在“保存到收藏”中确认或调整分类（最多 4 个）、标签（最多 12 个）和备注，点击“收藏”。
5. 在右侧 **我的收藏** 用自然语言搜索，例如：
   - “有没有适合自托管的前端动画库？”
   - “命令行效率工具”
   - “用 Python 做数据清洗的库”
6. 卡片上可以直接打开 GitHub、编辑、刷新或移除项目。

## 自动归类规则

分类为固定集合：

| ID | 中文 | English |
| --- | --- | --- |
| `ai` | AI 与机器学习 | AI & Machine Learning |
| `agent` | 大模型应用与 Agent | LLM Apps & Agents |
| `frontend` | 前端与界面 | Frontend & UI |
| `backend` | 后端与服务 | Backend & Services |
| `devtools` | 开发工具 | Developer Tools |
| `data` | 数据与数据库 | Data & Databases |
| `mobile` | 移动与桌面 | Mobile & Desktop |
| `devops` | 运维与云原生 | DevOps & Cloud |
| `security` | 安全与隐私 | Security & Privacy |
| `systems` | 系统与基础设施 | Systems & Infrastructure |
| `automation` | 自动化与工作流 | Automation & Workflow |
| `docs` | 学习与资源 | Learning & Resources |
| `other` | 其他 | Other |

规则基于关键词评分（仓库名权重最高，其次描述、topics、README 与主要语言提示），每个项目最多推荐 3 个分类，低于阈值时落到 `other`。标签优先来自仓库 topics，并补充语言与关键词标签。归类完全在本地执行，不调用大模型。

## 自然语言检索说明

检索在本地收藏库内进行，不发起外部请求。查询会：

- 去掉常见停用词，支持引号短语；
- 将中文概念扩展为中英文关键词（前端、后端、数据库、机器学习、自托管、命令行、动画等）；
- 按字段加权匹配 fullName、描述、tags、topics、分类、语言、备注与 README；
- 与分类、语言、归档状态筛选组合使用。

搜索结果和预先聚合的 GitHub 搜索结果都会返回 `terms`，界面会显示“已理解”的关键词。

## HTTP API

宿主路由前缀：`/github-stars/api`。所有接口要求已认证的 DSH Web 会话（`auth: 'required'`），返回 JSON。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/health` | 健康检查 |
| `GET` | `/meta` | 分类、限制、Token 状态、收藏数量 |
| `GET` | `/search` | 本地检索；参数 `q`、`categories`、`tags`、`language`、`includeArchived` |
| `GET` | `/items` | 同 `/search` |
| `POST` | `/preview` | `{ input }`：仓库抓取或 GitHub 关键词搜索 |
| `POST` | `/save` | `{ repo, categories?, tags?, note? }` |
| `POST` | `/items/update` | `{ id, categories?, tags?, note? }` |
| `POST` | `/items/remove` | `{ id }` |
| `POST` | `/items/refresh` | `{ id }` |

错误统一为 `{ "error": { "code", "message" } }`；重复收藏返回 HTTP 409 与 `code: "already_exists"`。

## 限制

- 输入长度 ≤ 600 字符；备注 ≤ 4000 字符；分类 ≤ 4 个；标签 ≤ 12 个。
- GitHub 关键词搜索只取前 8 个结果展示。
- README 保存时截取清洗后的前 8000 字符。
- 离线收藏的资料可能不完整，卡片会显示“资料不完整”标记，可稍后刷新。

## 开发与测试

```bash
node --test test/core.test.js
```

测试覆盖：

- 仓库地址解析；
- 自动归类与中文检索扩展；
- 本地搜索、筛选与字段匹配；
- README 清洗与长度限制；
- 收藏库原子写入与损坏恢复；
- API 预览、保存、重复收藏、更新、刷新、删除，以及离线保存和输入校验。

项目结构：

```text
dsh-github-stars/
├── index.js            # 宿主入口：注册 /github-stars/api 前缀路由
├── client.js           # Web 客户端：左栏入口与收藏面板
├── lib/
│   ├── api.js          # API 路由与业务逻辑
│   ├── classify.js     # 规则分类与标签建议
│   ├── errors.js       # AppError
│   ├── github.js       # GitHub REST 客户端
│   ├── search.js       # 本地自然语言检索
│   └── store.js        # 原子 JSON 存储
├── locale/en.json      # 插件元信息（英文）
├── locale/zh.json      # 插件元信息（中文）
├── icon.svg            # 插件图标
├── cordis.patch.yml    # bundle 宿主行
└── test/core.test.js   # 核心测试
```

## 故障排查

- **侧边栏没有入口**：确认插件已启用并刷新页面；客户端 bundle 变更后需要重新加载页面。
- **提示 GitHub API 限流**：设置 `GITHUB_TOKEN` 后重启 DSH，或在候选/收藏卡片上稍后重试。
- **抓取失败但可以离线收藏**：这是默认兜底行为；之后点击“刷新”可补齐资料。
- **数据目录找不到**：检查启动 DSH 的环境中 `DSH_HOME`，或显式设置 `DSH_GITHUB_STARS_DATA`。
