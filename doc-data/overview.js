/**
 * 接口总览（由 scripts/gen-doc.js 生成，勿手工修改）
 */
const OVERVIEW_SUMMARY = {
  "total": 60,
  "catalogCredit": 104,
  "bySource": {
    "credit": 104,
    "solo": 56
  },
  "overlap_credit_hidden": [],
  "mini_doc_excluded": [
    "stock_list",
    "rt_k_v2",
    "rt_hk_k_v2",
    "day_call",
    "stk_mins_v2"
  ],
  "miniNavSections": [
    {
      "title": "股票",
      "count": 9,
      "apis": [
        {
          "id": "rt_k",
          "code": "rt_k",
          "name": "A股实时日线"
        },
        {
          "id": "rt_bid",
          "code": "rt_bid",
          "name": "A股实时集合竞价"
        },
        {
          "id": "rt_bk_k",
          "code": "rt_bk_k",
          "name": "板块实时行情"
        },
        {
          "id": "rt_min",
          "code": "rt_min",
          "name": "A股当日分钟"
        },
        {
          "id": "rt_min_daily",
          "code": "rt_min_daily",
          "name": "A股当日分钟日快照"
        },
        {
          "id": "stk_mins",
          "code": "stk_mins",
          "name": "股票历史1分钟"
        },
        {
          "id": "stk_premarket",
          "code": "stk_premarket",
          "name": "A股每日股本"
        },
        {
          "id": "bid_daily",
          "code": "bid_daily",
          "name": "集合竞价日线历史"
        },
        {
          "id": "yc_cb",
          "code": "yc_cb",
          "name": "中债国债收益率曲线"
        }
      ]
    },
    {
      "title": "指数",
      "count": 4,
      "apis": [
        {
          "id": "rt_idx_k",
          "code": "rt_idx_k",
          "name": "指数实时日线"
        },
        {
          "id": "rt_idx_min",
          "code": "rt_idx_min",
          "name": "指数当日分钟"
        },
        {
          "id": "rt_idx_min_daily",
          "code": "rt_idx_min_daily",
          "name": "指数当日分钟日快照"
        },
        {
          "id": "idx_mins",
          "code": "idx_mins",
          "name": "指数历史分钟"
        }
      ]
    },
    {
      "title": "ETF",
      "count": 4,
      "apis": [
        {
          "id": "rt_etf_k",
          "code": "rt_etf_k",
          "name": "ETF 实时日线"
        },
        {
          "id": "rt_etf_min",
          "code": "rt_etf_min",
          "name": "ETF 当日分钟"
        },
        {
          "id": "rt_etf_min_daily",
          "code": "rt_etf_min_daily",
          "name": "ETF 当日分钟日快照"
        },
        {
          "id": "etf_mins",
          "code": "etf_mins",
          "name": "ETF 历史分钟"
        }
      ]
    },
    {
      "title": "可转债 / LOF",
      "count": 5,
      "apis": [
        {
          "id": "rt_cb_k",
          "code": "rt_cb_k",
          "name": "可转债实时日线"
        },
        {
          "id": "rt_lof_k",
          "code": "rt_lof_k",
          "name": "LOF 实时日线"
        },
        {
          "id": "rt_cb_min",
          "code": "rt_cb_min",
          "name": "可转债当日分钟"
        },
        {
          "id": "rt_cb_min_daily",
          "code": "rt_cb_min_daily",
          "name": "可转债当日分钟日快照"
        },
        {
          "id": "cb_mins",
          "code": "cb_mins",
          "name": "可转债历史分钟"
        }
      ]
    },
    {
      "title": "期货",
      "count": 2,
      "apis": [
        {
          "id": "rt_fut_k",
          "code": "rt_fut_k",
          "name": "期货实时日线"
        },
        {
          "id": "fut_mins",
          "code": "fut_mins",
          "name": "期货历史分钟"
        }
      ]
    },
    {
      "title": "港股",
      "count": 6,
      "apis": [
        {
          "id": "rt_hk_k",
          "code": "rt_hk_k",
          "name": "港股实时日线"
        },
        {
          "id": "rt_hk_min",
          "code": "rt_hk_min",
          "name": "港股当日分钟"
        },
        {
          "id": "rt_hk_min_daily",
          "code": "rt_hk_min_daily",
          "name": "港股当日分钟日快照"
        },
        {
          "id": "hk_daily",
          "code": "hk_daily",
          "name": "港股日线"
        },
        {
          "id": "hk_daily_adj",
          "code": "hk_daily_adj",
          "name": "港股复权日线"
        },
        {
          "id": "hk_mins",
          "code": "hk_mins",
          "name": "港股历史分钟"
        }
      ]
    },
    {
      "title": "美股",
      "count": 6,
      "apis": [
        {
          "id": "rt_us_k",
          "code": "rt_us_k",
          "name": "美股实时"
        },
        {
          "id": "rt_us_idx_k",
          "code": "rt_us_idx_k",
          "name": "美股指数实时"
        },
        {
          "id": "rt_us_fut_k",
          "code": "rt_us_fut_k",
          "name": "美国期货实时"
        },
        {
          "id": "us_daily",
          "code": "us_daily",
          "name": "美股日线"
        },
        {
          "id": "us_dividends",
          "code": "us_dividends",
          "name": "美股分红"
        },
        {
          "id": "us_mins",
          "code": "us_mins",
          "name": "美股历史分钟"
        }
      ]
    },
    {
      "title": "资讯信息",
      "count": 13,
      "apis": [
        {
          "id": "news",
          "code": "news",
          "name": "新闻快讯"
        },
        {
          "id": "major_news",
          "code": "major_news",
          "name": "长篇新闻"
        },
        {
          "id": "cctv_news",
          "code": "cctv_news",
          "name": "新闻联播"
        },
        {
          "id": "en_news",
          "code": "en_news",
          "name": "英文财经新闻"
        },
        {
          "id": "sentiment_news",
          "code": "sentiment_news",
          "name": "英文情绪新闻"
        },
        {
          "id": "irm_qa_sh",
          "code": "irm_qa_sh",
          "name": "上证互动问答"
        },
        {
          "id": "irm_qa_sz",
          "code": "irm_qa_sz",
          "name": "深证互动问答"
        },
        {
          "id": "anns_d",
          "code": "anns_d",
          "name": "上市公司公告"
        },
        {
          "id": "npr",
          "code": "npr",
          "name": "国家政策法规"
        },
        {
          "id": "monetary_policy",
          "code": "monetary_policy",
          "name": "货币政策执行报告"
        },
        {
          "id": "research_report",
          "code": "research_report",
          "name": "券商研报"
        },
        {
          "id": "org_survey",
          "code": "org_survey",
          "name": "机构调研纪要"
        },
        {
          "id": "wealth_posts",
          "code": "wealth_posts",
          "name": "盘前纪要"
        }
      ]
    },
    {
      "title": "基础列表",
      "count": 6,
      "apis": [
        {
          "id": "idx_list",
          "code": "idx_list",
          "name": "指数列表"
        },
        {
          "id": "etf_list",
          "code": "etf_list",
          "name": "ETF 列表"
        },
        {
          "id": "cb_list",
          "code": "cb_list",
          "name": "可转债列表"
        },
        {
          "id": "hk_list",
          "code": "hk_list",
          "name": "港股列表"
        },
        {
          "id": "us_list",
          "code": "us_list",
          "name": "美股列表"
        },
        {
          "id": "fut_list",
          "code": "fut_list",
          "name": "期货列表"
        }
      ]
    }
  ],
  "byGroup": {
    "行情": 3,
    "基础信息": 7,
    "实时": 26,
    "港美股": 9,
    "资讯": 14,
    "其他": 1
  },
  "bySourceGroup": {
    "solo": {
      "实时": 26,
      "港美股": 9,
      "基础信息": 6,
      "资讯": 14,
      "其他": 1
    }
  },
  "creditDocSamples": [
    {
      "id": "daily",
      "title": "A股日线"
    },
    {
      "id": "adj_factor",
      "title": "复权因子"
    },
    {
      "id": "stock_basic",
      "title": "股票列表"
    },
    {
      "id": "index_daily",
      "title": "指数日线"
    }
  ]
};

API_CONFIG.push({
  id: 'overview',
  title: '接口总览',
  description: '独立权限接口按侧栏品类分组一览；积分接口仅保留少量调用示例页。',
  guideOnly: true,
  overviewSummary: OVERVIEW_SUMMARY
});
