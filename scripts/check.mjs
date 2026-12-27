import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
for(const dir of ['public','scripts']){
 for(const f of fs.readdirSync(new URL('../'+dir+'/',import.meta.url))){
   if(/\.(m?js)$/.test(f))execFileSync(process.execPath,['--check',new URL('../'+dir+'/'+f,import.meta.url).pathname]);
 }
}
console.log('Syntax checks passed.');
