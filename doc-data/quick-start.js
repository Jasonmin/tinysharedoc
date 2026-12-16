/**
 * 快速开始（手工维护）
 */
API_CONFIG.push({
  id: 'quick-start',
  title: '快速开始',
  description: '安装 SDK、配置授权码、发起第一次查询。已拿到授权码的可直接跳到「调用示例」。',
  guideOnly: true,
  sections: [
    {
      title: '1. 两条产品线怎么选',
      paragraphs: [
        'HTTP / HTTPS 调用使用 <code>POST /api</code> 或 <code>POST /api/{接口名}</code>（默认 HTTP 基址 <code>http://ts.mintree.site:9091</code>，见「调用说明」；<strong>HTTPS</strong> 需联系客服）。授权范围见「有效期与权限查询」。',
      ],
      table: {
        headers: ['产品线', '授权方式', '适用'],
        rows: [
          ['积分接口', '按档位开通（档位与可调用范围以 Key 为准）', '批量历史数据、财务、行情'],
          ['独立权限', '按**单个接口**授权，每个接口可单独设每日上限与有效期', '实时行情、资讯、分钟线'],
        ],
      },
      paragraphs2: [
        '不确定能调用哪些接口时，打开「有效期与权限查询」。',
      ],
    },
    {
      title: '2. 文档站自助试用',
      paragraphs: [
        '左侧栏可<strong>领取独立权限试用码</strong>（不含积分接口，可先体验再购买）。规则：',
      ],
      table: {
        headers: ['项', '说明'],
        rows: [
          ['每日次数', '30 次（自然日 0 点重置当日次数）'],
          ['有效期', '24 小时（<strong>首次调用数据接口</strong>后开始计时）'],
          ['权限', '仅独立权限（不含积分接口）'],
          ['防刷', '同一公网 IP 或同一浏览器 30 天内仅可领 1 次'],
        ],
      },
      paragraphs2: [
        '领取后授权码会自动填入左侧；建议打开「有效期与权限查询」核对权限与到期时间。购买积分或续费可加售后微信 <strong>Aimuen2</strong>（首页与左侧可一键复制）。',
      ],
    },
    {
      title: '3. 安装 SDK',
      paragraphs: [
        '使用下面的命令安装或升级 Python SDK。',
        '获取授权码后填入左侧栏，再打开「有效期与权限查询」核对权限。',
      ],
      codePy: `pip install tinyshare --extra-index-url https://tinysharedoc.pages.dev/simple/ -U`,
    },
    {
      title: '4. 用 tinyshare SDK 调用',
      paragraphs: [
        '把 <code>your_token</code> 换成你的授权码即可，<strong>不需要</strong>再配置服务器地址。',
        '积分目录较大，示例见「积分接口 → 自定义调用」；独立权限见「独立权限接口 → 自定义调用」。均可手填 <code>api_name</code> 与 <code>params</code> 试调。',
      ],
      codePy: `import tinyshare as ts

ts.set_token("your_token")
pro = ts.pro_api()

# 积分接口（示例）
df = pro.daily(trade_date="20260105")
print(df)

# 独立权限接口
df = pro.hk_daily(ts_code="00001.HK")
print(df)`,
    },
    {
      title: '5. 参数与分页',
      paragraphs: [
        '日期一般是 <code>YYYYMMDD</code>。三个通用参数：',
      ],
      table: {
        headers: ['参数', '说明'],
        rows: [
          ['<code>limit</code>', '返回条数上限，受服务端 <code>max_limit</code> 约束'],
          ['<code>offset</code>', '跳过前 N 条，与 <code>limit</code> 配合翻页'],
          ['<code>fields</code>', '只返回指定字段，逗号分隔；不传返回目录默认字段'],
        ],
      },
      paragraphs2: [
        '不传日期也不传 <code>ts_code</code> 时，日线类接口只返回<strong>最新一个交易日</strong>。要跨日请传 <code>trade_date</code> 或 <code>start_date</code> / <code>end_date</code>。',
      ],
    },
    {
      title: '6. 查询有效期与可用接口',
      paragraphs: [
        '左侧填好授权码后，打开菜单「有效期与权限查询」即可看到：积分档位、激活与到期时间、剩余天数、可访问的产品线，以及**每个已单独授权的接口及其到期时间**。',
        '也可以用独立权限 <code>user</code> 接口查询（见「有效期与权限查询」）。',
      ],
      codeHttp: `curl -s -X POST "${'${PUBLIC_BASE}'}/api" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "api_name": "user",
    "auth_code": "your_token",
    "params": { "auth_code": "your_token" }
  }'`,
      link: { id: 'user', text: '查看有效期查询文档' },
    },
    {
      title: '7. 返回结构',
      paragraphs: [
        '所有接口统一返回 <code>data.fields</code> + <code>data.items</code>（二维数组），与常见行情 SDK 的表格结构一致：',
      ],
      code: `{
  "request_id": "…",
  "code": 0,
  "msg": "",
  "data": {
    "count": 2,
    "fields": ["ts_code", "trade_date", "close"],
    "items": [
      ["600000.SH", "20260105", 11.56],
      ["000001.SZ", "20260105", 11.64]
    ],
    "has_more": false
  }
}`,
      paragraphs2: [
        '<code>code</code> 为 0 表示成功；其余为错误码，具体原因见 <code>msg</code>。分页时看 <code>has_more</code>。',
        '调用过密返回 429，频次规则见「调用频次限制」。',
      ],
      link: { id: 'rate-limit', text: '调用频次限制' },
    },
  ],
});