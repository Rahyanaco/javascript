/**
 * Rahyana AI API - تولیدکننده تست‌های هوش مصنوعی
 * 
 * این پروژه یک سیستم کامل برای تولید خودکار تست‌ها با AI شامل:
 * - تولید تست‌های واحد
 * - تولید تست‌های یکپارچگی
 * - تولید تست‌های عملکرد
 * - تحلیل پوشش کد
 * - تولید داده‌های تست
 * - تست‌های امنیتی
 * 
 * 🚀 ویژگی‌های نوآورانه 2025:
 * - تولید تست‌های هوشمند
 * - تحلیل کد و شناسایی نقاط ضعف
 * - تست‌های خودکار امنیتی
 * - بهینه‌سازی عملکرد
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AITestGenerator {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.testSuites = [];
    this.coverage = {};
  }

  // تولید تست‌های واحد
  async generateUnitTests(sourceCode, framework = 'jest') {
    try {
      const prompt = `
      برای کد زیر، تست‌های واحد ${framework} تولید کنید:
      
      \`\`\`javascript
      ${sourceCode}
      \`\`\`
      
      الزامات:
      1. پوشش کامل توابع
      2. تست موارد عادی و استثنایی
      3. Mock کردن وابستگی‌ها
      4. تست edge cases
      5. نام‌گذاری واضح
      6. کامنت‌های مفصل
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-testing-app.com',
          'X-Title': 'AI Test Generator'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص تست نرم‌افزار و تولید تست‌های خودکار هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تولید تست‌های واحد:', error);
      throw error;
    }
  }

  // تولید تست‌های امنیتی
  async generateSecurityTests(sourceCode) {
    try {
      const prompt = `
      برای کد زیر، تست‌های امنیتی تولید کنید:
      
      \`\`\`javascript
      ${sourceCode}
      \`\`\`
      
      موارد امنیتی:
      1. تزریق SQL
      2. XSS
      3. CSRF
      4. Authentication bypass
      5. Authorization flaws
      6. Input validation
      7. Data exposure
      8. Rate limiting
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-testing-app.com',
          'X-Title': 'AI Test Generator'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص امنیت نرم‌افزار و تست‌های امنیتی هستید.'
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
      console.error('خطا در تولید تست‌های امنیتی:', error);
      throw error;
    }
  }

  // تحلیل پوشش کد
  async analyzeCodeCoverage(testResults) {
    try {
      const prompt = `
      نتایج پوشش کد زیر را تحلیل کنید:
      
      ${JSON.stringify(testResults, null, 2)}
      
      تحلیل شامل:
      1. نقاط ضعف پوشش
      2. توابع تست نشده
      3. شاخه‌های پوشش داده نشده
      4. توصیه‌های بهبود
      5. اولویت‌بندی تست‌ها
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-testing-app.com',
          'X-Title': 'AI Test Generator'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص تحلیل کیفیت کد و پوشش تست هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تحلیل پوشش کد:', error);
      throw error;
    }
  }

  // تولید داده‌های تست
  async generateTestData(schema, count = 10) {
    try {
      const prompt = `
      بر اساس schema زیر، ${count} نمونه داده تست تولید کنید:
      
      \`\`\`json
      ${JSON.stringify(schema, null, 2)}
      \`\`\`
      
      الزامات:
      1. داده‌های واقعی و منطقی
      2. تنوع در مقادیر
      3. Edge cases
      4. داده‌های نامعتبر برای تست
      5. فرمت JSON
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-testing-app.com',
          'X-Title': 'AI Test Generator'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص تولید داده‌های تست و mock data هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تولید داده‌های تست:', error);
      throw error;
    }
  }
}

// مثال استفاده
async function demonstrateTestGenerator() {
  console.log('🧪 شروع تولیدکننده تست‌های هوش مصنوعی...\n');

  const testGen = new AITestGenerator(API_KEY, BASE_URL);

  try {
    // تولید تست‌های واحد
    console.log('🔨 تولید تست‌های واحد:');
    const unitTests = await testGen.generateUnitTests(`
      function add(a, b) {
        return a + b;
      }
      
      function multiply(a, b) {
        return a * b;
      }
    `, 'jest');
    console.log(unitTests.substring(0, 300) + '...\n');

    // تولید تست‌های امنیتی
    console.log('🔒 تولید تست‌های امنیتی:');
    const securityTests = await testGen.generateSecurityTests(`
      app.get('/user/:id', (req, res) => {
        const query = \`SELECT * FROM users WHERE id = \${req.params.id}\`;
        db.query(query, (err, result) => {
          res.json(result);
        });
      });
    `);
    console.log(securityTests.substring(0, 300) + '...\n');

    // تولید داده‌های تست
    console.log('📊 تولید داده‌های تست:');
    const testData = await testGen.generateTestData({
      name: 'string',
      age: 'number',
      email: 'string',
      isActive: 'boolean'
    }, 5);
    console.log(testData.substring(0, 200) + '...\n');

  } catch (error) {
    console.error('خطا در اجرای تولیدکننده تست:', error);
  }
}

// اجرای مثال
if (import.meta.url === `file://${process.argv[1]}`) {
  demonstrateTestGenerator();
}

export default AITestGenerator;
