/**
 * Rahyana API - Image Analysis Example
 * 
 * This example demonstrates how to analyze images using the Rahyana API
 * with base64-encoded image data.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node image-analysis.js
 * 
 * @file chat-completions/image-analysis.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

// Sample base64-encoded image (1x1 pixel red PNG)
const SAMPLE_IMAGE_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

/**
 * Analyzes an image using the Rahyana API
 * 
 * @param {string} [imageBase64] - Base64 encoded image data
 * @param {string} [prompt] - Analysis prompt
 * @returns {Promise<Object>} The API response containing analysis
 * @throws {Error} If the API request fails or response is invalid
 */
async function analyzeImage(imageBase64 = SAMPLE_IMAGE_BASE64, prompt = 'این تصویر چه چیزی را نشان می‌دهد؟ جزئیات را توضیح دهید.') {
  // Validate API key
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('⚠️  Warning: Using placeholder API key. Set RAHYANA_API_KEY environment variable or update API_KEY constant.');
  }

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Image Analysis Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o برای تحلیل تصویر - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/png;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 200
      })
    });

    // Handle HTTP errors
    if (!response.ok) {
      let errorMessage = `HTTP error! Status: ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.error && errorData.error.message) {
          errorMessage = `API Error: ${errorData.error.message} (Status: ${response.status})`;
        }
      } catch (e) {
        errorMessage = `HTTP error! Status: ${response.status} ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    // Parse JSON response
    let data;
    try {
      data = await response.json();
    } catch (parseError) {
      throw new Error(`Failed to parse JSON response: ${parseError.message}`);
    }

    // Validate response structure
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid response: Expected JSON object');
    }

    if (!data.choices || !Array.isArray(data.choices) || data.choices.length === 0) {
      throw new Error('Invalid response: Missing or empty choices array');
    }

    console.log('✅ Image Analysis Response:');
    const content = data.choices[0]?.message?.content;
    if (typeof content === 'string') {
      console.log('📝 Analysis Result:', content);
    } else {
      console.log('📝 Analysis Result:', JSON.stringify(content));
    }

    return data;
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('❌ Network Error: Failed to connect to API. Check your internet connection and API endpoint.');
      throw new Error(`Network error: ${error.message}`);
    }

    // Handle other errors
    console.error('❌ Error:', error.message);
    throw error;
  }
}

// Function to convert file to base64
function fileToBase64(file) {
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
async function analyzeImageFromFile(file) {
  try {
    const base64 = await fileToBase64(file);
    
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Image Analysis Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o برای تحلیل تصویر - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این تصویر را تحلیل کنید و توضیح دهید چه چیزی می‌بینید.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/${file.type.split('/')[1]};base64,${base64}`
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
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Run the example
analyzeImage()
  .then(result => console.log('Image analysis completed!'))
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { analyzeImage, analyzeImageFromFile, fileToBase64 };
