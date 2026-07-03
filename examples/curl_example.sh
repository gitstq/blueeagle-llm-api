#!/bin/bash
# =============================================================
# 蓝鹰AI网关 (BlueEagle AI Gateway) - cURL 调用示例
# Official Website: https://ahg.codes
# =============================================================

# ============ 基础配置 ============
API_KEY="YOUR_API_KEY"            # 替换为你的蓝鹰API Key
BASE_URL="https://ahg.codes/v1"    # 蓝鹰API网关地址

echo "============================================================"
echo "  蓝鹰AI网关 cURL 调用示例"
echo "  BlueEagle AI Gateway cURL Examples"
echo "  官网: https://ahg.codes"
echo "============================================================"
echo ""

# -------------------------------------------------------
# 1. 基础对话 - GPT-4o
# -------------------------------------------------------
echo "=== 1. GPT-4o 基础对话 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "用一句话解释什么是AI。"}
    ]
  }' | python3 -m json.tool 2>/dev/null || echo "(请确保已替换API_KEY)"
echo ""
echo ""

# -------------------------------------------------------
# 2. Claude 3.5 Sonnet 对话
# -------------------------------------------------------
echo "=== 2. Claude 3.5 Sonnet ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3.5-sonnet",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in one sentence."}
    ]
  }' | python3 -m json.tool 2>/dev/null || echo "(请确保已替换API_KEY)"
echo ""
echo ""

# -------------------------------------------------------
# 3. Gemini 2.5 Pro 对话
# -------------------------------------------------------
echo "=== 3. Gemini 2.5 Pro ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "What is the meaning of life?"}
    ]
  }' | python3 -m json.tool 2>/dev/null || echo "(请确保已替换API_KEY)"
echo ""
echo ""

# -------------------------------------------------------
# 4. 流式输出 - Streaming
# -------------------------------------------------------
echo "=== 4. 流式输出 (GPT-4o Streaming) ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "写一首关于代码的短诗。"}
    ],
    "stream": true
  }' 2>/dev/null || echo "(请确保已替换API_KEY)"
echo ""
echo ""

# -------------------------------------------------------
# 5. 查看模型列表
# -------------------------------------------------------
echo "=== 5. 查看可用模型列表 ==="
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "(请确保已替换API_KEY)"
