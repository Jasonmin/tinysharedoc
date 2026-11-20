/**
 * Python SDK 调用（手工维护）
 */
API_CONFIG.push({
  id: 'python-api',
  title: 'Python 调用',
  description: '使用官方 tinyshare Python SDK（Tushare 风格 pro_api）调用积分接口与独立权限接口。',
  guideOnly: true,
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
        '各接口详情页也有 Python 片段；也可在「积分 / 独立权限 → 自定义调用」里试 <code>api_name</code>。',
      ],
      codePy: `df = pro.user()
print(df)`,
      link: { id: 'user', text: '有效期与权限查询说明' },
      paragraphs2: [
        '需要直接发 HTTP 时见「<a href="#http-api" class="welcome-quick-link">HTTP 调用</a>」。',
      ],
    },
  ],
});
