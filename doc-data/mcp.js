/**
 * MCP 配置说明（手工维护）
 */
API_CONFIG.push({
  id: 'mcp',
  title: 'MCP',
  description: '通过 MCP 协议让 AI 客户端直接查询 ttshare（与 HTTP 共用授权码）。',
  guideOnly: true,
  sections: [
    {
      title: '端点',
      paragraphs: [
        '统一 MCP 地址（Streamable HTTP，仅支持 <code>POST</code>）：',
      ],
      code: '${PUBLIC_BASE}/mcp?auth_code=YOUR_CODE',
      paragraphs2: [
        '将 <code>YOUR_CODE</code> 换成授权码；也可在工具参数 <code>auth_code</code> 中传入。',
        '具体可调用的接口与产品线以「<a href="#user">有效期与权限查询</a>」为准。',
      ],
    },
    {
      title: 'Cursor / Claude Desktop 配置示例',
      code: `{
  "mcpServers": {
    "ttshare": {
      "url": "http://ts.mintree.site:9091/mcp?auth_code=YOUR_CODE",
      "transport": "streamable-http"
    }
  }
}`,
    },
    {
      title: '工具',
      table: {
        headers: ['工具名', '说明'],
        rows: [
          ['query_ttshare', '按 api_name、params 查询数据'],
          ['get_api_hint', '查接口参数说明：api_name 精确或 keyword 模糊'],
          ['list_available_apis', '列出目录中的全部接口'],
        ],
      },
      paragraphs2: [
        '调用参数与 <code>POST /api</code> 一致：写 <code>api_name</code> 与 <code>params</code> 即可。',
      ],
    },
  ],
});
