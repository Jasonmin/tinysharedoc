/**
 * Python / HTTP 调用说明（手工维护，侧栏单一入口）
 */
API_CONFIG.push({
  id: 'call-api',
  title: '调用说明',
  description: '使用 tinyshare Python SDK，或通过 HTTP / HTTPS 直连调用积分接口与独立权限接口（HTTPS 需联系客服开通）。',
  guideOnly: true,
  guideTabs: [
    {
      id: 'python',
      label: 'Python',
      sections: [
        {
          title: '1. 安装与授权',
          paragraphs: [
            'Python 3.8+。安装后只需配置授权码，<strong>无需</strong>再设置服务器地址（SDK 默认对接文档站所列公网网关）。',
          ],
          codePy: `pip install tinyshare --extra-index-url https://tinysharedoc.pages.dev/simple/ -U

import tinyshare as ts

ts.set_token("your_token")
pro = ts.pro_api()`,
        },
        {
          title: '2. 积分接口示例',
          paragraphs: [
            '返回 pandas DataFrame，列名与 <code>data.fields</code> 一致。日期参数格式 <code>YYYYMMDD</code>。',
          ],
          codePy: `import tinyshare as ts

ts.set_token("your_token")
pro = ts.pro_api()

# A 股日线（单日）
df = pro.daily(trade_date="20260105", limit=5)
print(df)

# 指定股票 + 区间
df = pro.daily(
    ts_code="600000.SH",
    start_date="20260101",
    end_date="20260105",
)
print(df)`,
        },
        {
          title: '3. 独立权限示例',
          paragraphs: [
            '实时、分钟、资讯等接口同样在 <code>pro</code> 上调用；港股、美股请使用对应市场的代码格式。',
          ],
          codePy: `import tinyshare as ts

ts.set_token("your_token")
pro = ts.pro_api()

# A 股实时
df = pro.rt_k(ts_code="600000.SH")
print(df)

# 港股（代码带 .HK）
df = pro.hk_daily(ts_code="00001.HK", limit=5)
print(df)

# 美股
df = pro.rt_us_k(ts_code="AAPL,TSLA")
print(df)

# 美股指数（多个代码逗号分隔）
df = pro.rt_us_idx_k(ts_code="SPX,DJI,IXIC,NDX")
print(df)`,
        },
        {
          title: '4. 通用参数',
          paragraphs: [
            '与 HTTP <code>params</code> 一致，常用项：',
          ],
          table: {
            headers: ['参数', '说明'],
            rows: [
              ['<code>limit</code>', '返回条数上限'],
              ['<code>offset</code>', '跳过前 N 条，分页'],
              ['<code>fields</code>', '只返回指定列，逗号分隔'],
              ['<code>ts_code</code>', 'A 股如 600000.SH；港股 00001.HK；美股 AAPL（支持逗号、通配 *）'],
            ],
          },
        },
        {
          title: '5. 权限与试调',
          paragraphs: [
            '不确定可调哪些接口时，使用「有效期与权限查询」或 SDK 查询 <code>user</code>。',
            '各接口详情页「调用示例」可切换 HTTP / HTTPS / Python；也可在「积分 / 独立权限 → 自定义调用」里试 <code>api_name</code>。',
          ],
          codePy: `df = pro.user()
print(df)`,
          link: { id: 'user', text: '有效期与权限查询说明' },
        },
      ],
    },
    {
      id: 'http',
      label: 'HTTP',
      sections: [
        {
          title: '1. 统一入口',
          paragraphs: [
            '基址 <code>http://ts.mintree.site:9091</code>（下文 <code>${PUBLIC_BASE}</code> 即该地址）。',
            '需要通过 <strong>HTTPS</strong> 方式调用，请联系客服获取专属接入地址；路径与 JSON 体与 HTTP 相同，可在各接口「调用示例」中切换 <strong>HTTPS</strong> 标签查看写法。',
            '<code>POST /api</code>：JSON 里写 <code>api_name</code>、<code>params</code> 与 <code>auth_code</code>。',
            '也可 <code>POST /api/{接口名}</code>：body 可省略 <code>api_name</code>，仍须带 <code>auth_code</code> 与 <code>params</code>。',
          ],
          codeHttp: `# POST /api（body 带 api_name）
curl -s -X POST "${'${PUBLIC_BASE}'}/api" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "api_name": "daily",
    "auth_code": "your_token",
    "params": {"ts_code": "600000.SH", "trade_date": "20260105", "limit": 5}
  }'

# POST /api/{接口名}
curl -s -X POST "${'${PUBLIC_BASE}'}/api/daily" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "auth_code": "your_token",
    "params": {"trade_date": "20260105", "limit": 5}
  }'

# 独立权限接口示例
curl -s -X POST "${'${PUBLIC_BASE}'}/api" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "api_name": "hk_daily",
    "auth_code": "your_token",
    "params": {"ts_code": "00001.HK", "limit": 5}
  }'`,
        },
        {
          title: '2. 参数写法',
          paragraphs: [
            '过滤条件统一放在 <code>params</code> 里，也可以用 SDK 风格的顶层字段。分页三个参数：',
          ],
          table: {
            headers: ['参数', '位置', '说明'],
            rows: [
              ['<code>limit</code>', 'params', '返回条数上限，服务端另有 max_limit'],
              ['<code>offset</code>', 'params', '跳过前 N 条'],
              ['<code>fields</code>', '顶层或 params', '只返回指定字段，逗号分隔'],
            ],
          },
        },
        {
          title: '3. 错误响应',
          paragraphs: [
            '成功时 <code>code</code> 为 0。常见失败与含义：',
          ],
          table: {
            headers: ['HTTP', 'code', '含义与处理'],
            rows: [
              ['400', '0 以外的业务码', '参数不合法或接口名不正确'],
              ['401', '0 以外的业务码', '授权码无效 / 已停用 / 不适用于这条产品线；数据类接口在 Key <strong>已过期</strong>或积分<strong>全局日额度</strong>用尽时亦返回 401（<code>user</code> / <code>day_call</code> 除外，见下）'],
              ['403', '0 以外的业务码', '该接口未授权给这个 Key，或今日额度已用完，或该接口权限已过期'],
              ['429', '0 以外的业务码', '超出分钟调用频次限制；<code>msg</code> 含频次要求（见「调用频次限制」）'],
              ['500', '0 以外的业务码', '服务暂时不可用，请稍后重试'],
            ],
          },
          paragraphs2: [
            '响应里始终带 <code>request_id</code>，报障时请一并提供。',
            '分钟调用频次细则见 <a href="#rate-limit">调用频次限制</a>。',
          ],
          link: { id: 'rate-limit', text: '调用频次限制' },
        },
        {
          title: '4. 查可用接口与有效期',
          paragraphs: [
            '不确定自己有哪些权限时，先查一下：',
            'Key <strong>已过期</strong>或当日总次数用尽后，仍可调用 <code>user</code>（及 <code>day_call</code>）查看 Key 与各独立权限的有效期与状态；其它数据接口仍按 401/403 拒绝。',
          ],
          codeHttp: `curl -s -X POST "${'${PUBLIC_BASE}'}/api" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "api_name": "user",
    "auth_code": "your_token",
    "params": { "auth_code": "your_token" }
  }'

# 接口目录（名称、分组、默认字段）
curl -s "${'${PUBLIC_BASE}'}/api/catalog"`,
          link: { id: 'user', text: '有效期查询字段说明' },
        },
      ],
    },
  ],
});