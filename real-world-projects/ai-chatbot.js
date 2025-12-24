/**
 * Rahyana AI API - چت‌بات هوش مصنوعی پیشرفته برای کسب‌وکارها
 * 
 * این پروژه یک چت‌بات کامل و آماده تولید با قابلیت‌های پیشرفته:
 * - گفتگوی طبیعی و هوشمند با کاربران
 * - پردازش تصاویر و فایل‌های چندرسانه‌ای
 * - جستجوی وب و دسترسی به اطلاعات به‌روز
 * - فراخوانی توابع و ادغام با سیستم‌های خارجی
 * - ذخیره تاریخچه مکالمات و یادگیری
 * - پشتیبانی از چندین زبان و فرهنگ
 * - چت‌بات‌های تخصصی (فروش، پشتیبانی، آموزشی)
 * 
 * 🚀 ویژگی‌های کلیدی:
 * - معماری مقیاس‌پذیر و قابل توسعه
 * - مدیریت خطاهای پیشرفته
 * - پشتیبانی از streaming responses
 * - قابلیت شخصی‌سازی و سفارشی‌سازی
 * 
 * 💼 مناسب برای:
 * - پشتیبانی مشتریان 24/7
 * - دستیار فروش و مشاوره
 * - مشاوره تخصصی و حرفه‌ای
 * - سیستم‌های آموزشی تعاملی
 * - کسب‌وکارهای آنلاین
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AIChatbot {
  constructor(apiKey, baseUrl, options = {}) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.conversationHistory = [];
    this.systemPrompt = options.systemPrompt || 'شما یک دستیار هوشمند و مفید هستید.';
    this.maxHistory = options.maxHistory || 10;
    this.language = options.language || 'fa';
  }

  // افزودن پیام به تاریخچه
  addToHistory(role, content) {
    this.conversationHistory.push({ role, content });
    
    // محدود کردن تاریخچه
    if (this.conversationHistory.length > this.maxHistory * 2) {
      this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
    }
  }

  // دریافت پاسخ از API
  async getResponse(userMessage, options = {}) {
    try {
      // افزودن پیام کاربر به تاریخچه
      this.addToHistory('user', userMessage);

      // آماده‌سازی پیام‌ها
      const messages = [
        { role: 'system', content: this.systemPrompt },
        ...this.conversationHistory
      ];

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-chatbot-app.com',
          'X-Title': 'AI Chatbot'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o', // مدل GPT-4o برای چت‌بات
          messages: messages,
          stream: options.stream || false,
          temperature: options.temperature || 0.7,
          max_tokens: options.maxTokens || 500,
          tools: options.tools || undefined,
          tool_choice: options.toolChoice || 'auto'
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;
      
      // افزودن پاسخ به تاریخچه
      this.addToHistory('assistant', assistantMessage);

      return {
        message: assistantMessage,
        usage: data.usage,
        finishReason: data.choices[0].finish_reason
      };

    } catch (error) {
      console.error('خطا در دریافت پاسخ:', error);
      throw error;
    }
  }

  // پاسخ جریانی
  async getStreamingResponse(userMessage, onChunk) {
    try {
      this.addToHistory('user', userMessage);

      const messages = [
        { role: 'system', content: this.systemPrompt },
        ...this.conversationHistory
      ];

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-chatbot-app.com',
          'X-Title': 'AI Chatbot'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: messages,
          stream: true,
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              this.addToHistory('assistant', fullResponse);
              return fullResponse;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.choices && parsed.choices[0] && parsed.choices[0].delta && parsed.choices[0].delta.content) {
                const content = parsed.choices[0].delta.content;
                fullResponse += content;
                onChunk(content);
              }
            } catch (e) {
              // نادیده گرفتن خطاهای پارس
            }
          }
        }
      }

      return fullResponse;
    } catch (error) {
      console.error('خطا در پاسخ جریانی:', error);
      throw error;
    }
  }

  // تحلیل تصویر
  async analyzeImage(imageUrl, question = 'این تصویر چه چیزی را نشان می‌دهد؟') {
    try {
      const messages = [
        { role: 'system', content: this.systemPrompt },
        {
          role: 'user',
          content: [
            { type: 'text', text: question },
            {
              type: 'image_url',
              image_url: { url: imageUrl }
            }
          ]
        }
      ];

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-chatbot-app.com',
          'X-Title': 'AI Chatbot Image Analysis'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: messages,
          stream: false,
          temperature: 0.7,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;

    } catch (error) {
      console.error('خطا در تحلیل تصویر:', error);
      throw error;
    }
  }

  // جستجوی وب
  async searchWeb(query) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-chatbot-app.com',
          'X-Title': 'AI Chatbot Web Search'
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-001',
          messages: [
            { role: 'user', content: query }
          ],
          web_search_options: {
            search: true
          },
          stream: false,
          temperature: 0.7,
          max_tokens: 800
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;

    } catch (error) {
      console.error('خطا در جستجوی وب:', error);
      throw error;
    }
  }

  // چت‌بات تخصصی فروش
  static createSalesBot(apiKey, baseUrl) {
    return new AIChatbot(apiKey, baseUrl, {
      systemPrompt: `شما یک مشاور فروش حرفه‌ای هستید. 
      وظایف شما:
      - پاسخ به سوالات مشتریان درباره محصولات
      - ارائه پیشنهادات مناسب
      - راهنمایی در فرآیند خرید
      - حل مشکلات مشتریان
      
      همیشه مودب، مفید و متخصص باشید.`
    });
  }

  // چت‌بات پشتیبانی فنی
  static createSupportBot(apiKey, baseUrl) {
    return new AIChatbot(apiKey, baseUrl, {
      systemPrompt: `شما یک متخصص پشتیبانی فنی هستید.
      وظایف شما:
      - حل مشکلات فنی کاربران
      - راهنمایی در استفاده از محصولات
      - ارائه راه‌حل‌های عملی
      - ارجاع مسائل پیچیده به تیم تخصصی
      
      صبور، دقیق و مفید باشید.`
    });
  }

  // چت‌بات آموزشی
  static createEducationalBot(apiKey, baseUrl, subject) {
    return new AIChatbot(apiKey, baseUrl, {
      systemPrompt: `شما یک معلم متخصص در زمینه ${subject} هستید.
      وظایف شما:
      - آموزش مفاهیم به زبان ساده
      - پاسخ به سوالات دانش‌آموزان
      - ارائه مثال‌های عملی
      - تشویق و انگیزه‌دهی
      
      صبور، تشویق‌کننده و آموزشی باشید.`
    });
  }

  // پاک کردن تاریخچه
  clearHistory() {
    this.conversationHistory = [];
  }

  // دریافت تاریخچه
  getHistory() {
    return this.conversationHistory;
  }

  // تنظیم زبان
  setLanguage(language) {
    this.language = language;
  }
}

// مثال استفاده
async function demonstrateChatbot() {
  console.log('🤖 شروع چت‌بات هوش مصنوعی...\n');

  // چت‌بات عمومی
  const bot = new AIChatbot(API_KEY, BASE_URL);

  try {
    // گفتگوی ساده
    console.log('👤 کاربر: سلام! چطور می‌تونم کمکتون کنم؟');
    const response1 = await bot.getResponse('سلام! چطور می‌تونم کمکتون کنم؟');
    console.log('🤖 چت‌بات:', response1.message + '\n');

    // گفتگوی ادامه‌دار
    console.log('👤 کاربر: درباره هوش مصنوعی توضیح بده');
    const response2 = await bot.getResponse('درباره هوش مصنوعی توضیح بده');
    console.log('🤖 چت‌بات:', response2.message + '\n');

    // جستجوی وب
    console.log('🔍 جستجوی وب: آخرین اخبار هوش مصنوعی');
    const webResult = await bot.searchWeb('آخرین اخبار هوش مصنوعی در سال 2024');
    console.log('🌐 نتیجه جستجو:', webResult.substring(0, 200) + '...\n');

  } catch (error) {
    console.error('خطا در اجرای چت‌بات:', error);
  }

  // چت‌بات تخصصی فروش
  console.log('🛍️ چت‌بات فروش:');
  const salesBot = AIChatbot.createSalesBot(API_KEY, BASE_URL);
  
  try {
    const salesResponse = await salesBot.getResponse('من به دنبال یک لپ‌تاپ برای کارهای برنامه‌نویسی هستم');
    console.log('🤖 مشاور فروش:', salesResponse.message + '\n');
  } catch (error) {
    console.error('خطا در چت‌بات فروش:', error);
  }

  // چت‌بات آموزشی
  console.log('📚 چت‌بات آموزشی:');
  const eduBot = AIChatbot.createEducationalBot(API_KEY, BASE_URL, 'برنامه‌نویسی');
  
  try {
    const eduResponse = await eduBot.getResponse('جاوااسکریپت چیست و چرا مهم است؟');
    console.log('🤖 معلم:', eduResponse.message + '\n');
  } catch (error) {
    console.error('خطا در چت‌بات آموزشی:', error);
  }
}

// اجرای مثال
if (import.meta.url === `file://${process.argv[1]}`) {
  demonstrateChatbot();
}

export default AIChatbot;
