/**
 * Rahyana AI API - بررسی‌کننده کد هوش مصنوعی
 * 
 * این پروژه یک سیستم کامل برای بررسی کد با AI شامل:
 * - بررسی کیفیت کد
 * - شناسایی مشکلات امنیتی
 * - پیشنهادات بهبود
 * - بررسی بهترین شیوه‌ها
 * - تحلیل عملکرد
 * - بررسی قابلیت نگهداری
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AICodeReviewer {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.reviews = [];
    this.standards = {
      javascript: 'ES2025',
      security: 'OWASP',
      performance: 'Google V8'
    };
  }

  // بررسی کلی کد
  async reviewCode(sourceCode, language = 'javascript') {
    try {
      const prompt = `
      کد ${language} زیر را بررسی کنید:
      
      \`\`\`${language}
      ${sourceCode}
      \`\`\`
      
      بررسی شامل:
      1. کیفیت کد و خوانایی
      2. مشکلات امنیتی
      3. بهینه‌سازی عملکرد
      4. بهترین شیوه‌ها
      5. قابلیت نگهداری
      6. تست‌پذیری
      7. مستندسازی
      8. امتیاز کلی (1-10)
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-review-app.com',
          'X-Title': 'AI Code Reviewer'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص بررسی کد و کیفیت نرم‌افزار هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.2,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      const review = {
        timestamp: new Date(),
        code: sourceCode,
        language,
        review: data.choices[0].message.content,
        score: this.extractScore(data.choices[0].message.content)
      };

      this.reviews.push(review);
      return review;
    } catch (error) {
      console.error('خطا در بررسی کد:', error);
      throw error;
    }
  }

  // بررسی امنیتی
  async securityReview(sourceCode) {
    try {
      const prompt = `
      کد زیر را از نظر امنیت بررسی کنید:
      
      \`\`\`javascript
      ${sourceCode}
      \`\`\`
      
      بررسی امنیتی شامل:
      1. تزریق SQL
      2. XSS
      3. CSRF
      4. Authentication bypass
      5. Authorization flaws
      6. Input validation
      7. Data exposure
      8. Cryptographic issues
      9. Rate limiting
      10. OWASP Top 10
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-review-app.com',
          'X-Title': 'AI Code Reviewer'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص امنیت نرم‌افزار و تحلیل آسیب‌پذیری هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.1,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در بررسی امنیتی:', error);
      throw error;
    }
  }

  // بررسی عملکرد
  async performanceReview(sourceCode) {
    try {
      const prompt = `
      کد زیر را از نظر عملکرد بررسی کنید:
      
      \`\`\`javascript
      ${sourceCode}
      \`\`\`
      
      بررسی عملکرد شامل:
      1. پیچیدگی زمانی
      2. پیچیدگی مکانی
      3. Memory leaks
      4. Inefficient algorithms
      5. Unnecessary computations
      6. Database queries
      7. Network calls
      8. Caching opportunities
      9. Async/await usage
      10. Event loop blocking
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-review-app.com',
          'X-Title': 'AI Code Reviewer'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص بهینه‌سازی عملکرد و تحلیل کد هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.2,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در بررسی عملکرد:', error);
      throw error;
    }
  }

  // بررسی بهترین شیوه‌ها
  async bestPracticesReview(sourceCode, language = 'javascript') {
    try {
      const prompt = `
      کد ${language} زیر را از نظر بهترین شیوه‌ها بررسی کنید:
      
      \`\`\`${language}
      ${sourceCode}
      \`\`\`
      
      بررسی شامل:
      1. Code style و formatting
      2. Naming conventions
      3. Function design
      4. Error handling
      5. Logging
      6. Testing
      7. Documentation
      8. Modularity
      9. SOLID principles
      10. Design patterns
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-review-app.com',
          'X-Title': 'AI Code Reviewer'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: `شما یک متخصص بهترین شیوه‌های ${language} و clean code هستید.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در بررسی بهترین شیوه‌ها:', error);
      throw error;
    }
  }

  // تولید گزارش کلی
  async generateReviewReport() {
    try {
      const recentReviews = this.reviews.slice(-10);
      const avgScore = recentReviews.reduce((sum, r) => sum + (r.score || 0), 0) / recentReviews.length;

      const prompt = `
      گزارش کلی بررسی کد بر اساس بررسی‌های زیر:
      
      ${JSON.stringify(recentReviews, null, 2)}
      
      گزارش شامل:
      1. خلاصه کلی
      2. امتیاز متوسط: ${avgScore.toFixed(2)}
      3. نقاط قوت
      4. نقاط ضعف
      5. اولویت‌های بهبود
      6. توصیه‌های کلی
      7. برنامه بهبود
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-review-app.com',
          'X-Title': 'AI Code Reviewer'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص تحلیل کیفیت کد و تولید گزارش هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.4,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تولید گزارش:', error);
      throw error;
    }
  }

  // استخراج امتیاز از متن
  extractScore(text) {
    const scoreMatch = text.match(/(?:امتیاز|score|rating)[:\s]*(\d+(?:\.\d+)?)/i);
    return scoreMatch ? parseFloat(scoreMatch[1]) : 5;
  }

  // دریافت بررسی‌های انجام شده
  getReviews() {
    return this.reviews;
  }

  // پاک کردن بررسی‌ها
  clearReviews() {
    this.reviews = [];
  }
}

export default AICodeReviewer;
