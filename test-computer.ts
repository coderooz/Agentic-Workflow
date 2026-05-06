import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<string> {
  console.log(`\n🤖 Generating with ${MODEL}...`);
  
  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
    }),
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);
  
  const data = await res.json() as { response: string; total_duration: number };
  console.log(`✅ Done (${((data.total_duration || 0)/1000).toFixed(1)}s)`);
  return data.response;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  TEST: Computer Specs Website');
  console.log('='.repeat(60));

  const prompt = `Create a simple website about computer specs.
Requirements:
- Header with title "Computer Specs"
- Main section showing: CPU, RAM, Storage, Graphics
- Footer
Use HTML and CSS.

Output ONLY valid JSON (no other text):
{
  "files": [
    {"path": "index.html", "operation": "create", "content": "<!DOCTYPE html>..."},
    {"path": "styles.css", "operation": "create", "content": "body {...}"}
  ]
}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found');
      console.log(response.substring(0, 1000));
      return;
    }
    
    const json = JSON.parse(match[0]);
    console.log('\n📦 JSON parsed successfully');
    
    // Show what was generated
    console.log('\n📁 Files:', json.files?.map((f: any) => f.path).join(', '));
    
    // Save files
    const outDir = './test-output';
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    console.log('\n--- index.html ---');
    console.log(json.files?.find((f: any) => f.path === 'index.html')?.content || 'Not found');
    
    console.log('\n--- styles.css ---');
    console.log(json.files?.find((f: any) => f.path === 'styles.css')?.content || 'Not found');
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ TEST COMPLETE');
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();