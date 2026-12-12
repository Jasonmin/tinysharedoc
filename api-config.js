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
        "title": "股票行情",
        "children": [
          {
            "title": "基础数据",
            "children": [
              {
                "id": "trade_cal",
                "title": "trade_cal",
                "subtitle": "交易日历"
              },
              {
                "id": "stock_basic",
                "title": "stock_basic",
                "subtitle": "股票列表"
              },
              {
                "id": "st",
                "title": "st",
                "subtitle": "st"
              },
              {
                "id": "stock_st",
                "title": "stock_st",
                "subtitle": "ST 股票列表"
              },
              {
                "id": "bak_basic",
                "title": "bak_basic",
                "subtitle": "bak_basic"
              },
              {
                "id": "bse_mapping",
                "title": "bse_mapping",
                "subtitle": "bse_mapping"
              },
              {
                "id": "hs_const",
                "title": "hs_const",
                "subtitle": "沪深股通成分"
              },
              {
                "id": "namechange",
                "title": "namechange",
                "subtitle": "股票名称变更"
              },
              {
                "id": "stock_company",
                "title": "stock_company",
                "subtitle": "上市公司基本信息"
              },
              {
                "id": "new_share",
                "title": "new_share",
                "subtitle": "IPO 新股列表"
              },
              {
                "id": "stk_managers",
                "title": "stk_managers",
                "subtitle": "上市公司管理层"
              },
              {
                "id": "stk_rewards",
                "title": "stk_rewards",
                "subtitle": "管理层薪酬和持股"
              }
            ]
          },
          {
            "title": "行情数据",
            "children": [
              {
                "id": "adj_factor",
                "title": "adj_factor",
                "subtitle": "复权因子"
              },
              {
                "id": "daily",
                "title": "daily",
                "subtitle": "A股日线"
              },
              {
                "id": "daily_basic",
                "title": "daily_basic",
                "subtitle": "每日指标"
              },
              {
                "id": "weekly",
                "title": "weekly",
                "subtitle": "A股周线"
              },
              {
                "id": "bak_daily",
                "title": "bak_daily",
                "subtitle": "备用行情"
              },
              {
                "id": "daily_info",
                "title": "daily_info",
                "subtitle": "市场交易统计"
              },
              {
                "id": "monthly",
                "title": "monthly",
                "subtitle": "A股月线"
              },
              {
                "id": "stk_limit",
                "title": "stk_limit",
                "subtitle": "每日涨跌停价格"
              },
              {
                "id": "stk_week_month_adj",
                "title": "stk_week_month_adj",
                "subtitle": "stk_week_month_adj"
              },
              {
                "id": "stk_weekly_monthly",
                "title": "stk_weekly_monthly",
                "subtitle": "股票周/月线行情"
              },
              {
                "id": "suspend_d",
                "title": "suspend_d",
                "subtitle": "每日停复牌"
              },
              {
                "id": "sz_daily_info",
                "title": "sz_daily_info",
                "subtitle": "深圳市场统计"
              },
              {
                "id": "suspend",
                "title": "suspend",
                "subtitle": "suspend"
              }
            ]
          },
          {
            "title": "财务数据",
            "children": [
              {
                "id": "balancesheet",
                "title": "balancesheet",
                "subtitle": "资产负债表"
              },
              {
                "id": "cashflow",
                "title": "cashflow",
                "subtitle": "现金流量表"
              },
              {
                "id": "fina_indicator",
                "title": "fina_indicator",
                "subtitle": "财务指标"
              },
              {
                "id": "fina_mainbz",
                "title": "fina_mainbz",
                "subtitle": "主营业务构成"
              },
              {
                "id": "income",
                "title": "income",
                "subtitle": "利润表"
              },
              {
                "id": "disclosure_date",
                "title": "disclosure_date",
                "subtitle": "财报披露计划"
              },
              {
                "id": "dividend_vip",
                "title": "dividend_vip",
                "subtitle": "dividend_vip"
              },
              {
                "id": "fina_audit",
                "title": "fina_audit",
                "subtitle": "财务审计意见"
              },
              {
                "id": "forecast",
                "title": "forecast",
                "subtitle": "业绩预告"
              },
              {
                "id": "express_vip",
                "title": "express_vip",
                "subtitle": "express_vip"
              }
            ]
          },
          {
            "title": "市场参考",
            "children": [
              {
                "id": "block_trade",
                "title": "block_trade",
                "subtitle": "大宗交易"
              },
              {
                "id": "top_list",
                "title": "top_list",
                "subtitle": "龙虎榜每日明细"
              },
              {
                "id": "concept",
                "title": "concept",
                "subtitle": "concept"
              },
              {
                "id": "top_inst",
                "title": "top_inst",
                "subtitle": "龙虎榜机构成交明细"
              },
              {
                "id": "repurchase",
                "title": "repurchase",
                "subtitle": "股票回购"
              },
              {
                "id": "share_float",
                "title": "share_float",
                "subtitle": "限售股解禁"
              },
              {
                "id": "stk_alert",
                "title": "stk_alert",
                "subtitle": "stk_alert"
              },
              {
                "id": "stk_holdernumber",
                "title": "stk_holdernumber",
                "subtitle": "股东户数"
              },
              {
                "id": "stk_holdertrade",
                "title": "stk_holdertrade",
                "subtitle": "股东增减持"
              },
              {
                "id": "stk_surv",
                "title": "stk_surv",
                "subtitle": "stk_surv"
              },
              {
                "id": "top10_floatholders",
                "title": "top10_floatholders",
                "subtitle": "前十大流通股东"
              },
              {
                "id": "top10_holders",
                "title": "top10_holders",
                "subtitle": "前十大股东"
              },
              {
                "id": "stk_account",
                "title": "stk_account",
                "subtitle": "stk_account"
              },
              {
                "id": "broker_recommend",
                "title": "broker_recommend",
                "subtitle": "broker_recommend"
              },
              {
                "id": "hm_detail",
                "title": "hm_detail",
                "subtitle": "hm_detail"
              },
              {
                "id": "hm_list",
                "title": "hm_list",
                "subtitle": "hm_list"
              },
              {
                "id": "report_rc",
                "title": "report_rc",
                "subtitle": "券商盈利预测"
              }
            ]
          },
          {
            "title": "股权质押",
            "children": [
              {
                "id": "pledge_detail",
                "title": "pledge_detail",
                "subtitle": "股权质押明细"
              },
              {
                "id": "pledge_stat",
                "title": "pledge_stat",
                "subtitle": "股权质押统计"
              }
            ]
          },
          {
            "title": "两融及转融通",
            "children": [
              {
                "id": "margin",
                "title": "margin",
                "subtitle": "融资融券汇总"
              },
              {
                "id": "margin_detail",
                "title": "margin_detail",
                "subtitle": "融资融券明细"
              },
              {
                "id": "margin_secs",
                "title": "margin_secs",
                "subtitle": "融资融券标的"
              },
              {
                "id": "slb_len",
                "title": "slb_len",
                "subtitle": "slb_len"
              },
              {
                "id": "slb_len_mm",
                "title": "slb_len_mm",
                "subtitle": "slb_len_mm"
              },
              {
                "id": "slb_sec",
                "title": "slb_sec",
                "subtitle": "slb_sec"
              },
              {
                "id": "slb_sec_detail",
                "title": "slb_sec_detail",
                "subtitle": "slb_sec_detail"
              }
            ]
          },
          {
            "title": "资金流向",
            "children": [
              {
                "id": "moneyflow",
                "title": "moneyflow",
                "subtitle": "个股资金流向"
              },
              {
                "id": "moneyflow_dc",
                "title": "moneyflow_dc",
                "subtitle": "东方财富资金流向"
              },
              {
                "id": "moneyflow_cnt_ths",
                "title": "moneyflow_cnt_ths",
                "subtitle": "moneyflow_cnt_ths"
              },
              {
                "id": "moneyflow_ind_dc",
                "title": "moneyflow_ind_dc",
                "subtitle": "moneyflow_ind_dc"
              },
              {
                "id": "moneyflow_ind_ths",
                "title": "moneyflow_ind_ths",
                "subtitle": "moneyflow_ind_ths"
              },
              {
                "id": "moneyflow_mkt_dc",
                "title": "moneyflow_mkt_dc",
                "subtitle": "moneyflow_mkt_dc"
              },
              {
                "id": "moneyflow_ths",
                "title": "moneyflow_ths",
                "subtitle": "moneyflow_ths"
              }
            ]
          },
          {
            "title": "打板专题",
            "children": [
              {
                "id": "limit_list_d",
                "title": "limit_list_d",
                "subtitle": "涨跌停列表"
              },
              {
                "id": "dc_hot",
                "title": "dc_hot",
                "subtitle": "dc_hot"
              },
              {
                "id": "kpl_concept_cons",
                "title": "kpl_concept_cons",
                "subtitle": "kpl_concept_cons"
              },
              {
                "id": "kpl_list",
                "title": "kpl_list",
                "subtitle": "kpl_list"
              },
              {
                "id": "limit_cpt_list",
                "title": "limit_cpt_list",
                "subtitle": "limit_cpt_list"
              },
              {
                "id": "limit_list_ths",
                "title": "limit_list_ths",
                "subtitle": "同花顺涨跌停榜单"
              },
              {
                "id": "limit_step",
                "title": "limit_step",
                "subtitle": "涨停连板"
              },
              {
                "id": "ths_hot",
                "title": "ths_hot",
                "subtitle": "ths_hot"
              },
              {
                "id": "kpl_concept",
                "title": "kpl_concept",
                "subtitle": "kpl_concept"
              }
            ]
          },
          {
            "title": "特色数据",
            "children": [
              {
                "id": "stk_factor",
                "title": "stk_factor",
                "subtitle": "stk_factor"
              },
              {
                "id": "mkt_idx_bmk",
                "title": "mkt_idx_bmk",
                "subtitle": "mkt_idx_bmk"
              },
              {
                "id": "stk_ah_comparison",
                "title": "stk_ah_comparison",
                "subtitle": "stk_ah_comparison"
              },
              {
                "id": "stk_high_shock",
                "title": "stk_high_shock",
                "subtitle": "stk_high_shock"
              },
              {
                "id": "stk_shock",
                "title": "stk_shock",
                "subtitle": "stk_shock"
              },
              {
                "id": "cyq_chips",
                "title": "cyq_chips",
                "subtitle": "每日筹码分布"
              },
              {
                "id": "cyq_perf",
                "title": "cyq_perf",
                "subtitle": "每日筹码及胜率"
              },
              {
                "id": "stk_factor_pro",
                "title": "stk_factor_pro",
                "subtitle": "技术面因子(专业)"
              },
              {
                "id": "stk_nineturn",
                "title": "stk_nineturn",
                "subtitle": "stk_nineturn"
              }
            ]
          },
          {
            "title": "沪深港通",
            "children": [
              {
                "id": "moneyflow_hsgt",
                "title": "moneyflow_hsgt",
                "subtitle": "沪深港通资金流向"
              },
              {
                "id": "ggt_daily",
                "title": "ggt_daily",
                "subtitle": "港股通每日成交"
              },
              {
                "id": "ggt_top10",
                "title": "ggt_top10",
                "subtitle": "港股通十大成交"
              },
              {
                "id": "hk_hold",
                "title": "hk_hold",
                "subtitle": "hk_hold"
              },
              {
                "id": "hsgt_top10",
                "title": "hsgt_top10",
                "subtitle": "沪深股通十大成交"
              },
              {
                "id": "stock_hsgt",
                "title": "stock_hsgt",
                "subtitle": "stock_hsgt"
              }
            ]
          },
          {
            "title": "行业概念",
            "children": [
              {
                "id": "dc_daily",
                "title": "dc_daily",
                "subtitle": "东方财富日线"
              },
              {
                "id": "dc_index",
                "title": "dc_index",
                "subtitle": "dc_index"
              },
              {
                "id": "dc_concept_cons",
                "title": "dc_concept_cons",
                "subtitle": "dc_concept_cons"
              },
              {
                "id": "dc_member",
                "title": "dc_member",
                "subtitle": "东方财富板块成分"
              },
              {
                "id": "tdx_daily",
                "title": "tdx_daily",
                "subtitle": "tdx_daily"
              },
              {
                "id": "tdx_member",
                "title": "tdx_member",
                "subtitle": "通达信板块成分"
              },
              {
                "id": "ths_daily",
                "title": "ths_daily",
                "subtitle": "同花顺板块日线"
              },
              {
                "id": "ths_member",
                "title": "ths_member",
                "subtitle": "同花顺板块成分"
              },
              {
                "id": "dc_concept",
                "title": "dc_concept",
                "subtitle": "dc_concept"
              },
              {
                "id": "tdx_index",
                "title": "tdx_index",
                "subtitle": "tdx_index"
              },
              {
                "id": "ths_index",
                "title": "ths_index",
                "subtitle": "同花顺板块指数"
              }
            ]
          }
        ]
      },
      {
        "title": "指数",
        "children": [
          {
            "title": "基础信息",
            "children": [
              {
                "id": "index_basic",
                "title": "index_basic",
                "subtitle": "指数基本信息"
              },
              {
                "id": "ci_index_member",
                "title": "ci_index_member",
                "subtitle": "ci_index_member"
              },
              {
                "id": "index_classify",
                "title": "index_classify",
                "subtitle": "申万行业分类"
              },
              {
                "id": "index_member",
                "title": "index_member",
                "subtitle": "index_member"
              },
              {
                "id": "index_member_all",
                "title": "index_member_all",
                "subtitle": "index_member_all"
              }
            ]
          },
          {
            "title": "行情数据",
            "children": [
              {
                "id": "index_daily",
                "title": "index_daily",
                "subtitle": "指数日线"
              },
              {
                "id": "index_dailybasic",
                "title": "index_dailybasic",
                "subtitle": "index_dailybasic"
              },
              {
                "id": "sw_daily",
                "title": "sw_daily",
                "subtitle": "申万行业日线"
              },
              {
                "id": "ci_daily",
                "title": "ci_daily",
                "subtitle": "中信行业指数日线"
              },
              {
                "id": "index_monthly",
                "title": "index_monthly",
                "subtitle": "指数月线"
              },
              {
                "id": "index_weekly",
                "title": "index_weekly",
                "subtitle": "指数周线"
              },
              {
                "id": "index_weight",
                "title": "index_weight",
                "subtitle": "指数成分和权重"
              },
              {
                "id": "index_global",
                "title": "index_global",
                "subtitle": "国际指数"
              },
              {
                "id": "idx_factor_pro",
                "title": "idx_factor_pro",
                "subtitle": "idx_factor_pro"
              }
            ]
          },
          {
            "title": "公告",
            "children": [
              {
                "id": "idx_anns",
                "title": "idx_anns",
                "subtitle": "idx_anns"
              }
            ]
          }
        ]
      },
      {
        "title": "公募基金",
        "children": [
          {
            "title": "基础信息",
            "children": [
              {
                "id": "etf_basic",
                "title": "etf_basic",
                "subtitle": "ETF 列表"
              },
              {
                "id": "fund_basic",
                "title": "fund_basic",
                "subtitle": "基金列表"
              },
              {
                "id": "etf_index",
                "title": "etf_index",
                "subtitle": "etf_index"
              },
              {
                "id": "fund_company",
                "title": "fund_company",
                "subtitle": "fund_company"
              },
              {
                "id": "fund_manager",
                "title": "fund_manager",
                "subtitle": "fund_manager"
              }
            ]
          },
          {
            "title": "行情净值",
            "children": [
              {
                "id": "fund_daily",
                "title": "fund_daily",
                "subtitle": "基金日线"
              },
              {
                "id": "etf_share_size",
                "title": "etf_share_size",
                "subtitle": "etf_share_size"
              },
              {
                "id": "fund_adj",
                "title": "fund_adj",
                "subtitle": "基金复权因子"
              },
              {
                "id": "fund_share",
                "title": "fund_share",
                "subtitle": "基金规模"
              },
              {
                "id": "fund_div",
                "title": "fund_div",
                "subtitle": "fund_div"
              },
              {
                "id": "fund_nav",
                "title": "fund_nav",
                "subtitle": "基金净值"
              },
              {
                "id": "fund_factor_pro",
                "title": "fund_factor_pro",
                "subtitle": "基金技术因子"
              }
            ]
          },
          {
            "title": "成分",
            "children": [
              {
                "id": "etf_sh_cons",
                "title": "etf_sh_cons",
                "subtitle": "上交所 ETF 成分"
              },
              {
                "id": "etf_sz_cons",
                "title": "etf_sz_cons",
                "subtitle": "深交所 ETF 成分"
              }
            ]
          },
          {
            "title": "持仓",
            "children": [
              {
                "id": "fund_portfolio",
                "title": "fund_portfolio",
                "subtitle": "基金持仓"
              }
            ]
          }
        ]
      },
      {
        "title": "期货",
        "children": [
          {
            "id": "fut_basic",
            "title": "fut_basic",
            "subtitle": "期货合约信息"
          },
          {
            "id": "ft_limit",
            "title": "ft_limit",
            "subtitle": "ft_limit"
          },
          {
            "id": "fut_daily",
            "title": "fut_daily",
            "subtitle": "期货日线"
          },
          {
            "id": "fut_holding",
            "title": "fut_holding",
            "subtitle": "期货持仓明细"
          },
          {
            "id": "fut_index_daily",
            "title": "fut_index_daily",
            "subtitle": "fut_index_daily"
          },
          {
            "id": "fut_settle",
            "title": "fut_settle",
            "subtitle": "期货结算参数"
          },
          {
            "id": "fut_weekly_detail",
            "title": "fut_weekly_detail",
            "subtitle": "fut_weekly_detail"
          },
          {
            "id": "fut_weekly_monthly",
            "title": "fut_weekly_monthly",
            "subtitle": "fut_weekly_monthly"
          },
          {
            "id": "fut_wsr",
            "title": "fut_wsr",
            "subtitle": "fut_wsr"
          },
          {
            "id": "fut_mapping",
            "title": "fut_mapping",
            "subtitle": "fut_mapping"
          }
        ]
      },
      {
        "title": "期权",
        "children": [
          {
            "id": "opt_daily",
            "title": "opt_daily",
            "subtitle": "期权日线"
          },
          {
            "id": "opt_basic",
            "title": "opt_basic",
            "subtitle": "期权合约信息"
          }
        ]
      },
      {
        "title": "债券",
        "children": [
          {
            "title": "可转债",
            "children": [
              {
                "id": "cb_basic",
                "title": "cb_basic",
                "subtitle": "可转债基本信息"
              },
              {
                "id": "cb_daily",
                "title": "cb_daily",
                "subtitle": "可转债日线"
              },
              {
                "id": "cb_rate",
                "title": "cb_rate",
                "subtitle": "cb_rate"
              },
              {
                "id": "cb_call",
                "title": "cb_call",
                "subtitle": "cb_call"
              },
              {
                "id": "cb_issue",
                "title": "cb_issue",
                "subtitle": "cb_issue"
              },
              {
                "id": "cb_rating",
                "title": "cb_rating",
                "subtitle": "cb_rating"
              },
              {
                "id": "cb_share",
                "title": "cb_share",
                "subtitle": "cb_share"
              },
              {
                "id": "cb_factor_pro",
                "title": "cb_factor_pro",
                "subtitle": "cb_factor_pro"
              }
            ]
          },
          {
            "title": "现券与回购",
            "children": [
              {
                "id": "bc_bestotcqt",
                "title": "bc_bestotcqt",
                "subtitle": "bc_bestotcqt"
              },
              {
                "id": "bc_otcqt",
                "title": "bc_otcqt",
                "subtitle": "bc_otcqt"
              },
              {
                "id": "bond_blk",
                "title": "bond_blk",
                "subtitle": "bond_blk"
              },
              {
                "id": "bond_blk_detail",
                "title": "bond_blk_detail",
                "subtitle": "bond_blk_detail"
              },
              {
                "id": "repo_daily",
                "title": "repo_daily",
                "subtitle": "债券回购日线"
              }
            ]
          }
        ]
      },
      {
        "title": "外汇",
        "children": [
          {
            "id": "fx_daily",
            "title": "fx_daily",
            "subtitle": "外汇日线"
          },
          {
            "id": "fx_obasic",
            "title": "fx_obasic",
            "subtitle": "fx_obasic"
          }
        ]
      },
      {
        "title": "港股",
        "children": [
          {
            "id": "hk_basic",
            "title": "hk_basic",
            "subtitle": "hk_basic"
          },
          {
            "id": "hk_tradecal",
            "title": "hk_tradecal",
            "subtitle": "hk_tradecal"
          }
        ]
      },
      {
        "title": "现货黄金",
        "children": [
          {
            "id": "sge_daily",
            "title": "sge_daily",
            "subtitle": "上海黄金交易所日线"
          },
          {
            "id": "sge_basic",
            "title": "sge_basic",
            "subtitle": "sge_basic"
          }
        ]
      },
      {
        "title": "宏观经济",
        "children": [
          {
            "title": "国内宏观",
            "children": [
              {
                "id": "cn_cpi",
                "title": "cn_cpi",
                "subtitle": "居民消费价格指数"
              },
              {
                "id": "cn_gdp",
                "title": "cn_gdp",
                "subtitle": "国内生产总值"
              },
              {
                "id": "cn_m",
                "title": "cn_m",
                "subtitle": "货币供应量"
              },
              {
                "id": "cn_pmi",
                "title": "cn_pmi",
                "subtitle": "采购经理指数"
              },
              {
                "id": "cn_ppi",
                "title": "cn_ppi",
                "subtitle": "工业生产者出厂价格指数"
              },
              {
                "id": "cn_schedule",
                "title": "cn_schedule",
                "subtitle": "cn_schedule"
              },
              {
                "id": "eco_cal",
                "title": "eco_cal",
                "subtitle": "eco_cal"
              },
              {
                "id": "sf_month",
                "title": "sf_month",
                "subtitle": "社融增量"
              }
            ]
          },
          {
            "title": "景气指数",
            "children": [
              {
                "id": "gz_index",
                "title": "gz_index",
                "subtitle": "gz_index"
              },
              {
                "id": "wz_index",
                "title": "wz_index",
                "subtitle": "wz_index"
              }
            ]
          },
          {
            "title": "利率",
            "children": [
              {
                "id": "hibor",
                "title": "hibor",
                "subtitle": "Hibor 利率"
              },
              {
                "id": "libor",
                "title": "libor",
                "subtitle": "Libor 利率"
              },
              {
                "id": "shibor",
                "title": "shibor",
                "subtitle": "Shibor 拆借利率"
              },
              {
                "id": "shibor_lpr",
                "title": "shibor_lpr",
                "subtitle": "LPR 报价"
              },
              {
                "id": "shibor_quote",
                "title": "shibor_quote",
                "subtitle": "shibor_quote"
              }
            ]
          }
        ]
      },
      {
        "title": "本站扩展",
        "children": [
          {
            "id": "balancesheet_vip",
            "title": "balancesheet_vip",
            "subtitle": "balancesheet_vip"
          },
          {
            "id": "cashflow_vip",
            "title": "cashflow_vip",
            "subtitle": "cashflow_vip"
          },
          {
            "id": "cb_price_chg",
            "title": "cb_price_chg",
            "subtitle": "可转债转股价变动"
          },
          {
            "id": "ccass_hold",
            "title": "ccass_hold",
            "subtitle": "ccass_hold"
          },
          {
            "id": "ccass_hold_detail",
            "title": "ccass_hold_detail",
            "subtitle": "沪深港通持股明细"
          },
          {
            "id": "concept_detail",
            "title": "concept_detail",
            "subtitle": "概念股成分"
          },
          {
            "id": "dividend",
            "title": "dividend",
            "subtitle": "分红送股"
          },
          {
            "id": "express",
            "title": "express",
            "subtitle": "express"
          },
          {
            "id": "fina_audit_vip",
            "title": "fina_audit_vip",
            "subtitle": "fina_audit_vip"
          },
          {
            "id": "fina_indicator_vip",
            "title": "fina_indicator_vip",
            "subtitle": "fina_indicator_vip"
          },
          {
            "id": "fina_mainbz_vip",
            "title": "fina_mainbz_vip",
            "subtitle": "fina_mainbz_vip"
          },
          {
            "id": "forecast_vip",
            "title": "forecast_vip",
            "subtitle": "forecast_vip"
          },
          {
            "id": "fund_sales_ratio",
            "title": "fund_sales_ratio",
            "subtitle": "基金销售机构持有占比"
          },
          {
            "id": "fund_sales_vol",
            "title": "fund_sales_vol",
            "subtitle": "基金销售机构销售份额"
          },
          {
            "id": "fut_daily_adj",
            "title": "fut_daily_adj",
            "subtitle": "fut_daily_adj"
          },
          {
            "id": "ggt_monthly",
            "title": "ggt_monthly",
            "subtitle": "港股通月度统计"
          },
          {
            "id": "income_vip",
            "title": "income_vip",
            "subtitle": "income_vip"
          },
          {
            "id": "index_daily_vip",
            "title": "index_daily_vip",
            "subtitle": "index_daily_vip"
          },
          {
            "id": "limit_list",
            "title": "limit_list",
            "subtitle": "limit_list"
          },
          {
            "id": "margin_target",
            "title": "margin_target",
            "subtitle": "margin_target"
          },
          {
            "id": "stk_account_old",
            "title": "stk_account_old",
            "subtitle": "股票开户数据（旧）"
          },
          {
            "id": "stk_auction",
            "title": "stk_auction",
            "subtitle": "每日集合竞价"
          },
          {
            "id": "tmt_twincome",
            "title": "tmt_twincome",
            "subtitle": "台湾电子产业月营收"
          },
          {
            "id": "tmt_twincomedetail",
            "title": "tmt_twincomedetail",
            "subtitle": "台湾电子产业月营收明细"
          },
          {
            "id": "us_basic",
            "title": "us_basic",
            "subtitle": "美股基础信息"
          },
          {
            "id": "us_tbr",
            "title": "us_tbr",
            "subtitle": "美国短期国债利率"
          },
          {
            "id": "us_tltr",
            "title": "us_tltr",
            "subtitle": "美国长期国债利率"
          },
          {
            "id": "us_tradecal",
            "title": "us_tradecal",
            "subtitle": "美国交易日历"
          },
          {
            "id": "us_trltr",
            "title": "us_trltr",
            "subtitle": "美国国债实际长期利率"
          },
          {
            "id": "us_trycr",
            "title": "us_trycr",
            "subtitle": "美国企业债利差"
          },
          {
            "id": "us_tycr",
            "title": "us_tycr",
            "subtitle": "美国国债收益率"
          }
        ]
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
        "title": "可转债",
        "children": [
          {
            "id": "rt_cb_k",
            "title": "rt_cb_k",
            "subtitle": "可转债实时日线"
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
