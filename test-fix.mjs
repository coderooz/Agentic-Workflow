import { MCOrchestrator } from './dist/orchestrator/mc-orchestrator.js';

console.log('=== Execution Core Repair Validation ===\n');

const ollamaCheck = await fetch('http://localhost:11434/api/tags');
const models = await ollamaCheck.json();
console.log('Models available:', models.models.map(m => m.name).join(', '));

const orchestrator = new MCOrchestrator({
  maxRetries: 2,
  timeout: 90000,
  ollamaUrl: 'http://localhost:11434',
  sessionStorageDir: './test-sessions',
});

await orchestrator.initialize();
console.log('\nOrchestrator initialized');

const task = 'Create a simple REST API with Express that has GET /users and POST /users routes';
console.log('\nTask:', task);

const start = Date.now();

try {
  const result = await orchestrator.run({ task });
  const duration = Date.now() - start;
  
  console.log('\n✅ Pipeline completed in', (duration/1000).toFixed(1) + 's');
  console.log('Completed stages:', result.completedStages.join(', '));
  console.log('Current stage:', result.currentStage);
  
} catch (e) {
  const duration = Date.now() - start;
  console.log('\n❌ Pipeline failed after', (duration/1000).toFixed(1) + 's');
  console.log('Error:', e.message);
}