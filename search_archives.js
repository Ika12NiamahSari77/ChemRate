import fs from 'fs';
import path from 'path';

function searchZip(dir) {
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const fullPath = path.join(dir, file);
      try {
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          if (!fullPath.startsWith('/proc') && !fullPath.startsWith('/sys') && !fullPath.startsWith('/dev') && !fullPath.startsWith('/app/applet/node_modules')) {
            searchZip(fullPath);
          }
        } else {
          const lower = file.toLowerCase();
          if (lower.endsWith('.zip') || lower.endsWith('.tar.gz') || lower.endsWith('.tgz') || lower.endsWith('.tar') || lower.includes('original')) {
            console.log(`Found archive/original: ${fullPath} (${stat.size} bytes)`);
          }
        }
      } catch (err) {}
    });
  } catch (e) {}
}

console.log("Searching root filesystem for archives or original source packages...");
searchZip('/');
console.log("Search complete.");
