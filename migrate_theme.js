import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, 'src');

function getAllFiles(dir, ext, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, ext, fileList);
    } else if (filePath.endsWith(ext)) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = getAllFiles(srcDir, '.tsx');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let originalContent = content;

  content = content.replace(/text-text-main/g, 'text-foreground');
  content = content.replace(/text-text-muted/g, 'text-muted');
  content = content.replace(/bg-white\/(\w+|\[[^\]]+\])/g, 'bg-foreground/$1');
  content = content.replace(/border-white\/(\w+|\[[^\]]+\])/g, 'border-foreground/$1');
  
  // Replace text-white everywhere except where absolutely specific
  content = content.replace(/(?<!bg-primary.*)\btext-white\b/g, 'text-foreground');
  content = content.replace(/\bgroup-hover:text-white\b/g, 'group-hover:text-foreground');
  content = content.replace(/\bhover:text-white\b/g, 'hover:text-foreground');

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated ${file}`);
  }
});

console.log("Migration complete.");
