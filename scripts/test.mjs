import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {default as worker} from '../dist/server/index.js';
const seed=JSON.parse(fs.readFileSync('src/data.json'));
let record=null;
const DB={prepare(sql){assert.ok(sql.includes('viit_campus_state'));return{first:async()=>record,bind(payload){return {run:async()=>{record={payload,revised_at:'test'}}}}}}};
let response=await worker.fetch(new Request('https://test.site/api/state'),{DB});assert.equal(response.status,200);let r=await response.json();assert.equal(r.state.locations.filter(l=>l.mapped).length,12);assert.equal(r.state.locations.length,21);
const ADMIN_EMAIL='owner@example.test';
const env={DB,CAMPUS_ADMIN_EMAIL:ADMIN_EMAIL};
const send=async(data,auth=true,email=ADMIN_EMAIL,config=env,origin='https://test.site')=>worker.fetch(new Request('https://test.site/api/state',{method:'PUT',headers:{origin,...(auth?{'oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':email}:{}),'content-type':'application/json'},body:JSON.stringify(data)}),config);
assert.equal((await send(seed,false)).status,401);
assert.equal((await send(seed,true,'visitor@example.test')).status,403);
assert.equal((await send(seed,true,ADMIN_EMAIL,{DB})).status,403);
assert.equal((await send(seed,true,ADMIN_EMAIL,env,'https://other.test')).status,403);
const ownerSession=await worker.fetch(new Request('https://test.site/api/session',{headers:{'oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':ADMIN_EMAIL}}),env);assert.equal((await ownerSession.json()).authenticated,true);
const guestSession=await worker.fetch(new Request('https://test.site/api/session'),env);assert.equal((await guestSession.json()).authenticated,false);
const visitorSession=await worker.fetch(new Request('https://test.site/api/session',{headers:{'oai-authenticated-user-id':'test-visitor','oai-authenticated-user-email':'visitor@example.test'}}),env);assert.deepEqual(await visitorSession.json(),{authenticated:false,signedIn:true});
assert.equal((await send({locations:[]})).status,400);
const modified=structuredClone(seed);modified.announcement='Test notice';modified.verifiedStepFreeEdges=[0];assert.equal((await send(modified)).status,200);
assert.equal((await (await worker.fetch(new Request('https://test.site/api/state'),{DB})).json()).state.announcement,'Test notice');
assert.equal((await worker.fetch(new Request('https://test.site/'),{DB})).status,200);
const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,{addEventListener(){},getContext(){return{}},querySelectorAll(){return[]},value:'',checked:false});return elements.get(id)};
const context={document:{getElementById:get,addEventListener(){},querySelectorAll(){return[]}},window:{addEventListener(){}},console,seed,assert,structuredClone,Image:class{set src(v){this.url=v}}};
vm.createContext(context);
vm.runInContext(fs.readFileSync('src/app.js','utf8').replace(/load\(\);\s*$/,'')+`
state=seed;
let normal=calculateRoute('gate','main',false);
assert.ok(normal.segments>0 && normal.points.length>3);
assert.ok(calculateRoute('gate','main',true).error);
assert.ok(calculateRoute('admin','library',false).external);
assert.ok(calculateRoute('admin','library',false).straight>0);
assert.ok(googleDirectionsURL(itemById('admin'),itemById('library')).includes('travelmode=walking'));
assert.ok(googleMapURL(itemById('main').location).includes('ChIJh4CLQstoOToRZWqDQ4wZPqo'));
assert.ok(matchItem(itemById('dharithri'),'Dharithri'));
for(let a of state.locations.filter(x=>x.mapped))for(let b of state.locations.filter(x=>x.mapped))if(a.id!==b.id)assert.ok(!calculateRoute(a.id,b.id,false).error, a.id+' to '+b.id);
state.locations.find(l=>l.id==='main').accessible=true;
assert.ok(calculateRoute('gate','main',true).error);
state.verifiedStepFreeEdges=state.edges.map((_,i)=>i);
assert.ok(!calculateRoute('gate','main',true).error);
state.closedEdges=state.edges.map((_,i)=>i);
assert.ok(calculateRoute('gate','main',false).error);
`,context);
const qcontext={window:{}};vm.createContext(qcontext);vm.runInContext(fs.readFileSync('src/qr.js','utf8')+`const q=new window.QRCodeGen(-1,0);q.addData('https://campus-compass-360.newdolphin2048.chatgpt.site/?location=dharithri#explore');q.make();window.count=q.getModuleCount();`,qcontext);assert.ok(qcontext.window.count>=21);
console.log('Passed: 12 published aerial landmarks, protected database update, indicative routing, verified step-free path behavior, directory geotags, Google directions URLs, search, closures, and QR generation.');

const photoContext={assert,seed};vm.createContext(photoContext);vm.runInContext(fs.readFileSync('src/tour.js','utf8')+`
assert.equal(TOUR_PHOTOS.length,13);
assert.equal(new Set(TOUR_PHOTOS.map(p=>p.id)).size,13);
assert.ok(TOUR_PHOTOS.every(p=>p.url.startsWith('https://blogger.googleusercontent.com/')&&(p.id==='aerial'||seed.locations.some(l=>l.id===p.id))));
assert.equal(photoFor('pg'),undefined);
assert.equal(photoFor('gate').title,'Main Entrance');
assert.ok(photoFor('main')&&photoFor('hostel'));
assert.ok(TOUR_PHOTOS.every(p=>p.src==='/photos/'+p.id+'.webp'));
assert.equal(orbitSelection(360).idx,0);assert.equal(orbitSelection(-360/13).idx,12);
assert.equal(orbitSelection(720+360/13).idx,1);
assert.equal(tourWrap(-1),12);assert.equal(tourWrap(13),0);
`,photoContext);
const tourResponse=await worker.fetch(new Request('https://test.site/tour.js'),{DB});
assert.equal(tourResponse.status,200);assert.ok((await tourResponse.text()).includes('loadPanoramaFile'));
const tourPage=await (await worker.fetch(new Request('https://test.site/'),{DB})).text();
for(const tag of ['id="tour"','id="orbitStage"','id="panoCanvas"','id="panoUpload"','src="/tour.js?v=7"'])assert.ok(tourPage.includes(tag),tag);
assert.ok((await (await worker.fetch(new Request('https://test.site/sw.js'),{DB})).text()).includes('/tour.js'));
console.log('Passed: verified photo registry, tour asset, panorama controls, photo orbit and offline code cache.');

// Validate the actual binary response for all 13 real photographs, not merely source links.
const photos=fs.readdirSync('src/photos').filter(x=>x.endsWith('.webp'));
assert.equal(photos.length,13);
for(const filename of photos){
 const response=await worker.fetch(new Request('https://test.site/photos/'+filename),env);
 assert.equal(response.status,200);
 assert.equal(response.headers.get('content-type'),'image/webp');
 const bytes=Buffer.from(await response.arrayBuffer());
 assert.equal(bytes.slice(0,4).toString(),'RIFF');
 assert.equal(bytes.slice(8,12).toString(),'WEBP');
 assert.deepEqual(bytes,fs.readFileSync('src/photos/'+filename));
}
assert.ok(tourPage.includes('id="orbitMainImage" src="/photos/gate.webp"'));
assert.ok(tourPage.includes('id="orbitRail"'));
const nodes=new Map();
function el(id=''){
 const e={id,hidden:false,children:[],style:{},dataset:{},attributes:{},classList:{add(){},remove(){},toggle(){}},clientWidth:150,offsetLeft:0,
  append(...items){for(const item of items){item.parentElement=this;this.children.push(item)}},setAttribute(k,v){this.attributes[k]=v},getAttribute(k){return k==='src'?this.src:this.attributes[k]},scrollIntoView(){},scrollTo(){},setPointerCapture(){},src:'',textContent:''};
 return e;
}
function element(id){if(!nodes.has(id))nodes.set(id,el(id));return nodes.get(id)}
const mockDocument={getElementById:element,createElement:()=>el(),querySelectorAll:()=>element('orbitRail').children};
element('orbitScene').append(element('orbitMainImage'));
const orbitContext={document:mockDocument,assert,clearInterval(){},setInterval(){return 1}};
vm.createContext(orbitContext);
vm.runInContext(fs.readFileSync('src/tour.js','utf8')+`
initOrbit();
assert.equal(tourEl('orbitMainImage').src,'/photos/gate.webp');
assert.equal(tourEl('orbitName').textContent,'Main Entrance');
assert.equal(tourEl('orbitRail').children.length,13);
tourEl('orbitNext').onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/main.webp');
tourEl('orbitNext').onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/dharithri.webp');
tourEl('orbitRail').children[12].onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/aerial.webp');
tourEl('orbitNext').onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/gate.webp');
tourEl('orbitPrev').onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/aerial.webp');
tourEl('orbitZoomIn').onclick();assert.equal(tourEl('orbitMainImage').style.transform,'scale(1.25)');
tourEl('orbitReset').onclick();assert.equal(tourEl('orbitMainImage').src,'/photos/gate.webp');
tourEl('orbitStage').onpointerdown({target:{closest:()=>null},clientX:200,pointerId:1});
tourEl('orbitStage').onpointermove({clientX:100});tourEl('orbitStage').onpointerup();
assert.equal(tourEl('orbitMainImage').src,'/photos/main.webp');
`,orbitContext);
console.log('Passed: all 13 locally hosted WebP photos, default visible photo, next/previous wrapping, landmark selection, zoom and drag actions.');

// A real full-circle model projection independent of WebGL; test every heading and tilt.
const modelContext={assert,seed};vm.createContext(modelContext);
vm.runInContext(fs.readFileSync('src/campus-orbit.js','utf8')+`
assert.equal(campusModelAngle(360),0);assert.equal(campusModelAngle(-30),330);
const p=campusWorld(580,397),a=campusCamera(0,53,1,500,260)(p),b=campusCamera(180,53,1,500,260)(p),end=campusCamera(360,53,1,500,260)(p);
assert.ok(Math.abs(a[0]+b[0]-1000)<1e-6);
assert.ok(Math.abs(a[0]-end[0])<1e-6&&Math.abs(a[1]-end[1])<1e-6);
assert.equal(Object.keys(CAMPUS_SHAPES).length,12);
for(const l of seed.locations.filter(l=>l.mapped)){assert.ok(CAMPUS_SHAPES[l.id]);for(let angle=0;angle<360;angle+=15){for(let tilt of [27,53,90])assert.ok(campusCamera(angle,tilt,.7,400,300)(campusWorld(l.x,l.y)).every(Number.isFinite));}}
let faces=[];orbitBox(faces,campusCamera(0,53,1,500,260),0,0,100,60,30,{windows:true});assert.ok(faces.some(f=>f.wall&&f.ps[0][1]===30));assert.ok(faces.some(f=>f.roof));
`,modelContext);
const modelResponse=await worker.fetch(new Request('https://test.site/campus-orbit.js'),{DB});
assert.equal(modelResponse.status,200);assert.ok((await modelResponse.text()).includes('drawCampusOrbit'));
for(const id of ['campusOrbit','campusOrbitCanvas','campus3DMode','campusOrbitLeft','campusOrbitRight','campusOrbitLocation','campusOrbitFull','campusOrbitSpin'])assert.ok(tourPage.includes('id="'+id+'"'));
assert.ok((await (await worker.fetch(new Request('https://test.site/sw.js'),{DB})).text()).includes('/campus-orbit.js'));
console.log('Passed: full-circle rotation, all 12 landmark positions, camera tilt, 3D faces, UI controls, and offline model asset.');

// Classic deferred scripts share one browser global lexical scope.
const integrated={document:context.document,window:{addEventListener(){}},console,seed,assert,structuredClone,Image:class{set src(v){this.url=v}}};vm.createContext(integrated);
vm.runInContext(fs.readFileSync('src/tour.js','utf8'),integrated);
vm.runInContext(fs.readFileSync('src/campus-orbit.js','utf8'),integrated);
vm.runInContext(fs.readFileSync('src/app.js','utf8').replace(/load\(\);\s*$/,''),integrated);
console.log('Passed: shared browser global scope for both tour engines.');
