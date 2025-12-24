/**
 * Rahyana AI API - مانیتور عملکرد هوش مصنوعی
 * 
 * این پروژه یک سیستم کامل نظارت بر عملکرد با AI شامل:
 * - نظارت بر عملکرد API
 * - تحلیل الگوهای استفاده
 * - پیش‌بینی مشکلات
 * - بهینه‌سازی خودکار
 * - گزارش‌گیری هوشمند
 * - هشدارهای پیشگیرانه
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AIPerformanceMonitor {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.metrics = [];
    this.alerts = [];
    this.thresholds = {
      responseTime: 1000,
      errorRate: 0.05,
      throughput: 100
    };
  }

  // جمع‌آوری متریک‌ها
  async collectMetrics(endpoint, method = 'GET') {
    const startTime = Date.now();
    
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      const endTime = Date.now();
      const responseTime = endTime - startTime;
      const success = response.ok;

      const metric = {
        timestamp: new Date(),
        endpoint,
        method,
        responseTime,
        success,
        statusCode: response.status,
        size: response.headers.get('content-length') || 0
      };

      this.metrics.push(metric);
      return metric;
    } catch (error) {
      const endTime = Date.now();
      const metric = {
        timestamp: new Date(),
        endpoint,
        method,
        responseTime: endTime - startTime,
        success: false,
        error: error.message
      };
      
      this.metrics.push(metric);
      return metric;
    }
  }

  // تحلیل عملکرد با AI
  async analyzePerformance() {
    try {
      const recentMetrics = this.metrics.slice(-100); // آخرین 100 متریک
      
      const prompt = `
      عملکرد API زیر را تحلیل کنید:
      
      ${JSON.stringify(recentMetrics, null, 2)}
      
      تحلیل شامل:
      1. وضعیت کلی عملکرد
      2. شناسایی bottleneck ها
      3. الگوهای استفاده
      4. پیش‌بینی مشکلات
      5. توصیه‌های بهینه‌سازی
      6. هشدارهای لازم
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-monitoring-app.com',
          'X-Title': 'AI Performance Monitor'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص نظارت بر عملکرد و بهینه‌سازی سیستم هستید.'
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
      console.error('خطا در تحلیل عملکرد:', error);
      throw error;
    }
  }

  // بررسی هشدارها
  checkAlerts() {
    const alerts = [];
    const recentMetrics = this.metrics.slice(-10);

    // بررسی زمان پاسخ
    const avgResponseTime = recentMetrics.reduce((sum, m) => sum + m.responseTime, 0) / recentMetrics.length;
    if (avgResponseTime > this.thresholds.responseTime) {
      alerts.push({
        type: 'performance',
        message: `زمان پاسخ بالا: ${avgResponseTime}ms`,
        severity: 'warning'
      });
    }

    // بررسی نرخ خطا
    const errorRate = recentMetrics.filter(m => !m.success).length / recentMetrics.length;
    if (errorRate > this.thresholds.errorRate) {
      alerts.push({
        type: 'error',
        message: `نرخ خطا بالا: ${(errorRate * 100).toFixed(2)}%`,
        severity: 'critical'
      });
    }

    this.alerts.push(...alerts);
    return alerts;
  }

  // تولید گزارش
  async generateReport() {
    try {
      const analysis = await this.analyzePerformance();
      const alerts = this.checkAlerts();
      
      const report = {
        timestamp: new Date(),
        summary: {
          totalRequests: this.metrics.length,
          successRate: (this.metrics.filter(m => m.success).length / this.metrics.length * 100).toFixed(2),
          avgResponseTime: this.metrics.reduce((sum, m) => sum + m.responseTime, 0) / this.metrics.length,
          activeAlerts: alerts.length
        },
        analysis,
        alerts,
        recommendations: await this.generateRecommendations()
      };

      return report;
    } catch (error) {
      console.error('خطا در تولید گزارش:', error);
      throw error;
    }
  }

  // تولید توصیه‌ها
  async generateRecommendations() {
    try {
      const prompt = `
      بر اساس متریک‌های زیر، توصیه‌های بهینه‌سازی ارائه دهید:
      
      ${JSON.stringify(this.metrics.slice(-50), null, 2)}
      
      توصیه‌ها شامل:
      1. بهینه‌سازی کد
      2. تنظیمات سرور
      3. کش کردن
      4. مقیاس‌پذیری
      5. نظارت
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-monitoring-app.com',
          'X-Title': 'AI Performance Monitor'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص بهینه‌سازی عملکرد و معماری سیستم هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.4,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تولید توصیه‌ها:', error);
      throw error;
    }
  }
}

// مثال استفاده
async function demonstratePerformanceMonitor() {
  console.log('📊 شروع مانیتور عملکرد هوش مصنوعی...\n');

  const monitor = new AIPerformanceMonitor(API_KEY, BASE_URL);

  try {
    // جمع‌آوری متریک‌ها
    console.log('📈 جمع‌آوری متریک‌ها...');
    const metric = await monitor.collectMetrics('/models', 'GET');
    console.log('✅ متریک جمع‌آوری شد:', metric);

    // بررسی هشدارها
    console.log('\n🚨 بررسی هشدارها...');
    const alerts = monitor.checkAlerts();
    console.log('هشدارها:', alerts);

    // تحلیل عملکرد
    console.log('\n🔍 تحلیل عملکرد...');
    const analysis = await monitor.analyzePerformance();
    console.log('تحلیل:', analysis.substring(0, 200) + '...');

    // تولید گزارش
    console.log('\n📋 تولید گزارش...');
    const report = await monitor.generateReport();
    console.log('گزارش:', JSON.stringify(report, null, 2).substring(0, 200) + '...');

  } catch (error) {
    console.error('خطا در اجرای مانیتور عملکرد:', error);
  }
}

// اجرای مثال
if (import.meta.url === `file://${process.argv[1]}`) {
  demonstratePerformanceMonitor();
}

export default AIPerformanceMonitor;
