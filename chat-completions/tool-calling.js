/**
 * Rahyana API - Tool Calling (Function Calling) Example
 * 
 * This example demonstrates how to use tool calling functionality with the Rahyana API
 * to enable the AI to call external functions and tools.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node tool-calling.js
 * 
 * @file chat-completions/tool-calling.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

// Sample tool functions
const tools = {
  get_weather: (location) => {
    // Simulate weather API call
    const weatherData = {
      'تهران': { temperature: '25°C', condition: 'آفتابی', humidity: '60%' },
      'اصفهان': { temperature: '28°C', condition: 'ابری', humidity: '45%' },
      'شیراز': { temperature: '30°C', condition: 'گرم', humidity: '35%' }
    };
    
    return weatherData[location] || { temperature: 'نامشخص', condition: 'نامشخص', humidity: 'نامشخص' };
  },
  
  calculate: (expression) => {
    try {
      // Simple calculator - in production, use a proper math parser
      const result = eval(expression);
      return { result: result, expression: expression };
    } catch (error) {
      return { error: 'عبارت ریاضی نامعتبر است', expression: expression };
    }
  },
  
  get_time: () => {
    const now = new Date();
    return {
      time: now.toLocaleTimeString('fa-IR'),
      date: now.toLocaleDateString('fa-IR'),
      timestamp: now.getTime()
    };
  }
};

async function toolCallingExample() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Tool Calling Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: 'آب و هوای تهران چطور است؟ همچنین 15 + 27 را محاسبه کنید و زمان فعلی را بگویید.'
          }
        ],
        tools: [
          {
            type: 'function',
            function: {
              name: 'get_weather',
              description: 'دریافت اطلاعات آب و هوا برای یک شهر',
              parameters: {
                type: 'object',
                properties: {
                  location: {
                    type: 'string',
                    description: 'نام شهر'
                  }
                },
                required: ['location']
              }
            }
          },
          {
            type: 'function',
            function: {
              name: 'calculate',
              description: 'محاسبه عبارت ریاضی',
              parameters: {
                type: 'object',
                properties: {
                  expression: {
                    type: 'string',
                    description: 'عبارت ریاضی برای محاسبه'
                  }
                },
                required: ['expression']
              }
            }
          },
          {
            type: 'function',
            function: {
              name: 'get_time',
              description: 'دریافت زمان و تاریخ فعلی',
              parameters: {
                type: 'object',
                properties: {},
                required: []
              }
            }
          }
        ],
        tool_choice: 'auto',
        stream: false,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Tool Calling Response:', data);
    
    if (data.choices && data.choices[0]) {
      const message = data.choices[0].message;
      console.log('AI Response:', message.content);
      
      // Process tool calls if any
      if (message.tool_calls) {
        console.log('\nTool calls detected:');
        for (const toolCall of message.tool_calls) {
          console.log(`Tool: ${toolCall.function.name}`);
          console.log(`Arguments: ${JSON.stringify(toolCall.function.arguments, null, 2)}`);
          
          // Execute the tool
          const args = JSON.parse(toolCall.function.arguments);
          const result = tools[toolCall.function.name](...Object.values(args));
          console.log(`Result: ${JSON.stringify(result, null, 2)}`);
        }
      }
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

async function toolCallingWithStreaming() {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Streaming Tool Calling Example'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o', // مدل GPT-4o - مدل‌های محبوب: openai/gpt-4o, openai/gpt-4o-mini, openai/gpt-5
        messages: [
          {
            role: 'user',
            content: 'آب و هوای اصفهان را چک کنید و 100 * 5 را محاسبه کنید.'
          }
        ],
        tools: [
          {
            type: 'function',
            function: {
              name: 'get_weather',
              description: 'دریافت اطلاعات آب و هوا برای یک شهر',
              parameters: {
                type: 'object',
                properties: {
                  location: {
                    type: 'string',
                    description: 'نام شهر'
                  }
                },
                required: ['location']
              }
            }
          },
          {
            type: 'function',
            function: {
              name: 'calculate',
              description: 'محاسبه عبارت ریاضی',
              parameters: {
                type: 'object',
                properties: {
                  expression: {
                    type: 'string',
                    description: 'عبارت ریاضی برای محاسبه'
                  }
                },
                required: ['expression']
              }
            }
          }
        ],
        tool_choice: 'auto',
        stream: true,
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    console.log('Streaming tool calling response:');
    console.log('================================');

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          if (data === '[DONE]') {
            console.log('\n================================');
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
console.log('Testing tool calling...');
toolCallingExample()
  .then(result => {
    console.log('Tool calling test completed!');
    console.log('\nTesting streaming tool calling...');
    return toolCallingWithStreaming();
  })
  .then(result => {
    console.log('\nAll tool calling tests completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { toolCallingExample, toolCallingWithStreaming, tools };



