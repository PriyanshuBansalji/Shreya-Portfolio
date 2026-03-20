import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join('c:/Users/ACER/OneDrive/Desktop/Shreya/portfolio/src/components');

const replaceRules = [
  // text colors
  { regex: /\btext-white\b/g, replacement: 'text-gray-900 dark:text-white' },
  { regex: /\btext-gray-300\b/g, replacement: 'text-gray-600 dark:text-gray-300' },
  { regex: /\btext-gray-400\b/g, replacement: 'text-gray-500 dark:text-gray-400' },
  // bg colors
  { regex: /\bbg-dark-900\b/g, replacement: 'bg-white dark:bg-dark-900' },
  { regex: /\bbg-dark-800\b/g, replacement: 'bg-gray-50 dark:bg-dark-800' },
  { regex: /\bbg-gray-800\b/g, replacement: 'bg-gray-100 dark:bg-gray-800' },
  { regex: /\bbg-gray-900\b/g, replacement: 'bg-gray-100 dark:bg-gray-900' },
  // specific instances in App.js or common layout colors
];

function processDirectory(directory) {
  fs.readdirSync(directory).forEach(file => {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      
      replaceRules.forEach(rule => {
        content = content.replace(rule.regex, rule.replacement);
      });
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  });
}

processDirectory(directoryPath);
console.log('Finished updating component classes.');
