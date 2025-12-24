# Rahyana API - مثال‌های JavaScript برای Legacy Completions

این پوشه شامل مثال‌های کامل برای استفاده از API completions قدیمی Rahyana است که برای کارهای تکمیل متن ساده طراحی شده است.

## فهرست مثال‌ها

### 1. [legacy-completions.js](./legacy-completions.js)
**تکمیل متن قدیمی** - مثال‌های مختلف برای استفاده از API completions

**ویژگی‌ها:**
- تکمیل متن ساده
- تکمیل متن جریانی
- تکمیل کد
- نوشتن خلاقانه

**موارد استفاده:**
- تکمیل خودکار متن
- تولید کد
- نوشتن خلاقانه
- ترجمه متن

## نحوه استفاده

### اجرای مثال
```bash
node legacy-completions.js
```

### استفاده در کد
```javascript
const { legacyCompletion, codeCompletion } = require('./legacy-completions');

// تکمیل متن ساده
const result = await legacyCompletion();

// تکمیل کد
const code = await codeCompletion();
```

## پارامترهای مهم

### پارامترهای اصلی
- **model**: مدل مورد استفاده
- **prompt**: متن اولیه برای تکمیل
- **max_tokens**: حداکثر تعداد توکن
- **temperature**: سطح خلاقیت (0-1)
- **stream**: فعال‌سازی جریان

### پارامترهای پیشرفته
- **top_p**: تنوع نمونه‌گیری
- **frequency_penalty**: جریمه تکرار
- **presence_penalty**: جریمه حضور
- **stop**: توالی‌های توقف

## مثال‌های کاربردی

### 1. تکمیل خودکار ایمیل
```javascript
async function completeEmail(subject) {
  const prompt = `موضوع: ${subject}\n\nعزیز مدیر،\n\n`;
  
  const response = await fetch(`${BASE_URL}/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.5',
      prompt: prompt,
      max_tokens: 200,
      temperature: 0.7,
      stop: ['\n\nبا احترام']
    })
  });
  
  return await response.json();
}
```

### 2. تولید کد بر اساس توضیحات
```javascript
async function generateCode(description) {
  const prompt = `// ${description}\nfunction `;
  
  const response = await fetch(`${BASE_URL}/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.5',
      prompt: prompt,
      max_tokens: 100,
      temperature: 0.1,
      stop: ['\n\n', 'function', 'class']
    })
  });
  
  return await response.json();
}
```

### 3. ترجمه متن
```javascript
async function translateText(text, targetLanguage) {
  const prompt = `Translate the following text to ${targetLanguage}:\n\n${text}\n\nTranslation:`;
  
  const response = await fetch(`${BASE_URL}/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.5',
      prompt: prompt,
      max_tokens: 150,
      temperature: 0.3
    })
  });
  
  return await response.json();
}
```

### 4. خلاصه‌سازی متن
```javascript
async function summarizeText(text) {
  const prompt = `Summarize the following text in Persian:\n\n${text}\n\nSummary:`;
  
  const response = await fetch(`${BASE_URL}/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.5',
      prompt: prompt,
      max_tokens: 100,
      temperature: 0.5
    })
  });
  
  return await response.json();
}
```

## تنظیمات پیشنهادی

### برای تکمیل کد
```javascript
{
  temperature: 0.1,    // دقت بالا
  top_p: 0.9,         // تنوع متوسط
  frequency_penalty: 0.2,
  presence_penalty: 0.1
}
```

### برای نوشتن خلاقانه
```javascript
{
  temperature: 0.9,    // خلاقیت بالا
  top_p: 0.9,         // تنوع بالا
  frequency_penalty: 0.5,
  presence_penalty: 0.3
}
```

### برای ترجمه
```javascript
{
  temperature: 0.3,    // دقت بالا
  top_p: 0.8,         // تنوع کم
  frequency_penalty: 0.1,
  presence_penalty: 0.1
}
```

## مدیریت خطاها

```javascript
try {
  const result = await legacyCompletion();
  // پردازش نتیجه
} catch (error) {
  if (error.message.includes('401')) {
    console.error('خطای احراز هویت');
  } else if (error.message.includes('429')) {
    console.error('محدودیت نرخ درخواست');
  } else if (error.message.includes('400')) {
    console.error('درخواست نامعتبر');
  } else {
    console.error('خطای غیرمنتظره:', error.message);
  }
}
```

## بهترین شیوه‌ها

1. **انتخاب مدل مناسب**: برای هر کار مدل مناسب انتخاب کنید
2. **تنظیم دما**: برای دقت بالا دما کم، برای خلاقیت دما بالا
3. **استفاده از stop**: برای کنترل طول پاسخ
4. **مدیریت توکن**: حداکثر توکن را بر اساس نیاز تنظیم کنید
5. **تست و بهینه‌سازی**: تنظیمات را بر اساس نتایج بهینه کنید

## مقایسه با Chat Completions

| ویژگی | Legacy Completions | Chat Completions |
|--------|-------------------|------------------|
| پیچیدگی | ساده | پیچیده |
| قابلیت‌ها | محدود | گسترده |
| کاربرد | تکمیل متن | گفتگو |
| پشتیبانی | محدود | کامل |

## مثال کامل

```javascript
class TextCompleter {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async complete(prompt, options = {}) {
    const defaultOptions = {
      model: 'anthropic/claude-sonnet-4.5',
      max_tokens: 100,
      temperature: 0.7,
      stream: false
    };

    const config = { ...defaultOptions, ...options };

    try {
      const response = await fetch(`${this.baseUrl}/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...config,
          prompt: prompt
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error completing text:', error);
      throw error;
    }
  }

  async completeStream(prompt, options = {}) {
    const config = { ...options, stream: true };
    const response = await this.complete(prompt, config);
    
    // Handle streaming response
    // Implementation depends on your streaming setup
    return response;
  }
}

// استفاده
const completer = new TextCompleter(API_KEY, BASE_URL);
const result = await completer.complete('در دنیای هوش مصنوعی،');
console.log(result.choices[0].text);
```

## پشتیبانی

برای سوالات و پشتیبانی:
- مستندات کامل: [rahyana.ir/docs](https://rahyana.ir/docs)
- GitHub Issues: [github.com/rahyana/issues](https://github.com/rahyana/issues)
- ایمیل پشتیبانی: support@rahyana.ir



