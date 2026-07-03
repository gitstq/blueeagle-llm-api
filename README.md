<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### 全球顶尖大模型统一API网关 · 一站式接入所有主流AI模型
### The Unified API Gateway for World-Class AI Models

**One API Key → All AI Models | 一把钥匙，解锁全部AI能力**

[![0.09x Pricing](https://img.shields.io/badge/Pricing-0.09x-00b894?style=for-the-badge&labelColor=2d3436)]()
[![1:1 Exchange](https://img.shields.io/badge/Exchange-1%3A1-0984e3?style=for-the-badge&labelColor=2d3436)]()
[![Official Pool](https://img.shields.io/badge/Pool-100%25_Official-e17055?style=for-the-badge&labelColor=2d3436)]()
[![OpenAI Compatible](https://img.shields.io/badge/API-OpenAI_Compatible-6c5ce7?style=for-the-badge&labelColor=2d3436)]()
[![Free Trial](https://img.shields.io/badge/Trial-Free_ Credits-fdcb6e?style=for-the-badge&labelColor=2d3436)]()

**🌐 官方网站 | Official Website:** [https://ahg.codes](https://ahg.codes)

---

> **"只需一个API Key，以官方9%的成本，调用全球最顶级的AI大模型。"**
> *"One API key. 9% of official cost. Access the world's most powerful AI models."*

</div>

---

## 📖 项目简介 | About

蓝鹰AI网关（BlueEagle AI Gateway）是一个专业的AI大模型API中转服务，致力于为开发者提供**极致性价比**的大模型接入方案。

BlueEagle AI Gateway is a professional AI model API relay service, providing developers with the **most cost-effective** access to the world's leading AI models.

**为什么选择蓝鹰？| Why BlueEagle?**

| 特性 | 说明 |
|------|------|
| 💰 **极致低价** | 消耗倍率仅 **0.09x**，即官方价格的 **9%** |
| 💵 **1:1 充值** | 充1元人民币 = 1美元官方额度，汇率无损耗 |
| 🏆 **100%原生号池** | 纯官方账号，无掺假、无共享、无二次中转 |
| 🔑 **免费测试** | 注册即送测试额度，零成本体验 |
| ⚡ **智能调度** | 多账号负载均衡 + 毫秒级自动故障切换 |
| 🔌 **零迁移成本** | 完全兼容 OpenAI 接口规范，改一行base_url即可 |

---

## ✨ 核心优势 | Core Advantages

### 💰 价格优势 | Pricing Advantage

```
官方价格：$20 / 1M tokens
蓝鹰价格：$20 × 0.09 = $1.8 / 1M tokens
实际支付：¥1.8 人民币（1:1汇率，无额外损耗）

节省高达 91% 的API调用成本！
Save up to 91% on API costs!
```

### 🏆 号池质量 | Pool Quality

- **100% 原生官方号池** — 所有账号均为官方注册的正规账号
- **无掺假、无共享** — 每个请求都路由到独立的官方账号
- **无二次中转** — 直连上游，保证最低延迟
- **100% official accounts** — All accounts are genuine, officially registered
- **No mixing, no sharing** — Each request routes to an independent official account
- **No secondary relay** — Direct upstream connection for lowest latency

### ⚡ 高可用架构 | High Availability

- 多账号智能负载均衡
- 毫秒级自动故障切换
- 高并发稳定支持
- Smart multi-account load balancing
- Millisecond-level automatic failover
- High concurrency stability

---

## 📋 支持模型 | Supported Models

| 模型系列 | 已支持模型 | 状态 |
|----------|-----------|------|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o3, o3-mini, DALL·E 3, TTS, Whisper | ✅ 已支持 |
| **Anthropic** | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ 已支持 |
| **Google** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash | ✅ 已支持 |
| **Antigravity** | Antigravity 全系列 | ✅ 已支持 |
| **DeepSeek** | DeepSeek V3, DeepSeek R1 | 🔜 即将支持 |
| **通义千问** | Qwen-Max, Qwen-Plus, Qwen-Turbo | 🔜 即将支持 |
| **Meta Llama** | Llama 3, Llama 3.1, Llama 4 | 🔜 即将支持 |

> 📌 持续更新中，更多模型敬请期待！| More models coming soon!

---

## 🚀 快速开始 | Quick Start

### 第一步：获取API Key | Step 1: Get Your API Key

前往 [https://ahg.codes](https://ahg.codes) 注册账号，即可获得专属API Key。
注册即送免费测试额度！

Visit [https://ahg.codes](https://ahg.codes) to register and get your API key.
Free trial credits included upon registration!

### 第二步：调用示例 | Step 2: Make API Calls

**Base URL:** `https://ahg.codes/v1`

#### 🔹 cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello! 你好！"}
    ]
  }'
```

#### 🔹 Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello! 你好！"}
    ]
)

print(response.choices[0].message.content)
```

#### 🔹 Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [
    { role: 'user', content: 'Hello! 你好！' }
  ]
});

console.log(response.choices[0].message.content);
```

#### 🔹 流式输出示例（Python）

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

stream = client.chat.completions.create(
    model="claude-3.5-sonnet",
    messages=[
        {"role": "user", "content": "用Python写一个快速排序算法"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

> 💡 **迁移提示 | Migration Tip:** 如果你已经使用 OpenAI SDK，只需将 `base_url` 改为 `https://ahg.codes/v1`，替换 API Key，即可零成本迁移！
> If you're already using the OpenAI SDK, simply change `base_url` to `https://ahg.codes/v1` and replace your API key. Zero migration cost!

---

## 💰 充值与计费 | Pricing & Billing

### 计费规则 | Billing Rules

| 项目 | 说明 |
|------|------|
| **充值比例** | 1元人民币 = 1美元额度（1:1） |
| **消耗倍率** | 0.09x（官方价格的9%） |
| **计费方式** | 按量计费，用多少付多少 |
| **额度有效期** | **永久有效，永不清零** |
| **最低充值** | 无最低限制 |

### 计费示例 | Pricing Example

```
调用 GPT-4o 处理 1M tokens：

官方价格：    $30.00
蓝鹰价格：    $30.00 × 0.09 = $2.70
实际支付：    ¥2.70 人民币

🎉 节省 $27.30，节省率 91%
🎉 Save $27.30, 91% off!
```

### 各模型参考价 | Model Pricing Reference

| 模型 | 官方价格($/1M tokens) | 蓝鹰价格($/1M tokens) | 蓝鹰实付(¥) |
|------|---------------------|----------------------|------------|
| GPT-4o | $2.50 | $0.225 | ¥0.225 |
| GPT-4o-mini | $0.60 | $0.054 | ¥0.054 |
| Claude 4 Sonnet | $3.00 | $0.27 | ¥0.27 |
| Claude 3.5 Haiku | $0.80 | $0.072 | ¥0.072 |
| Gemini 2.5 Pro | $2.50 | $0.225 | ¥0.225 |
| Gemini 2.5 Flash | $0.15 | $0.0135 | ¥0.0135 |

> 📌 以上价格为参考，实际价格以官网 [https://ahg.codes](https://ahg.codes) 为准
> Prices are for reference only. Visit [https://ahg.codes](https://ahg.codes) for actual pricing.

---

## ⚔️ 竞品对比 | Comparison

| 特性 | 蓝鹰AI网关 | 官方直连 | 其他中转站 |
|------|-----------|---------|-----------|
| **价格倍率** | **0.09x** ✅ | 1x | 0.5x~1.5x |
| **充值汇率** | **1:1** ✅ | 原价 | 1:5~1:10 |
| **号池质量** | **100%官方** ✅ | 官方 | 参差不齐 |
| **免费测试** | **✅ 送额度** | ❌ | 部分支持 |
| **负载均衡** | **智能多账号** ✅ | 单账号 | 通常不支持 |
| **故障切换** | **毫秒级** ✅ | 无 | 手动 |
| **OpenAI兼容** | **✅ 完全兼容** | 原生 | 部分兼容 |
| **模型覆盖** | **GPT+Claude+Gemini** ✅ | 单一厂商 | 部分 |
| **额度有效期** | **永久有效** ✅ | 按月 | 通常有期限 |

---

## 📁 项目结构 | Project Structure

```
blueeagle-ai-gateway/
├── README.md                 # 项目说明文档
├── examples/
│   ├── python_example.py     # Python 调用示例
│   ├── node_example.js       # Node.js 调用示例
│   └── curl_example.sh       # cURL 调用示例
└── LICENSE                   # MIT 开源协议
```

---

## 📞 联系与支持 | Contact & Support

- **官方网站 | Website:** [https://ahg.codes](https://ahg.codes)
- **注册即用 | Register Now:** [https://ahg.codes](https://ahg.codes)
- **技术支持 | Support:** 通过官网在线客服或提交工单获取支持

---

## ⚠️ 免责声明 | Disclaimer

本项目为蓝鹰AI网关（BlueEagle AI Gateway）的公开宣传仓库，旨在向开发者介绍服务特性和使用方法。

本仓库中的价格信息仅供参考，实际价格以官方网站 [https://ahg.codes](https://ahg.codes) 公示为准。我们保留随时调整价格和服务内容的权利。

使用本服务时，请遵守相关API提供方的使用条款和当地法律法规。蓝鹰AI网关不对用户通过本服务生成的内容负责。

This repository is a public promotional page for BlueEagle AI Gateway, intended to introduce service features and usage to developers.

Pricing information in this repository is for reference only. Actual prices are subject to the official website [https://ahg.codes](https://ahg.codes). We reserve the right to adjust prices and service content at any time.

When using this service, please comply with the terms of service of the relevant API providers and local laws and regulations. BlueEagle AI Gateway is not responsible for content generated by users through this service.

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给我们一个 Star！⭐**
**⭐ If this project helps you, please give us a Star! ⭐**

**🦅 蓝鹰AI网关 — 极致性价比的AI模型接入方案**
**🦅 BlueEagle AI Gateway — The Most Cost-Effective AI Model Access**

[立即注册 | Register Now](https://ahg.codes)

</div>
