import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root=process.cwd(), mem=path.join(root,'memoria'), dirs=['assets/branding','assets/equipo','assets/evidencias/sketch','assets/evidencias/wireframes','assets/evidencias/mockups','assets/negocios/hoteles','assets/negocios/restaurantes','assets/negocios/sitios'];
for(const d of dirs)fs.mkdirSync(path.join(root,d),{recursive:true});
for(const d of ['entrantes','entrantes/procesados','respaldos'])fs.mkdirSync(path.join(mem,d),{recursive:true});
const write=(p,v)=>fs.writeFileSync(path.join(root,p),JSON.stringify(v,null,2)+'\n','utf8');
const read=(p,f)=>{try{return JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));}catch{return f;}};
const defaults={branding:{pivot:{ruta:'./assets/logo-pivot.png'},piblestech:{ruta:''}},equipo:{integrantes:Array.from({length:7},(_,i)=>({espacio:i+1,nombre:'',rol:'',foto:'',actualizadoEn:''}))},evidencias:{sketch:[],wireframes:[],mockups:[]},diccionario:{tablas:[],columnas:[],ajustes:{}},repositorios:{enlaces:[]}};
let state={};for(const [k,v] of Object.entries(defaults))state[k]=read(`memoria/${k}.json`,v);
const incoming=[...process.argv.slice(2).filter(x=>x.endsWith('.json')&&!x.startsWith('--')).map(x=>path.resolve(x)),...(process.argv.includes('--sin-entrantes')?[]:fs.readdirSync(path.join(mem,'entrantes')).filter(x=>x.endsWith('.json')).map(x=>path.join(mem,'entrantes',x)))];
if(incoming.length){const stamp=new Date().toISOString().replace(/[:.]/g,'-');const backup=path.join(mem,'respaldos',`respaldo-${stamp}.json`);fs.writeFileSync(backup,JSON.stringify(state,null,2));const backups=fs.readdirSync(path.join(mem,'respaldos')).filter(x=>x.startsWith('respaldo-')).sort();for(const f of backups.slice(0,-5))fs.unlinkSync(path.join(mem,'respaldos',f));}
const validMagic=b=>b.length>2048&&(b[0]===255&&b[1]===216&&b[2]===255||b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP'||b.subarray(0,4).toString().startsWith('GIF8'));
const saveData=(v,folder,name)=>{if(typeof v!=='string'||!v.startsWith('data:image/'))return v;const m=v.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([\s\S]+)$/i);if(!m)return '';const b=Buffer.from(m[2],'base64');if(!validMagic(b))return '';const ext=m[1].toLowerCase().replace('jpeg','jpg');let file=`${name}.${ext}`,target=path.join(root,folder,file);if(fs.existsSync(target))file=`${name}-${crypto.createHash('sha1').update(b).digest('hex').slice(0,8)}.${ext}`,target=path.join(root,folder,file);if(!fs.existsSync(target))fs.writeFileSync(target,b);return `./${folder.replaceAll('\\','/')}/${file}`;};
const mergeObj=(a,b)=>{if(Array.isArray(a)&&Array.isArray(b)){const out=[...a];for(const item of b){const i=out.findIndex(x=>x.id&&x.id===item.id||x.espacio&&x.espacio===item.espacio);if(i<0)out.push(item);else if((item.actualizadoEn||'')>(out[i].actualizadoEn||''))out[i]={...out[i],...item};}return out;}if(a&&b&&typeof a==='object'&&typeof b==='object'){const out={...a};for(const [k,v]of Object.entries(b)){if(v&&typeof v==='object'&&!Array.isArray(v))out[k]=mergeObj(out[k]||{},v);else if(Array.isArray(v))out[k]=mergeObj(out[k]||[],v);else if(v!==''&&v!==null&&v!==undefined)out[k]=v;}return out;}return b||a;};
for(const file of incoming){let data;try{data=JSON.parse(fs.readFileSync(file,'utf8'));}catch{console.log(`JSON omitido: ${file}`);continue;}for(const section of ['branding','equipo','evidencias']){const text=JSON.stringify(data[section]||{});for(const match of text.matchAll(/data:image\/[\w+.-]+;base64,[^"\\]+/g)){const value=match[0];let folder='assets/branding',name='marca';if(section==='equipo'){folder='assets/equipo';name='integrante-1';}if(section==='evidencias'){folder='assets/evidencias/sketch';name='evidencia';}const local=saveData(value,folder,name);data[section]=JSON.parse(JSON.stringify(data[section]).replace(JSON.stringify(value),JSON.stringify(local)));}}for(const k of Object.keys(state))if(data[k])state[k]=mergeObj(state[k],data[k]);if(file.includes(path.join('entrantes',''))){const dst=path.join(mem,'entrantes','procesados',path.basename(file));fs.renameSync(file,dst);}console.log(`Unificado: ${path.basename(file)}`);}
const imageFiles=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).filter(x=>x.isFile()&&/\.(png|jpe?g|webp|svg|gif)$/i.test(x.name)).map(x=>`./${d}/${x.name}`);
for(const x of state.equipo.integrantes||[]){const found=imageFiles('assets/equipo').find(p=>new RegExp(`integrante-${x.espacio}\\.`,'i').test(p));if(found)x.foto=found;}
for(const [k,v]of Object.entries(state))write(`memoria/${k}.json`,v);
const config=read('js/config.js',null);
const old=fs.readFileSync(path.join(root,'js/config.js'),'utf8');
const team=(state.equipo.integrantes||[]).map(({espacio,nombre,rol,foto,actualizadoEn})=>({espacio,nombre,rol,foto,actualizadoEn}));
const evidence={Sketch:state.evidencias.sketch||[],Wireframes:state.evidencias.wireframes||[],Mockups:state.evidencias.mockups||[]};
let next=old.replace(/team\s*:\s*\[[\s\S]*?\]/,`team:${JSON.stringify(team)}`).replace(/evidence\s*:\s*\{[\s\S]*?\}/,`evidence:${JSON.stringify(evidence)}`);
if(!config)next=old;
fs.writeFileSync(path.join(root,'js/config.js'),next,'utf8');
console.log(`Memoria lista; ${dirs.length} carpetas; ${incoming.length} archivo(s) entrante(s).`);
