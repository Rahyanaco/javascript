/**
 * Rahyana AI API - دستیار صوتی هوش مصنوعی پیشرفته
 * 
 * این پروژه یک دستیار صوتی کامل با قابلیت‌های:
 * - تشخیص گفتار (Speech-to-Text)
 * - تبدیل متن به گفتار (Text-to-Speech)
 * - پردازش دستورات صوتی
 * - پاسخ‌های صوتی هوشمند
 * - کنترل دستگاه‌ها با صدا
 * 
 * 🚀 ویژگی‌های کلیدی:
 * - پردازش صوتی بلادرنگ
 * - تشخیص زبان‌های مختلف
 * - پاسخ‌های شخصی‌سازی شده
 * - ادغام با سیستم‌های خارجی
 * 
 * 💼 مناسب برای:
 * - دستیارهای شخصی
 * - سیستم‌های خانه هوشمند
 * - اپلیکیشن‌های موبایل
 * - سیستم‌های خودرو
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

class AIVoiceAssistant {
  constructor(apiKey, baseUrl, options = {}) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.language = options.language || 'fa';
    this.voice = options.voice || 'alloy';
    this.isListening = false;
    this.audioContext = null;
    this.mediaRecorder = null;
    this.audioChunks = [];
  }

  // شروع ضبط صدا
  async startListening() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstop = () => {
        this.processAudio();
      };

      this.mediaRecorder.start();
      this.isListening = true;
      console.log('🎤 شروع ضبط صدا...');
    } catch (error) {
      console.error('خطا در شروع ضبط صدا:', error);
      throw error;
    }
  }

  // توقف ضبط صدا
  stopListening() {
    if (this.mediaRecorder && this.isListening) {
      this.mediaRecorder.stop();
      this.isListening = false;
      console.log('⏹️ توقف ضبط صدا');
    }
  }

  // پردازش فایل صوتی
  async processAudio() {
    try {
      const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
      const audioBase64 = await this.blobToBase64(audioBlob);
      
      // ارسال به API برای تشخیص گفتار
      const transcription = await this.speechToText(audioBase64);
      console.log('📝 متن تشخیص داده شده:', transcription);

      // پردازش دستور
      const response = await this.processCommand(transcription);
      console.log('🤖 پاسخ هوش مصنوعی:', response);

      // تبدیل پاسخ به صدا
      await this.textToSpeech(response);

    } catch (error) {
      console.error('خطا در پردازش صدا:', error);
    }
  }

  // تشخیص گفتار
  async speechToText(audioBase64) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://voice-assistant-app.com',
          'X-Title': 'AI Voice Assistant'
        },
        body: JSON.stringify({
          model: 'openai/whisper-1',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'audio_url',
                  audio_url: {
                    url: `data:audio/wav;base64,${audioBase64}`
                  }
                }
              ]
            }
          ],
          temperature: 0.1
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;

    } catch (error) {
      console.error('خطا در تشخیص گفتار:', error);
      throw error;
    }
  }

  // پردازش دستورات
  async processCommand(command) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://voice-assistant-app.com',
          'X-Title': 'AI Voice Assistant'
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'system',
              content: `شما یک دستیار صوتی هوشمند هستید. 
              دستورات کاربر را پردازش کرده و پاسخ مناسب ارائه دهید.
              زبان: ${this.language}
              
              قابلیت‌ها:
              - پاسخ به سوالات
              - کنترل دستگاه‌ها
              - تنظیم یادآوری
              - جستجوی اطلاعات
              - گفتگوی دوستانه`
            },
            {
              role: 'user',
              content: command
            }
          ],
          temperature: 0.7,
          max_tokens: 200
        })
      });

      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;

    } catch (error) {
      console.error('خطا در پردازش دستور:', error);
      throw error;
    }
  }

  // تبدیل متن به گفتار
  async textToSpeech(text) {
    try {
      // استفاده از Web Speech API
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = this.language;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        // انتخاب صدا
        const voices = speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.startsWith(this.language)) || voices[0];
        if (voice) utterance.voice = voice;

        speechSynthesis.speak(utterance);
        console.log('🔊 پخش پاسخ صوتی...');
      } else {
        console.log('پشتیبانی از تبدیل متن به گفتار در دسترس نیست');
      }
    } catch (error) {
      console.error('خطا در تبدیل متن به گفتار:', error);
    }
  }

  // تبدیل Blob به Base64
  blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // تنظیم زبان
  setLanguage(language) {
    this.language = language;
  }

  // تنظیم صدا
  setVoice(voice) {
    this.voice = voice;
  }

  // دریافت وضعیت
  getStatus() {
    return {
      isListening: this.isListening,
      language: this.language,
      voice: this.voice
    };
  }
}

// مثال استفاده
async function demonstrateVoiceAssistant() {
  console.log('🎤 شروع دستیار صوتی...\n');

  const assistant = new AIVoiceAssistant(API_KEY, BASE_URL, {
    language: 'fa',
    voice: 'alloy'
  });

  try {
    // شروع ضبط صدا
    await assistant.startListening();
    
    // توقف بعد از 5 ثانیه (در واقعیت با کلیک کاربر)
    setTimeout(() => {
      assistant.stopListening();
    }, 5000);

  } catch (error) {
    console.error('خطا در اجرای دستیار صوتی:', error);
  }
}

// اجرای مثال
// Export for both browser and Node.js
export default AIVoiceAssistant;
export { demonstrateVoiceAssistant };

// Browser compatibility
if (typeof window !== 'undefined') {
  window.AIVoiceAssistant = AIVoiceAssistant;
  window.demonstrateVoiceAssistant = demonstrateVoiceAssistant;
}
