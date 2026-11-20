/**
 * 独立权限自定义试调（手工维护）
 */
API_CONFIG.push({
  id: 'mini-playground',
  title: '独立权限自定义调用',
  subtitle: '任意 api_name',
  description:
    '填写独立权限目录中的 <code>api_name</code> 与 <code>params</code>，在线发起 <code>POST /api</code>。左侧授权码、写法与积分自定义调用相同；查已开通接口见「有效期与权限查询」。',
  guideOnly: true,
  liveQueryPanel: { type: 'custom-playground', buttonLabel: '发起调用' },
  customPlayground: {
    defaultApi: 'rt_k',
    defaultParams: { limit: 5 },
    samples: [
      'rt_k',
      'rt_min',
      'hk_daily',
      'hk_list',
      'us_daily',
      'stk_mins',
      'stk_mins_v2',
      'news',
      'user',
    ],
  },
  sections: [
    {
      title: '说明',
      paragraphs: [
        '使用统一入口 <code>POST /api</code>，在 body 中填写 <code>api_name</code>、<code>params</code> 与 <code>auth_code</code>。',
        '各接口参数见左侧对应文档页；基础列表可只传 <code>limit</code> / <code>offset</code>。',
      ],
    },
  ],
});
