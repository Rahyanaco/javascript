/**
 * Rahyana API - JSON Mode Example
 * 
 * This example demonstrates how to use JSON mode with the Rahyana API
 * to get structured JSON responses from the AI.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node json-mode.js
 * 
 * @file chat-completions/json-mode.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

/**
 * Example using JSON mode to get structured responses
 * 
 * @param {string} [prompt] - Optional custom prompt requesting JSON
 * @returns {Promise<Object>} The parsed JSON response
 * @throws {Error} If the API request fails or JSON parsing fails
 */
async function jsonModeExample(prompt = 'یک شیء JSON معتبر با ساختار زیر برگردانید: {"name": "علی احمدی", "age": 30, "job": "برنامه‌نویس", "skills": ["JavaScript", "Python", "React"], "location": "تهران"}. هیچ متن اضافی قبل یا بعد از JSON ننویسید.') {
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
        'X-Title': 'Rahyana JSON Mode Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        response_format: {
          type: 'json_object'
        },
        stream: false,
        temperature: 0.1,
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

    const content = data.choices[0]?.message?.content;
    if (typeof content !== 'string') {
      throw new Error('Invalid response: Content is not a string');
    }

    console.log('✅ JSON Mode Response:');
    console.log('📝 Raw Response:', content);
    
    try {
      const jsonData = JSON.parse(content);
      console.log('✅ Parsed JSON:', JSON.stringify(jsonData, null, 2));
      return jsonData;
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError.message);
      console.log('📝 Raw content that failed to parse:', content);
      throw new Error(`Failed to parse JSON from response: ${parseError.message}`);
    }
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

async function jsonModeWithSchema() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana JSON Schema Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: 'اطلاعات یک محصول را در قالب JSON برگردانید. محصول باید شامل نام، قیمت، دسته‌بندی، و وضعیت موجودی باشد.'
          }
        ],
        response_format: {
          type: 'json_object',
          schema: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'نام محصول'
              },
              price: {
                type: 'number',
                description: 'قیمت محصول به تومان'
              },
              category: {
                type: 'string',
                description: 'دسته‌بندی محصول'
              },
              inStock: {
                type: 'boolean',
                description: 'وضعیت موجودی'
              },
              description: {
                type: 'string',
                description: 'توضیحات محصول'
              }
            },
            required: ['name', 'price', 'category', 'inStock']
          }
        },
        stream: false,
        temperature: 0.3,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('JSON Schema Response:', data);
    
    if (data.choices && data.choices[0]) {
      const content = data.choices[0].message.content;
      console.log('Raw Response:', content);
      
      try {
        const jsonData = JSON.parse(content);
        console.log('Parsed JSON:', JSON.stringify(jsonData, null, 2));
        
        // Validate against schema
        if (jsonData.name && typeof jsonData.price === 'number' && jsonData.category && typeof jsonData.inStock === 'boolean') {
          console.log('✅ JSON matches required schema!');
        } else {
          console.log('❌ JSON does not match required schema');
        }
        
        return jsonData;
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        console.log('Raw content that failed to parse:', content);
      }
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

async function jsonModeWithStreaming() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Streaming JSON Mode Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: 'یک آرایه JSON از 3 شهر ایران با اطلاعات جمعیت و استان برگردانید.'
          }
        ],
        response_format: {
          type: 'json_object'
        },
        stream: true,
        temperature: 0.2,
        max_tokens: 400
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    console.log('Streaming JSON response:');
    console.log('======================');

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          if (data === '[DONE]') {
            console.log('\n======================');
            console.log('Stream completed!');
            
            try {
              const jsonData = JSON.parse(fullResponse);
              console.log('Final Parsed JSON:', JSON.stringify(jsonData, null, 2));
              return jsonData;
            } catch (parseError) {
              console.error('Final JSON Parse Error:', parseError);
              console.log('Final raw content:', fullResponse);
            }
            return fullResponse;
          }

          try {
            const parsed = JSON.parse(data);
            if (parsed.choices && parsed.choices[0] && parsed.choices[0].delta && parsed.choices[0].delta.content) {
              const content = parsed.choices[0].delta.content;
              process.stdout.write(content);
              fullResponse += content;
            }
          } catch (e) {
            // Ignore parsing errors for incomplete chunks
          }
        }
      }
    }

    return fullResponse;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

// Run the examples
console.log('Testing JSON mode...');
jsonModeExample()
  .then(result => {
    console.log('JSON mode test completed!');
    console.log('\nTesting JSON mode with schema...');
    return jsonModeWithSchema();
  })
  .then(result => {
    console.log('JSON schema test completed!');
    console.log('\nTesting streaming JSON mode...');
    return jsonModeWithStreaming();
  })
  .then(result => {
    console.log('\nAll JSON mode tests completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { jsonModeExample, jsonModeWithSchema, jsonModeWithStreaming };



