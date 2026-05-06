import { MCOrchestrator } from './dist/orchestrator/mc-orchestrator.js';

console.log('=== PHASE 8.1: State Normalization Test ===\n');

const orchestrator = new MCOrchestrator({
  maxRetries: 1,
  timeout: 120000,
  ollamaUrl: 'http://localhost:11434',
  sessionStorageDir: './test-sessions-v6',
});

await orchestrator.initialize();

const task = 'Create a simple hello';

const start = Date.now();
const result = await orchestrator.run({ task });
const duration = (Date.now() - start) / 1000;

console.log(`\n=== RESULTS (${duration.toFixed(1)}s) ===`);

const outputs = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];
let allPassed = true;

outputs.forEach(role => {
  const output = result[role];
  if (output && typeof output === 'object') {
    const keys = Object.keys(output).join(',');
    console.log(`${role}: ✅ keys=${keys}`);
  } else {
    console.log(`${role}: ❌ (missing)`);
    allPassed = false;
  }
});

console.log('\n=== CANONICAL STATE VERIFICATION ===');
console.log('state.planner:', result.planner ? '✅ at root' : '❌');
console.log('state.context:', result.context ? '❌ (still exists)' : '✅ (removed)');

console.log('\n' + (allPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'));