/**
 * Test suite for advanced examples
 * Tests for voice assistant, data analyzer, automation suite, and Web3 integration
 */

const AIVoiceAssistant = require('../advanced-examples/ai-voice-assistant');
const AIDataAnalyzer = require('../advanced-examples/ai-data-analyzer');
const AIAutomationSuite = require('../advanced-examples/ai-automation-suite');
const AIWeb3Integration = require('../advanced-examples/ai-web3-integration');

// Mock API responses
const mockApiResponse = {
  choices: [{
    message: {
      content: 'Test response from AI'
    }
  }]
};

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve(mockApiResponse)
  })
);

describe('Advanced Examples Tests', () => {
  const API_KEY = 'test_api_key';
  const BASE_URL = 'http://localhost:3000/api/v1';

  beforeEach(() => {
    fetch.mockClear();
  });

  describe('AIVoiceAssistant', () => {
    let voiceAssistant;

    beforeEach(() => {
      voiceAssistant = new AIVoiceAssistant(API_KEY, BASE_URL);
    });

    test('should create voice assistant instance', () => {
      expect(voiceAssistant).toBeInstanceOf(AIVoiceAssistant);
      expect(voiceAssistant.apiKey).toBe(API_KEY);
      expect(voiceAssistant.baseUrl).toBe(BASE_URL);
    });

    test('should set language', () => {
      voiceAssistant.setLanguage('en');
      expect(voiceAssistant.language).toBe('en');
    });

    test('should set voice', () => {
      voiceAssistant.setVoice('nova');
      expect(voiceAssistant.voice).toBe('nova');
    });

    test('should get status', () => {
      const status = voiceAssistant.getStatus();
      expect(status).toHaveProperty('isListening');
      expect(status).toHaveProperty('language');
      expect(status).toHaveProperty('voice');
    });

    test('should process speech to text', async () => {
      const result = await voiceAssistant.speechToText('base64audio');
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/chat/completions'),
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Authorization': `Bearer ${API_KEY}`
          })
        })
      );
      expect(result).toBe('Test response from AI');
    });

    test('should process command', async () => {
      const result = await voiceAssistant.processCommand('test command');
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });
  });

  describe('AIDataAnalyzer', () => {
    let dataAnalyzer;

    beforeEach(() => {
      dataAnalyzer = new AIDataAnalyzer(API_KEY, BASE_URL);
    });

    test('should create data analyzer instance', () => {
      expect(dataAnalyzer).toBeInstanceOf(AIDataAnalyzer);
      expect(dataAnalyzer.apiKey).toBe(API_KEY);
      expect(dataAnalyzer.baseUrl).toBe(BASE_URL);
    });

    test('should load data', async () => {
      const sampleData = [{ name: 'test', value: 123 }];
      const result = await dataAnalyzer.loadData(sampleData);
      expect(result).toEqual(sampleData);
      expect(dataAnalyzer.data).toEqual(sampleData);
    });

    test('should parse CSV data', () => {
      const csvText = 'name,age\nJohn,25\nJane,30';
      const result = dataAnalyzer.parseCSV(csvText);
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({ name: 'John', age: '25' });
    });

    test('should analyze data', async () => {
      const sampleData = [{ name: 'test', value: 123 }];
      await dataAnalyzer.loadData(sampleData);
      
      const result = await dataAnalyzer.analyzeData();
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
      expect(dataAnalyzer.insights).toHaveLength(1);
    });

    test('should analyze sentiment', async () => {
      const result = await dataAnalyzer.analyzeSentiment('I love this product!');
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should predict trends', async () => {
      const timeSeriesData = [{ date: '2025-01-01', value: 100 }];
      const result = await dataAnalyzer.predictTrends(timeSeriesData);
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should generate report', async () => {
      const sampleData = [{ name: 'test', value: 123 }];
      await dataAnalyzer.loadData(sampleData);
      await dataAnalyzer.analyzeData();
      
      const result = await dataAnalyzer.generateReport();
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should get basic stats', () => {
      const sampleData = [{ name: 'test', value: 123 }];
      dataAnalyzer.data = sampleData;
      
      const stats = dataAnalyzer.getBasicStats();
      expect(stats.totalRecords).toBe(1);
      expect(stats.columns).toEqual(['name', 'value']);
    });

    test('should clear data', () => {
      dataAnalyzer.data = [{ name: 'test' }];
      dataAnalyzer.insights = [{ type: 'test' }];
      
      dataAnalyzer.clearData();
      expect(dataAnalyzer.data).toBeNull();
      expect(dataAnalyzer.insights).toEqual([]);
    });
  });

  describe('AIAutomationSuite', () => {
    let automationSuite;

    beforeEach(() => {
      automationSuite = new AIAutomationSuite(API_KEY, BASE_URL);
    });

    test('should create automation suite instance', () => {
      expect(automationSuite).toBeInstanceOf(AIAutomationSuite);
      expect(automationSuite.apiKey).toBe(API_KEY);
      expect(automationSuite.baseUrl).toBe(BASE_URL);
    });

    test('should create task', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        priority: 'high'
      };
      
      const result = await automationSuite.createTask(taskData);
      expect(result).toHaveProperty('id');
      expect(result.title).toBe('Test Task');
      expect(result.status).toBe('pending');
      expect(automationSuite.tasks).toHaveLength(1);
    });

    test('should setup email automation', () => {
      const config = {
        subject: 'Test Email',
        type: 'notification'
      };
      
      const result = automationSuite.setupEmailAutomation(config);
      expect(result).toHaveProperty('id');
      expect(result.type).toBe('email');
      expect(automationSuite.automations.has(result.id)).toBe(true);
    });

    test('should run email automation', async () => {
      const config = { subject: 'Test', type: 'test' };
      const automation = automationSuite.setupEmailAutomation(config);
      
      const result = await automationSuite.runEmailAutomation(automation.id, {
        recipient: 'test@example.com'
      });
      
      expect(fetch).toHaveBeenCalled();
      expect(result.success).toBe(true);
    });

    test('should monitor system', async () => {
      const result = await automationSuite.monitorSystem();
      expect(result).toHaveProperty('timestamp');
      expect(result).toHaveProperty('tasks');
      expect(result).toHaveProperty('metrics');
    });

    test('should schedule task', () => {
      const task = { id: '1', title: 'Test' };
      automationSuite.tasks.push(task);
      
      const result = automationSuite.scheduleTask('1', { type: 'daily' });
      expect(result).toHaveProperty('taskId');
      expect(result).toHaveProperty('schedule');
      expect(automationSuite.schedules.has('1')).toBe(true);
    });

    test('should execute task', async () => {
      const task = { id: '1', title: 'Test', status: 'pending' };
      automationSuite.tasks.push(task);
      
      const result = await automationSuite.executeTask('1');
      expect(result.status).toBe('completed');
      expect(result.completedAt).toBeDefined();
    });

    test('should get metrics', () => {
      const metrics = automationSuite.getMetrics();
      expect(metrics).toHaveProperty('tasksCompleted');
      expect(metrics).toHaveProperty('automationsRun');
      expect(metrics).toHaveProperty('errors');
    });
  });

  describe('AIWeb3Integration', () => {
    let web3Integration;

    beforeEach(() => {
      web3Integration = new AIWeb3Integration(API_KEY, BASE_URL);
    });

    test('should create Web3 integration instance', () => {
      expect(web3Integration).toBeInstanceOf(AIWeb3Integration);
      expect(web3Integration.apiKey).toBe(API_KEY);
      expect(web3Integration.baseUrl).toBe(BASE_URL);
    });

    test('should analyze smart contract', async () => {
      const result = await web3Integration.analyzeSmartContract('0x1234');
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
      expect(web3Integration.contracts.has('0x1234')).toBe(true);
    });

    test('should generate NFT', async () => {
      const metadata = {
        name: 'Test NFT',
        description: 'Test Description'
      };
      
      const result = await web3Integration.generateNFT(metadata);
      expect(fetch).toHaveBeenCalled();
      expect(result).toHaveProperty('id');
      expect(result.name).toBe('Test NFT');
      expect(web3Integration.nfts).toHaveLength(1);
    });

    test('should analyze crypto market', async () => {
      const result = await web3Integration.analyzeCryptoMarket(['BTC', 'ETH']);
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
      expect(web3Integration.marketData).toHaveProperty('symbols');
    });

    test('should get DeFi advice', async () => {
      const userProfile = {
        experience: 'beginner',
        riskTolerance: 'low'
      };
      
      const result = await web3Integration.getDeFiAdvice(userProfile);
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should analyze transaction', async () => {
      const result = await web3Integration.analyzeTransaction('0xabcd');
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should predict price', async () => {
      const result = await web3Integration.predictPrice('BTC', '1d');
      expect(fetch).toHaveBeenCalled();
      expect(result).toBe('Test response from AI');
    });

    test('should get generated NFTs', () => {
      const nfts = web3Integration.getGeneratedNFTs();
      expect(Array.isArray(nfts)).toBe(true);
    });

    test('should get contract analyses', () => {
      const analyses = web3Integration.getContractAnalyses();
      expect(Array.isArray(analyses)).toBe(true);
    });
  });

  describe('Error Handling', () => {
    test('should handle API errors gracefully', async () => {
      fetch.mockRejectedValueOnce(new Error('API Error'));
      
      const voiceAssistant = new AIVoiceAssistant(API_KEY, BASE_URL);
      
      await expect(voiceAssistant.processCommand('test')).rejects.toThrow('API Error');
    });

    test('should handle HTTP errors', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500
      });
      
      const dataAnalyzer = new AIDataAnalyzer(API_KEY, BASE_URL);
      dataAnalyzer.data = [{ test: 'data' }];
      
      await expect(dataAnalyzer.analyzeData()).rejects.toThrow('خطای HTTP! وضعیت: 500');
    });
  });

  describe('Performance Tests', () => {
    test('should handle multiple concurrent requests', async () => {
      const dataAnalyzer = new AIDataAnalyzer(API_KEY, BASE_URL);
      dataAnalyzer.data = [{ test: 'data' }];
      
      const promises = Array(5).fill().map(() => dataAnalyzer.analyzeData());
      const results = await Promise.all(promises);
      
      expect(results).toHaveLength(5);
      expect(fetch).toHaveBeenCalledTimes(5);
    });

    test('should complete tasks within reasonable time', async () => {
      const startTime = Date.now();
      
      const automationSuite = new AIAutomationSuite(API_KEY, BASE_URL);
      await automationSuite.createTask({ title: 'Test' });
      
      const endTime = Date.now();
      expect(endTime - startTime).toBeLessThan(1000);
    });
  });
});
