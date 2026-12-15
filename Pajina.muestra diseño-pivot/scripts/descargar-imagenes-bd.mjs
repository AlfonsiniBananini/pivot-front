import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sqlPath = fs.existsSync(path.join(root, 'pivot_bd.sql')) ? path.join(root, 'pivot_bd.sql') : path.join(root, 'base de datos a usar', 'ppivot_base_poblada (1).sql');
const sql = fs.readFileSync(sqlPath, 'utf8');
const cats = { 1: ['hoteles', 'hotel'], 2: ['restaurantes', 'restaurante'], 3: ['sitios', 'sitio'] };
const tupleRx = /\((\d+),\s*'([^']*)',\s*(\d+),\s*(\d+),\s*'((?:[^']|'')*)','((?:[^']|'')*)','((?:[^']|'')*)',[\s\S]*?'(aprobado|pendiente|rechazado)'/g;
const businesses = [];
for (const m of sql.matchAll(tupleRx)) businesses.push({ id: +m[1], slug: m[2], category: +m[4], name: m[5].replaceAll("''", "'"), state: m[8] });
const galleryStatement = sql.match(/INSERT INTO `galeria_negocio` VALUES ([\s\S]*?);/);
const gallery = new Map();
if (galleryStatement) for (const m of galleryStatement[1].matchAll(/\((\d+),(\d+),'((?:[^']|'')*)',([01])\)/g)) if (+m[4]) gallery.set(+m[2], m[3].replaceAll("''", "'"));
const approved = businesses.filter(x => x.state === 'aprobado' && cats[x.category]).sort((a,b)=>a.category-b.category||a.id-b.id);
const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const magic = b => b.length > 2048 && (b.subarray(0,3).equals(Buffer.from([255,216,255])) ? 'jpg' : b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ? 'png' : b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP' ? 'webp' : b.subarray(0,4).toString().startsWith('GIF8') ? 'gif' : null);
const svg = (name, category) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g"><stop stop-color="#182c38"/><stop offset="1" stop-color="#765c49"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="600" cy="300" r="135" fill="#d8b878" opacity=".25"/><text x="600" y="535" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="44">${name.replace(/[<&>]/g,'')}</text><text x="600" y="600" text-anchor="middle" fill="#eed9b0" font-family="sans-serif" font-size="25">${category}</text></svg>`;
const map = {};
for (const [category, type] of Object.values(cats)) fs.mkdirSync(path.join(root,'assets','negocios',category),{recursive:true});
for (const [index, business] of approved.entries()) {
  const [category, label] = cats[business.category];
  const prefix = `${String(approved.filter(x=>x.category===business.category).findIndex(x=>x.id===business.id)+1).padStart(2,'0')}-id${String(business.id).padStart(2,'0')}-${clean(business.slug||business.name)}`;
  const dir = path.join(root,'assets','negocios',category);
  let chosen = fs.readdirSync(dir).find(n=>n.startsWith(prefix+'.'));
  if (chosen && !chosen.endsWith('.svg') && magic(fs.readFileSync(path.join(dir,chosen)))) { map[business.id] = `./assets/negocios/${category}/${chosen}`; console.log(`Conservada ${map[business.id]}`); continue; }
  let data, ext;
  const url = gallery.get(business.id);
  if (url) for (const referer of [new URL(url).origin+'/', undefined]) try {
    const response = await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36','Accept':'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',...(referer?{Referer:referer}:{})}});
    if (!response.ok) continue;
    const bytes=Buffer.from(await response.arrayBuffer()); ext=magic(bytes); if(ext){data=bytes;break;}
  } catch {}
  if (data) { chosen=`${prefix}.${ext}`; fs.writeFileSync(path.join(dir,chosen),data); console.log(`Descargada ${category}/${chosen} (${(data.length/1024).toFixed(1)} KB)`); }
  else { chosen=`${prefix}.svg`; fs.writeFileSync(path.join(dir,chosen),svg(business.name,label),'utf8'); console.log(`Respaldo ${category}/${chosen}`); }
  map[business.id]=`./assets/negocios/${category}/${chosen}`;
}
fs.mkdirSync(path.join(root,'js'),{recursive:true});
fs.writeFileSync(path.join(root,'js','negocios-imagenes.js'),`window.PIVOT_PORTFOLIO=window.PIVOT_PORTFOLIO||{};\nwindow.PIVOT_PORTFOLIO.negocioImagenes=${JSON.stringify(map,null,2)};\n`,'utf8');
console.log(`Total: ${approved.length} negocios aprobados; ${sqlPath}`);
