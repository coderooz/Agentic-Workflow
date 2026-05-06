import { MCOrchestrator } from './dist/orchestrator/mc-orchestrator.js';

console.log('=== Quick Test: Simple Prompt ===\n');

// Test Ollama directly
const testPrompt = 'What is 2+2?';

const response = await fetch('http://localhost:11434/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'qwen2.5-coder:7b',
    prompt: testPrompt,
    stream: false,
    options: {
      temperature: 0.1,
    }
  })
});

const data = await response.json();
console.log('Direct Ollama response:');
console.log('Output:', data.response?.substring(0, 200) || 'EMPTY');
console.log('Done:', data.done);
console.log('Context:', data.context);
console.log();

console.log('=== Now testing full pipeline ===\n');

const orchestrator = new MCOrchestrator({
  maxRetries: 1,
  timeout: 60000,
  ollamaUrl: 'http://localhost:11434',
  sessionStorageDir: './test-sessions',
});

await orchestrator.initialize();

const task = 'Create a simple hello world file';

try {
  const start = Date.now();
  const result = await orchestrator.run({ task });
  console.log('\n✅ Completed in', (Date.now() - start)/1000, 's');
  console.log('Stages:', result.completedStages);
} catch (e) {
  console.log('\n❌ Error:', e.message);
}