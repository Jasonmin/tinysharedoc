/**
 * 接口总览（由 scripts/gen-doc.js 生成，勿手工修改）
 */
const OVERVIEW_SUMMARY = {
  "total": 264,
  "catalogCredit": 210,
  "creditDocCount": 210,
  "tsqCreditDocCount": 179,
  "creditNavGroups": {
    "股票行情": 103,
    "债券": 13,
    "公募基金": 15,
    "期货": 10,
    "指数": 15,
    "外汇": 2,
    "期权": 2,
    "现货黄金": 2,
    "港股": 2,
    "宏观经济": 15
  },
  "creditNavSections": [
    {
      "title": "股票行情",
      "count": 103,
      "apis": [
        {
          "id": "trade_cal",
          "code": "trade_cal",
          "name": "交易日历"
        },
        {
          "id": "stock_basic",
          "code": "stock_basic",
          "name": "股票列表"
        },
        {
          "id": "st",
          "code": "st",
          "name": "st"
        },
        {
          "id": "stock_st",
          "code": "stock_st",
          "name": "ST 股票列表"
        },
        {
          "id": "bak_basic",
          "code": "bak_basic",
          "name": "bak_basic"
        },
        {
          "id": "bse_mapping",
          "code": "bse_mapping",
          "name": "bse_mapping"
        },
        {
          "id": "hs_const",
          "code": "hs_const",
          "name": "沪深股通成分"
        },
        {
          "id": "namechange",
          "code": "namechange",
          "name": "股票名称变更"
        },
        {
          "id": "stock_company",
          "code": "stock_company",
          "name": "上市公司基本信息"
        },
        {
          "id": "new_share",
          "code": "new_share",
          "name": "IPO 新股列表"
        },
        {
          "id": "stk_managers",
          "code": "stk_managers",
          "name": "上市公司管理层"
        },
        {
          "id": "stk_rewards",
          "code": "stk_rewards",
          "name": "管理层薪酬和持股"
        },
        {
          "id": "adj_factor",
          "code": "adj_factor",
          "name": "复权因子"
        },
        {
          "id": "daily",
          "code": "daily",
          "name": "A股日线"
        },
        {
          "id": "daily_basic",
          "code": "daily_basic",
          "name": "每日指标"
        },
        {
          "id": "weekly",
          "code": "weekly",
          "name": "A股周线"
        },
        {
          "id": "bak_daily",
          "code": "bak_daily",
          "name": "备用行情"
        },
        {
          "id": "daily_info",
          "code": "daily_info",
          "name": "市场交易统计"
        },
        {
          "id": "monthly",
          "code": "monthly",
          "name": "A股月线"
        },
        {
          "id": "stk_limit",
          "code": "stk_limit",
          "name": "每日涨跌停价格"
        },
        {
          "id": "stk_week_month_adj",
          "code": "stk_week_month_adj",
          "name": "stk_week_month_adj"
        },
        {
          "id": "stk_weekly_monthly",
          "code": "stk_weekly_monthly",
          "name": "股票周/月线行情"
        },
        {
          "id": "suspend_d",
          "code": "suspend_d",
          "name": "每日停复牌"
        },
        {
          "id": "sz_daily_info",
          "code": "sz_daily_info",
          "name": "深圳市场统计"
        },
        {
          "id": "suspend",
          "code": "suspend",
          "name": "suspend"
        },
        {
          "id": "balancesheet",
          "code": "balancesheet",
          "name": "资产负债表"
        },
        {
          "id": "cashflow",
          "code": "cashflow",
          "name": "现金流量表"
        },
        {
          "id": "fina_indicator",
          "code": "fina_indicator",
          "name": "财务指标"
        },
        {
          "id": "fina_mainbz",
          "code": "fina_mainbz",
          "name": "主营业务构成"
        },
        {
          "id": "income",
          "code": "income",
          "name": "利润表"
        },
        {
          "id": "disclosure_date",
          "code": "disclosure_date",
          "name": "财报披露计划"
        },
        {
          "id": "dividend_vip",
          "code": "dividend_vip",
          "name": "dividend_vip"
        },
        {
          "id": "fina_audit",
          "code": "fina_audit",
          "name": "财务审计意见"
        },
        {
          "id": "forecast",
          "code": "forecast",
          "name": "业绩预告"
        },
        {
          "id": "express_vip",
          "code": "express_vip",
          "name": "express_vip"
        },
        {
          "id": "block_trade",
          "code": "block_trade",
          "name": "大宗交易"
        },
        {
          "id": "top_list",
          "code": "top_list",
          "name": "龙虎榜每日明细"
        },
        {
          "id": "concept",
          "code": "concept",
          "name": "concept"
        },
        {
          "id": "top_inst",
          "code": "top_inst",
          "name": "龙虎榜机构成交明细"
        },
        {
          "id": "repurchase",
          "code": "repurchase",
          "name": "股票回购"
        },
        {
          "id": "share_float",
          "code": "share_float",
          "name": "限售股解禁"
        },
        {
          "id": "stk_alert",
          "code": "stk_alert",
          "name": "stk_alert"
        },
        {
          "id": "stk_holdernumber",
          "code": "stk_holdernumber",
          "name": "股东户数"
        },
        {
          "id": "stk_holdertrade",
          "code": "stk_holdertrade",
          "name": "股东增减持"
        },
        {
          "id": "stk_surv",
          "code": "stk_surv",
          "name": "stk_surv"
        },
        {
          "id": "top10_floatholders",
          "code": "top10_floatholders",
          "name": "前十大流通股东"
        },
        {
          "id": "top10_holders",
          "code": "top10_holders",
          "name": "前十大股东"
        },
        {
          "id": "stk_account",
          "code": "stk_account",
          "name": "stk_account"
        },
        {
          "id": "broker_recommend",
          "code": "broker_recommend",
          "name": "broker_recommend"
        },
        {
          "id": "hm_detail",
          "code": "hm_detail",
          "name": "hm_detail"
        },
        {
          "id": "hm_list",
          "code": "hm_list",
          "name": "hm_list"
        },
        {
          "id": "report_rc",
          "code": "report_rc",
          "name": "券商盈利预测"
        },
        {
          "id": "pledge_detail",
          "code": "pledge_detail",
          "name": "股权质押明细"
        },
        {
          "id": "pledge_stat",
          "code": "pledge_stat",
          "name": "股权质押统计"
        },
        {
          "id": "margin",
          "code": "margin",
          "name": "融资融券汇总"
        },
        {
          "id": "margin_detail",
          "code": "margin_detail",
          "name": "融资融券明细"
        },
        {
          "id": "margin_secs",
          "code": "margin_secs",
          "name": "融资融券标的"
        },
        {
          "id": "slb_len",
          "code": "slb_len",
          "name": "slb_len"
        },
        {
          "id": "slb_len_mm",
          "code": "slb_len_mm",
          "name": "slb_len_mm"
        },
        {
          "id": "slb_sec",
          "code": "slb_sec",
          "name": "slb_sec"
        },
        {
          "id": "slb_sec_detail",
          "code": "slb_sec_detail",
          "name": "slb_sec_detail"
        },
        {
          "id": "moneyflow",
          "code": "moneyflow",
          "name": "个股资金流向"
        },
        {
          "id": "moneyflow_dc",
          "code": "moneyflow_dc",
          "name": "东方财富资金流向"
        },
        {
          "id": "moneyflow_cnt_ths",
          "code": "moneyflow_cnt_ths",
          "name": "moneyflow_cnt_ths"
        },
        {
          "id": "moneyflow_ind_dc",
          "code": "moneyflow_ind_dc",
          "name": "moneyflow_ind_dc"
        },
        {
          "id": "moneyflow_ind_ths",
          "code": "moneyflow_ind_ths",
          "name": "moneyflow_ind_ths"
        },
        {
          "id": "moneyflow_mkt_dc",
          "code": "moneyflow_mkt_dc",
          "name": "moneyflow_mkt_dc"
        },
        {
          "id": "moneyflow_ths",
          "code": "moneyflow_ths",
          "name": "moneyflow_ths"
        },
        {
          "id": "limit_list_d",
          "code": "limit_list_d",
          "name": "涨跌停列表"
        },
        {
          "id": "dc_hot",
          "code": "dc_hot",
          "name": "dc_hot"
        },
        {
          "id": "kpl_concept_cons",
          "code": "kpl_concept_cons",
          "name": "kpl_concept_cons"
        },
        {
          "id": "kpl_list",
          "code": "kpl_list",
          "name": "kpl_list"
        },
        {
          "id": "limit_cpt_list",
          "code": "limit_cpt_list",
          "name": "limit_cpt_list"
        },
        {
          "id": "limit_list_ths",
          "code": "limit_list_ths",
          "name": "同花顺涨跌停榜单"
        },
        {
          "id": "limit_step",
          "code": "limit_step",
          "name": "涨停连板"
        },
        {
          "id": "ths_hot",
          "code": "ths_hot",
          "name": "ths_hot"
        },
        {
          "id": "kpl_concept",
          "code": "kpl_concept",
          "name": "kpl_concept"
        },
        {
          "id": "stk_factor",
          "code": "stk_factor",
          "name": "stk_factor"
        },
        {
          "id": "mkt_idx_bmk",
          "code": "mkt_idx_bmk",
          "name": "mkt_idx_bmk"
        },
        {
          "id": "stk_ah_comparison",
          "code": "stk_ah_comparison",
          "name": "stk_ah_comparison"
        },
        {
          "id": "stk_high_shock",
          "code": "stk_high_shock",
          "name": "stk_high_shock"
        },
        {
          "id": "stk_shock",
          "code": "stk_shock",
          "name": "stk_shock"
        },
        {
          "id": "cyq_chips",
          "code": "cyq_chips",
          "name": "每日筹码分布"
        },
        {
          "id": "cyq_perf",
          "code": "cyq_perf",
          "name": "每日筹码及胜率"
        },
        {
          "id": "stk_factor_pro",
          "code": "stk_factor_pro",
          "name": "技术面因子(专业)"
        },
        {
          "id": "stk_nineturn",
          "code": "stk_nineturn",
          "name": "stk_nineturn"
        },
        {
          "id": "moneyflow_hsgt",
          "code": "moneyflow_hsgt",
          "name": "沪深港通资金流向"
        },
        {
          "id": "ggt_daily",
          "code": "ggt_daily",
          "name": "港股通每日成交"
        },
        {
          "id": "ggt_top10",
          "code": "ggt_top10",
          "name": "港股通十大成交"
        },
        {
          "id": "hk_hold",
          "code": "hk_hold",
          "name": "hk_hold"
        },
        {
          "id": "hsgt_top10",
          "code": "hsgt_top10",
          "name": "沪深股通十大成交"
        },
        {
          "id": "stock_hsgt",
          "code": "stock_hsgt",
          "name": "stock_hsgt"
        },
        {
          "id": "dc_daily",
          "code": "dc_daily",
          "name": "东方财富日线"
        },
        {
          "id": "dc_index",
          "code": "dc_index",
          "name": "dc_index"
        },
        {
          "id": "dc_concept_cons",
          "code": "dc_concept_cons",
          "name": "dc_concept_cons"
        },
        {
          "id": "dc_member",
          "code": "dc_member",
          "name": "东方财富板块成分"
        },
        {
          "id": "tdx_daily",
          "code": "tdx_daily",
          "name": "tdx_daily"
        },
        {
          "id": "tdx_member",
          "code": "tdx_member",
          "name": "通达信板块成分"
        },
        {
          "id": "ths_daily",
          "code": "ths_daily",
          "name": "同花顺板块日线"
        },
        {
          "id": "ths_member",
          "code": "ths_member",
          "name": "同花顺板块成分"
        },
        {
          "id": "dc_concept",
          "code": "dc_concept",
          "name": "dc_concept"
        },
        {
          "id": "tdx_index",
          "code": "tdx_index",
          "name": "tdx_index"
        },
        {
          "id": "ths_index",
          "code": "ths_index",
          "name": "同花顺板块指数"
        }
      ]
    },
    {
      "title": "指数",
      "count": 15,
      "apis": [
        {
          "id": "index_basic",
          "code": "index_basic",
          "name": "指数基本信息"
        },
        {
          "id": "ci_index_member",
          "code": "ci_index_member",
          "name": "ci_index_member"
        },
        {
          "id": "index_classify",
          "code": "index_classify",
          "name": "申万行业分类"
        },
        {
          "id": "index_member",
          "code": "index_member",
          "name": "index_member"
        },
        {
          "id": "index_member_all",
          "code": "index_member_all",
          "name": "index_member_all"
        },
        {
          "id": "index_daily",
          "code": "index_daily",
          "name": "指数日线"
        },
        {
          "id": "index_dailybasic",
          "code": "index_dailybasic",
          "name": "index_dailybasic"
        },
        {
          "id": "sw_daily",
          "code": "sw_daily",
          "name": "申万行业日线"
        },
        {
          "id": "ci_daily",
          "code": "ci_daily",
          "name": "中信行业指数日线"
        },
        {
          "id": "index_monthly",
          "code": "index_monthly",
          "name": "指数月线"
        },
        {
          "id": "index_weekly",
          "code": "index_weekly",
          "name": "指数周线"
        },
        {
          "id": "index_weight",
          "code": "index_weight",
          "name": "指数成分和权重"
        },
        {
          "id": "index_global",
          "code": "index_global",
          "name": "国际指数"
        },
        {
          "id": "idx_factor_pro",
          "code": "idx_factor_pro",
          "name": "idx_factor_pro"
        },
        {
          "id": "idx_anns",
          "code": "idx_anns",
          "name": "idx_anns"
        }
      ]
    },
    {
      "title": "公募基金",
      "count": 15,
      "apis": [
        {
          "id": "etf_basic",
          "code": "etf_basic",
          "name": "ETF 列表"
        },
        {
          "id": "fund_basic",
          "code": "fund_basic",
          "name": "基金列表"
        },
        {
          "id": "etf_index",
          "code": "etf_index",
          "name": "etf_index"
        },
        {
          "id": "fund_company",
          "code": "fund_company",
          "name": "fund_company"
        },
        {
          "id": "fund_manager",
          "code": "fund_manager",
          "name": "fund_manager"
        },
        {
          "id": "fund_daily",
          "code": "fund_daily",
          "name": "基金日线"
        },
        {
          "id": "etf_share_size",
          "code": "etf_share_size",
          "name": "etf_share_size"
        },
        {
          "id": "fund_adj",
          "code": "fund_adj",
          "name": "基金复权因子"
        },
        {
          "id": "fund_share",
          "code": "fund_share",
          "name": "基金规模"
        },
        {
          "id": "fund_div",
          "code": "fund_div",
          "name": "fund_div"
        },
        {
          "id": "fund_nav",
          "code": "fund_nav",
          "name": "基金净值"
        },
        {
          "id": "fund_factor_pro",
          "code": "fund_factor_pro",
          "name": "基金技术因子"
        },
        {
          "id": "etf_sh_cons",
          "code": "etf_sh_cons",
          "name": "上交所 ETF 成分"
        },
        {
          "id": "etf_sz_cons",
          "code": "etf_sz_cons",
          "name": "深交所 ETF 成分"
        },
        {
          "id": "fund_portfolio",
          "code": "fund_portfolio",
          "name": "基金持仓"
        }
      ]
    },
    {
      "title": "期货",
      "count": 10,
      "apis": [
        {
          "id": "fut_basic",
          "code": "fut_basic",
          "name": "期货合约信息"
        },
        {
          "id": "ft_limit",
          "code": "ft_limit",
          "name": "ft_limit"
        },
        {
          "id": "fut_daily",
          "code": "fut_daily",
          "name": "期货日线"
        },
        {
          "id": "fut_holding",
          "code": "fut_holding",
          "name": "期货持仓明细"
        },
        {
          "id": "fut_index_daily",
          "code": "fut_index_daily",
          "name": "fut_index_daily"
        },
        {
          "id": "fut_settle",
          "code": "fut_settle",
          "name": "期货结算参数"
        },
        {
          "id": "fut_weekly_detail",
          "code": "fut_weekly_detail",
          "name": "fut_weekly_detail"
        },
        {
          "id": "fut_weekly_monthly",
          "code": "fut_weekly_monthly",
          "name": "fut_weekly_monthly"
        },
        {
          "id": "fut_wsr",
          "code": "fut_wsr",
          "name": "fut_wsr"
        },
        {
          "id": "fut_mapping",
          "code": "fut_mapping",
          "name": "fut_mapping"
        }
      ]
    },
    {
      "title": "期权",
      "count": 2,
      "apis": [
        {
          "id": "opt_daily",
          "code": "opt_daily",
          "name": "期权日线"
        },
        {
          "id": "opt_basic",
          "code": "opt_basic",
          "name": "期权合约信息"
        }
      ]
    },
    {
      "title": "债券",
      "count": 13,
      "apis": [
        {
          "id": "cb_basic",
          "code": "cb_basic",
          "name": "可转债基本信息"
        },
        {
          "id": "cb_daily",
          "code": "cb_daily",
          "name": "可转债日线"
        },
        {
          "id": "cb_rate",
          "code": "cb_rate",
          "name": "cb_rate"
        },
        {
          "id": "cb_call",
          "code": "cb_call",
          "name": "cb_call"
        },
        {
          "id": "cb_issue",
          "code": "cb_issue",
          "name": "cb_issue"
        },
        {
          "id": "cb_rating",
          "code": "cb_rating",
          "name": "cb_rating"
        },
        {
          "id": "cb_share",
          "code": "cb_share",
          "name": "cb_share"
        },
        {
          "id": "cb_factor_pro",
          "code": "cb_factor_pro",
          "name": "cb_factor_pro"
        },
        {
          "id": "bc_bestotcqt",
          "code": "bc_bestotcqt",
          "name": "bc_bestotcqt"
        },
        {
          "id": "bc_otcqt",
          "code": "bc_otcqt",
          "name": "bc_otcqt"
        },
        {
          "id": "bond_blk",
          "code": "bond_blk",
          "name": "bond_blk"
        },
        {
          "id": "bond_blk_detail",
          "code": "bond_blk_detail",
          "name": "bond_blk_detail"
        },
        {
          "id": "repo_daily",
          "code": "repo_daily",
          "name": "债券回购日线"
        }
      ]
    },
    {
      "title": "外汇",
      "count": 2,
      "apis": [
        {
          "id": "fx_daily",
          "code": "fx_daily",
          "name": "外汇日线"
        },
        {
          "id": "fx_obasic",
          "code": "fx_obasic",
          "name": "fx_obasic"
        }
      ]
    },
    {
      "title": "港股",
      "count": 2,
      "apis": [
        {
          "id": "hk_basic",
          "code": "hk_basic",
          "name": "hk_basic"
        },
        {
          "id": "hk_tradecal",
          "code": "hk_tradecal",
          "name": "hk_tradecal"
        }
      ]
    },
    {
      "title": "现货黄金",
      "count": 2,
      "apis": [
        {
          "id": "sge_daily",
          "code": "sge_daily",
          "name": "上海黄金交易所日线"
        },
        {
          "id": "sge_basic",
          "code": "sge_basic",
          "name": "sge_basic"
        }
      ]
    },
    {
      "title": "宏观经济",
      "count": 15,
      "apis": [
        {
          "id": "cn_cpi",
          "code": "cn_cpi",
          "name": "居民消费价格指数"
        },
        {
          "id": "cn_gdp",
          "code": "cn_gdp",
          "name": "国内生产总值"
        },
        {
          "id": "cn_m",
          "code": "cn_m",
          "name": "货币供应量"
        },
        {
          "id": "cn_pmi",
          "code": "cn_pmi",
          "name": "采购经理指数"
        },
        {
          "id": "cn_ppi",
          "code": "cn_ppi",
          "name": "工业生产者出厂价格指数"
        },
        {
          "id": "cn_schedule",
          "code": "cn_schedule",
          "name": "cn_schedule"
        },
        {
          "id": "eco_cal",
          "code": "eco_cal",
          "name": "eco_cal"
        },
        {
          "id": "sf_month",
          "code": "sf_month",
          "name": "社融增量"
        },
        {
          "id": "gz_index",
          "code": "gz_index",
          "name": "gz_index"
        },
        {
          "id": "wz_index",
          "code": "wz_index",
          "name": "wz_index"
        },
        {
          "id": "hibor",
          "code": "hibor",
          "name": "Hibor 利率"
        },
        {
          "id": "libor",
          "code": "libor",
          "name": "Libor 利率"
        },
        {
          "id": "shibor",
          "code": "shibor",
          "name": "Shibor 拆借利率"
        },
        {
          "id": "shibor_lpr",
          "code": "shibor_lpr",
          "name": "LPR 报价"
        },
        {
          "id": "shibor_quote",
          "code": "shibor_quote",
          "name": "shibor_quote"
        }
      ]
    },
    {
      "title": "本站扩展",
      "count": 31,
      "apis": [
        {
          "id": "balancesheet_vip",
          "code": "balancesheet_vip",
          "name": "balancesheet_vip"
        },
        {
          "id": "cashflow_vip",
          "code": "cashflow_vip",
          "name": "cashflow_vip"
        },
        {
          "id": "cb_price_chg",
          "code": "cb_price_chg",
          "name": "可转债转股价变动"
        },
        {
          "id": "ccass_hold",
          "code": "ccass_hold",
          "name": "ccass_hold"
        },
        {
          "id": "ccass_hold_detail",
          "code": "ccass_hold_detail",
          "name": "沪深港通持股明细"
        },
        {
          "id": "concept_detail",
          "code": "concept_detail",
          "name": "概念股成分"
        },
        {
          "id": "dividend",
          "code": "dividend",
          "name": "分红送股"
        },
        {
          "id": "express",
          "code": "express",
          "name": "express"
        },
        {
          "id": "fina_audit_vip",
          "code": "fina_audit_vip",
          "name": "fina_audit_vip"
        },
        {
          "id": "fina_indicator_vip",
          "code": "fina_indicator_vip",
          "name": "fina_indicator_vip"
        },
        {
          "id": "fina_mainbz_vip",
          "code": "fina_mainbz_vip",
          "name": "fina_mainbz_vip"
        },
        {
          "id": "forecast_vip",
          "code": "forecast_vip",
          "name": "forecast_vip"
        },
        {
          "id": "fund_sales_ratio",
          "code": "fund_sales_ratio",
          "name": "基金销售机构持有占比"
        },
        {
          "id": "fund_sales_vol",
          "code": "fund_sales_vol",
          "name": "基金销售机构销售份额"
        },
        {
          "id": "fut_daily_adj",
          "code": "fut_daily_adj",
          "name": "fut_daily_adj"
        },
        {
          "id": "ggt_monthly",
          "code": "ggt_monthly",
          "name": "港股通月度统计"
        },
        {
          "id": "income_vip",
          "code": "income_vip",
          "name": "income_vip"
        },
        {
          "id": "index_daily_vip",
          "code": "index_daily_vip",
          "name": "index_daily_vip"
        },
        {
          "id": "limit_list",
          "code": "limit_list",
          "name": "limit_list"
        },
        {
          "id": "margin_target",
          "code": "margin_target",
          "name": "margin_target"
        },
        {
          "id": "stk_account_old",
          "code": "stk_account_old",
          "name": "股票开户数据（旧）"
        },
        {
          "id": "stk_auction",
          "code": "stk_auction",
          "name": "每日集合竞价"
        },
        {
          "id": "tmt_twincome",
          "code": "tmt_twincome",
          "name": "台湾电子产业月营收"
        },
        {
          "id": "tmt_twincomedetail",
          "code": "tmt_twincomedetail",
          "name": "台湾电子产业月营收明细"
        },
        {
          "id": "us_basic",
          "code": "us_basic",
          "name": "美股基础信息"
        },
        {
          "id": "us_tbr",
          "code": "us_tbr",
          "name": "美国短期国债利率"
        },
        {
          "id": "us_tltr",
          "code": "us_tltr",
          "name": "美国长期国债利率"
        },
        {
          "id": "us_tradecal",
          "code": "us_tradecal",
          "name": "美国交易日历"
        },
        {
          "id": "us_trltr",
          "code": "us_trltr",
          "name": "美国国债实际长期利率"
        },
        {
          "id": "us_trycr",
          "code": "us_trycr",
          "name": "美国企业债利差"
        },
        {
          "id": "us_tycr",
          "code": "us_tycr",
          "name": "美国国债收益率"
        }
      ]
    }
  ],
  "bySource": {
    "credit": 210,
    "solo": 54
  },
  "overlap_credit_hidden": [],
  "mini_doc_excluded": [
    "stock_list",
    "rt_k_v2",
    "rt_hk_k_v2",
    "rt_lof_k",
    "hk_daily_adj",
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
      "title": "可转债",
      "count": 4,
      "apis": [
        {
          "id": "rt_cb_k",
          "code": "rt_cb_k",
          "name": "可转债实时日线"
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
      "count": 5,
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
    "行情": 72,
    "基础信息": 24,
    "资金": 41,
    "财务": 18,
    "基金": 12,
    "期货期权": 11,
    "宏观": 23,
    "其他": 12,
    "港美股": 12,
    "实时": 25,
    "资讯": 14
  },
  "bySourceGroup": {
    "solo": {
      "实时": 25,
      "港美股": 8,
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
  description: '独立权限与积分接口按左侧菜单分组一览；积分接口含请求参数与调用示例。',
  guideOnly: true,
  overviewSummary: OVERVIEW_SUMMARY
});
