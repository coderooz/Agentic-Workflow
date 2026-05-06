import { MCOrchestrator } from './dist/orchestrator/mc-orchestrator.js';
import { Logger } from './dist/utils/logger.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const logger = new Logger();

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  TEST: Creating a Computer Website');
  console.log('='.repeat(60) + '\n');

  const orchestrator = new MCOrchestrator({
    maxRetries: 3,
    timeout: 90000,
    ollamaUrl: 'http://localhost:11434',
    sessionStorageDir: './test-output/sessions',
  });

  await orchestrator.initialize();

  const task = 'Create a simple computer website with HTML, CSS, and JavaScript. Include a header with title, a main content section showing computer specs, and a footer.';

  console.log('📋 Task:', task);
  console.log('\n🚀 Starting pipeline...\n');

  try {
    const result = await orchestrator.run({ task });

    console.log('\n' + '='.repeat(60));
    console.log('✅ PIPELINE COMPLETED');
    console.log('='.repeat(60));
    console.log('\n📊 Results:');
    console.log('  Current Stage:', result.currentStage);
    console.log('  Completed:', result.completedStages.join(', ') || 'none');
    console.log('  Failed:', result.failedStages.join(', ') || 'none');

    const creatorOutput = result.context.creator as any;
    if (creatorOutput?.files) {
      console.log('\n📁 Generated Files:');
      for (const file of creatorOutput.files) {
        console.log(`  - ${file.path} (${file.operation})`);
      }
    }

    const outDir = './test-output';
    if (creatorOutput?.files) {
      for (const file of creatorOutput.files) {
        const filePath = path.join(outDir, file.path);
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        if (file.content && file.operation === 'create') {
          await fs.writeFile(filePath, file.content, 'utf-8');
          console.log(`\n📝 Wrote: ${file.path}`);
        }
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('='.repeat(60) + '\n');

    process.exit(0);
  } catch (e) {
    console.error('\n❌ Pipeline failed:', e);
    process.exit(1);
  }
}

main();