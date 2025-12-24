/**
 * Rahyana API - PDF Processing Example
 * 
 * This example demonstrates how to process PDF files using the Rahyana API
 * with both file_data and file.url formats.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node pdf-processing.js
 * 
 * @file chat-completions/pdf-processing.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

// Sample PDF content (base64 encoded)
const SAMPLE_PDF_BASE64 = 'JVBERi0xLjQKJcfsj6IKNSAwIG9iago8PAovVHlwZSAvUGFnZQovUGFyZW50IDMgMCBSCi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdCi9Db250ZW50cyA0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovTGVuZ3RoIDQ0Cj4+CnN0cmVhbQpCVAovRjEgMTIgVGYKMTAwIDcwMCBUZAooSGVsbG8gV29ybGQpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzQgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMyAwIFIKPj4KZW5kb2JqCjEgMCBvYmoKPDwKL1R5cGUgL0NhdGFsb2cKL1BhZ2VzIDIgMCBSCj4+CmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDA1OCAwMDAwMCBuIAowMDAwMDAwMTE1IDAwMDAwIG4gCjAwMDAwMDAyMDQgMDAwMDAgbiAKMDAwMDAwMDI5NyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDYKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjM5NQolJUVPRgo=';

async function processPdfWithFileData() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana PDF Processing Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'محتوای این PDF را خلاصه کنید و نکات کلیدی آن را استخراج کنید.'
              },
              {
                type: 'file',
                file: {
                  filename: 'document.pdf',
                  file_data: `data:application/pdf;base64,${SAMPLE_PDF_BASE64}`
                }
              }
            ]
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('PDF Processing Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('PDF Summary:', data.choices[0].message.content);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

async function processPdfWithUrl() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana PDF URL Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این PDF را از URL بخوانید و محتوای آن را تحلیل کنید.'
              },
              {
                type: 'file',
                file: {
                  url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
                }
              }
            ]
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('PDF URL Processing Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('PDF Analysis:', data.choices[0].message.content);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

// Function to convert PDF file to base64
function pdfFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
}

// Example with file upload (for browser environment)
async function processPdfFromFile(file) {
  try {
    const base64 = await pdfFileToBase64(file);
    
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana PDF Processing Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این PDF را تحلیل کنید و خلاصه‌ای از محتوای آن ارائه دهید.'
              },
              {
                type: 'file',
                file: {
                  filename: file.name,
                  file_data: `data:application/pdf;base64,${base64}`
                }
              }
            ]
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

// Run the examples
console.log('Testing PDF processing with file_data...');
processPdfWithFileData()
  .then(result => {
    console.log('file_data test completed!');
    console.log('\nTesting PDF processing with URL...');
    return processPdfWithUrl();
  })
  .then(result => {
    console.log('PDF URL test completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { processPdfWithFileData, processPdfWithUrl, processPdfFromFile, pdfFileToBase64 };



