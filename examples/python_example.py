"""
蓝鹰AI网关 (BlueEagle AI Gateway) - Python 调用示例
Official Website: https://ahg.codes

使用前请安装依赖: pip install openai
"""

from openai import OpenAI

# ============ 基础配置 ============
API_KEY = "YOUR_API_KEY"          # 替换为你的蓝鹰API Key
BASE_URL = "https://ahg.codes/v1"  # 蓝鹰API网关地址

# 初始化客户端
client = OpenAI(api_key=API_KEY, base_url=BASE_URL)


def basic_chat():
    """基础对话示例 - Basic Chat Example"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "用简洁的语言解释什么是大语言模型。"}
        ]
    )
    print("=== 基础对话 ===")
    print(f"模型: {response.model}")
    print(f"回答: {response.choices[0].message.content}")
    print(f"Token消耗: 输入={response.usage.prompt_tokens}, 输出={response.usage.completion_tokens}")
    print()


def claude_chat():
    """Claude模型调用示例 - Claude Model Example"""
    response = client.chat.completions.create(
        model="claude-3.5-sonnet",
        messages=[
            {"role": "user", "content": "请用Python实现一个冒泡排序算法，并给出时间复杂度分析。"}
        ]
    )
    print("=== Claude 3.5 Sonnet ===")
    print(f"回答: {response.choices[0].message.content}")
    print()


def gemini_chat():
    """Gemini模型调用示例 - Gemini Model Example"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ]
    )
    print("=== Gemini 2.5 Pro ===")
    print(f"回答: {response.choices[0].message.content}")
    print()


def streaming_chat():
    """流式输出示例 - Streaming Example"""
    print("=== 流式输出 (Claude 3.5 Sonnet) ===")
    stream = client.chat.completions.create(
        model="claude-3.5-sonnet",
        messages=[
            {"role": "user", "content": "写一首关于AI的短诗。"}
        ],
        stream=True
    )
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


def multi_turn_chat():
    """多轮对话示例 - Multi-turn Conversation Example"""
    messages = [
        {"role": "system", "content": "你是一个编程导师。"},
        {"role": "user", "content": "我想学Python，应该从哪里开始？"},
        {"role": "assistant", "content": "建议从Python基础语法开始学习，包括变量、数据类型、控制流等。"},
        {"role": "user", "content": "推荐一些好的学习资源？"}
    ]
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages
    )
    print("=== 多轮对话 ===")
    print(f"回答: {response.choices[0].message.content}")
    print()


if __name__ == "__main__":
    print("=" * 60)
    print("  蓝鹰AI网关 Python 调用示例")
    print("  BlueEagle AI Gateway Python Examples")
    print("  官网: https://ahg.codes")
    print("=" * 60)
    print()

    # 运行各示例（取消注释以运行）
    basic_chat()
    # claude_chat()
    # gemini_chat()
    # streaming_chat()
    # multi_turn_chat()
