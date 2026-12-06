/**
 * 调用频次限制（手工维护）
 */
API_CONFIG.push({
  id: 'rate-limit',
  title: '调用频次限制',
  description: '分钟级调用频次限制、429 错误含义，以及积分与独立权限是否共用合计额度。',
  guideOnly: true,
  sections: [
    {
      title: '1. 两套分钟频次限制同时生效',
      paragraphs: [
        '每次请求都会先校验授权，再检查<strong>单接口</strong>与（仅积分线）<strong>合计</strong>两套分钟频次限制。超出限制返回 HTTP <strong>429</strong>，JSON 里 <code>code</code> 非 0，<code>msg</code> 会写明触发了哪条规则及<strong>频次要求</strong>（具体次数以下方表格为准）。',
      ],
    },
    {
      title: '2. 积分接口（按档位授权）',
      table: {
        headers: ['维度', '默认频次', '说明'],
        rows: [
          ['单接口', '<strong>120 次/分钟</strong>', '同一授权码、同一接口名；账户类接口为 <strong>5 次/分钟</strong>'],
          ['积分接口合计', '<strong>200 次/分钟</strong>', '同一授权码下<strong>仅积分接口</strong>加总（2000–10000 积分档）'],
          ['积分接口合计', '<strong>240 次/分钟</strong>', '15000 积分档'],
        ],
      },
      paragraphs2: [
        '若后台为 Key 单独配置了 <code>rate_limit_per_minute</code>，或与全局配置叠加时，取<strong>更严</strong>的一档，不会放宽。',
        '示例：接口 <code>daily</code>、<code>adj_factor</code> 各自最多 120 次/分钟，且两者（及所有其它积分接口）在同一分钟内合计不超过 200（或 240）。',
      ],
    },
    {
      title: '3. 独立权限接口（按接口授权）',
      table: {
        headers: ['接口类型', '单接口默认频次', '是否计入积分 200/240 合计'],
        rows: [
          ['普通接口', '<strong>100 次/分钟</strong>', '<strong>否</strong>'],
          ['实时行情 <code>rt_*</code>、<code>bid_*</code>', '<strong>60 次/分钟</strong>', '<strong>否</strong>'],
          ['实时分钟 <code>rt_min</code>、<code>rt_hk_min</code> 等', '<strong>60 次/分钟</strong>', '<strong>否</strong>'],
          ['账户类', '<strong>5 次/分钟</strong>', '<strong>否</strong>'],
        ],
      },
      paragraphs2: [
        '独立权限只受<strong>本接口</strong>分钟频次约束，<strong>不占用</strong>积分线的 200/240 合计桶。可同时高频调用 <code>rt_k</code> 与低频调用积分接口，互不影响合计统计。',
        '独立权限另有<strong>每日次数</strong>上限（后台按接口配置），用尽返回 403，与 429 分钟频次限制不同。',
      ],
    },
    {
      title: '4. HTTP 429 响应说明',
      paragraphs: [
        '常见 <code>msg</code> 形态：',
      ],
      code: `{
  "request_id": "…",
  "code": 429,
  "msg": "请求过于频繁，已超过本接口每分钟限额，请稍后重试。频次要求：接口 adj_factor 不超过 120 次/分钟（积分接口单接口 120 次/分钟）；本授权码积分接口合计不超过 200 次/分钟（与积分档总限额、授权码自定义值取最严）",
  "data": null
}`,
      paragraphs2: [
        '独立权限接口超限时，<code>msg</code> 中会说明「<strong>独立权限调用不计入积分接口合计限额</strong>」，且不会出现 200/240 合计那条。',
        '批量拉数时请控制并发与重试间隔；遇 429 应退避 1 分钟再试，而不是提高 <code>limit</code>。',
      ],
      link: { id: 'http-api', text: 'HTTP 调用与错误码表' },
    },
    {
      title: '5. 与 401 / 403 的区别',
      table: {
        headers: ['HTTP', '典型原因'],
        rows: [
          ['401', '授权码无效、停用、不适用于当前产品线；数据类接口在 Key 已过期或积分全局日额度用完时亦 401（账户类 <code>user</code> / <code>day_call</code> 可继续查有效期）'],
          ['403', '接口未开通、独立权限今日次数用完、同时在线 IP 已满、接口权限已过期'],
          ['429', '分钟内调用过密（见上文频次表）'],
        ],
      },
    },
  ],
});