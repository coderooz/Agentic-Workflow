import { ExecutionEngine } from './dist/orchestrator/execution-engine.js';
import { Logger } from './dist/utils/logger.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const logger = new Logger();

async function makeRequest(prompt: string, model: string) {
  console.log(`\n🤖 Calling ${model}...`);
  const startTime = Date.now();
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 120000);

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
        options: { temperature: 0.2, top_p: 0.9, top_k: 40 }
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json() as { response: string; context: number; total_duration: number; eval_count: number };
    const duration = data.total_duration || (Date.now() - startTime);
    
    console.log(`✅ Done in ${(duration/1000).toFixed(1)}s | Tokens: ${data.eval_count || 'N/A'}`);
    
    return data.response;
  } catch (e) {
    clearTimeout(timeoutId);
    throw e;
  }
}

async function extractJSON(text: string) {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {
      return null;
    }
  }
  return null;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  DIRECT TEST: Computer Website Generation');
  console.log('='.repeat(60));

  const task = `Create a simple computer website with HTML, CSS, and JavaScript. 
Include:
- A header with title "My Computer"
- A main content showing computer specs (CPU, RAM, Storage)
- A footer

Output ONLY valid JSON:
{"files": [{"path": "index.html", "operation": "create", "content": "..."}]}`;

  try {
    // Use Creator model directly
    const output = await makeRequest(task, 'deepseek-coder:6.7b');
    
    const json = await extractJSON(output);
    
    if (!json) {
      console.log('\n⚠️  Could not parse JSON, showing raw output:\n');
      console.log(output.substring(0, 2000));
      return;
    }
    
    console.log('\n📦 Parsed JSON:');
    console.log(JSON.stringify(json, null, 2).substring(0, 1000) + '...');
    
    // Save files
    const outDir = './test-output';
    
    if (json.files) {
      for (const file of json.files) {
        if (file.operation === 'create' && file.content) {
          const filePath = path.join(outDir, file.path);
          await fs.mkdir(path.dirname(filePath), { recursive: true });
          await fs.writeFile(filePath, file.content, 'utf-8');
          console.log(`\n✅ Wrote: ${file.path}`);
        }
      }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('TEST COMPLETE');
    console.log('='.repeat(60));
    
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();