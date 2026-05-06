import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<{response: string, duration: number}> {
  console.log(`\n🤖 Generating with ${MODEL}...`);
  
  const startTime = Date.now();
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
  const duration = ((data.total_duration || 0)/1000).toFixed(1);
  console.log(`✅ Done (${duration}s)`);
  return { response: data.response, duration: Number(duration) };
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  FULL TEST: Computer Specs Website');
  console.log('='.repeat(60));

  const prompt = `Create a simple website about computer specs.
The website should have:
- Header with title "Computer Specs"  
- Main section showing specs in a nice layout: CPU, RAM, Storage, Graphics card
- Footer with copyright
- Include basic JavaScript to display the specs dynamically
Use HTML, CSS, and JavaScript.

Output ONLY valid JSON format:
{
  "files": [
    {"path": "index.html", "operation": "create", "content": "HTML code"},
    {"path": "styles.css", "operation": "create", "content": "CSS code"},
    {"path": "script.js", "operation": "create", "content": "JS code"}
  ]
}`;

  try {
    const { response, duration } = await generate(prompt);
    
    // Find JSON
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found');
      return;
    }
    
    const json = JSON.parse(match[0]);
    
    // Save files
    const outDir = './test-output';
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    console.log('\n--- index.html ---');
    console.log(json.files?.find((f: any) => f.path === 'index.html')?.content);
    
    console.log('\n--- styles.css ---');
    console.log(json.files?.find((f: any) => f.path === 'styles.css')?.content);
    
    console.log('\n--- script.js ---');
    console.log(json.files?.find((f: any) => f.path === 'script.js')?.content);
    
    console.log('\n' + '='.repeat(60));
    console.log(`✅ COMPLETE (${duration}s)`);
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();