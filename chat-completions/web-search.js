/**
 * Rahyana API - Web Search Example
 * 
 * This example demonstrates how to use web search functionality with the Rahyana API
 * for getting real-time information from the internet.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node web-search.js
 * 
 * @file chat-completions/web-search.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

/**
 * Performs a web search using the Rahyana API
 * 
 * @param {string} [query] - Search query
 * @returns {Promise<Object>} The API response containing search results
 * @throws {Error} If the API request fails or response is invalid
 */
async function webSearch(query = 'آخرین اخبار درباره هوش مصنوعی در سال 2024 چیست؟') {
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
        'X-Title': 'Rahyana Web Search Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: query
          }
        ],
        web_search_options: {
          search: true
        },
        stream: false,
        temperature: 0.7,
        max_tokens: 300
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

    console.log('✅ Web Search Response:');
    const content = data.choices[0]?.message?.content;
    if (typeof content === 'string') {
      console.log('📝 Search Results:', content);
    } else {
      console.log('📝 Search Results:', JSON.stringify(content));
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

async function webSearchWithOnlineSuffix() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Online Search Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001:online',
        messages: [
          {
            role: 'user',
            content: 'قیمت بیت‌کوین امروز چقدر است؟'
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 200
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Online Search Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('Online Results:', data.choices[0].message.content);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

async function webSearchWithStreaming() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Streaming Web Search Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: 'آخرین تحولات در فناوری بلاک‌چین را جستجو کنید'
          }
        ],
        web_search_options: {
          search: true
        },
        stream: true,
        temperature: 0.7,
        max_tokens: 400
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    console.log('Streaming web search results:');
    console.log('============================');

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          if (data === '[DONE]') {
            console.log('\n============================');
            console.log('Stream completed!');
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
console.log('Testing web search...');
webSearch()
  .then(result => {
    console.log('Web search test completed!');
    console.log('\nTesting online suffix...');
    return webSearchWithOnlineSuffix();
  })
  .then(result => {
    console.log('Online suffix test completed!');
    console.log('\nTesting streaming web search...');
    return webSearchWithStreaming();
  })
  .then(result => {
    console.log('\nAll web search tests completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { webSearch, webSearchWithOnlineSuffix, webSearchWithStreaming };



