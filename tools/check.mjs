// Link check: node tools/check.mjs  (every internal href/src must resolve; page links must not end in .html)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let pages = 0, bad = 0;
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    if (['node_modules', 'tools', '.claude', '.git', 'assets', 'css', 'js'].includes(f)) continue;
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!p.endsWith('.html')) continue;
    pages++;
    const h = fs.readFileSync(p, 'utf8');
    if (h.includes('{{') || h.includes('@@')) { console.log('UNREPLACED', p); bad++; }
    if (h.includes('undefined') || h.includes('[object Object]')) { console.log('SUSPICIOUS TEXT (undefined/[object Object])', p); bad++; }
    const open = (h.match(/<div/g) || []).length, close = (h.match(/<\/div>/g) || []).length;
    if (open !== close) { console.log('DIV MISMATCH', p, open, close); bad++; }
    const is404 = path.basename(p) === '404.html' && path.dirname(p) === root;
    for (const m of h.matchAll(/(?:href|src)="([^"#?]*)(?:[#?][^"]*)?"/g)) {
      const u = m[1];
      if (!u || /^(https?:|mailto:|tel:|data:)/.test(u)) continue;
      if (u.endsWith('.html')) { console.log('HTML EXTENSION', p, u); bad++; continue; }
      // The preview 404 page links under the hosting sub-path (default /Cass-Website/); strip it to find the file.
      const base = process.env.SITE_BASE || '/Cass-Website/';
      const local = u.startsWith(base) ? '/' + u.slice(base.length) : u;
      let t = u.startsWith('/') ? path.join(root, local) : path.join(path.dirname(p), u);
      if (is404 && !u.startsWith('/')) t = path.join(root, u);
      if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
      if (!fs.existsSync(t)) { console.log('MISSING', p, u); bad++; }
    }
  }
}
walk(root);
console.log(`${pages} pages checked, problems: ${bad}`);
process.exitCode = bad ? 1 : 0;
