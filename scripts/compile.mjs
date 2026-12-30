import fs from 'node:fs';
const files=['index.html','style.css','app.js','tour.js','qr.js','sw.js','data.json'];
const bundle={};
for(const f of files) bundle[f]=fs.readFileSync('src/'+f,'utf8');
const worker=fs.readFileSync('worker/index.js','utf8');
fs.writeFileSync('dist/server/index.js','const ASSETS = '+JSON.stringify(bundle)+';\n'+worker);
