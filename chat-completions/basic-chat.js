/**
 * Rahyana API - Basic Chat Completion Example
 * 
 * This example demonstrates how to send a simple text message to the Rahyana API
 * and receive a response using the chat completions endpoint.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node basic-chat.js
 * 
 * @file chat-completions/basic-chat.js
 * @example
 *   // Basic usage
 *   node basic-chat.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1'; // برای تست محلی از http://localhost:3000/api/v1 استفاده کنید

/**
 * Sends a basic chat completion request to the Rahyana API
 * 
 * @param {string} [message] - Optional custom message. Defaults to a greeting in Persian.
 * @returns {Promise<Object>} The API response containing the AI's reply
 * @throws {Error} If the API request fails, network error occurs, or response is invalid
 * 
 * @example
 *   const result = await basicChatCompletion();
 *   console.log(result.choices[0].message.content);
 */
async function basicChatCompletion(message = 'سلام! چطور می‌تونم از API شما استفاده کنم؟') {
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
        'X-Title': 'Rahyana API Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: message
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 150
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
        // If JSON parsing fails, use status text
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

    if (!data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response: Missing message content in choices');
    }

    // Display results
    console.log('✅ Response received:');
    console.log('📝 AI Response:', data.choices[0].message.content);
    
    if (data.usage) {
      console.log('📊 Token Usage:', {
        prompt: data.usage.prompt_tokens,
        completion: data.usage.completion_tokens,
        total: data.usage.total_tokens
      });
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

// Execute the example
if (import.meta.url === `file://${process.argv[1]}`) {
  basicChatCompletion()
    .then(result => {
      console.log('✅ Success! Chat completion completed.');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Failed:', error.message);
      process.exit(1);
    });
}

export { basicChatCompletion };
