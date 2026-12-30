import fs from 'node:fs';
const files=['index.html','style.css','app.js','tour.js','campus-orbit.js','qr.js','sw.js','data.json'];
const bundle={};
for(const f of files) bundle[f]=fs.readFileSync('src/'+f,'utf8');
const photos={};
for(const f of fs.readdirSync('src/photos').filter(f=>f.endsWith('.webp')))photos['/photos/'+f]=fs.readFileSync('src/photos/'+f).toString('base64');
const worker=fs.readFileSync('worker/index.js','utf8');
fs.writeFileSync('dist/server/index.js','const ASSETS = '+JSON.stringify(bundle)+';\nconst PHOTO_ASSETS = '+JSON.stringify(photos)+';\n'+worker);
