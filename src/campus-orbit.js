'use strict';
// The plan is an illustrated model assembled from published oblique-image landmarks.
// No surveyed elevations, footprints or unobserved photographic viewpoints are asserted.
const CAMPUS_SHAPES={
 gate:{kind:'gate',w:53,d:23,h:20},dharithri:{kind:'building',w:118,d:56,h:72},
 main:{kind:'building',w:121,d:70,h:101},ground:{kind:'ground',w:108,d:59,h:1},
 hostel:{kind:'building',w:71,d:43,h:86},solar:{kind:'solar',w:70,d:44,h:12},
 ground2:{kind:'ground',w:105,d:70,h:1},ground3:{kind:'ground',w:115,d:61,h:1},
 ground4:{kind:'ground',w:110,d:69,h:1},temple:{kind:'temple',w:34,d:34,h:37},
 parking:{kind:'parking',w:90,d:59,h:1},labs:{kind:'building',w:105,d:42,h:36}
};
const orbit360={yaw:0,tilt:53,zoom:1,frame:0,spin:false,last:0,pointer:null,ready:false,pins:new Map()};
const campusModelAngle=a=>((a%360)+360)%360;
const orbitClamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function campusWorld(x,y){return [x-450,(y-470)*1.55,0]}
function campusCamera(yaw,tilt,scale,cx,cy){
 let az=yaw*Math.PI/180,el=tilt*Math.PI/180,co=Math.cos(az),si=Math.sin(az),se=Math.sin(el),ce=Math.cos(el);
 return function(p){let [x,z,h=0]=p,xx=x*co-z*si,zz=x*si+z*co;
  return [cx+xx*scale,cy+(zz*se-h*ce)*scale,zz*ce+h*se];
 };
}
const orbitShape=l=>CAMPUS_SHAPES[l.id]||{kind:l.category==='Academic'||l.category==='Laboratory'||l.category==='Office'||l.category==='Library'?'building':'ground',w:38,d:28,h:26};
function campusCorners(x,z,w,d,h=0){return [[x-w/2,z-d/2,h],[x+w/2,z-d/2,h],[x+w/2,z+d/2,h],[x-w/2,z+d/2,h]]}
function orbitPolygon(c,project,points,fill,stroke=null,line=1){c.beginPath();points.forEach((p,i)=>{let [x,y]=project(p);if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function orbitPath(c,project,points,color,width=2,dash=[]){c.beginPath();points.forEach((p,i)=>{let [x,y]=project(p);if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.setLineDash(dash);c.stroke();c.setLineDash([])}
function orbitBox(faces,project,x,z,w,d,h,style={},base=0){
 let bottom=campusCorners(x,z,w,d,base),top=campusCorners(x,z,w,d,base+h),side=style.side||['#bfd0ce','#9fb8ba','#d5e2dc','#aec2bf'];
 for(let i=0;i<4;i++){let j=(i+1)%4;let ps=[bottom[i],bottom[j],top[j],top[i]];
  // Keep only outward-facing walls, then use depth order for separate objects.
  let a=project(ps[0]),b=project(ps[1]),t=project(ps[3]);
  const cross=(b[0]-a[0])*(t[1]-a[1])-(b[1]-a[1])*(t[0]-a[0]);
  if(cross<=0)continue;
  faces.push({ps,fill:side[i],stroke:'#54736d55',depth:ps.reduce((s,p)=>s+project(p)[2],0)/4,wall:style.windows?{a:bottom[i],b:bottom[j],h}:null});
 }
 faces.push({ps:top,fill:style.roof||'#e8efed',stroke:style.outline||'#6d8b7e66',depth:top.reduce((s,p)=>s+project(p)[2],0)/4,roof:true});
}
function orbitWindows(c,project,wall){
 let {a,b,h}=wall,dx=b[0]-a[0],dz=b[1]-a[1],n=Math.max(2,Math.floor(Math.hypot(dx,dz)/18)),rows=Math.max(1,Math.floor(h/17));
 for(let row=0;row<rows;row++){let y=a[2]+6+row*(h-8)/rows;if(y+6>a[2]+h-2)continue;
  for(let j=0;j<n;j++){let u=(j+.20)/n,v=(j+.75)/n;orbitPolygon(c,project,[[a[0]+dx*u,a[1]+dz*u,y],[a[0]+dx*v,a[1]+dz*v,y],[a[0]+dx*v,a[1]+dz*v,y+6],[a[0]+dx*u,a[1]+dz*u,y+6]],'#486f80','#ffffff36',.5)}
 }
}
function orbitGround(c,project,x,z,s,id){
 let {w,d,kind}=s,pts=campusCorners(x,z,w,d,1);
 if(kind==='ground'){orbitPolygon(c,project,pts,'#a8c88f','#668f69',1.3);orbitPolygon(c,project,campusCorners(x,z,w-10,d-10,1.4),'#b9d8a2','#f1f5d8',1.2);orbitPath(c,project,[[x,z-d/2+5,2],[x,z+d/2-5,2]],'#e8f0d7',1);let oval=Array.from({length:33},(_,i)=>[x+Math.cos(i/32*Math.PI*2)*Math.min(w,d)*.20,z+Math.sin(i/32*Math.PI*2)*Math.min(w,d)*.20,2]);orbitPath(c,project,oval,'#e8f0d7',1);}
 if(kind==='parking'){orbitPolygon(c,project,pts,'#b7c2c1','#869d98');for(let i=0;i<6;i++)orbitPath(c,project,[[x-w/2+7+i*(w-14)/6,z-d/2+6,2],[x-w/2+7+i*(w-14)/6,z+d/2-6,2]],'#eef2e9',1);}
 if(kind==='solar'){orbitPolygon(c,project,pts,'#a9c49e','#658a6d');for(let i=0;i<4;i++)for(let j=0;j<3;j++){let sx=x-w/2+9+i*w/4,sz=z-d/2+6+j*d/3;orbitPolygon(c,project,campusCorners(sx,sz,w/4-3,d/3-3,5),'#355f78','#92b4be',.7)}}
}
function orbitTree(c,project,x,z,height,scale,seed){
 const [bx,by]=project([x,z,0]),[tx,ty]=project([x,z,height]),size=Math.max(2,8.5*scale);
 c.strokeStyle='#8c9872';c.lineWidth=Math.max(.8,2.5*scale);c.beginPath();c.moveTo(bx,by);c.lineTo(tx,ty);c.stroke();
 c.fillStyle=['#6f9f76','#83ac76','#60976d'][seed%3];c.beginPath();c.ellipse(tx,ty,size,size*.81,0,0,Math.PI*2);c.fill();
 c.fillStyle='#c1d5a866';c.beginPath();c.ellipse(tx-size*.21,ty-size*.25,size*.58,size*.43,0,0,Math.PI*2);c.fill();
}
function syncOrbitPins(landmarks){
 const holder=$('campusOrbitPins'),menu=$('campusOrbitLocation'),key=landmarks.map(l=>l.id+':'+l.name).join('|');
 if(orbit360.pinKey===key)return;
 orbit360.pinKey=key;holder.replaceChildren();menu.replaceChildren();
 const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Select a campus location';menu.append(placeholder);orbit360.pins.clear();
 for(let l of landmarks){let btn=document.createElement('button'),dot=document.createElement('i'),name=document.createElement('span');btn.className='campus-pin';btn.type='button';btn.title=l.name;btn.setAttribute('aria-label','Select '+l.name);btn.style.setProperty('--pin-color',cat(l)[2]);name.textContent=l.short||l.name;btn.append(dot,name);btn.onclick=()=>{stopCampusOrbit();choose(l.id,{scroll:false});announce(l.name+' selected in the campus model')};holder.append(btn);orbit360.pins.set(l.id,btn);
  let option=document.createElement('option');option.value=l.id;option.textContent=l.name;menu.append(option);
 }
}
function drawCampusOrbit(){
 if(!state||mapMode!=='orbit'||currentView!=='explore')return;
 initCampusOrbit();let cv=$('campusOrbitCanvas'),dims=resizeCanvas(cv);if(!dims)return;let {w,h,dpr}=dims,c=cv.getContext('2d');if(!c)return;
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
 let grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#e9f1ee');grad.addColorStop(.55,'#d0e4da');grad.addColorStop(1,'#e6eee1');c.fillStyle=grad;c.fillRect(0,0,w,h);
 // Quiet coordinate grid; background has no Geographic North assertion.
 c.strokeStyle='#638b7d13';c.lineWidth=1;for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
 const scale=Math.min((w-34)/920,(h-96)/735)*orbit360.zoom,project=campusCamera(orbit360.yaw,orbit360.tilt,scale,w*.5,h*.56);
 let board=campusCorners(-5,4,870,510,0),base=campusCorners(-5,4,870,510,-17);
 // Floating campus platform.
 const shadow=base.map(p=>{let q=project(p);return [q[0]+6,q[1]+18,0]});
 c.save();c.shadowColor='#1d4b3959';c.shadowBlur=23;c.beginPath();shadow.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='#496e4f36';c.fill();c.restore();
 let slab=[];for(let i=0;i<4;i++){let j=(i+1)%4;slab.push({points:[base[i],base[j],board[j],board[i]],depth:project(board[i])[2]+project(board[j])[2]})}
 slab.sort((a,b)=>a.depth-b.depth).forEach(f=>orbitPolygon(c,project,f.points,'#789e7e','#587f69',.7));
 orbitPolygon(c,project,board,'#b5cc9f','#789b77',1.4);
 const landmarks=state.locations.filter(l=>l.mapped);syncOrbitPins(landmarks);
 // Schematic landscaped parcels, open spaces and the route network.
 for(let l of landmarks){let [x,z]=campusWorld(l.x,l.y),s=orbitShape(l);let isBuilding=['building','temple','gate'].includes(s.kind);if(isBuilding)orbitPolygon(c,project,campusCorners(x,z,s.w+18,s.d+16,1),'#d7dfc9','#a0b99a',.6);else orbitGround(c,project,x,z,s,l.id)}
 for(let [i,e] of state.edges.entries()){let a=state.nodes[e[0]],b=state.nodes[e[1]];if(!a||!b)continue;let pts=[campusWorld(...a),campusWorld(...b)].map(p=>[p[0],p[1],3]);orbitPath(c,project,pts,'#fcf7e6',Math.max(2,6*scale),[Math.max(3,6*scale),Math.max(2,4*scale)]);if(state.closedEdges.includes(i))orbitPath(c,project,pts,'#a83f3b',Math.max(2,3*scale),[4,4])}
 let treeList=[];for(let i=0;i<110;i++){let x=-418+((Math.sin(i*47.7)*43758.5453)%1+1)%1*836,z=-238+((Math.sin(i*81.19+9)*19373.41)%1+1)%1*490;
  if(landmarks.some(l=>{let [lx,lz]=campusWorld(l.x,l.y),s=orbitShape(l);return Math.abs(x-lx)<s.w/2+15&&Math.abs(z-lz)<s.d/2+15}))continue;
  treeList.push({x,z,h:12+(i%4)*3,i,depth:project([x,z,8])[2]});
 }
 let faces=[];
 for(let l of landmarks){let [x,z]=campusWorld(l.x,l.y),s=orbitShape(l);if(s.kind==='building'){
    let style=l.id==='main'?{roof:'#e8ece5',side:['#d2dfdd','#8fb3c5','#e7eee4','#a7c4ce'],windows:true}:{roof:'#e9eee4',side:['#b7cbd2','#9cb6c0','#dee8df','#bdd0cf'],windows:true};
    if(l.id==='labs')style={roof:'#c0d5cf',side:['#a9bdb7','#8daaa5','#d1ded5','#b8ccc4'],windows:true};
    if(l.id==='hostel')style={roof:'#e7d5be',side:['#d9c5ae','#b9af99','#f0e8d8','#d0bfab'],windows:true};
    orbitBox(faces,project,x,z,s.w,s.d,s.h,style);
    if(l.id==='main'||l.id==='dharithri')orbitBox(faces,project,x,z,s.w*.38,s.d*.58,8,{roof:'#e7f0e8'},s.h);
  }else if(s.kind==='temple'){orbitBox(faces,project,x,z,s.w,s.d,s.h*.45,{roof:'#f1deb1',side:['#cfb480','#b6946a','#e9d7b5','#d8c48b']});orbitBox(faces,project,x,z,s.w*.68,s.d*.68,s.h*.30,{roof:'#ead2a4'},s.h*.45);orbitBox(faces,project,x,z,s.w*.40,s.d*.40,s.h*.25,{roof:'#e8c885'},s.h*.75);
  }else if(s.kind==='gate'){orbitBox(faces,project,x-s.w*.39,z,s.w*.17,s.d,s.h,{roof:'#edf1de'});orbitBox(faces,project,x+s.w*.39,z,s.w*.17,s.d,s.h,{roof:'#edf1de'});orbitBox(faces,project,x,z,s.w,s.d*.55,5,{roof:'#f3ecd5',side:['#c8af83','#a99672','#e3d0ab','#cbb68d']},s.h-5);}
 }
 let objects=[...faces.map(f=>({...f,type:'face'})),...treeList.map(t=>({...t,type:'tree'}))];objects.sort((a,b)=>a.depth-b.depth);
 for(let o of objects){if(o.type==='tree')orbitTree(c,project,o.x,o.z,o.h,scale,o.i);else{orbitPolygon(c,project,o.ps,o.fill,o.stroke,.75);if(o.wall)orbitWindows(c,project,o.wall)}}
 // Paint indicative route above buildings; waypoint locations are not surveyed.
 if(activeRoute?.points?.length){let pts=activeRoute.points.map(p=>{let q=campusWorld(...p);return [q[0],q[1],5]});orbitPath(c,project,pts,'#ffffffd9',6);orbitPath(c,project,pts,'#186fba',3.3,[8,4]);}
 const selectedLoc=itemById(selected)?.location.id,$sel=$('campusOrbitLocation');$sel.value=selectedLoc||'';
 const labels=[],pins=landmarks.slice().sort((a,b)=>(a.id===selectedLoc?-1:b.id===selectedLoc?1:0));
 // Keep click targets alongside projected coordinates with non-overlapping labels.
 for(let l of pins){let btn=orbit360.pins.get(l.id),[x,z]=campusWorld(l.x,l.y),s=orbitShape(l),h0=['building','temple','gate'].includes(s.kind)?s.h+8:8;
  let [px,py]=project([x,z,h0]);let active=l.id===selectedLoc,dim=filter!=='All'&&filter!==l.category;btn.classList.toggle('active',active);btn.classList.toggle('dim',dim);btn.setAttribute('aria-pressed',String(active));btn.hidden=dim||px<5||px>w-5||py<46||py>h-42;
  if(btn.hidden)continue;
  let width=Math.min(w-24,Math.max(66,btn.offsetWidth||((l.short||l.name).length*6.4+30))),height=27;
  const options=[[0,-19],[0,19],[27,-10],[-27,-10],[34,17],[-34,17],[0,-43],[0,43],[64,0],[-64,0],[0,-65],[0,65]];
  let position=null;for(let [dx,dy] of options){let cx=orbitClamp(px+dx,width/2+5,w-width/2-5),cy=orbitClamp(py+dy,65,h-47);if(!labels.some(a=>Math.abs(a.x-cx)<(a.w+width)/2+4&&Math.abs(a.y-cy)<(a.h+height)/2+4)){position={x:cx,y:cy,w:width,h:height};break}}
  if(!position){btn.hidden=true;continue}
  labels.push(position);
  orbitPath(c,p=>p,[[px,py],[position.x,position.y]],active?'#17624e':'#587d6d',active?2:1.2);
  c.beginPath();c.arc(px,py,active?5:3,0,Math.PI*2);c.fillStyle=active?'#17624e':'#fff';c.fill();c.strokeStyle='#396e58';c.stroke();
  btn.style.left=position.x+'px';btn.style.top=position.y+'px';
 }
 const angle=Math.round(campusModelAngle(orbit360.yaw))%360;$('campusAngle').textContent=angle+'°';$('campusAngleDial').style.transform='rotate('+angle+'deg)';
}
function adjustCampusOrbit(dYaw=0,dTilt=0,zoom=1){orbit360.yaw=campusModelAngle(orbit360.yaw+dYaw);orbit360.tilt=orbitClamp(orbit360.tilt+dTilt,27,90);orbit360.zoom=orbitClamp(orbit360.zoom*zoom,.70,2.4);drawCampusOrbit()}
function stopCampusOrbit(){orbit360.spin=false;if(orbit360.frame)cancelAnimationFrame(orbit360.frame);orbit360.frame=0;orbit360.last=0;let b=document.getElementById('campusOrbitSpin');if(b){b.setAttribute('aria-pressed','false');b.textContent='Auto rotate'}}
function resetCampusOrbit(){stopCampusOrbit();orbit360.yaw=0;orbit360.tilt=53;orbit360.zoom=1;$('campusOrbitTilt').setAttribute('aria-pressed','false');drawCampusOrbit()}
function initCampusOrbit(){
 if(orbit360.ready)return;orbit360.ready=true;
 let cv=$('campusOrbitCanvas'),stage=$('campusOrbitStage');
 $('campusOrbitLeft').onclick=()=>{stopCampusOrbit();adjustCampusOrbit(-30)};$('campusOrbitRight').onclick=()=>{stopCampusOrbit();adjustCampusOrbit(30)};
 $('campusOrbitPlus').onclick=()=>adjustCampusOrbit(0,0,1.15);$('campusOrbitMinus').onclick=()=>adjustCampusOrbit(0,0,1/1.15);
 $('campusOrbitTilt').onclick=()=>{stopCampusOrbit();let top=orbit360.tilt<82;orbit360.tilt=top?90:53;$('campusOrbitTilt').setAttribute('aria-pressed',String(top));drawCampusOrbit()};
 $('campusOrbitSpin').onclick=()=>{if(orbit360.spin){stopCampusOrbit();return}orbit360.spin=true;$('campusOrbitSpin').setAttribute('aria-pressed','true');$('campusOrbitSpin').textContent='Pause';let tick=t=>{if(!orbit360.spin)return;if(orbit360.last)adjustCampusOrbit(Math.min(t-orbit360.last,60)*.025);orbit360.last=t;orbit360.frame=requestAnimationFrame(tick)};orbit360.frame=requestAnimationFrame(tick)};
 $('campusOrbitPhoto').onclick=()=>showMapMode('aerial');$('campusOrbitLocation').onchange=()=>{let id=$('campusOrbitLocation').value;if(id){stopCampusOrbit();choose(id,{scroll:false})}};
 $('campusOrbitFull').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else stage.classList.toggle('campus-orbit-expanded')}catch{stage.classList.toggle('campus-orbit-expanded')}drawCampusOrbit()};
 document.addEventListener('fullscreenchange',drawCampusOrbit);
 cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;stopCampusOrbit();orbit360.pointer={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{let p=orbit360.pointer;if(!p||p.id!==e.pointerId)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;adjustCampusOrbit(dx*.40,dy*.25)});
 const end=()=>orbit360.pointer=null;cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('lostpointercapture',end);
 cv.addEventListener('wheel',e=>{e.preventDefault();adjustCampusOrbit(0,0,e.deltaY<0?1.12:1/1.12)},{passive:false});
 cv.addEventListener('keydown',e=>{const keys={'ArrowLeft':[-15,0,1],'ArrowRight':[15,0,1],'ArrowUp':[0,7,1],'ArrowDown':[0,-7,1],'+':[0,0,1.15],'=':[0,0,1.15],'-':[0,0,1/1.15]};if(keys[e.key]){e.preventDefault();stopCampusOrbit();adjustCampusOrbit(...keys[e.key])}else if(e.key==='Escape'){stage.classList.remove('campus-orbit-expanded');drawCampusOrbit()}});
}
