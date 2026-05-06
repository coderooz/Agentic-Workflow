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
  
  const data = await res.json() as { response: string; context: number; total_duration: number; eval_count: number };
  console.log(`✅ Done (${((data.total_duration || 0)/1000).toFixed(1)}s)`);
  return data.response;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  Computer Website Test');
  console.log('='.repeat(60));

  const prompt = `Generate a simple computer website.
Create HTML, CSS files.

Output ONLY valid JSON, no other text:
{"files": [{"path": "index.html", "operation": "create", "content": "<!DOCTYPE html>..."}]}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON in response
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found:\n', response.substring(0, 500));
      return;
    }
    
    const json = JSON.parse(match[0]);
    console.log('\n📦 JSON parsed');
    
    // Save files
    const outDir = './test-output';
    await fs.mkdir(outDir, { recursive: true });
    
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    // Show output
    const htmlFile = json.files?.find((f: any) => f.path === 'index.html');
    if (htmlFile?.content) {
      console.log('\n📄 Generated index.html (first 500 chars):');
      console.log(htmlFile.content.substring(0, 500) + '...');
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('SUCCESS');
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();