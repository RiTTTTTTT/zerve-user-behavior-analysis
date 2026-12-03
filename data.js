window.ZERVE = {
  "meta": {
    "raw_rows": 409287,
    "clean_rows": 408919,
    "raw_users": 4774,
    "clean_users": 4771,
    "window": "2025-09-01 → 2025-12-08",
    "runners": 523,
    "publishers": 20,
    "deployed": 10
  },
  "funnel": {
    "stages": [
      {
        "label": "流量",
        "value": 4771,
        "color": "#1e3a8a"
      },
      {
        "label": "完成注册",
        "value": 2219,
        "conv": "46.5%",
        "color": "#1d4ed8"
      },
      {
        "label": "创建模块",
        "value": 766,
        "conv": "34.5%",
        "color": "#2563eb"
      },
      {
        "label": "跑通计算",
        "value": 523,
        "conv": "68.3%",
        "color": "#3b82f6"
      },
      {
        "label": "发布作品",
        "value": 20,
        "conv": "3.8%",
        "color": "#d97706",
        "tag": "最大断层",
        "convColor": "#d97706"
      },
      {
        "label": "部署上线",
        "value": 10,
        "conv": "50.0%",
        "color": "#059669"
      }
    ]
  },
  "profile": {
    "country": {
      "labels": [
        "India",
        "The Netherlands",
        "Ireland",
        "France",
        "United States",
        "Canada",
        "United Kingdom"
      ],
      "pub": [
        63.44,
        0,
        16.42,
        10.34,
        5.28,
        4.43,
        0
      ],
      "run": [
        30.38,
        20.76,
        11.27,
        9.61,
        9.92,
        1.98,
        3.6
      ]
    },
    "os": {
      "labels": [
        "Mac OS X",
        "Windows",
        "Android",
        "iOS",
        "Chrome OS"
      ],
      "pub": [
        99.04,
        0.66,
        0.17,
        0.13,
        0
      ],
      "run": [
        55.12,
        44.21,
        0.36,
        0.28,
        0.03
      ]
    },
    "device": {
      "labels": [
        "Desktop",
        "Mobile",
        "Tablet"
      ],
      "pub": [
        99.7,
        0.3,
        0
      ],
      "run": [
        99.38,
        0.5,
        0.12
      ]
    },
    "tool": {
      "labels": [
        "Coder Agent",
        "run_block_tool",
        "create_block_tool",
        "get_block_tool",
        "get_canvas_summary_tool",
        "finish_ticket_tool",
        "refactor_block_tool",
        "get_variable_preview_tool"
      ],
      "pub": [
        66.21,
        9.8,
        8.19,
        5.82,
        3.26,
        2.69,
        1.88,
        1.99
      ],
      "run": [
        66.12,
        10.49,
        8.11,
        5.51,
        2.75,
        2.4,
        2.37,
        1.92
      ]
    }
  },
  "behavior": {
    "raw": [
      "credits_used",
      "fullscreen_open",
      "fullscreen_close",
      "run_block",
      "agent_tool_call_create_block_tool",
      "sign_in",
      "agent_tool_call_get_block_tool",
      "agent_tool_call_run_block_tool",
      "agent_worker_created",
      "addon_credits_used",
      "block_create",
      "agent_tool_call_get_canvas_summary_tool",
      "agent_tool_call_get_variable_preview_tool",
      "agent_tool_call_finish_ticket_tool",
      "agent_new_chat",
      "credits_exceeded",
      "agent_tool_call_refactor_block_tool"
    ],
    "labels": [
      "额度扣减",
      "成品预览·打开",
      "成品预览·关闭",
      "手动跑块",
      "Agent·建块",
      "登录回访",
      "Agent·读块",
      "Agent·跑块",
      "Agent·会话创建",
      "附加额度扣减",
      "手动建块",
      "Agent·画布摘要",
      "Agent·变量预览",
      "Agent·结束工单",
      "Agent·新会话",
      "额度超限",
      "Agent·重构块"
    ],
    "pct": {
      "pub": [
        35.11,
        7.89,
        7.83,
        6.88,
        4.68,
        4.04,
        3.34,
        3.07,
        2.01,
        1.76,
        1.6,
        1.55,
        1.45,
        1.34,
        1.3,
        0.28,
        1.04
      ],
      "run": [
        41.44,
        3.54,
        3.56,
        3.46,
        5.23,
        2.05,
        4.33,
        4.08,
        2.16,
        6.68,
        0.63,
        1.73,
        1.69,
        1.68,
        0.88,
        2.27,
        1.54
      ]
    },
    "perperson": {
      "pub": [
        950.75,
        213.6,
        212.05,
        186.35,
        126.85,
        109.3,
        90.5,
        83.2,
        54.55,
        47.55,
        43.4,
        41.85,
        39.25,
        36.35,
        35.1,
        7.45,
        28.25
      ],
      "run": [
        237.2,
        20.28,
        20.37,
        19.79,
        29.93,
        11.72,
        24.8,
        23.34,
        12.34,
        38.24,
        3.58,
        9.92,
        9.7,
        9.61,
        5.02,
        12.98,
        8.83
      ]
    }
  },
  "depth": {
    "action": {
      "labels": [
        "0",
        "1",
        "2",
        "3",
        "4"
      ],
      "people": [
        208,
        126,
        94,
        59,
        36
      ],
      "published": [
        3,
        1,
        1,
        2,
        11
      ],
      "rate": [
        1.44,
        0.79,
        1.06,
        3.39,
        30.56
      ]
    },
    "sessions": {
      "labels": [
        "1 次",
        "2 次",
        "3 次及以上"
      ],
      "people": [
        213,
        92,
        218
      ],
      "published": [
        1,
        1,
        16
      ],
      "rate": [
        0.47,
        1.09,
        7.34
      ]
    },
    "group": {
      "labels": [
        "零手动动作组",
        "有手动动作组"
      ],
      "people": [
        208,
        315
      ],
      "sessions": [
        2.64,
        17.22
      ],
      "single": [
        53.8,
        32.1
      ],
      "rate": [
        1.44,
        4.76
      ]
    },
    "first": {
      "labels": [
        "首次会话有 Agent 对话",
        "首次会话有跑块",
        "首次会话有建块",
        "首次会话有预览"
      ],
      "people": [
        382,
        377,
        227,
        113
      ],
      "revisit": [
        46.9,
        43.5,
        52.0,
        49.6
      ],
      "publish": [
        1.83,
        2.39,
        3.96,
        2.65
      ]
    },
    "exits": {
      "labels": [
        "额度扣减",
        "新手引导完成",
        "全部跑块",
        "块尺寸调整",
        "手动跑块",
        "成品预览关闭",
        "登录",
        "Agent 新会话",
        "手动建块",
        "成品预览打开"
      ],
      "values": [
        57,
        13,
        12,
        12,
        10,
        10,
        10,
        9,
        6,
        6
      ]
    }
  },
  "credit": {
    "acquirers": 279,
    "topup": 4,
    "exceeded_first": 3.2,
    "warning_first": 3.2
  },
  "deploy": {
    "canvas_unpublished": 344,
    "published_not_deployed": 16,
    "deployed": 10,
    "runs_per_user": 72
  }
};
