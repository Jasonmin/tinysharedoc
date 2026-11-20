/**
 * 积分接口自定义试调（手工维护）
 */
API_CONFIG.push({
  id: 'credit-playground',
  title: '积分接口自定义调用',
  subtitle: '任意 api_name',
  description:
    '填写积分目录中的 <code>api_name</code> 与 <code>params</code>，在线发起 <code>POST /api</code>。本站左侧仅列出少量示例页，其余积分接口在此试调即可。',
  guideOnly: true,
  liveQueryPanel: { type: 'custom-playground', buttonLabel: '发起调用' },
  customPlayground: {
    defaultApi: 'daily',
    defaultParams: { limit: 5 },
    samples: [
    'daily',
    'adj_factor',
    'stock_basic',
    'index_daily',
    'income',
    'balancesheet',
    'cashflow',
    'moneyflow',
    'fund_basic',
    'trade_cal',
    ],
  },
  sections: [
    {
      title: '用法',
      paragraphs: [
        '授权码填在左侧侧栏；下方 <code>api_name</code> 与 <code>params</code> 会保存到本浏览器。',
        '<code>params</code> 为 JSON 对象，键名与 HTTP 文档一致（如 <code>limit</code>、<code>trade_date</code>、<code>start_date</code> / <code>end_date</code>、<code>ts_code</code>、<code>fields</code>）。',
        '完整积分目录有 100+ 个接口，写法相同；可先在本站示例页（如 <a href="#daily">daily</a>）查看参数表。',
      ],
    },
  ],
});
