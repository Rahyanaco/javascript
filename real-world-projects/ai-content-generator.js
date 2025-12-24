/**
 * Rahyana AI API - تولیدکننده محتوای هوش مصنوعی برای کسب‌وکارها
 * 
 * این پروژه یک سیستم کامل و آماده تولید برای تولید محتوا با استفاده از 
 * Rahyana AI API است که برای وب‌سایت‌ها، وبلاگ‌ها، شبکه‌های اجتماعی
 * و کمپین‌های بازاریابی محتوا تولید می‌کند.
 * 
 * 🚀 ویژگی‌های کلیدی:
 * - تولید مقالات وبلاگ SEO بهینه
 * - تولید پست‌های شبکه‌های اجتماعی جذاب
 * - تولید توضیحات محصول فروش‌محور
 * - تولید محتوای SEO برای موتورهای جستجو
 * - تولید ایمیل‌های بازاریابی مؤثر
 * - تولید کمپین‌های چندپلتفرمی
 * 
 * 💼 مناسب برای:
 * - بازاریابی دیجیتال
 * - مدیریت محتوا
 * - آژانس‌های تبلیغاتی
 * - کسب‌وکارهای آنلاین
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AIContentGenerator {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async generateContent(prompt, options = {}) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://content-generator-app.com',
          'X-Title': 'AI Content Generator'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o', // مدل GPT-4o برای تولید محتوا
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          stream: false,
          temperature: options.temperature || 0.7,
          max_tokens: options.maxTokens || 1000
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('خطا در تولید محتوا:', error);
      throw error;
    }
  }

  // تولید مقاله وبلاگ
  async generateBlogPost(topic, targetAudience = 'عمومی', tone = 'دوستانه') {
    const prompt = `
    یک مقاله کامل وبلاگ درباره "${topic}" بنویسید.
    
    مخاطب: ${targetAudience}
    لحن: ${tone}
    
    ساختار مقاله:
    1. عنوان جذاب و SEO-friendly
    2. مقدمه جذاب
    3. محتوای اصلی با زیرعنوان‌ها
    4. نتیجه‌گیری
    5. فراخوان به عمل (CTA)
    
    طول: 800-1200 کلمه
    `;

    return await this.generateContent(prompt, { maxTokens: 2000 });
  }

  // تولید پست شبکه‌های اجتماعی
  async generateSocialMediaPost(platform, topic, hashtags = []) {
    const platformPrompts = {
      'instagram': 'یک پست اینستاگرام جذاب با هشتگ‌های مرتبط',
      'twitter': 'یک توییت کوتاه و تأثیرگذار',
      'linkedin': 'یک پست لینکدین حرفه‌ای و آموزنده',
      'facebook': 'یک پست فیس‌بوک تعاملی و جذاب'
    };

    const prompt = `
    ${platformPrompts[platform] || 'یک پست شبکه‌های اجتماعی'} درباره "${topic}" بنویسید.
    
    ${hashtags.length > 0 ? `هشتگ‌های پیشنهادی: ${hashtags.join(', ')}` : ''}
    
    ویژگی‌ها:
    - جذاب و تعاملی
    - مناسب برای ${platform}
    - شامل فراخوان به عمل
    - طول مناسب برای پلتفرم
    `;

    return await this.generateContent(prompt, { maxTokens: 300 });
  }

  // تولید توضیحات محصول
  async generateProductDescription(productName, features, targetMarket) {
    const prompt = `
    توضیحات محصول حرفه‌ای برای "${productName}" بنویسید.
    
    ویژگی‌های محصول:
    ${features.map(feature => `- ${feature}`).join('\n')}
    
    بازار هدف: ${targetMarket}
    
    ساختار:
    1. عنوان محصول
    2. توضیحات کوتاه و جذاب
    3. ویژگی‌های کلیدی
    4. مزایای محصول
    5. فراخوان به خرید
    
    طول: 200-400 کلمه
    `;

    return await this.generateContent(prompt, { maxTokens: 800 });
  }

  // تولید محتوای SEO
  async generateSEOContent(keyword, contentType = 'مقاله') {
    const prompt = `
    محتوای SEO بهینه برای کلمه کلیدی "${keyword}" بنویسید.
    
    نوع محتوا: ${contentType}
    
    الزامات SEO:
    1. استفاده طبیعی از کلمه کلیدی
    2. عنوان H1 جذاب
    3. زیرعنوان‌های H2 و H3
    4. محتوای با ارزش و آموزنده
    5. فراخوان به عمل
    6. متا توضیحات (150 کاراکتر)
    
    طول: 1000-1500 کلمه
    `;

    return await this.generateContent(prompt, { maxTokens: 2500 });
  }

  // تولید ایمیل بازاریابی
  async generateMarketingEmail(subject, campaignGoal, targetAudience) {
    const prompt = `
    ایمیل بازاریابی حرفه‌ای بنویسید.
    
    موضوع: ${subject}
    هدف کمپین: ${campaignGoal}
    مخاطب: ${targetAudience}
    
    ساختار:
    1. موضوع جذاب
    2. سلام شخصی
    3. محتوای اصلی
    4. فراخوان به عمل
    5. امضای حرفه‌ای
    
    طول: 150-300 کلمه
    `;

    return await this.generateContent(prompt, { maxTokens: 600 });
  }

  // تولید محتوای چندگانه
  async generateContentCampaign(topic, platforms = ['blog', 'instagram', 'twitter']) {
    const results = {};

    for (const platform of platforms) {
      try {
        switch (platform) {
          case 'blog':
            results.blog = await this.generateBlogPost(topic);
            break;
          case 'instagram':
            results.instagram = await this.generateSocialMediaPost('instagram', topic);
            break;
          case 'twitter':
            results.twitter = await this.generateSocialMediaPost('twitter', topic);
            break;
          case 'linkedin':
            results.linkedin = await this.generateSocialMediaPost('linkedin', topic);
            break;
        }
      } catch (error) {
        console.error(`خطا در تولید محتوا برای ${platform}:`, error);
        results[platform] = null;
      }
    }

    return results;
  }
}

// مثال استفاده
async function demonstrateContentGenerator() {
  const generator = new AIContentGenerator(API_KEY, BASE_URL);

  try {
    console.log('🚀 شروع تولید محتوا...\n');

    // تولید مقاله وبلاگ
    console.log('📝 تولید مقاله وبلاگ...');
    const blogPost = await generator.generateBlogPost(
      'هوش مصنوعی در کسب‌وکار',
      'کارآفرینان و مدیران',
      'حرفه‌ای'
    );
    console.log('مقاله تولید شد:', blogPost.substring(0, 200) + '...\n');

    // تولید پست اینستاگرام
    console.log('📱 تولید پست اینستاگرام...');
    const instagramPost = await generator.generateSocialMediaPost(
      'instagram',
      'هوش مصنوعی در کسب‌وکار',
      ['#هوش_مصنوعی', '#کسب_وکار', '#تکنولوژی']
    );
    console.log('پست اینستاگرام:', instagramPost + '\n');

    // تولید توضیحات محصول
    console.log('🛍️ تولید توضیحات محصول...');
    const productDesc = await generator.generateProductDescription(
      'نرم‌افزار مدیریت پروژه هوشمند',
      [
        'مدیریت خودکار وظایف',
        'گزارش‌گیری پیشرفته',
        'همکاری تیمی',
        'پیش‌بینی ریسک'
      ],
      'شرکت‌های کوچک و متوسط'
    );
    console.log('توضیحات محصول:', productDesc + '\n');

    // تولید کمپین کامل
    console.log('🎯 تولید کمپین کامل...');
    const campaign = await generator.generateContentCampaign(
      'آینده کار با هوش مصنوعی',
      ['blog', 'instagram', 'twitter', 'linkedin']
    );
    
    console.log('کمپین تولید شد:');
    Object.keys(campaign).forEach(platform => {
      if (campaign[platform]) {
        console.log(`${platform}: ${campaign[platform].substring(0, 100)}...`);
      }
    });

  } catch (error) {
    console.error('خطا در اجرای مثال:', error);
  }
}

// اجرای مثال
if (import.meta.url === `file://${process.argv[1]}`) {
  demonstrateContentGenerator();
}

export default AIContentGenerator;
