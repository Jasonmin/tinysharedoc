/**
 * 站点配置与导航（由 scripts/gen-doc.js 生成，勿手工修改）
 *
 * queryBase  试调用的查询服务地址；留空表示同源（由前置反代把 /api 转给 tt-query）
 * publicBase 文档里展示给用户的接入地址
 */
const API_CONFIG = [];

const SITE_CONFIG = {
  // 文档站：试调默认同源 /api（Cloudflare Pages 用 functions 转发）；示例里的接入地址用公网网关
  queryBase: '',
  publicBase: 'http://ts.mintree.site:9091',
  serviceName: 'ttshare',
};

const NAV_STRUCTURE = [
  "quick-start",
  "python-api",
  "http-api",
  "rate-limit",
  "mcp",
  "user",
  "overview",
  {
    "title": "积分接口",
    "children": [
      {
        "id": "daily",
        "title": "daily",
        "subtitle": "A股日线"
      },
      {
        "id": "adj_factor",
        "title": "adj_factor",
        "subtitle": "复权因子"
      },
      {
        "id": "stock_basic",
        "title": "stock_basic",
        "subtitle": "股票列表"
      },
      {
        "id": "index_daily",
        "title": "index_daily",
        "subtitle": "指数日线"
      },
      {
        "id": "credit-common",
        "title": "其他常用积分接口",
        "subtitle": "共 30 项"
      },
      {
        "id": "credit-playground",
        "title": "积分接口自定义调用",
        "subtitle": "任意 api_name"
      }
    ]
  },
  {
    "title": "独立权限接口",
    "children": [
      {
        "title": "股票",
        "children": [
          {
            "id": "rt_k",
            "title": "rt_k",
            "subtitle": "A股实时日线"
          },
          {
            "id": "rt_bid",
            "title": "rt_bid",
            "subtitle": "A股实时集合竞价"
          },
          {
            "id": "rt_bk_k",
            "title": "rt_bk_k",
            "subtitle": "板块实时行情"
          },
          {
            "id": "rt_min",
            "title": "A股实时分钟",
            "pair": [
              {
                "id": "rt_min",
                "code": "rt_min",
                "name": "A股当日分钟"
              },
              {
                "id": "rt_min_daily",
                "code": "rt_min_daily",
                "name": "A股当日分钟日快照"
              }
            ]
          },
          {
            "id": "stk_mins",
            "title": "stk_mins",
            "subtitle": "股票历史1分钟"
          },
          {
            "id": "stk_premarket",
            "title": "stk_premarket",
            "subtitle": "A股每日股本"
          },
          {
            "id": "bid_daily",
            "title": "bid_daily",
            "subtitle": "集合竞价日线历史"
          },
          {
            "id": "yc_cb",
            "title": "yc_cb",
            "subtitle": "中债国债收益率曲线"
          }
        ]
      },
      {
        "title": "指数",
        "children": [
          {
            "id": "rt_idx_k",
            "title": "rt_idx_k",
            "subtitle": "指数实时日线"
          },
          {
            "id": "rt_idx_min",
            "title": "指数实时分钟",
            "pair": [
              {
                "id": "rt_idx_min",
                "code": "rt_idx_min",
                "name": "指数当日分钟"
              },
              {
                "id": "rt_idx_min_daily",
                "code": "rt_idx_min_daily",
                "name": "指数当日分钟日快照"
              }
            ]
          },
          {
            "id": "idx_mins",
            "title": "idx_mins",
            "subtitle": "指数历史分钟"
          }
        ]
      },
      {
        "title": "ETF",
        "children": [
          {
            "id": "rt_etf_k",
            "title": "rt_etf_k",
            "subtitle": "ETF 实时日线"
          },
          {
            "id": "rt_etf_min",
            "title": "ETF 实时分钟",
            "pair": [
              {
                "id": "rt_etf_min",
                "code": "rt_etf_min",
                "name": "ETF 当日分钟"
              },
              {
                "id": "rt_etf_min_daily",
                "code": "rt_etf_min_daily",
                "name": "ETF 当日分钟日快照"
              }
            ]
          },
          {
            "id": "etf_mins",
            "title": "etf_mins",
            "subtitle": "ETF 历史分钟"
          }
        ]
      },
      {
        "title": "可转债 / LOF",
        "children": [
          {
            "id": "rt_cb_k",
            "title": "rt_cb_k",
            "subtitle": "可转债实时日线"
          },
          {
            "id": "rt_lof_k",
            "title": "rt_lof_k",
            "subtitle": "LOF 实时日线"
          },
          {
            "id": "rt_cb_min",
            "title": "可转债实时分钟",
            "pair": [
              {
                "id": "rt_cb_min",
                "code": "rt_cb_min",
                "name": "可转债当日分钟"
              },
              {
                "id": "rt_cb_min_daily",
                "code": "rt_cb_min_daily",
                "name": "可转债当日分钟日快照"
              }
            ]
          },
          {
            "id": "cb_mins",
            "title": "cb_mins",
            "subtitle": "可转债历史分钟"
          }
        ]
      },
      {
        "title": "期货",
        "children": [
          {
            "id": "rt_fut_k",
            "title": "rt_fut_k",
            "subtitle": "期货实时日线"
          },
          {
            "id": "fut_mins",
            "title": "fut_mins",
            "subtitle": "期货历史分钟"
          }
        ]
      },
      {
        "title": "港股",
        "children": [
          {
            "id": "rt_hk_k",
            "title": "rt_hk_k",
            "subtitle": "港股实时日线"
          },
          {
            "id": "rt_hk_min",
            "title": "港股实时分钟",
            "pair": [
              {
                "id": "rt_hk_min",
                "code": "rt_hk_min",
                "name": "港股当日分钟"
              },
              {
                "id": "rt_hk_min_daily",
                "code": "rt_hk_min_daily",
                "name": "港股当日分钟日快照"
              }
            ]
          },
          {
            "id": "hk_daily",
            "title": "hk_daily",
            "subtitle": "港股日线"
          },
          {
            "id": "hk_daily_adj",
            "title": "hk_daily_adj",
            "subtitle": "港股复权日线"
          },
          {
            "id": "hk_mins",
            "title": "hk_mins",
            "subtitle": "港股历史分钟"
          }
        ]
      },
      {
        "title": "美股",
        "children": [
          {
            "id": "rt_us_k",
            "title": "rt_us_k",
            "subtitle": "美股实时"
          },
          {
            "id": "rt_us_idx_k",
            "title": "rt_us_idx_k",
            "subtitle": "美股指数实时"
          },
          {
            "id": "rt_us_fut_k",
            "title": "rt_us_fut_k",
            "subtitle": "美国期货实时"
          },
          {
            "id": "us_daily",
            "title": "us_daily",
            "subtitle": "美股日线"
          },
          {
            "id": "us_dividends",
            "title": "us_dividends",
            "subtitle": "美股分红"
          },
          {
            "id": "us_mins",
            "title": "us_mins",
            "subtitle": "美股历史分钟"
          }
        ]
      },
      {
        "title": "资讯信息",
        "children": [
          {
            "title": "新闻",
            "children": [
              {
                "id": "news",
                "title": "news",
                "subtitle": "新闻快讯"
              },
              {
                "id": "major_news",
                "title": "major_news",
                "subtitle": "长篇新闻"
              },
              {
                "id": "cctv_news",
                "title": "cctv_news",
                "subtitle": "新闻联播"
              }
            ]
          },
          {
            "title": "国际新闻(英文)",
            "children": [
              {
                "id": "en_news",
                "title": "en_news",
                "subtitle": "英文财经新闻"
              },
              {
                "id": "sentiment_news",
                "title": "sentiment_news",
                "subtitle": "英文情绪新闻"
              }
            ]
          },
          {
            "title": "董秘问答",
            "children": [
              {
                "id": "irm_qa_sh",
                "title": "irm_qa_sh",
                "subtitle": "上证互动问答"
              },
              {
                "id": "irm_qa_sz",
                "title": "irm_qa_sz",
                "subtitle": "深证互动问答"
              }
            ]
          },
          {
            "id": "anns_d",
            "title": "anns_d",
            "subtitle": "上市公司公告"
          },
          {
            "id": "npr",
            "title": "npr",
            "subtitle": "国家政策法规"
          },
          {
            "id": "monetary_policy",
            "title": "monetary_policy",
            "subtitle": "货币政策执行报告"
          },
          {
            "id": "research_report",
            "title": "research_report",
            "subtitle": "券商研报"
          },
          {
            "title": "调研与盘前纪要",
            "children": [
              {
                "id": "org_survey",
                "title": "org_survey",
                "subtitle": "机构调研纪要"
              },
              {
                "id": "wealth_posts",
                "title": "wealth_posts",
                "subtitle": "盘前纪要"
              }
            ]
          }
        ]
      },
      {
        "title": "基础列表",
        "children": [
          {
            "id": "idx_list",
            "title": "idx_list",
            "subtitle": "指数列表"
          },
          {
            "id": "etf_list",
            "title": "etf_list",
            "subtitle": "ETF 列表"
          },
          {
            "id": "cb_list",
            "title": "cb_list",
            "subtitle": "可转债列表"
          },
          {
            "id": "hk_list",
            "title": "hk_list",
            "subtitle": "港股列表"
          },
          {
            "id": "us_list",
            "title": "us_list",
            "subtitle": "美股列表"
          },
          {
            "id": "fut_list",
            "title": "fut_list",
            "subtitle": "期货列表"
          }
        ]
      },
      {
        "id": "mini-playground",
        "title": "独立权限自定义调用",
        "subtitle": "任意 api_name"
      }
    ]
  }
];
