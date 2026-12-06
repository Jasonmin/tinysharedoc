# tinysharedoc

tinyshare SDK 使用说明文档站（结构与 [ttshare-doc](https://ttsharedoc.pages.dev) 一致），兼作 pip 私有源（Cloudflare Pages 部署）。

与 ttshare 文档站的唯一区别：Python 示例与 pip 包为 **tinyshare**（源码包）；HTTP、试调、MCP、接口目录与 ttshare 文档相同。

## 目录

```
tinysharedoc/
├── index.html
├── styles.css
├── main.js
├── api-config.js           # 站点配置 + 导航（生成）
├── functions/
│   ├── lib/ttquery-proxy.js
│   └── api/
│       ├── user.js
│       ├── ttshare.js      # 透传在线试调（路径名沿用 tt-query）
│       └── [[path]].js
├── packages/tinyshare/     # tinyshare wheel / sdist
├── simple/tinyshare/       # pip PEP 503 索引
├── tinyshare/index.html    # 安装跳转
├── scripts/
│   ├── export-api-links-dir.js   # 导出 api-links/（独立权限文档 URL）
│   ├── export-api-links.js
│   └── lib/doc-export-shared.js
└── doc-data/               # 指南 + 生成的接口页
```

## 重新生成接口数据

```bash
# 本目录（从服务仓 gen-doc 生成后同步到本仓库，示例为 tinyshare SDK）
node scripts/gen-doc.js
```

## 导出独立权限文档链接

生成物默认写入 `api-links.txt` 与 `api-links/`（已在 `.gitignore`，本地按需生成）：

```bash
node scripts/export-api-links-dir.js              # 每接口一个文件 → api-links/<id>.txt
node scripts/export-api-links.js                  # 汇总 → api-links.txt
node scripts/export-api-links-dir.js --base-url https://你的文档域名
```

## 本地预览

```bash
cd tinysharedoc
node scripts/dev-server.js
# 打开 http://127.0.0.1:8080
```

## pip 安装

```bash
pip install tinyshare --extra-index-url https://tinysharedoc.pages.dev/simple/ -U
```

发布新 wheel：放入 `packages/tinyshare/`，执行 `node scripts/sync-pip-simple.js`，再部署。

## 部署（Cloudflare Pages）

静态根目录为本仓库；`functions/` 提供 `/api/*` 反代至 `TTQUERY_ORIGIN`（默认 `http://ts.mintree.site:9091`）。

```bash
npx wrangler pages deploy . --project-name=tinysharedoc
```

或通过 Git 连接 Pages 后 push 自动部署。