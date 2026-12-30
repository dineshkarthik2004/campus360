'use strict';
/* Public photos displayed on VIIT's own campus explorer; not derived or stitched into a panorama. */
const TOUR_PHOTOS=[
{id:'gate',title:'Main Entrance',type:'Arrival',url:'https://blogger.googleusercontent.com/img/a/AVvXsEjMgjj5xdMXI98h964GCZUeqfxXpsnxM7ADAhE6j69XcblDgHECIXN3DZwqGH2QstKvpHcSyEdZDAzrYdmYsaDhtZYzez7CjMZ1yQ1iCKeiI2Zts9vGAH4PD13gHEp685l0kCdUWT_Y2W4xoPfIoNlX3R67hE2EArf98lSNXexe756fTqAWGYwZzx_ZemU'},
{id:'main',title:'VIIT Main Block',type:'Academic & central administration',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhVAaDBo9wFKsf8rppX8ZVyEJzfZquRA7eVA0DEQi51uAe1DynaRiJdNcIVaAjTpFtvW0IZ5oGKW69PFpwCllhoFeFmxo57BPzyX7gxfBRPqRENjPnYRCHPW58qj22n4ACFX98EZKmXu-AoyWilFYvX-7WAtctez90fmmRxMr1kBInirKzBM-w80tp_3w/s4032/main1.jpeg'},
{id:'dharithri',title:'Dharithri Block',type:'Academic',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRCLu2lI3rmKkPSXLO-xiQeRkz3CNNLGwreLGUFJaOgUZg455iBVncWD-hQBO1wjQ5r7cjpvkjZmZsuDq7A8kWnVn8SVi5s_8sLHawtravta6V3qXGuL8X96H5eEe6C3TXgyi65t33FxQ92X1nFXXBZW3MMaEuQpgh9wKb-vQDslDwOfTkBkmWtTo1qkw/s4032/dharithri.jpeg'},
{id:'labs',title:'Mechanical & Civil Laboratories',type:'Laboratories',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjn_pQLfKRouOmJPYPWOHT36lbKNinH6JT6EA7aLqX4HVbjNAbS05Wg4OA9XCfW-kDcYq60CS1kmDywXISv-HnJT5E6BMwwFAa6_2xrc240o2PV1DpAOcCzRL7D50DVBSY7KRswsgVtx1rJ6sXLEgGy7galH4quQMUmC_C3-Quka2zkqB5_QAZHKMWPccs/s1215/mc.PNG'},
{id:'ground',title:'VIIT Ground',type:'Sports & recreation',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4ujBdFkTBOboN63UwnxBqtu-sQQkdWkvbM31dZrmr_ghNkuB9FlBKiHz9TJeuBExKlWE8l9vyOU0EfKvpt3QkZZuLtyZHJcMBQI3fw_246fC_PFPO9qu7U34YNhhuTxfpUhLfQ3-UUcR0R5LeySliLTwJl8I2FgvrA5492q_pwDeFZF9xMAEX4G08TPA/s4000/ground.jpeg'},
{id:'hostel',title:'Ladies Hostel Exterior',type:'Residential facilities',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijHv_UdGT906oomvRnDXKz0ERc_fL4tAM9ppj9JimIXR2Bz6bsANb3_jHNiYqwTZJA0LnBYJg2rwNB6_tCc1W9w0aHQeWL_c2UFMwKIBzCYkiPQKoX5KBM0kdK1AvFXdb-lsnz9UIAViUiUHhvHSrPZLOkl7AKkI6lT3VFgoFaR6dhCcQAFbspk0TVvow/s4032/hostel.jpeg'},
{id:'solar',title:"Vignan's Solar Park",type:'Sustainability',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgA6eMOCFdpteX-naVVNmrAehWyWC3bh1GAcDe_7pvrN1G3P0ZLs-CXWY5rt05TT2ttXzC4MGe_TCHwIImWyXPtGaEsDxO6ld-gQl9Qy4g9Xxz31tBI_1vxW9YDqMnqs8Y51Gobv9cC4ZQRfMG03XCJsPaij6H0qNNZXsBSPkOw_8Fu8swVeZUYKDF5mTo/s4032/20250902_073313.jpg'},
{id:'temple',title:'Temple',type:'Campus landmark',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh-gvMKVM6i6CrYodcd4W8E3QZCbn6CArRoYHisYFrMwWSBk8fPKpg-KHiUvpb5ow1huRP1P2Z49ps0m_DaxWk859L6FpHqS8Pu728rGSza0amRhKKptQecxlPr662_GxjCzKCXusH5WrCwit6nLNxC_2WH4M6aJYV0k8yac6Z_q4H1flsj41bDYhkDvek/s553/Temple.PNG'},
{id:'parking',title:'Parking Area',type:'Visitor services',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiiwhyphenhyphenH7Ny9RUfPky-AxjYo_K_8T4wzvh1nRbJmJYUkr4bQZWlmKxerwr-vRkEDph-n0c645aAn-Dfv01MIYlEuGXy0EC5f38wscpf5sL85LcWuuaGZbQTeWcDdG30yE09ndhDTyml29polERe_F19MyLV6MNbUdpfjLzfiad-GbeCfj6UUw8Llw-nObWY/s1210/Parking%20Slot.PNG'},
{id:'ground2',title:'Ground 2',type:'Campus grounds',url:'https://blogger.googleusercontent.com/img/a/AVvXsEgMd95qz0LOmFFZWkLWmJIwW4el54Sru47FPa5h5UuIJ05VcnFMannltQz6fwAiiW13HvGaM61c2cWIkLUJufRBMEwIn8Ccf4fWGy_UG67fQLI4DXOIEyg7Zf-KAoExbRRZirHqesSlgV-5EXjdii-S0WCFb0BIISah8o5tqezeqhGib_qzptLmQXkf7cw'},
{id:'ground3',title:'Ground 3',type:'Campus grounds',url:'https://blogger.googleusercontent.com/img/a/AVvXsEhqB-FOmFJf3_p3vVXTx_eG3knEcbDn5KImNSWiQdUz2UZwVte2t9p4Y10dJQ7lDeR1VkOSLVnlq4jYFG1sj2S_oP5TMLDsH_iqrevvY5KTTeQPEO9eBSivHHZ-IKyz2v2bPyFjCjvbszdhtECHOFNX0SuyubL5v3vzrXCWlnvx4v0M0cywRNAblji0bxE'},
{id:'ground4',title:'Ground 4',type:'Campus grounds',url:'https://blogger.googleusercontent.com/img/a/AVvXsEjsT0tGSqK4jg5OBlCBqQDrSxZFKb6MNJjsWXxYSEvAGGhqIfCQcB6UXUaHRh8h4c-h4rN4W_gJdDlVHqf6sWRgKgFg2PXOqsprkHa1JULVafvneepbB8RlDaXF0hccl9VQNLVHpx1TP0OWfO0MJag8VnM8uVoAPAFTMW-TKRoB1hzZFh0AaEVI_JVvh9s'},
{id:'aerial',title:'VIIT aerial overview',type:'Entire campus',url:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiNXQHL6LRLIZVMUD8Agl4NKMp9bAM7fC8Web9JtimjXVw3g5pm68Xr9LkewqN0fr8Pxy8-et3XMnWxKNMKk9ylK90kJmp4hyphenhyphenYIV12dnebA2DYFIIrUMzmWD3_IiDZf6Ri74SC1-PjgMW7UVlufNmWl_TbI3kpMXejvw5LZHO6HyYXPiIRL_5aFVTZuhOM/s1920/Campus%20Drone.png'}
].map(p=>({...p,src:'/photos/'+p.id+'.webp'}));
const tourWrap=i=>((i%TOUR_PHOTOS.length)+TOUR_PHOTOS.length)%TOUR_PHOTOS.length;
let tourIndex=0,tourInit=false,tourRequest='',photoTimer=0,tourPointer=null;
const tourEl=id=>document.getElementById(id);
function photoFor(id){return TOUR_PHOTOS.find(p=>p.id===id)}
function setPhoto(img,p){img.alt=p.title+' — official VIIT campus photograph';img.hidden=false;img.parentElement.classList.remove('photo-unavailable');img.onerror=()=>{if(img.getAttribute('src')!==p.url){img.src=p.url;return}img.hidden=true;img.parentElement.classList.add('photo-unavailable')};img.src=p.src}
function showPhoto(i){
 tourIndex=tourWrap(i);let p=TOUR_PHOTOS[tourIndex], previous=tourEl('tourHeroImage');
 setPhoto(previous,p);tourEl('tourPhotoName').textContent=p.title;tourEl('tourPhotoType').textContent=p.type;tourEl('tourPhotoCount').textContent=(tourIndex+1)+' / '+TOUR_PHOTOS.length; tourEl('tourPhotoLink').href=p.url;
 let b=tourEl('tourMapLocation');b.hidden=p.id==='aerial';b.dataset.select=p.id;
 tourEl('tourProgress').style.width=((tourIndex+1)/TOUR_PHOTOS.length*100)+'%';
 document.querySelectorAll('[data-tour-index]').forEach(el=>{let on=Number(el.dataset.tourIndex)===tourIndex;el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on))});
}
function stopPhotoPlay(){clearInterval(photoTimer);photoTimer=0;tourEl('tourPlay').textContent='Play tour';tourEl('tourPlay').setAttribute('aria-pressed','false')}
function beginPhotoPlay(){if(photoTimer){stopPhotoPlay();return}tourEl('tourPlay').textContent='Pause tour';tourEl('tourPlay').setAttribute('aria-pressed','true');photoTimer=setInterval(()=>{if(tourEl('tour').hidden||tourEl('tourPhotos').hidden){stopPhotoPlay();return}showPhoto(tourIndex+1)},5000)}
function initTour(){
 if(tourInit)return;tourInit=true;
 let gallery=tourEl('tourGallery');TOUR_PHOTOS.forEach((p,i)=>{let card=document.createElement('button');card.className='photo-card';card.dataset.tourIndex=String(i);card.setAttribute('aria-pressed','false');let media=document.createElement('div');media.className='photo-card-media';let image=document.createElement('img');image.loading='lazy';media.append(image);let label=document.createElement('span');label.className='photo-fallback';label.textContent='Photo available at VIIT source';media.append(label);setPhoto(image,p);card.append(media);let bottom=document.createElement('div');bottom.className='photo-card-caption';let title=document.createElement('strong');title.textContent=p.title;let type=document.createElement('small');type.textContent=p.type;bottom.append(title,type);card.append(bottom);card.addEventListener('click',()=>{showPhoto(i);tourEl('tourPhotoStage').scrollIntoView({behavior:'smooth',block:'center'})});gallery.append(card)});
 tourEl('tourPrev').onclick=()=>showPhoto(tourIndex-1);tourEl('tourNext').onclick=()=>showPhoto(tourIndex+1);tourEl('tourPlay').onclick=beginPhotoPlay;
 let stage=tourEl('tourPhotoStage');stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;tourPointer={x:e.clientX};stage.setPointerCapture(e.pointerId)});stage.addEventListener('pointerup',e=>{if(tourPointer){let delta=e.clientX-tourPointer.x;if(Math.abs(delta)>30)showPhoto(tourIndex+(delta<0?1:-1));tourPointer=null}});stage.addEventListener('pointercancel',()=>tourPointer=null);
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(tourIndex+(e.key==='ArrowLeft'?-1:1))}});
 tourEl('tourFullscreen').onclick=()=>toggleTourFullscreen(stage);
 tourEl('photoMode').onclick=()=>setTourMode('photos');tourEl('panoMode').onclick=()=>setTourMode('pano');tourEl('panoUpload').addEventListener('change',e=>{let f=e.target.files[0];if(f)loadPanoramaFile(f)});
 tourEl('panoSample').onclick=loadCampusSphere; initOrbit();showPhoto(0);setTourMode('pano');
}
function toggleTourFullscreen(el){if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{})}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>{el.classList.toggle('tour-expanded')})}else el.classList.toggle('tour-expanded')}
function setTourMode(mode){let pano=mode==='pano';tourEl('tourPhotos').hidden=pano;tourEl('tourPano').hidden=!pano;tourEl('photoMode').setAttribute('aria-pressed',String(!pano));tourEl('panoMode').setAttribute('aria-pressed',String(pano));if(pano){stopPhotoPlay();renderOrbit();if(!tourEl('sphereShell').hidden&&panorama)requestAnimationFrame(drawPanorama)}else stopOrbit()}
function stopTour(){if(!tourInit)return;stopPhotoPlay();stopOrbit();if(panorama?.auto){panorama.auto=false;tourEl('panoRotate').textContent='Auto rotate';tourEl('panoRotate').setAttribute('aria-pressed','false')}}
function openTour(id){if(tourEl('detailDialog').open)tourEl('detailDialog').close();showView('tour');let p=photoFor(id);if(p){setTourMode('pano');orbitAngle=TOUR_PHOTOS.indexOf(p)*360/TOUR_PHOTOS.length;renderOrbit(true)}else if(id){setTourMode('pano');orbitAngle=(TOUR_PHOTOS.length-1)*360/TOUR_PHOTOS.length;renderOrbit(true)}tourEl('tourLocationNotice').hidden=!id||!!p;tourEl('tourLocationNotice').textContent=id&&!p?'A verified photo of this selected location is not currently available. Explore the wider campus photos below.':''}
function renderTour(){initTour();tourEl('tourLocationNotice').hidden=true; if(tourEl('tourPano').hidden===false&&panorama)requestAnimationFrame(drawPanorama)}
/* True perspective projection for a 2:1 equirectangular photo sphere, no remote API or library needed. */
let panorama=null;
function initPanorama(){
 if(panorama)return panorama;
 const canvas=tourEl('panoCanvas'),gl=canvas.getContext('webgl',{alpha:false,antialias:true});
 if(!gl)throw Error('This browser has WebGL disabled. Try a current Chrome, Edge, or Safari browser.');
 const vertex='attribute vec2 pos; varying vec2 uv; void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}';
 const fragment=`precision highp float; varying vec2 uv; uniform sampler2D image; uniform float yaw,pitch,tanFov,aspect; const float PI=3.14159265359; void main(){vec3 d=normalize(vec3(uv.x*aspect*tanFov,uv.y*tanFov,1.));float cp=cos(pitch),sp=sin(pitch); d=vec3(d.x,cp*d.y+sp*d.z,-sp*d.y+cp*d.z);float cy=cos(yaw),sy=sin(yaw);d=vec3(cy*d.x+sy*d.z,d.y,-sy*d.x+cy*d.z);vec2 st=vec2(fract(0.5+atan(d.x,d.z)/(2.*PI)),0.5-asin(clamp(d.y,-1.,1.))/PI);gl_FragColor=texture2D(image,st);}`;
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Panorama shader could not initialize.');return s}
 let program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Panorama renderer could not initialize.');gl.useProgram(program);let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let attr=gl.getAttribLocation(program,'pos');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
 let texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(program,'image'),0);
 let uniforms={};for(let key of ['yaw','pitch','tanFov','aspect'])uniforms[key]=gl.getUniformLocation(program,key);
 panorama={canvas,gl,texture,uniforms,yaw:0,pitch:0,fov:72,auto:false,loaded:false,drag:null,frame:0};
 const p=panorama;const change=(yaw,pitch,zoom=0)=>{p.yaw+=yaw;p.pitch=Math.max(-Math.PI*.49,Math.min(Math.PI*.49,p.pitch+pitch));p.fov=Math.max(30,Math.min(105,p.fov+zoom));drawPanorama()};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);p.drag={x:e.clientX,y:e.clientY};canvas.focus()};canvas.onpointermove=e=>{if(!p.drag)return;change((p.drag.x-e.clientX)*.006,(e.clientY-p.drag.y)*.006);p.drag={x:e.clientX,y:e.clientY}};canvas.onpointerup=canvas.onpointercancel=()=>p.drag=null;canvas.addEventListener('wheel',e=>{e.preventDefault();change(0,0,e.deltaY*.045)},{passive:false});canvas.onkeydown=e=>{const map={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12],'+':[0,0,-8],'-':[0,0,8]};if(map[e.key]){e.preventDefault();change(...map[e.key])}};
 tourEl('panoLeft').onclick=()=>change(-Math.PI/6,0);tourEl('panoRight').onclick=()=>change(Math.PI/6,0);tourEl('panoUp').onclick=()=>change(0,.22);tourEl('panoDown').onclick=()=>change(0,-.22);tourEl('panoIn').onclick=()=>change(0,0,-12);tourEl('panoOut').onclick=()=>change(0,0,12);tourEl('panoReset').onclick=()=>{p.yaw=p.pitch=0;p.fov=72;drawPanorama()};tourEl('panoFull').onclick=()=>toggleTourFullscreen(tourEl('panoStage'));
 tourEl('panoRotate').onclick=()=>{p.auto=!p.auto;tourEl('panoRotate').textContent=p.auto?'Pause rotation':'Auto rotate';tourEl('panoRotate').setAttribute('aria-pressed',String(p.auto));if(p.auto)autoPanorama()};
 if('ResizeObserver' in window)new ResizeObserver(()=>drawPanorama()).observe(canvas);return p
}
function autoPanorama(){let p=panorama;if(!p?.auto)return;if(tourEl('tour').hidden||tourEl('tourPano').hidden){p.auto=false;tourEl('panoRotate').textContent='Auto rotate';tourEl('panoRotate').setAttribute('aria-pressed','false');return}p.yaw+=.004;drawPanorama();requestAnimationFrame(autoPanorama)}
function drawPanorama(){let p=panorama;if(!p?.loaded||tourEl('sphereShell').hidden||tourEl('tourPano').hidden||tourEl('tour').hidden)return;let {canvas,gl,uniforms}=p;let dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.uniform1f(uniforms.yaw,p.yaw);gl.uniform1f(uniforms.pitch,p.pitch);gl.uniform1f(uniforms.tanFov,Math.tan(p.fov*Math.PI/360));gl.uniform1f(uniforms.aspect,w/h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);tourEl('panoHeading').textContent=Math.round(((p.yaw*180/Math.PI)%360+360)%360)+'° · '+Math.round(p.fov)+'° FOV'}
function applyPanorama(image,title,description){let p=initPanorama();let size=p.gl.getParameter(p.gl.MAX_TEXTURE_SIZE);let bitmap=image;if(image.width>size||image.height>size){let c=document.createElement('canvas');let ratio=Math.min(size/image.width,size/image.height);c.width=Math.round(image.width*ratio);c.height=Math.round(image.height*ratio);c.getContext('2d').drawImage(image,0,0,c.width,c.height);bitmap=c}p.gl.bindTexture(p.gl.TEXTURE_2D,p.texture);p.gl.texImage2D(p.gl.TEXTURE_2D,0,p.gl.RGBA,p.gl.RGBA,p.gl.UNSIGNED_BYTE,bitmap);p.loaded=true;p.yaw=p.pitch=0;p.fov=72;tourEl('panoTitle').textContent=title;tourEl('panoStatus').textContent=description;tourEl('panoCanvas').hidden=false;drawPanorama()}
/* A real-photo virtual EXHIBITION, not an on-site photo sphere. A circular texture
   uses separately framed official campus photos, so visitors can rotate continuously. */
let sphereLoadId=0;
async function loadCampusSphere(){
 const request=++sphereLoadId;const status=tourEl('panoStatus');
 status.textContent='Preparing the interactive gallery from 13 official VIIT photographs…';
 try{
  initPanorama();
  const images=await Promise.all(TOUR_PHOTOS.map(p=>new Promise(resolve=>{
   let img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=p.src;
  })));
  if(request!==sphereLoadId)return;
  if(!images.some(Boolean))throw Error('The photographs are unavailable. Return to the photo tour and reconnect.');
  let c=document.createElement('canvas');c.width=4096;c.height=2048;let g=c.getContext('2d');
  let grad=g.createLinearGradient(0,0,0,c.height);
  grad.addColorStop(0,'#102d29');grad.addColorStop(.4,'#31554b');grad.addColorStop(.63,'#15382f');grad.addColorStop(1,'#091d1a');
  g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#d9b96f';g.fillRect(0,710,c.width,5);g.fillRect(0,1350,c.width,5);
  let cell=c.width/TOUR_PHOTOS.length,panelW=cell-22,panelH=385,panelY=830;
  for(let i=0;i<TOUR_PHOTOS.length;i++){
   let center=(c.width/2+i*cell)%c.width;
   for(let shift of [-c.width,0,c.width]){
    let x=center-panelW/2+shift;
    if(x+panelW<0||x>c.width)continue;
    g.fillStyle='#091b18';g.fillRect(x-4,panelY-4,panelW+8,panelH+8);
    g.fillStyle='#eee9db';g.fillRect(x,panelY,panelW,panelH);
    let img=images[i];
    if(img){let maxW=panelW-14,maxH=panelH-65,sc=Math.min(maxW/img.naturalWidth,maxH/img.naturalHeight),w=img.naturalWidth*sc,h=img.naturalHeight*sc;g.drawImage(img,x+(panelW-w)/2,panelY+7+(maxH-h)/2,w,h)}
    else{g.fillStyle='#31554b';g.fillRect(x+7,panelY+7,panelW-14,panelH-65)}
    g.fillStyle='#173e35';g.textAlign='center';g.font='bold 15px sans-serif';g.fillText(TOUR_PHOTOS[i].title,x+panelW/2,panelY+panelH-35,panelW-12);
    g.font='11px sans-serif';g.fillText('OFFICIAL VIIT PHOTOGRAPH',x+panelW/2,panelY+panelH-15,panelW-12);
   }
  }
  applyPanorama(c,'360° VIIT virtual photo exhibition','Rotate all the way around to explore each of the 13 official campus photos. This is a gallery of separate photographs, not a continuous photo sphere of the real campus.');
  panorama.fov=43;drawPanorama();
 }catch(e){status.textContent=e.message+' The regular photo tour still works.'}
}
async function loadPanoramaFile(file){++sphereLoadId;let objectUrl;try{if(file.size>50*1024*1024)throw Error('Please select a JPG, PNG or WebP panorama under 50 MB.');objectUrl=URL.createObjectURL(file);let image=new Image();image.src=objectUrl;await image.decode();if(Math.abs(image.naturalWidth/image.naturalHeight-2)>.08)throw Error('Please use an equirectangular 360° panorama with a 2:1 width-to-height ratio. Ordinary photos are not supported here.');applyPanorama(image,file.name,'Local panorama · Not uploaded or independently verified. Drag, use arrow keys, zoom or rotate.')}catch(e){tourEl('panoStatus').textContent=e.message||'Unable to read the panorama.'}finally{if(objectUrl)URL.revokeObjectURL(objectUrl);tourEl('panoUpload').value=''}}

/* Progressive, resilient 360° photo tour. It deliberately uses ordinary image
   elements, not a fragile CSS 3-D projection that can leave the stage blank. */
let orbitAngle=0,orbitAuto=0,orbitDrag=null,orbitShown=-1,orbitZoom=1;
function orbitSelection(degrees){let angle=((degrees%360)+360)%360;return {angle,idx:tourWrap(Math.round(angle/(360/TOUR_PHOTOS.length)))}}
function initOrbit(){
 const scene=tourEl('orbitScene'),stage=tourEl('orbitStage'),step=360/TOUR_PHOTOS.length,rail=tourEl('orbitRail');
 TOUR_PHOTOS.forEach((p,i)=>{
  let card=document.createElement('button');card.className='orbit-thumb';card.type='button';card.dataset.orbitIndex=String(i);card.setAttribute('aria-pressed','false');
  let img=document.createElement('img');img.loading='lazy';img.draggable=false;let media=document.createElement('span');media.className='orbit-thumb-image';media.append(img);setPhoto(img,p);
  let text=document.createElement('span');text.textContent=p.title;card.append(media,text);
  card.onclick=()=>{stopOrbit();orbitAngle=i*step;orbitZoom=1;renderOrbit(true)};rail.append(card)
 });
 const turn=d=>{orbitAngle+=d;renderOrbit(true)};
 stage.onpointerdown=e=>{if(e.target.closest('button,a,input'))return;stopOrbit();orbitDrag={x:e.clientX};stage.setPointerCapture?.(e.pointerId);stage.classList.add('dragging')};
 stage.onpointermove=e=>{if(!orbitDrag)return;orbitAngle+=(orbitDrag.x-e.clientX)*.3;orbitDrag.x=e.clientX;renderOrbit()};
 stage.onpointerup=stage.onpointercancel=()=>{if(orbitDrag){orbitDrag=null;stage.classList.remove('dragging');orbitAngle=Math.round(orbitAngle/step)*step;renderOrbit(true)}};
 stage.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stopOrbit();turn(e.key==='ArrowLeft'?-step:step)}};
 tourEl('orbitPrev').onclick=()=>{stopOrbit();turn(-step)};tourEl('orbitNext').onclick=()=>{stopOrbit();turn(step)};
 tourEl('orbitReset').onclick=()=>{stopOrbit();orbitAngle=0;orbitZoom=1;renderOrbit(true)};
 tourEl('orbitZoomIn').onclick=()=>{orbitZoom=Math.min(2.5,orbitZoom+.25);renderOrbit()};
 tourEl('orbitZoomOut').onclick=()=>{orbitZoom=Math.max(1,orbitZoom-.25);renderOrbit()};
 tourEl('orbitFull').onclick=()=>toggleTourFullscreen(stage);
 tourEl('orbitPlay').onclick=()=>{if(orbitAuto){stopOrbit();return}tourEl('orbitPlay').textContent='Pause rotation';tourEl('orbitPlay').setAttribute('aria-pressed','true');orbitAuto=setInterval(()=>{if(tourEl('tour').hidden||tourEl('tourPano').hidden){stopOrbit();return}turn(step)},3000)};
 tourEl('orbitToSphere').onclick=()=>{stopOrbit();tourEl('sphereShell').hidden=false;if(!panorama?.loaded)loadCampusSphere();else drawPanorama();tourEl('sphereShell').scrollIntoView({behavior:'smooth',block:'start'})};
 tourEl('panoClose').onclick=()=>{if(panorama?.auto){panorama.auto=false;tourEl('panoRotate').textContent='Auto rotate';tourEl('panoRotate').setAttribute('aria-pressed','false')}tourEl('sphereShell').hidden=true;tourEl('orbitStage').scrollIntoView({behavior:'smooth',block:'center'})};
 renderOrbit()
}
function renderOrbit(scrollThumb=false){
 let {angle,idx}=orbitSelection(orbitAngle),p=TOUR_PHOTOS[idx],image=tourEl('orbitMainImage');
 if(idx!==orbitShown){
  orbitShown=idx;orbitZoom=1;setPhoto(image,p);tourEl('orbitBackdrop').style.backgroundImage='url("'+p.src+'")';
  tourEl('orbitName').textContent=p.title;tourEl('orbitType').textContent=p.type;tourEl('orbitCount').textContent=(idx+1)+' / '+TOUR_PHOTOS.length;
  tourEl('orbitMap').dataset.select=p.id;tourEl('orbitMap').hidden=p.id==='aerial';tourEl('orbitOriginal').href=p.url;
  document.querySelectorAll('[data-orbit-index]').forEach(card=>{let selected=Number(card.dataset.orbitIndex)===idx;card.classList.toggle('selected',selected);card.setAttribute('aria-pressed',String(selected));if(selected&&scrollThumb){let rail=tourEl('orbitRail');if(typeof rail.scrollTo==='function')rail.scrollTo({left:Math.max(0,card.offsetLeft-rail.offsetLeft-rail.clientWidth/2+card.clientWidth/2),behavior:'smooth'})}});
 }
 image.style.transform='scale('+orbitZoom+')';tourEl('orbitHeading').textContent=Math.round(angle)%360+'° · VIRTUAL GALLERY';
 tourEl('orbitDial').style.transform='rotate('+angle+'deg)';tourEl('orbitProgress').style.width=((angle/360)*100)+'%';
}
function stopOrbit(){clearInterval(orbitAuto);orbitAuto=0;if(tourEl('orbitPlay')){tourEl('orbitPlay').textContent='Auto rotate';tourEl('orbitPlay').setAttribute('aria-pressed','false')}}
