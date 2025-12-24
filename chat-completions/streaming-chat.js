/**
 * Rahyana API - Streaming Chat Completion Example
 * 
 * This example demonstrates how to use streaming responses for real-time
 * chat interactions with the Rahyana API using Server-Sent Events (SSE).
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node streaming-chat.js
 * 
 * @file chat-completions/streaming-chat.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

/**
 * Sends a streaming chat completion request to the Rahyana API
 * 
 * @param {string} [message] - Optional custom message. Defaults to a story request in Persian.
 * @returns {Promise<string>} The complete accumulated response from the stream
 * @throws {Error} If the API request fails, network error occurs, or stream parsing fails
 * 
 * @example
 *   const fullResponse = await streamingChatCompletion();
 *   console.log('Complete response:', fullResponse);
 */
async function streamingChatCompletion(message = 'یک داستان کوتاه درباره هوش مصنوعی بنویس') {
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
        'X-Title': 'Rahyana Streaming Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o برای پاسخ‌های جریانی - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: message
          }
        ],
        stream: true,
        temperature: 0.8,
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

    // Check if response body is available
    if (!response.body) {
      throw new Error('Response body is not available for streaming');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    console.log('📡 Streaming response:');
    console.log('='.repeat(50));

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          console.log('\n' + '='.repeat(50));
          console.log('✅ Stream completed!');
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            
            if (dataStr === '[DONE]') {
              console.log('\n' + '='.repeat(50));
              console.log('✅ Stream completed!');
              return fullResponse;
            }

            if (!dataStr) continue; // Skip empty data lines

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.choices && 
                  Array.isArray(parsed.choices) && 
                  parsed.choices[0] && 
                  parsed.choices[0].delta && 
                  parsed.choices[0].delta.content) {
                const content = parsed.choices[0].delta.content;
                process.stdout.write(content);
                fullResponse += content;
              }
            } catch (parseError) {
              // Ignore JSON parsing errors for incomplete chunks
              // This is normal for streaming responses
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }

    return fullResponse;
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('❌ Network Error: Failed to connect to API. Check your internet connection and API endpoint.');
      throw new Error(`Network error: ${error.message}`);
    }

    // Handle stream errors
    if (error.message.includes('stream') || error.message.includes('reader')) {
      console.error('❌ Stream Error: Failed to read stream.');
      throw new Error(`Stream error: ${error.message}`);
    }

    // Handle other errors
    console.error('❌ Error:', error.message);
    throw error;
  }
}

// Execute the example
if (import.meta.url === `file://${process.argv[1]}`) {
  streamingChatCompletion()
    .then(result => {
      console.log(`\n✅ Success! Received ${result.length} characters.`);
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Failed:', error.message);
      process.exit(1);
    });
}

export { streamingChatCompletion };
