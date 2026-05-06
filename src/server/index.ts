import { APIServer } from './api-server.js';
import * as path from 'path';
import * as fs from 'fs';

async function main() {
  const port = parseInt(process.env.PORT || '3000');
  const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
  
  console.log('\n' + '='.repeat(50));
  console.log('🤖 Agentic Workflow API Server');
  console.log('='.repeat(50));
  console.log(`Port: ${port}`);
  console.log(`Ollama: ${ollamaUrl}`);

  // Ensure directories exist
  await fs.promises.mkdir('./sessions', { recursive: true });
  await fs.promises.mkdir('./output', { recursive: true });
  await fs.promises.mkdir('./public', { recursive: true });

  const server = new APIServer({
    port,
    ollamaUrl,
    sessionStorageDir: './sessions',
    outputDir: './output',
  });

  await server.start();

  console.log('\n✅ Server ready!');
  console.log(`\nAPI: http://localhost:${port}/api`);
  console.log(`UI:  http://localhost:${port}/\n`);
}

main().catch(e => {
  console.error('Failed to start:', e);
  process.exit(1);
});