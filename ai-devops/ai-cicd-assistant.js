/**
 * Rahyana AI API - دستیار DevOps و CI/CD هوش مصنوعی
 * 
 * این پروژه یک سیستم کامل برای DevOps با AI شامل:
 * - تولید pipeline های CI/CD
 * - بهینه‌سازی deployment
 * - نظارت بر infrastructure
 * - مدیریت configuration
 * - تحلیل logs
 * - پیش‌بینی مشکلات
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AICICDAssistant {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.pipelines = [];
    this.deployments = [];
    this.metrics = [];
  }

  // تولید pipeline CI/CD
  async generatePipeline(projectConfig) {
    try {
      const prompt = `
      pipeline CI/CD برای پروژه زیر تولید کنید:
      
      ${JSON.stringify(projectConfig, null, 2)}
      
      Pipeline شامل:
      1. Build stage
      2. Test stage
      3. Security scan
      4. Deploy stage
      5. Monitoring
      6. Rollback strategy
      7. Environment management
      8. Best practices
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص DevOps و CI/CD هستید.'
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
      const pipeline = {
        id: Date.now().toString(),
        config: projectConfig,
        pipeline: data.choices[0].message.content,
        createdAt: new Date()
      };

      this.pipelines.push(pipeline);
      return pipeline;
    } catch (error) {
      console.error('خطا در تولید pipeline:', error);
      throw error;
    }
  }

  // بهینه‌سازی deployment
  async optimizeDeployment(deploymentConfig) {
    try {
      const prompt = `
      deployment زیر را بهینه‌سازی کنید:
      
      ${JSON.stringify(deploymentConfig, null, 2)}
      
      بهینه‌سازی شامل:
      1. Zero-downtime deployment
      2. Blue-green strategy
      3. Canary releases
      4. Resource optimization
      5. Health checks
      6. Monitoring setup
      7. Rollback procedures
      8. Performance tuning
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص بهینه‌سازی deployment و DevOps هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.4,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در بهینه‌سازی deployment:', error);
      throw error;
    }
  }

  // تحلیل logs
  async analyzeLogs(logs) {
    try {
      const prompt = `
      logs زیر را تحلیل کنید:
      
      ${logs}
      
      تحلیل شامل:
      1. شناسایی خطاها
      2. الگوهای مشکل‌ساز
      3. Performance issues
      4. Security concerns
      5. توصیه‌های بهبود
      6. اولویت‌بندی مشکلات
      7. راه‌حل‌های پیشنهادی
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص تحلیل logs و troubleshooting هستید.'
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
      console.error('خطا در تحلیل logs:', error);
      throw error;
    }
  }

  // پیش‌بینی مشکلات
  async predictIssues(metrics) {
    try {
      const prompt = `
      بر اساس متریک‌های زیر، مشکلات احتمالی را پیش‌بینی کنید:
      
      ${JSON.stringify(metrics, null, 2)}
      
      پیش‌بینی شامل:
      1. مشکلات احتمالی
      2. زمان وقوع
      3. شدت مشکل
      4. تأثیر بر سیستم
      5. راه‌حل‌های پیشگیرانه
      6. اقدامات فوری
      7. مانیتورینگ پیشنهادی
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص پیش‌بینی مشکلات و monitoring هستید.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1200
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در پیش‌بینی مشکلات:', error);
      throw error;
    }
  }

  // تولید Dockerfile
  async generateDockerfile(projectConfig) {
    try {
      const prompt = `
      Dockerfile بهینه برای پروژه زیر تولید کنید:
      
      ${JSON.stringify(projectConfig, null, 2)}
      
      Dockerfile شامل:
      1. Base image مناسب
      2. Multi-stage build
      3. Security best practices
      4. Performance optimization
      5. Health checks
      6. Environment variables
      7. Non-root user
      8. Minimal image size
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص Docker و containerization هستید.'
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
      console.error('خطا در تولید Dockerfile:', error);
      throw error;
    }
  }

  // تولید Kubernetes manifests
  async generateK8sManifests(projectConfig) {
    try {
      const prompt = `
      Kubernetes manifests برای پروژه زیر تولید کنید:
      
      ${JSON.stringify(projectConfig, null, 2)}
      
      Manifests شامل:
      1. Deployment
      2. Service
      3. ConfigMap
      4. Secret
      5. Ingress
      6. HPA (Horizontal Pod Autoscaler)
      7. Resource limits
      8. Security policies
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ai-devops-app.com',
          'X-Title': 'AI CI/CD Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'شما یک متخصص Kubernetes و orchestration هستید.'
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
      console.error('خطا در تولید K8s manifests:', error);
      throw error;
    }
  }
}

export default AICICDAssistant;
