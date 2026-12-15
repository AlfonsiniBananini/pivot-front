import { spawnSync } from 'node:child_process';
import path from 'node:path';
const result=spawnSync(process.execPath,[path.join('scripts','unificar-memoria.mjs'),'--sin-entrantes'],{stdio:'inherit'});
process.exit(result.status??1);
