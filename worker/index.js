const START = JSON.parse(ASSETS['data.json']);
const headers = {'content-type':'application/json; charset=utf-8','cache-control':'no-store'};
function json(value,status=200){return new Response(JSON.stringify(value),{status,headers})}
// The public visitor website may be read anonymously. Only the configured owner may edit it.
function isAdmin(request,env){
 const owner=String(env.CAMPUS_ADMIN_EMAIL||'').trim().toLowerCase();
 const email=String(request.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase();
 return Boolean(owner&&email&&request.headers.get('oai-authenticated-user-id')&&email===owner);
}
function validState(s){
  const okStr=(s,n=200)=>typeof s==='string'&&s.length<=n;
  if(!s||!okStr(s.campusName,90)||!okStr(s.announcement,250)||!Array.isArray(s.locations)||s.locations.length>150||!Array.isArray(s.closedEdges)||!Array.isArray(s.verifiedStepFreeEdges))return false;
  let ids=new Set();for(const l of s.locations){
    if(!l||!okStr(l.id,60)||!/^[a-z0-9-]+$/.test(l.id)||ids.has(l.id)||!okStr(l.name,100)||!l.name.trim()||!okStr(l.short,40)||!okStr(l.description,700)||!okStr(l.hours,120)||!['Academic','Laboratory','Office','Amenity','Library','Facility','Access'].includes(l.category)||typeof l.accessible!=='boolean'||!Object.hasOwn(START.nodes,l.node)||!Number.isFinite(l.x)||l.x<40||l.x>960||!Number.isFinite(l.y)||l.y<35||l.y>665||!Number.isFinite(l.w)||l.w<52||l.w>260||!Number.isFinite(l.h)||l.h<35||l.h>135||!Array.isArray(l.floors)||l.floors.length>15)return false;
    if(typeof l.mapped!=='boolean'||(l.geo!==null&&(!Array.isArray(l.geo)||l.geo.length!==2||!l.geo.every(Number.isFinite)||l.geo[0]<17.69||l.geo[0]>17.73||l.geo[1]<83.14||l.geo[1]>83.19))||!okStr(l.source,250))return false;
    ids.add(l.id);
    for(const f of l.floors){if(!Number.isInteger(f.level)||f.level<0||f.level>20||!Array.isArray(f.rooms)||f.rooms.length>20)return false;for(const r of f.rooms){if(!okStr(r.id,90)||!/^[a-z0-9-]+$/.test(r.id)||ids.has(r.id)||!okStr(r.name,120)||!r.name.trim()||!okStr(r.code,24)||typeof r.accessible!=='boolean')return false;ids.add(r.id)}}
  }
  return [...s.closedEdges,...s.verifiedStepFreeEdges].every(i=>Number.isInteger(i)&&i>=0&&i<START.edges.length)
}
export default { async fetch(request,env) {
 const url=new URL(request.url), path=url.pathname;
 if(path==='/api/state'){
  if(request.method==='GET'){
   try{const row=await env.DB.prepare('SELECT payload,revised_at FROM viit_campus_state WHERE id = 1').first();return json({state:row?JSON.parse(row.payload):START,revisedAt:row?.revised_at||null,persistent:true})}catch(e){return json({state:START,persistent:false,message:'Database unavailable; using read-only official VIIT landmark map.'})}
  }
  if(request.method==='PUT'){
   // Hosting supplies the authenticated identity headers. A signed-in visitor is not an administrator.
   if(!request.headers.get('oai-authenticated-user-id'))return json({error:'Administrator sign-in required.'},401);
   if(!isAdmin(request,env))return json({error:'Only the authorized campus administrator can edit the shared map.'},403);
   if(request.headers.get('origin')!==url.origin)return json({error:'Invalid origin.'},403);
   if(Number(request.headers.get('content-length')||0)>400000)return json({error:'Map too large.'},413);
   let body;try{body=await request.json()}catch{return json({error:'Invalid JSON.'},400)}
   if(!validState(body))return json({error:'Invalid campus record. Check all location fields and identifiers.'},400)
   try{const next={campusName:body.campusName,announcement:body.announcement,locations:body.locations,closedEdges:[...new Set(body.closedEdges)],verifiedStepFreeEdges:[...new Set(body.verifiedStepFreeEdges)],nodes:START.nodes,edges:START.edges};await env.DB.prepare('INSERT INTO viit_campus_state(id,payload,revised_at) VALUES(1,?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,revised_at=CURRENT_TIMESTAMP').bind(JSON.stringify(next)).run();return json({state:next,persistent:true})}catch(e){return json({error:'Could not save campus data. Please retry.'},503)}
  }
  return json({error:'Method not allowed'},405)
 }
 if(path==='/api/session') return json({authenticated:isAdmin(request,env),signedIn:Boolean(request.headers.get('oai-authenticated-user-id'))})
 if(Object.hasOwn(PHOTO_ASSETS,path)){
  const bytes=Uint8Array.from(atob(PHOTO_ASSETS[path]),c=>c.charCodeAt(0));
  return new Response(bytes,{headers:{'content-type':'image/webp','cache-control':'public,max-age=86400','x-content-type-options':'nosniff'}});
 }
 const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js','/tour.js':'tour.js','/campus-orbit.js':'campus-orbit.js','/qr.js':'qr.js','/sw.js':'sw.js','/data.json':'data.json'};
 const file=files[path];if(!file)return new Response('Not found',{status:404});
 const type=file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':file.endsWith('.json')?'application/json':'text/javascript';
 return new Response(ASSETS[file],{headers:{'content-type':type+'; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff','referrer-policy':'same-origin'}});
}};
