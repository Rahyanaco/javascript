/**
 * Rahyana API - Legacy Completions Example
 * 
 * This example demonstrates how to use the legacy completions endpoint
 * for simple text completion tasks.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node legacy-completions.js
 * 
 * @file completions/legacy-completions.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

/**
 * Sends a legacy completion request to the Rahyana API
 * 
 * @param {string} [prompt] - Optional custom prompt. Defaults to a Persian prompt.
 * @returns {Promise<Object>} The API response containing the completion
 * @throws {Error} If the API request fails or response is invalid
 */
async function legacyCompletion(prompt = 'در دنیای هوش مصنوعی،') {
  // Validate API key
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('⚠️  Warning: Using placeholder API key. Set RAHYANA_API_KEY environment variable or update API_KEY constant.');
  }

  try {
    const response = await fetch(`${BASE_URL}/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Legacy Completions Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        prompt: prompt,
        max_tokens: 100,
        temperature: 0.7,
        stop: ['\n', '###']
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

    console.log('✅ Legacy Completion Response:');
    console.log('📝 Generated Text:', data.choices[0].text);
    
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

async function legacyCompletionWithStreaming() {
  try {
    const response = await fetch(`${BASE_URL}/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Legacy Streaming Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        prompt: 'یک داستان کوتاه درباره ربات‌ها:',
        max_tokens: 200,
        temperature: 0.8,
        stream: true,
        stop: ['\n\n', '###']
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    console.log('Streaming legacy completion:');
    console.log('===========================');

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          if (data === '[DONE]') {
            console.log('\n===========================');
            console.log('Stream completed!');
            return fullResponse;
          }

          try {
            const parsed = JSON.parse(data);
            if (parsed.choices && parsed.choices[0] && parsed.choices[0].text) {
              const text = parsed.choices[0].text;
              process.stdout.write(text);
              fullResponse += text;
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

async function codeCompletion() {
  try {
    const response = await fetch(`${BASE_URL}/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Code Completion Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        prompt: 'function calculateSum(a, b) {\n  // محاسبه مجموع دو عدد\n  ',
        max_tokens: 50,
        temperature: 0.1,
        stop: ['\n\n', 'function', 'class']
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Code Completion Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('Generated Code:', data.choices[0].text);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

async function creativeWriting() {
  try {
    const response = await fetch(`${BASE_URL}/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Creative Writing Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        prompt: 'در یک شب بارانی،',
        max_tokens: 150,
        temperature: 0.9,
        top_p: 0.9,
        frequency_penalty: 0.5,
        presence_penalty: 0.3
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Creative Writing Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('Creative Text:', data.choices[0].text);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

// Run the examples
console.log('Testing legacy completion...');
legacyCompletion()
  .then(result => {
    console.log('Legacy completion test completed!');
    console.log('\nTesting streaming legacy completion...');
    return legacyCompletionWithStreaming();
  })
  .then(result => {
    console.log('Streaming test completed!');
    console.log('\nTesting code completion...');
    return codeCompletion();
  })
  .then(result => {
    console.log('Code completion test completed!');
    console.log('\nTesting creative writing...');
    return creativeWriting();
  })
  .then(result => {
    console.log('\nAll legacy completion tests completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { legacyCompletion, legacyCompletionWithStreaming, codeCompletion, creativeWriting };



