import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<string> {
  console.log(`\n🤖 Generating...`);
  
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
  const prompt = `Create a simple computer specs website with HTML, CSS, JavaScript.
Output ONLY valid JSON with this exact structure:
{"files":[{"path":"index.html","operation":"create","content":"<html>...</html>"}]}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON more carefully
    const startIdx = response.indexOf('{');
    const lastIdx = response.lastIndexOf('}');
    
    if (startIdx >= 0 && lastIdx >= 0) {
      const jsonStr = response.substring(startIdx, lastIdx + 1);
      console.log('\n📦 JSON found, length:', jsonStr.length);
      
      const json = JSON.parse(jsonStr);
      console.log('Files:', json.files?.map((f: any) => f.path).join(', '));
      
      // Save files
      const outDir = './test-output';
      for (const file of json.files || []) {
        if (file.operation === 'create' && file.content) {
          await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
          console.log(`✅ Saved: ${file.path}`);
        }
      }
    } else {
      console.log('\n⚠️ No JSON found. Raw output:');
      console.log(response.substring(0, 2000));
    }
    
    console.log('\n✅ DONE');
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();