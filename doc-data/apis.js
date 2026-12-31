/**
 * 接口文档（由 scripts/gen-doc.js 生成，勿手工修改）
 * 共 265 个接口。
 */
API_CONFIG.push({
  "id": "daily",
  "title": "A股日线",
  "subtitle": "daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "daily",
  "description": "日线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "weekly",
  "title": "A股周线",
  "subtitle": "weekly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "weekly",
  "description": "周线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.weekly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"weekly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "monthly",
  "title": "A股月线",
  "subtitle": "monthly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "monthly",
  "description": "月线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.monthly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"monthly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "daily_basic",
  "title": "每日指标",
  "subtitle": "daily_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "daily_basic",
  "description": "每日指标。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.daily_basic(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"daily_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "adj_factor",
  "title": "复权因子",
  "subtitle": "adj_factor",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "adj_factor",
  "description": "复权因子。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.adj_factor(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"adj_factor\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_factor_pro",
  "title": "技术面因子(专业)",
  "subtitle": "stk_factor_pro",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_factor_pro",
  "description": "股票专业因子。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "复权 + 技术指标，体积大"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_factor_pro(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_factor_pro\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_weekly_monthly",
  "title": "股票周/月线行情",
  "subtitle": "stk_weekly_monthly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_weekly_monthly",
  "description": "周月线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date, freq",
    "account": "否",
    "note": "freq 必填 week/month；单页上限6000"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_weekly_monthly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_weekly_monthly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "limit_list_d",
  "title": "涨跌停列表",
  "subtitle": "limit_list_d",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "limit_list_d",
  "description": "涨跌停列表。 字段数 18。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, limit",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.limit_list_d(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"limit_list_d\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "daily_info",
  "title": "市场交易统计",
  "subtitle": "daily_info",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "daily_info",
  "description": "每日信息。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.daily_info(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"daily_info\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "sz_daily_info",
  "title": "深圳市场统计",
  "subtitle": "sz_daily_info",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sz_daily_info",
  "description": "深市每日信息。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sz_daily_info(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sz_daily_info\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bak_daily",
  "title": "备用行情",
  "subtitle": "bak_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bak_daily",
  "description": "备用日线。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bak_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bak_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "block_trade",
  "title": "大宗交易",
  "subtitle": "block_trade",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "block_trade",
  "description": "大宗交易。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, row_key",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.block_trade(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"block_trade\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "limit_step",
  "title": "涨停连板",
  "subtitle": "limit_step",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "limit_step",
  "description": "涨停梯队。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.limit_step(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"limit_step\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_limit",
  "title": "每日涨跌停价格",
  "subtitle": "stk_limit",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_limit",
  "description": "涨跌停价。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 8000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_limit(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_limit\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "suspend_d",
  "title": "每日停复牌",
  "subtitle": "suspend_d",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "suspend_d",
  "description": "每日停复牌。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date, suspend_type",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.suspend_d(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"suspend_d\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "namechange",
  "title": "股票名称变更",
  "subtitle": "namechange",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "namechange",
  "description": "股票曾用名。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "start_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, start_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.namechange(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"namechange\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stock_basic",
  "title": "股票列表",
  "subtitle": "stock_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stock_basic",
  "description": "获取基础信息数据，包括股票代码、名称、上市日期等。积分接口，POST /api。限量：单次最多约 6000 行（全市场 A 股）",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "required": false,
      "desc": "TS 股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "required": false,
      "desc": "名称"
    },
    {
      "name": "market",
      "type": "string",
      "required": false,
      "desc": "市场类别（主板/创业板/科创板/CDR/北交所）"
    },
    {
      "name": "list_status",
      "type": "string",
      "required": false,
      "desc": "上市状态：L 上市、D 退市、P 暂停、G 未交易、UN 未上市；默认 L"
    },
    {
      "name": "exchange",
      "type": "string",
      "required": false,
      "desc": "交易所：SSE / SZSE / BSE"
    },
    {
      "name": "is_hs",
      "type": "string",
      "required": false,
      "desc": "沪深港通：N 否、H 沪股通、S 深股通"
    },
    {
      "name": "limit",
      "type": "int",
      "required": false,
      "desc": "返回条数上限"
    },
    {
      "name": "offset",
      "type": "int",
      "required": false,
      "desc": "跳过前 N 条，与 limit 分页"
    },
    {
      "name": "fields",
      "type": "string",
      "required": false,
      "desc": "返回字段，逗号分隔"
    }
  ],
  "exampleParams": {
    "list_status": "L"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stock_basic(exchange='', list_status='L', fields='ts_code,symbol,name,area,industry,list_date')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stock_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"list_status\":\"L\"}\n  }'",
  "hideReturnFields": true,
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "defaultShow": true,
      "desc": "TS 代码"
    },
    {
      "name": "symbol",
      "type": "string",
      "defaultShow": true,
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "defaultShow": true,
      "desc": "股票名称"
    },
    {
      "name": "area",
      "type": "string",
      "defaultShow": true,
      "desc": "地域"
    },
    {
      "name": "industry",
      "type": "string",
      "defaultShow": true,
      "desc": "所属行业"
    },
    {
      "name": "fullname",
      "type": "string",
      "defaultShow": false,
      "desc": "股票全称"
    },
    {
      "name": "market",
      "type": "string",
      "defaultShow": true,
      "desc": "市场类型"
    },
    {
      "name": "list_status",
      "type": "string",
      "defaultShow": false,
      "desc": "上市状态"
    },
    {
      "name": "list_date",
      "type": "string",
      "defaultShow": true,
      "desc": "上市日期"
    },
    {
      "name": "delist_date",
      "type": "string",
      "defaultShow": false,
      "desc": "退市日期"
    },
    {
      "name": "is_hs",
      "type": "string",
      "defaultShow": false,
      "desc": "是否沪深港通标的"
    },
    {
      "name": "act_name",
      "type": "string",
      "defaultShow": true,
      "desc": "实控人名称"
    },
    {
      "name": "act_ent_type",
      "type": "string",
      "defaultShow": true,
      "desc": "实控人企业性质"
    }
  ],
  "returnExample": "    ts_code     symbol     name     area industry    list_date\n0     000001.SZ  000001  平安银行   深圳       银行  19910403"
});

API_CONFIG.push({
  "id": "stock_company",
  "title": "上市公司基本信息",
  "subtitle": "stock_company",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stock_company",
  "description": "上市公司基本信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stock_company(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stock_company\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "trade_cal",
  "title": "交易日历",
  "subtitle": "trade_cal",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "trade_cal",
  "description": "交易日历。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "cal_date",
    "codeField": "exchange",
    "keyFields": "exchange, cal_date",
    "account": "否",
    "note": "未传 exchange 默认 SSE"
  },
  "params": [
    {
      "name": "exchange",
      "type": "string",
      "desc": "交易所：SSE 上交所 / SZSE 深交所 / HKEX 港交所"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "exchange": "SSE",
    "start_date": "20240101",
    "end_date": "20241231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.trade_cal(\n    exchange=\"SSE\",\n    start_date=\"20261230\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"trade_cal\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"exchange\":\"SSE\",\"start_date\":\"20240101\",\"end_date\":\"20241231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hs_const",
  "title": "沪深股通成分",
  "subtitle": "hs_const",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hs_const",
  "description": "沪深港通成分。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "in_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, hs_type, in_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hs_const(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hs_const\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_basic",
  "title": "指数基本信息",
  "subtitle": "index_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_basic",
  "description": "指数基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 8000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_classify",
  "title": "申万行业分类",
  "subtitle": "index_classify",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_classify",
  "description": "指数分类。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "index_code",
    "keyFields": "index_code, industry_name, level",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_classify(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_classify\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_basic",
  "title": "基金列表",
  "subtitle": "fund_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_basic",
  "description": "基金基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 15000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "etf_basic",
  "title": "ETF 列表",
  "subtitle": "etf_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_basic",
  "description": "ETF 基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_basic",
  "title": "可转债基本信息",
  "subtitle": "cb_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_basic",
  "description": "可转债基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_basic",
  "title": "期货合约信息",
  "subtitle": "fut_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_basic",
  "description": "期货合约基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code, list_status",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "opt_basic",
  "title": "期权合约信息",
  "subtitle": "opt_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "opt_basic",
  "description": "期权基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.opt_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"opt_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow",
  "title": "个股资金流向",
  "subtitle": "moneyflow",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow",
  "description": "个股资金流向。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ccass_hold_detail",
  "title": "沪深港通持股明细",
  "subtitle": "ccass_hold_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ccass_hold_detail",
  "description": "沪深港通持股明细。积分接口，POST /api。物理 尚未建表，策略里默认未开通",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, col_participant_code",
    "account": "否",
    "note": "物理 尚未建表，策略里默认未开通"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ccass_hold_detail(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ccass_hold_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_dc",
  "title": "",
  "subtitle": "moneyflow_dc",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_dc",
  "description": "积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_dc(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_dc\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_hsgt",
  "title": "沪深港通资金流向",
  "subtitle": "moneyflow_hsgt",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_hsgt",
  "description": "沪深港通资金流向。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "-",
    "keyFields": "trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_hsgt(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_hsgt\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "margin",
  "title": "融资融券汇总",
  "subtitle": "margin",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "margin",
  "description": "融资融券汇总。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "-",
    "keyFields": "exchange_id, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.margin(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"margin\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "margin_secs",
  "title": "融资融券标的",
  "subtitle": "margin_secs",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "margin_secs",
  "description": "融资融券标的。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.margin_secs(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"margin_secs\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "margin_detail",
  "title": "融资融券明细",
  "subtitle": "margin_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "margin_detail",
  "description": "融资融券交易明细。 字段数 11。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.margin_detail(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"margin_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "top_list",
  "title": "龙虎榜每日明细",
  "subtitle": "top_list",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "top_list",
  "description": "龙虎榜每日明细。 字段数 15。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, reason",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.top_list(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"top_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "top_inst",
  "title": "龙虎榜机构成交明细",
  "subtitle": "top_inst",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "top_inst",
  "description": "龙虎榜机构席位。 字段数 10。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, exalter, side",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.top_inst(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"top_inst\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "limit_list_ths",
  "title": "同花顺涨跌停榜单",
  "subtitle": "limit_list_ths",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "limit_list_ths",
  "description": "同花顺涨跌停。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, limit_type",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.limit_list_ths(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"limit_list_ths\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ggt_daily",
  "title": "港股通每日成交",
  "subtitle": "ggt_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ggt_daily",
  "description": "港股通每日成交。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "-",
    "keyFields": "trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ggt_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ggt_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ggt_top10",
  "title": "港股通十大成交",
  "subtitle": "ggt_top10",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ggt_top10",
  "description": "港股通十大成交股。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, market_type",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ggt_top10(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ggt_top10\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hsgt_top10",
  "title": "沪深股通十大成交",
  "subtitle": "hsgt_top10",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hsgt_top10",
  "description": "沪深股通十大成交。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, market_type",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hsgt_top10(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hsgt_top10\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_holdertrade",
  "title": "股东增减持",
  "subtitle": "stk_holdertrade",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_holdertrade",
  "description": "股东增减持。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ann_date, ts_code, row_key",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_holdertrade(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_holdertrade\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "share_float",
  "title": "限售股解禁",
  "subtitle": "share_float",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "share_float",
  "description": "限售股解禁。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, row_key",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.share_float(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"share_float\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "pledge_stat",
  "title": "股权质押统计",
  "subtitle": "pledge_stat",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "pledge_stat",
  "description": "股权质押统计。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "end_date",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "end_date": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.pledge_stat(\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"pledge_stat\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"end_date\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "pledge_detail",
  "title": "股权质押明细",
  "subtitle": "pledge_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "pledge_detail",
  "description": "股权质押明细。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, holder_name",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.pledge_detail(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"pledge_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "repurchase",
  "title": "股票回购",
  "subtitle": "repurchase",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "repurchase",
  "description": "股票回购。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date, proc",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.repurchase(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"repurchase\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dividend",
  "title": "分红送股",
  "subtitle": "dividend",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dividend",
  "description": "分红送股。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, div_proc, ann_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dividend(\n    ts_code=\"600000.SH\",\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dividend\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_holdernumber",
  "title": "股东户数",
  "subtitle": "stk_holdernumber",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_holdernumber",
  "description": "股东户数。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_holdernumber(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_holdernumber\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "top10_holders",
  "title": "前十大股东",
  "subtitle": "top10_holders",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "top10_holders",
  "description": "十大股东。 字段数 9。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date, holder_name",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.top10_holders(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"top10_holders\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "top10_floatholders",
  "title": "前十大流通股东",
  "subtitle": "top10_floatholders",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "top10_floatholders",
  "description": "十大流通股东。 字段数 9。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date, holder_name",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.top10_floatholders(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"top10_floatholders\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_holding",
  "title": "期货持仓明细",
  "subtitle": "fut_holding",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_holding",
  "description": "期货持仓。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "symbol",
    "keyFields": "trade_date, symbol, broker",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_holding(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_holding\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_managers",
  "title": "上市公司管理层",
  "subtitle": "stk_managers",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_managers",
  "description": "高管持股。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, name",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_managers(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_managers\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_rewards",
  "title": "管理层薪酬和持股",
  "subtitle": "stk_rewards",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_rewards",
  "description": "股权激励。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, name",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "必填。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 4000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_rewards(\n    ts_code=\"600519.SH\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_rewards\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stock_st",
  "title": "ST 股票列表",
  "subtitle": "stock_st",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stock_st",
  "description": "ST 标记。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stock_st(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stock_st\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "sw_daily",
  "title": "申万行业日线",
  "subtitle": "sw_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sw_daily",
  "description": "申万行业日线。 字段数 15。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sw_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sw_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ths_daily",
  "title": "同花顺板块日线",
  "subtitle": "ths_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ths_daily",
  "description": "同花顺日线。 字段数 14。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ths_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ths_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ths_index",
  "title": "同花顺板块指数",
  "subtitle": "ths_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ths_index",
  "description": "同花顺指数。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ths_index(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ths_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ths_member",
  "title": "同花顺板块成分",
  "subtitle": "ths_member",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ths_member",
  "description": "同花顺板块成分。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code, con_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ths_member(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ths_member\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cyq_perf",
  "title": "每日筹码及胜率",
  "subtitle": "cyq_perf",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cyq_perf",
  "description": "筹码分布表现。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cyq_perf(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cyq_perf\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cyq_chips",
  "title": "每日筹码分布",
  "subtitle": "cyq_chips",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cyq_chips",
  "description": "筹码分布。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date, price",
    "account": "否",
    "note": "全市场耗时长"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "必填。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cyq_chips(\n    ts_code=\"600519.SH\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cyq_chips\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_member",
  "title": "",
  "subtitle": "dc_member",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_member",
  "description": "同步后仅保留最近 30 天。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, con_code",
    "account": "否",
    "note": "滚动窗口表"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 8000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_member(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_member\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_daily",
  "title": "",
  "subtitle": "dc_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_daily",
  "description": "字段数 13。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 2000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "etf_sh_cons",
  "title": "上交所 ETF 成分",
  "subtitle": "etf_sh_cons",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_sh_cons",
  "description": "上交所 ETF 成分。 同步后仅保留最近 30 天。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, con_code, trade_date",
    "account": "否",
    "note": "滚动窗口表；单页上限3000条"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_sh_cons(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_sh_cons\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "etf_sz_cons",
  "title": "深交所 ETF 成分",
  "subtitle": "etf_sz_cons",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_sz_cons",
  "description": "深交所 ETF 成分。 同步后仅保留最近 30 天。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, con_code, trade_date",
    "account": "否",
    "note": "滚动窗口表；单页上限3000条"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_sz_cons(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_sz_cons\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "tdx_member",
  "title": "通达信板块成分",
  "subtitle": "tdx_member",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "tdx_member",
  "description": "通达信板块成分。 同步后仅保留最近 30 天。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, con_code, trade_date",
    "account": "否",
    "note": "滚动窗口表"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.tdx_member(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"tdx_member\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "income",
  "title": "利润表",
  "subtitle": "income",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "income",
  "description": "利润表。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, ann_date",
    "account": "否",
    "note": "按报告期整体拉取"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "period",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD，如 20240630（优先于 start_date/end_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。报告期开始，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。报告期结束，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH",
    "period": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.income(\n    ts_code=\"600519.SH\",\n    period=\"20260630\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"income\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\",\"period\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "balancesheet",
  "title": "资产负债表",
  "subtitle": "balancesheet",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "balancesheet",
  "description": "资产负债表。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, ann_date",
    "account": "否",
    "note": "按报告期整体拉取"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "period",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD，如 20240630（优先于 start_date/end_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。报告期开始，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。报告期结束，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH",
    "period": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.balancesheet(\n    ts_code=\"600519.SH\",\n    period=\"20260630\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"balancesheet\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\",\"period\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cashflow",
  "title": "现金流量表",
  "subtitle": "cashflow",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cashflow",
  "description": "现金流量表。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, ann_date",
    "account": "否",
    "note": "按报告期整体拉取"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "period",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD，如 20240630（优先于 start_date/end_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。报告期开始，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。报告期结束，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH",
    "period": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cashflow(\n    ts_code=\"600519.SH\",\n    period=\"20260630\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cashflow\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\",\"period\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_indicator",
  "title": "财务指标",
  "subtitle": "fina_indicator",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_indicator",
  "description": "财务指标。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "按报告期整体拉取"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "period",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD，如 20240630（优先于 start_date/end_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。报告期开始，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。报告期结束，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH",
    "period": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_indicator(\n    ts_code=\"600519.SH\",\n    period=\"20260630\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_indicator\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\",\"period\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_mainbz",
  "title": "主营业务构成",
  "subtitle": "fina_mainbz",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_mainbz",
  "description": "主营业务构成。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, bz_item",
    "account": "否",
    "note": "按报告期整体拉取，type=P/D/I"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "period",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD，如 20240630（优先于 start_date/end_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。报告期开始，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。报告期结束，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH",
    "period": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_mainbz(\n    ts_code=\"600519.SH\",\n    period=\"20260630\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_mainbz\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\",\"period\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_audit",
  "title": "财务审计意见",
  "subtitle": "fina_audit",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_audit",
  "description": "财务审计意见。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_audit(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_audit\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "forecast",
  "title": "业绩预告",
  "subtitle": "forecast",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "forecast",
  "description": "业绩预告。 字段数 12。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.forecast(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"forecast\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "disclosure_date",
  "title": "财报披露计划",
  "subtitle": "disclosure_date",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "disclosure_date",
  "description": "财报披露日期。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.disclosure_date(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"disclosure_date\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_daily",
  "title": "基金日线",
  "subtitle": "fund_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_daily",
  "description": "基金日线行情。 字段数 11。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_nav",
  "title": "基金净值",
  "subtitle": "fund_nav",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_nav",
  "description": "基金净值。 字段数 9。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "nav_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, nav_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "nav_date",
      "type": "string",
      "desc": "净值日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "nav_date": "20260828"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_nav(\n    nav_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_nav\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"nav_date\":\"20260828\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_share",
  "title": "基金规模",
  "subtitle": "fund_share",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_share",
  "description": "基金份额。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_share(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_share\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_adj",
  "title": "基金复权因子",
  "subtitle": "fund_adj",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_adj",
  "description": "基金复权因子。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_adj(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_adj\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_portfolio",
  "title": "基金持仓",
  "subtitle": "fund_portfolio",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_portfolio",
  "description": "基金持仓。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date, symbol",
    "account": "否",
    "note": "按公告日拉取"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_portfolio(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_portfolio\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_daily",
  "title": "指数日线",
  "subtitle": "index_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_daily",
  "description": "指数日线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 8000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_weekly",
  "title": "指数周线",
  "subtitle": "index_weekly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_weekly",
  "description": "指数周线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_weekly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_weekly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_monthly",
  "title": "指数月线",
  "subtitle": "index_monthly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_monthly",
  "description": "指数月线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_monthly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_monthly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_global",
  "title": "国际指数",
  "subtitle": "index_global",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_global",
  "description": "全球指数行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_global(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_global\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_weight",
  "title": "指数成分和权重",
  "subtitle": "index_weight",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_weight",
  "description": "指数成分和权重。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "index_code",
    "keyFields": "index_code, con_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_weight(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_weight\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ci_daily",
  "title": "中信行业指数日线",
  "subtitle": "ci_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ci_daily",
  "description": "中证指数日线。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ci_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ci_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_daily",
  "title": "期货日线",
  "subtitle": "fut_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_daily",
  "description": "期货日线行情。 字段数 15。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_settle",
  "title": "期货结算参数",
  "subtitle": "fut_settle",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_settle",
  "description": "期货结算参数。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_settle(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_settle\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "opt_daily",
  "title": "期权日线",
  "subtitle": "opt_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "opt_daily",
  "description": "期权日线行情。 字段数 13。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.opt_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"opt_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_factor_pro",
  "title": "基金技术因子",
  "subtitle": "fund_factor_pro",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_factor_pro",
  "description": "基金专业因子。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_factor_pro(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_factor_pro\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_daily",
  "title": "可转债日线",
  "subtitle": "cb_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_daily",
  "description": "可转债日线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "repo_daily",
  "title": "债券回购日线",
  "subtitle": "repo_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "repo_daily",
  "description": "债券回购日行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.repo_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"repo_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fx_daily",
  "title": "外汇日线",
  "subtitle": "fx_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fx_daily",
  "description": "外汇日线行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fx_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fx_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "sge_daily",
  "title": "上海黄金交易所日线",
  "subtitle": "sge_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sge_daily",
  "description": "上金所日行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sge_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sge_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "new_share",
  "title": "IPO 新股列表",
  "subtitle": "new_share",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "new_share",
  "description": "新股上市。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "ipo_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ipo_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 2000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.new_share(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"new_share\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "report_rc",
  "title": "券商盈利预测",
  "subtitle": "report_rc",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "report_rc",
  "description": "研究报告。 字段数 23。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "report_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, report_date, org_name, quarter",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "report_date",
      "type": "string",
      "desc": "报告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 5000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "report_date": "20260828"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.report_rc(\n    report_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"report_rc\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"report_date\":\"20260828\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "shibor",
  "title": "Shibor 拆借利率",
  "subtitle": "shibor",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "shibor",
  "description": "上海银行间同业拆借利率。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "-",
    "keyFields": "date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.shibor(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"shibor\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "shibor_lpr",
  "title": "LPR 报价",
  "subtitle": "shibor_lpr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "shibor_lpr",
  "description": "LPR 贷款市场报价利率。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "-",
    "keyFields": "date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.shibor_lpr(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"shibor_lpr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hibor",
  "title": "Hibor 利率",
  "subtitle": "hibor",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hibor",
  "description": "香港同业拆借利率。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "-",
    "keyFields": "date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hibor(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hibor\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "libor",
  "title": "Libor 利率",
  "subtitle": "libor",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "libor",
  "description": "伦敦同业拆借利率。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "-",
    "keyFields": "date, curr_type",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.libor(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"libor\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_cpi",
  "title": "居民消费价格指数",
  "subtitle": "cn_cpi",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_cpi",
  "description": "居民消费价格指数。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "-",
    "keyFields": "month",
    "account": "否",
    "note": "按 m=YYYYMM 拉取"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_cpi(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_cpi\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_ppi",
  "title": "工业生产者出厂价格指数",
  "subtitle": "cn_ppi",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_ppi",
  "description": "工业品出厂价格指数。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "-",
    "keyFields": "month",
    "account": "否",
    "note": "按 m=YYYYMM 拉取"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_ppi(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_ppi\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_m",
  "title": "货币供应量",
  "subtitle": "cn_m",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_m",
  "description": "货币供应量。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "-",
    "keyFields": "month",
    "account": "否",
    "note": "按 m=YYYYMM 拉取"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_m(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_m\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_pmi",
  "title": "采购经理指数",
  "subtitle": "cn_pmi",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_pmi",
  "description": "采购经理人指数。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "-",
    "keyFields": "month",
    "account": "否",
    "note": "按 m=YYYYMM 拉取"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_pmi(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_pmi\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_gdp",
  "title": "国内生产总值",
  "subtitle": "cn_gdp",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_gdp",
  "description": "国内生产总值。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "quarter",
    "codeField": "-",
    "keyFields": "quarter",
    "account": "否",
    "note": "按 q=YYYYQn 拉取"
  },
  "params": [
    {
      "name": "q",
      "type": "string",
      "desc": "季度，格式 YYYYQn，如 2026Q1"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "q": "2026Q1"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_gdp(\n    q=\"2026Q1\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_gdp\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"q\":\"2026Q1\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "sf_month",
  "title": "社融增量",
  "subtitle": "sf_month",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sf_month",
  "description": "社会融资规模。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "-",
    "keyFields": "month",
    "account": "否",
    "note": "按 m=YYYYMM 拉取"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sf_month(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sf_month\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bak_basic",
  "title": "bak_basic",
  "subtitle": "bak_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bak_basic",
  "description": "备用股票基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bak_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bak_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "balancesheet_vip",
  "title": "balancesheet_vip",
  "subtitle": "balancesheet_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "balancesheet_vip",
  "description": "balancesheet_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, comp_type, ann_date, update_flag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.balancesheet_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"balancesheet_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bc_bestotcqt",
  "title": "bc_bestotcqt",
  "subtitle": "bc_bestotcqt",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bc_bestotcqt",
  "description": "银行间债券最优报价。 字段数 11。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 2000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bc_bestotcqt(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bc_bestotcqt\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bc_otcqt",
  "title": "bc_otcqt",
  "subtitle": "bc_otcqt",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bc_otcqt",
  "description": "银行间债券行情。 字段数 14。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, id",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 2000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bc_otcqt(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bc_otcqt\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bond_blk",
  "title": "bond_blk",
  "subtitle": "bond_blk",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bond_blk",
  "description": "债券大宗交易。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bond_blk(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bond_blk\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bond_blk_detail",
  "title": "bond_blk_detail",
  "subtitle": "bond_blk_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bond_blk_detail",
  "description": "债券大宗交易明细。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, price, vol, buyer",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bond_blk_detail(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bond_blk_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "broker_recommend",
  "title": "broker_recommend",
  "subtitle": "broker_recommend",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "broker_recommend",
  "description": "券商荐股。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "month",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, broker, rating",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.broker_recommend(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"broker_recommend\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "bse_mapping",
  "title": "bse_mapping",
  "subtitle": "bse_mapping",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bse_mapping",
  "description": "北交所代码映射。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "o_code, n_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bse_mapping(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bse_mapping\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cashflow_vip",
  "title": "cashflow_vip",
  "subtitle": "cashflow_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cashflow_vip",
  "description": "cashflow_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, comp_type, ann_date, update_flag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cashflow_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cashflow_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_call",
  "title": "cb_call",
  "subtitle": "cb_call",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_call",
  "description": "可转债赎回。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, call_type",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_call(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_call\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_factor_pro",
  "title": "cb_factor_pro",
  "subtitle": "cb_factor_pro",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_factor_pro",
  "description": "可转债专业因子。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_factor_pro(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_factor_pro\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_issue",
  "title": "cb_issue",
  "subtitle": "cb_issue",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_issue",
  "description": "可转债发行。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_issue(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_issue\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_price_chg",
  "title": "可转债转股价变动",
  "subtitle": "cb_price_chg",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_price_chg",
  "description": "可转债转股价变动。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "其他",
    "dateField": "change_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_price_chg(\n    ts_code=\"600000.SH\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_price_chg\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_rate",
  "title": "cb_rate",
  "subtitle": "cb_rate",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_rate",
  "description": "可转债转股价。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 2000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_rate(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_rate\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_rating",
  "title": "cb_rating",
  "subtitle": "cb_rating",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_rating",
  "description": "可转债评级。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, rating",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "必填。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600519.SH"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_rating(\n    ts_code=\"600519.SH\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_rating\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600519.SH\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cb_share",
  "title": "cb_share",
  "subtitle": "cb_share",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_share",
  "description": "可转债股本。积分接口，POST /api",
  "meta": {
    "group": "其他",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_share(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_share\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ccass_hold",
  "title": "ccass_hold",
  "subtitle": "ccass_hold",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ccass_hold",
  "description": "ccass_hold。积分接口，POST /api。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ccass_hold(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ccass_hold\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ci_index_member",
  "title": "ci_index_member",
  "subtitle": "ci_index_member",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ci_index_member",
  "description": "中证指数成分。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "l3_code, ts_code, in_date",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ci_index_member(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ci_index_member\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "cn_schedule",
  "title": "cn_schedule",
  "subtitle": "cn_schedule",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cn_schedule",
  "description": "经济数据发布日程。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date, time, title",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cn_schedule(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cn_schedule\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "concept",
  "title": "concept",
  "subtitle": "concept",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "concept",
  "description": "概念股行情。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.concept(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"concept\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_concept",
  "title": "dc_concept",
  "subtitle": "dc_concept",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_concept",
  "description": "dc_concept。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_concept(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_concept\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_concept_cons",
  "title": "dc_concept_cons",
  "subtitle": "dc_concept_cons",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_concept_cons",
  "description": "dc_concept_cons。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, con_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_concept_cons(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_concept_cons\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_hot",
  "title": "dc_hot",
  "subtitle": "dc_hot",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_hot",
  "description": "dc_hot。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_hot(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_hot\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dc_index",
  "title": "dc_index",
  "subtitle": "dc_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dc_index",
  "description": "dc_index。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, idx_type",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dc_index(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dc_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "dividend_vip",
  "title": "dividend_vip",
  "subtitle": "dividend_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "dividend_vip",
  "description": "分红送股。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date, div_proc",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.dividend_vip(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"dividend_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "eco_cal",
  "title": "eco_cal",
  "subtitle": "eco_cal",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "eco_cal",
  "description": "财经日历。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.eco_cal(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"eco_cal\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "etf_index",
  "title": "etf_index",
  "subtitle": "etf_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_index",
  "description": "ETF 指数。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_index(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "etf_share_size",
  "title": "etf_share_size",
  "subtitle": "etf_share_size",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_share_size",
  "description": "ETF 份额。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_share_size(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_share_size\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "express",
  "title": "express",
  "subtitle": "express",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "express",
  "description": "express。积分接口，POST /api。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.express(\n    ts_code=\"600000.SH\",\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"express\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "express_vip",
  "title": "express_vip",
  "subtitle": "express_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "express_vip",
  "description": "业绩快报。积分接口，POST /api",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, end_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "end_date",
      "type": "string",
      "desc": "报告期，格式 YYYYMMDD"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，支持逗号分隔多个，如 600519.SH,000001.SZ"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "end_date": "20260630"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.express_vip(\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"express_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"end_date\":\"20260630\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_audit_vip",
  "title": "fina_audit_vip",
  "subtitle": "fina_audit_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_audit_vip",
  "description": "fina_audit_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_audit_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_audit_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_indicator_vip",
  "title": "fina_indicator_vip",
  "subtitle": "fina_indicator_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_indicator_vip",
  "description": "fina_indicator_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date, update_flag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_indicator_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_indicator_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fina_mainbz_vip",
  "title": "fina_mainbz_vip",
  "subtitle": "fina_mainbz_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fina_mainbz_vip",
  "description": "fina_mainbz_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, bz_code, bz_item, update_flag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fina_mainbz_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fina_mainbz_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "forecast_vip",
  "title": "forecast_vip",
  "subtitle": "forecast_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "forecast_vip",
  "description": "forecast_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, ann_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.forecast_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"forecast_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ft_limit",
  "title": "ft_limit",
  "subtitle": "ft_limit",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ft_limit",
  "description": "期货涨跌停。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ft_limit(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ft_limit\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_company",
  "title": "fund_company",
  "subtitle": "fund_company",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_company",
  "description": "基金管理公司。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "name",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_company(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_company\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_div",
  "title": "fund_div",
  "subtitle": "fund_div",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_div",
  "description": "基金分红。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, ex_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_div(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_div\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_manager",
  "title": "fund_manager",
  "subtitle": "fund_manager",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_manager",
  "description": "基金经理。积分接口，POST /api",
  "meta": {
    "group": "基金",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code, name, begin_date",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_manager(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_manager\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_sales_ratio",
  "title": "基金销售机构持有占比",
  "subtitle": "fund_sales_ratio",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_sales_ratio",
  "description": "基金销售机构持有占比。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "基金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_sales_ratio(\n    ts_code=\"600000.SH\",\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_sales_ratio\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fund_sales_vol",
  "title": "基金销售机构销售份额",
  "subtitle": "fund_sales_vol",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fund_sales_vol",
  "description": "基金销售机构销售份额。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "基金",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fund_sales_vol(\n    ts_code=\"600000.SH\",\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fund_sales_vol\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_daily_adj",
  "title": "fut_daily_adj",
  "subtitle": "fut_daily_adj",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_daily_adj",
  "description": "fut_daily_adj。积分接口，POST /api。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "exchange",
      "type": "string",
      "desc": "可选。交易所：SSE 上交所 / SZSE 深交所 / HKEX 港交所"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_daily_adj(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_daily_adj\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_index_daily",
  "title": "fut_index_daily",
  "subtitle": "fut_index_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_index_daily",
  "description": "股指期货日线。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_index_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_index_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_mapping",
  "title": "fut_mapping",
  "subtitle": "fut_mapping",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_mapping",
  "description": "期货合约映射。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_mapping(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_mapping\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_weekly_detail",
  "title": "fut_weekly_detail",
  "subtitle": "fut_weekly_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_weekly_detail",
  "description": "期货周线明细。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, id",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_weekly_detail(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_weekly_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_weekly_monthly",
  "title": "fut_weekly_monthly",
  "subtitle": "fut_weekly_monthly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_weekly_monthly",
  "description": "期货周月线行情。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date, freq",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_weekly_monthly(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_weekly_monthly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fut_wsr",
  "title": "fut_wsr",
  "subtitle": "fut_wsr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_wsr",
  "description": "期货仓单。积分接口，POST /api",
  "meta": {
    "group": "期货期权",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, symbol, warehouse",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_wsr(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_wsr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "fx_obasic",
  "title": "fx_obasic",
  "subtitle": "fx_obasic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fx_obasic",
  "description": "外汇基础信息。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fx_obasic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fx_obasic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ggt_monthly",
  "title": "港股通月度统计",
  "subtitle": "ggt_monthly",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ggt_monthly",
  "description": "港股通月度统计。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "行情",
    "dateField": "month",
    "codeField": "ts_code",
    "keyFields": "month",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "month",
      "type": "string",
      "desc": "可选。月份，格式 YYYYMM"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "month": "202512"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ggt_monthly(\n    ts_code=\"600000.SH\",\n    month=\"202512\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ggt_monthly\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"month\":\"202512\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "gz_index",
  "title": "gz_index",
  "subtitle": "gz_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "gz_index",
  "description": "gz_index。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.gz_index(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"gz_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hk_basic",
  "title": "hk_basic",
  "subtitle": "hk_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_basic",
  "description": "港股基础信息。积分接口，POST /api",
  "meta": {
    "group": "港美股",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hk_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hk_hold",
  "title": "hk_hold",
  "subtitle": "hk_hold",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_hold",
  "description": "港股通持股明细。积分接口，POST /api",
  "meta": {
    "group": "港美股",
    "dateField": "trade_date",
    "codeField": "code",
    "keyFields": "trade_date, code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hk_hold(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_hold\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hk_tradecal",
  "title": "hk_tradecal",
  "subtitle": "hk_tradecal",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_tradecal",
  "description": "港股交易日历。积分接口，POST /api",
  "meta": {
    "group": "港美股",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hk_tradecal(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_tradecal\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hm_detail",
  "title": "hm_detail",
  "subtitle": "hm_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hm_detail",
  "description": "慧博调研明细。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, hm_name",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hm_detail(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hm_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "hm_list",
  "title": "hm_list",
  "subtitle": "hm_list",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hm_list",
  "description": "慧博调研列表。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 1000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hm_list(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hm_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "idx_anns",
  "title": "idx_anns",
  "subtitle": "idx_anns",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "idx_anns",
  "description": "指数公告。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ann_date, url",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 1000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.idx_anns(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"idx_anns\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "idx_factor_pro",
  "title": "idx_factor_pro",
  "subtitle": "idx_factor_pro",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "idx_factor_pro",
  "description": "指数专业因子。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.idx_factor_pro(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"idx_factor_pro\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "income_vip",
  "title": "income_vip",
  "subtitle": "income_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "income_vip",
  "description": "income_vip。积分接口，POST /api。按报告期整批拉取。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "财务",
    "dateField": "end_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, end_date, report_type, comp_type, ann_date, update_flag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD（含）"
    },
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "end_date": "20251231"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.income_vip(\n    ts_code=\"600000.SH\",\n    end_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"income_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"end_date\":\"20251231\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_daily_vip",
  "title": "index_daily_vip",
  "subtitle": "index_daily_vip",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_daily_vip",
  "description": "index_daily_vip。积分接口，POST /api。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_daily_vip(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_daily_vip\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_dailybasic",
  "title": "index_dailybasic",
  "subtitle": "index_dailybasic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_dailybasic",
  "description": "指数每日指标。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_dailybasic(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_dailybasic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_member",
  "title": "index_member",
  "subtitle": "index_member",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_member",
  "description": "指数成分。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "index_code",
    "keyFields": "index_code, con_code, in_date",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_member(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_member\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "index_member_all",
  "title": "index_member_all",
  "subtitle": "index_member_all",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "index_member_all",
  "description": "指数成分(全部)。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "l1_code, l2_code, l3_code, ts_code, in_date",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.index_member_all(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"index_member_all\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "kpl_concept",
  "title": "kpl_concept",
  "subtitle": "kpl_concept",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "kpl_concept",
  "description": "开盘啦概念。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.kpl_concept(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"kpl_concept\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "kpl_concept_cons",
  "title": "kpl_concept_cons",
  "subtitle": "kpl_concept_cons",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "kpl_concept_cons",
  "description": "开盘啦概念成分。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, con_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 3000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.kpl_concept_cons(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"kpl_concept_cons\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "kpl_list",
  "title": "kpl_list",
  "subtitle": "kpl_list",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "kpl_list",
  "description": "开盘啦涨停股池。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, tag",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.kpl_list(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"kpl_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "limit_cpt_list",
  "title": "limit_cpt_list",
  "subtitle": "limit_cpt_list",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "limit_cpt_list",
  "description": "涨停板块列表。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.limit_cpt_list(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"limit_cpt_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "limit_list",
  "title": "limit_list",
  "subtitle": "limit_list",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "limit_list",
  "description": "limit_list。积分接口，POST /api。别名 limit_list_d 历史名",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "别名 limit_list_d 历史名"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.limit_list(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"limit_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "margin_target",
  "title": "margin_target",
  "subtitle": "margin_target",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "margin_target",
  "description": "margin_target。积分接口，POST /api。对齐 28-ts-sync-query；查库见 query_apis.yaml",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.margin_target(\n    ts_code=\"600000.SH\",\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"margin_target\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "mkt_idx_bmk",
  "title": "mkt_idx_bmk",
  "subtitle": "mkt_idx_bmk",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "mkt_idx_bmk",
  "description": "市场指数基准。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.mkt_idx_bmk(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"mkt_idx_bmk\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_cnt_ths",
  "title": "moneyflow_cnt_ths",
  "subtitle": "moneyflow_cnt_ths",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_cnt_ths",
  "description": "同花顺资金流统计。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_cnt_ths(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_cnt_ths\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_ind_dc",
  "title": "moneyflow_ind_dc",
  "subtitle": "moneyflow_ind_dc",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_ind_dc",
  "description": "moneyflow_ind_dc。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_ind_dc(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_ind_dc\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_ind_ths",
  "title": "moneyflow_ind_ths",
  "subtitle": "moneyflow_ind_ths",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_ind_ths",
  "description": "同花顺行业资金流。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_ind_ths(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_ind_ths\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_mkt_dc",
  "title": "moneyflow_mkt_dc",
  "subtitle": "moneyflow_mkt_dc",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_mkt_dc",
  "description": "moneyflow_mkt_dc。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_mkt_dc(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_mkt_dc\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "moneyflow_ths",
  "title": "moneyflow_ths",
  "subtitle": "moneyflow_ths",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "moneyflow_ths",
  "description": "同花顺资金流向。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.moneyflow_ths(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"moneyflow_ths\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "sge_basic",
  "title": "sge_basic",
  "subtitle": "sge_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sge_basic",
  "description": "上金所基础信息。积分接口，POST /api",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sge_basic(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sge_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "shibor_quote",
  "title": "shibor_quote",
  "subtitle": "shibor_quote",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "shibor_quote",
  "description": "SHIBOR 报价。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date, bank",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.shibor_quote(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"shibor_quote\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "slb_len",
  "title": "slb_len",
  "subtitle": "slb_len",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "slb_len",
  "description": "转融券期限。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.slb_len(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"slb_len\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "slb_len_mm",
  "title": "slb_len_mm",
  "subtitle": "slb_len_mm",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "slb_len_mm",
  "description": "转融券期限(券商维度)。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.slb_len_mm(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"slb_len_mm\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "slb_sec",
  "title": "slb_sec",
  "subtitle": "slb_sec",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "slb_sec",
  "description": "转融券标的。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.slb_sec(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"slb_sec\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "slb_sec_detail",
  "title": "slb_sec_detail",
  "subtitle": "slb_sec_detail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "slb_sec_detail",
  "description": "转融券交易明细。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code, sec_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.slb_sec_detail(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"slb_sec_detail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "st",
  "title": "st",
  "subtitle": "st",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "st",
  "description": "ST 股票名单。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.st(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"st\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_account",
  "title": "stk_account",
  "subtitle": "stk_account",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_account",
  "description": "股票账户统计。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "m",
    "codeField": "ts_code",
    "keyFields": "month",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "month",
      "type": "string",
      "desc": "月份，格式 YYYYMM，如 202408"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "month": "202608"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_account(\n    month=\"202608\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_account\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"month\":\"202608\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_account_old",
  "title": "股票开户数据（旧）",
  "subtitle": "stk_account_old",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_account_old",
  "description": "股票开户数据（旧）。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "基础信息",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_account_old(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_account_old\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_ah_comparison",
  "title": "stk_ah_comparison",
  "subtitle": "stk_ah_comparison",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_ah_comparison",
  "description": "A/H 股比价。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_ah_comparison(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_ah_comparison\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_alert",
  "title": "stk_alert",
  "subtitle": "stk_alert",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_alert",
  "description": "股票风险预警。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, title",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_alert(\n    ann_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_alert\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_factor",
  "title": "stk_factor",
  "subtitle": "stk_factor",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_factor",
  "description": "技术因子。积分接口，POST /api",
  "meta": {
    "group": "资金",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_factor(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_factor\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_high_shock",
  "title": "stk_high_shock",
  "subtitle": "stk_high_shock",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_high_shock",
  "description": "高价股名单。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_high_shock(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_high_shock\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_nineturn",
  "title": "stk_nineturn",
  "subtitle": "stk_nineturn",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_nineturn",
  "description": "九转序列。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_nineturn(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_nineturn\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_shock",
  "title": "stk_shock",
  "subtitle": "stk_shock",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_shock",
  "description": "股票震动。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_shock(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_shock\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_surv",
  "title": "stk_surv",
  "subtitle": "stk_surv",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_surv",
  "description": "机构调研。 字段数 9。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, surv_date, fund_visitors, rece_org",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 400；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_surv(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_surv\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stk_week_month_adj",
  "title": "stk_week_month_adj",
  "subtitle": "stk_week_month_adj",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_week_month_adj",
  "description": "周月线复权。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date, freq",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_week_month_adj(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_week_month_adj\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "stock_hsgt",
  "title": "stock_hsgt",
  "subtitle": "stock_hsgt",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stock_hsgt",
  "description": "沪深港通标的。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stock_hsgt(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stock_hsgt\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "suspend",
  "title": "suspend",
  "subtitle": "suspend",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "suspend",
  "description": "停复牌。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "suspend_date",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.suspend(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"suspend\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "tdx_daily",
  "title": "tdx_daily",
  "subtitle": "tdx_daily",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "tdx_daily",
  "description": "通达信日线。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.tdx_daily(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"tdx_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "tdx_index",
  "title": "tdx_index",
  "subtitle": "tdx_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "tdx_index",
  "description": "通达信指数。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "row_key",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码筛选（部分接口支持）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "limit": 5
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.tdx_index(\n    limit=5,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"tdx_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"limit\":5}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "ths_hot",
  "title": "ths_hot",
  "subtitle": "ths_hot",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "ths_hot",
  "description": "同花顺热门。积分接口，POST /api",
  "meta": {
    "group": "行情",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD；单日查询推荐，可配合 limit/offset 分页"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.ths_hot(\n    trade_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"ths_hot\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "tmt_twincome",
  "title": "台湾电子产业月营收",
  "subtitle": "tmt_twincome",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "tmt_twincome",
  "description": "台湾电子产业月营收。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "ts_code",
    "keyFields": "month",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "month",
      "type": "string",
      "desc": "可选。月份，格式 YYYYMM"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "month": "202512"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.tmt_twincome(\n    ts_code=\"600000.SH\",\n    month=\"202512\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"tmt_twincome\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"month\":\"202512\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "tmt_twincomedetail",
  "title": "台湾电子产业月营收明细",
  "subtitle": "tmt_twincomedetail",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "tmt_twincomedetail",
  "description": "台湾电子产业月营收明细。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "month",
    "codeField": "ts_code",
    "keyFields": "month",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "month",
      "type": "string",
      "desc": "可选。月份，格式 YYYYMM"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "month": "202512"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.tmt_twincomedetail(\n    ts_code=\"600000.SH\",\n    month=\"202512\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"tmt_twincomedetail\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"month\":\"202512\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_basic",
  "title": "美股基础信息",
  "subtitle": "us_basic",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_basic",
  "description": "美股基础信息。积分接口，POST /api。全量快照",
  "meta": {
    "group": "港美股",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "全量快照"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_basic(\n    ts_code=\"600000.SH\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_basic\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_tbr",
  "title": "美国短期国债利率",
  "subtitle": "us_tbr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_tbr",
  "description": "美国短期国债利率。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_tbr(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_tbr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_tltr",
  "title": "美国长期国债利率",
  "subtitle": "us_tltr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_tltr",
  "description": "美国长期国债利率。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_tltr(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_tltr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_tradecal",
  "title": "美国交易日历",
  "subtitle": "us_tradecal",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_tradecal",
  "description": "美国交易日历。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "cal_date",
    "codeField": "ts_code",
    "keyFields": "cal_date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "cal_date",
      "type": "string",
      "desc": "可选。日历日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "cal_date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_tradecal(\n    ts_code=\"600000.SH\",\n    cal_date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_tradecal\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"cal_date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_trltr",
  "title": "美国国债实际长期利率",
  "subtitle": "us_trltr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_trltr",
  "description": "美国国债实际长期利率。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_trltr(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_trltr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_trycr",
  "title": "美国企业债利差",
  "subtitle": "us_trycr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_trycr",
  "description": "美国企业债利差。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_trycr(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_trycr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "us_tycr",
  "title": "美国国债收益率",
  "subtitle": "us_tycr",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_tycr",
  "description": "美国国债收益率。积分接口，POST /api。对齐历史 valid-apis",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐历史 valid-apis"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.us_tycr(\n    ts_code=\"600000.SH\",\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_tycr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "wz_index",
  "title": "wz_index",
  "subtitle": "wz_index",
  "source": "credit",
  "sourceLabel": "积分接口",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "wz_index",
  "description": "wz_index。积分接口，POST /api",
  "meta": {
    "group": "宏观",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "date",
    "account": "否",
    "note": "对齐 28-ts-sync-query；查库见 query_apis.yaml"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式 YYYYMMDD；单日查询推荐"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认/最大 6000；配合 offset 分页"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.wz_index(\n    date=\"20261230\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"wz_index\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "hideReturnFields": true
});

API_CONFIG.push({
  "id": "rt_k",
  "title": "实时日线 行情",
  "subtitle": "rt_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_k",
  "description": "获取实时日线行情数据（rt_k）",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "快照，默认不含买卖五档"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码，支持通配符如 *、3*.SZ、6*.SH 等，或多个代码逗号分隔"
    }
  ],
  "exampleParams": {
    "ts_code": "600*.SH"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_k(\n    ts_code='600*.SH'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600*.SH\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "数据时间（含日期与时分秒）"
    },
    {
      "name": "ask1_p",
      "type": "float",
      "desc": "卖一价"
    },
    {
      "name": "ask1_v",
      "type": "int",
      "desc": "卖一量"
    },
    {
      "name": "bid1_p",
      "type": "float",
      "desc": "买一价"
    },
    {
      "name": "bid1_v",
      "type": "int",
      "desc": "买一量"
    },
    {
      "name": "ask2_p",
      "type": "float",
      "desc": "卖二价"
    },
    {
      "name": "ask2_v",
      "type": "int",
      "desc": "卖二量"
    },
    {
      "name": "bid2_p",
      "type": "float",
      "desc": "买二价"
    },
    {
      "name": "bid2_v",
      "type": "int",
      "desc": "买二量"
    },
    {
      "name": "ask3_p",
      "type": "float",
      "desc": "卖三价"
    },
    {
      "name": "ask3_v",
      "type": "int",
      "desc": "卖三量"
    },
    {
      "name": "bid3_p",
      "type": "float",
      "desc": "买三价"
    },
    {
      "name": "bid3_v",
      "type": "int",
      "desc": "买三量"
    },
    {
      "name": "ask4_p",
      "type": "float",
      "desc": "卖四价"
    },
    {
      "name": "ask4_v",
      "type": "int",
      "desc": "卖四量"
    },
    {
      "name": "bid4_p",
      "type": "float",
      "desc": "买四价"
    },
    {
      "name": "bid4_v",
      "type": "int",
      "desc": "买四量"
    },
    {
      "name": "ask5_p",
      "type": "float",
      "desc": "卖五价"
    },
    {
      "name": "ask5_v",
      "type": "int",
      "desc": "卖五量"
    },
    {
      "name": "bid5_p",
      "type": "float",
      "desc": "买五价"
    },
    {
      "name": "bid5_v",
      "type": "int",
      "desc": "买五量"
    }
  ],
  "returnExample": "         ts_code   name  pre_close    high    open     low   close        vol     amount  change  pct_chg                 date  ask1_p  ask1_v  bid1_p  bid1_v\n0     000001.SZ   平安银行      10.99   10.97   10.91   10.77   10.82   86927100  943329280   -0.17    -1.55  2026-06-04 15:00:00   10.83   87500   10.82  204900\n1     000002.SZ    万科Ａ       3.28    3.32    3.26    3.17    3.21  181654400  589220670   -0.07    -2.13  2026-06-04 15:00:00    3.22  674600    3.21  262100",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_k(\n    ts_code='600*.SH'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_bid",
  "title": "实时集合竞价 行情",
  "subtitle": "rt_bid",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_bid",
  "description": "获取 A 股实时集合竞价阶段行情快照。交易日 9:15～9:25 为开盘集合竞价时段，可在此窗口内通过本接口轮询最新竞价盘口与量价等字段；9:25 集合竞价产生开盘价后，连续竞价阶段请使用实时日线、实时分钟等接口",
  "meta": {
    "group": "实时",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "返回字段： pct_chg/vol/amount/unmatched_vol/unmatched_amt"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码，支持逗号分隔多支，或使用通配符如 *、3*.SZ、6*.SH 等；具体通配规则以服务端/SDK 为准"
    }
  ],
  "exampleParams": {
    "ts_code": "*"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "bid_price",
    "pct_chg",
    "vol",
    "amount",
    "unmatched_vol",
    "unmatched_amt",
    "trend",
    "seq"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时集合竞价（通配拉全市场）\ndf = pro.rt_bid(\n    ts_code='*'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_bid\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "bid_price",
      "type": "float",
      "desc": "集合竞价参考价/虚拟开盘价等"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "unmatched_vol",
      "type": "int",
      "desc": "未匹配量"
    },
    {
      "name": "unmatched_amt",
      "type": "float",
      "desc": "未匹配金额"
    },
    {
      "name": "trend",
      "type": "int",
      "desc": "交易方向（-1：主动性卖，0：中性盘，1：主动性买）"
    },
    {
      "name": "seq",
      "type": "int",
      "desc": "行情序列或刷新序号"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "数据时间（通常含日期与时分秒）"
    }
  ],
  "returnExample": "        ts_code   name  pre_close  bid_price  pct_chg   vol   amount  unmatched_vol  unmatched_amt  trend  seq                 date\n0     000001.SZ   平安银行      10.99      10.96    -0.27  5249  5752900            784         859264     -1    0  2026-05-18 09:25:00\n1     000002.SZ    万科Ａ       3.78       3.78     0.00  6632  2506900           2995        1132110      0    0  2026-05-18 09:25:00",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时集合竞价（通配拉全市场）\ndf = pro.rt_bid(\n    ts_code='*'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "bid_daily",
  "title": "集合竞价日线",
  "subtitle": "bid_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "bid_daily",
  "description": "获取 A 股每日开盘集合竞价结果（9:25 竞价快照）。数据自 2026-07-05 起覆盖。与实时集合竞价 rt_bid 互补：本接口按交易日拉取历史全市场或单股区间数据；盘中实时轮询请使用 rt_bid",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "A股集合竞价日终 9:25 快照"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日，格式 YYYYMMDD；按日拉取全市场集合竞价数据"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。股票代码，如 000001.SZ；与 start_date、end_date 组合为单股区间查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "bid_price",
    "pct_chg",
    "vol",
    "amount",
    "unmatched_vol",
    "unmatched_amt",
    "trend",
    "seq",
    "trade_date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bid_daily(\n    trade_date='20261230'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"bid_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "bid_price",
      "type": "float",
      "desc": "集合竞价成交价/开盘价"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "unmatched_vol",
      "type": "int",
      "desc": "未匹配量"
    },
    {
      "name": "unmatched_amt",
      "type": "float",
      "desc": "未匹配金额"
    },
    {
      "name": "trend",
      "type": "int",
      "desc": "交易方向（-1：主动性卖，0：中性盘，1：主动性买）"
    },
    {
      "name": "seq",
      "type": "int",
      "desc": "行情序列或刷新序号"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期（YYYYMMDD）"
    }
  ],
  "returnExample": "        ts_code  name  pre_close  bid_price  pct_chg   vol   amount  unmatched_vol  unmatched_amt  trend  seq trade_date\n0     000001.SZ  平安银行      10.50      10.46    -0.38  5586  5843000             90          94140     -1    0   20260707\n1     000002.SZ   万科A       3.07       3.06    -0.33  5072  1552000            774         236844     -1    0   20260707",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.bid_daily(\n    trade_date='20261230'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_idx_k",
  "title": "指数实时行情",
  "subtitle": "rt_idx_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_idx_k",
  "description": "获取指数实时日线/行情数据",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码，支持通配符如 * 表示全部"
    }
  ],
  "exampleParams": {
    "ts_code": "*"
  },
  "defaultFields": [
    "ts_code",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg",
    "date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时行情\ndf = pro.rt_idx_k(\n    ts_code='*'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_idx_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "数据时间（含日期与时分秒）"
    }
  ],
  "returnExample": "   ts_code  pre_close      high      open       low     close        vol        amount  change  pct_chg                 date\n0    000001.SH   3622.139  3633.414  3627.656  3613.402  3619.036  298252416  486815990000  -3.103  -0.0857  2026-12-17 13:47:00\n1    000002.SH   3797.972  3809.752  3803.747  3788.729  3794.644  297966784  486179504000  -3.328  -0.0876  2026-12-17 13:47:00\n2    000003.SH    267.565   270.166   269.162   268.457   269.012     133934      90343200   1.447   0.5408  2026-12-17 13:47:00\n3    000004.SH   3236.458  3259.412  3247.593  3233.087  3240.653  187670784  396829000000   4.195   0.1296  2026-12-17 13:47:00",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时行情\ndf = pro.rt_idx_k(\n    ts_code='*'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_etf_k",
  "title": "实时 ETF",
  "subtitle": "rt_etf_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_etf_k",
  "description": "获取 ETF 实时日线/行情数据（rt_etf_k）",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码，支持通配符如 *、*.SZ、*.SH，或多个代码逗号分隔"
    }
  ],
  "exampleParams": {
    "ts_code": "*"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_etf_k(\n    ts_code='*'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_etf_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "ETF 名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "数据时间（含日期与时分秒）"
    }
  ],
  "returnExample": "       ts_code         name  pre_close     high     open     low    close       vol     amount  change  pct_chg                 date\n0     159001.SZ     货币ETF易方达     99.999  100.000  100.000  99.999  100.000   1576100  157612304   0.001   0.0010  2026-07-21 11:30:00\n1     159003.SZ      招商快线ETF     99.999  100.000   99.999  99.999   99.999     77800    7780900   0.000   0.0000  2026-07-21 11:30:00",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_etf_k(\n    ts_code='*'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_etf_k_v2",
  "title": "实时 ETF（v0）",
  "subtitle": "rt_etf_k_v2",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_etf_k_v2",
  "description": "获取 ETF 实时日线/行情数据（rt_etf_k_v2）。权限说明：与「实时 ETF（v1）」互为关联，开通任一版本权限后另一版本亦自动授权，可按需自行选择调用",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码，支持通配符如 *.SZ, *.SH"
    }
  ],
  "exampleParams": {
    "ts_code": "*.SZ"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg",
    "vr",
    "turnover",
    "date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_etf_k_v2(\n    ts_code='*.SZ'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_etf_k_v2\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*.SZ\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "ETF 名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "vr",
      "type": "float",
      "desc": "量比"
    },
    {
      "name": "turnover",
      "type": "float",
      "desc": "换手率(%)"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "行情时间"
    }
  ],
  "returnExample": "        ts_code         name  pre_close   high   open    low  close       vol    amount  change  pct_chg    vr  turnover                 date\n0     158000.SZ   港股通金融ETF鹏华      1.033  1.042  1.033  1.023  1.042   2357200   2430000   0.009     0.87  0.33      2.41  2026-09-09 11:31:12\n1     158001.SZ      价值ETF嘉实      1.007  1.011  1.007  1.003  1.010   5327100   5380000   0.003     0.30  1.24      3.93  2026-09-09 11:31:12",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_etf_k_v2(\n    ts_code='*.SZ'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_cb_k",
  "title": "可转债实时日线",
  "subtitle": "rt_cb_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_cb_k",
  "description": "获取沪深可转债实时日线/行情（rt_cb_k）。字段与 rt_k / rt_etf_k 一致",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码，如 127061.SZ、110073.SH；支持通配符 *、*.SZ、*.SH，或多个代码逗号分隔"
    }
  ],
  "exampleParams": {
    "ts_code": "127061.SZ"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时日线\ndf = pro.rt_cb_k(\n    ts_code='127061.SZ'\n)\nprint(df)\n\n# 全市场（支持通配符）\ndf = pro.rt_cb_k(\n    ts_code='*'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_cb_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"127061.SZ\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "名称（若有）"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅(%)"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "数据时间"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期 YYYYMMDD"
    }
  ],
  "returnExample": "       ts_code    name  pre_close     high     open      low    close      vol      amount  change  pct_chg                 date\n0  127061.SZ          112.482  112.794  112.794  112.052  112.194  2746800  30841600.0  -0.288  -0.2560  2026-09-14 10:41:51",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时日线\ndf = pro.rt_cb_k(\n    ts_code='127061.SZ'\n)\nprint(df)\n\n# 全市场（支持通配符）\ndf = pro.rt_cb_k(\n    ts_code='*'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_fut_k",
  "title": "国内期货实时行情",
  "subtitle": "rt_fut_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_fut_k",
  "description": "获取中国大陆期货实时行情（上期所、大商所、郑商所、中金所、广期所等）。美国期货请使用 rt_us_fut_k。默认返回价量与持仓；买卖五档、委买/委卖总量需通过 fields 指定",
  "meta": {
    "group": "实时",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "仅境内；默认不含买卖五档与委买/委卖总量，fields 可指定 bid1_p～ask5_v、bid_vol_total、ask_vol_total"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "合约代码，支持通配符，如 * 表示全部"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。英文段名逗号分隔；默认不含买卖五档与委总量。可追加 bid1_p/bid1_v～bid5_p/bid5_v、ask1_p/ask1_v～ask5_p/ask5_v、bid_vol_total、ask_vol_total，以及 vol_ratio、trade_status、active_buy_vol、active_sell_vol 等"
    }
  ],
  "exampleParams": {
    "ts_code": "*"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg",
    "open_interest",
    "date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_fut_k(\n    ts_code='*'\n)\nprint(df)\n\n# 买卖五档 + 委买/委卖总量（fields 追加）\ndf2 = pro.rt_fut_k(\n    ts_code='rb2505',\n    fields='ts_code,close,bid1_p,bid1_v,ask1_p,ask1_v,bid_vol_total,ask_vol_total,date'\n)\nprint(df2)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_fut_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "合约代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "合约名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅（小数形式）"
    },
    {
      "name": "open_interest",
      "type": "int",
      "desc": "持仓量"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "行情时间"
    },
    {
      "name": "vol_ratio",
      "type": "float",
      "desc": "量比（fields 指定时返回）"
    },
    {
      "name": "trade_status",
      "type": "string",
      "desc": "交易状态（fields 指定时返回）"
    },
    {
      "name": "active_buy_vol",
      "type": "int",
      "desc": "外盘/主动买量（fields 指定时返回）"
    },
    {
      "name": "active_sell_vol",
      "type": "int",
      "desc": "内盘/主动卖量（fields 指定时返回）"
    },
    {
      "name": "bid_vol_total",
      "type": "int",
      "desc": "委买总量（fields 指定时返回）"
    },
    {
      "name": "ask_vol_total",
      "type": "int",
      "desc": "委卖总量（fields 指定时返回）"
    },
    {
      "name": "bid1_p",
      "type": "float",
      "desc": "买一价（fields 指定时返回）"
    },
    {
      "name": "bid1_v",
      "type": "int",
      "desc": "买一量"
    },
    {
      "name": "ask1_p",
      "type": "float",
      "desc": "卖一价"
    },
    {
      "name": "ask1_v",
      "type": "int",
      "desc": "卖一量"
    },
    {
      "name": "bid2_p",
      "type": "float",
      "desc": "买二价"
    },
    {
      "name": "bid2_v",
      "type": "int",
      "desc": "买二量"
    },
    {
      "name": "ask2_p",
      "type": "float",
      "desc": "卖二价"
    },
    {
      "name": "ask2_v",
      "type": "int",
      "desc": "卖二量"
    },
    {
      "name": "bid3_p",
      "type": "float",
      "desc": "买三价"
    },
    {
      "name": "bid3_v",
      "type": "int",
      "desc": "买三量"
    },
    {
      "name": "ask3_p",
      "type": "float",
      "desc": "卖三价"
    },
    {
      "name": "ask3_v",
      "type": "int",
      "desc": "卖三量"
    },
    {
      "name": "bid4_p",
      "type": "float",
      "desc": "买四价"
    },
    {
      "name": "bid4_v",
      "type": "int",
      "desc": "买四量"
    },
    {
      "name": "ask4_p",
      "type": "float",
      "desc": "卖四价"
    },
    {
      "name": "ask4_v",
      "type": "int",
      "desc": "卖四量"
    },
    {
      "name": "bid5_p",
      "type": "float",
      "desc": "买五价"
    },
    {
      "name": "bid5_v",
      "type": "int",
      "desc": "买五量"
    },
    {
      "name": "ask5_p",
      "type": "float",
      "desc": "卖五价"
    },
    {
      "name": "ask5_v",
      "type": "int",
      "desc": "卖五量"
    }
  ],
  "returnExample": "    ts_code    name  pre_close     high     open      low    close         vol       amount  change  pct_chg  open_interest                 date\n0     A2609  豆一2609     5089.0   5085.0   5085.0   5085.0   5085.0     1150000      5848770    -4.0  -0.0800           7313  2026-09-09 11:30:00\n1     A2611  豆一2611     5103.0   5177.0   5144.0   5106.0   5130.0  2919950000  14997617408    27.0   0.0053         380599  2026-09-09 11:30:00",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_fut_k(\n    ts_code='*'\n)\nprint(df)\n\n# 买卖五档 + 委买/委卖总量（fields 追加）\ndf2 = pro.rt_fut_k(\n    ts_code='rb2505',\n    fields='ts_code,close,bid1_p,bid1_v,ask1_p,ask1_v,bid_vol_total,ask_vol_total,date'\n)\nprint(df2)"
});

API_CONFIG.push({
  "id": "rt_bk_k",
  "title": "板块实时行情",
  "subtitle": "rt_bk_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_bk_k",
  "description": "获取板块（概念、行业等）实时行情数据",
  "meta": {
    "group": "实时",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "板块代码，支持通配符如 * 表示全部，或多个代码逗号分隔"
    }
  ],
  "exampleParams": {
    "ts_code": "*"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "sector_type",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "amount",
    "change",
    "pct_chg",
    "turnover",
    "vol_ratio"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 板块实时行情\ndf = pro.rt_bk_k(\n    ts_code='*'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_bk_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"*\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "名称"
    },
    {
      "name": "sector_type",
      "type": "string",
      "desc": "板块类型：Industry（行业板块）、Concept（概念板块）、Region（地域板块）"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "价格（最新价）"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅"
    },
    {
      "name": "turnover",
      "type": "float",
      "desc": "换手率"
    },
    {
      "name": "vol_ratio",
      "type": "float",
      "desc": "量比"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "时间"
    }
  ],
  "returnExample": "    ts_code      name category  pre_close     high     open      low    close          vol         amount  change  pct_chg    vr  turnover_rate                 date\n0   BK1713    科技风格  CONCEPT    1157.65  1166.56  1149.66  1122.60  1134.92  11659232100  811927249258  -22.73  -1.9635  3.42           0.99  2026-06-23 15:30:48\n1   BK1714  金融地产风格  CONCEPT    1037.20  1059.53  1035.92  1034.80  1041.55  13463742500  153846688322    4.35   0.4194  0.78           1.42  2026-06-23 15:30:48\n2   BK1715     趋势股  CONCEPT    1121.61  1116.55  1116.55  1073.63  1081.76  13907805400  593577414818  -39.85  -3.5529  7.90           1.27  2026-06-23 15:30:48",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 板块实时行情\ndf = pro.rt_bk_k(\n    ts_code='*'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_min",
  "title": "A股实时分钟",
  "subtitle": "rt_min",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_min",
  "description": "获取实时分钟行情数据；ts_code 不传/空/all 返回最新一分钟全市场；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_min_daily 支持当日全量或 start_date/end_date 当日范围查询",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, time",
    "account": "否",
    "note": "ts_code 为空返回最新一分钟全市场；vol 为股"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码，多个用逗号分隔。不传/空/all 返回最新一分钟全市场；按代码查询时：rt_min/rt_min 最多500支，rt_min_daily 最多10支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS；指定当日某一分钟全市场截面时使用，须为对应 freq 的 K 线结束时刻（如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。全市场查询（ts_code 不传/空/all 或 trade_time 截面）输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "all",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\n# 全市场最新一分钟（ts_code 不传、传空或传 all 等价）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_min(\n    ts_code='all',\n    freq='1MIN',\n)\nprint(df)\n\n# 当日最近一根分钟 K（单次最多 300 支）\ndf = pro.rt_min(\n    ts_code='600000.SH,000001.SZ,000002.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_min\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"all\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量；rt_min 为股，rt_min 为手（1手=100股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time     open    close     high      low     vol     amount\n0    600519.SH  2026-03-16 11:30:00  1453.95  1452.46  1453.95  1452.46    31    4504717\n1    600519.SH  2026-03-16 11:29:00  1453.97  1453.95  1453.98  1452.39    28    4068349",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\n# 全市场最新一分钟（ts_code 不传、传空或传 all 等价）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_min(\n    ts_code='all',\n    freq='1MIN',\n)\nprint(df)\n\n# 当日最近一根分钟 K（单次最多 300 支）\ndf = pro.rt_min(\n    ts_code='600000.SH,000001.SZ,000002.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_min",
      "apiName": "rt_min"
    },
    {
      "id": "rt_min_daily",
      "apiName": "rt_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_min_daily",
  "title": "A股实时分钟（日快照）",
  "subtitle": "rt_min_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_min_daily",
  "description": "获取实时分钟行情数据；ts_code 不传/空/all 返回最新一分钟全市场；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_min_daily 支持当日全量或 start_date/end_date 当日范围查询",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, time",
    "account": "否",
    "note": "vol 为股"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码，多个用逗号分隔。不传/空/all 返回最新一分钟全市场；按代码查询时：rt_min/rt_min 最多500支，rt_min_daily 最多10支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS；指定当日某一分钟全市场截面时使用，须为对应 freq 的 K 线结束时刻（如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。全市场查询（ts_code 不传/空/all 或 trade_time 截面）输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\n# 全市场最新一分钟（ts_code 不传、传空或传 all 等价）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_min(\n    ts_code='all',\n    freq='1MIN',\n)\nprint(df)\n\n# 当日最近一根分钟 K（单次最多 300 支）\ndf = pro.rt_min(\n    ts_code='600000.SH,000001.SZ,000002.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_min_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量；rt_min 为股，rt_min 为手（1手=100股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time     open    close     high      low     vol     amount\n0    600519.SH  2026-03-16 11:30:00  1453.95  1452.46  1453.95  1452.46    31    4504717\n1    600519.SH  2026-03-16 11:29:00  1453.97  1453.95  1453.98  1452.39    28    4068349",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\n# 全市场最新一分钟（ts_code 不传、传空或传 all 等价）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_min(\n    ts_code='all',\n    freq='1MIN',\n)\nprint(df)\n\n# 当日最近一根分钟 K（单次最多 300 支）\ndf = pro.rt_min(\n    ts_code='600000.SH,000001.SZ,000002.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多10支\ndf = pro.rt_min_daily(\n    ts_code='600000.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_min",
      "apiName": "rt_min"
    },
    {
      "id": "rt_min_daily",
      "apiName": "rt_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_idx_min",
  "title": "指数实时分钟",
  "subtitle": "rt_idx_min",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_idx_min",
  "description": "获取指数实时分钟行情；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_idx_min_daily 支持当日全量或 start_date/end_date 当日范围查询。rt_idx_min 单次最多 300 支；rt_idx_min_daily 单次最多 10 支",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码，多个用逗号分隔。与 trade_time 至少填一个。按代码查询时：rt_idx_min 最多 300 支，rt_idx_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻，如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_idx_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_idx_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "399300.SZ,000001.SH",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_idx_min(\n    ts_code='399300.SZ,000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_idx_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_idx_min\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"399300.SZ,000001.SH\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time     open    close     high      low       vol     amount\n0  000001.SH  2026-04-20 14:58:00  4082.96  4083.19  4083.19  4082.96  27601900  430007518\n1  399300.SZ  2026-04-20 14:58:00  4758.77  4759.05  4759.05  4758.77  17444300  373720215",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_idx_min(\n    ts_code='399300.SZ,000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_idx_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_idx_min",
      "apiName": "rt_idx_min"
    },
    {
      "id": "rt_idx_min_daily",
      "apiName": "rt_idx_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_idx_min_daily",
  "title": "指数实时分钟（日快照）",
  "subtitle": "rt_idx_min_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_idx_min_daily",
  "description": "获取指数实时分钟行情；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_idx_min_daily 支持当日全量或 start_date/end_date 当日范围查询。rt_idx_min 单次最多 300 支；rt_idx_min_daily 单次最多 10 支",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码，多个用逗号分隔。与 trade_time 至少填一个。按代码查询时：rt_idx_min 最多 300 支，rt_idx_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻，如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_idx_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_idx_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "000001.SH",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_idx_min(\n    ts_code='399300.SZ,000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_idx_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_idx_min_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"000001.SH\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time     open    close     high      low       vol     amount\n0  000001.SH  2026-04-20 14:58:00  4082.96  4083.19  4083.19  4082.96  27601900  430007518\n1  399300.SZ  2026-04-20 14:58:00  4758.77  4759.05  4759.05  4758.77  17444300  373720215",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 指数实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_idx_min(\n    ts_code='399300.SZ,000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_idx_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日一分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_idx_min_daily(\n    ts_code='000001.SH',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_idx_min",
      "apiName": "rt_idx_min"
    },
    {
      "id": "rt_idx_min_daily",
      "apiName": "rt_idx_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_etf_min",
  "title": "ETF 实时分钟",
  "subtitle": "rt_etf_min",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_etf_min",
  "description": "获取 ETF 实时分钟行情数据；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_etf_min_daily 支持当日全量或 start_date/end_date 当日范围查询",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码，多个用逗号分隔。与 trade_time 至少填一个。按代码查询时：rt_etf_min 最多 300 支，rt_etf_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻，如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_etf_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_etf_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "510300.SH",
    "freq": "5MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - ETF 实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_etf_min(\n    ts_code='510300.SH',\n    freq='5MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_etf_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_etf_min\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"510300.SH\",\"freq\":\"5MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time    open   close    high     low       vol     amount\n0  510300.SH  2026-05-18 11:30:00  4.125  4.128  4.128  4.124  12500000  51562500\n1  510300.SH  2026-05-18 11:29:00  4.124  4.125  4.126  4.123  11800000  48695000",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - ETF 实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_etf_min(\n    ts_code='510300.SH',\n    freq='5MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_etf_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_etf_min",
      "apiName": "rt_etf_min"
    },
    {
      "id": "rt_etf_min_daily",
      "apiName": "rt_etf_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_etf_min_daily",
  "title": "ETF 实时分钟（日快照）",
  "subtitle": "rt_etf_min_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_etf_min_daily",
  "description": "获取 ETF 实时分钟行情数据；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_etf_min_daily 支持当日全量或 start_date/end_date 当日范围查询",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码，多个用逗号分隔。与 trade_time 至少填一个。按代码查询时：rt_etf_min 最多 300 支，rt_etf_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻，如 5MIN 用 14:45:00）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN。trade_time 截面按该周期聚合后返回"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_etf_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_etf_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "510300.SH",
    "freq": "5MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - ETF 实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_etf_min(\n    ts_code='510300.SH',\n    freq='5MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_etf_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_etf_min_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"510300.SH\",\"freq\":\"5MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time    open   close    high     low       vol     amount\n0  510300.SH  2026-05-18 11:30:00  4.125  4.128  4.128  4.124  12500000  51562500\n1  510300.SH  2026-05-18 11:29:00  4.124  4.125  4.126  4.123  11800000  48695000",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - ETF 实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_etf_min(\n    ts_code='510300.SH',\n    freq='5MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_etf_min(\n    trade_time='20260724 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_etf_min_daily(\n    ts_code='159915.SZ',\n    freq='1MIN',\n    start_date='2026-07-31 14:02:00',\n    end_date='2026-07-31 23:59:59'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_etf_min",
      "apiName": "rt_etf_min"
    },
    {
      "id": "rt_etf_min_daily",
      "apiName": "rt_etf_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_cb_min",
  "title": "可转债实时分钟",
  "subtitle": "rt_cb_min",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_cb_min",
  "description": "获取沪深可转债实时分钟行情；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_cb_min_daily 支持当日全量或 start_date/end_date 当日范围查询。按代码查询时：rt_cb_min 最多 500 支，rt_cb_min_daily 最多 10 支",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码，多个用逗号分隔。与 trade_time 至少填一个。不传/空/all 可表示全市场最新一分钟截面（与 rt_min 同类语义）。按代码查询时：rt_cb_min 最多 500 支，rt_cb_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_cb_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_cb_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "127061.SZ",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时分钟\n# 当日最近一根分钟 K（单次最多 500 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_cb_min(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_cb_min(\n    trade_time='20260914 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN',\n    start_date='2026-09-14 14:02:00',\n    end_date='2026-09-14 15:00:00'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_cb_min\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"127061.SZ\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间（K 线结束时刻）"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time    open   close    high     low       vol     amount\n0  127061.SZ  2026-09-14 10:09:00  112.085  112.280  112.285  112.085       644   722700.0\n1  110073.SH  2026-09-14 10:09:00  106.915  106.920  106.950  106.900      1200   128400.0",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时分钟\n# 当日最近一根分钟 K（单次最多 500 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_cb_min(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_cb_min(\n    trade_time='20260914 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN',\n    start_date='2026-09-14 14:02:00',\n    end_date='2026-09-14 15:00:00'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_cb_min",
      "apiName": "rt_cb_min"
    },
    {
      "id": "rt_cb_min_daily",
      "apiName": "rt_cb_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_cb_min_daily",
  "title": "可转债实时分钟（日快照）",
  "subtitle": "rt_cb_min_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_cb_min_daily",
  "description": "获取沪深可转债实时分钟行情；支持按代码取最近一根，或按 trade_time 取当日某一分钟全市场截面（可 freq 聚合）；rt_cb_min_daily 支持当日全量或 start_date/end_date 当日范围查询。按代码查询时：rt_cb_min 最多 500 支，rt_cb_min_daily 最多 10 支",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码，多个用逗号分隔。与 trade_time 至少填一个。不传/空/all 可表示全市场最新一分钟截面（与 rt_min 同类语义）。按代码查询时：rt_cb_min 最多 500 支，rt_cb_min_daily 最多 10 支"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间点，格式 YYYYMMDD HH:MM:SS 或 YYYY-MM-DD HH:MM:SS（当日某一分钟全市场截面时必填；须为对应 freq 的 K 线结束时刻）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。rt_cb_min_daily 当日范围查询起始时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。rt_cb_min_daily 当日范围查询结束时间，格式 YYYY-MM-DD HH:MM:SS"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。trade_time 截面输出条数上限，默认/最大 6000"
    }
  ],
  "exampleParams": {
    "ts_code": "127061.SZ",
    "freq": "1MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时分钟\n# 当日最近一根分钟 K（单次最多 500 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_cb_min(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_cb_min(\n    trade_time='20260914 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN',\n    start_date='2026-09-14 14:02:00',\n    end_date='2026-09-14 15:00:00'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_cb_min_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"127061.SZ\",\"freq\":\"1MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间（K 线结束时刻）"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time    open   close    high     low       vol     amount\n0  127061.SZ  2026-09-14 10:09:00  112.085  112.280  112.285  112.085       644   722700.0\n1  110073.SH  2026-09-14 10:09:00  106.915  106.920  106.950  106.900      1200   128400.0",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 可转债实时分钟\n# 当日最近一根分钟 K（单次最多 500 支）；freq：1MIN/5MIN/15MIN/30MIN/60MIN\ndf = pro.rt_cb_min(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日某一分钟全市场截面（可不传 ts_code）；trade_time 须为该 freq 的 K 线结束时刻\ndf = pro.rt_cb_min(\n    trade_time='20260914 14:45:00',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN'\n)\nprint(df)\n\n# 当日范围查询（start_date/end_date），支持同时拉取最多 10 支\ndf = pro.rt_cb_min_daily(\n    ts_code='127061.SZ',\n    freq='1MIN',\n    start_date='2026-09-14 14:02:00',\n    end_date='2026-09-14 15:00:00'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_cb_min",
      "apiName": "rt_cb_min"
    },
    {
      "id": "rt_cb_min_daily",
      "apiName": "rt_cb_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_hk_min",
  "title": "港股实时分钟",
  "subtitle": "rt_hk_min",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_hk_min",
  "description": "获取港股实时分钟行情数据",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "港股代码，多个用逗号分隔。rt_hk_min 最多300支，rt_hk_min_daily 最多10支"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。rt_hk_min（及 rt_hk_min_daily）分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN"
    }
  ],
  "exampleParams": {
    "ts_code": "00001.HK",
    "freq": "30MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 港股实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1/5/15/… （ '5MIN'），仅 rt_hk_min\ndf = pro.rt_hk_min(\n    ts_code='00001.HK',\n    freq='30MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多10支\ndf = pro.rt_hk_min_daily(\n    ts_code='00001.HK',\n    freq='5MIN'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_hk_min\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"00001.HK\",\"freq\":\"30MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time   open  close   high    low     vol    amount\n0   00001.HK  2026-05-18 11:50:00  72.85  72.95  72.95  72.85   10000    729312\n1   00001.HK  2026-05-18 11:45:00  72.95  72.90  73.00  72.90   18000   1313104\n2   00001.HK  2026-05-18 11:40:00  72.95  72.95  72.95  72.90   36500   2662704\n3   00001.HK  2026-05-18 11:35:00  72.85  72.90  72.90  72.80   98000   7141392\n4   00001.HK  2026-05-18 11:30:00  72.85  72.90  72.90  72.80   17500   1275008\n5   00001.HK  2026-05-18 11:25:00  72.85  72.85  72.85  72.85    3520    256496\n6   00001.HK  2026-05-18 11:20:00  72.85  72.85  72.85  72.85    1700    123808\n7   00001.HK  2026-05-18 11:15:00  72.80  72.85  72.85  72.80   23000   1674592",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 港股实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1/5/15/… （ '5MIN'），仅 rt_hk_min\ndf = pro.rt_hk_min(\n    ts_code='00001.HK',\n    freq='30MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多10支\ndf = pro.rt_hk_min_daily(\n    ts_code='00001.HK',\n    freq='5MIN'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_hk_min",
      "apiName": "rt_hk_min"
    },
    {
      "id": "rt_hk_min_daily",
      "apiName": "rt_hk_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_hk_min_daily",
  "title": "港股实时分钟（日快照）",
  "subtitle": "rt_hk_min_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_hk_min_daily",
  "description": "获取港股实时分钟行情数据",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "港股代码，多个用逗号分隔。rt_hk_min 最多300支，rt_hk_min_daily 最多10支"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。rt_hk_min（及 rt_hk_min_daily）分钟周期：1MIN/5MIN/15MIN/30MIN/60MIN，缺省 1MIN"
    }
  ],
  "exampleParams": {
    "ts_code": "00001.HK",
    "freq": "30MIN"
  },
  "defaultFields": [
    "ts_code",
    "time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 港股实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1/5/15/… （ '5MIN'），仅 rt_hk_min\ndf = pro.rt_hk_min(\n    ts_code='00001.HK',\n    freq='30MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多10支\ndf = pro.rt_hk_min_daily(\n    ts_code='00001.HK',\n    freq='5MIN'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_hk_min_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"00001.HK\",\"freq\":\"30MIN\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "time",
      "type": "string",
      "desc": "分钟时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code                 time   open  close   high    low     vol    amount\n0   00001.HK  2026-05-18 11:50:00  72.85  72.95  72.95  72.85   10000    729312\n1   00001.HK  2026-05-18 11:45:00  72.95  72.90  73.00  72.90   18000   1313104\n2   00001.HK  2026-05-18 11:40:00  72.95  72.95  72.95  72.90   36500   2662704\n3   00001.HK  2026-05-18 11:35:00  72.85  72.90  72.90  72.80   98000   7141392\n4   00001.HK  2026-05-18 11:30:00  72.85  72.90  72.90  72.80   17500   1275008\n5   00001.HK  2026-05-18 11:25:00  72.85  72.85  72.85  72.85    3520    256496\n6   00001.HK  2026-05-18 11:20:00  72.85  72.85  72.85  72.85    1700    123808\n7   00001.HK  2026-05-18 11:15:00  72.80  72.85  72.85  72.80   23000   1674592",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 港股实时分钟\n# 当日最近一根分钟 K（单次最多 300 支）；freq：1/5/15/… （ '5MIN'），仅 rt_hk_min\ndf = pro.rt_hk_min(\n    ts_code='00001.HK',\n    freq='30MIN'\n)\nprint(df)\n\n# 当日分钟全量，支持同时拉取最多10支\ndf = pro.rt_hk_min_daily(\n    ts_code='00001.HK',\n    freq='5MIN'\n)\nprint(df)",
  "apiPeers": [
    {
      "id": "rt_hk_min",
      "apiName": "rt_hk_min"
    },
    {
      "id": "rt_hk_min_daily",
      "apiName": "rt_hk_min_daily"
    }
  ]
});

API_CONFIG.push({
  "id": "rt_hk_k",
  "title": "港股实时日线",
  "subtitle": "rt_hk_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_hk_k",
  "description": "港股实时日线。独立权限，POST /api。返回字段： vol",
  "meta": {
    "group": "港美股",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "返回字段： vol"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "可选。日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "00001.HK",
    "date": "20261230",
    "limit": 5
  },
  "defaultFields": [
    "ts_code",
    "date",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount",
    "preClose"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.rt_hk_k(\n    ts_code=\"00001.HK\",\n    date=\"20261230\",\n    limit=\"5\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_hk_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"00001.HK\",\"date\":\"20261230\",\"limit\":5}\n  }'"
});

API_CONFIG.push({
  "id": "hk_daily",
  "title": "港股日线",
  "subtitle": "hk_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_daily",
  "description": "获取港股日线行情数据。支持按交易日拉取单日全市场数据，或按股票代码 + 日期区间查询单股日线",
  "meta": {
    "group": "港美股",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "仅不复权"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日，格式 YYYYMMDD；按日拉取全市场数据"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。港股代码，如 00001.HK；与 start_date、end_date 组合为单股区间查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    }
  ],
  "exampleParams": {
    "ts_code": "00001.HK",
    "trade_date": "20261230",
    "limit": 5
  },
  "defaultFields": [
    "ts_code",
    "trade_date",
    "open",
    "high",
    "low",
    "close",
    "pre_close",
    "change",
    "pct_change",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 按交易日（单日全市场）\ndf = pro.hk_daily(\n    trade_date=\"20261230\"\n)\nprint(df)\n\n# 调用示例 - 按股票代码 + 日期区间（单股）\ndf = pro.hk_daily(\n    ts_code=\"00001.HK\",\n    start_date=\"20261230\",\n    end_date=\"20261230\"\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"00001.HK\",\"trade_date\":\"20261230\",\"limit\":5}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "港股代码"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_change",
      "type": "float",
      "desc": "涨跌幅（%）"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "     ts_code  trade_date   open     high      low    close  pre_close  change  pct_change        vol        amount\n0    00001.HK   20260617  48.55    49.55   48.550   49.500    48.550   0.950     1.9567  111373865  5.489237e+09\n1    00002.HK   20260617  65.40    65.85   65.250   65.700    65.400   0.300     0.4587   15234567  1.000123e+09\n2    00003.HK   20260617   6.12     6.18    6.110    6.150     6.120   0.030     0.4902    8234567  5.064289e+07",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 按交易日（单日全市场）\ndf = pro.hk_daily(\n    trade_date=\"20261230\"\n)\nprint(df)\n\n# 调用示例 - 按股票代码 + 日期区间（单股）\ndf = pro.hk_daily(\n    ts_code=\"00001.HK\",\n    start_date=\"20261230\",\n    end_date=\"20261230\"\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "us_daily",
  "title": "美股日线",
  "subtitle": "us_daily",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_daily",
  "description": "获取美股日线行情。open / high / low / close / pre_close 为不复权原价；adj_factor 为拆股前复权因子，可将历史价格换算为与最新股本口径一致的前复权价。支持按交易日拉取：单次最多 5000 条，单日可用 limit / offset 分页",
  "meta": {
    "group": "港美股",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "不复权原价；不返回 otc / amount"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单个交易日，格式 YYYYMMDD；与 limit、offset 配合分页拉取该日数据（单次最多 5000 条）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，最大 5000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合做单日分页"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。美股代码，如 AAPL、MSFT、TSLA；与 start_date、end_date 组合为按代码区间查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。逗号分隔的返回字段列表，默认返回全部常用字段"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230",
    "limit": 5000,
    "offset": 0
  },
  "defaultFields": [
    "ts_code",
    "trade_date",
    "open",
    "high",
    "low",
    "close",
    "pre_close",
    "adj_factor",
    "vol",
    "vwap",
    "transactions",
    "timestamp_ms"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 按交易日（单日可分页，单次最多 5000 条）\ndf = pro.us_daily(\n    trade_date='20261230',\n    limit=5000,\n    offset=0\n)\n\n# 或按股票代码 + 日期区间\ndf = pro.us_daily(\n    ts_code=\"AAPL\", start_date=\"20261230\", end_date=\"20261230\"\n)\n\n# 前复权收盘价 = 不复权收盘价 × adj_factor\ndf[\"close_adj\"] = df[\"close\"] * df[\"adj_factor\"]\n\n# 成交额可由 vol × vwap 估算（与 VWAP 口径一致）\ndf[\"amount\"] = df[\"vol\"] * df[\"vwap\"]\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_daily\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\",\"limit\":5000,\"offset\":0}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期，格式 YYYYMMDD"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价（不复权原价）"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价（不复权原价）"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价（不复权原价）"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价（不复权原价）"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价（不复权原价）"
    },
    {
      "name": "adj_factor",
      "type": "float",
      "desc": "拆股前复权因子。前复权价 = 原价 × adj_factor"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（股）"
    },
    {
      "name": "vwap",
      "type": "float",
      "desc": "成交量加权平均价（不复权口径）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额。结果中无该列，可由 vol × vwap 计算（与 VWAP 口径下的成交金额一致）"
    },
    {
      "name": "transactions",
      "type": "int",
      "desc": "成交笔数"
    },
    {
      "name": "timestamp_ms",
      "type": "int",
      "desc": "交易日对应的 Unix 毫秒时间戳（美东日历日）"
    }
  ],
  "returnExample": "     ts_code trade_date     open     high       low   close  pre_close  adj_factor       vol      vwap  transactions   timestamp_ms\n0       AAPL   20260831  319.600  321.235  312.8000  316.85     319.70           1  41254526  316.2301        847267  1788206400000\n1       AAPL   20260828  316.845  322.370  315.4504  319.70     314.58           1  38649399  319.5134        760062  1787947200000\n2       AAPL   20260827  310.545  315.400  309.4001  314.58     313.45           1  32419234  313.5291        716529  1787860800000",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 按交易日（单日可分页，单次最多 5000 条）\ndf = pro.us_daily(\n    trade_date='20261230',\n    limit=5000,\n    offset=0\n)\n\n# 或按股票代码 + 日期区间\ndf = pro.us_daily(\n    ts_code=\"AAPL\", start_date=\"20261230\", end_date=\"20261230\"\n)\n\n# 前复权收盘价 = 不复权收盘价 × adj_factor\ndf[\"close_adj\"] = df[\"close\"] * df[\"adj_factor\"]\n\n# 成交额可由 vol × vwap 估算（与 VWAP 口径一致）\ndf[\"amount\"] = df[\"vol\"] * df[\"vwap\"]\nprint(df)"
});

API_CONFIG.push({
  "id": "us_dividends",
  "title": "美股分红",
  "subtitle": "us_dividends",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_dividends",
  "description": "获取美股现金分红记录。除息日、每股金额、分红类型及单次分红因子 dividend_factor。不含拆股事件；拆股复权请用 us_daily 的 adj_factor。查询须至少提供 ts_code，或 trade_date / ex_dividend_date，或 start_date / end_date 之一；单次最多 5000 条",
  "meta": {
    "group": "港美股",
    "dateField": "ex_dividend_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ex_dividend_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。美股代码，如 AAPL；多个逗号分隔。单独使用或与日期区间组合"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。除息日，格式 YYYYMMDD 或 YYYY-MM-DD；与 ex_dividend_date 等价"
    },
    {
      "name": "ex_dividend_date",
      "type": "string",
      "desc": "可选。同 trade_date，按除息日过滤（服务端会映射为 trade_date）"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。除息日起始日，格式 YYYYMMDD 或 YYYY-MM-DD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。除息日结束日，格式 YYYYMMDD 或 YYYY-MM-DD"
    },
    {
      "name": "distribution_type",
      "type": "string",
      "desc": "可选。分红类型：recurring / special / supplemental / irregular / unknown"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。逗号分隔返回字段；默认不含 id"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回上限，最大 5000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。分页偏移"
    }
  ],
  "exampleParams": {
    "ts_code": "AAPL",
    "start_date": "20240101",
    "end_date": "20251231"
  },
  "defaultFields": [
    "ts_code",
    "ex_dividend_date",
    "cash_amount",
    "split_adjusted_cash_amount",
    "currency",
    "declaration_date",
    "record_date",
    "pay_date",
    "frequency",
    "distribution_type",
    "dividend_factor"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 按股票 + 除息日区间\ndf = pro.us_dividends(\n    ts_code=\"AAPL\",\n    start_date=\"20261230\",\n    end_date=\"20261230\",\n)\n\n# 按除息日（trade_date 与 ex_dividend_date 等价，均按除息日过滤）\ndf = pro.us_dividends(trade_date=\"20261230\")\n\n# 仅常规分红\ndf = pro.us_dividends(\n    ts_code=\"MSFT\",\n    start_date=\"20261230\",\n    end_date=\"20261230\",\n    distribution_type=\"recurring\",\n)\n\n# 对历史价 D 做现金分红调整：连乘除息日严格晚于 D 的全部 dividend_factor\n# factors = df.loc[df[\"ex_dividend_date\"] > \"20240101\", \"dividend_factor\"]\n# adj = factors.prod() if len(factors) else 1.0\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_dividends\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"AAPL\",\"start_date\":\"20240101\",\"end_date\":\"20251231\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码"
    },
    {
      "name": "ex_dividend_date",
      "type": "string",
      "desc": "除息日，格式 YYYYMMDD"
    },
    {
      "name": "cash_amount",
      "type": "float",
      "desc": "公告时每股现金分红金额（当时口径）"
    },
    {
      "name": "split_adjusted_cash_amount",
      "type": "float",
      "desc": "折算到当前股本后的每股现金分红金额"
    },
    {
      "name": "currency",
      "type": "string",
      "desc": "币种，如 USD"
    },
    {
      "name": "declaration_date",
      "type": "string",
      "desc": "宣布日 YYYYMMDD"
    },
    {
      "name": "record_date",
      "type": "string",
      "desc": "登记日 YYYYMMDD"
    },
    {
      "name": "pay_date",
      "type": "string",
      "desc": "支付日 YYYYMMDD"
    },
    {
      "name": "frequency",
      "type": "int",
      "desc": "年化分红次数（如 4 表示季付）"
    },
    {
      "name": "distribution_type",
      "type": "string",
      "desc": "分红类型：recurring / special / supplemental / irregular / unknown"
    },
    {
      "name": "dividend_factor",
      "type": "float",
      "desc": "该次除息的现金分红调整因子（单次值，不随后续分红变化）。对日期 D 的价格做分红调整时，连乘除息日严格晚于 D 的全部 dividend_factor；拆股请用 us_daily.adj_factor"
    }
  ],
  "returnExample": "  ts_code ex_dividend_date  cash_amount  split_adjusted_cash_amount currency declaration_date record_date   pay_date  frequency distribution_type  dividend_factor\n0    AAPL         20250815         0.26                      0.26      USD         20250731    20250818   20250814          4           recurring           0.997412\n1    AAPL         20250515         0.26                      0.26      USD         20250501    20250515   20250515          4           recurring           0.997412\n2    AAPL         20250214         0.25                      0.25      USD         20250130    20250218   20250213          4           recurring           0.997510",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 按股票 + 除息日区间\ndf = pro.us_dividends(\n    ts_code=\"AAPL\",\n    start_date=\"20261230\",\n    end_date=\"20261230\",\n)\n\n# 按除息日（trade_date 与 ex_dividend_date 等价，均按除息日过滤）\ndf = pro.us_dividends(trade_date=\"20261230\")\n\n# 仅常规分红\ndf = pro.us_dividends(\n    ts_code=\"MSFT\",\n    start_date=\"20261230\",\n    end_date=\"20261230\",\n    distribution_type=\"recurring\",\n)\n\n# 对历史价 D 做现金分红调整：连乘除息日严格晚于 D 的全部 dividend_factor\n# factors = df.loc[df[\"ex_dividend_date\"] > \"20240101\", \"dividend_factor\"]\n# adj = factors.prod() if len(factors) else 1.0\nprint(df)"
});

API_CONFIG.push({
  "id": "us_mins",
  "title": "美股历史分钟 1min",
  "subtitle": "us_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_mins",
  "description": "获取美股历史 1 分钟 K 线。支持按时间范围查询或按 trade_time 拉取该分钟全市场截面。trade_time 为美东墙钟（K 线开始时刻）；vol 为股 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "港美股",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "trade_time 为美东墙钟（K 线开始时刻）；vol 为股"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "AAPL",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount",
    "vwap",
    "transactions"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().us_mins(ts_code=\"AAPL\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"AAPL\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间（美东）"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "float",
      "desc": "成交量（股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "vwap",
      "type": "float",
      "desc": "成交量加权均价"
    },
    {
      "name": "transactions",
      "type": "int",
      "desc": "成交笔数"
    }
  ],
  "returnExample": "   ts_code           trade_time      open     close      high     low          vol        amount      vwap  transactions\n0      AAPL  2026-11-10 19:00:00  348.8300  348.8000  348.8300  348.80   887.289386  3.095056e+05  348.8215            32\n1      AAPL  2026-11-10 18:58:00  348.8200  348.7600  348.8200  348.76   242.480373  8.457645e+04  348.7971            11\n2      AAPL  2026-11-10 18:57:00  348.8100  348.8100  348.8100  348.81   122.000000  4.255738e+04  348.8310             9",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().us_mins(ts_code=\"AAPL\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "rt_us_k",
  "title": "美股实时行情",
  "subtitle": "rt_us_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_us_k",
  "description": "通过 独立权限 Python SDK 获取美股实时行情数据。使用 pip 安装/升级后，填入授权码即可调用",
  "meta": {
    "group": "港美股",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "name 需 fields 显式请求"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码，多个用逗号分隔，如 AAPL,TSLA,GOOGL"
    }
  ],
  "exampleParams": {
    "ts_code": "AAPL,TSLA,GOOGL"
  },
  "defaultFields": [
    "ts_code",
    "close",
    "open",
    "high",
    "low",
    "pre_close",
    "change",
    "pct_chg",
    "vol",
    "amount",
    "date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_us_k(\n    ts_code='AAPL,TSLA,GOOGL'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_us_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"AAPL,TSLA,GOOGL\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅（小数形式）"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "行情时间（默认返回）"
    }
  ],
  "returnExample": "  ts_code    close    open      high     low  pre_close  change  pct_chg       vol      amount                 date\n0    AAPL  259.510  258.20  259.7499  256.53     253.50   6.010   0.0237   8199804  2116103699  2026-04-08 09:09:07\n1   GOOGL  315.485  320.99  322.0525  315.26     305.46  10.025   0.0328   8576079  2727216632  2026-04-08 09:09:07\n2    TSLA  352.480  364.00  364.5000  351.70     346.65   5.830   0.0168  18255232  6511629828  2026-04-08 09:09:07",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 实时行情\ndf = pro.rt_us_k(\n    ts_code='AAPL,TSLA,GOOGL'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_us_idx_k",
  "title": "美股指数实时行情",
  "subtitle": "rt_us_idx_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_us_idx_k",
  "description": "通过 独立权限 Python SDK 获取美股指数实时行情。权限与美股实时行情相同。使用 pip 安装/升级后，填入授权码即可调用",
  "meta": {
    "group": "港美股",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "name 需 fields 显式请求"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码，多个用逗号分隔，如 SPX,DJI,IXIC,NDX；不传或空返回全部"
    }
  ],
  "exampleParams": {
    "ts_code": "SPX,DJI,IXIC,NDX"
  },
  "defaultFields": [
    "ts_code",
    "close",
    "open",
    "high",
    "low",
    "pre_close",
    "change",
    "pct_chg",
    "vol",
    "amount",
    "date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 美股指数实时行情\ndf = pro.rt_us_idx_k(\n    ts_code='SPX,DJI,IXIC,NDX'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_us_idx_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"SPX,DJI,IXIC,NDX\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码（DJI / IXIC / NDX / SPX）"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅（小数形式）"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "行情时间"
    }
  ],
  "returnExample": "  ts_code     close      open      high       low  pre_close  change  pct_chg         vol  amount                 date\n0     DJI  53414.25  53584.89  53635.35  53289.88   53686.11 -271.86  -0.0051   381137227       0  2026-09-04 16:33:30\n1    IXIC  26506.99  26587.90  26628.58  26444.84   26584.06  -77.07  -0.0029  5604391920       0  2026-09-04 17:15:59\n2     NDX  29544.16  29539.57  29655.22  29440.15   29482.32   61.84   0.0021  1141187419       0  2026-09-04 17:15:59\n3     SPX   7718.60   7750.19   7750.19   7706.12    7747.71  -29.11  -0.0038  2531375980       0  2026-09-04 16:33:06",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 美股指数实时行情\ndf = pro.rt_us_idx_k(\n    ts_code='SPX,DJI,IXIC,NDX'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "rt_us_fut_k",
  "title": "美国期货实时行情",
  "subtitle": "rt_us_fut_k",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "rt_us_fut_k",
  "description": "获取美国大宗商品期货实时行情（COMEX / NYMEX / CBOT 等），如黄金、原油、铜、大豆等。国内期货请使用 rt_fut_k。覆盖交易所：COMEX（贵金属）、NYMEX（能源）、CBOT（农产品）等",
  "meta": {
    "group": "港美股",
    "dateField": "date",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "仅 country_code=USA"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "合约代码，支持通配符 * 与逗号分隔，如 GC*、CL*；不传或 * 表示全部"
    },
    {
      "name": "exchange_code",
      "type": "string",
      "desc": "交易所代码（可选），如 COMEX、NYMEX、CBOT"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "返回字段（可选），逗号分隔"
    }
  ],
  "exampleParams": {
    "ts_code": "GC*",
    "exchange_code": "COMEX"
  },
  "defaultFields": [
    "ts_code",
    "name",
    "pre_close",
    "high",
    "open",
    "low",
    "close",
    "vol",
    "change",
    "pct_chg",
    "open_interest",
    "date",
    "exchange_code"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 美国期货实时行情\ndf = pro.rt_us_fut_k(\n    ts_code='GC*,CL*',\n    exchange_code='COMEX'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"rt_us_fut_k\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"GC*\",\"exchange_code\":\"COMEX\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "合约代码（如 GC26Z、CL26Z）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "合约名称"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收价（按合约价位精度，如原油 2 位小数）"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（美国期货无成交额字段）"
    },
    {
      "name": "change",
      "type": "float",
      "desc": "涨跌额（close - pre_close，按价位精度四舍五入）"
    },
    {
      "name": "pct_chg",
      "type": "float",
      "desc": "涨跌幅（小数形式，如 0.0124 表示 1.24%）"
    },
    {
      "name": "open_interest",
      "type": "int",
      "desc": "持仓量"
    },
    {
      "name": "date",
      "type": "string",
      "desc": "行情时间"
    },
    {
      "name": "exchange_code",
      "type": "string",
      "desc": "交易所代码（COMEX / NYMEX / CBOT 等）"
    }
  ],
  "returnExample": "    ts_code        name  pre_close     high     open      low    close         vol  change  pct_chg  open_interest                 date exchange_code\n0     GC26Z  COMEX黄金2612    2650.1  2655.0  2648.0  2645.5  2652.3           0    2.2   0.0008          12540  2026-09-06 23:25:54         COMEX\n1     CL26Z  NYMEX原油2612      68.45    68.9    68.2    68.1    68.55   394360000    0.87   0.0102         203637  2026-09-07 15:32:42         NYMEX\n2    HG27Z  COMEX铜2712         4.12    4.15    4.10    4.08    4.13           0    0.01   0.0024            512  2026-09-06 23:25:52         COMEX",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 美国期货实时行情\ndf = pro.rt_us_fut_k(\n    ts_code='GC*,CL*',\n    exchange_code='COMEX'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "stk_mins",
  "title": "股票历史分钟",
  "subtitle": "stk_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_mins",
  "description": "获取 A 股历史分钟行情（24年6月起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求。 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "000001.SZ",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().stk_mins(ts_code=\"000001.SZ\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"000001.SZ\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time   open  close   high    low      vol       amount\n0     000001.SZ  2026-05-28 15:00:00  10.65  10.66  10.66  10.65  1275000  13591500.01\n1     000001.SZ  2026-05-28 14:59:00  10.65  10.65  10.65  10.65        0         0.00\n2     000001.SZ  2026-05-28 14:58:00  10.65  10.65  10.65  10.65    19200    204480.00",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().stk_mins(ts_code=\"000001.SZ\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "idx_mins",
  "title": "指数历史分钟",
  "subtitle": "idx_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "idx_mins",
  "description": "获取指数历史分钟行情（24年7月起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "000001.SH",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().idx_mins(ts_code=\"000001.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"idx_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"000001.SH\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time      open     close      high       low         vol       amount\n0     000001.SH  2026-05-28 15:00:00  4097.742  4098.636  4098.636  4097.742   624474800  13300342800\n1     000001.SH  2026-05-28 14:59:00  4097.638  4097.638  4097.638  4097.638           0            0\n2     000001.SH  2026-05-28 14:58:00  4097.670  4097.638  4097.689  4097.638    22350700    515385504",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().idx_mins(ts_code=\"000001.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "etf_mins",
  "title": "ETF 历史分钟",
  "subtitle": "etf_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_mins",
  "description": "获取 ETF 历史分钟行情（24年7月起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "510300.SH",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().etf_mins(ts_code=\"510300.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"510300.SH\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time   open  close   high    low      vol       amount\n0     513520.SH  2026-06-11 15:00:00  2.252  2.254  2.254  2.252  1728400   3895500.99\n1     513520.SH  2026-06-11 14:59:00  2.250  2.252  2.252  2.250  1148300   2585158.00",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().etf_mins(ts_code=\"510300.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "cb_mins",
  "title": "可转债历史分钟",
  "subtitle": "cb_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_mins",
  "description": "获取可转债历史分钟行情（25年5月6日起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().cb_mins(ts_code=\"600000.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可转债代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time     open    close     high      low    vol  amount\n0     128127.SZ  2025-05-30 15:00:00  112.544  112.544  112.544  112.544   1500   16881\n1     128127.SZ  2025-05-30 14:59:00  112.545  112.545  112.545  112.545      0       0\n2     128127.SZ  2025-05-30 14:58:00  112.545  112.545  112.545  112.545      0       0\n3     128127.SZ  2025-05-30 14:57:00  112.489  112.545  112.545  112.489   5600   63017\n4     128127.SZ  2025-05-30 14:56:00  112.489  112.489  112.543  112.489   1700   19124",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().cb_mins(ts_code=\"600000.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "hk_mins",
  "title": "港股历史分钟",
  "subtitle": "hk_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_mins",
  "description": "获取港股历史分钟行情（24年7月起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "00001.HK",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().hk_mins(ts_code=\"00001.HK\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"00001.HK\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "港股代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "最新价/收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量（股）"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time   open  close   high    low     vol    amount\n0     00001.HK  2026-05-28 16:00:00  48.20  48.25  48.30  48.15   125000   6028125\n1     00001.HK  2026-05-28 15:59:00  48.15  48.20  48.20  48.10    82000   3952400\n2     00001.HK  2026-05-28 14:52:00  48.10  48.15  48.18  48.05    56000   2696400",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().hk_mins(ts_code=\"00001.HK\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "fut_mins",
  "title": "期货历史分钟",
  "subtitle": "fut_mins",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_mins",
  "description": "获取期货历史分钟行情（26年7月起），支持 1min、5min 等频率，可按时间范围查询或按单日时间点查询全量。按时间范围查询时，单次最多拉取 31 天数据，start_date 与 end_date 间隔不超过 1 个月；更长区间请分段请求 历史分钟：须 ts_code + start_date/end_date（或 trade_date）；freq 支持 1min～60min；仅 trade_time 可不带代码",
  "meta": {
    "group": "实时",
    "dateField": "trade_time",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_time",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "按区间或单日查询时必选。TS 代码；逗号分隔最多 10 个"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。区间起点，如 2026-11-02 09:30:00；与 end_date 成对（可用 start_time）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。区间终点；与 start_date 成对，跨度不超过 31 天（可用 end_time）"
    },
    {
      "name": "freq",
      "type": "string",
      "desc": "可选。K 线周期：1min～60min（如 1min、5min、15min）"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。单日 YYYYMMDD，须配合 ts_code（展开为当日 00:00～23:59）"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "可选。精确到分钟；仅此参数时可不带 ts_code"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "start_date": "2026-11-02 09:30:00",
    "end_date": "2026-11-03 15:00:00",
    "freq": "1min"
  },
  "defaultFields": [
    "ts_code",
    "trade_time",
    "open",
    "close",
    "high",
    "low",
    "vol",
    "amount"
  ],
  "code": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().fut_mins(ts_code=\"600000.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_mins\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"start_date\":\"2026-11-02 09:30:00\",\"end_date\":\"2026-11-03 15:00:00\",\"freq\":\"1min\"}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "期货合约代码"
    },
    {
      "name": "trade_time",
      "type": "string",
      "desc": "交易时间"
    },
    {
      "name": "open",
      "type": "float",
      "desc": "开盘价"
    },
    {
      "name": "close",
      "type": "float",
      "desc": "收盘价"
    },
    {
      "name": "high",
      "type": "float",
      "desc": "最高价"
    },
    {
      "name": "low",
      "type": "float",
      "desc": "最低价"
    },
    {
      "name": "vol",
      "type": "int",
      "desc": "成交量"
    },
    {
      "name": "amount",
      "type": "float",
      "desc": "成交额"
    }
  ],
  "returnExample": "       ts_code           trade_time   open  close   high    low  vol   amount\n0    pb2609.SHF  2026-07-03 15:00:00  15910  15905  15910  15900  123  9782025\n1    pb2609.SHF  2026-07-03 14:59:00  15900  15910  15910  15900   70  5567750\n2    pb2609.SHF  2026-07-03 14:58:00  15905  15900  15905  15900   20  1590200",
  "codePy": "import tinyshare as tt\n\ntoken = \"your_token\"\ntt.set_token(token)\ntt_df = tt.pro_api().fut_mins(ts_code=\"600000.SH\", start_date=\"2026-11-02 09:30:00\", end_date=\"2026-11-03 15:00:00\", freq='1min')\nprint(tt_df)"
});

API_CONFIG.push({
  "id": "etf_list",
  "title": "ETF 基础列表",
  "subtitle": "etf_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "etf_list",
  "description": "获取 ETF 基础信息列表（ts_code、symbol、name）。无需订阅权限；支持 limit / offset 分页。可在下方「在线查询」分页浏览，并对当前页结果做本地搜索。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。ETF 代码，如 159001.SZ"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "可选。ETF 代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "可选。名称精确匹配"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数，默认/最大 6000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    }
  ],
  "exampleParams": {},
  "defaultFields": [
    "ts_code",
    "symbol",
    "name"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_basic()\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"etf_list\",\n    \"auth_code\": \"your_token\"\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "ETF 代码"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "ETF 代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "ETF 名称"
    }
  ],
  "returnExample": "     ts_code  symbol        name\n0  159001.SZ  159001  货币ETF易方达\n1  159003.SZ  159003    招商快线ETF\n2  159005.SZ  159005   快钱ETF汇添富",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.etf_basic()\nprint(df)"
});

API_CONFIG.push({
  "id": "cb_list",
  "title": "可转债列表",
  "subtitle": "cb_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cb_list",
  "description": "可转债列表。独立权限，POST /api。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH；支持逗号分隔多个"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，超出按 max_limit 截断"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "ts_code": "600000.SH",
    "limit": 5
  },
  "defaultFields": [
    "ts_code",
    "symbol",
    "name"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.cb_list(\n    ts_code=\"600000.SH\",\n    limit=\"5\",\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cb_list\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ts_code\":\"600000.SH\",\"limit\":5}\n  }'"
});

API_CONFIG.push({
  "id": "fut_list",
  "title": "期货基础列表",
  "subtitle": "fut_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "fut_list",
  "description": "获取期货合约基础信息列表（ts_code、symbol、name）。ts_code 带交易所后缀，如 a2607.DCE。无需订阅权限；支持 limit / offset 分页。可在下方「在线查询」分页浏览，并对当前页结果做本地搜索。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。合约代码，如 a2607.DCE"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "可选。合约代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "可选。名称精确匹配"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数，默认/最大 6000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    }
  ],
  "exampleParams": {},
  "defaultFields": [
    "ts_code",
    "symbol",
    "name"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_basic()\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"fut_list\",\n    \"auth_code\": \"your_token\"\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "合约代码，后缀为交易所代码（见下方说明）"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "合约代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "合约名称"
    }
  ],
  "returnExample": "    ts_code  symbol    name\n0  a2607.DCE  a2607  豆一2607\n1  a2609.DCE  a2609  豆一2609\n2  a2611.DCE  a2611  豆一2611",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.fut_basic()\nprint(df)"
});

API_CONFIG.push({
  "id": "hk_list",
  "title": "港股基础列表",
  "subtitle": "hk_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "hk_list",
  "description": "获取港股基础信息列表（ts_code、symbol、name）。无需订阅权限；支持 limit / offset 分页。可在下方「在线查询」分页浏览，并对当前页结果做本地搜索。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。港股代码，如 00700.HK"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "可选。港股代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "可选。名称精确匹配"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数，默认/最大 6000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    }
  ],
  "exampleParams": {},
  "defaultFields": [
    "ts_code",
    "symbol",
    "name"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hk_basic()\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"hk_list\",\n    \"auth_code\": \"your_token\"\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "港股代码"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "港股代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "港股名称"
    }
  ],
  "returnExample": "    ts_code  symbol    name\n0  00001.HK  00001      长和\n1  00002.HK  00002    中电控股\n2  00003.HK  00003  香港中华煤气",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.hk_basic()\nprint(df)"
});

API_CONFIG.push({
  "id": "idx_list",
  "title": "指数基础列表",
  "subtitle": "idx_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "idx_list",
  "description": "获取指数基础信息列表（ts_code、symbol、name）。无需订阅权限；支持 limit / offset 分页。可在下方「在线查询」分页浏览，并对当前页结果做本地搜索。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。指数代码，如 000001.SH"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "可选。指数代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "可选。名称精确匹配"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数，默认/最大 6000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    }
  ],
  "exampleParams": {},
  "defaultFields": [
    "ts_code",
    "symbol",
    "name"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.idx_basic()\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"idx_list\",\n    \"auth_code\": \"your_token\"\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "指数代码"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "指数代码（不含后缀）"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "指数名称"
    }
  ],
  "returnExample": "     ts_code  symbol    name\n0  000001.SH  000001    上证指数\n1  000002.SH  000002    Ａ股指数\n2  000003.SH  000003    Ｂ股指数\n3  000004.SH  000004    工业指数",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.idx_basic()\nprint(df)"
});

API_CONFIG.push({
  "id": "us_list",
  "title": "美股基础列表",
  "subtitle": "us_list",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "us_list",
  "description": "获取美股基础信息列表（代码、名称、交易所、类型、上市状态等）。无需订阅权限。默认只返回上市（list_status=L）；单次最多 6000 条，可用 limit / offset 分页。可在下方「在线查询」分页浏览，并对当前页结果做本地搜索。基础列表无需单独开通，任意有效授权码即可调用",
  "meta": {
    "group": "基础信息",
    "dateField": "-",
    "codeField": "ts_code",
    "keyFields": "ts_code",
    "account": "否",
    "note": "基础列表无需单独开通，任意有效授权码即可调用"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。美股代码，如 AAPL、MSFT"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "可选。股票代码，通常与 ts_code 相同"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "可选。名称精确匹配"
    },
    {
      "name": "exchange",
      "type": "string",
      "desc": "可选。交易所，如 NASDAQ、NYSE、AMEX"
    },
    {
      "name": "mic",
      "type": "string",
      "desc": "可选。交易所 MIC，如 XNAS、XNYS、XASE"
    },
    {
      "name": "type",
      "type": "string",
      "desc": "可选。证券类型，如 CS（普通股）、ETF、ADRC"
    },
    {
      "name": "list_status",
      "type": "string",
      "desc": "可选。上市状态，默认 L（上市）；D 退市；* 或 ALL 返回全部"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数，默认/最大 6000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    }
  ],
  "exampleParams": {},
  "defaultFields": [
    "ts_code",
    "symbol",
    "name",
    "exchange",
    "mic",
    "type",
    "list_status",
    "curr_type",
    "cik",
    "composite_figi",
    "delist_date"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 默认仅上市；单次最多 6000 条\ndf = pro.us_basic()\nprint(df)\n\n# 按代码 / 交易所 / 类型筛选\ndf = pro.us_basic(ts_code='AAPL', exchange='NASDAQ', type='CS')\n\n# 查退市：list_status='D'；上市+退市：list_status='*'\ndf = pro.us_basic(list_status='D', limit=100)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"us_list\",\n    \"auth_code\": \"your_token\"\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "美股代码"
    },
    {
      "name": "symbol",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "名称"
    },
    {
      "name": "exchange",
      "type": "string",
      "desc": "交易所（NASDAQ / NYSE / AMEX 等）"
    },
    {
      "name": "mic",
      "type": "string",
      "desc": "交易所 MIC，如 XNAS、XNYS"
    },
    {
      "name": "type",
      "type": "string",
      "desc": "证券类型，如 CS、ETF"
    },
    {
      "name": "list_status",
      "type": "string",
      "desc": "上市状态 L/D"
    },
    {
      "name": "curr_type",
      "type": "string",
      "desc": "交易货币，如 USD"
    },
    {
      "name": "cik",
      "type": "string",
      "desc": "SEC CIK"
    },
    {
      "name": "composite_figi",
      "type": "string",
      "desc": "Composite FIGI"
    },
    {
      "name": "delist_date",
      "type": "string",
      "desc": "退市日期 YYYYMMDD（上市为空）"
    }
  ],
  "returnExample": "  ts_code symbol                 name exchange   mic type list_status curr_type         cik composite_figi delist_date\n0    AAPL   AAPL           Apple Inc.   NASDAQ  XNAS   CS           L       USD  0000320193   BBG000B9XRY4        None\n1    MSFT   MSFT  Microsoft Corporation   NASDAQ  XNAS   CS           L       USD  0000789019   BBG000BPH459        None\n2    NVDA   NVDA   NVIDIA Corporation   NASDAQ  XNAS   CS           L       USD  0001045810   BBG000BBJQV0        None",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 默认仅上市；单次最多 6000 条\ndf = pro.us_basic()\nprint(df)\n\n# 按代码 / 交易所 / 类型筛选\ndf = pro.us_basic(ts_code='AAPL', exchange='NASDAQ', type='CS')\n\n# 查退市：list_status='D'；上市+退市：list_status='*'\ndf = pro.us_basic(list_status='D', limit=100)"
});

API_CONFIG.push({
  "id": "news",
  "title": "新闻快讯",
  "subtitle": "news",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "news",
  "description": "获取新闻短讯、快讯数据，支持按来源筛选；来源含新浪财经、东方财富、同花顺、金十数据、华尔街见闻、财联社等。未传 src 时不限来源。可通过 limit / offset 分批拉取（单次最多 1500 条）。可在下方「在线查询」预览最近 5 条。",
  "meta": {
    "group": "资讯",
    "dateField": "datetime",
    "codeField": "-",
    "keyFields": "datetime",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "start_date",
      "type": "string",
      "desc": "开始时间，格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "结束时间，格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "src",
      "type": "string",
      "desc": "可选。新闻来源：sina-新浪财经，eastmoney-东方财富，10jqka-同花顺，jin10-金十数据（别名 jinshi），wallstreetcn-华尔街见闻，cls-财联社；多个用英文逗号分隔"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认 1500；最大 1500（超出视为 1500）"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，用于分页；与 limit 配合分批拉取"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。指定返回字段，逗号分隔；默认 datetime,content；需来源时可加 src，如 datetime,content,src"
    }
  ],
  "exampleParams": {
    "start_date": "2025-12-29 00:00:00",
    "end_date": "2025-12-29 24:00:00",
    "src": "cls",
    "limit": 500,
    "offset": 0
  },
  "defaultFields": [
    "datetime",
    "content"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 快讯\ndf = pro.news(\n    start_date='2025-12-29 00:00:00',\n    end_date='2025-12-29 24:00:00',\n    src='cls',  # 可选：sina/eastmoney/10jqka/jin10(jinshi)/wallstreetcn/cls，逗号可多选\n    limit=500,\n    offset=0,\n    fields='datetime,content,src'  # 可选；默认 datetime,content\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"news\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"2025-12-29 00:00:00\",\"end_date\":\"2025-12-29 24:00:00\",\"src\":\"cls\",\"limit\":500,\"offset\":0}\n  }'",
  "returnFields": [
    {
      "name": "datetime",
      "type": "string",
      "desc": "发布时间，格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "content",
      "type": "string",
      "desc": "新闻快讯内容"
    },
    {
      "name": "src",
      "type": "string",
      "desc": "新闻来源代码（默认不返回，需通过 fields 指定）：sina / eastmoney / 10jqka / jin10 / wallstreetcn / cls"
    }
  ],
  "returnExample": "   datetime                                            content\n0  2026-03-01 12:08:38  美以开打伊朗 中东航班大乱 受美国与以色列2月28日对伊朗发动袭击影响，中东地区多个国家关闭...\n1  2026-03-01 12:04:58  【特朗普宣称外交解决伊朗问题将\"比以前容易得多\"】财联社3月1日电，在美国和以色列袭击造成伊...\n2  2026-03-01 12:04:41  特朗普宣称外交解决伊朗问题将\"比以前容易得多\" 在美国和以色列袭击造成伊朗最高领袖哈梅内伊遇...",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 快讯\ndf = pro.news(\n    start_date='2025-12-29 00:00:00',\n    end_date='2025-12-29 24:00:00',\n    src='cls',  # 可选：sina/eastmoney/10jqka/jin10(jinshi)/wallstreetcn/cls，逗号可多选\n    limit=500,\n    offset=0,\n    fields='datetime,content,src'  # 可选；默认 datetime,content\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "major_news",
  "title": "长新闻",
  "subtitle": "major_news",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "major_news",
  "description": "获取长新闻数据",
  "meta": {
    "group": "资讯",
    "dateField": "pub_time",
    "codeField": "-",
    "keyFields": "pub_time, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "start_date",
      "type": "string",
      "desc": "开始时间，格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "结束时间，格式：YYYY-MM-DD HH:mm:ss"
    }
  ],
  "exampleParams": {
    "start_date": "2025-12-29 00:00:00",
    "end_date": "2025-12-29 24:00:00"
  },
  "defaultFields": [
    "title",
    "pub_time",
    "src",
    "url",
    "content"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 长新闻\ndf = pro.major_news(\n    start_date='2025-12-29 00:00:00',\n    end_date='2025-12-29 24:00:00'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"major_news\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"2025-12-29 00:00:00\",\"end_date\":\"2025-12-29 24:00:00\"}\n  }'",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - 长新闻\ndf = pro.major_news(\n    start_date='2025-12-29 00:00:00',\n    end_date='2025-12-29 24:00:00'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "cctv_news",
  "title": "CCTV 新闻",
  "subtitle": "cctv_news",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "cctv_news",
  "description": "获取 CCTV 新闻。数据自 2020 起覆盖，按日期查询",
  "meta": {
    "group": "资讯",
    "dateField": "date",
    "codeField": "-",
    "keyFields": "date, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "date",
      "type": "string",
      "desc": "日期，格式：YYYYMMDD，如 20181211"
    }
  ],
  "exampleParams": {
    "date": "20261230"
  },
  "defaultFields": [
    "date",
    "title",
    "content"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - CCTV 新闻\ndf = pro.cctv_news(\n    date='20261230'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"cctv_news\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"date\":\"20261230\"}\n  }'",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\n# 调用示例 - CCTV 新闻\ndf = pro.cctv_news(\n    date='20261230'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "anns_d",
  "title": "公告信息",
  "subtitle": "anns_d",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "anns_d",
  "description": "获取 A 股上市公司公告信息。数据自 2023 起覆盖（另有2012～2022年的CSV数据），实时更新。支持按公告日拉取全市场，或按股票代码 + 日期区间查询；单次最多 2000 条，可用 limit / offset 分页拉取",
  "meta": {
    "group": "资讯",
    "dateField": "ann_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, ann_date, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD；按该日拉取全市场公告；与 limit、offset 配合分页（单次最多 2000 条）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。股票代码，如 600519.SH；与 start_date、end_date 组合，按代码在区间内查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，最大 2000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页拉取"
    }
  ],
  "exampleParams": {
    "ann_date": "20261230"
  },
  "defaultFields": [
    "ann_date",
    "ts_code",
    "name",
    "title",
    "url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按公告日（全市场某日）\ndf = pro.anns_d(ann_date='20261230', limit=2000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.anns_d(ts_code='600519.SH', start_date='20261230', end_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"anns_d\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"ann_date\":\"20261230\"}\n  }'",
  "returnFields": [
    {
      "name": "ann_date",
      "type": "string",
      "desc": "公告日期（YYYYMMDD）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票简称"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "公告标题"
    },
    {
      "name": "url",
      "type": "string",
      "desc": "公告详情页链接"
    }
  ],
  "returnExample": "      ann_date    ts_code  name                        title                                                url\n0     20260331  920505.BJ  九菱科技                  2025年年度报告摘要  https://s....\n1     20260331  002024.SZ  ST易购                    2025年年度报告  https://s....\n2     20260331  002024.SZ  ST易购                  2025年年度报告摘要  https://s....\n3     20260331  300750.SZ  宁德时代              H股公告（董事会会议召开日期）  https://s....",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按公告日（全市场某日）\ndf = pro.anns_d(ann_date='20261230', limit=2000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.anns_d(ts_code='600519.SH', start_date='20261230', end_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "research_report",
  "title": "券商研报",
  "subtitle": "research_report",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "research_report",
  "description": "获取券商研究报告（个股、行业、宏观等）。数据自 2021 起覆盖，每日增量更新；另有 2017～2021 年的历史csv文件。支持按研报日拉取全市场，或按类别、股票代码、券商、行业及日期区间筛选",
  "meta": {
    "group": "资讯",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。研报日期，格式 YYYYMMDD；按该日拉取"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD"
    },
    {
      "name": "report_type",
      "type": "string",
      "desc": "可选。研报类别：个股研报 / 行业研报 / 宏观研究"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。股票代码，如 600519.SH"
    },
    {
      "name": "inst_csname",
      "type": "string",
      "desc": "可选。券商简称"
    },
    {
      "name": "ind_name",
      "type": "string",
      "desc": "可选。行业名称"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。指定返回字段，如 trade_date,title,abstr,url；默认不含 abstr"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "defaultFields": [
    "trade_date",
    "title",
    "report_type",
    "author",
    "name",
    "ts_code",
    "inst_csname",
    "ind_name",
    "url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按研报日期（某日全市场）\ndf = pro.research_report(trade_date='20261230')\n\n# 按股票代码 + 起止日期\ndf = pro.research_report(ts_code='600519.SH', start_date='20261230', end_date='20261230')\n\n# 含研报摘要（默认不返回 abstr，需通过 fields 指定）\ndf = pro.research_report(\n    ts_code='600519.SH',\n    start_date='20261230',\n    end_date='20261230',\n    fields='trade_date,title,abstr,url'\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"research_report\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "returnFields": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "研报发布日期（YYYYMMDD）"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "研报标题"
    },
    {
      "name": "report_type",
      "type": "string",
      "desc": "研报类别：个股研报 / 行业研报 / 宏观研究等"
    },
    {
      "name": "author",
      "type": "string",
      "desc": "作者"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票名称（非个股研报时可能为空）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "inst_csname",
      "type": "string",
      "desc": "机构简称"
    },
    {
      "name": "ind_name",
      "type": "string",
      "desc": "行业名称"
    },
    {
      "name": "url",
      "type": "string",
      "desc": "PDF 下载链接"
    },
    {
      "name": "abstr",
      "type": "string",
      "desc": "研报摘要（默认不返回，需通过 fields 指定）"
    }
  ],
  "returnExample": "  trade_date                                       title report_type  ...   inst_csname ind_name                                                url\n0   20260516                        北京市稀缺算力资源，北京数据集团控股赋能        个股研报  ...          中邮证券    IT服务Ⅱ  https://pdf.dfcfw.com/pdf/H3_AP202605151822359...\n1   20260516                                   科技行情结束了吗？        宏观研究  ...          华金证券      NaN  https://pdf.dfcfw.com/pdf/H3_AP202605161822376...",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按研报日期（某日全市场）\ndf = pro.research_report(trade_date='20261230')\n\n# 按股票代码 + 起止日期\ndf = pro.research_report(ts_code='600519.SH', start_date='20261230', end_date='20261230')\n\n# 含研报摘要（默认不返回 abstr，需通过 fields 指定）\ndf = pro.research_report(\n    ts_code='600519.SH',\n    start_date='20261230',\n    end_date='20261230',\n    fields='trade_date,title,abstr,url'\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "org_survey",
  "title": "机构调研纪要",
  "subtitle": "org_survey",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "org_survey",
  "description": "机构调研纪要。独立权限，POST /api。支持 notice_date、receive_date 或 start_date/end_date 查询；单次最多 400 条。数据自 20261202 起持续更新",
  "meta": {
    "group": "资讯",
    "dateField": "notice_date",
    "codeField": "ts_code",
    "keyFields": "info_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "notice_date",
      "type": "string",
      "desc": "可选。公告日期，格式 YYYYMMDD"
    },
    {
      "name": "receive_date",
      "type": "string",
      "desc": "可选。接待开始日期，格式 YYYYMMDD"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。公告日期区间起点（含），格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。公告日期区间终点（含），格式 YYYYMMDD"
    },
    {
      "name": "start_time",
      "type": "string",
      "desc": "可选。同 start_date（YYYYMMDD）"
    },
    {
      "name": "end_time",
      "type": "string",
      "desc": "可选。同 end_date（YYYYMMDD）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 600000.SH"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，最大 400"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "notice_date": "20261202",
    "limit": 10
  },
  "defaultFields": [
    "notice_date",
    "receive_date",
    "ts_code",
    "name",
    "org_count",
    "orgs",
    "org_types",
    "receive_way",
    "receptionist",
    "content",
    "pdf_url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.org_survey(\n    notice_date=\"20261202\",\n    limit=10,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"org_survey\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"notice_date\":\"20261202\",\"limit\":10}\n  }'",
  "returnFields": [
    {
      "name": "notice_date",
      "type": "string",
      "defaultShow": true,
      "desc": "公告日期"
    },
    {
      "name": "receive_date",
      "type": "string",
      "defaultShow": true,
      "desc": "接待开始日期"
    },
    {
      "name": "ts_code",
      "type": "string",
      "defaultShow": true,
      "desc": "TS 代码"
    },
    {
      "name": "name",
      "type": "string",
      "defaultShow": true,
      "desc": "股票简称"
    },
    {
      "name": "org_count",
      "type": "int",
      "defaultShow": true,
      "desc": "参与机构家数"
    },
    {
      "name": "orgs",
      "type": "string",
      "defaultShow": true,
      "desc": "参与机构名称，多项以；分隔"
    },
    {
      "name": "org_types",
      "type": "string",
      "defaultShow": true,
      "desc": "机构类型，多项以；分隔"
    },
    {
      "name": "receive_way",
      "type": "string",
      "defaultShow": true,
      "desc": "接待方式说明"
    },
    {
      "name": "receptionist",
      "type": "string",
      "defaultShow": true,
      "desc": "上市公司接待人员"
    },
    {
      "name": "content",
      "type": "string",
      "defaultShow": true,
      "desc": "调研纪要正文"
    },
    {
      "name": "pdf_url",
      "type": "string",
      "defaultShow": true,
      "desc": "公告 PDF 链接"
    }
  ]
});

API_CONFIG.push({
  "id": "wealth_posts",
  "title": "盘前纪要",
  "subtitle": "wealth_posts",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "wealth_posts",
  "description": "盘前纪要。独立权限，POST /api。支持 publish_date 或 start_date/end_date（亦可 start_time/end_time）查询；可选 keyword 过滤；单次最多 400 条。数据自 20261202 起持续更新",
  "meta": {
    "group": "资讯",
    "dateField": "publish_time",
    "codeField": "-",
    "keyFields": "post_id",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "publish_date",
      "type": "string",
      "desc": "可选。发布日期，格式 YYYYMMDD"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。发布日期区间起点（含），格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。发布日期区间终点（含），格式 YYYYMMDD"
    },
    {
      "name": "start_time",
      "type": "string",
      "desc": "可选。同 start_date（YYYYMMDD）"
    },
    {
      "name": "end_time",
      "type": "string",
      "desc": "可选。同 end_date（YYYYMMDD）"
    },
    {
      "name": "keyword",
      "type": "string",
      "desc": "可选。同步时的搜索关键词标签，如 盘前"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。返回条数上限，最大 400"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 N 条，与 limit 分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。返回字段，逗号分隔；不传返回默认字段"
    }
  ],
  "exampleParams": {
    "publish_date": "20261202",
    "limit": 10
  },
  "defaultFields": [
    "publish_time",
    "title",
    "author",
    "keyword",
    "content",
    "url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.wealth_posts(\n    publish_date=\"20261202\",\n    limit=10,\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"wealth_posts\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"publish_date\":\"20261202\",\"limit\":10}\n  }'",
  "returnFields": [
    {
      "name": "publish_time",
      "type": "string",
      "defaultShow": true,
      "desc": "发布时间"
    },
    {
      "name": "title",
      "type": "string",
      "defaultShow": true,
      "desc": "标题"
    },
    {
      "name": "author",
      "type": "string",
      "defaultShow": true,
      "desc": "作者昵称"
    },
    {
      "name": "keyword",
      "type": "string",
      "defaultShow": true,
      "desc": "搜索关键词标签"
    },
    {
      "name": "content",
      "type": "string",
      "defaultShow": true,
      "desc": "正文摘要或全文"
    },
    {
      "name": "url",
      "type": "string",
      "defaultShow": true,
      "desc": "原文链接"
    }
  ]
});

API_CONFIG.push({
  "id": "en_news",
  "title": "英文财经新闻",
  "subtitle": "en_news",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "en_news",
  "description": "获取英文财经快讯（Bloomberg、CNBC、FT、MarketWatch、WSJ、Reuters、AP、美联储）。未传 src 时返回全部已列来源。时间均为北京时间。单次最多 500 条，可用 limit / offset 分页",
  "meta": {
    "group": "资讯",
    "dateField": "datetime",
    "codeField": "-",
    "keyFields": "datetime, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "start_date",
      "type": "string",
      "desc": "开始时间；YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss（北京时间）。仅日期时按当天 00:00:00"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "结束时间；格式同 start_date。仅日期时按当天 23:59:59"
    },
    {
      "name": "src",
      "type": "string",
      "desc": "可选。来源代码，多个用逗号分隔；未传或 all 为全部：bloomberg（Bloomberg）、cnbc（CNBC）、ft（FT）、marketwatch（MarketWatch）、wsj（WSJ）、reuters（Reuters）、ap（AP）、fed（美联储）"
    },
    {
      "name": "keyword",
      "type": "string",
      "desc": "可选。按 title / content 模糊匹配"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认 500；最大 500"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。指定返回字段，默认 datetime,src,title,content,url"
    }
  ],
  "exampleParams": {
    "start_date": "2026-09-04 00:00:00",
    "end_date": "2026-09-04 23:59:59",
    "limit": 50,
    "offset": 0
  },
  "defaultFields": [
    "datetime",
    "src",
    "title",
    "content",
    "url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.en_news(\n    start_date='2026-09-05 00:00:00',\n    end_date='2026-09-05 23:59:59',\n    src='ft,bloomberg',  # 可选，逗号分隔；未传或 all=全部已列来源\n    keyword='Fed',             # 可选：标题或摘要模糊匹配\n    limit=200,\n    offset=0\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"en_news\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"2026-09-04 00:00:00\",\"end_date\":\"2026-09-04 23:59:59\",\"limit\":50,\"offset\":0}\n  }'",
  "returnFields": [
    {
      "name": "datetime",
      "type": "string",
      "desc": "发布时间（北京时间），格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "src",
      "type": "string",
      "desc": "来源代码：bloomberg（Bloomberg）、cnbc（CNBC）、ft（FT）、marketwatch（MarketWatch）、wsj（WSJ）、reuters（Reuters）、ap（AP）、fed（美联储）"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "新闻标题"
    },
    {
      "name": "content",
      "type": "string",
      "desc": "新闻摘要/正文片段"
    },
    {
      "name": "url",
      "type": "string",
      "desc": "原文链接"
    }
  ],
  "returnExample": "              datetime          src                                                                                                                    title                                                                                                                                          content                                                                                                             url\n0  2026-09-05 06:23:51  marketwatch                                          Micron is doubling down on AI memory chips. It could pay off big for investors.                                                                  Micron is doubling down on AI memory chips. It could pay off big for investors.   https://www.marketwatch.com/bulletins/redirect/go?g=3efa4c7b-a565-4894-8fe2-8b2e95abe958&mod=mw_rss_bulletins\n1  2026-09-05 05:43:05    bloomberg                                                            Bloom Energy, Illumina, Everpure to Join S&P 500 in September  Bloom Energy Corp., Illumina Inc. and Everpure Inc. will join the S&P 500 in the latest quarterly rebalance, S&P Dow Jones Indices said Friday.  https://www.bloomberg.com/news/articles/2026-09-04/bloom-energy-illumina-everpure-to-join-s-p-500-in-september\n2  2026-09-05 04:39:54         cnbc  U.S. sanctions Turkish bank accused of enabling Iran as Bessent says he &apos;hopes for&apos; no further bank penalties       President Donald Trump hyped the sanctions plan as \"economic D-Day\" against Iran, but the U.S. has so far taken few steps to implement it.                                      https://www.cnbc.com/2026/09/04/iran-turkey-sanctions-economy-bessent.html",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.en_news(\n    start_date='2026-09-05 00:00:00',\n    end_date='2026-09-05 23:59:59',\n    src='ft,bloomberg',  # 可选，逗号分隔；未传或 all=全部已列来源\n    keyword='Fed',             # 可选：标题或摘要模糊匹配\n    limit=200,\n    offset=0\n)\nprint(df)",
  "sourceRibbon": {
    "title": "英文资讯 · 情绪新闻",
    "sources": [
      "Bloomberg",
      "CNBC",
      "FT",
      "MarketWatch",
      "WSJ",
      "Reuters",
      "AP",
      "美联储"
    ]
  }
});

API_CONFIG.push({
  "id": "sentiment_news",
  "title": "英文情绪新闻",
  "subtitle": "sentiment_news",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "sentiment_news",
  "description": "获取带标的（tickers）、关键词（keywords）及情绪分析（insights）的英文新闻。默认返回北京时间 datetime；可按 ticker、sentiment 筛选。单次最多返回 400 条",
  "meta": {
    "group": "资讯",
    "dateField": "published_utc",
    "codeField": "-",
    "keyFields": "datetime, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "start_date",
      "type": "string",
      "desc": "开始时间；支持北京时间 YYYY-MM-DD HH:mm:ss，或 ISO UTC（如 2026-08-01T00:00:00Z）"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "结束时间；格式同 start_date"
    },
    {
      "name": "ticker",
      "type": "string",
      "desc": "可选。标的代码，如 AAPL（tickers 数组包含该代码）"
    },
    {
      "name": "sentiment",
      "type": "string",
      "desc": "可选。情绪过滤：positive / negative / neutral / mixed（基于 insights）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，默认 400；最大 400"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。指定返回字段；publisher 仅返回来源名称；image_url、published_utc 等需显式指定"
    }
  ],
  "exampleParams": {
    "start_date": "2026-08-01 00:00:00",
    "end_date": "2026-08-17 23:59:59",
    "limit": 200
  },
  "defaultFields": [
    "datetime",
    "title",
    "description",
    "article_url",
    "tickers",
    "keywords",
    "insights"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sentiment_news(\n    start_date='2026-09-05 00:00:00',\n    end_date='2026-09-05 23:59:59',\n    ticker='AAPL',           # 可选：按标的过滤\n    sentiment='positive',    # 可选：positive / negative / neutral / mixed\n    limit=200\n)\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"sentiment_news\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"2026-08-01 00:00:00\",\"end_date\":\"2026-08-17 23:59:59\",\"limit\":200}\n  }'",
  "returnFields": [
    {
      "name": "datetime",
      "type": "string",
      "desc": "发布时间（北京时间），格式：YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "新闻标题"
    },
    {
      "name": "description",
      "type": "string",
      "desc": "新闻摘要"
    },
    {
      "name": "article_url",
      "type": "string",
      "desc": "原文链接"
    },
    {
      "name": "tickers",
      "type": "array[string]",
      "desc": "关联标的代码列表，如 [\"AAPL\", \"TSLA\"]"
    },
    {
      "name": "keywords",
      "type": "array[string]",
      "desc": "关键词列表"
    },
    {
      "name": "insights",
      "type": "array[object]",
      "desc": "情绪分析列表；每项含 ticker、sentiment（positive/negative/neutral/mixed）、sentiment_reasoning"
    },
    {
      "name": "publisher",
      "type": "string",
      "desc": "来源名称（默认不返回；请求 fields 时仅返回 name 字符串）"
    },
    {
      "name": "published_utc",
      "type": "string",
      "desc": "UTC 发布时间（默认不返回，需 fields 指定）"
    },
    {
      "name": "image_url",
      "type": "string",
      "desc": "配图 URL（默认不返回，需 fields 指定）"
    }
  ],
  "returnExample": "              datetime                                                                                                                                                                                                               title                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  description                                                                                                                                                                                                                                                     article_url   tickers                                                                                                                                                                           keywords                                                                                                                                                                                                                                                                                                                                                                                                                                                                  insights\n0  2026-09-05 05:35:00  CAPR FINAL DEADLINE: ROSEN, GLOBAL INVESTOR COUNSEL, Encourages Capricor Therapeutics, Inc. Investors with Losses in Excess of $100K to Secure Counsel Before Important Deadline in Securities Class Action - CAPR  Rosen Law Firm is reminding investors in Capricor Therapeutics, Inc. (NASDAQ: CAPR) who purchased securities between December 17, 2025 and July 26, 2026 of the September 28, 2026 lead plaintiff deadline in an ongoing securities class action. The lawsuit alleges that Capricor made materially false statements regarding changes to its statistical analysis plan for Deramiocel without FDA approval, creating significant regulatory risk for the cell therapy's approval for treating Duchenne muscular dystrophy.  https://www.globenewswire.com/news-release/2026/09/04/3356829/673/en/capr-final-deadline-rosen-global-investor-counsel-encourages-capricor-therapeutics-inc-investors-with-losses-in-excess-of-100k-to-secure-counsel-before-important-deadline-in-securi.html  ['CAPR']  ['securities class action', 'lead plaintiff deadline', 'Deramiocel', 'FDA approval', 'Biologics License Application', 'Duchenne muscular dystrophy', 'statistical analysis plan']             [{'ticker': 'CAPR', 'sentiment': 'negative', 'sentiment_reasoning': 'The company is the subject of a securities class action lawsuit alleging material misstatements and omissions regarding undisclosed changes to clinical trial analysis plans without FDA agreement, creating substantial regulatory approval risk for its lead therapeutic candidate Deramiocel. Investors who purchased during the class period are seeking compensation for losses.'}]\n1  2026-09-05 05:30:00                                                                                                                       Phaos Technology Holdings (Cayman) Limited Announces Results of Extraordinary General Meeting                                                                                                                                              Phaos Technology Holdings (NYSE American: POAS) announced that shareholders approved all proposals at its Extraordinary General Meeting held on August 31, 2026, including a 15-to-1 share consolidation, increase in authorized share capital, and adoption of amended articles of association. The company will proceed with implementation and necessary regulatory filings.                                                                                             https://www.globenewswire.com/news-release/2026/09/04/3356827/0/en/phaos-technology-holdings-cayman-limited-announces-results-of-extraordinary-general-meeting.html  ['POAS']                    ['share consolidation', 'authorized share capital increase', 'extraordinary general meeting', 'shareholder approval', 'microscopy technology', 'NYSE American']  [{'ticker': 'POAS', 'sentiment': 'neutral', 'sentiment_reasoning': 'The announcement reports routine corporate actions (share consolidation and capital increase) that were approved by shareholders. While these are significant structural changes, they are presented as procedural matters without indication of positive or negative business implications. No information about financial performance, growth prospects, or operational challenges is provided.'}]\n2  2026-09-05 05:26:00                                                  Disc Medicine Investor News: If You Have Suffered Losses in Disc Medicine, Inc. (NASDAQ: IRON), You Are Encouraged to Contact The Rosen Law Firm About Your Rights                                                                                                                            Disc Medicine, Inc. (NASDAQ: IRON) received a Complete Response Letter from the FDA on February 13, 2026, rejecting its bitopertin drug application due to uncertainties requiring additional evidence. The stock fell 22% following the announcement. Rosen Law Firm is investigating potential securities fraud claims and preparing a class action lawsuit on behalf of affected shareholders.                           https://www.globenewswire.com/news-release/2026/09/04/3356826/673/en/disc-medicine-investor-news-if-you-have-suffered-losses-in-disc-medicine-inc-nasdaq-iron-you-are-encouraged-to-contact-the-rosen-law-firm-about-your-rights.html  ['IRON']                                                   ['FDA rejection', 'Complete Response Letter', 'bitopertin', 'securities class action', 'stock price decline', 'investor losses']                                                                                                                  [{'ticker': 'IRON', 'sentiment': 'negative', 'sentiment_reasoning': 'The company received an FDA rejection for its lead drug candidate (bitopertin), resulting in a 22% stock price decline. This represents a significant setback for the company's pipeline and has triggered securities litigation, indicating material harm to shareholder value.'}]",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.sentiment_news(\n    start_date='2026-09-05 00:00:00',\n    end_date='2026-09-05 23:59:59',\n    ticker='AAPL',           # 可选：按标的过滤\n    sentiment='positive',    # 可选：positive / negative / neutral / mixed\n    limit=200\n)\nprint(df)"
});

API_CONFIG.push({
  "id": "npr",
  "title": "政策法规",
  "subtitle": "npr",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "npr",
  "description": "获取国家政策法规。数据自 2017 起覆盖，单次最多 400 条，可按参数分页循环拉取",
  "meta": {
    "group": "资讯",
    "dateField": "pubtime",
    "codeField": "-",
    "keyFields": "pubtime, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "org",
      "type": "string",
      "desc": "可选。发布机构，如：国务院、国务院办公厅、国家发展改革委 等"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。发布开始时间，格式 YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。发布结束时间，格式 YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss"
    },
    {
      "name": "ptype",
      "type": "string",
      "desc": "可选。主题分类，如：科技、教育、卫生、海关 等（约 110 类）"
    }
  ],
  "exampleParams": {
    "start_date": "2026-05-01",
    "end_date": "2026-05-25"
  },
  "defaultFields": [
    "pubtime",
    "title",
    "url",
    "pcode",
    "puborg",
    "ptype"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按发布日期区间\ndf = pro.npr(start_date='2026-05-01', end_date='2026-05-25')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"npr\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"2026-05-01\",\"end_date\":\"2026-05-25\"}\n  }'",
  "returnFields": [
    {
      "name": "pubtime",
      "type": "datetime",
      "desc": "发布时间"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "标题"
    },
    {
      "name": "url",
      "type": "string",
      "desc": "政策文件原文链接"
    },
    {
      "name": "content_html",
      "type": "string",
      "desc": "正文内容"
    },
    {
      "name": "pcode",
      "type": "string",
      "desc": "发文字号，如 国发〔2025〕11号"
    },
    {
      "name": "puborg",
      "type": "string",
      "desc": "发文机关"
    },
    {
      "name": "ptype",
      "type": "string",
      "desc": "主题分类"
    }
  ],
  "returnExample": "              pubtime                                              title  ...                                             puborg                 ptype\n0   2026-05-22 17:00:00                            国务院关于推行常住地提供基本公共服务的实施意见  ...                                                国务院               综合政务\\其他\n1   2026-05-22 14:39:00                   国家发展改革委 财政部关于印发《推进生态综合补偿实施方案》的通知  ...                                        国家发展改革委 财政部  城乡建设、环境保护\\环境监测、保护与治理\n2   2026-05-20 21:13:00                国家发展改革委 国家能源局关于有序推动多用户绿电直连发展有关事项的通知  ...                                      国家发展改革委 国家能源局            国土资源、能源\\电力",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按发布日期区间\ndf = pro.npr(start_date='2026-05-01', end_date='2026-05-25')\nprint(df)"
});

API_CONFIG.push({
  "id": "monetary_policy",
  "title": "货币政策",
  "subtitle": "monetary_policy",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "monetary_policy",
  "description": "获取央行季度更新的货币政策执行报告。历史数据自 2001 年起，每年四篇；单次最多 1000 条，可一次拉取全部。支持按发布日期区间筛选",
  "meta": {
    "group": "资讯",
    "dateField": "pub_date",
    "codeField": "-",
    "keyFields": "pub_date, title",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。发布开始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。发布结束日期，格式 YYYYMMDD"
    },
    {
      "name": "fields",
      "type": "string",
      "desc": "可选。指定返回字段，如 pub_date,title,url,content_html；默认不含 content_html"
    }
  ],
  "exampleParams": {
    "start_date": "20240101",
    "end_date": "20260630"
  },
  "defaultFields": [
    "pub_date",
    "title",
    "url",
    "pdf_url"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\ndf = pro.monetary_policy(start_date='20261230', end_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"monetary_policy\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"20240101\",\"end_date\":\"20260630\"}\n  }'",
  "returnFields": [
    {
      "name": "pub_date",
      "type": "string",
      "desc": "发布日期"
    },
    {
      "name": "title",
      "type": "string",
      "desc": "报告标题"
    },
    {
      "name": "url",
      "type": "string",
      "desc": "原文链接"
    },
    {
      "name": "pdf_url",
      "type": "string",
      "desc": "PDF 下载链接"
    },
    {
      "name": "content_html",
      "type": "string",
      "desc": "带标签的正文内容（默认不返回，需通过 fields 指定）"
    }
  ],
  "returnExample": "    pub_date                                              title                                                url                                            pdf_url\n0  20250213                            2024年第四季度中国货币政策执行报告  https://www.pbc.gov.cn/...  https://www.pbc.gov.cn/.../2025021315525735121.pdf\n1  20241108                            2024年第三季度中国货币政策执行报告  https://www.pbc.gov.cn/...  https://www.pbc.gov.cn/.../2024110815525735121.pdf",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\ndf = pro.monetary_policy(start_date='20261230', end_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "irm_qa_sh",
  "title": "董秘问答（上证）",
  "subtitle": "irm_qa_sh",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "irm_qa_sh",
  "description": "获取上交所上市公司互动易/e 互动等与董秘相关的投资者问答摘录。数据自 2023 起覆盖。支持按交易日拉取全市场、按股票代码 + 日期区间查询，或按提问/回复关键字检索；单次最多 1000 条，可用 limit / offset 分页。关键字搜索（q 或 a）时必须同时传 start_date 和 end_date，且时间跨度不超过 1 年",
  "meta": {
    "group": "资讯",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, pub_time, q",
    "account": "否",
    "note": "source=SH"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD；按该日拉取全市场问答；与 limit、offset 配合分页（单次最多 1000 条）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。股票代码，如 600519.SH；与 start_date、end_date 组合，按代码在区间内查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD。使用 q/a 关键字搜索时必填"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD。使用 q/a 关键字搜索时必填，且与 start_date 跨度不超过 365 天"
    },
    {
      "name": "q",
      "type": "string",
      "desc": "可选。提问内容包含该关键字（不区分大小写）。使用时必须同时传 start_date 和 end_date"
    },
    {
      "name": "a",
      "type": "string",
      "desc": "可选。回复内容包含该关键字（不区分大小写）。使用时必须同时传 start_date 和 end_date"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，最大 1000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页拉取"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230",
    "limit": 1000,
    "offset": 0
  },
  "defaultFields": [
    "ts_code",
    "name",
    "trade_date",
    "q",
    "a",
    "pub_time"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按交易日（全市场某日）\ndf = pro.irm_qa_sh(trade_date='20261230', limit=1000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.irm_qa_sh(ts_code='600000.SH', start_date='20261230', end_date='20261230')\n\n# 按提问关键字搜索（须带起止日期，跨度不超过 1 年）\ndf = pro.irm_qa_sh(q='回购', start_date='20261230', end_date='20261230')\n\n# 按回复关键字搜索；可与 ts_code 组合\ndf = pro.irm_qa_sh(a='分红', ts_code='600519.SH', start_date='20261230', end_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"irm_qa_sh\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\",\"limit\":1000,\"offset\":0}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票简称"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期（YYYYMMDD）"
    },
    {
      "name": "q",
      "type": "string",
      "desc": "投资者提问内容"
    },
    {
      "name": "a",
      "type": "string",
      "desc": "上市公司回复内容"
    },
    {
      "name": "pub_time",
      "type": "string",
      "desc": "发布时间，可能为空"
    }
  ],
  "returnExample": "  ts_code   name trade_date                                                  q                                                  a \n0  600509.SH 天富能源   20260512  请问董秘贵公司供应云计算基地电力有多大规模了，公司有计划自己做云计算吗这样不是更好的切合公司...  投资者您好，公司暂无相关计划，目前公司大数据服务相关的供电客户包括新疆泽峰云谷智算科技有限公...   \n1  600704.SH 物产中大   20260512              公司旗下元通电缆是否已参与浙江1000千伏特高压交流环网工程的投标或供货？  截至目前，公司旗下元通电缆暂未参与浙江1000千伏特高压交流环网工程的投标或供货。感谢您的关...   ",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按交易日（全市场某日）\ndf = pro.irm_qa_sh(trade_date='20261230', limit=1000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.irm_qa_sh(ts_code='600000.SH', start_date='20261230', end_date='20261230')\n\n# 按提问关键字搜索（须带起止日期，跨度不超过 1 年）\ndf = pro.irm_qa_sh(q='回购', start_date='20261230', end_date='20261230')\n\n# 按回复关键字搜索；可与 ts_code 组合\ndf = pro.irm_qa_sh(a='分红', ts_code='600519.SH', start_date='20261230', end_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "irm_qa_sz",
  "title": "董秘问答（深证）",
  "subtitle": "irm_qa_sz",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "irm_qa_sz",
  "description": "获取深交所上市公司投资者关系互动问答摘录。数据自 2021 起覆盖。支持按交易日拉取全市场、按股票代码 + 日期区间查询，或按提问/回复关键字检索；单次最多 1000 条，可用 limit / offset 分页。关键字搜索（q 或 a）时必须同时传 start_date 和 end_date，且时间跨度不超过 1 年",
  "meta": {
    "group": "资讯",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, pub_time, q",
    "account": "否",
    "note": "source=SZ"
  },
  "params": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD；按该日拉取全市场问答；与 limit、offset 配合分页（单次最多 1000 条）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。股票代码，如 002916.SZ；与 start_date、end_date 组合，按代码在区间内查询"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期，格式 YYYYMMDD。使用 q/a 关键字搜索时必填"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期，格式 YYYYMMDD。使用 q/a 关键字搜索时必填，且与 start_date 跨度不超过 365 天"
    },
    {
      "name": "q",
      "type": "string",
      "desc": "可选。提问内容包含该关键字（不区分大小写）。使用时必须同时传 start_date 和 end_date"
    },
    {
      "name": "a",
      "type": "string",
      "desc": "可选。回复内容包含该关键字（不区分大小写）。使用时必须同时传 start_date 和 end_date"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，最大 1000"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页拉取"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230",
    "limit": 1000,
    "offset": 0
  },
  "defaultFields": [
    "ts_code",
    "name",
    "trade_date",
    "q",
    "a",
    "pub_time",
    "industry"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按交易日（全市场某日）\ndf = pro.irm_qa_sz(trade_date='20261230', limit=1000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.irm_qa_sz(ts_code='002916.SZ', start_date='20261230', end_date='20261230')\n\n# 按提问关键字搜索（须带起止日期，跨度不超过 1 年）\ndf = pro.irm_qa_sz(q='回购', start_date='20261230', end_date='20261230')\n\n# 按回复关键字搜索；可与 ts_code 组合\ndf = pro.irm_qa_sz(a='分红', ts_code='002916.SZ', start_date='20261230', end_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"irm_qa_sz\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\",\"limit\":1000,\"offset\":0}\n  }'",
  "returnFields": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "股票代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "股票简称"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期（YYYYMMDD）"
    },
    {
      "name": "q",
      "type": "string",
      "desc": "投资者提问内容"
    },
    {
      "name": "a",
      "type": "string",
      "desc": "上市公司回复内容"
    },
    {
      "name": "pub_time",
      "type": "string",
      "desc": "发布时间"
    },
    {
      "name": "industry",
      "type": "string",
      "desc": "行业分类"
    }
  ],
  "returnExample": "  ts_code    name trade_date                                                  q                                                  a             pub_time industry\n0  002916.SZ  深南电路   20260512  您好，贵司在近期的调研以及2025年的年报中均提到“FC-BGA 类封装基板已实现 22 层...  尊敬的投资者，您好。公司广州封装基板项目分两期建设，该项目一期已于2023年10月下旬连线，...  2026-05-12 20:27:39      制造业\n1  300857.SZ  协创数据   20260512                              公司深耕存储产品包括消费级和企业级两大类吗  您好，公司深耕存储产品领域，产品覆盖消费级和企业级两大类，具体情况您可参考公司定期报告和相关...  2026-05-12 20:21:40      制造业",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按交易日（全市场某日）\ndf = pro.irm_qa_sz(trade_date='20261230', limit=1000, offset=0)\n\n# 按股票代码 + 起止日期\ndf = pro.irm_qa_sz(ts_code='002916.SZ', start_date='20261230', end_date='20261230')\n\n# 按提问关键字搜索（须带起止日期，跨度不超过 1 年）\ndf = pro.irm_qa_sz(q='回购', start_date='20261230', end_date='20261230')\n\n# 按回复关键字搜索；可与 ts_code 组合\ndf = pro.irm_qa_sz(a='分红', ts_code='002916.SZ', start_date='20261230', end_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "yc_cb",
  "title": "国债收益率曲线",
  "subtitle": "yc_cb",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "yc_cb",
  "description": "获取中债国债收益率曲线数据，含到期与即期收益率曲线。数据自 2006-03-01 起覆盖。可按交易日或日期区间查询；单次最多 400 条，可用 limit / offset 分页循环拉取",
  "meta": {
    "group": "资讯",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "ts_code, trade_date",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。收益率曲线编码，如 1001.CB（中债国债收益率曲线）"
    },
    {
      "name": "curve_type",
      "type": "string",
      "desc": "可选。曲线类型：0-到期，1-即期"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日期，格式 YYYYMMDD"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。查询起始日期，格式 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。查询结束日期，格式 YYYYMMDD"
    },
    {
      "name": "curve_term",
      "type": "float",
      "desc": "可选。期限（年）"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次返回条数上限，最大 400"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过前 offset 条，与 limit 配合分页拉取"
    }
  ],
  "exampleParams": {
    "start_date": "20260701",
    "end_date": "20260707"
  },
  "defaultFields": [
    "trade_date",
    "ts_code",
    "curve_name",
    "curve_type",
    "curve_term",
    "yield"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按日期区间\ndf = pro.yc_cb(\n    start_date='20261230',\n    end_date='20261230'\n)\nprint(df)\n\n# 按交易日（单日）\ndf = pro.yc_cb(trade_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"yc_cb\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"start_date\":\"20260701\",\"end_date\":\"20260707\"}\n  }'",
  "returnFields": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "交易日期（YYYYMMDD）"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "曲线编码"
    },
    {
      "name": "curve_name",
      "type": "string",
      "desc": "曲线名称"
    },
    {
      "name": "curve_type",
      "type": "string",
      "desc": "曲线类型：0-到期，1-即期"
    },
    {
      "name": "curve_term",
      "type": "float",
      "desc": "期限（年）"
    },
    {
      "name": "yield",
      "type": "float",
      "desc": "收益率（%）"
    }
  ],
  "returnExample": "   trade_date  ts_code curve_name curve_type  curve_term   yield\n0   20260302  1001.CB  中债国债收益率曲线          0        0.25  1.2900\n1   20260302  1001.CB  中债国债收益率曲线          0        0.50  1.2830\n2   20260302  1001.CB  中债国债收益率曲线          0        1.00  1.3093\n3   20260302  1001.CB  中债国债收益率曲线          0        3.00  1.3727\n4   20260302  1001.CB  中债国债收益率曲线          0        5.00  1.5379\n5   20260302  1001.CB  中债国债收益率曲线          0        7.00  1.6589\n6   20260302  1001.CB  中债国债收益率曲线          0       10.00  1.7761\n7   20260302  1001.CB  中债国债收益率曲线          0       30.00  2.2696",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\npro = pro\n\n# 按日期区间\ndf = pro.yc_cb(\n    start_date='20261230',\n    end_date='20261230'\n)\nprint(df)\n\n# 按交易日（单日）\ndf = pro.yc_cb(trade_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "stk_premarket",
  "title": "每日股本（盘前）",
  "subtitle": "stk_premarket",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "stk_premarket",
  "description": "盘前股本与市值：总股本、流通股本、总市值、流通市值、昨收",
  "meta": {
    "group": "实时",
    "dateField": "trade_date",
    "codeField": "ts_code",
    "keyFields": "trade_date, ts_code",
    "account": "否",
    "note": "-"
  },
  "params": [
    {
      "name": "ts_code",
      "type": "string",
      "desc": "可选。TS 代码，如 000001.SZ；也可用 6 位 code"
    },
    {
      "name": "code",
      "type": "string",
      "desc": "可选。6 位股票代码，与 ts_code 二选一"
    },
    {
      "name": "trade_date",
      "type": "string",
      "desc": "可选。交易日 YYYYMMDD"
    },
    {
      "name": "start_date",
      "type": "string",
      "desc": "可选。开始日期 YYYYMMDD"
    },
    {
      "name": "end_date",
      "type": "string",
      "desc": "可选。结束日期 YYYYMMDD"
    },
    {
      "name": "limit",
      "type": "int",
      "desc": "可选。单次最多 8000 条"
    },
    {
      "name": "offset",
      "type": "int",
      "desc": "可选。跳过条数"
    }
  ],
  "exampleParams": {
    "trade_date": "20261230"
  },
  "defaultFields": [
    "trade_date",
    "ts_code",
    "name",
    "total_share",
    "float_share",
    "total_mv",
    "float_mv",
    "pre_close"
  ],
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_premarket(trade_date='20261230')\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"stk_premarket\",\n    \"auth_code\": \"your_token\",\n    \"params\": {\"trade_date\":\"20261230\"}\n  }'",
  "returnFields": [
    {
      "name": "trade_date",
      "type": "string",
      "desc": "数据日期"
    },
    {
      "name": "ts_code",
      "type": "string",
      "desc": "TS 代码"
    },
    {
      "name": "name",
      "type": "string",
      "desc": "名称"
    },
    {
      "name": "total_share",
      "type": "int",
      "desc": "总股本（股）"
    },
    {
      "name": "float_share",
      "type": "int",
      "desc": "流通股本（股）"
    },
    {
      "name": "total_mv",
      "type": "float",
      "desc": "总市值（元）"
    },
    {
      "name": "float_mv",
      "type": "float",
      "desc": "流通市值（元）"
    },
    {
      "name": "pre_close",
      "type": "float",
      "desc": "昨收"
    }
  ],
  "returnExample": "  trade_date    ts_code        name  total_share   float_share      total_mv       float_mv  pre_close\n0   20260522  000001.SZ      平安银行  19405918198  19405685028  2.076433e+11  2.076399e+11      10.77",
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.stk_premarket(trade_date='20261230')\nprint(df)"
});

API_CONFIG.push({
  "id": "user",
  "title": "有效期与权限查询",
  "subtitle": "user",
  "source": "solo",
  "sourceLabel": "独立权限",
  "endpoint": "/api",
  "method": "POST",
  "tokenKey": "auth_code",
  "apiName": "user",
  "description": "查询授权码积分档位、激活/到期时间及已开通的独立权限接口（与 SDK pro.user() 一致）",
  "meta": {
    "group": "其他",
    "dateField": "-",
    "codeField": "-",
    "keyFields": "auth_code",
    "account": "是",
    "note": "账户类接口：today_solo/total_solo 为独立权限调用；today_credit/total_credit 为积分调用"
  },
  "params": [],
  "exampleParams": {},
  "code": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.user()\nprint(df)",
  "httpCode": "curl -s -X POST \"${PUBLIC_BASE}/api\" \\\n  -H 'Content-Type: application/json' \\\n  -d '{\n    \"api_name\": \"user\",\n    \"auth_code\": \"your_token\"\n  }'",
  "liveQueryPanel": {
    "type": "user",
    "buttonLabel": "查询有效期与权限"
  },
  "runOnlyPanel": true,
  "codePy": "import tinyshare as ts\n\nts.set_token(\"your_token\")\npro = ts.pro_api()\n\ndf = pro.user()\nprint(df)",
  "returnExample": "{\n  \"code\": 0,\n  \"data\": {\n    \"fields\": [\"auth_code\", \"credit_tier\", \"activated_at\", \"expires_at\", \"validity_period\", \"active\", \"apis\"],\n    \"items\": [[ \"tt-…\", 0, \"2026-11-04T13:42:00+08:00\", \"2027-12-04T13:42:00+08:00\", \"1m\", true, [] ]]\n  }\n}",
  "returnFields": [
    {
      "name": "auth_code",
      "type": "string",
      "desc": "授权码"
    },
    {
      "name": "credit_tier",
      "type": "int",
      "desc": "积分档位；仅独立权限 Key 时多为 0"
    },
    {
      "name": "activated_at",
      "type": "string",
      "desc": "激活时间；未激活为空"
    },
    {
      "name": "expires_at",
      "type": "string",
      "desc": "到期时间"
    },
    {
      "name": "validity_period",
      "type": "string",
      "desc": "有效期配置，如 1m"
    },
    {
      "name": "active",
      "type": "bool",
      "desc": "当前是否有效"
    },
    {
      "name": "apis",
      "type": "array",
      "desc": "已配置的独立权限列表（含 used_today / day_call_max）"
    },
    {
      "name": "today_solo",
      "type": "int",
      "desc": "独立权限今日调用合计（与 sources 中 solo 一致）"
    },
    {
      "name": "total_solo",
      "type": "int",
      "desc": "独立权限累计调用"
    },
    {
      "name": "today_credit",
      "type": "int",
      "desc": "积分接口今日调用合计"
    },
    {
      "name": "total_credit",
      "type": "int",
      "desc": "积分接口累计调用"
    }
  ]
});
