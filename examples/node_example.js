/**
 * 蓝鹰AI网关 (BlueEagle AI Gateway) - Node.js 调用示例
 * Official Website: https://ahg.codes
 *
 * 使用前请安装依赖: npm install openai
 */

import OpenAI from 'openai';

// ============ 基础配置 ============
const API_KEY = 'YOUR_API_KEY';          // 替换为你的蓝鹰API Key
const BASE_URL = 'https://ahg.codes/v1'; // 蓝鹰API网关地址

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// 基础对话示例 - Basic Chat Example
async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: '你是一个有帮助的AI助手。' },
      { role: 'user', content: '用简洁的语言解释什么是大语言模型。' }
    ],
  });

  console.log('=== 基础对话 ===');
  console.log('模型:', response.model);
  console.log('回答:', response.choices[0].message.content);
  console.log('Token消耗: 输入=' + response.usage.prompt_tokens + ', 输出=' + response.usage.completion_tokens);
  console.log();
}

// Claude模型调用示例 - Claude Model Example
async function claudeChat() {
  const response = await client.chat.completions.create({
    model: 'claude-3.5-sonnet',
    messages: [
      { role: 'user', content: '请用JavaScript实现一个快速排序算法。' }
    ],
  });

  console.log('=== Claude 3.5 Sonnet ===');
  console.log('回答:', response.choices[0].message.content);
  console.log();
}

// Gemini模型调用示例 - Gemini Model Example
async function geminiChat() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'Explain the difference between REST and GraphQL.' }
    ],
  });

  console.log('=== Gemini 2.5 Pro ===');
  console.log('回答:', response.choices[0].message.content);
  console.log();
}

// 流式输出示例 - Streaming Example
async function streamingChat() {
  console.log('=== 流式输出 (Claude 3.5 Sonnet) ===');
  const stream = await client.chat.completions.create({
    model: 'claude-3.5-sonnet',
    messages: [
      { role: 'user', content: '写一首关于AI的短诗。' }
    ],
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log('\n');
}

// 多轮对话示例 - Multi-turn Conversation Example
async function multiTurnChat() {
  const messages = [
    { role: 'system', content: '你是一个编程导师。' },
    { role: 'user', content: '我想学TypeScript，应该从哪里开始？' },
    { role: 'assistant', content: '建议先掌握JavaScript基础，然后学习TypeScript的类型系统和泛型。' },
    { role: 'user', content: '推荐一些好的学习资源？' },
  ];

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
  });

  console.log('=== 多轮对话 ===');
  console.log('回答:', response.choices[0].message.content);
  console.log();
}

// 运行示例 - Run examples
(async () => {
  console.log('============================================================');
  console.log('  蓝鹰AI网关 Node.js 调用示例');
  console.log('  BlueEagle AI Gateway Node.js Examples');
  console.log('  官网: https://ahg.codes');
  console.log('============================================================');
  console.log();

  await basicChat();
  // await claudeChat();
  // await geminiChat();
  // await streamingChat();
  // await multiTurnChat();
})();
