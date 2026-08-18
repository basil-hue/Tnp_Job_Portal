import fs from 'fs';
import path from 'path';

function fixImports(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixImports(fullPath);
    } else if (fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(/from\s+['"](\.\/|\.\.\/)([^'"]+)(?<!\.js)['"]/g, "from '$1$2.js'");
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

fixImports(path.resolve('src'));
console.log('Fixed imports!');
