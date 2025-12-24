/**
 * Rahyana API - Audio Processing Example
 * 
 * This example demonstrates how to process audio files using the Rahyana API
 * with both input_audio and audio_url formats.
 * 
 * Usage:
 *   Set your API key: export RAHYANA_API_KEY="your_api_key_here"
 *   Run: node audio-processing.js
 * 
 * @file chat-completions/audio-processing.js
 */

// Configuration - supports environment variable or placeholder
const API_KEY = process.env.RAHYANA_API_KEY || 'YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید یا از متغیر محیطی RAHYANA_API_KEY استفاده کنید
const BASE_URL = process.env.RAHYANA_BASE_URL || 'https://rahyana.ir/api/v1';

// Sample WAV file base64 (1 second of silence)
const SAMPLE_AUDIO_BASE64 = 'UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/**
 * Processes audio using input_audio format (base64 encoded audio data)
 * 
 * @param {string} [audioBase64] - Base64 encoded audio data
 * @param {string} [format] - Audio format (wav, mp3, etc.)
 * @returns {Promise<Object>} The API response containing transcription
 * @throws {Error} If the API request fails or response is invalid
 */
async function processAudioWithInputAudio(audioBase64 = SAMPLE_AUDIO_BASE64, format = 'wav') {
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
        'X-Title': 'Rahyana Audio Processing Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این فایل صوتی را رونویسی کنید و محتوای آن را توضیح دهید.'
              },
              {
                type: 'input_audio',
                input_audio: {
                  data: audioBase64,
                  format: format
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

    console.log('✅ Audio Processing Response:');
    const content = data.choices[0]?.message?.content;
    if (typeof content === 'string') {
      console.log('📝 Transcription Result:', content);
    } else {
      console.log('📝 Transcription Result:', JSON.stringify(content));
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

/**
 * Processes audio using audio_url format (URL to audio file)
 * 
 * @param {string} [audioUrl] - URL to the audio file
 * @returns {Promise<Object>} The API response containing transcription
 * @throws {Error} If the API request fails or response is invalid
 */
async function processAudioWithUrl(audioUrl = 'https://example.com/audio.wav') {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Audio URL Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این فایل صوتی را رونویسی کنید.'
              },
              {
                type: 'audio_url',
                audio_url: {
                  url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
                  format: 'wav'
                }
              }
            ]
          }
        ],
        stream: false,
        temperature: 0.7,
        max_tokens: 100
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Audio URL Processing Response:', data);
    
    if (data.choices && data.choices[0]) {
      console.log('Transcription Result:', data.choices[0].message.content);
    }

    return data;
  } catch (error) {
    console.error('خطا:', error);
    throw error;
  }
}

// Function to convert audio file to base64
function audioFileToBase64(file) {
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
async function processAudioFromFile(file) {
  try {
    const base64 = await audioFileToBase64(file);
    
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://example-app.com',
        'X-Title': 'Rahyana Audio Processing Example'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'این فایل صوتی را تحلیل کنید و محتوای آن را توضیح دهید.'
              },
              {
                type: 'input_audio',
                input_audio: {
                  data: base64,
                  format: file.type.split('/')[1] // Extract format from MIME type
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
    console.error('خطا:', error);
    throw error;
  }
}

// Run the examples
console.log('Testing audio processing with input_audio...');
processAudioWithInputAudio()
  .then(result => {
    console.log('input_audio test completed!');
    console.log('\nTesting audio processing with audio_url...');
    return processAudioWithUrl();
  })
  .then(result => {
    console.log('audio_url test completed!');
  })
  .catch(error => console.error('Failed:', error));

// Export functions for use in other modules
export { processAudioWithInputAudio, processAudioWithUrl, processAudioFromFile, audioFileToBase64 };



