// orsay-scene-type.js
// Keep scene lettering crisp while its plates and frames stay on the pixel canvas.
(() => {
  const labels=new Map(),visible=new Set(),applied=new WeakMap();
  let layer=null,world=null;
  function style(node,values){
    // CSSOM normalises hex colours to rgb(); compare requested values instead
    // so stationary lettering does not rewrite colour styles every frame.
    const previous=applied.get(node)||{};
    for(const [name,value] of Object.entries(values))if(previous[name]!==value){node.style[name]=value;previous[name]=value;}
    applied.set(node,previous);
  }
  function ensureLayer(){
    if(layer)return true;
    if(typeof document==='undefined'||typeof document.createElement!=='function')return false;
    const scene=document.getElementById('scene');
    world=document.getElementById('world');
    if(!scene||!world)return false;
    layer=document.createElement('div');layer.className='scene-labels';
    layer.setAttribute('aria-hidden','true');
    style(layer,{
      position:'absolute',left:'0px',top:'0px',width:'3150px',height:'620px',
      transformOrigin:'top left',zIndex:'1',overflow:'hidden',pointerEvents:'none',userSelect:'none'
    });
    scene.appendChild(layer);
    return true;
  }
  function begin(){visible.clear();}
  function show({key,text,x,y,width,size=12,color='#34443b',weight=500,align='left'}){
    if(![x,y,width,size].every(Number.isFinite)||width<0||size<=0||!ensureLayer())return false;
    const id=String(key??`${x}:${y}`);
    let span=labels.get(id);
    if(!span){
      span=document.createElement('span');span.setAttribute('aria-hidden','true');
      style(span,{
        position:'absolute',display:'block',whiteSpace:'nowrap',overflow:'hidden',
        pointerEvents:'none',userSelect:'none',
        fontFamily:'"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
      });
      labels.set(id,span);layer.appendChild(span);
    }
    const content=String(text??'');
    if(span.textContent!==content)span.textContent=content;
    style(span,{
      left:`${x}px`,top:`${y}px`,width:`${width}px`,height:`${size+2}px`,
      fontSize:`${size}px`,lineHeight:`${size+2}px`,color,fontWeight:String(weight),textAlign:align
    });
    visible.add(id);
    return true;
  }
  function sync(){
    if(!layer)return;
    for(const [key,span] of labels){
      if(visible.has(key))continue;
      layer.removeChild(span);labels.delete(key);
    }
    style(layer,{left:world.style.left||'0px',transform:world.style.transform||'',clipPath:world.style.clipPath||''});
  }
  window.ORSAY_SCENE_TYPE={begin,show,sync};
})();

;
// orsay-thresholds.js
// Thresholds share a 415 px floor line with the architectural plates. The walk
// graph owns all entry points. Recesses and sightlines are visual approximations.
(() => {
  'use strict';
  const clamp=x=>Math.max(0,Math.min(1,x));
  const proximity=(x,radius=108)=>clamp(1-Math.abs(x-player.x)/radius);
  function box(p,x,y,w,h,color){
    p.fillStyle=color;p.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  function shape(p,color,...points){
    p.fillStyle=color;p.beginPath();
    for(const [x,y] of points)p.lineTo(Math.round(x),Math.round(y));
    p.closePath();p.fill();
  }
  function ramp(p,x,y,w,h,...colors){
    const g=p.createLinearGradient(x,y,x+w,y+h);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
    return g;
  }
  function sill(p,x,width,near,y=415){
    const r=Math.round(width/2);
    shape(p,ramp(p,0,y,0,48,near>.45?'#fff1be8c':'#fff2c344','#ffedc200'),
      [x-r,y],[x+r,y],[x+r+23,y+48],[x-r-23,y+48]);
    box(p,x-r,y-2,2*r,2,'#302a2599');
    box(p,x-r,y,2*r,near>.45?3:1,near>.45?'#fff3c7':'#ede0c5');
  }
  // A horizontal lintel and asymmetric reveals show the thickness of the wall.
  function reveal(p,l,r,y,base,d,dark){
    const stone=dark?['#171e21','#373f40','#626969']:['#524d45','#a89980','#e0d5bf'];
    box(p,l-2,y-2,r-l+4,base-y+2,'#211f1e');
    box(p,l-3,y,1,base-y,'#ffffff70');
    box(p,r,y,2,base-y,'#1e1a165e');
    return ()=>{
      shape(p,ramp(p,0,y,0,d,stone[0],'#212124'),[l,y],[r,y],[r-d,y+d],[l+d,y+d]);
      for(const side of [-1,1]){
        const x=side<0?l:r,edge=x-side*d;
        shape(p,ramp(p,x,0,edge-x,0,side<0?stone[1]:stone[2],stone[0]),
          [x,y],[edge,y+d],[edge,base-d],[x,base]);
        box(p,edge-1,y+d,2,base-y-2*d,'#221c1977');
      }
    };
  }
  const views=new Map();
  function glimpse(p,dest,x,y,maxWidth){
    // Only show locally available pieces already placed in the connected scene.
    const shelf=window.ORSAY_COLLECTION_UI;
    if(!shelf||!scenicImageNearby(x-100,200))return;
    if(!views.has(dest)){
      const work=shelf.sceneCandidates(dest).find(w=>shelf.hasScenePlacement(w,dest)&&
        shelf.isArtwork(w)&&!imageUrl(w,640).startsWith('http')&&!['archiveContext','collection','programContext','scheduledExhibition'].includes(w.locationScope));
      views.set(dest,work?scenicImage(work):null);
    }
    const img=views.get(dest);
    if(!img?.naturalWidth)return;
    const scale=Math.min(maxWidth/img.naturalWidth,60/img.naturalHeight);
    const w=Math.round(scale*img.naturalWidth),h=Math.round(scale*img.naturalHeight);
    const l=Math.round(x-w/2),t=Math.round(y-h/2);
    box(p,l-4,t-2,w+11,h+11,'#1c171665');box(p,l-5,t-5,w+10,h+10,'#392e20');
    box(p,l-4,t-4,w+8,h+8,'#ba985d');box(p,l-2,t-2,w+4,h+4,'#594932');
    p.drawImage(img,l,t,w,h);
  }
  function portal(p,x,width,top,here,type,piece,dest){
    const nave=player.zone==='groundAisle';
    const close=here==='iris'&&x===780||player.zone==='coreC0';
    const r=close?51:nave?65:Math.min(79,Math.round(width*.65));
    const y=Math.max(top,here==='stone'?193:174),h=415-y;
    const d=here==='stone'?14:9,near=proximity(x);
    const offset=Math.round(24*(clamp((x-player.x)/330+.5)-.5));
    const shift=2*offset,wall=415-Math.round(h*.255);
    p.save();
    const edge=reveal(p,x-r,x+r,y,415,d,['slate','green','cobalt','library','red'].includes(here));
    p.beginPath();p.rect(x-r,y,2*r,h);p.clip();
    // A fragment of the next bay at eye level, with small lateral parallax.
    const span=Math.round(2*r*1.75);
    const start=Math.round((762-span)/2)+shift;
    if(dest==='5-cachin'||dest==='5-cachin-entry'){
      piece(p,'glass',x-r,2*r,y,wall-y,start,span);
    }else piece(p,type,x-r,2*r,y,wall-y,start,span);
    piece(p,type,x-r,2*r,wall,415-wall,start,span,true);
    if(/^\d-\d/.test(dest)&&type!=='glass')glimpse(p,dest,x-offset,wall-Math.round(h*.285),Math.round(r*.95));
    box(p,x-r,y,2*r,h,ramp(p,0,y,0,h,'#0d1419a6','#18202933','#1e242629','#eee2bc24'));
    box(p,x-r,y,2*r,h,ramp(p,x-r,0,2*r,0,'#15191888','#19191408','#10141900','#211f1b05','#181a1a77'));
    edge();p.restore();
    sill(p,x,2*r,near);return true;
  }
  function lift(p,center,width,top,kind,gap,moving){
    const open=clamp(gap/(width*.32)),near=proximity(center);
    const r=Math.round(width*.57),y=Math.max(top,193),half=r-21;
    const head=y+38,foot=396,x=center-half,w=half*2;
    p.save();
    const edge=reveal(p,center-r,center+r,y,415,13,kind==='f-core');
    box(p,center-r+1,y+1,2*r-2,413-y,ramp(p,center-r,0,r*2,0,'#42443f','#bdb8a6','#968f7e','#45423c'));
    box(p,x-7,head-7,w+14,foot-head+8,'#323738');
    box(p,x-6,head-6,w+12,foot-head+6,ramp(p,x,0,w,0,'#d8d5c8','#9a9d97','#716f68'));
    box(p,x-2,head-2,w+4,foot-head+2,'#22292a');
    edge();
    // Cabin, back handrail and luminous ceiling sit behind the sliding leaves.
    p.save();p.beginPath();p.rect(x,head,w,foot-head);p.clip();
    box(p,x,head,w,foot-head,ramp(p,x,0,w,0,'#373e3b','#8c9188','#cdc6ae','#868b83','#40433f'));
    box(p,x+9,head+10,w-18,335-head,ramp(p,0,head,0,120,'#fff3c8','#bfb8a3','#77796e'));
    box(p,x+5,head+2,w-10,7,'#fff9dd');
    box(p,x+6,318,w-12,5,'#41413c');box(p,x+6,318,w-12,2,'#e5e1cb');
    shape(p,'#505955',[x,foot],[x+9,345],[x+w-9,345],[x+w,foot]);
    if(moving&&liftRide.inside)drawLiftVisitor();
    for(const side of [-1,1]){
      const left=center+(side<0?-half:0)+side*Math.round(open*half);
      const steel=ramp(p,left,0,half,0,...(side<0?
        ['#696e6b','#aaaead','#c4c4ba','#aaaea8','#858b88']:
        ['#909593','#babeb6','#a3a9a6','#888d8b','#656c6d']));
      box(p,left,head,half,foot-head,steel);
      box(p,left,head,half,foot-head,ramp(p,0,head,0,foot-head,'#18242760','#fffcde22','#6974710a','#2d3b3e66'));
      box(p,left,head,1,foot-head,'#e8e6d7');box(p,left+half-2,head,2,foot-head,'#333a3a');
      box(p,left,foot-8,half,6,'#52585788');
    }
    p.restore();
    shape(p,'#72736a',[x-7,foot],[x+w+7,foot],[center+r,415],[center-r,415]);
    for(const off of [1,4,7])box(p,x-4,foot+off,w+8,2,off===4?'#404a48':'#c9c8bb');
    const bx=x+w+7;
    box(p,bx,310,12,29,'#d4d1c3');box(p,bx+1,311,10,27,'#273231');
    for(const off of [6,17])box(p,bx+4,310+off,4,5,moving||near>.44?'#ffdc80':'#f4f0dc');
    box(p,center-21,y+14,42,16,'#222c2e');
    sceneText(kind[0].toUpperCase()+' · '+floorNumber(player.zone),center-20,y+16,40,11,'#fff2c8',600,'center','lift-floor');
    p.restore();sill(p,center,r*2,near);return true;
  }
  function flight(p,x,y,w,sillY,down){
    const r=Math.round(w/2),cx=x+r,top=y+7;
    const edge=reveal(p,x,x+w,top,sillY,8,false);
    const base=sillY-2,rise=100,far=base-rise;
    box(p,x,top,w,sillY-top,ramp(p,0,top,0,sillY-top,'#302f2c','#b9b39f','#716d62'));
    if(down){
      // The return flight is below the cut. Only its well, the landing guard
      // and the top edges of descending treads show from this viewpoint.
      const well=base-45;
      box(p,x+8,top+6,w-16,well-top,ramp(p,0,top,0,well-top,'#353b3a','#9e9e8d','#595c54'));
      box(p,cx,top,2,32,'#343937');
      box(p,cx-5,top+32,11,27,'#f7f3df');box(p,cx-3,top+32,7,26,'#fffef3');
      for(let u=x+9;u<x+w-8;u+=14)box(p,u,well-47,2,48,'#2b3434');
      for(const off of [26,46])box(p,x+7,well-off,w-14,3,'#243334');
      box(p,x+7,well-47,w-14,1,'#dbdac8');
      box(p,x+8,well,w-16,45,ramp(p,0,well,0,45,'#121a1b','#54574e','#b7af9b'));
      for(const n of [6,13,22,33,44]){
        const hw=Math.round((r-10)*(.53+n/96));
        box(p,cx-hw,well+n,hw*2,2,n>18?'#ddd6be':'#747568');
      }
      for(const sign of [-1,1]){
        const a=cx+sign*(r-10)*.54,b=cx+sign*(r-10);
        box(p,b-2,base-57,4,57,'#2d3837');
        shape(p,'#293334',[a,well-10],[b,base-59],[b,base-54],[a,well-6]);
      }
      edge();return;
    }
    // Return flight behind the half-landing, perpendicular to the nearer stairs.
    const landing=far-8;
    for(let n=0;n<9;n++){
      const sx=x+10+n*9,sy=landing-n*5;
      box(p,sx,sy,10,6,'#d0c6af');box(p,sx,sy+3,10,4,'#545552');
      box(p,sx+1,sy-28,2,29,'#414643');
    }
    shape(p,'#3c4442',[x+9,landing-27],[x+89,landing-72],[x+89,landing-76],[x+9,landing-31]);
    box(p,x+7,landing,w-14,16,'#9f9789');
    const depth=r-10;
    for(let n=0;n<9;n++){
      const t=n/9,left=cx-depth*(.51+.49*t),right=2*cx-left;
      const sy=far+rise*t,step=rise/9;
      box(p,left,sy,right-left,step+1,'#74716a');
      box(p,left,sy,right-left,4,'#e5d9c2');
      box(p,left,sy,right-left,1,'#fff0ce');
      if(n%2===0)for(const sx of [left,right-3])box(p,sx,sy-35,3,40,'#313c3c');
    }
    for(const sign of [-1,1]){
      const a=cx+sign*depth*.51,b=cx+sign*depth;
      for(const off of [16,36]){
        shape(p,'#293538',[a,far-off],[b,base-off],[b,base-off+5],[a,far-off+5]);
        shape(p,'#c4c3af',[a,far-off],[b,base-off],[b,base-off+1],[a,far-off+1]);
      }
    }
    box(p,x,top,w,sillY-top,ramp(p,0,top,0,sillY-top,'#13202299','#11191205','#eeecd722'));
    edge();
  }
  function stair(p,x,y,w,height,direction){
    const base=Math.max(415,y+height);
    p.save();flight(p,x,y,w,base,direction==='down');p.restore();
    sill(p,x+w/2,w,proximity(x+w/2),base);return true;
  }
  function side(p,dir,span,here,stairMouth,piece){
    const left=dir==='left',end=left?0:span,near=proximity(end,180);
    // 43 and 44 share an open lateral threshold. Keep the real return
    // to the Cachin gallery on the back wall, on its own movement trigger.
    const pair=player.zone==='room43'&&!left||player.zone==='room44'&&left;
    if(pair){
      const dest=left?'5-43':'5-44',type=left?'grey':'green';
      // In 44 the return opening at x=180 needs a strip of wall on its left.
      const width=left?92:147,x=left?0:span-width;
      p.save();
      const edge=reveal(p,x,x+width,148,415,11,false);
      piece(p,type,x,width,148,201,172,width*1.8);
      piece(p,type,x,width,349,66,172,width*1.8,true);
      glimpse(p,dest,x+width/2,277,Math.min(76,width-41));
      box(p,x,148,width,267,ramp(p,0,148,0,267,'#1315185e','#17181810','#19191308'));
      edge();p.restore();sill(p,x+width/2,width,near);return true;
    }
    const w=!left&&here==='iris'?41:57;
    p.save();p.beginPath();p.rect(0,0,span,620);p.clip();
    p.translate(end,0);if(!left)p.scale(-1,1);
    if(stairMouth)flight(p,-58,202,116,415,player.zone==='rodin');
    else{
      box(p,0,179,w,236,ramp(p,0,0,w,0,'#202827','#495351','#948f81'));
      shape(p,'#30312e',[0,179],[w,179],[w-13,199],[0,199]);
      shape(p,'#797369',[0,377],[w-13,391],[w,415],[0,415]);
      shape(p,ramp(p,w-13,0,14,0,'#615d53','#c8bfac'),[w-13,199],[w,179],[w,415],[w-13,391]);
      box(p,w,178,2,237,'#ede4cd');
    }
    sill(p,0,2*w,near);p.restore();return true;
  }
  let bendView;
  function bend(p,img){
    if(!img)return false;
    if(bendView){p.drawImage(bendView,0,0);return true}
    // Project the glazed bay onto two receding planes. Cache the static
    // perspective separately from visitors and the moving arrow overlays.
    const layer=document.createElement('canvas');
    layer.width=900;layer.height=620;
    const b=layer.getContext('2d');
    box(b,0,0,900,620,'#38403e');
    b.drawImage(img,773,419,756,88,0,277,900,343);
    b.drawImage(img,773,4,756,98,0,0,900,93);
    b.drawImage(img,3,515,761,505,312,90,276,188);
    for(const sign of [-1,1]){
      b.save();b.translate(450,0);b.scale(sign,1);
      for(let i=0;i<310;i+=2){
        const k=i/310,top=85-205*k,base=277+370*k;
        b.drawImage(img,772+Math.floor(748*k),4,5,413,140+i,top,2,base-top);
      }
      shape(b,'#141d2366',[140,277],[450,643],[450,620],[140,268]);
      box(b,136,84,9,193,'#2c3637');
      for(const offset of [0,16]){
        shape(b,offset?'#273436':'#b38652',[140,232+offset],[450,499+offset],[450,508+offset],[140,235+offset]);
      }
      b.restore();
    }
    box(b,314,268,272,8,'#353932');
    box(b,320,270,260,2,'#d6cbb3');
    bendView=layer;p.drawImage(layer,0,0);return true;
  }
  function foreStair(p,x){
    for(let i=0;i<7;i++){
      const r=53+4*i,y=524+i*14;
      box(p,x-r,y,2*r,14,'#444c48');box(p,x-r+3,y,2*r-6,8,'#b7b09f');
      box(p,x-r+3,y,2*r-6,2,'#eee3ca');
    }
    for(const s of [-1,1]){
      const a=x+s*52,b=x+s*81;
      box(p,a,498,4,36,'#263333');
      shape(p,'#303d3e',[a,498],[b,585],[b,620],[b-5*s,620],[b-5*s,585],[a-4*s,498]);
    }
    return true;
  }
  function runner(p,x,width){
    const half=Math.round(Math.min(128,width)/2),near=proximity(x,92);
    const start=533;
    p.save();p.translate(x,start);
    // A single level runner; no transverse pattern that could read as treads.
    function stripe(a,b,c){
      p.fillStyle=c;p.beginPath();p.moveTo(a,0);p.lineTo(b,0);
      p.lineTo(b*1.31,620-start);p.lineTo(a*1.31,620-start);p.fill();
    }
    stripe(-half-2,half+2,'#271d1548');
    stripe(-half,half,near>.44?'#375751eb':'#384541c9');
    for(const s of [-1,1])stripe(s*(half-3),s*(half-1),'#c2baa4');
    box(p,-half,0,half*2,2,'#d6cfb9');
    p.restore();return true;
  }
  window.ORSAY_THRESHOLDS={portal,lift,side,stair,runner,bend,foreStair};
})();

;
// orsay-recast.js
// Original scenic studies. The route graph is authoritative for doorways.
// Cell origins and horizon are in atlas pixels. World feet meet the wall at 415.
(() => {
  'use strict';
  if(typeof Image==='undefined'||!Image.prototype.decode)return;
  const cells={},images={},failures=[];
  function sheet(name,definitions){
    definitions.forEach(([type,horizon],i)=>cells[type]={name,left:i%2*768+3,top:(i>>1)*512+3,horizon:horizon-3});
  }
  sheet('halls',[['orders',387],['oak',392],['slate',388],['iris',387]]);
  sheet('more',[['cobalt',388],['limestone',408],['amber',398],['library',397]]);
  sheet('salons',[['restaurant',407],['feteHall',396],['entrance',395],['groundCafe',394]]);
  sheet('station',[['overlook',453],['nave',430],['terrace',398],['campana',398]]);
  sheet('passage',[['red',433],['atrium',454],['clock',394],['river',400]]);
  sheet('museum',[['stone',419],['glass',418],['grey',399],['green',399]]);
  // The entrance can be walked before any bitmap is decoded. Cache a vector
  // fallback until the specific sheets it needs are available, then repaint it.
  const loads=new Map(),invalid=new WeakSet();
  let revision=0;
  // Keep the same promise until the retry finishes so cached fallback
  // canvases are invalidated as soon as the real background is available.
  async function loadPlate(name,priority){
    for(let attempt=0;attempt<3;attempt++){
      if(attempt)await new Promise(resolve=>setTimeout(resolve,350*attempt));
      if(attempt&&location.protocol!=='file:'&&navigator.onLine===false)await new Promise(resolve=>window.addEventListener('online',resolve,{once:true}));
      const img=new Image();
      img.decoding='async';img.fetchPriority=priority;
      img.src='assets/plates/'+name+'.webp'+(attempt?'?retry='+attempt:'');
      try{await img.decode()}catch{continue}
      images[name]=img;revision++;return;
    }
    failures.push(name);
  }
  function request(name,priority='auto'){
    if(!loads.has(name))loads.set(name,loadPlate(name,priority));
    return loads.get(name);
  }
  const warmAll=()=>Promise.all(['halls','more','salons','station','passage','seats','doors','museum'].map(name=>request(name)));
  request('museum','high');
  function sheetsFor(id,type){
    const names=new Set(['museum',cells[type].name]);
    const mix=sections[id];
    if(mix)for(const i of [0,2])names.add(cells[mix[i]].name);
    if(id==='main'||/^west(29|30|31|32|33)?$/.test(id))names.add('halls');
    if(id==='seine1')names.add('passage');
    if(id==='stair:f-core')names.add('passage');
    return [...names];
  }
  const rooms={};
  function group(type,ids){for(const id of ids.split(' '))rooms[id]=type}
  group('orders','room1 room3 room10a room14 room18 room55 room59');
  group('limestone','room2 room6 room9 room11 room13 tempI room56 room58 room62 room67 room70 room72 room40');
  group('oak','room5 room8a room10b room12 room60 room68 room45');
  group('amber','room4 room7 room8c room57 room65 room69b room71');
  group('library','room8b room9bis paris room69a room41 room42 room46 room47');
  group('iris','pav2 pav3 pav4 room61 room63 room64 room66');
  group('overlook','rodin terrace1870 terrace1880 middleSouthWing medalBridge');
  group('river','lille1 seine2 tower2 tower5');
  group('atrium','lille2');
  group('entrance','seine1');
  group('red','core0 core2 core3 core4 core5');
  group('slate','west29 west30 west31 west32 west33 west room38 room39 tempII');
  group('cobalt','main');
  group('clock','west28');
  group('terrace','terrace5 cafeWest');
  for(const id of ['groundCafe','feteHall','restaurant','campana'])rooms[id]=id;

  // The nave's historic arches sit ABOVE the freestanding limestone walls.
  group('stone','nave entrance coreC0 coreC2 coreC5 coreD2 coreD5');
  group('glass','middleWing westMiddleWing');
  group('grey','room43 wing');
  group('green','room44');

  // Lift the roof or change the depth of a bay independently of its floor.
  // Narrow classical rooms use the bay BETWEEN columns for the hanging plane.
  const bays={
    room1:[219,329],room3:[0,535],room14:[247,515],room18:[0,762],
    room55:[0,762],room59:[219,329],room10a:[0,521],
    west29:[0,762],west30:[107,590],west31:[0,603],west32:[67,695],west33:[180,582],west:[0,701],
    room63:[0,551],room64:[194,568],room62:[38,681],room66:[23,704],
    core2:[0,615],core3:[142,620],core4:[60,646],core5:[0,762],
    coreC2:[0,543],coreC5:[211,551],coreD2:[0,681],coreD5:[149,610],
    room2:[0,638],room6:[0,762],room9:[114,648],room11:[77,612],
    room40:[0,620],room43:[140,622],room44:[41,676],room47:[174,588],
    room5:[0,762],room8a:[116,646],room12:[0,582],room45:[70,600],
    room39:[0,654],room69a:[0,585],room71:[80,682],room72:[150,612],
    tower2:[0,636],tower5:[185,577],pav3:[0,626],pav4:[147,615],
    cafeWest:[0,556],rodin:[70,622],medalBridge:[142,478]
  };
  // Splice architectural elements at cornice and floor seams, not across pictures.
  const sections={
    room2:['orders',98,'orders'],room3:['orders',114,'limestone'],room4:['oak',92,'amber'],
    room6:['entrance',97,'limestone'],room8a:['amber',85,'oak'],room9:['oak',99,'oak'],
    room11:['slate',94,'slate'],room13:['orders',102,'amber'],room18:['orders',108,'oak'],
    room56:['oak',99,'limestone'],room57:['iris',106,'amber'],room58:['cobalt',105,'limestone'],
    room60:['orders',104,'library'],room62:['iris',111,'iris'],room64:['iris',116,'oak'],
    room65:['iris',108,'iris'],room66:['iris',94,'amber'],room67:['entrance',108,'oak'],
    room68:['library',76,'library'],room70:['oak',98,'slate'],room72:['slate',103,'oak'],
    west30:['slate',126,'slate'],west31:['cobalt',104,'slate'],west32:['slate',83,'slate'],
    west33:['library',78,'slate'],west:['slate',134,'slate'],room38:['slate',105,'limestone'],
    room39:['slate',118,'amber'],room40:['cobalt',112,'slate'],room41:['oak',92,'library'],
    room45:['slate',91,'amber'],room46:['amber',93,'library'],
    room47:['library',70,'slate'],pav2:['iris',108,'limestone'],pav4:['iris',124,'oak']
  };
  function piece(p,type,x,w,y,h,start=0,span=762,floor=false,crown=false){
    const {name,left,top,horizon}=cells[type];
    if(!images[name]){request(name);return}
    p.drawImage(images[name],left+start,top+(floor?horizon:0),span,
      floor?506-horizon:crown?Math.round(horizon*.255):horizon,x,y,w,h);
  }
  // The stone screen below the station arches has a projecting cap and
  // square supports. Suspension points and spacing are drawn to game scale.
  function naveScreen(p,x,w){
    const line=(u,v,a,b,c)=>{p.fillStyle=c;p.fillRect(u,v,a,b)};
    line(x,153,w,6,'#e5d2ad');line(x,159,w,12,'#725b49');
    line(x,163,w,5,'#4d4033');line(x,170,w,3,'#ecdcc3');
    for(let i=0;i<21;i++){
      const u=x+(i+.5)*w/21;
      line(u-9,160,19,20,'#7b635263');line(u-9,157,16,17,'#aa8d6b');
      line(u-10,157,14,14,'#dcc5a0');line(u-10,157,3,13,'#f1dfbb');
    }
    for(let i=0;i<3;i++){
      const u=Math.round(x+(i+.5)*w/3);
      line(u,0,2,110,'#2d3434');line(u-4,104,10,6,'#5b503a');
      const glow=p.createRadialGradient(u,125,4,u,125,58);
      glow.addColorStop(0,'#ffefbb99');glow.addColorStop(1,'#ffe9a500');
      line(u-58,67,116,116,glow);
      for(let y=-15;y<=15;y+=2){
        const dx=Math.round(Math.sqrt(250-y*y));
        line(u-dx,125+y,dx*2,2,y<6?'#fffae6':'#ead9b2');
        line(u-dx,125+y,3,2,'#d1c9af');
      }
      line(u-3,140,7,3,'#65513f');
    }
  }
  function soffit(p,x,w){
    const edge=x+w*.19;
    p.fillStyle='#454448';p.fillRect(x,0,w,94);
    p.fillStyle='#25282c';p.fillRect(x,0,w,13);
    for(let j=0;j<10;j++){
      const y=5+j*8,overhang=28-j*3;
      p.fillStyle='#938f84';p.fillRect(edge-overhang,y,w*.62+2*overhang,7);
      p.fillStyle='#fff6dd';p.fillRect(edge-overhang,y,w*.62+2*overhang,4);
    }
    for(const u of [x+44,x+w-48,edge+w*.31]){
      p.fillStyle='#2a2927';p.fillRect(u,0,6,94);
      p.fillStyle='#585654';p.fillRect(u,0,2,87);
    }
  }
  // Profiles are artistic variations. No opening, window or cabinet in this
  // trim layer is a navigation target. Keep the hanging plane unobstructed.
  function trim(p,id,x,w){
    const line=(u,y,a,h,c)=>{p.fillStyle=c;p.fillRect(x+u,y,a,h)};
    if(id==='entrance'){
      // Reception retains the tall glazing above a deep stone sill.
      line(0,150,w,17,'#5d5649');line(0,151,w,5,'#f6e2bd');line(0,159,w,3,'#ceaa75');
      for(let j=0;j<3;j++){
        const u=(j+.5)*w/3;
        line(u-5,36,10,13,'#48443b');line(u-1,42,2,142,'#3f403a');
        const lamp=p.createRadialGradient(x+u,202,8,x+u,202,82);
        lamp.addColorStop(0,'#fff4abc7');lamp.addColorStop(1,'#ffc65900');
        line(u-82,120,164,164,lamp);
        for(let y=-17;y<=17;y+=2){
          const r=Math.round(Math.sqrt(308-y*y));
          line(u-r,201+y,r*2,2,y<8?'#fff9de':'#efd297');
        }
        line(u-10,180,20,5,'#514431');line(u-7,177,14,3,'#a58451');line(u-4,218,8,4,'#634f38');
      }
      for(const u of [76,w-90]){
        line(u,162,22,250,'#927852');line(u+1,163,17,247,'#ecd8b7');line(u+4,168,5,235,'#fff0cd');
        for(const y of [165,176,395,403])line(u-5,y,32,6,'#ae936d');
      }
      line(0,380,w,31,'#886e4b4a');line(0,380,w,4,'#fff4c4ab');
    }
    if(id==='room5'||id==='room12'){
      // Stained oak wainscot and narrow brass fillet.
      line(0,334,w,80,'#432e20');line(0,337,w,4,'#b48a5c');
      for(let u=4;u<w;u+=82){
        line(u,344,79,61,'#855435');line(u+3,347,73,55,'#4f3022');
        line(u+6,350,67,49,'#693d28');line(u+7,398,66,2,'#bd8751');
      }
      line(0,407,w,2,'#c09c62');
    }
    if(['room14','room1','room3'].includes(id)){
      // The cornice projects over the wall, leaving the paintings in light.
      const shadow=p.createLinearGradient(0,69,0,127);
      shadow.addColorStop(0,'#351a1280');shadow.addColorStop(1,'#5d241300');
      line(0,69,w,58,shadow);line(0,62,w,8,'#a5784c');line(0,65,w,3,'#efd59d');
      for(let u=0;u<w;u+=23){
        line(u,70,13,11,'#6b4429');line(u,70,10,8,'#d8b480');line(u,70,4,7,'#f1d8a8');
      }
    }
    if(['west29','west30','west31','west33','west'].includes(id)){
      const left=w*.105;
      for(const [u,sign] of [[0,1],[w,-1]]){
        p.beginPath();p.moveTo(x+u,0);p.lineTo(x+u+sign*left,0);
        p.lineTo(x+u+sign*left*1.44,87);p.lineTo(x+u,87);p.fillStyle='#32383a';p.fill();
        for(let y=4;y<86;y+=6)line(sign===1?0:w-left*.92,y,left*.92,2,'#525357');
      }
      for(let j=0;j<4;j++){
        const u=(j+.5)*w/4;
        line(u-1,71,3,26,'#1d2427');line(u-6,95,14,9,'#23292d');line(u-3,104,8,3,'#fff5ce');
        const wash=p.createLinearGradient(0,106,0,316);
        wash.addColorStop(0,'#ffedbb32');wash.addColorStop(1,'#ffffc400');
        p.beginPath();p.moveTo(x+u-4,107);p.lineTo(x+u+4,107);
        p.lineTo(x+u+93,316);p.lineTo(x+u-93,316);p.fillStyle=wash;p.fill();
      }
    }
    if(id==='main'){
      for(let u=64;u<w;u+=224){
        line(u,0,5,93,'#203748');line(u+1,0,1,94,'#dbe6cf');
        line(u-15,76,34,6,'#182b36');line(u-12,81,29,4,'#fff9d9');
      }
      line(0,88,w,5,'#203646');line(0,93,w,2,'#91acbb');
    }
    if(['terrace1870','terrace1880','rodin'].includes(id)){
      line(0,347,w,9,'#20272b');line(0,346,w,3,'#deb579');line(0,356,w,2,'#ae864f');
      for(let u=10;u<w;u+=114){
        line(u,334,8,80,'#292e31');line(u,332,9,5,'#dfb873');line(u+1,339,2,71,'#ac884d');
        line(u-3,405,14,9,'#463e36');
      }
    }
  }
  function bay(p,id,type,x,w,horizon=415){
    const [start,span]=bays[id]||[0,762],mix=sections[id];
    if(type==='stone'){
      p.drawImage(images.museum,3,3,762,197,x,0,w,155);
      p.drawImage(images.museum,3,200,762,219,x,155,w,horizon-155);
    }else piece(p,type,x,w,0,horizon,start,span);
    if(mix)piece(p,mix[0],x,w,0,mix[1],0,762,false,true);
    if(id==='nave')naveScreen(p,x,w);
    if(id==='wing'){
      // An enclosed painting gallery at the turn, distinct from a glazed bridge.
      p.drawImage(images.museum,771,4,762,170,x,0,w,114);
      p.fillStyle='#313739';p.fillRect(x,111,w,7);
    }
    if(/^core[CD][25]$/.test(id)){
      p.drawImage(images.museum,771,4,762,175,x,0,w,155);
    }
    if(type==='red'){
      // Retain the documented red of the F stair, without ornamental door surrounds.
      p.drawImage(images.museum,3,728,762,183,x,117,w,horizon-117);
      p.fillStyle='#913626d9';p.fillRect(x,117,w,horizon-117);
      const wash=p.createLinearGradient(0,117,0,horizon);
      wash.addColorStop(0,'#381e1b8a');wash.addColorStop(.33,'#ed9b6514');wash.addColorStop(1,'#3b211f88');
      p.fillStyle=wash;p.fillRect(x,117,w,horizon-117);
      for(let u=x+82;u<x+w;u+=148){
        const light=p.createRadialGradient(u,119,1,u,119,177);
        light.addColorStop(0,'#ffda9359');light.addColorStop(1,'#ffcc8900');
        p.fillStyle=light;p.fillRect(u-176,117,352,177);
        p.fillStyle='#4a251e52';p.fillRect(u-74,117,1,horizon-117);
        p.fillStyle='#262827';p.fillRect(u-8,116,16,6);
        p.fillStyle='#fff7ce';p.fillRect(u-4,122,8,2);
      }
      p.fillStyle='#3b2f2b';p.fillRect(x,horizon-7,w,7);
    }
    if(/^west(29|30|31|32|33)?$/.test(id)){
      // Replace the full old skylight, including its lower frame.
      p.drawImage(images.halls,3+start,512+160,span,220,x,87,w,horizon-87);
      p.drawImage(images.museum,3,515,762,61,x,0,w,87);
      if(id==='west32')soffit(p,x,w);
      p.fillStyle='#221f21';p.fillRect(x,86,w,4);
      for(let i=0;i<5;i++){
        const u=x+(i+.5)*w/5;
        p.fillStyle='#322f2d';p.fillRect(u-4,90,8,8);
        p.fillStyle='#fff9d6';p.fillRect(u-3,98,6,2);
      }
    }
    if(horizon===415)trim(p,id,x,w);
    // The 43/44 boundary changes wall colour on uninterrupted parquet.
    const floor=id==='room44'?'grey':type==='red'?'glass':mix?.[2]||type;
    piece(p,floor,x,w,horizon,620-horizon,0,762,true);
    if(['stone','glass','red'].includes(type)){
      // Clerestory light breaks at the window mullions. Keep paving matte.
      p.save();p.beginPath();p.rect(x,horizon,w,620-horizon);p.clip();
      const sun=p.createLinearGradient(0,horizon,0,620);
      sun.addColorStop(0,'#fff6cc00');sun.addColorStop(.6,'#fff1cb36');sun.addColorStop(1,'#fff3d514');
      p.fillStyle=sun;
      for(let a=x+54;a<x+w+200;a+=201){
        for(const dx of [0,80]){
          const u=a+dx;p.beginPath();p.moveTo(u,horizon);p.lineTo(u+71,horizon);
          p.lineTo(u-68,620);p.lineTo(u-148,620);p.fill();
        }
      }
      p.restore();
    }
  }
  function available(id){
    const type=rooms[id];
    if(!type)return false;
    const missing=sheetsFor(id,type).filter(name=>!images[name]);
    for(const name of missing)request(name);
    return !missing.length;
  }
  function backdrop(p,w,id){
    const type=rooms[id]||(id.startsWith('stair:')?'atrium':null);
    if(!type)return false;
    const missing=sheetsFor(id,type).filter(name=>!images[name]);
    if(missing.length){
      const target=p.canvas;
      Promise.all(missing.map(name=>request(name))).then(()=>{
        if(target&&missing.every(name=>images[name]))invalid.add(target);
      });
      return false;
    }
    const plane=document.createElement('canvas');
    plane.width=Math.round(w/1.6);plane.height=388;
    const b=plane.getContext('2d');b.scale(plane.width/w,plane.height/620);
    if(id==='main'){
      bay(b,'west','slate',0,ROOM_START);
      bay(b,'main','cobalt',ROOM_START,ROOM_END-ROOM_START);
      bay(b,'main','cobalt',ROOM_END,w-ROOM_END);
    }else if(id.startsWith('stair:')){
      bay(b,id,id==='stair:f-core'?'red':id==='stair:bridge'?'glass':'stone',0,w,550);
    }else if(type==='overlook'&&w>1100){
      // A single deep axis and clock. Side arcades continue beyond the balustrade.
      const side=Math.round((w-1000)/2);
      for(const x of [0,w-side])bay(b,'','nave',x,side);
      bay(b,id,type,side,1000);
      for(const x of [0,w-side]){
        for(let u=x;u<x+side;u+=250){
          const len=Math.min(250,x+side-u);
          b.drawImage(images.station,3,384,Math.round(200*len/250),71,u,350,len,65);
        }
      }
    }else{
      const count=Math.max(1,Math.round(w/1020));
      for(let i=0;i<count;i++){
        const x=Math.round(i*w/count),span=Math.round((i+1)*w/count)-x;
        b.save();b.translate(x,0);
        if(i%2){b.translate(span,0);b.scale(-1,1)}
        bay(b,id,id==='seine1'&&i!==1?'river':type,0,span);
        b.restore();
      }
    }
    if(id==='tempI'){
      // Keep the divisions used by the original temporary-exhibition plan.
      for(let x=35;x<w;x+=385){
        b.fillStyle='#69534c';b.fillRect(x,109,7,306);
        b.fillStyle='#efdba9';b.fillRect(x+1,110,2,298);
        b.fillStyle='#655241';b.fillRect(x-2,401,11,14);
      }
    }
    if(window.ORSAY_CONTINUOUS_ROOMS?.layouts?.some(g=>g.some(item=>item.zone===id))||/^west/.test(id)||id==='main'||id==='core5'){
      // Only the upper part of a cut wall has a jamb. The floor stays open.
      for(const x of [54,w-62]){
        b.fillStyle='#271e1aaa';b.fillRect(x,0,8,414);
        b.fillStyle='#967c55';b.fillRect(x+2,0,3,410);
        b.fillStyle='#f6d493';b.fillRect(x+2,95,1,307);
        for(const y of [89,99,393,403]){b.fillStyle='#8f724d';b.fillRect(x-2,y,12,6);b.fillStyle='#f6d9a2';b.fillRect(x-2,y,12,1)}
      }
    }
    // Keep the grain and joints, diffuse the sharpest baked floor highlights.
    if(!['glass','grey','green','stone','red'].includes(type)&&!id.startsWith('stair:')){
      const timber=['amber','oak','slate','cobalt','library'].includes(type);
      b.globalAlpha=timber?.30:.46;
      for(let x=0;x<w;x+=980){
        const span=Math.min(980,w-x);
        piece(b,timber?'grey':'stone',x,span,415,205,0,762*span/980,true);
      }
      b.globalAlpha=1;
    }
    const tone=b.createLinearGradient(0,415,0,620);
    tone.addColorStop(0,'#20192112');tone.addColorStop(1,'#19131c56');
    b.fillStyle=tone;b.fillRect(0,415,w,205);
    p.save();p.imageSmoothingEnabled=false;p.drawImage(plane,0,0,w,620);p.restore();
    return true;
  }

  const names={'0-entrance':'entrance','-1-cafe-gare':'groundCafe','0-aisle':'nave','0-sculpture':'nave',
    '0-lille-1':'lille1','0-lille-2':'lille2','0-seine-1':'seine1','0-seine-2':'seine2',
    '0-temp-i':'tempI','0-temp-ii':'tempII','0-paris':'paris','2-51':'feteHall','2-50':'medalBridge',
    '2-restaurant':'restaurant','2-terrace-1880':'terrace1880','2-terrace-1870':'terrace1870',
    '2-west-connector':'westMiddleWing','2-west-south-connector':'middleSouthWing','2-terrace-rodin':'rodin',
    '2-sculpture-connector':'middleWing','5-cachin-entry':'wing','5-cachin':'wing','5-cafe':'campana',
    '5-terrace':'terrace5','5-cafe-west':'cafeWest','5-34':'west','5-35':'west','5-36':'main','5-37':'main',
    '2-pavilion-amont':'pav2','3-art-nouveau':'pav3','4-art-nouveau':'pav4'};
  function sceneFor(id){
    if(names[id])return names[id];
    const [level,n,letter]=id.split('-');
    if(n==='tower')return 'tower'+level;
    if(n==='core')return 'core'+(letter==='f'?'':letter.toUpperCase())+level;
    return level==='5'&&Number(n)<34?'west'+n:'room'+n;
  }
  const destinations=new Map();
  function beyond(from,x){
    const key=from+'/'+x;
    if(!destinations.has(key)){
      let dest;
      for(const edge of evidence.walkLinks){
        if(edge.from!==from&&edge.to!==from)continue;
        const to=edge.from===from?edge.to:edge.from;
        const gate=walkStepPortal(from,to);
        // At the Cachin turn the guide aims 15 px inside the walkable side of the jamb.
        const tolerance=from==='5-cachin-entry'?16:3;
        if(gate?.direction==='up'&&!gate.control&&Math.abs(gate.x-x)<=tolerance){dest=to;break}
      }
      destinations.set(key,dest);
    }
    return destinations.get(key);
  }
  function portal(p,x,width=116,top=120){

    // A single long canvas can contain two atlas sections. Use the port's side of the boundary.
    const from=player.zone==='groundAisle'?(x<600?'0-aisle':'0-sculpture'):
      player.zone==='wing'?(x<=CACHIN_BEND_X?'5-cachin-entry':'5-cachin'):
      player.zone==='main'&&x>=ROOM37_END?'5-cafe':currentAtlasZoneId();
    const dest=beyond(from,x);
    if(!dest)return false; // keep the original reveal at unverified or ambiguous apertures
    const type=rooms[sceneFor(dest)],here=rooms[sceneFor(from)];
    if(!type)return false;
    const asset=cells[type].name;
    if(!images[asset]){if(scenicImageNearby(x-80,160))request(asset,'low');return false}
    if(window.ORSAY_THRESHOLDS?.portal(p,x,width,top,here,type,piece,dest))return true;
    if(!images.doors){request('doors','low');return false}
    const trim=here==='iris'?2:['oak','amber','library'].includes(here)?1:['slate','cobalt','atrium','red','river'].includes(here)?3:0;
    const [sx,sy,sw,sh]=[[10,109,376,832],[397,78,369,852],[776,75,370,867],[1152,98,378,838]][trim];
    const base=415,h=base-top,half=Math.round(width*.39),head=top+Math.round(h*.16),line=base-Math.round(h*.22);
    const view=Math.round(300+Math.max(-1,Math.min(1,(x-player.x)/240))*86);
    p.save();p.imageSmoothingEnabled=false;
    p.fillStyle='#172424';p.fillRect(x-half-2,head-3,half*2+4,base-head+3);
    piece(p,type,x-half,2*half,head,line-head,view,160);
    piece(p,type,x-half,2*half,line,base-line,view,160,true);
    const shade=p.createLinearGradient(x-half,0,x+half,0);
    for(const [a,c] of [[0,'#100e13d0'],[.24,'#14132344'],[.69,'#0c111425'],[1,'#101b20db']])shade.addColorStop(a,c);
    p.fillStyle=shade;p.fillRect(x-half,head,2*half,base-head);
    p.drawImage(images.doors,sx,sy,sw,sh,x-width/2,top,width,h);
    p.fillStyle='#ffe6a984';p.fillRect(x-half,414,2*half,3);
    p.fillStyle='#efd69939';p.beginPath();p.moveTo(x-half,417);p.lineTo(x+half,417);
    p.lineTo(x+half+24,454);p.lineTo(x-half-24,454);p.fill();p.restore();return true;
  }
  const seats={settee:[7,160,503,250,61],oak:[529,233,475,171,43],stone:[1035,194,494,212,46],
    drawers:[9,659,495,290,60],chair:[631,541,255,431,85],bistro:[1030,620,487,345,78]};
  function furniture(p,x,w=52,kind){
    if(!seats[kind])return false;
    if(!images.seats){request('seats');return false}
    const [sx,sy,sw,sh,h]=seats[kind];
    p.save();p.imageSmoothingEnabled=false;
    const shade=p.createLinearGradient(x,443,x,460);
    shade.addColorStop(0,'#281a195e');shade.addColorStop(1,'#291c1b00');
    p.fillStyle=shade;p.beginPath();p.moveTo(x,443);p.lineTo(x+w,443);
    p.lineTo(x+w+12,460);p.lineTo(x-6,460);p.fill();
    for(const u of [x+w*.1,x+w*.9]){
      p.fillStyle='#291d1d68';p.fillRect(Math.round(u)-5,448,12,4);
    }
    p.drawImage(images.seats,sx,sy,sw,sh,x,451-h,w,h);p.restore();return true;
  }
  function screen(p,id,x,y,w,h){
    if(y>=406||w<45||!['wing','lille1','lille2','seine1','seine2','tower2','tower5','groundAisle'].includes(id))return;
    if(!images.halls){request('halls');return}
    const start=x-16,top=y-21,span=w+32,foot=Math.min(421,y+h+53);
    p.save();
    p.fillStyle='#1e191f46';p.fillRect(start+6,top+5,span,foot-top);
    p.fillStyle='#4d4331';p.fillRect(start,top,span,foot-top);
    p.drawImage(images.halls,90,733,245,118,start+3,top+4,span-6,foot-top-8);
    p.fillStyle='#d9ba7c';p.fillRect(start,top,span,2);p.fillRect(start+2,top+4,1,foot-top-9);
    p.fillRect(start+1,foot-5,span-2,2);
    for(const dx of [start+8,start+span-12]){
      if(foot<414){p.fillStyle='#473a2b';p.fillRect(dx,foot,5,416-foot);p.fillRect(dx-6,414,19,4)}
    }
    p.restore();
  }
  function cutaway(p,id,l,r){
    const type=rooms[sceneFor(id)];
    if(!type)return false;
    const material=['cobalt','slate','library','oak','amber'].includes(type)?type:'oak';
    const tile=cells[material],span=r-l;
    if(!images[tile.name]){request(tile.name);return false}
    p.save();p.fillStyle='#251b1c57';p.fillRect(l-4,493,span+8,127);
    for(let u=l;u<r;u+=360){
      const len=Math.min(r-u,360);
      p.drawImage(images[tile.name],tile.left+130,tile.top+178,len,120,u,500,len,120);
    }
    const liner=p.createLinearGradient(l,502,l,616);
    liner.addColorStop(0,'#130e1bd6');liner.addColorStop(.25,'#33241966');liner.addColorStop(.92,'#13171d78');
    p.fillStyle=liner;p.fillRect(l,501,span,119);
    for(let u=l+28;u<r-46;u+=128){
      p.fillStyle='#ffebbd18';p.beginPath();p.moveTo(u,510);p.lineTo(u+18,510);
      p.lineTo(u-4,594);p.lineTo(u-13,594);p.fill();
      p.fillStyle='#ffda974d';p.fillRect(u-15,511,42,2);
    }
    for(const [y,h,color] of [[500,11,'#36291e'],[500,3,'#d6b277'],[505,3,'#906943'],[610,10,'#33261d'],[612,2,'#aa8455']]){
      p.fillStyle=color;p.fillRect(l,y,span,h);
    }
    for(const x of [l,r-5]){p.fillStyle='#66503b';p.fillRect(x,503,5,114);p.fillStyle='#e4c18a';p.fillRect(x+1,504,1,108)}
    p.restore();return true;
  }
  window.ORSAY_RECAST=Object.freeze({backdrop,portal,screen,cutaway,available,warmAll,get revision(){return revision},stale:canvas=>invalid.has(canvas),failures,furniture,rooms,sceneFor,beyond,
    bend:()=>window.ORSAY_THRESHOLDS?.bend(ctx,images.museum),
    foreStair:x=>window.ORSAY_THRESHOLDS?.foreStair(ctx,x),
    lift:(...args)=>window.ORSAY_THRESHOLDS?.lift(ctx,...args),
    stair:(...args)=>window.ORSAY_THRESHOLDS?.stair(ctx,...args),
    side:(dir,w,stair)=>window.ORSAY_THRESHOLDS?.side(ctx,dir,w,rooms[sceneFor(currentAtlasZoneId())],stair,piece),
    loaded:name=>!!images[name]});
})();

;
// orsay-atelier.js
// All coordinates here are in the museum's original logical pixel grid.
// Decorative studies only. Geometry, destinations and catalogue positions belong to the walk.
(() => {
  'use strict';
  const ink='#182c34', brass='#d5ae70', ivory='#fff2c5';
  const groups=[
    'room1 room3 room14 room18 room8a room10a',
    'room2 room5 room9 room12 room8c room11',
    'room4 room6 room13 room7 room10b',
    'room8b room9bis tempI tempII paris',
    'seine1 seine2 lille1 lille2',
    'room55 room56 room59 room60 room57 room58',
    'room61 room62 room63 room64 room65 room66 pav2 pav3 pav4',
    'room67 room68 room69a room69b room70 room71 room72',
    'west28 west29 west30 west31 west32 west33 west main',
    'room38 room39 room40 room41 room42 room43 room44 room45 room46 room47 wing',
    'entrance groundCafe core0 core2 core3 core4 core5 tower2 tower5 coreC0 coreC2 coreC5 coreD2 coreD5'
  ];
  const lookup=new Map();
  groups.forEach((g,f)=>g.split(' ').forEach((z,i)=>lookup.set(z,[f,i])));
  const tones=['#673838','#4b5847','#664831','#54555a','#3c5259','#61504b','#3b5955','#494f52','#284251','#424357','#314846'];
  const hash=s=>[...String(s)].reduce((n,c)=>(n*31+c.charCodeAt(0))%65521,7);
  function box(p,x,y,w,h,c){p.fillStyle=c;p.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function wash(p,x,y,w,h,...colors){
    const g=p.createLinearGradient(x,y,x,y+h);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));box(p,x,y,w,h,g);
  }
  function halo(p,x,y,r,c){
    const g=p.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');box(p,x-r,y-r,2*r,2*r,g);
  }
  function dot(p,x,y,r,c){
    for(let i=-r;i<=r;i+=2){
      const a=Math.round(Math.sqrt(r*r-i*i));box(p,x-a,y+i,a*2+1,2,c);
    }
  }
  // Six bay widths, three different crowns, paired or single glazing.
  function glass(p,w,v,tone){
    const pitch=[154,116,185,134,174,105][v%6], crown=v%3, split=v%2;
    const edge=v===8?'#324455':tone;
    box(p,0,0,w,82,edge);
    for(let x=-Math.round(pitch/3);x<w;x+=pitch){
      const a=x+9,b=pitch-18;
      wash(p,a,7,b,65,'#769499','#cce2da','#f7edca');
      for(let d=0;d<b;d+=2){
        const q=(d-b/2)*2/b;
        const drop=Math.round((crown===0?27*(1-Math.sqrt(Math.max(0,1-q*q))):crown===1?17*q*q:0)/2)*2;
        box(p,a+d,5,2,drop+3,edge);box(p,a+d,8+drop,2,3,ink);box(p,a+d,11+drop,2,1,'#ffefc4');
      }
      for(let k=1;k<(split?4:3);k++)box(p,a+k*b/(split?4:3),k===2?11:16,3,k===2?62:57,'#354850d1');
      for(let j=0;j<38;j+=2)box(p,a+14+j*.48,69-j,16,2,'#fffee736');
      box(p,a,34,b,3,ink+'c8');box(p,a,37,b,1,ivory);
      box(p,x+1,5,7,72,'#111e26');box(p,x+1,6,2,69,'#d9d9b181');
      for(const y of [7,67]){box(p,x-2,y,13,5,'#797766');box(p,x,y,10,1,brass);box(p,x+3,y+2,3,2,ivory)}
      if(v%4===2)for(let k=0;k<b;k+=15)box(p,a+k,74,9,3,brass+'88');
    }
    box(p,0,78,w,3,ink);box(p,0,81,w,2,'#e4c590');wash(p,0,83,w,16,'#151d2888','#151d2800');
  }
  function wall(p,w,v,tone){
    const pitch=[155,234,184,142,212,270][v%6];
    const high=v%3===0,base=high?329:364,fluted=v%4===0;
    box(p,0,104,w,290,tone+(high?'44':'2e'));
    wash(p,0,103,w,90,'#18233169','#1f283000');
    box(p,0,base,w,39,tone+'7c');
    for(let x=16;x<w;x+=pitch){
      if(v%3!==2){
        for(const [dx,c] of [[0,'#2325304c'],[2,'#fff0b947'],[7,'#fff0b937']]){
          box(p,x+dx,115,2,base-119,c);box(p,x+dx,115+dx,pitch-2*dx,2,c);
          box(p,x+dx,base-9-dx,pitch-2*dx,1,c);
        }
      }
      if(fluted){
        box(p,x-8,106,16,base-104,tone+'59');
        for(let i=-6;i<7;i+=4)box(p,x+i,121,2,base-126,'#f6df9f4b');
        for(let y of [106,base-7]){box(p,x-12,y,24,7,tone);box(p,x-13,y,26,2,brass)}
      }
      for(let j=0;j<2;j++){
        const a=x+j*pitch/2;box(p,a,base+6,pitch/2-9,26,'#1d212d4d');
        box(p,a+2,base+8,pitch/2-12,22,tone+'99');box(p,a+2,base+31,pitch/2-10,1,'#ffedc46b');
      }
    }
    box(p,0,base-4,w,6,tone);box(p,0,base-4,w,1,ivory+'af');
    for(let x=3;x<w;x+=9+(v%3)*4)box(p,x,97,v%2?4:7,3,'#e7cf958c');
    for(let i=0;i<w*2;i++){
      const x=(i*157+i*i*13)%w,y=112+(i*67+i*i*7)%274;
      box(p,x,y,1+i%6,1,i%2?'#301e2317':'#fff6cc1c');
    }
  }
  function rays(p,w,v,top,bright){
    const gap=[411,513,378,472,589][v%5],dir=v%2?1:-1;
    for(let a=-gap+65+v*31;a<w+gap;a+=gap){
      for(let y=top;y<620;y+=3){
        const floor=y>=415,x=a+dir*((y-top)*.24+(floor?(y-415)*.73:0));
        const opacity=floor?(y>578?'0e':bright?'31':'21'):bright?'19':'0d';
        for(let i=0;i<3;i++)box(p,x+i*49,y,44,3,'#fff0bb'+opacity);
        if(floor&&(y-415)%55<3)box(p,x,y,148,3,'#49393018');
      }
    }
  }
  function parquet(p,w,v){
    const h=24+v%3*6,band=v%2?470:560;
    wash(p,0,415,w,205,'#28182759','#40292a00','#1a182451');
    if(v%3!==2&&v>3)for(let y=416;y<620;y+=3){
      for(let x=0;x<w;x+=h*2){
        const dx=y%h;
        box(p,x+dx,y,h,3,'#f6d2910e');box(p,x+h*2-dx,y,2,3,'#3a201c15');
        box(p,x+dx,y,2,3,'#ffeece24');
      }
    }
    if(v%3!==1){
      for(let y of [band,band+9]){
        box(p,0,y,w,3,'#3a2b2e95');box(p,0,y+3,w,1,'#edce9388');
      }
      for(let x=0;x<w;x+=h)box(p,x,band+5,v%2?4:13,2,'#ead3a56b');
    }
  }
  function rail(p,w,v,y){
    const step=32+v%4*8;
    for(let x=5;x<w;x+=step){
      box(p,x,y,4,44,ink+'c9');box(p,x,y,1,42,brass);
      if(v%2)for(let k=-8;k<=8;k+=2)for(let d of [-1,1])box(p,x+step/2+d*(9-Math.abs(k)),y+20+k,2,3,ink+'a8');
      else{box(p,x-2,y+5,8,5,ink);box(p,x-1,y+5,6,2,brass)}
    }
    for(const b of [y,y+42]){box(p,0,b,w,5,ink);box(p,0,b,w,2,brass)}
  }
  function pendant(p,x,y,v){
    const r=6+v%4*2;
    box(p,x-1,0,3,y,ink);box(p,x,0,1,y,brass);
    halo(p,x,y,48+r*3,'#ffd8896b');
    for(const dx of (v%2?[-r*2,0,r*2]:[0])){
      const a=x+dx,b=y+(dx?-10:0);
      if(dx)box(p,Math.min(x,a),b+6,Math.abs(dx),2,brass);
      dot(p,a,b,r,'#dca64f');dot(p,a,b,r-2,'#fff2be');dot(p,a-2,b-1,3,'#fffced');
      box(p,a-4,b-r-3,9,5,'#81633a');box(p,a-3,b-r-3,6,1,brass);
      if(v%3===1)box(p,a-r-1,b+3,r*2+3,2,'#926036');
    }
  }
  // Different ways of admitting light, from a screened print cabinet to a glazed roof.
  function canopy(p,w,id,f,i,tone){
    const dim=/^(room(8b|9bis|42|46|47)|tempII)$/.test(id);
    const nouveau=f===6,roof=f===8||f===4;
    if(dim){
      wash(p,0,0,w,88,'#151d28','#424552',tone);
      for(let x=0;x<w;x+=84){
        box(p,x,2,78,68,'#1c24315c');box(p,x,2,1,68,'#bead9045');
        for(let y=8;y<70;y+=8)box(p,x+1,y,76,2,'#9fa99d37');
      }
      box(p,0,76,w,7,'#161d29');box(p,0,77,w,1,brass);
      for(let x=86;x<w;x+=184)pendant(p,x,77,i%3*2);
    }else if(roof){
      const pitch=f===8?168:228;
      wash(p,0,0,w,86,'#54737e','#b4ced2','#f4eccf');
      for(let x=-pitch;x<w+pitch;x+=pitch){
        for(let y=0;y<80;y+=2){
          const dx=Math.round((40-y)*.57);
          box(p,x+dx,y,9,2,ink);box(p,x+dx+8,y,2,2,'#889491');
          for(let j=1;j<4;j++)box(p,x+dx+pitch*j/4,y,2,2,'#53676d');
          box(p,x+dx+15,y,14,2,'#fffff52b');
          if(y>=44)box(p,x+pitch-(80-y)*1.2-22,y,5,2,'#34454b');
        }
      }
      for(let y of [4,39,77]){box(p,0,y,w,5,ink);box(p,0,y+4,w,1,'#e3d09d')}
      for(let x=-22;x<w;x+=pitch){
        box(p,x-8,69,20,12,ink);box(p,x-6,72,16,2,'#7f8a84');
        box(p,x-1,75,4,3,'#c6b998');
      }
    }else if(nouveau){
      glass(p,w,0,'#394b43');
      for(let x=35;x<w;x+=154){
        for(let d of [-1,1])for(let k=0;k<41;k++){
          const rise=Math.round(Math.sin(k/40*Math.PI)*16);
          box(p,x+d*k,61-rise,2,3,'#466856');box(p,x+d*k,64-rise,2,2,'#d6b65d');
          if(k%13===3)dot(p,x+d*k,58-rise,3,'#936345');
        }
        dot(p,x,47,7,'#446557');dot(p,x,45,5,'#daa449');dot(p,x,43,3,ivory);
        box(p,x-1,52,3,19,'#466856');
      }
    }else glass(p,w,(f+i*3)%12,tone);
  }
  function readingRoom(p){
    for(let a of [313,530]){
      const w=196;
      box(p,a+10,200,w,211,'#17192545');box(p,a,189,w,220,'#392e29');
      wash(p,a+4,194,w-8,207,'#816045','#574233');
      for(let x=a+11;x<a+w-12;x+=88){
        box(p,x,203,86,75,'#302c2a');
        for(let j=0;j<9;j++){
          const h=37+hash(x+j)%27;
          box(p,x+3+j*9,276-h,7,h,['#695849','#59635b','#7a5141','#b6a980'][hash(x*j)%4]);
          box(p,x+4+j*9,282-h,5,2,brass);box(p,x+4+j*9,268,5,4,'#d0bc8e');
        }
        box(p,x,279,86,4,'#a7835e');box(p,x+1,203,2,71,'#ffe5b277');
        for(let j=0;j<6;j++){
          const y=288+j*18;
          box(p,x,y,84,16,'#987253');box(p,x+1,y+1,82,1,'#d6ab77');
          box(p,x+1,y+4,82,11,'#735138');box(p,x+29,y+4,25,9,'#473527');
          box(p,x+31,y+5,21,6,brass);box(p,x+34,y+6,15,3,ivory);
        }
      }
      box(p,a-5,184,w+10,8,'#725643');box(p,a-5,183,w+10,2,'#d3b17e');
      box(p,a-2,396,w+4,8,'#503727');box(p,a-2,396,w+4,1,brass);
    }
    pendant(p,505,164,8);halo(p,505,317,184,'#ffdf8e39');
  }
  function landing(p,w,id){
    const level=Number(id.slice(-1));
    if(!Number.isInteger(level))return;
    const colors=['#44554d','#50433b','#914e40','#4e526b','#736354','#3b5868'];
    const color=colors[level];
    for(const a of [70,w-121]){
      box(p,a,106,51,305,color);box(p,a+4,108,2,298,brass);
      box(p,a+46,108,1,298,ivory);box(p,a+10,112,31,289,'#23252c45');
      for(let y=123;y<359;y+=39)box(p,a+11,y,29,1,brass+'9c');
      for(let n=0;n<=level;n++)box(p,a+12,391-6*n,27,2,brass);
    }
    box(p,0,410,w,4,color);box(p,0,411,w,1,brass);
    for(let x=0;x<w;x+=84){
      box(p,x,571,82,19,color+'9c');box(p,x+1,573,80,1,brass);
      for(let k=-6;k<=6;k+=2)box(p,x+36+Math.abs(k),580+k,14-2*Math.abs(k),2,brass+'97');
    }
  }
  function finish(p,w,id){
    if(window.ORSAY_RECAST?.backdrop(p,w,id)){
      if(id==='room42')readingRoom(p);
      return;
    }
    if(!p?.createRadialGradient)return;
    p.save();
    const [f,i]=lookup.get(id)||[-1,0],v=hash(id)%10;
    const terrace=/^(rodin|middleSouthWing|terrace1870|terrace1880|medalBridge|westMiddleWing)$/.test(id);
    if(f>=0){
      const tone=tones[f];
      if(!/^pav/.test(id)&&id!=='tempI')canopy(p,w,id,f,i,tone);
      if(f<10&&!/^pav|^temp|^west28$|^room5[78]$/.test(id))wall(p,w,(f*3+i)%18,tone);
      if(id==='room42')readingRoom(p);
      if(f===10){
        landing(p,w,id);
        const level=Number(id.slice(-1));
        if(Number.isInteger(level)){
          // Landing courses echo the floor count, away from lift controls.
          for(let n=0;n<=level;n++)box(p,0,364+n*6,w,3,tone+'9c');
        }
        for(let x=134;x<w;x+=304)pendant(p,x,119,2+v%4);
      }
    }
    if(terrace)rail(p,w,v%8,354);
    if(id==='terrace5'||id==='cafeWest'){
      for(let j=0;j<5;j++){
        const a=145+j*145,b=78+(j*31)%75;
        for(const d of [-1,1])for(let k=0;k<7;k++)box(p,a+k*d,b-Math.round(Math.sin(k*.3)*3),2,2,'#304857bc');
      }
      halo(p,w-165,42,190,'#fff5cf95');
    }
    if(id==='nave'||id==='restaurant'||id==='feteHall'||id==='campana'||id==='groundCafe'){
      const gap=id==='nave'?395:id==='campana'?246:298;
      for(let x=gap/2;x<w;x+=gap){
        if(id==='feteHall'&&x>350&&x<550)continue;
        if(id!=='nave')pendant(p,x,id==='restaurant'?105:86,5+v%7);
        halo(p,x,144,175,'#ffcf794a');halo(p,x,487,105,'#ffe3ad39');
      }
    }
    if(!/^stair/.test(id)){
      if(f>=0&&f!==10)parquet(p,w,(f+i)%10);
      if(!/^(room(8b|9bis|42|46|47)|tempII)$/.test(id))rays(p,w,v,f<0?52:102,terrace||/nave|west28|campana|terrace5/.test(id));
      if(id==='west28'||id==='campana'){
        const center=id==='west28'?252:w*.61;
        for(let y=-50;y<=50;y+=2){
          const width=165*Math.sqrt(1-y*y/2500);
          box(p,center-width+y*.66,521+y,width*2,2,'#ffe7ac30');
          for(let n=-2;n<=2;n++)if(Math.abs(n*54)<width)box(p,center+y*.66+n*54,521+y,5,2,'#34263238');
        }
      }
    }else{
      wash(p,0,0,w,360,'#1323377d','#ffdd9314');
      for(let x=100;x<w;x+=320)pendant(p,x,84,6);
    }
    p.restore();
  }
  function vista(p,x,y,half,base,v=hash(player.zone)%16){
    const w=half*2,left=x-half,b=base-54;
    p.save();p.beginPath();p.rect(left,y,w,base-y);p.clip();
    const a=v%4+3,h=y+Math.round((base-y)*.32);
    wash(p,left,y,w,b-y,ink,tones[v%tones.length],'#cebea2');
    box(p,left+6,h-28,w-12,30,ink);
    for(let j=0;j<a;j++){
      const step=(w-14)/a;
      wash(p,left+8+j*step,h-25,step-2,24,'#73949c','#fff0c5');
    }
    box(p,left+4,h,w-8,3,brass);box(p,left,h+4,w,4,ink+'6b');
    const dx=half*.52;
    for(const sign of [-1,1]){
      const post=x+sign*dx;
      box(p,post-2,h+9,4,b-h-12,ink+'76');box(p,post-2,h+9,1,b-h-12,ivory+'b4');
      box(p,post-3,h+9,7,5,brass+'98');
    }
    box(p,left,b-9,w,8,ink+'af');box(p,left,b-9,w,2,ivory+'a8');
    for(let j=0;j<54;j+=2){
      const dx=(54-j)*.28;
      box(p,left+dx,b+j,w-2*dx,2,'#ffe6ac37');
      box(p,left+dx+4,b+j,2,2,'#ffe6ac94');
    }
    for(let j=0;j<half;j+=2){
      const rise=(v%4===0?0:Math.round(Math.pow(1-j/half,2)*(22+v%4*9)));
      for(const z of [left+j,x+half-j-2]){
        box(p,z,y,2,rise,ink);box(p,z,y+rise,2,4,brass);
      }
    }
    for(const z of [left,x+half-6]){
      box(p,z,y,6,base-y,ink+'a0');box(p,z+2,y,1,base-y,brass+'ae');
    }
    p.restore();
  }
  function frame(p,x,y,w,h,v=hash(player.zone+':'+x)%24){
    if(w<39||h<36)return;
    const edge=['#744831','#443431','#826548','#262f34','#785b3a','#50453a'][v%6];
    const rim=['#edcd81','#b6a587','#f6dda6','#d1b481'][v%4];
    const pitch=[8,15,23,12][Math.floor(v/6)];
    for(let b of [y-7,y+h+4]){
      box(p,x-6,b,w+12,3,edge);box(p,x-6,b,w+12,1,rim);
      for(let u=x+6;u<x+w-4;u+=pitch)box(p,u,b+1,v%2?3:1,2,rim);
    }
    for(let a of [x-7,x+w+4]){
      box(p,a,y-6,3,h+12,edge);box(p,a,y-6,1,h+12,rim);
      for(let b of [y-6,y+h+3]){
        box(p,a-1,b,5,5,rim);box(p,a,b+1,3,3,edge);box(p,a,b+1,2,2,ivory);
      }
    }
  }
  function base(p,x,y,w,v,glassCase){
    const tone=tones[v%tones.length];
    box(p,x+3,y+2,w-6,22,tone+'75');box(p,x+3,y+2,w-6,2,'#ffedc499');
    for(let a of [x+6,x+w-10]){
      box(p,a,y+4,4,19,'#2629327c');box(p,a,y+4,1,18,ivory+'a6');
    }
    for(let a=x+14;a<x+w-15;a+=8+v%4*5)box(p,a,y+6,2,v%2?12:4,'#f5dda365');
    box(p,x-1,y+23,w+2,3,tone);
    if(glassCase){
      for(let a of [x+3,x+w-5])box(p,a,y-86,2,87,'#dbf8ffb3');
      box(p,x+3,y-87,w-6,2,'#e4f6eed9');
      for(let k=0;k<28;k++)box(p,x+8+k*.38,y-52-k,5,1,'#fffce743');
    }
  }
  function furniture(p,x,w,style,v=hash(player.zone)%16){
    const tone=tones[v%tones.length];
    box(p,x+4,448,w-7,3,'#1b162834');
    if(style==='chair'){box(p,x+14,421,24,5,tone);return}
    const y=style==='stone'?417:style==='settee'?436:style==='drawers'?409:414;
    box(p,x+5,y,w-10,5,tone+'ac');box(p,x+6,y,w-12,1,brass);
    for(let a=x+10;a<x+w-8;a+=9+v%4*6)box(p,a,y+2,2,2,ivory+'99');
    if(style==='settee')box(p,x+10,407,w-20,18,tone+'77');
    if(style==='drawers')for(let d of [0,8,16])for(let a of [x+18,x+w-24])box(p,a,y+4+d,6,2,brass);
  }
  // Share object identity, not just the URL. A second Image can still be
  // pending on the first frame after a warm decode, especially on file://.
  const plates=new Map();
  function plate(url){
    if(!plates.has(url)){
      const image=new Image();
      image.src=url;
      plates.set(url,image);
    }
    return plates.get(url);
  }
  window.ORSAY_ATELIER=Object.freeze({plate,finish,glass,wall,rail,pendant,parquet,vista,frame,base,furniture,hash,tones});
})();

;
// orsay-people.js
// Fictional museum visitors. Appearance is stable across all four directions;
// these profiles describe designed characters, not real museum staff.
(() => {
  const profiles={
    player:{name:'绿衣旅行者',gender:'男',age:'青年',hairStyle:'侧分短发',hair:'#333b35',skin:'#c79a78',rise:0,shoulders:7,face:11,bag:'backpack',coat:'#466861',trousers:'#46544e'},
    reception:{name:'入口接待员',gender:'女',age:'成年',hairStyle:'低盘发',hair:'#302d2c',skin:'#d2ac8e',rise:-1,shoulders:6,face:10,bag:null,coat:'#45555a',trousers:'#38464a',uniform:'staff'},
    entranceWoman:{name:'栗发长外套访客',gender:'女',age:'成年',hairStyle:'齐肩发',hair:'#714630',skin:'#c99776',rise:0,shoulders:6,face:10,bag:'crossbody',coat:'#a0806b',trousers:'#514b43',longCoat:true},
    entranceMan:{name:'卷发眼镜访客',gender:'男',age:'青年',hairStyle:'卷发',hair:'#3d322b',skin:'#ac7755',rise:-2,shoulders:8,face:12,bag:null,coat:'#787d8a',trousers:'#414851',glasses:true},
    cafeHostWoman:{name:'咖啡厅迎宾员',gender:'女',age:'成年',hairStyle:'栗色短波波头',hair:'#6d4937',skin:'#d7ad8d',rise:1,shoulders:6,face:10,bag:null,coat:'#4c5e56',trousers:'#454c45',uniform:'host'},
    cafeHostMan:{name:'咖啡厅服务员',gender:'男',age:'成年',hairStyle:'贴头短发',hair:'#2c2d2a',skin:'#825c43',rise:-2,shoulders:8,face:12,bag:null,coat:'#475b51',trousers:'#38483f',uniform:'host',beard:'#40382e'},
    cafeGuestWoman:{name:'马尾裙装访客',gender:'女',age:'青年',hairStyle:'马尾',hair:'#4b3027',skin:'#bc8d6d',rise:-1,shoulders:6,face:10,bag:'shoulder',coat:'#9a7264',trousers:'#564a49',skirt:true},
    cafeGuestOlder:{name:'灰发眼镜访客',gender:'男',age:'年长',hairStyle:'灰发侧分',hair:'#b5b5a9',skin:'#c89f83',rise:1,shoulders:8,face:12,bag:null,coat:'#697887',trousers:'#545b5f',glasses:true,cardigan:true},
    galleryWoman:{name:'围巾短发访客',gender:'女',age:'成年',hairStyle:'黑色短波波头',hair:'#302e2c',skin:'#d1aa8a',rise:1,shoulders:6,face:10,bag:'shoulder',coat:'#8b5147',trousers:'#535349',scarf:'#c8b99b'},
    ochre:{name:'赭黄风衣访客',gender:'女',age:'成年',hairStyle:'低盘发',hair:'#453029',skin:'#a76d51',rise:-1,shoulders:7,face:10,bag:'crossbody',coat:'#bc8742',trousers:'#4b4347',longCoat:true},
    indigo:{name:'靛蓝外套访客',gender:'男',age:'成年',hairStyle:'贴头短发',hair:'#25242a',skin:'#805137',rise:-2,shoulders:8,face:11,bag:'backpack',coat:'#49567b',trousers:'#353641',beard:'#34292c'},
    plum:{name:'梅紫开衫访客',gender:'女',age:'年长',hairStyle:'灰色波波头',hair:'#c6bbac',skin:'#c78d69',rise:1,shoulders:6,face:10,bag:'shoulder',coat:'#815a70',trousers:'#454250',glasses:true,cardigan:true},
    linen:{name:'亚麻夹克访客',gender:'男',age:'青年',hairStyle:'卷发',hair:'#684231',skin:'#dba883',rise:0,shoulders:7,face:11,bag:null,coat:'#c4ad85',trousers:'#525d66',scarf:'#934930'},
    sage:{name:'青灰裙装访客',gender:'女',age:'青年',hairStyle:'齐肩发',hair:'#29212b',skin:'#b77753',rise:0,shoulders:6,face:10,bag:'crossbody',coat:'#799087',trousers:'#483f4b',skirt:true},
    galleryMan:{name:'白发胡须访客',gender:'男',age:'年长',hairStyle:'灰白短发',hair:'#ccc9ba',skin:'#b58a6e',rise:-1,shoulders:8,face:12,bag:null,coat:'#414d5b',trousers:'#4d514d',beard:'#b8b5a6'}
  };
  // Wardrobe, silhouette and accessories are stable for the whole trip.
  const visitors=[
    ['room7','linen','蓝帽速写生','#335982','#e3ae46'],
    ['room8a','plum','松绿披肩','#40726b',null,'#c97755'],
    ['room8b','entranceMan','米白毛衣','#dcc99e','#683f35'],
    ['room8c','sage','绯红长裙','#aa4940',null,'#edc781'],
    ['room9','indigo','驼色呢衣','#b98a54','#333948'],
    ['room10a','entranceWoman','青瓷色大衣','#60918e',null,'#ffdc97'],
    ['room18','galleryMan','银发摄影者','#566456','#714639'],
    ['room55','sage','橘红针织衫','#bf5b36','#e6b672'],
    ['room56','ochre','紫藤风衣','#846288',null,'#efe1be'],
    ['room59','plum','灰蓝开衫','#4d6991','#a74d43'],
    ['room61','linen','浅绿亚麻衫','#91a883',null,'#673e37'],
    ['room64','entranceMan','玫瑰棕外套','#935b52','#284d4b'],
    ['room69a','cafeGuestWoman','蓝裙访客','#464d83',null,'#d99374'],
    ['room70','indigo','芥黄夹克','#c18e38',null,'#4b6575'],
    ['room72','galleryWoman','蓝灰短衣','#527790','#f2cf84'],
    ['room39','galleryMan','赭红外套','#894934',null,'#c2b176'],
    ['room41','ochre','苔色长衣','#677049','#8b4039'],
    ['room46','sage','紫红裙装','#974a68',null,'#e7b56a'],
    ['west33','entranceMan','雾灰大衣','#9e9d92','#3e4c6c']
  ];
  visitors.forEach(([zone,from,name,coat,hat,scarf],i)=>{
    profiles['guest'+i]={...profiles[from],name,coat,hat,scarf,camera:i%4===2};
  });
  profiles.railLady={...profiles.ochre,name:'旅行者',skirt:true,hat:'#a87345',longCoat:true,scarf:'#eed8ae'};
  profiles.railMan={...profiles.galleryMan,name:'乘客',hat:'#443735',longCoat:true};
  profiles.beret={...profiles.sage,name:'红帽速写生',hat:'#b53226',coat:'#385682',scarf:'#ffd05d',bag:'backpack'};
  for(const profile of Object.values(profiles))Object.freeze(profile);
  Object.freeze(profiles);

  function draw({x,y,facing='down',step=0,coat,scale=1,role='visitor',appearance='player',bow=0,gesture=false,seat=0,leaflet=false},rect,shade){
    const person=profiles[appearance]||profiles.player;
    const p=(dx,dy,w,h,color)=>rect(x+dx*scale,y+dy*scale,w*scale,h*scale,color);
    const side=facing==='left'||facing==='right',right=facing==='right',back=facing==='up';
    // Side poses are one drawing mirrored at the character's centre, including
    // nose, fringe, bags and apron. Both feet remain on the existing floor plane.
    const q=side?(dx,dy,w,h,color)=>p(right?dx:-dx-w,dy,w,h,color):p;
    const clothing=coat||person.coat,dark=shade(clothing,-.24),light=shade(clothing,.18);
    const skin=person.skin,skinShade=shade(skin,-.13),skinLight=shade(skin,.12);
    const hair=person.hair,hairLight=shade(hair,.19),hairDark=shade(hair,-.13);
    // One foot stays planted for each half-cycle, even when speed varies.
    const gait=typeof step==='object'&&step!==null;
    const walking=side&&(gait||step==='walk'),pace=gait?18:Math.round(8*scale);
    const cycle=gait?step.phase*2*pace:walking?((right?x:-x)%(2*pace)+2*pace)%(2*pace):0;
    const phase=cycle%pace/pace,alternate=cycle>=pace;
    const lift=walking||gait?Math.sin(Math.PI*phase):0;
    const stride=walking?0:gait?Math.round(2*Math.cos(Math.PI*cycle/pace)):(step?2:0),rise=person.rise;
    const bobUp=Math.round(lift*scale*.7)/scale;
    const top=-10+rise-bobUp,head=-25+rise+bow-bobUp;
    const shoulder=person.shoulders,pants=person.trousers,foot='#29322f';
    const uniform=person.uniform||(role==='host'||role==='staff'?role:null);

    const heel=15+seat*3;
    p(-10,heel,20,2,'#252a2a20');p(-7,heel+1,14,1,'#252a2a2a');

    // Legs are independently readable beneath short jackets, coats and skirts.
    const legTop=person.skirt?9:person.longCoat?7:4;
    if(seat){
      for(const dx of [-6,1]){
        p(dx,6,5,heel-5,pants);p(dx,7,5,4,shade(pants,.18));p(dx,10,5,2,shade(pants,-.2));
        p(dx-1,heel,7,2,foot);p(dx,heel,4,1,shade(pants,.3));
      }
    }else if(walking){
      const plant=(.5-phase)*pace/scale;
      const swing=(smooth(phase)-.5)*pace/scale;
      function leg(offset,raised,color){
        const ankle=15-raised;
        const knee=(legTop+ankle)/2;
        const bend=offset*.5+raised*.75;
        for(let row=legTop;row<ankle;row++){
          const dx=row<knee?bend*(row-legTop)/(knee-legTop):bend+(offset-bend)*(row-knee)/(ankle-knee);
          q(dx-2,row,4,1.15,color);
        }
        q(offset-2.5,ankle,7,2,foot);
        q(offset-1.5,ankle,4,1,shade(color,.24));
      }
      const raised=Math.round(2*lift);
      leg(alternate?plant:swing,alternate?0:raised,shade(pants,-.2));
      leg(alternate?swing:plant,alternate?raised:0,pants);
    }else if(side){
      q(-4-stride,legTop,4,15-legTop,pants);q(1+stride,legTop,4,15-legTop,shade(pants,-.18));
      q(-5-stride,15,7,2,foot);q(1+stride,15,7,2,foot);
      q(-4-stride,15,4,1,shade(pants,.26));q(2+stride,15,4,1,shade(pants,.17));
    }else if(gait){
      for(let i=0;i<2;i++){
        const planted=i===Number(alternate),px=i?1:-6;
        const depth=(back?-1:1)*(planted?.5-phase:smooth(phase)-.5);
        const heelY=15+Math.round(depth*4-(planted?0:lift*3));
        const leg=i?shade(pants,-.17):pants;
        p(px,legTop,5,heelY-legTop,leg);
        p(px+1,heelY-5,3,2,shade(leg,.2));
        p(px-1,heelY,7,2,foot);p(px,heelY,4,1,shade(leg,.31));
      }
    }else{
      p(-6,legTop,5,15+stride-legTop,pants);p(1,legTop,5,17-stride-legTop,shade(pants,-.16));
      p(-7,14+stride,7,2,foot);p(1,16-stride,7,2,foot);
      p(-6,14+stride,4,1,shade(pants,.28));p(2,16-stride,4,1,shade(pants,.2));
    }

    if(side){
      q(-5,top,10,16-rise,clothing);q(-5,top+1,2,14-rise,light);q(3,top+1,2,14-rise,dark);
      if(person.longCoat){q(-5,3,11,6,clothing);q(-5,8,11,1,dark)}
      if(person.skirt){q(-5,1,11,4,dark);q(-6,5,13,3,dark);q(-7,8,14,2,shade(clothing,-.16))}
      const arm=walking?Math.round(-3*Math.cos(Math.PI*cycle/pace)):0;
      q(-1,top+2,4,6,shade(clothing,-.08));
      q(-1+arm/2,top+7,4,6-stride,shade(clothing,-.08));q(arm,top+12-stride,3,4,skin);
      q(4,top+2+stride,2,8-stride,dark);q(4,top+10,2,3,skinShade);
      q(-2,top-2,5,2,skinShade);
      q(3,top,2,3,light);
      if(person.cardigan){q(3,top+3,1,11,'#c3bfae');q(4,top+5,1,1,'#333e40');q(4,top+9,1,1,'#333e40')}
      if(person.bag==='backpack'){
        q(-8,top+5,4,11,'#8a8067');q(-8,top+5,3,8,'#b5a483');q(-8,top+6,3,1,'#d2c09d');
      }else if(person.bag==='crossbody'||person.bag==='shoulder'){
        q(-2,top+1,1,12,'#b8a17a');q(-4,top+11,6,7,'#62523e');q(-4,top+11,6,2,'#b39a73');
      }
      if(uniform==='host'){
        q(4,top+6,2,11,'#dbd0b7');q(3,top+6,3,1,'#f2e7d0');q(4,top+1,1,5,'#ddd0b6');
      }
      if(uniform)q(3,top+4,2,2,'#ebd6a1');
      if(person.scarf){q(-3,top-1,7,3,person.scarf);q(3,top+2,2,6,shade(person.scarf,-.13))}
    }else{
      p(-shoulder+1,top-1,shoulder*2-2,2,light);
      p(-shoulder,top+1,shoulder*2,14-rise,clothing);
      p(-shoulder,top+2,2,12-rise,light);p(shoulder-2,top+2,2,12-rise,dark);
      p(-shoulder+1,5,shoulder*2-2,2,dark);
      p(-shoulder-2,top+3,3,9-stride,clothing);p(shoulder-1,top+3+stride,3,9-stride,dark);
      p(-shoulder-2,top+11-stride,3,4,skin);p(shoulder-1,top+11,3,4,skinShade);
      if(person.longCoat){p(-7,2,14,4,clothing);p(-8,6,16,3,clothing);p(-8,8,16,1,dark)}
      if(person.skirt){p(-6,1,12,3,dark);p(-7,4,14,4,dark);p(-8,8,16,2,shade(clothing,-.16))}
      p(-2,top-3,4,3,skinShade);
      if(back){
        p(-4,top+1,8,1,dark);
        if(person.bag==='backpack'){
          p(-5,top+5,10,10,'#8d8066');p(-4,top+5,8,8,'#b8a783');p(-3,top+5,6,1,'#d1c19c');p(-3,top+12,6,1,'#85785f');
          p(-6,top+1,1,12,'#c9b58f');p(5,top+1,1,12,'#c9b58f');
        }else if(person.bag==='crossbody'){
          for(let n=0;n<5;n++)p(-4+n,top+2+n*2,2,3,'#b8a17a');p(3,top+10,5,6,'#62523e');
        }else if(person.bag==='shoulder'){
          p(5,top+1,1,12,'#a68e66');p(5,top+11,5,6,'#675941');
        }
        if(uniform==='host'){p(-6,top+8,12,1,'#ddd0b6');p(-1,top+8,2,1,'#f2e7d0');p(0,top+9,1,5,'#ddd0b6')}
      }else{
        p(-4,top,3,2,light);p(1,top,3,2,light);
        p(0,top+3,1,11-rise,dark);
        if(person.cardigan){p(-1,top+2,2,12,'#c3bfae');p(0,top+5,1,1,'#343b3b');p(0,top+9,1,1,'#343b3b')}
        if(person.bag==='backpack'){p(-6,top+2,1,10,'#b7a482');p(5,top+2,1,10,'#b7a482')}
        if(person.bag==='crossbody'){
          for(let n=0;n<5;n++)p(-4+n,top+2+n*2,2,3,'#b8a17a');p(3,top+11,5,6,'#62523e');p(3,top+11,5,1,'#b39a73');
        }
        if(person.bag==='shoulder'){p(5,top+1,1,12,'#a68e66');p(5,top+11,5,6,'#675941');p(6,top+12,3,1,'#aa9472')}
        if(uniform==='host'){
          p(-4,top+7,8,10,'#d9cfb7');p(-3,top+7,6,1,'#eee3cd');p(-1,top+1,2,7,'#d9cfb7');p(-2,top+11,4,3,'#c3b9a2');
        }
        if(uniform==='staff'){p(-2,top+2,1,5,'#c5b991');p(1,top+2,1,5,'#c5b991')}
        if(uniform)p(3,top+4,2,2,'#ecd6a0');
      }
      if(person.scarf){p(-5,top-1,10,3,person.scarf);if(!back)p(3,top+2,2,7,shade(person.scarf,-.13))}
    }

    if(gesture&&side){
      q(1,-5,7,3,clothing);q(6,-7,4,4,light);q(9,-8,4,3,skin);q(11,-9,4,1,skinLight);
    }
    if(leaflet){
      p(-8,-2,8,8,'#e8d7ac');p(0,-2,8,8,'#fff2cf');p(-1,-2,1,8,'#b79869');
      p(-6,0,4,2,'#829883');p(2,0,5,1,'#a88c68');p(2,2,4,1,'#a88c68');
      p(-9,2,3,3,skin);p(6,2,3,3,skin);
    }
    const faceWidth=person.face,half=Math.floor(faceWidth/2),style=person.hairStyle;
    const bun=style==='低盘发',long=style==='齐肩发',bob=style.includes('波波头'),pony=style==='马尾',curly=style==='卷发';
    // Hair behind the face contributes to the silhouette, not just its colour.
    if(side){
      if(long){q(-6,head+2,5,15,hair);q(-7,head+8,3,10,hairDark)}
      if(bob){q(-6,head+2,4,11,hair);q(-6,head+10,4,4,hairDark)}
      if(bun){q(-8,head+5,4,4,hair);q(-9,head+6,2,2,hairLight)}
      if(pony){q(-8,head+5,4,3,hair);q(-9,head+8,3,7,hair);q(-10,head+13,3,3,hairDark);q(-7,head+6,1,2,'#ad8a68')}
      q(-4,head+2,9,11,skin);q(3,head+4,2,8,skinLight);q(5,head+7,2,2,skin);
      q(-5,head+1,10,3,hair);q(-5,head+3,3,7,hair);q(-4,head+2,1,5,hairLight);
      if(curly){q(-5,head-1,3,3,hair);q(-1,head-2,4,3,hair);q(3,head,3,4,hair);q(-7,head+2,3,4,hair);q(1,head-1,2,1,hairLight)}
      else{q(-4,head,7,2,hair);q(-3,head,5,1,hairLight)}
      if(bob){q(-5,head+3,3,10,hair);q(-4,head+12,3,2,hairDark);q(3,head+3,2,3,hair)}
      if(long){q(-5,head+3,3,14,hair);q(-4,head+5,1,10,hairLight);q(3,head+3,2,4,hair)}
      q(3,head+6,1,2,'#30342f');q(-2,head+7,2,3,skinShade);q(-1,head+7,1,2,skinLight);
      q(3,head+11,2,1,skinShade);
      if(person.glasses){q(1,head+5,4,1,'#555b52');q(1,head+6,1,3,'#555b52');q(1,head+8,4,1,'#555b52');q(4,head+6,1,2,'#555b52');q(-1,head+6,2,1,'#555b52')}
      if(person.beard){q(1,head+10,4,3,person.beard);q(0,head+12,4,2,person.beard);q(2,head+10,3,1,shade(person.beard,.18))}
    }else{
      if(long){p(-half-1,head+2,faceWidth+2,15,hair);p(-half-2,head+8,2,10,hairDark);p(half,head+7,2,10,hair)}
      if(bob){p(-half-1,head+2,faceWidth+2,12,hair);p(-half-1,head+10,faceWidth+2,3,hairDark)}
      p(-half,head+2,faceWidth,11,skin);p(half-2,head+4,2,8,skinShade);
      p(-half-1,head+6,1,4,skin);p(half,head+6,1,4,skinShade);
      p(-half-1,head+1,faceWidth+2,3,hair);p(-half+1,head,faceWidth-2,2,hair);p(-half+1,head,Math.max(3,faceWidth-5),1,hairLight);
      if(curly){for(const [dx,dy,w,h] of [[-7,2,3,4],[-5,-1,4,3],[-1,-2,4,3],[3,-1,3,4],[5,2,3,3]])p(dx,head+dy,w,h,hair);p(-3,head-1,2,1,hairLight)}
      if(back){
        p(-half,head+3,faceWidth,9,hair);p(-half+1,head+3,2,7,hairLight);p(half-2,head+5,2,7,hairDark);
        if(long){p(-half,head+10,faceWidth,7,hair);p(-half+1,head+9,2,7,hairLight);p(half-2,head+10,2,7,hairDark)}
        if(bob){p(-half,head+10,faceWidth,4,hair);p(-half+1,head+13,faceWidth-2,1,hairDark)}
        if(bun){p(-3,head+8,6,5,hairDark);p(-2,head+8,4,1,hairLight);p(-1,head+9,3,3,hair)}
        if(pony){p(0,head+7,4,3,hairDark);p(1,head+10,4,7,hair);p(2,head+16,3,2,hairDark);p(0,head+9,4,1,'#ad8a68')}
      }else{
        p(-half,head+3,2,4,hair);p(half-2,head+3,2,3,hairDark);
        if(bun){p(-half-1,head+4,2,5,hair);p(half-1,head+4,2,5,hair)}
        if(bob||long){p(-half-1,head+3,2,bob?10:14,hair);p(half-1,head+3,2,bob?10:14,hairDark);p(-half+1,head+3,3,2,hair)}
        if(pony){p(-half,head+3,faceWidth,2,hair);p(half,head+6,2,8,hairDark)}
        p(-3,head+6,1,2,'#30342f');p(2,head+6,1,2,'#30342f');p(0,head+8,1,2,skinShade);p(-1,head+11,3,1,skinShade);
        if(person.glasses){
          for(const left of [-5,1]){p(left,head+5,4,1,'#555b52');p(left,head+8,4,1,'#555b52');p(left,head+6,1,2,'#555b52');p(left+3,head+6,1,2,'#555b52')}
          p(-1,head+6,2,1,'#555b52');
        }
        if(person.beard){p(-4,head+10,8,2,person.beard);p(-3,head+12,6,2,person.beard);p(-1,head+11,3,1,shade(person.beard,-.22))}
      }
    }
    if(appearance==='player'){
      // Vermilion neckerchief and a brass clasp stay legible against warm wood and dark slate.
      q(-5,top-2,side?10:11,3,'#822f25');q(-5,top-2,side?9:10,2,'#d55531');
      q(-4,top-2,4,1,'#ffb96b');
      if(side){
        q(3,top,2,5,'#ca4926');q(-9,top+6,4,8,'#744b31');
        q(-9,top+5,4,4,'#bd7944');q(-8,top+8,2,2,'#ffd389');
        q(-6,head+1,5,1,'#74604b');
      }else if(back){
        p(-5,top+5,10,10,'#733f26');p(-4,top+6,8,8,'#b97642');
        p(-5,top+5,10,4,'#d69559');p(-4,top+5,8,1,'#edbc78');
        p(-1,top+8,2,4,'#65442f');p(-1,top+9,2,2,'#ffda8d');
      }else{
        for(const dx of [-5,4])p(dx,top+1,1,9,'#dfac70');
        p(1,top+1,2,5,'#b9472f');p(0,top+1,2,3,'#f07c41');
      }
    }
    if(person.hat){
      const c=person.hat;
      q(-6,head,12,4,c);q(-4,head-2,8,3,c);
      q(-6,head+3,side?15:12,2,shade(c,-.28));q(-4,head-1,7,1,shade(c,.3));
    }
  }
  // Coordinates refer to visible labels in this rendering, never to navigation targets.
  // A companion shares the route, with a short delay when setting off.
  const walks={
    room9bis:[['plum',290,433,1950]],
    room40:[['ochre',252,426,1920,'indigo']],
    room42:[['plum',390,526,720]],
    room43:[['linen',249,427,3100]],
    room45:[['sage',318,458,2700,'galleryWoman']],
    room47:[['indigo',358,492,4100]],
    room57:[['ochre',283,465,2200]],
    room58:[['linen',278,470,600,'plum']],
    room60:[['sage',310,437,1870]],
    room62:[['indigo',336,477,3330]],
    room65:[['plum',321,451,1800]],
    room66:[['ochre',300,466,780]],
    room69b:[['sage',280,404,2600]],
    groundEntrance:[['linen',279,394,2100,'ochre']],
    terrace1880:[['indigo',640,832,1800],['sage',1630,1890,5600,'linen']],
    westMiddleWing:[['plum',710,933,2470,'ochre'],['indigo',1710,1975,3300]],
    middleSouthWing:[['sage',751,1040,4800],['linen',1920,2240,3020,'galleryWoman']],
    pav3:[['ochre',320,490,2700]],
    pav4:[['indigo',276,415,1500]],
    west:[['plum',453,524,650]],

    room7:[['galleryMan',232,405,1900]],
    room8a:[['galleryWoman',376,551,1800]],
    room8b:[['entranceMan',380,570,4600]],
    room8c:[['cafeGuestOlder',380,563,5100]],
    room9:[['galleryWoman',382,572,3100]],
    room10a:[['entranceWoman',265,454,2300,'galleryMan']],
    room18:[['cafeGuestOlder',329,510,4000]],
    room55:[['galleryMan',326,480,5000]],
    room56:[['galleryWoman',273,534,6300]],
    room59:[['entranceWoman',388,547,400,'entranceMan']],
    room61:[['galleryWoman',289,419,1100]],
    room64:[['galleryMan',305,492,2600]],
    room69a:[['cafeGuestWoman',364,515,1900]],
    room70:[['entranceWoman',346,539,2700]],
    room72:[['cafeGuestOlder',238,412,5300]],
    room39:[['galleryMan',301,436,4100]],
    room41:[['cafeGuestWoman',386,539,2400]],
    room46:[['galleryWoman',286,461,1700]],
    west33:[['cafeGuestOlder',139,256,4450]],
    seine1:[['galleryWoman',428,673,720,'cafeGuestOlder'],['indigo',1760,2050,5230]],
    seine2:[['entranceMan',541,783,3100],['ochre',1110,1330,2300,'plum']],
    lille1:[['galleryWoman',402,584,450],['linen',1720,1930,3100]],
    lille2:[['cafeGuestWoman',608,825,2500],['sage',1740,1990,780,'plum']],
    rodin:[['entranceMan',907,1055,1600,'entranceWoman'],['ochre',360,570,2890]],
    terrace1870:[['galleryWoman',560,796,3400]],
    wing:[['galleryWoman',414,639,800],['entranceMan',1774,2087,2020],['plum',958,1210,1740],['linen',2570,2710,4300]],
    west29:[['galleryWoman',122,269,0,'entranceMan'],['ochre',418,481,1700]],
    west30:[['galleryMan',162,330,7800],['indigo',466,535,3400]],
    west31:[['cafeGuestWoman',126,296,3200],['plum',426,482,1300]],
    west32:[['entranceWoman',324,510,1400,'cafeGuestOlder'],['linen',710,903,4200,'sage']],
    room1:[['cafeGuestOlder',402,517,700],['indigo',182,270,1500]],
    room2:[['entranceMan',554,697,4500]],
    room3:[['entranceWoman',345,483,4500,'galleryMan']],
    room4:[['cafeGuestWoman',325,419,3800]],
    room5:[['galleryMan',207,287,2400],['ochre',522,662,720,'linen']],
    room6:[['galleryWoman',345,472,6700],['plum',636,735,150]],
    room12:[['entranceWoman',676,787,1200]],
    room14:[['entranceMan',350,459,2300,'galleryWoman'],['sage',625,748,2150]],
    room38:[['galleryMan',313,481,6200]],
    room44:[['cafeGuestWoman',405,506,3000]],
    room63:[['galleryWoman',491,674,1100]],
    room68:[['cafeGuestOlder',337,502,4700]],
    main:[['galleryWoman',815,1002,3200,'entranceWoman'],['galleryMan',1502,1644,8700],['ochre',285,502,1270],['plum',1170,1290,3600]],
    groundAisle:[['entranceMan',715,812,0],['entranceWoman',1245,1312,5100],['galleryMan',2410,2540,7400],['sage',150,310,1700,'linen'],['ochre',2100,2240,2600]]
  };
  visitors.forEach(([zone],i)=>walks[zone][0][0]='guest'+i);
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=n=>{const u=clamp(n);return u*u*(3-2*u)};
  // Match the playable character, with a small allowance for the rear aisle.
  const guestScale=()=>studyScale*.96;
  const seed=Date.now()%850;
  const yielding=new Map();
  function giveWay(track,time,x,viewerX,viewerY){
    // Keep the same side until the player passes, even when the two centres coincide.
    const dx=x-viewerX,dy=viewerY-458;
    let state=yielding.get(track);
    if(!state||time<state.time||time-state.time>500){
      state={time,amount:0,side:0};yielding.set(track,state);
    }
    const near=smooth((109-Math.abs(dx))/65)*smooth((88-Math.abs(dy))/50);
    if(near>0&&!state.side)state.side=dx<0?-1:1;
    const limit=(time-state.time)/520;
    const delta=Math.max(-limit,Math.min(limit,near-state.amount));
    state.direction=Math.abs(delta)>.0001?Math.sign(delta)*state.side:0;
    state.amount+=delta;
    if(state.amount<.01&&!near)state.side=0;
    state.time=time;
    return state;
  }
  function galleryWalk(track,time,paint,viewerX,viewerY,still,minY){
    const [lead,start,end,delay,partner]=track;
    const duration=(end-start)*17,period=duration+(partner?6100:4550)+delay%720;
    const phase=(time+delay)%(2*period);
    const returning=phase>=period,elapsed=phase%period;
    const at=ms=>returning?end-(end-start)*clamp(ms/duration):start+(end-start)*clamp(ms/duration);
    const wait=elapsed-duration;
    const aside=still?{amount:0,side:0}:giveWay(track,time,at(elapsed)+(partner?22:0),viewerX,viewerY);
    for(let i=0;i<(partner?2:1);i++){
      const follows=partner&&(returning?i===1:i===0);
      const local=elapsed-(follows?210:0);
      const moving=local>=0&&local<duration;
      const reading=smooth((wait-250-i*270)/500)*smooth((2450-wait)/500);
      const talking=partner&&wait>2700+i*300&&wait<4670+i*350;
      const velocity=(moving?(returning?-1:1)/17:0)+(aside.direction||0)*39/520;
      const facing=velocity?(velocity<0?'left':'right'):talking?(i?'left':'right'):'up';
      const x=Math.round(at(local)+i*44+aside.side*aside.amount*39);
      const camera=profiles[lead]?.camera&&!i&&!velocity&&wait>800&&wait<2250;
      const retreat=i?0:Math.round(13*smooth(wait/700)*smooth((2550-wait)/710));
      const stepping=retreat>0&&retreat<13;
      const y=Math.max(minY,Math.round(459-6*aside.amount+i*3)+retreat);
      draw({x,y,scale:guestScale(),appearance:i?partner:lead,facing:stepping&&wait<700?'down':facing,
        step:velocity?'walk':stepping?{phase:retreat/36}:0,bow:Math.round(2*reading),
        gesture:!velocity&&talking&&!i&&wait<3830},paint,pigmentShade);
      if(camera){
        for(const d of [-1,1]){
          paint(x+d*14-3,y-25,7,18,profiles[lead].coat);
          paint(x+d*14-3,y-33,7,9,profiles[lead].skin);
        }
        paint(x+11,y-39,9,12,'#242731');paint(x+13,y-37,5,6,'#a6c5c6');
      }
    }
  }
  // The right end of the clock-room bench leaves the socket interaction at x=210 clear.
  function benchReader(time,paint){
    const t=time%15000;
    const approach=clamp(t/1700)-clamp((t-11700)/1700);
    const seat=smooth((t-1900)/520)-smooth((t-10900)/520);
    const reading=t>3150&&t<9850;
    const moving=t<1700||(t>11700&&t<13400);
    draw({x:Math.round(366-89*approach),y:Math.round(467-6*seat),seat,
      facing:moving?(t<1700?'left':'right'):'down',scale:guestScale(),
      appearance:'cafeGuestOlder',step:moving?'walk':0,
      leaflet:reading,bow:reading&&t<8050?2:0},paint,pigmentShade);
  }
  // Decorative actors share the player sprite renderer, but own no collision or door state.
  function tourGroup(time,paint,origin){
    const t=time%26200;
    const anchor=origin+205*(clamp((t-5800)/4400)-clamp((t-18900)/4400));
    const outbound=t<17000;
    const walking=t>=5800&&t<10200||t>=18900&&t<23300;
    const show=t%13100;
    draw({x:anchor,y:452,appearance:'reception',scale:guestScale(),
      facing:walking?(outbound?'right':'left'):show<3300?'right':'up',
      gesture:show>750&&show<2800,bow:show<620?1:0,step:walking?'walk':0},paint,pigmentShade);
    for(const [i,name] of ['entranceWoman','cafeGuestOlder','entranceMan'].entries()){
      const local=t-320-i*225;
      const moving=local>=5800&&local<10200||local>=18900&&local<23300;
      const x=origin+46+i*37+205*(clamp((local-5800)/4400)-clamp((local-18900)/4400));
      draw({x,y:i===1?470:462,scale:guestScale(),appearance:name,
        facing:moving?(outbound?'right':'left'):show<3200+i*320?'left':'up',
        step:moving?'walk':0,leaflet:i===1&&show>4100&&show<5600},paint,pigmentShade);
    }
  }
  function sketcher(t,paint,x){
    const studying=t%8200<2840;
    draw({x:x-30,y:460,scale:guestScale(),appearance:'cafeGuestWoman',coat:'#677689',
      facing:studying?'up':'right',gesture:!studying,bow:studying?0:1},paint,pigmentShade);
    // Small folding easel and a wash of colour on the study.
    paint(x-18,487,40,3,'#382e232e');
    for(let i=0;i<12;i++)for(const side of [-1,1])paint(x+side*(4+i),451+i*3,4,4,'#795338');
    paint(x,421,4,63,'#986e44');paint(x-16,427,34,32,'#906640');
    paint(x-14,429,30,27,'#f6eacf');paint(x-12,432,26,11,'#aec9cb');
    paint(x-12,442,26,10,'#98a584');paint(x-7,437,5,10,'#576c59');
    paint(x-19,456,40,4,'#b78751');
    if(!studying){
      const h=Math.round(3*Math.sin(t/260));
      for(let i=0;i<8;i++)paint(x-19+i*2,450-i+h,3,2,'#523b29');
      paint(x-5,443+h,3,3,'#ad6947');
    }
  }
  function service(t,paint,start,end){
    const duration=(end-start)*15,turn=duration+3800;
    const time=t%(2*turn),go=clamp(time/duration),back=clamp((time-turn)/duration);
    const x=start+(end-start)*(go-back),moving=time<duration||time>=turn&&time<turn+duration;
    const y=465;
    draw({x,y,scale:guestScale(),appearance:'cafeHostMan',facing:moving?(time<duration?'right':'left'):'up',
      step:moving?'walk':0,bow:time>duration+400&&time<duration+1700?2:0},paint,pigmentShade);
    if(time<duration+300){
      paint(x+5,y-9,26,3,'#745639');paint(x+6,y-11,24,2,'#dec796');
      paint(x+13,y-18,9,7,'#fff0cf');paint(x+22,y-17,3,4,'#e8d8b4');
      paint(x+14,y-18,7,2,'#76462c');
      for(let n=0;n<3;n++){
        const age=(t/1450+n/3)%1;
        paint(x+17+Math.sin(age*6)*3,y-20-age*19,2,4,age<.5?'#fff7e7a0':'#fff7e74d');
      }
    }
  }
  // One visitor follows an entire connected gallery, pausing in front of
  // exhibits. Both sides project the same point, including the stride phase.
  const tours=new WeakMap();
  function promenade(group,zone,stamp,viewerX,pixel,still){
    if(!tours.has(group)){
      const stops=group.filter(a=>a.zone!=='core5').map(a=>{
        const focus={room43:505,room44:505,room45:505,west28:210,west29:299,west32:512,main:470};
        return a.offset+(focus[a.zone]||Math.round(a.width*.51));
      });
      const journey=stops.concat(stops.slice(1,-1).reverse());
      let duration=0;
      const legs=journey.map((start,i)=>{
        const end=journey[(i+1)%journey.length],look=3600+(i%3)*1250;
        const leg={start,end,look,at:duration,walk:Math.abs(end-start)*17};
        duration+=look+leg.walk;
        return leg;
      });
      tours.set(group,{duration,legs});
    }
    const {duration,legs}=tours.get(group);
    const phase=(stamp+group[0].zone.length*903)%duration;
    const leg=legs.find(a=>phase<a.at+a.look+a.walk);
    if(!leg)return;
    const elapsed=phase-leg.at,walking=elapsed>=leg.look;
    const globalX=Math.round(leg.start+(leg.end-leg.start)*clamp((elapsed-leg.look)/leg.walk));
    const item=group.find(a=>a.zone===zone),x=globalX-item.offset;
    if(x<item.left-35||x>item.right+35)return;
    const distance=Math.round(22*smooth(elapsed/700)*smooth((leg.look-elapsed)/690));
    const pass=still?0:Math.round(12*smooth((95-Math.abs(x-viewerX))/60));
    const approaching=elapsed<700,leaving=!walking&&elapsed>leg.look-690;
    const map=leg.look>4800&&elapsed>2200&&elapsed<leg.look-740;
    const facing=walking?(leg.end>leg.start?'right':'left'):leaving||map?'down':'up';
    draw({x:globalX,y:483-distance-pass,scale:guestScale(),
      appearance:group[0].zone==='core5'?'guest1':group[0].zone==='room3'?'guest4':'guest12',
      facing,step:walking?'walk':approaching||leaving?{phase:distance/36}:0,
      leaflet:map,bow:map||elapsed>1000&&elapsed<1650?2:0},
      (a,...args)=>pixel(a-item.offset,...args),pigmentShade);
  }
  function audience(zone,time,paint,viewerX=player.x,viewerY=415+(player.y-281)*205/339){
    const still=!!reduceAmbientMotion?.matches;
    const stamp=still?3800:time+seed;
    const pixel=(x,y,w,h,color)=>{
      paint.fillStyle=color;paint.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
    };
    // Both halves of a shared passage use the same phase and stride origin.
    const group=window.ORSAY_CONTINUOUS_ROOMS?.layouts?.find(g=>g.some(item=>item.zone===zone));
    const night=document.getElementById('scene')?.dataset?.light==='night';
    if(group)promenade(group,zone,stamp,viewerX,pixel,still);
    if(night&&!['groundCafe','museumRestaurant','main'].includes(zone))return;
    window.ORSAY_LIFE?.encounter(zone,stamp,pixel,viewerX,still);
    if(zone==='groundAisle')tourGroup(stamp,pixel,1610);
    if(zone==='main'){
      service(stamp+1700,pixel,2520,2930);
      if(night)return;
      tourGroup(stamp+3100,pixel,1970);
    }
    if(zone==='room11'||zone==='room13'||zone==='room67'||zone==='room71')sketcher(stamp,pixel,398);
    if(zone==='west')sketcher(stamp,pixel,302);
    if(zone==='museumRestaurant')service(stamp,pixel,220,669);
    if(zone==='groundCafe')service(stamp,pixel,580,680);
    if(zone==='west28')benchReader(stamp,pixel);
    // Tall object labels in the middle galleries end lower than the painting labels.
    const minY=zone==='room68'||zone==='room63'?464:449;
    for(const track of walks[zone]||[])galleryWalk(track,stamp,pixel,viewerX,viewerY,still,minY);
  }
  window.ORSAY_PEOPLE=Object.freeze({profiles,draw,audience,hasAudience:zone=>['west28','west','room11','room13','room67','room71','museumRestaurant','groundCafe'].includes(zone)||!!walks[zone]||!!window.ORSAY_CONTINUOUS_ROOMS?.layouts?.some(g=>g.some(item=>item.zone===zone))});
})();

;
// orsay-campana.js
(() => {
  'use strict';

  const backgroundSource = 'assets/scenes/campana.png';
  const wallEnd = 415;
  const paintedWallEnd = 804;
  const terraceX = 2580;
  const joinWidth = 188;
  let image;
  let scenery;
  let floorJoin;

  function prepareScenery() {
    if (scenery) return true;
    const floorHeight = H - wallEnd;
    if(window.ORSAY_RECAST){
      if(!window.ORSAY_RECAST.available('campana'))return false;
      const surface=document.createElement('canvas');
      surface.width=W - ROOM37_END;surface.height=H;
      if(!window.ORSAY_RECAST.backdrop(surface.getContext('2d'),surface.width,'campana'))return false;
      scenery=surface;
    }else{
      if (!image) {
        image=window.ORSAY_ATELIER?.plate(backgroundSource);
        if(!image){image=new Image();image.src=backgroundSource}
      }
      if (!image.complete || image.naturalHeight <= paintedWallEnd) return false;


      scenery = document.createElement('canvas');
      scenery.width = W - ROOM37_END;
      scenery.height = H;
      const paint = scenery.getContext('2d');
      paint.imageSmoothingEnabled = false;
      paint.drawImage(
        image, 0, 0, image.naturalWidth, paintedWallEnd, 0, 0, scenery.width, wallEnd
      );
      paint.drawImage(
        image, 0, paintedWallEnd, image.naturalWidth, image.naturalHeight - paintedWallEnd,
        0, wallEnd, scenery.width, floorHeight
      );

      window.ORSAY_ATELIER?.finish(paint,scenery.width,'campana');
    }
    // At the open join the café floorboards catch light into the end of room 37.
    floorJoin = document.createElement('canvas');
    floorJoin.width = joinWidth;
    floorJoin.height = floorHeight;
    const bridge = floorJoin.getContext('2d');
    bridge.translate(joinWidth, 0);
    bridge.scale(-1, 1);
    bridge.drawImage(scenery, 0, wallEnd, joinWidth, floorHeight, 0, 0, joinWidth, floorHeight);
    bridge.resetTransform();
    const fade = bridge.createLinearGradient(0, 0, joinWidth, 0);
    fade.addColorStop(0, '#0000');
    fade.addColorStop(.48, '#0003');
    fade.addColorStop(1, '#000f');
    bridge.globalCompositeOperation = 'destination-in';
    bridge.fillStyle = fade;
    bridge.fillRect(0, 0, joinWidth, floorHeight);
    return true;
  }

  function drawGalleryFloor() {
    if (prepareScenery()) ctx.drawImage(floorJoin, ROOM37_END - joinWidth, wallEnd);
  }

  function drawPier() {
    if (!scenery) return false;
    const x = ROOM37_END;
    rect(x - 8, 78, 16, 337, '#202d2d');
    rect(x - 5, 82, 4, 325, '#626259');
    rect(x + 4, 82, 2, 325, '#8b7455');
    rect(x - 12, 77, 24, 8, '#51534a');
    rect(x - 12, 406, 24, 9, '#2d3732');
    for (const y of [89, 138, 187, 236, 285, 334, 383]) {
      rect(x + 1, y, 3, 3, '#a28660');
    }
    return true;
  }

  function drawTerraceDoor() {
    if(window.ORSAY_RECAST?.portal(ctx,terraceX,87,226))return;
    const top = 226;
    const left = terraceX - 43;
    const opening = ctx.createLinearGradient(left + 12, top, left + 70, wallEnd);
    opening.addColorStop(0, '#264047');
    opening.addColorStop(.35, '#829e97');
    opening.addColorStop(.81, '#b3beb0');
    opening.addColorStop(1, '#776449');
    rect(left - 8, top - 10, 102, wallEnd - top + 16, '#192521');
    rect(left - 4, top - 5, 94, wallEnd - top + 4, '#675944');
    rect(left + 1, top, 84, wallEnd - top, '#252e2b');
    rect(left + 11, top + 13, 64, wallEnd - top - 13, opening);
    const terrace=window.ORSAY_PUBLIC_AREAS_ART?.terraceView('terrace5',SIDE_W,H);
    if(terrace&&scenicImageNearby(terraceX-43,86)){
      const shift=Math.round(Math.max(-1,Math.min(1,(terraceX-player.x)/270))*62);
      ctx.drawImage(terrace,380+shift,0,185,415,left+11,239,64,129);
      rect(left+11,239,64,129,'#53615728');
      rect(left+11,239,4,129,'#20302f64');
      rect(left+72,239,3,129,'#20302f50');
    }
    rect(left + 11, 365, 64, 3, '#9dada1');
    rect(left + 11, 368, 64, 47, '#a79a7e');
    polygon([[left + 11, 368], [left + 26, 368], [left + 21, 415], [left + 11, 415]], '#776b56');
    rect(left + 13, 386, 62, 3, '#c1ad88');
    polygon([[left + 1, top], [left + 11, top + 13], [left + 11, 415], [left + 1, 415]], '#393c32');
    polygon([[left + 85, top], [left + 75, top + 13], [left + 75, 415], [left + 85, 415]], '#59523e');
    rect(left - 5, top - 7, 96, 3, '#a48a5f');
    rect(left + 1, top, 3, wallEnd - top, '#b39768');
    rect(left + 81, top, 3, wallEnd - top, '#474337');
    rect(left - 5, 414, 96, 7, '#b2956a');
    rect(left, 421, 87, 3, '#493923');
    polygon([[left + 11, 424], [left + 75, 424], [left + 91, 449], [left + 7, 449]], '#f2c28a38');
  }

  function drawCachinThreshold() {
    const x = CAFE_CACHIN_PORTAL_X;
    const shadow = ctx.createLinearGradient(0, 534, 0, H);
    shadow.addColorStop(0, '#253b4600');
    shadow.addColorStop(1, '#293a4aae');
    polygon([[x - 40, 534], [x + 40, 534], [x + 62, H], [x - 62, H]], shadow);
    rect(x - 54, H - 7, 108, 4, '#9ca4a0');
  }

  function drawRoom() {
    if (!scenery) return false;
    ctx.drawImage(scenery, ROOM37_END, 0);
    drawTerraceDoor();
    drawCachinThreshold();
    return true;
  }

  const chairColors = {
    blue: {edge: '#2c4c52', face: '#6b9a9e', light: '#9bb5ad', shade: '#48787b'},
    ochre: {edge: '#5b462f', face: '#a87b49', light: '#c69e66', shade: '#83603d'}
  };

  function chair(x, y, color, scale) {
    const p = (dx, dy, w, h, fill) => rect(x + dx * scale, y + dy * scale, w * scale, h * scale, fill);
    p(-14, 27, 28, 4, '#221a1750');
    p(-11, 8, 3, 22, '#725436');
    p(9, 8, 3, 22, '#a08154');
    p(-10, 16, 22, 2, '#594834');
    // Two lobes share a central stem, as on Campana's petal-back chairs.
    for (const left of [-13, 1]) {
      p(left + 3, -25, 8, 2, color.edge);
      p(left + 1, -23, 12, 4, color.edge);
      p(left, -19, 14, 9, color.edge);
      p(left + 2, -10, 11, 4, color.edge);
      p(left + 4, -6, 7, 3, color.edge);
      p(left + 3, -23, 7, 2, color.light);
      p(left + 2, -21, 10, 10, color.face);
      p(left + 4, -11, 7, 4, color.shade);
    }
    p(-2, -6, 5, 13, color.edge);
    p(-12, 2, 25, 4, color.face);
    p(-14, 6, 29, 3, color.shade);
    p(-12, 9, 26, 2, color.edge);
    p(-9, 3, 19, 1, color.light);
  }

  function cafeTable({x, y, scale, guest, left, right}, t) {
    const p = (dx, dy, w, h, fill) => rect(x + dx * scale, y + dy * scale, w * scale, h * scale, fill);
    const shape = (points, fill) => polygon(points.map(([dx, dy]) => [x + dx * scale, y + dy * scale]), fill);
    shape([[-33, 37], [38, 37], [65, 43], [-48, 43]], '#241a1650');
    chair(x - 31 * scale, y + 9 * scale, chairColors[left], scale);
    chair(x + 31 * scale, y + 10 * scale, chairColors[right], scale);

    if (guest) {
      const seatX = x - 31 * scale, seatY = y - 3 * scale;
      const seatLevel = y + 9 * scale;
      const paintTorso = (px, py, w, h, fill) => {
        if (py < seatLevel) rect(px, py, w, Math.min(h, seatLevel - py), fill);
      };
      const facing = t % 8700 < 5700 ? 'right' : 'down';
      pixelVisitor(seatX, seatY, facing, 0, '#79858f', 1.52 * scale, 'guest', 'cafeGuestOlder', paintTorso);
      p(-27, 9, 14, 6, '#4b5556');
      p(-16, 12, 6, 11, '#424b4d');
      p(-16, 21, 10, 4, '#293537');
      p(-17, -3, 10, 3, '#bc9676');
    }

    p(-3, 5, 7, 28, '#3a322b');
    p(-3, 6, 2, 27, '#6a5340');
    p(-13, 32, 27, 5, '#352c25');
    p(-10, 32, 20, 2, '#6a5540');
    shape([[-18, -5], [18, -5], [25, 1], [23, 8], [-23, 8], [-25, 1]], '#443024');
    shape([[-17, -5], [17, -5], [24, 1], [18, 4], [-18, 4], [-24, 1]], '#876045');
    p(-17, -5, 34, 1, '#b28153');
    p(-21, 3, 42, 1, '#9b6c47');
    p(-1, -1, 14, 2, '#5b4738');
    p(0, -2, 12, 2, '#bcb9a8');
    p(3, -8, 6, 6, '#e2ddc4');
    p(4, -8, 5, 2, '#f6ebcb');
    p(9, -7, 3, 1, '#c6c5b1');
    p(10, -6, 2, 2, '#aaa99b');
    if(!reduceAmbientMotion?.matches)for(let i=0;i<2;i++){
      const f=(t/2600+x*.03+i*.5)%1;
      for(let j=0;j<5;j++)p(5+Math.round(Math.sin(f*8+j*.6)*2),-10-Math.round(18*f)-j*2,2,2,f<.48?'#fff8dc8a':f<.78?'#fff8dc54':'#fff8dc1a');
    }
  }

  const tables = [
    {x: 2528, y: 552, scale: 1.26, left: 'blue', right: 'ochre'},
    {x: 2761, y: 558, scale: 1.32, left: 'ochre', right: 'blue', guest: true},
    {x: 2920, y: 562, scale: 1.29, left: 'blue', right: 'ochre'}
  ];

  function drawForeground(t, playerY, drawPlayer) {
    if (!scenery) return false;
    if(reduceAmbientMotion?.matches)t=0;
    const walk=t%15900;
    const pace=walk<3800?walk:walk<8500?3800:Math.max(0,12300-walk);
    const moving=walk<3800||(walk>=8500&&walk<12300);
    const face=moving?(walk<3800?'right':'left'):(walk<8500?'up':'down');
    // Keep the moving guest clear of a traveller facing the window.
    const guestX=2658+Math.round(pace/27);
    const gap=guestX-player.x;
    const yieldBy=Math.abs(gap)<45&&playerY<510?Math.round(34*(1-Math.abs(gap)/45)):0;
    const layers = [
      {
        feet: 447-yieldBy + 16 * studyScale * .96,
        paint: () => pixelVisitor(
          guestX, 447-yieldBy, face, moving?'walk':0, '#85594e', studyScale * .96, 'visitor', 'galleryWoman'
        )
      },
      ...tables.map(table => ({feet: table.y + 40 * table.scale, paint: () => cafeTable(table, t)})),
      {feet: playerY + 16 * studyScale, paint: drawPlayer}
    ];
    layers.sort((a, b) => a.feet - b.feet);
    for (const layer of layers) layer.paint();
    return true;
  }

  window.ORSAY_CAMPANA = Object.freeze({drawGalleryFloor, drawPier, drawRoom, drawForeground});
})();

;
// orsay-impressionist-art.js
// Upper-gallery art study. Room geometry, artworks and viewing points are
// rendered by the normal walking scene, above these materials.
(() => {
  'use strict';

  const galleries = {
    west28: {lights: [251, 575], middle: '#4c504c', low: '#30342f', tone: '#454843', kind: 'clock'},
    west29: {lights: [124, 299, 461], ribs: [211, 382], middle: '#46545a', low: '#354148', finish: 'slate'},
    west30: {lights: [163, 335, 529], ribs: [215, 435], middle: '#48565d', low: '#35434b', finish: 'slate'},
    west31: {lights: [125, 304, 510], ribs: [218, 380], middle: '#515861', low: '#3a4349', kind: 'matte', finish: 'plaster'},
    west32: {lights: [290, 539, 744], ribs: [216, 447, 650, 855], middle: '#4f5558', low: '#393e43', kind: 'daylight', finish: 'plaster'},
    west33: {lights: [110, 369], ribs: [45, 238, 425], middle: '#41474b', low: '#2c3032', tone: '#393c3e', kind: 'prints', finish: 'cloth'},
    west: {lights: [186, 355, 522], ribs: [107, 282, 512], middle: '#48595d', low: '#354349', kind: 'soft', finish: 'slate'},
    hall35: {lights: [151, 284, 424], ribs: [63, 235, 411], middle: '#4c595e', low: '#384148', kind: 'matte', finish: 'plaster'},
    hall36: {lights: [271, 520, 770, 1021, 1160], ribs: [233, 467, 720, 969], middle: '#2b5d83', low: '#214460', kind: 'blue', finish: 'blue'},
    hall37: {lights: [125, 284, 417], ribs: [74, 214, 346], middle: '#2d5a7d', low: '#24465d', kind: 'blue', finish: 'blue'}
  };
  const oak = ['#65554b', '#6c5a4f', '#705d50', '#6a594e', '#745f51', '#6d5c51'];
  const shells = new Map();
  const frontPanels = new Map();
  const floorLine = 415;
  const shaftedWalls = {
    slate: {cap: 119, rail: 365, base: 397, ribs: 11},
    plaster: {cap: 126, rail: 361, base: 396, ribs: 16},
    cloth: {cap: 131, rail: 350, base: 396, ribs: 5},
    blue: {cap: 124, rail: 378, base: 398, ribs: 9}
  };

  function pigmentShift(hex, amount) {
    return '#' + hex.slice(1).match(/../g).map(pair => {
      const channel = parseInt(pair, 16);
      const next = amount < 0 ? channel * (1 + amount) : channel + (255 - channel) * amount;
      return Math.round(next).toString(16).padStart(2, '0');
    }).join('');
  }

  function fill(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function vertical(paint, x, y, width, height, stops) {
    const shade = paint.createLinearGradient(0, y, 0, y + height);
    for (const [step, color] of stops) shade.addColorStop(step, color);
    fill(paint, x, y, width, height, shade);
  }

  function shape(paint, points, color) {
    paint.fillStyle = color;
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    paint.fill();
  }

  function clip(paint, x, y, width, height, draw) {
    paint.save();
    paint.beginPath();
    paint.rect(x, y, width, height);
    paint.clip();
    draw();
    paint.restore();
  }

  function glow(paint, x, y, radius, color) {
    const tint = paint.createRadialGradient(x, y, 4, x, y, radius);
    tint.addColorStop(0, color);
    tint.addColorStop(1, '#0000');
    fill(paint, x - radius, y - radius, radius * 2, radius * 2, tint);
  }

  const grain = (x, y) => ((Math.imul(x + 371, 132049) ^ Math.imul(y + 73, 90127)) >>> 10) & 255;
  const firstTile = (period, offset) => Math.floor(offset / period) * period - offset;

  function glazing(paint, width, offset) {
    fill(paint, 0, 0, width, 103, '#263239');
    const bayWidth = 145;
    for (let x = firstTile(bayWidth, offset); x < width; x += bayWidth) {
      const paneX = x + 10;
      const paneY = 15;
      const paneWidth = bayWidth - 20;
      fill(paint, x + 6, 11, bayWidth - 12, 66, '#14232a');
      vertical(paint, paneX, paneY, paneWidth, 55, [
        [0, '#8ba9ad'], [.43, '#b8cecb'], [.8, '#d5ded1'], [1, '#aabfbb']
      ]);
      clip(paint, paneX, paneY, paneWidth, 55, () => {
        shape(paint, [[x + 40, 12], [x + 60, 12], [x + 27, 73], [x + 11, 73]], '#eef1d557');
        shape(paint, [[x + 67, 12], [x + 72, 12], [x + 43, 73], [x + 37, 73]], '#eef1d52d');
        for (let row = 19; row < 68; row += 5) {
          const slide = grain(x + offset, row) % 18;
          fill(paint, paneX + slide, row, 36 + slide, 1, '#f1f2da21');
        }
      });
      fill(paint, paneX, paneY, paneWidth, 2, '#d0dcd38c');
      fill(paint, paneX, 67, paneWidth, 2, '#819a99');
      fill(paint, x + 71, 15, 4, 55, '#516970');
      fill(paint, x + 71, 16, 1, 53, '#96aaaa');
      fill(paint, paneX, 41, paneWidth, 2, '#657d8299');
      shape(paint, [[x + 130, 3], [x + 145, 3], [x + 143, 84], [x + 127, 84]], '#27383e');
      shape(paint, [[x + 131, 5], [x + 135, 5], [x + 131, 79], [x + 128, 79]], '#60767b');
      fill(paint, x + 137, 12, 2, 62, '#182a32');
      fill(paint, x + 134, 15, 3, 3, '#b5beb3');
      fill(paint, x + 132, 71, 4, 3, '#7f9491');
    }
    fill(paint, 0, 0, width, 8, '#17262b');
    fill(paint, 0, 8, width, 2, '#7a918f');
    vertical(paint, 0, 78, width, 14, [[0, '#8b9f9d'], [.18, '#455861'], [1, '#24343b']]);
    fill(paint, 0, 92, width, 3, '#758982');
    fill(paint, 0, 95, width, 6, '#34454c');
    fill(paint, 0, 101, width, 3, '#191f26');
  }

  function slateWall(paint, width, pigment, palette, offset) {
    const trim = pigmentShift(palette.low, -.2);
    const rim = pigmentShift(palette.low, .19);
    vertical(paint, 0, 102, width, floorLine - 102, [
      [0, pigmentShift(palette.low, -.38)], [.16, pigmentShift(palette.middle, -.08)], [.48, palette.middle], [.71, pigment], [1, palette.low]
    ]);
    clip(paint, 0, 104, width, 288, () => {
      for (const x of palette.lights) {
        glow(paint, x, 196, palette.kind === 'prints' ? 90 : 119, palette.kind === 'blue' ? '#c1e4f431' : '#e8dcc028');
        glow(paint, x + 8, 269, 120, '#d7d8bd13');
      }
      // Flecks are fixed in room coordinates and sparse enough to sit behind
      // the display pictures and their original, high-contrast captions.
      for (let y = 112; y < 391; y += 4) {
        for (let x = firstTile(7, offset); x < width; x += 7) {
          const fleck = grain(x + offset, y);
          if (fleck < 37) fill(paint, x + fleck % 4, y, 1 + fleck % 4, 1, '#f1e7bc12');
          else if (fleck > 216) fill(paint, x + fleck % 4, y, 2 + fleck % 3, 2, '#1b242f17');
        }
      }
    });
    fill(paint, 0, 390, width, 25, trim);
    fill(paint, 0, 390, width, 2, rim);
    fill(paint, 0, 392, width, 3, palette.low);
    fill(paint, 0, 395, width, 2, pigmentShift(trim, -.14));
    fill(paint, 0, 407, width, 2, pigmentShift(rim, -.12));
    fill(paint, 0, 409, width, 6, pigmentShift(trim, -.25));

    if (palette.kind === 'daylight') {
      const farEdge = width - 88;
      shape(paint, [[farEdge - 165, 105], [farEdge - 81, 105], [farEdge + 19, 387], [farEdge - 45, 387]], '#d4e5e810');
      shape(paint, [[farEdge - 148, 105], [farEdge - 141, 105], [farEdge - 29, 387], [farEdge - 34, 387]], '#dbe6e822');
    }
    if (palette.kind === 'matte' || palette.kind === 'soft') {
      fill(paint, 0, 112, width, 1, '#b0b7aa29');
      fill(paint, 0, 115, width, 1, '#25343c62');
    }
    if (palette.kind === 'prints') {
      fill(paint, 0, 109, width, 3, '#252b2f');
      fill(paint, 0, 111, width, 1, '#79818270');
      for (const x of palette.lights) {
        fill(paint, x - 24, 108, 48, 4, '#333a3f');
        fill(paint, x - 20, 112, 40, 2, '#b4b19a');
      }
    }
  }

  function clockFoyer(paint, width) {
    // A masonry reveal provides scale behind the existing interactive clock.
    // It cannot be mistaken for a passage: the stone base is unbroken.
    const x = 252;
    shape(paint, [[x - 144, 370], [x - 144, 211], [x - 126, 154], [x - 84, 119], [x - 37, 103], [x + 38, 103], [x + 87, 121], [x + 128, 158], [x + 144, 209], [x + 144, 370]], '#676861');
    shape(paint, [[x - 132, 366], [x - 132, 210], [x - 115, 160], [x - 78, 129], [x - 33, 114], [x + 35, 114], [x + 80, 130], [x + 117, 161], [x + 132, 209], [x + 132, 366]], '#292f2d');
    fill(paint, x - 144, 369, 288, 8, '#7e8278');
    fill(paint, x - 144, 370, 288, 2, '#b7b9aa');
    fill(paint, x - 152, 377, 304, 6, '#222927');
    for (let i = -2; i <= 2; i += 1) {
      const rail = x + i * 55;
      fill(paint, rail, 385, 1, 23, '#1f2926');
      fill(paint, rail + 1, 385, 1, 23, '#888f7e35');
    }
    for (const edge of [47, width - 57]) {
      fill(paint, edge, 101, 12, 288, '#303734');
      fill(paint, edge + 2, 103, 2, 284, '#92959056');
      for (let y = 123; y < 381; y += 46) fill(paint, edge + 6, y, 2, 2, '#a8aa9b');
    }
  }

  function smokedOak(paint, width, height, offset) {
    fill(paint, 0, floorLine, width, height - floorLine, oak[0]);
    for (let row = 0, y = floorLine; y < height; row += 1) {
      const depth = 9 + row * 2;
      const pitch = 139 + row * 6;
      const stagger = (row * 59) % pitch;
      for (let x = firstTile(pitch, offset - stagger); x < width; x += pitch) {
        const tile = grain(x + offset, row);
        fill(paint, x, y, pitch - 1, depth - 1, oak[tile % oak.length]);
        fill(paint, x + 2, y + 1, pitch - 4, 1, '#b29a7866');
        fill(paint, x + pitch - 2, y + 2, 1, depth - 3, '#403b3664');
        fill(paint, x + 11, y + depth - 2, pitch - 24, 1, '#463f3a74');
        for (let stripe = 3; stripe < depth - 2; stripe += 2) {
          const knot = grain(x + offset, row * 23 + stripe);
          const start = x + 8 + knot % 43;
          fill(paint, start, y + stripe, 12 + knot % 57, 1, knot % 2 ? '#dac09a1c' : '#362d251a');
          if (knot < 42) fill(paint, start + 12, y + stripe + 1, 8 + knot % 8, 1, '#d4b49328');
        }
      }
      y += depth;
    }
    vertical(paint, 0, floorLine, width, 81, [[0, '#17212883'], [.24, '#18232832'], [1, '#26232200']]);
    vertical(paint, 0, height - 92, width, 92, [[0, '#211d1600'], [1, '#211d1679']]);
    clip(paint, 0, floorLine, width, height - floorLine, () => {
      const step = 270;
      for (let x = firstTile(step, offset) + 108; x < width + 160; x += step) {
        glow(paint, x + 24, floorLine + 83, 122, '#f9d69c57');
      }
    });
  }

  function wallJoinery(paint, w, palette) {
    const finish = shaftedWalls[palette.finish];
    if (!finish) return;
    const {cap, rail, base, ribs} = finish;
    const dark = pigmentShift(palette.low, -.25);
    const pale = pigmentShift(palette.middle, .26);
    const face = pigmentShift(palette.low, .07);
    const edge = pigmentShift(palette.low, .24);

    // The wall lining starts above the artwork rail and ends above the walking
    // floor. At no point do the wall bays create holes or new walk targets.
    vertical(paint, 0, 103, w, cap - 103, [[0,dark],[.42,face],[1,dark]]);
    fill(paint, 0, cap - 7, w, 2, pale);
    fill(paint, 0, cap - 3, w, 3, edge);
    fill(paint, 0, cap, w, 3, '#181e2660');
    vertical(paint, 0, rail, w, base - rail, [[0,dark],[.22,face],[.74,palette.low],[1,dark]]);
    fill(paint, 0, rail, w, 2, pale);
    fill(paint, 0, rail + 2, w, 4, edge);
    fill(paint, 0, rail + 6, w, 2, dark);
    fill(paint, 0, base, w, 3, edge);
    fill(paint, 0, base + 3, w, 3, dark);
    fill(paint, 0, floorLine - 4, w, 4, '#1e272d');

    for (const x of palette.ribs) {
      const left = x - Math.floor(ribs / 2);
      fill(paint, left - 3, cap + 4, ribs + 12, rail - cap - 1, '#161b241f');
      fill(paint, left, cap + 7, ribs, rail - cap - 11, face);
      fill(paint, left, cap + 7, 2, rail - cap - 11, edge);
      fill(paint, left + ribs - 2, cap + 8, 2, rail - cap - 12, dark);
      fill(paint, left - 3, cap + 3, ribs + 6, 5, edge);
      fill(paint, left - 2, cap + 8, ribs + 4, 2, dark);
      fill(paint, left - 3, rail - 5, ribs + 6, 4, face);
      fill(paint, left - 3, rail - 5, ribs + 6, 1, edge);
      fill(paint, left, rail + 9, 2, base - rail - 11, dark);
      fill(paint, left + 2, rail + 9, 1, base - rail - 11, edge);
    }
    if (palette.finish === 'cloth') {
      // Short woven runs stay inside the unobstructed wall field. A dark
      // textile field echoes the temporary-room treatment without creating art.
      for (let y = cap + 12; y < rail - 8; y += 4) {
        for (let x = y % 9; x < w; x += 12) {
          fill(paint,x,y,7,1,grain(x,y) > 95 ? '#e4d6bf10' : '#20242922');
        }
      }
    }
  }

  function divider(paint, x, material, side = 'both') {
    // These are cut faces around an open horizontal seam. Keep the flooring
    // shared along the whole chain and never paint a back-facing door here.
    const light = pigmentShift(material,.43);
    const shadow = pigmentShift(material,-.29);
    const inset = side === 'left' ? 0 : side === 'right' ? -8 : -5;
    const w = side === 'both' ? 10 : 8;
    fill(paint,x+inset,104,w,301,material);
    fill(paint,x+inset,106,2,297,light);
    fill(paint,x+inset+w-2,109,2,294,shadow);
    fill(paint,x+inset-3,100,w+6,6,light);
    fill(paint,x+inset-2,106,w+4,3,shadow);
    fill(paint,x+inset-3,403,w+6,8,material);
    fill(paint,x+inset-2,403,w+4,2,light);
    fill(paint,x+inset-2,410,w+4,5,shadow);
  }

  function drawMainPier(x) {
    divider(ctx, x, '#78827f');
    return true;
  }

  function drawDoor(zone, x, kind, width, top) {
    if (!(zone === 'west28' && kind === 'landmark')) return false;
    const left = x - width / 2;
    const right = x + width / 2;
    const base = floorLine;
    // Cut ashlar, a dark iron inner lining and a level stone sill. Leave the
    // original tower opening's width, height and threshold exactly in place.
    fill(ctx, left - 13, top - 12, width + 27, base - top + 15, '#242c2a');
    fill(ctx, left - 10, top - 9, width + 20, 10, '#a8a598');
    fill(ctx, left - 10, top - 9, width + 20, 2, '#c5c1b1');
    for (const edge of [left - 10,right]) {
      fill(ctx, edge, top + 1, 10, base - top - 1, '#8a8c7e');
      fill(ctx, edge + 1, top + 1, 2, base - top - 1, '#bab8a7');
      fill(ctx, edge + 7, top + 1, 2, base - top - 1, '#525951');
      for (let y = top + 38; y < base - 8; y += 38) {
        fill(ctx, edge + 1,y,8,1,'#ded5ba63');
        fill(ctx, edge + 1,y+1,8,1,'#454b427c');
      }
    }
    vertical(ctx,left,top,width,base-top,[[0,'#20282a'],[.7,'#424e48'],[1,'#5e6154']]);
    shape(ctx,[[left,top],[left+12,top+13],[left+12,base-9],[left,base]],'#59655e');
    shape(ctx,[[right,top],[right-10,top+13],[right-10,base-9],[right,base]],'#333e3d');
    shape(ctx,[[left+12,base-12],[right-10,base-12],[right,base],[left,base]],'#979484');
    fill(ctx,left-8,base,width+16,3,'#b8b5a1');
    fill(ctx,left-8,base+3,width+16,2,'#3c4641');
    return true;
  }

  function makeSurface(width, height) {
    const surface = document.createElement('canvas');
    surface.width = width;
    surface.height = height;
    const paint = surface.getContext('2d');
    return typeof paint?.createRadialGradient === 'function' ? {surface, paint} : null;
  }

  function drawShell({zone, width, height, pigment, offset = 0}) {
    const palette = galleries[zone];
    if (!palette) return false;
    const key = `${zone}:${width}:${height}:${pigment}:${offset}`;
    let surface = shells.get(key);
    if (!surface || window.ORSAY_RECAST?.stale(surface)) {
      const layer = makeSurface(width, height);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      glazing(paint, width, offset);
      slateWall(paint, width, palette.tone || pigment, palette, offset);
      wallJoinery(paint, width, palette);
      smokedOak(paint, width, height, offset);
      if (palette.kind !== 'clock') window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,'slate',offset);
      window.ORSAY_ATELIER?.finish(paint,width,zone);
      if (palette.kind === 'clock' && !window.ORSAY_RECAST?.loaded('passage')) clockFoyer(paint, width);
      if (offset) {
        divider(paint,54,'#6a716b','left');
        divider(paint,width-56,'#6a716b','right');
      }
      shells.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawMainShell({width, height, roomStart, roomEnd, campanaStart, pigment, blue, offset = 0}) {
    const span = Math.min(width, campanaStart);
    const key = `main:${span}:${height}:${roomStart}:${roomEnd}:${pigment}:${blue}:${offset}`;
    let surface = shells.get(key);
    if (!surface || window.ORSAY_RECAST?.stale(surface)) {
      const layer = makeSurface(span, height);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      glazing(paint, span, offset);
      for (const [start, end, tone, profile] of [
        [0, roomStart, pigment, galleries.hall35],
        [roomStart, roomEnd, blue, galleries.hall36],
        [roomEnd, span, blue, galleries.hall37]
      ]) {
        paint.save();
        paint.translate(start, 0);
        clip(paint, 0, 102, end - start, floorLine - 102, () => {
          slateWall(paint, end - start, tone, profile, offset + start);
          wallJoinery(paint, end - start, profile);
        });
        paint.restore();
      }
      smokedOak(paint, span, height, offset);
      window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,span,'slate',offset);
      window.ORSAY_ATELIER?.finish(paint,span,'main');
      shells.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawForeground({zone, left, right, height}) {
    if (!/^5-(?:2[9]|3[0-7])$/.test(zone)) return false;
    const top = 501;
    const width = right - left;
    const depth = height - top;
    if (width <= 0 || depth <= 15) return false;
    const isBlue = zone === '5-36' || zone === '5-37';
    const key = `${width}:${depth}:${isBlue}`;
    let surface = frontPanels.get(key);
    if (!surface) {
      const layer = makeSurface(width, depth);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      const colors = isBlue
        ? ['#638295', '#385773', '#233c51', '#9daeb4', '#25405a', '#5d7589', '#24364c']
        : ['#697871', '#42525a', '#2b373d', '#929b8a', '#233238', '#62766f', '#202d35'];
      vertical(paint, 0, 0, width, depth, [[0, colors[0]], [.08, colors[1]], [1, colors[2]]]);
      fill(paint, 0, 0, width, 3, colors[3]);
      fill(paint, 0, 5, width, 5, colors[4]);
      fill(paint, 2, 10, 3, depth - 15, colors[5]);
      fill(paint, width - 5, 10, 3, depth - 15, colors[6]);
      fill(paint, 0, depth - 6, width, 6, colors[6]);
      frontPanels.set(key, surface);
    }
    ctx.drawImage(surface, left, top);
    return true;
  }

  window.ORSAY_IMPRESSIONIST_ART = Object.freeze({drawShell, drawMainShell, drawForeground, drawMainPier, drawDoor});
})();

;
// orsay-sculpture-terrace-art.js
// Fixed-view art for the Lille terrace and its adjoining walkable strip.
// The nave view, rail and decorative finishes are graphic studies. Openings
// and artwork positions belong to the original navigation and display layers.
(() => {
  const horizon = 415;
  const bay = 266;
  let plate;

  function wash(paint, x, y, width, height, colors) {
    const fill = paint.createLinearGradient(0, y, 0, y + height);
    colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
    paint.fillStyle = fill;
    paint.fillRect(x, y, width, height);
  }

  function face(paint, points, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    if (!color) return;
    paint.fillStyle = color;
    paint.fill();
  }

  function mark(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function texture(paint, x, y, width, height, pigment, ink, salt) {
    for (let row = 0; row < height; row += 5) {
      const offset = (salt + row * 43) % 29;
      for (let col = offset; col < width - 6; col += 29) {
        const step = (row * 67 + col * 23 + salt * 11) % 37;
        if (step > 18) continue;
        mark(paint, x + col, y + row + step % 4, 2 + step % 5, 1 + step % 2, step % 2 ? pigment : ink);
      }
    }
  }

  function roof(paint, width) {
    wash(paint, 0, 0, width, 110, ['#273435', '#354344', '#222b2a']);
    for (let x = -9; x < width; x += 88) {
      mark(paint, x, 9, 86, 55, '#202a2b');
      mark(paint, x + 5, 13, 76, 46, '#748383');
      wash(paint, x + 8, 16, 70, 39, ['#819c9c', '#a9bdba', '#dce1cb']);
      face(paint, [[x + 11, 18], [x + 22, 18], [x + 53, 54], [x + 45, 54]], '#e5f0d945');
      mark(paint, x + 8, 33, 70, 2, '#778d8d');
      mark(paint, x + 37, 13, 5, 47, '#344546');
      mark(paint, x + 42, 15, 2, 43, '#acb9ae');
      mark(paint, x, 62, 86, 2, '#8a8372');
    }
    wash(paint, 0, 65, width, 21, ['#5b5f53', '#373d36', '#222d2d']);
    mark(paint, 0, 65, width, 2, '#9b9478');
    mark(paint, 0, 77, width, 2, '#211f18');
    for (let x = 8; x < width; x += 20) {
      mark(paint, x, 70, 3, 4, '#222b2a');
      mark(paint, x, 70, 2, 1, '#a49a7d');
    }
    mark(paint, 0, 86, width, 5, '#a59478');
    mark(paint, 0, 91, width, 4, '#cdbb98');
    mark(paint, 0, 95, width, 3, '#695c48');
  }

  function aperture(left, inset) {
    return [
      [left + 21 + inset, 267], [left + 21 + inset, 168 + inset / 2],
      [left + 33 + inset, 147 + inset / 2], [left + 57 + inset, 130 + inset / 2],
      [left + 81 + inset, 122 + inset], [left + 185 - inset, 122 + inset],
      [left + 209 - inset, 130 + inset / 2], [left + 233 - inset, 147 + inset / 2],
      [left + 245 - inset, 168 + inset / 2], [left + 245 - inset, 267]
    ];
  }

  function naveWindow(paint, left) {
    face(paint, aperture(left, -4), '#ccbb98');
    face(paint, aperture(left, 0), '#766957');
    face(paint, aperture(left, 4), '#433f39');
    paint.save();
    face(paint, aperture(left, 9));
    paint.clip();
    wash(paint, left + 29, 128, 210, 139, ['#739799', '#a8c1bd', '#e3ddbc']);
    const windows = [
      [41, 158, 88, 5], [74, 147, 91, 6], [109, 189, 94, 8],
      [45, 213, 180, 13], [150, 164, 61, 5]
    ];
    windows.forEach(([x, y, w, h]) => mark(paint, left + x, y, w, h, '#e4ebcc49'));
    for (let x = left + 41; x < left + 239; x += 24) {
      mark(paint, x, 123, 3, 144, '#4d6667');
      mark(paint, x + 3, 123, 1, 144, '#b9c4a9');
    }
    for (let y = 152; y < 267; y += 23) {
      mark(paint, left + 27, y, 211, 3, '#57706e');
      mark(paint, left + 27, y + 3, 211, 1, '#d1d9b9');
    }
    mark(paint, left + 130, 128, 6, 139, '#395353');
    mark(paint, left + 136, 128, 2, 139, '#b8c6af');
    face(paint, [[left + 115, 129], [left + 133, 129], [left + 232, 262], [left + 210, 262]], '#f5f3cd25');
    texture(paint, left + 29, 131, 208, 132, '#d9ebcb2d', '#46676b16', left);
    paint.restore();
    mark(paint, left + 18, 263, 230, 4, '#694f37');
    mark(paint, left + 16, 267, 235, 3, '#dec8a2');
    wash(paint, left + 18, 270, 230, 10, ['#aca087', '#797366']);
  }

  function distantNave(paint, width) {
    wash(paint, 0, 98, width, 317, ['#887a62', '#b8a990', '#90867a', '#504d43']);
    for (let y = 111; y < 274; y += 24) {
      mark(paint, 0, y, width, 1, '#574e3d51');
      mark(paint, 0, y + 1, width, 1, '#e6cda642');
    }
    texture(paint, 0, 101, width, 227, '#f5dab132', '#594f3e28', 89);
    for (let left = -23; left < width; left += bay) {
      naveWindow(paint, left);
      wash(paint, left, 104, 15, 228, ['#877660', '#b8a78b', '#706657']);
      mark(paint, left + 1, 110, 3, 211, '#d5bd96');
      mark(paint, left + 12, 110, 3, 211, '#706051');
      mark(paint, left - 4, 108, 21, 4, '#decca9');
      mark(paint, left - 3, 271, 19, 4, '#937f60');
      mark(paint, left - 3, 316, 20, 9, '#8a7e6c');
    }
    mark(paint, 0, 281, width, 2, '#e1cfae');
    mark(paint, 0, 284, width, 5, '#817767');
    for (let left = 11; left < width; left += 56) {
      mark(paint, left, 292, 41, 28, '#706a5e');
      wash(paint, left + 3, 295, 35, 22, ['#5d5c53', '#898478']);
      mark(paint, left + 4, 295, 32, 1, '#9e947d');
    }
    wash(paint, 0, 323, width, 92, ['#746e63', '#544f47', '#825f45']);
    for (let x = -72; x < width; x += 122) {
      face(paint, [[x, 381], [x + 53, 381], [x + 110, 414], [x + 22, 414]], '#c7ae7a42');
      mark(paint, x, 384, 54, 1, '#d8b88436');
    }
    mark(paint, 0, 371, width, 1, '#ba9b6951');
  }

  function terraceFloor(paint, width, height) {
    const planks = ['#9a7960', '#a48266', '#96765d', '#ae8c6c', '#9f7e62'];
    let y = horizon;
    let row = 0;
    while (y < height) {
      const depth = 15 + row;
      const length = 106 + row * 7;
      let index = 0;
      for (let x = -length * (row % 3) / 3; x < width; x += length) {
        const color = planks[(index * 7 + row * 11) % planks.length];
        mark(paint, x, y, length, depth, color);
        mark(paint, x, y, length, 1, '#564537');
        mark(paint, x, y + 1, length, 1, '#d4ac805f');
        mark(paint, x, y, 1, depth, '#624b36b0');
        mark(paint, x + 8, y + 6, length - 30, 1, '#f7ca9b39');
        mark(paint, x + 24, y + depth - 5, length - 44, 1, '#493b3029');
        index++;
      }
      y += depth;
      row++;
    }
    texture(paint, 0, horizon, width, height - horizon, '#ffe0b340', '#543a2530', 39);
    for (let x = 33; x < width; x += bay) {
      face(paint, [[x, 415], [x + 87, 415], [x + 221, 542], [x + 128, 542]], '#ffe5ae29');
      face(paint, [[x + 12, 420], [x + 52, 420], [x + 198, 541], [x + 155, 541]], '#f5d08d20');
      face(paint, [[x + 1, 415], [x + 4, 415], [x + 143, 558], [x + 140, 558]], '#4c493b33');
    }
    wash(paint, 0, 590, width, height - 590, ['#2f292100', '#2f29213b']);
  }

  function railing(paint, width) {
    mark(paint, 0, 331, width, 4, '#ad9c7a');
    wash(paint, 0, 335, width, 9, ['#53635c', '#292f29', '#232d2a']);
    for (let x = 14; x < width; x += 22) {
      mark(paint, x, 344, 3, 57, '#344744');
      mark(paint, x + 3, 344, 1, 57, '#9a9d7f');
      if (x % 3 === 0) mark(paint, x - 1, 365, 5, 7, '#63766a');
    }
    mark(paint, 0, 398, width, 5, '#303e36');
    mark(paint, 0, 403, width, 2, '#aaa387');
    wash(paint, 0, 406, width, 9, ['#cbb99b', '#776a55']);
    for (let x = 0; x < width; x += bay) {
      wash(paint, x, 334, 16, 78, ['#ad9e85', '#8f8066', '#655d4d']);
      mark(paint, x + 1, 336, 3, 72, '#d1c0a0');
      mark(paint, x + 13, 337, 3, 69, '#5d5648');
      mark(paint, x - 3, 330, 22, 4, '#d1b998');
      mark(paint, x - 3, 333, 22, 2, '#8d7c61');
      mark(paint, x - 3, 409, 22, 4, '#95846a');
    }
  }

  function drawShell({width, height}) {
    if (!plate || window.ORSAY_RECAST?.stale(plate) || plate.width !== width || plate.height !== height) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const paint = canvas.getContext?.('2d');
      if (!paint?.createLinearGradient) return false;
      roof(paint, width);
      distantNave(paint, width);
      terraceFloor(paint, width, height);
      railing(paint, width);
      window.ORSAY_ATELIER?.finish(paint,width,'terrace1880');
      plate = canvas;
    }
    ctx.drawImage(plate, 0, 0);
    return true;
  }

  function drawPlinth({x, w, base}) {
    polygon([[x - 8, base + 22], [x + w + 9, base + 22], [x + w + 27, base + 29], [x - 22, base + 30]], '#332d2663');
    rect(x - 3, base - 4, w + 6, 8, '#d5c4a3');
    rect(x - 3, base - 4, w + 6, 2, '#ede1c3');
    rect(x - 3, base + 2, w + 6, 2, '#ac9879');
    rect(x + 3, base + 4, w - 6, 23, '#9c8a73');
    rect(x + 4, base + 5, 6, 21, '#c1ae8e');
    rect(x + w - 11, base + 5, 7, 21, '#786957');
    rect(x + 9, base + 6, w - 20, 2, '#b8a385');
    rect(x + 5, base + 23, w - 10, 1, '#ab9577');
    rect(x + 1, base + 26, w - 2, 4, '#6d6254');
    rect(x + 3, base + 26, w - 6, 1, '#ac997e');
    rect(x + 12, base + 11, w - 24, 10, '#897965');
    rect(x + 13, base + 12, w - 26, 8, '#a69279');
    rect(x + 15, base + 12, w - 30, 1, '#c0a98b');
    return true;
  }

  window.ORSAY_SCULPTURE_TERRACE_ART = Object.freeze({drawShell, drawPlinth});
})();

;
// orsay-fete-hall-art.js
// Fixed-view ornament study based on the museum's Salle des Fêtes venue photos.
// The source image of the tondo, digital guides, and both doors remain live layers.
(() => {
  'use strict';

  const wallEnd = 415;
  const paintedWallEnd = 781;
  let image;
  let plate;

  function prepare() {
    if (plate) return true;
    if(window.ORSAY_RECAST){
      if(!window.ORSAY_RECAST.available('feteHall'))return false;
      const surface=document.createElement('canvas');
      surface.width=SIDE_W;surface.height=H;
      if(!window.ORSAY_RECAST.backdrop(surface.getContext('2d'),surface.width,'feteHall'))return false;
      plate=surface;
    }else{
      if (!image) {
        image=window.ORSAY_ATELIER?.plate('assets/scenes/salle-des-fetes.png');
        if(!image){image=new Image();image.src='assets/scenes/salle-des-fetes.png'}
      }
      if (!image.complete || image.naturalHeight <= paintedWallEnd) return false;

      plate = document.createElement('canvas');
      plate.width = SIDE_W;
      plate.height = H;
      const paint = plate.getContext('2d');
      paint.imageSmoothingEnabled = false;
      paint.drawImage(image, 0, 0, image.naturalWidth, paintedWallEnd, 0, 0, SIDE_W, wallEnd);
      paint.drawImage(
        image, 0, paintedWallEnd, image.naturalWidth, image.naturalHeight - paintedWallEnd,
        0, wallEnd, SIDE_W, H - wallEnd
      );
      window.ORSAY_ATELIER?.finish(paint,SIDE_W,'feteHall');
    }
    return true;
  }

  function ceilingArtwork() {
    const x = 450, y = 43;
    const radiusX = 38, radiusY = 34;
    const art = scenicImage(room51CeilingNote, {x: x - radiusX, width: radiusX * 2});
    if (!art.complete || !art.naturalWidth || !art.naturalHeight) return;
    const scale = Math.max(2 * radiusX / art.naturalWidth, 2 * radiusY / art.naturalHeight);
    const width = art.naturalWidth * scale, height = art.naturalHeight * scale;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(art, x - width / 2, y - height / 2, width, height);
    ctx.restore();
  }

  function door(x) {
    if(window.ORSAY_RECAST?.portal(ctx,x,94,226))return;
    const top = 255;
    const height = wallEnd - top;
    const reveal = ctx.createLinearGradient(x - 32, top, x + 19, wallEnd);
    reveal.addColorStop(0, '#34383a');
    reveal.addColorStop(.57, '#828f87');
    reveal.addColorStop(1, '#b5b8a2');
    rect(x - 46, top - 8, 92, height + 10, '#79563a');
    rect(x - 42, top - 5, 84, height + 6, '#ddbd88');
    rect(x - 38, top, 76, height, '#534a38');
    rect(x - 29, top + 10, 58, height - 10, reveal);
    polygon([[x - 38, top], [x - 29, top + 10], [x - 29, wallEnd], [x - 38, wallEnd]], '#77694c');
    polygon([[x + 38, top], [x + 29, top + 10], [x + 29, wallEnd], [x + 38, wallEnd]], '#5f523d');
    polygon([[x - 29, 378], [x + 29, 378], [x + 29, wallEnd], [x - 29, wallEnd]], '#9a8162');
    rect(x - 29, 378, 58, 2, '#b9a581');
    rect(x - 45, top - 7, 90, 3, '#f3d5a1');
    rect(x - 39, wallEnd - 2, 78, 5, '#b29163');
    rect(x - 39, wallEnd + 3, 78, 3, '#62472d');
    polygon([[x - 29, 422], [x + 29, 422], [x + 50, 452], [x - 50, 452]], '#ebc18534');
  }

  function drawHall() {
    if (!prepare()) return false;
    ctx.drawImage(plate, 0, 0);
    ceilingArtwork();
    door(550);
    door(FETE_BRIDGE_PORTAL_X);
    return true;
  }

  function drawForeground({left, right, height}) {
    if (!plate) return false;
    const base = 501;
    const width = right - left;
    rect(left, base, width, height - base, '#4b362c');
    rect(left, base, width, 4, '#d4b68a');
    rect(left, base + 4, width, 5, '#ac805a');
    rect(left, base + 9, width, 4, '#3e2e26');
    rect(left + 5, base + 13, width - 10, height - base - 20, '#5c4335');
    for(let x=left+21;x<right-16;x+=97){
      const span=Math.min(86,right-x-13);
      if(span<15)break;
      rect(x,base+24,span,height-base-47,'#71523d');
      rect(x+2,base+26,span-4,height-base-51,'#4f392e');
      rect(x+4,base+27,span-8,1,'#ad8660');
      rect(x+4,base+29,2,height-base-56,'#7f5d43');
    }
    rect(left + 5, height - 11, width - 10, 3, '#9e7959');
    rect(left, height - 6, width, 6, '#372a24');
    return true;
  }

  window.ORSAY_FETE_HALL_ART = Object.freeze({drawHall, drawForeground});
})();

;
// orsay-public-areas-art.js
// Scene-specific surfaces for circulation and public services. Opening and
// furniture geometry are drawn by the live scene at the established coordinates.
(() => {
  'use strict';

  const horizon = 415;
  const cached = new Map();
  const assets = {
    nave: {src:'assets/scenes/nave.png', wall:742, crop:[87,1382], width:1185},
    restaurant: {src:'assets/scenes/restaurant.png', wall:807}
  };
  const stone = {
    entrance: ['#a6a398','#dccfba','#f0e8d2','#938a79'],
    groundCafe: ['#a9a593','#d4ccb9','#eee5ce','#817c63'],
    coreF: ['#523737','#a47161','#d3a186','#6e5b52'],
    coreC: ['#6f746d','#bbb9a9','#ded8ba','#737267'],
    coreD: ['#35454b','#8d9b96','#bbbdae','#586561'],
    tower: ['#475d65','#99a4a0','#c4c6b8','#657576']
  };
  function fill(p,x,y,w,h,color) {
    p.fillStyle=color;
    p.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  function shade(p,x,y,w,h,stops,horizontal=false) {
    const g=p.createLinearGradient(x,y,horizontal?x+w:x,horizontal?y:y+h);
    for(const [at,color] of stops)g.addColorStop(at,color);
    fill(p,x,y,w,h,g);
  }
  function shape(p,points,color) {
    p.beginPath();
    p.moveTo(...points[0]);
    for(const point of points.slice(1))p.lineTo(...point);
    p.closePath();
    p.fillStyle=color;
    p.fill();
  }
  function surface(key,w,h,draw) {
    let layer=cached.get(key);
    if (!layer || window.ORSAY_RECAST?.stale(layer)) {
      const newLayer=document.createElement('canvas');
      newLayer.width=w;newLayer.height=h;
      const p=newLayer.getContext('2d');
      if(!p?.createLinearGradient)return null;
      draw(p);
      window.ORSAY_ATELIER?.finish(p,w,key);
      cached.set(key,newLayer);
      layer=newLayer;
    }
    return layer;
  }
  function drawCached(key,w,h,draw) {
    const layer=surface(key,w,h,draw);
    if(!layer)return false;
    ctx.drawImage(layer,0,0);
    return true;
  }
  function imageRoom(id,w,h) {
    if(window.ORSAY_RECAST)return drawCached(id,w,h,p=>station(p,'entrance',w,h));
    const asset=assets[id];
    if(!asset.image) {
      if(typeof Image!=='function')return false;
      asset.image=window.ORSAY_ATELIER?.plate(asset.src);
      if(!asset.image){asset.image=new Image();asset.image.src=asset.src}
    }
    const img=asset.image;
    if(!img.complete||img.naturalHeight<=asset.wall)return false;
    const [sourceX,sourceWidth]=asset.crop||[0,img.naturalWidth];
    const panelW=asset.width||w;
    return drawCached(id,w,h,p=>{
      p.imageSmoothingEnabled=false;
      for(let x=0;x<w;x+=panelW) {
        p.drawImage(img,sourceX,0,sourceWidth,asset.wall,x,0,panelW,horizon);
        p.drawImage(img,sourceX,asset.wall,sourceWidth,img.naturalHeight-asset.wall,x,horizon,panelW,h-horizon);
      }
    });
  }
  function grain(p,w,top,bottom,bright,dark,seed) {
    for(let y=top;y<bottom;y+=6)for(let x=(y*31+seed)%23;x<w;x+=21) {
      const n=(x*19+y*13+seed*17)%41;
      if(n<15)fill(p,x,y+n%4,2+n%7,1,n%2?bright:dark);
    }
  }
  function flagstones(p,w,h,base,lit,joint) {
    fill(p,0,horizon,w,h-horizon,base);
    let y=horizon;
    for(let row=0;y<h;row++) {
      const step=24+row*2,pitch=119+row*3;
      for(let x=-pitch+(row%2)*Math.round(pitch/2);x<w;x+=pitch) {
        fill(p,x+1,y+2,pitch-2,step-2,(x+row)%3?lit:base);
        fill(p,x+2,y+2,pitch-5,1,'#f4e6bf42');
        fill(p,x+pitch-1,y+3,1,step-3,joint);
      }
      fill(p,0,y,w,1,joint);
      y+=step;
    }
    grain(p,w,horizon,h,'#fcecc12e','#594e4221',17);
    shade(p,0,horizon,w,h-horizon,[[0,'#1e222446'],[.24,'#1e222408'],[1,'#1e22241f']]);
  }
  function limestone(p,w,top,bottom,colors,seed) {
    const [dark,base,light,trim]=colors;
    shade(p,0,top,w,bottom-top,[[0,dark],[.24,base],[.68,light],[1,base]]);
    for(let y=top+36;y<bottom-9;y+=47) {
      fill(p,0,y,w,1,'#3e38253a');fill(p,0,y+1,w,1,'#faf0ce30');
      for(let x=(y*2+seed)%147;x<w;x+=149)fill(p,x,y-45,1,45,'#51463727');
    }
    grain(p,w,top+2,bottom,'#fff0bd32','#2d313322',seed);
    fill(p,0,bottom-19,w,5,trim);fill(p,0,bottom-14,w,2,light);
    fill(p,0,bottom-12,w,12,dark);fill(p,0,bottom-2,w,2,'#302e26');
  }
  function upperGlass(p,w,y,rise,{pitch=147,depth='#293a40',green='#8ca4a3',sky='#dbe4db'}={}) {
    fill(p,0,0,w,y+rise+14,depth);
    for(let x=6;x<w;x+=pitch) {
      fill(p,x,y,pitch-9,rise,'#617173');
      shade(p,x+4,y+4,pitch-17,rise-8,[[0,green],[.65,sky],[1,'#8aa7a9']]);
      shape(p,[[x+19,y+4],[x+39,y+4],[x+14,y+rise-5],[x+5,y+rise-5]],'#f3f3d356');
      for(const dx of [Math.round(pitch/2)-3,pitch-13])fill(p,x+dx,y+4,4,rise-8,depth);
      fill(p,x+5,y+Math.round(rise*.47),pitch-19,2,'#69888c');
      fill(p,x+4,y+rise-5,pitch-17,1,'#f2e6c795');
      fill(p,x+pitch-6,y+5,2,3,'#a39f84');
      fill(p,x+pitch-6,y+rise-6,2,3,'#a39f84');
    }
    fill(p,0,y+rise+2,w,3,'#9f9e88');fill(p,0,y+rise+5,w,7,depth);
  }
  function mouldedPier(p,x,top,span,depth,light,dark,capital) {
    shade(p,x,top,span,depth,[[0,dark],[.17,light],[.42,capital],[.89,dark],[1,'#4a4537']],true);
    fill(p,x-5,top-4,span+10,4,light);fill(p,x-3,top,span+6,4,dark);
    fill(p,x-7,top+depth-8,span+14,8,dark);fill(p,x-8,top+depth-9,span+16,2,light);
  }
  function brassLamp(p,cx,y) {
    fill(p,cx-2,y-49,4,49,'#746346');
    shape(p,[[cx-12,y-8],[cx+12,y-8],[cx+23,y+6],[cx-23,y+6]],'#5f563e');
    fill(p,cx-18,y+6,36,3,'#ad935a');fill(p,cx-16,y+9,32,3,'#f8e0a4');
  }
  function localLight(p,x,y,reach,color) {
    const g=p.createRadialGradient(x,y,4,x,y,reach);
    g.addColorStop(0,color);g.addColorStop(1,'#0000');
    fill(p,x-reach,y-reach,2*reach,2*reach,g);
  }
  function coreStyles(id) {
    if(id.startsWith('coreC'))return 'coreC';
    if(id.startsWith('coreD'))return 'coreD';
    if(id.startsWith('core'))return 'coreF';
    if(id.startsWith('tower'))return 'tower';
    return id;
  }
  function station(p,id,w,h) {
    const group=coreStyles(id),palette=stone[group];
    const [dark,base,light,trim]=palette;
    const level=Number(id.match(/[0-9]+$/)?.[0]||0);
    flagstones(p,w,h,'#a09a8b','#b7b1a0','#817e70');
    limestone(p,w,91,horizon,palette,63+level*13);
    if(group==='groundCafe') {
      shade(p,0,0,w,110,[[0,'#d5ceba'],[.80,light],[1,'#a8a394']]);
      for(const x of [78,312,549,784]) {
        mouldedPier(p,x,0,34,94,light,trim,base);
        fill(p,x-13,87,59,5,trim);fill(p,x-13,87,59,1,'#f7eee0');
      }
      for(const x of [340,504]){localLight(p,x,242,120,'#f6cc8264');brassLamp(p,x,255);}
      fill(p,0,98,w,6,trim);fill(p,0,104,w,3,light);
      return;
    }
    upperGlass(p,w,9,67,group==='coreF'?{pitch:163,depth:'#423637',green:'#999d9d',sky:'#e6d7c0'}:{pitch:group==='tower'?123:146});
    fill(p,0,84,w,6,trim);fill(p,0,90,w,3,light);
    const supports=group==='entrance'?[37,393,632,860]:group==='coreF'?[36,309,605,864]:
        group==='coreC'?[41,107,607,868]:group==='coreD'?[41,339,663,851]:[34,242,627,860];
    for(const x of supports)mouldedPier(p,x,95,19,311,light,trim,base);
    const pools=group==='coreF'?[185,433,720]:group==='coreD'?[500,716]:group==='tower'?[332,709]:
        group==='entrance'?[278,529,741]:[179,306,508];
    for(const x of pools)localLight(p,x,156+level*9,104,'#ffe2a34f');
    if(group==='entrance') {
      const content=(x,y)=>{fill(p,x,y,104,22,'#5c6b63');fill(p,x+2,y+2,100,18,'#303f38');fill(p,x+4,y+4,96,1,'#b0a77f');};
      content(247,147);
      fill(p,293,153,10,10,'#e7d4a8');fill(p,297,157,2,5,'#49554b');
    }
    const edge=group==='coreF'?'#976450':group==='coreD'?'#51726b':'#828269';
    fill(p,0,377,w,7,trim);fill(p,0,379,w,2,edge);fill(p,0,386,w,1,'#fcf1d12b');
  }
  function drawShell(id,w,h) {
    if(id==='nave'||id==='restaurant')return imageRoom(id,w,h);
    if(!stone[coreStyles(id)])return false;
    return drawCached(id,w,h,p=>station(p,id,w,h));
  }
  function drawReceptionDesk(center) {
    const x=center-62;
    polygon([[x-11,467],[x+129,467],[x+153,478],[x+8,478]],'#293d3238');
    rect(x+2,413,120,49,'#334c43');rect(x+5,416,114,44,'#526e5b');
    for(let dx=11;dx<113;dx+=24) {
      rect(x+dx,421,18,34,'#414c3e');rect(x+dx+2,423,14,30,'#73846e');
      rect(x+dx+3,424,12,1,'#acaa83');
    }
    polygon([[x+3,403],[x+113,403],[x+130,412],[x-7,412]],'#b79e77');
    rect(x-7,412,137,5,'#674f39');rect(x-5,412,134,1,'#d9bf95');
    rect(x+13,402,41,3,'#c5b393');
    rect(x+27,399,22,2,'#eee5cb');rect(x+72,394,24,10,'#293732');
    rect(x+73,395,22,7,'#586858');rect(x+74,396,18,1,'#b1b68e');
  }
  function drawNaveDoor(x) {
    // The opening follows the original return/entry anchor and wheel plane.
    const top=128;
    shade(ctx,x-58,top,116,horizon-top,[[0,'#847f71'],[.16,'#e2dacc'],[.83,'#ded6c6'],[1,'#8d8779']],true);
    fill(ctx,x-45,top+11,90,horizon-top-11,'#393f3e');
    shade(ctx,x-32,top+24,64,189,[[0,'#343f41'],[.66,'#6d7973'],[1,'#879184']]);
    shape(ctx,[[x-45,top+11],[x-32,top+24],[x-32,horizon],[x-45,horizon]],'#655f54');
    shape(ctx,[[x+45,top+11],[x+32,top+24],[x+32,horizon],[x+45,horizon]],'#4c524d');
    fill(ctx,x-32,338,64,3,'#b2a890');
    shade(ctx,x-32,341,64,horizon-341,[[0,'#827963'],[1,'#a59b82']]);
    // Sample the destination's actual finish, never an invented work or another opening.
    const portal=groundOppositePortals.find(p=>p.x===x)||groundSeinePortals.find(p=>p.x===x);
    if(portal&&scenicImageNearby(x-58,116)){
      const layer=window.ORSAY_GROUND_GALLERY_ART?.shellLayer('room'+portal.number,SIDE_W,H);
      if(layer){
        const shift=Math.round(Math.max(-1,Math.min(1,(x-player.x)/240))*50);
        ctx.drawImage(layer,265+shift,0,144,415,x-32,152,64,189);
        ctx.drawImage(layer,265+shift,415,144,205,x-32,341,64,70);
        shade(ctx,x-32,152,64,259,[[0,'#16211fc9'],[.18,'#16211f38'],[.82,'#16211f0c'],[1,'#16211f98']],true);
        shade(ctx,x-32,152,64,259,[[0,'#141e2090'],[.52,'#242b300d'],[1,'#2e251c4b']]);
        shape(ctx,[[x-29,341],[x+6,341],[x+29,409],[x-17,409]],'#ffebb92d');
      }
    }
    fill(ctx,x-57,top,114,3,'#f4ead6');fill(ctx,x-53,top+4,106,2,'#baae9b');
    fill(ctx,x-55,horizon-4,110,6,'#bdb6a2');fill(ctx,x-53,horizon+1,106,2,'#e1d1b6');
    shape(ctx,[[x-30,horizon+4],[x+30,horizon+4],[x+55,452],[x-55,452]],'#d0b78e45');
  }
  function terraceScene(p,id,w,h) {
    const west=id==='cafeWest';
    shade(p,0,0,w,323,west?[[0,'#78a1ae'],[.56,'#c0d5d3'],[1,'#f0e2c1']]:[[0,'#799fac'],[.52,'#b5cbd1'],[1,'#eadfc7']]);
    const clouds=[[34,83,127],[167,126,164],[415,58,176],[659,108,134]];
    for(const [x,top,len] of clouds) {
      const y=top+(west?14:0);
      fill(p,x,y,len,3,'#e7edda75');fill(p,x+13,y-4,len-38,4,'#e8ead868');
      fill(p,x+25,y+3,len-40,3,'#f8ecdc65');
    }
    for(const far of [true,false]) {
      const top=far?217:252,step=far?46:82;
      for(let x=-24,i=0;x<w;x+=step,i++) {
        const y=top+(i*29+(west?3:0))%23;
        const body=far?'#aebeb2':i%2?'#c5c1a8':'#d2c7aa';
        const zinc=far?'#849b99':i%3?'#607a7e':'#778b88';
        fill(p,x,y,step-4,68,body);
        shape(p,[[x-2,y],[x+7,y-14],[x+step-15,y-14],[x+step-2,y]],zinc);
        fill(p,x+9,y-13,step-25,1,'#ced0b37b');
        fill(p,x+11,y-18,4,7,zinc);
        for(let dx=11;dx<step-14;dx+=12) {
          fill(p,x+dx,y+9,4,8,'#6c807788');
          if(!far)fill(p,x+dx,y+29,4,9,'#687b7169');
        }
        if(!far)fill(p,x+1,y+23,step-6,2,'#8f8d7755');
      }
    }
    fill(p,0,301,w,35,'#677f6a');
    for(let x=-11,i=0;x<w;x+=35,i++) {
      const y=303-(i*13)%15;
      fill(p,x+3,y+4,37,29,'#789273');
      fill(p,x+10,y,27,15,'#8ba183');
      fill(p,x+28,y+9,15,20,'#658774');
    }
    shade(p,0,336,w,79,[[0,'#a5b9ae'],[.37,'#829fa1'],[1,'#61858b']]);
    for(let y=345;y<411;y+=7)for(let x=y%53;x<w;x+=73) {
      fill(p,x,y,24+x%19,1,'#edecce83');fill(p,x+12,y+2,17,1,'#446f7955');
    }
    flagstones(p,w,h,'#bcb096','#d7caab','#a39a7d');
    fill(p,0,351,w,7,'#334a44');fill(p,0,352,w,2,'#98b3a4');
    fill(p,0,393,w,3,'#526c61');fill(p,0,413,w,6,'#2c4b42');
    for(let x=30;x<w;x+=108) {
      fill(p,x-4,349,11,6,'#577065');fill(p,x,354,5,63,'#3d554e');
      fill(p,x+1,357,1,54,'#96a7a1');
      for(const dx of [26,49,73,93])fill(p,x+dx,358,2,55,'#526e67');
      shape(p,[[x+49,367],[x+57,376],[x+49,385],[x+42,376]],'#7b9787');
      shape(p,[[x+1,421],[x+5,421],[x+47,489],[x+42,489]],'#4655484e');
    }
    fill(p,0,419,w,4,'#8a826a');
  }
  function terraceView(id,w,h){
    return surface(id,w,h,p=>terraceScene(p,id,w,h));
  }
  function drawTerrace(id,w,h) {
    return drawCached(id,w,h,p=>terraceScene(p,id,w,h));
  }
  function drawStairShell(kind,w,h) {
    const colors=kind==='f-core'?stone.coreF:kind==='tower'?stone.tower:kind==='cafe'?stone.groundCafe:stone.coreC;
    return drawCached('stair:'+kind,w,h,p=>{
      limestone(p,w,82,558,colors,23);
      upperGlass(p,w,11,61,{pitch:kind==='bridge'?181:138,
        depth:kind==='f-core'?'#403837':'#344648',green:'#819999',sky:'#d9ded0'});
      fill(p,0,82,w,9,colors[3]);fill(p,0,86,w,2,colors[2]);
      for(const x of [53,280,620,837])mouldedPier(p,x,92,11,465,colors[2],colors[0],colors[3]);
      for(const x of [187,496,751])localLight(p,x,210,118,'#fae4aa51');
      if(kind==='bridge')for(const x of [86,285,484,683]) {
        shade(p,x,116,130,124,[[0,'#83999b'],[1,'#cbd9cd']]);
        fill(p,x,116,3,124,'#485d58');fill(p,x+64,119,3,119,'#4c625c');
        fill(p,x,235,130,5,'#8e8a72');fill(p,x,241,130,2,'#dbcfac');
      }
      shade(p,0,558,w,h-558,[[0,'#585750'],[.37,'#7a7768'],[1,'#424f4d']]);
      fill(p,0,558,w,2,'#aaa089');fill(p,0,607,w,2,'#293d3c');
    });
  }
  function drawLift(center,width,top,kind,gap,moving) {
    if(window.ORSAY_RECAST?.lift(center,width,top,kind,gap,moving))return;
    const bronze=kind==='d-core',x=center-width/2,h=horizon-top;
    const edge=bronze?'#625849':'#596767',trim=bronze?'#bca376':'#aab6b3';
    rect(x-13,top-13,width+26,h+20,'#3d4744');rect(x-9,top-9,width+18,h+13,trim);
    rect(x-6,top-6,width+12,h+7,edge);rect(x,top,width,h,'#1e3135');
    const cab=ctx.createLinearGradient(x,top,x,horizon);
    cab.addColorStop(0,'#34494b');cab.addColorStop(.53,'#7b9088');cab.addColorStop(1,'#aeb4a1');
    rect(x+9,top+10,width-18,h-17,cab);
    rect(x+11,top+42,width-22,2,'#dfd6ae');
    if(gap>0){
      rect(x+10,horizon-43,width-20,36,'#8c9286');
      rect(x+10,horizon-44,width-20,3,edge);
      rect(x+10,horizon-98,width-20,4,trim);
      rect(x+14,top+16,width-28,5,'#fff0c2');
      // The passenger is behind the metal leaves until both have retracted.
      if(moving&&liftRide.inside)drawLiftVisitor();
    }
    for(const left of [x+7,center+2+gap]) {
      const leaf=Math.max(1,width/2-9-gap);
      const panel=ctx.createLinearGradient(left,top,left+leaf,top);
      panel.addColorStop(0,bronze?'#84693e':'#788987');
      panel.addColorStop(.27,bronze?'#bd9c62':'#b6c7c3');
      panel.addColorStop(.8,bronze?'#937c53':'#809492');
      panel.addColorStop(1,bronze?'#735c40':'#576c6d');
      rect(left,top+8,leaf,h-12,panel);
      rect(left+2,top+15,1,h-30,'#e8d6a67d');
      rect(left+2,horizon-25,Math.max(1,leaf-4),1,'#e3e9d657');
      rect(left+leaf-2,top+9,2,h-13,edge);
      if(leaf>=18){
        const inset=left+5;
        rect(inset,top+18,leaf-10,h-49,'#353b3d73');
        rect(inset+2,top+20,leaf-14,h-54,'#1e32377a');
        rect(inset+3,top+21,leaf-16,h-56,'#94a6a05e');
        rect(inset+3,top+22,2,h-58,'#d5ccae75');
        for(const v of [top+34,horizon-49])rect(inset+2,v,leaf-14,2,'#eed295bf');
      }
    }
    if(moving)rect(center-2-gap,top+8,2,h-12,edge);
    rect(x-8,top-8,width+16,3,'#e5dec0');rect(x-8,top-5,2,h+13,trim);
    rect(x-8,horizon-1,width+16,3,'#ddd8b7');rect(x-8,horizon+2,width+16,5,'#727c75');
    rect(x-8,horizon+8,width+16,1,'#4b5551');
    for(const dx of [x-12,x+width+6]){
      rect(dx,top-9,6,h+13,'#43423c');rect(dx,top-7,2,h+9,'#cdad78');
      for(const y of [top+5,top+19,391,405])rect(dx+1,y,5,3,'#edce8f');
    }
    rect(x-14,top-14,width+28,5,'#805f44');rect(x-13,top-14,width+26,2,'#f3d495');
    rect(center-17,top-31,34,19,edge);rect(center-14,top-28,28,13,'#243936');
    sceneText(floorNumber(player.zone),center-13,top-26,26,10,'#dfddb4',600,'center','lift-floor');
    const buttonY=top+Math.round(h*.57);
    rect(x+width+12,buttonY,15,28,edge);rect(x+width+14,buttonY+2,11,24,trim);
    rect(x+width+17,buttonY+7,5,5,moving?'#f5c36b':'#647c73');
    rect(x+width+18,buttonY+16,3,4,'#556561');
  }
  window.ORSAY_PUBLIC_AREAS_ART=Object.freeze({
    drawShell, drawReceptionDesk, drawNaveDoor, terraceView, drawTerrace, drawStairShell, drawLift
  });
})();

;
// orsay-upper-gallery-art.js
// Cachin's frontal shell and the existing bend cutaway. The display renderer
// still owns every artwork, opening, plaque and avatar painted over this layer.
(() => {
  'use strict';

  const floorY = 415;
  const roomProfiles = {
    '38': {wall:['#858783','#b7b7b0','#8b928d'], wood:['#665950','#706357','#756559'], pools:[310,503,744], beam:'#e5eddb', mood:'day', bays:[56,365,612,801]},
    '39': {wall:['#8b8d8c','#bfbeb6','#91918a'], wood:['#685c53','#77685a','#6e6459'], pools:[273,501,718], beam:'#f1dfb8', mood:'day', bays:[62,400,639,813]},
    '40': {wall:['#818b8c','#b2b8b4','#808b88'], wood:['#625c54','#6e675d','#786d60'], pools:[278,496,731], beam:'#d6e9e2', mood:'day', bays:[83,352,622,830]},
    '41': {wall:['#676965','#a6a49b','#777972'], wood:['#665d53','#706252','#746858'], pools:[291,501,719], beam:'#f4dfaf', mood:'prints', bays:[64,317,573,833]},
    '42': {wall:['#6f7776','#a2a59e','#77847c'], wood:['#635d55','#6b6459','#786d61'], pools:[337,507,670], beam:'#dde6c4', mood:'archive', bays:[58,321,574,844]},
    '43': {wall:['#8d7f68','#b7aa92','#8d7e68'], wood:['#86725b','#977f65','#a08a70'], pools:[290,502,731], beam:'#ead0aa', mood:'warm', bays:[41,321,559,812]},
    '44': {wall:['#918980','#b8b1a5','#8a857e'], wood:['#6f5d50','#7d6c5c','#796657'], pools:[276,500,732], beam:'#efddba', mood:'warm', bays:[75,337,623,810]},
    '45': {wall:['#716354','#a9957e','#776957'], wood:['#705742','#89694f','#92745b'], pools:[278,503,720], beam:'#f1d2b1', mood:'frieze', bays:[67,348,584,798]},
    '46': {wall:['#323a3e','#61706c','#384641'], wood:['#483e36','#51463d','#5b4d42'], pools:[293,503,738], beam:'#f6d1a2', mood:'shadow', bays:[68,340,624,833]},
    '47': {wall:['#31393a','#5b6460','#333e3b'], wood:['#45504a','#505854','#3d4942'], pools:[251,498,729], beam:'#cbded5', mood:'projection', bays:[73,342,603,838]}
  };
  const cache = new Map();
  const masonry = {rim:'#c9c8b8', face:'#acafa3', dark:'#606962', hall:'#777f76', deep:'#364342', floor:'#746e62'};
  const oak = {rim:'#c1a887', face:'#92795e', dark:'#5a4d43', hall:'#817b6a', deep:'#3a4140', floor:'#756354'};
  const gunmetal = {rim:'#a4a49a', face:'#6b7471', dark:'#404a47', hall:'#66746c', deep:'#2a3638', floor:'#5b5b50'};
  const innerSides = {room39:['right'],room40:['left'],room43:['right'],room44:['left','right'],room45:['left','right'],room46:['left','right'],room47:['left']};

  function box(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function shape(paint, coordinates, color) {
    paint.fillStyle = color;
    paint.beginPath();
    paint.moveTo(...coordinates[0]);
    for (const vertex of coordinates.slice(1)) paint.lineTo(...vertex);
    paint.closePath();
    paint.fill();
  }

  function clip(paint, x, y, width, height, draw) {
    paint.save();
    paint.beginPath();
    paint.rect(x, y, width, height);
    paint.clip();
    draw();
    paint.restore();
  }

  function vertical(paint, x, y, width, height, stops) {
    const gradient = paint.createLinearGradient(0, y, 0, y + height);
    for (const [at, color] of stops) gradient.addColorStop(at, color);
    box(paint, x, y, width, height, gradient);
  }

  function wash(paint, x, y, radius, tint) {
    const gradient = paint.createRadialGradient(x, y, 5, x, y, radius);
    gradient.addColorStop(0, tint);
    gradient.addColorStop(1, '#0000');
    box(paint, x - radius, y - radius, radius * 2, radius * 2, gradient);
  }

  const hash = (x, y) => ((Math.imul(x + 717, 153031) ^ Math.imul(y + 287, 67373)) >>> 11) & 255;

  function boardFloor(paint, width, height, colors, pools, beam, muted = false) {
    box(paint, 0, floorY, width, height - floorY, colors[0]);
    clip(paint, 0, floorY, width, height - floorY, () => {
      for (let row = 0, y = floorY; y < height; row += 1) {
        const deep = 12 + row;
        const length = 119 + row * 5;
        for (let x = -((row * 49) % length); x < width; x += length) {
          const grain = hash(x, row);
          box(paint, x, y, length - 1, deep - 1, colors[grain % colors.length]);
          box(paint, x + 2, y + 1, length - 4, 1, '#dbc5a443');
          box(paint, x + length - 2, y, 1, deep, '#262d2a4f');
          for (let marking = 3; marking < deep - 2; marking += 3) {
            const seed = hash(x, y + marking);
            box(paint, x + 7 + seed % 33, y + marking, 17 + seed % 36, 1, seed % 2 === 0 ? '#bbab9732' : '#332d281b');
          }
        }
        y += deep;
      }
      vertical(paint, 0, floorY, width, 91, [[0,'#222827a8'],[.35,'#1c29263e'],[1,'#29251d00']]);
      vertical(paint, 0, height - 64, width, 64, [[0,'#27282000'],[1,'#26252083']]);
      for (const x of pools) wash(paint, x + 20, floorY + 70, muted ? 75 : 113, beam + (muted ? '2f' : '50'));
    });
  }

  function ceilingStrip(paint, width, dark) {
    const colors = dark ? ['#2c3536','#485454','#242e2f','#6c7469'] : ['#566161','#788382','#454f51','#a9b0a5'];
    vertical(paint, 0, 0, width, 102, [[0,colors[0]],[.45,colors[1]],[1,colors[2]]]);
    for (let x = -12; x < width; x += 176) {
      box(paint, x + 7, 12, 164, 52, colors[2]);
      vertical(paint, x + 13, 17, 151, 42, [[0,dark ? '#525d59' : '#a2b4b2'],[.71,dark ? '#69706a' : '#d0d8cd'],[1,colors[1]]]);
      box(paint, x + 82, 16, 4, 44, colors[0]);
      box(paint, x + 15, 17, 145, 2, '#edf1df50');
      box(paint, x + 12, 60, 153, 2, colors[0]);
      shape(paint, [[x + 42, 17], [x + 55, 17], [x + 31, 59], [x + 25, 59]], '#edf2e546');
      box(paint, x + 168, 4, 8, 73, colors[2]);
      box(paint, x + 170, 13, 1, 56, colors[3]);
      box(paint, x + 171, 14, 2, 3, '#b9b8a8');
      box(paint, x + 171, 62, 2, 3, '#aeb2a6');
    }
    box(paint, 0, 65, width, 3, colors[3]);
    box(paint, 0, 76, width, 9, colors[0]);
    box(paint, 0, 85, width, 5, colors[2]);
    box(paint, 0, 90, width, 1, dark ? '#ab9980' : '#c9c7b5');
    box(paint, 0, 98, width, 3, '#25312f65');
  }

  function plaster(paint, width, profile) {
    const [high, middle, low] = profile.wall;
    vertical(paint, 0, 101, width, floorY - 101, [[0,high],[.52,middle],[1,low]]);
    clip(paint, 0, 104, width, 277, () => {
      for (const x of profile.pools) {
        wash(paint, x, 174, profile.mood === 'prints' ? 85 : 130, profile.beam + '3a');
        shape(paint, [[x - 18, 116], [x + 19, 116], [x + 79, 345], [x - 74, 345]], profile.beam + '0d');
      }
      for (let y = 117; y < 380; y += 5) {
        for (let x = ((y * 19) % 17); x < width; x += 19) {
          const seed = hash(x, y);
          if (seed < 61) box(paint, x, y, 2 + seed % 9, 1, '#f0e8d421');
          else if (seed > 193) box(paint, x + 3, y, 1 + seed % 4, 1, '#31383114');
        }
      }
    });
    box(paint, 0, 101, width, 2, '#edf0d366');
    box(paint, 0, 105, width, 1, '#3a48415e');
    box(paint, 0, 385, width, 30, low);
    box(paint, 0, 385, width, 2, '#f0e8cd52');
    box(paint, 0, 387, width, 3, '#363e375d');
    box(paint, 0, 402, width, 2, '#e6e0ca36');
    box(paint, 0, 409, width, 6, '#303b35');
  }

  function displayAccents(paint, width, profile) {
    const {mood,bays} = profile;
    const warm = mood === 'warm' || mood === 'frieze';
    const cloth = ['prints','archive','shadow','projection'].includes(mood);
    const finish = warm ? oak : cloth ? gunmetal : masonry;
    const rail = mood === 'frieze' ? 334 : warm ? 360 : cloth ? 369 : 379;
    const foot = 404;
    const frieze = cloth ? 119 : warm ? 128 : 123;
    vertical(paint, 0, 102, width, frieze - 102, [[0,finish.dark],[.58,finish.face],[1,finish.dark]]);
    box(paint,0,frieze-6,width,2,finish.rim);
    box(paint,0,frieze-2,width,3,finish.face);
    box(paint,0,frieze+1,width,3,'#20252354');
    vertical(paint,0,rail,width,foot-rail,[[0,finish.rim],[.07,finish.face],[.18,finish.dark],[.4,finish.hall],[1,finish.dark]]);
    box(paint,0,rail+6,width,2,finish.dark);
    box(paint,0,foot,width,3,finish.rim);
    box(paint,0,foot+4,width,7,finish.dark);

    for (const x of bays) {
      const size = cloth ? 6 : warm ? 19 : 14;
      const dx = x - Math.floor(size / 2);
      box(paint,dx-2,frieze+7,size+9,rail-frieze-5,'#2b2b2426');
      box(paint,dx,frieze+6,size,rail-frieze-9,finish.face);
      box(paint,dx+1,frieze+7,2,rail-frieze-11,finish.rim);
      box(paint,dx+size-3,frieze+7,2,rail-frieze-11,finish.dark);
      box(paint,dx-3,frieze+2,size+6,4,finish.rim);
      box(paint,dx-2,frieze+6,size+4,3,finish.dark);
      box(paint,dx-4,rail-4,size+8,4,finish.dark);
      box(paint,dx-3,rail-4,size+6,1,finish.rim);
      box(paint,dx+1,rail+8,2,foot-rail-10,finish.dark);
      box(paint,dx+3,rail+8,2,foot-rail-10,finish.rim+'63');
      if (warm) for(let y=frieze+22;y<rail-16;y+=37) {
        box(paint,dx+6,y,1,23,'#f1d0a548');
        box(paint,dx+12,y+5,1,23,'#5143376b');
      }
    }
    if (cloth) {
      // Recessed fabric is in the spaces between vertical mounting tracks.
      // Keep thematic artwork and archive reproductions in the normal layer.
      const background = mood === 'projection' ? '#29373787' : '#39403929';
      for (let i = 0; i < bays.length-1; i += 1) {
        const left = bays[i]+8, field = bays[i+1]-left-8;
        box(paint,left,frieze+14,field,rail-frieze-21,background);
        box(paint,left,frieze+14,field,1,'#d7d8ba2a');
        box(paint,left,rail-7,field,2,'#222d2c65');
        for(let y = frieze+21; y < rail-12; y += 4) {
          for(let x = left+(y%11); x < left+field-8; x += 12) {
            box(paint,x,y,8,1,hash(x,y)>122 ? '#ebd9b012' : '#28353436');
          }
        }
      }
    }
    if (mood === 'frieze') {
      for (let x = 34; x < width-36; x += 33) {
        box(paint,x,rail+13,24,2,'#dfb9914a');
        box(paint,x+3,rail+16,17,1,'#67544076');
        box(paint,x+3,foot-8,17,1,'#dfb99140');
      }
    }
  }

  function trimFor(zone, x) {
    if (zone === 'wing') return x > 1020 && x < 1170 ? gunmetal : masonry;
    switch (roomProfiles[zone.slice(4)]?.mood) {
      case 'day': return masonry;
      case 'warm':
      case 'frieze': return oak;
      case 'prints':
      case 'archive':
      case 'projection':
      case 'shadow': return gunmetal;
      default: return null;
    }
  }

  function reveal(paint, x, width, top, trim) {
    const left = Math.round(x - width / 2),right = left + width,base = floorY;
    const jamb = trim === masonry ? 13 : trim === oak ? 16 : 9;
    const inside = trim === gunmetal ? 12 : 17;
    const depth = base - top;
    // The opening below retains its original jamb width.
    box(paint,left-jamb-5,top-14,width+jamb*2+11,depth+18,'#2c34334a');
    vertical(paint,left,top,width,depth,[[0,trim.deep],[.35,trim.hall],[.8,trim.deep],[1,trim.floor]]);
    shape(paint,[[left,top],[right,top],[right-inside,top+19],[left+inside,top+19]],trim.dark);
    shape(paint,[[left,top],[left+inside,top+19],[left+inside,base-15],[left,base]],trim.hall);
    shape(paint,[[right,top],[right-inside,top+19],[right-inside,base-15],[right,base]],trim.deep);
    box(paint,left+inside,top+19,width-inside*2,2,trim.rim+'38');
    window.ORSAY_ARCHITECTURE_REFINEMENT?.passage(paint,x,top+21,width/2-inside,base-20,'#877963');
    shape(paint,[[left+inside,base-20],[right-inside,base-20],[right,base],[left,base]],trim.floor);
    for (const j of [left-jamb,right]) {
      box(paint,j,top,jamb,depth,trim.face);
      box(paint,j+1,top,3,depth,trim.rim);
      box(paint,j+jamb-3,top,3,depth,trim.dark);
      for (let y=top+29;y<base-7;y+=31) {
        if(trim===masonry) {
          box(paint,j+4,y,jamb-7,2,trim.dark+'70');
          box(paint,j+4,y+2,jamb-7,1,trim.rim+'87');
        } else if(trim===oak) {
          box(paint,j+7,y,1,23,trim.rim+'68');
          box(paint,j+10,y+6,1,18,trim.dark+'76');
        } else {
          box(paint,j+4,y,2,2,trim.rim);
          box(paint,j+4,y+2,2,1,trim.deep);
        }
      }
    }
    box(paint,left-jamb-3,top-9,width+jamb*2+6,4,trim.rim);
    box(paint,left-jamb,top-5,width+jamb*2,6,trim.face);
    box(paint,left-jamb,top+1,width+jamb*2,2,trim.dark);
    box(paint,left-jamb,base-3,width+jamb*2,5,trim.rim);
    box(paint,left-jamb,base+2,width+jamb*2,2,trim.dark);
    shape(paint,[[left,base+4],[right,base+4],[right+11,base+23],[left-11,base+23]],trim.floor+'7d');
  }

  function drawDoor(zone, x, kind, width, top) {
    const trim = trimFor(zone,x);
    if (!trim) return false;
    reveal(ctx,x,width ?? (kind === 'opening' ? 94 : 100),top ?? 130,trim);
    return true;
  }

  function drawSideJamb(zone, side, width, near) {
    if (!innerSides[zone]?.includes(side)) return false;
    const trim = trimFor(zone,side==='left' ? 0 : width);
    ctx.save();
    if (side==='right') {
      ctx.translate(width,0);
      ctx.scale(-1,1);
    }
    const jamb = 48,top = 187;
    vertical(ctx,0,top,jamb,floorY-top,[[0,trim.hall],[.67,trim.deep],[1,trim.floor]]);
    shape(ctx,[[jamb,top],[35,top+11],[35,395],[jamb,floorY]],trim.hall);
    box(ctx,jamb,top-4,13,floorY-top+5,trim.face);
    box(ctx,jamb,top-4,2,floorY-top+5,near ? '#f1e4c4' : trim.rim);
    box(ctx,jamb+10,top,3,floorY-top,trim.dark);
    box(ctx,jamb-3,top-6,19,5,trim.rim);
    box(ctx,0,floorY-2,jamb+12,3,trim.rim);
    shape(ctx,[[0,floorY+1],[jamb,floorY+1],[63,443],[0,443]],trim.floor+'59');
    ctx.restore();
    return true;
  }

  function drawFloorJamb(zone, x, width, top) {
    const trim = trimFor(zone,x);
    if (!trim) return false;
    const half = width/2,end = 620;
    shape(ctx,[[x-half,top],[x+half,top],[x+half+29,end],[x-half-29,end]],trim.floor+'40');
    for(const side of [-1,1]){
      const start = x+side*half, bottom = start+side*26;
      shape(ctx,[[start,top],[start+side*7,top],[bottom+side*8,end],[bottom,end]],trim.face);
      shape(ctx,[[start,top],[start+side*2,top],[bottom+side*3,end],[bottom,end]],trim.rim);
      shape(ctx,[[start+side*6,top+2],[start+side*8,top+2],[bottom+side*9,end],[bottom+side*7,end]],trim.dark);
    }
    box(ctx,x-half-20,end-9,width+40,2,trim.dark+'8a');
    return true;
  }

  function cached(key, width, height, draw) {
    let surface = cache.get(key);
    if (!surface || window.ORSAY_RECAST?.stale(surface)) {
      if (typeof document === 'undefined' || typeof document.createElement !== 'function') return false;
      surface = document.createElement('canvas');
      surface.width = width;
      surface.height = height;
      const paint = surface.getContext('2d');
      if (typeof paint?.createRadialGradient !== 'function') return false;
      draw(paint);
      window.ORSAY_ATELIER?.finish(paint,width,key.startsWith('room:')?'room'+key.split(':')[1]:'wing');
      cache.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawWingRoomShell({number, width, height}) {
    const profile = roomProfiles[number];
    if (!profile) return false;
    return cached(`room:${number}:${width}:${height}`, width, height, paint => {
      const subdued = ['prints','archive','shadow','projection'].includes(profile.mood);
      ceilingStrip(paint, width, subdued);
      plaster(paint, width, profile);
      displayAccents(paint, width, profile);
      boardFloor(paint, width, height, profile.wood, profile.pools, profile.beam, subdued);
      window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,'upper',0,false,subdued);
    });
  }

  function drawWingShell({width, height, bend, portals}) {
    return cached(`wing:${width}:${height}:${bend}`, width, height, paint => {
      const east = portals.filter(portal => portal.x > bend).map(portal => portal.x);
      const west = portals.filter(portal => portal.x < bend && portal.side === 'up').map(portal => portal.x);
      ceilingStrip(paint, width, false);
      plaster(paint, width, {wall:['#828783','#b3b5ab','#828c83'],pools:[82,...west,bend,...east],beam:'#e0e8c9'});
      const bays = [122, 450, 678, 932, 1157, 1438, 1672, 1980, 2292, 2590, 2890];
      displayAccents(paint,width,{mood:'day',bays});
      for (const anchor of bays) {
        box(paint, anchor, 113, 24, 263, '#606e64');
        vertical(paint, anchor + 3, 118, 18, 250, [[0,'#b4bbae'],[.7,'#9daca0'],[1,'#77847c']]);
        box(paint, anchor + 5, 124, 2, 240, '#d7dac680');
        box(paint, anchor - 5, 111, 33, 5, '#dadccc');
        box(paint, anchor - 6, 372, 36, 5, '#636d60');
      }
      boardFloor(paint, width, height, ['#685c52','#76675b','#6f6457'], [226,527,823,1152,1549,1856,2174,2488,2798,3001], '#eae2c7');
      // One brass reveal at the existing turn distinguishes this edge from
      // the long gallery's continuing display bays without adding a doorway.
      box(paint, bend - 73, 99, 146, 4, '#a5a18a');
      box(paint, bend - 67, 103, 134, 5, '#4f5b54');
    });
  }

  function drawBendShell({width, height}) {
    return cached(`bend:${width}:${height}`, width, height, paint => {
      ceilingStrip(paint, width, true);
      box(paint, 0, 101, width, height - 101, '#667268');
      const start = 186;
      const end = width - start;
      vertical(paint, start, 101, end - start, height - 101, [[0,'#616158'],[.46,'#a49176'],[1,'#74604d']]);
      clip(paint, start, 103, end - start, height - 103, () => {
        for (let row = 0, y = 105; y < height; row += 1) {
          const depth = 13 + row;
          const length = 89 + row * 3;
          for (let x = start - (row * 17) % length; x < end; x += length) {
            box(paint, x, y, length - 1, depth - 1, ['#88765f','#8d7961','#908067','#826f5a'][hash(x, y) % 4]);
            box(paint, x + 2, y + 1, length - 4, 1, '#ebd5ae43');
            box(paint, x + 12, y + depth - 3, length - 31, 1, '#413a3250');
          }
          y += depth;
        }
        wash(paint, width / 2 + 43, 176, 110, '#d7dfca58');
        wash(paint, width / 2 - 75, 442, 186, '#ead4a66b');
      });
      shape(paint, [[0,102], [start - 12,137], [start - 12,height], [0,height]], '#a7a89a');
      shape(paint, [[end + 12,137], [width,102], [width,height], [end + 12,height]], '#859386');
      for (let y = 162; y < height; y += 60) {
        shape(paint, [[0,y], [start - 12,y + 9], [start - 12,y + 11], [0,y + 2]], '#ddd9bf51');
        shape(paint, [[end + 12,y + 9], [width,y], [width,y + 2], [end + 12,y + 11]], '#c5cdb44a');
      }
      box(paint, start - 13, 137, 11, height - 137, '#d4d2b9');
      box(paint, start, 138, 4, height - 138, '#454e437a');
      box(paint, end - 4, 138, 7, height - 138, '#4b5244a0');
      box(paint, end + 2, 137, 11, height - 137, '#69726a');
    });
  }

  window.ORSAY_UPPER_GALLERY_ART = Object.freeze({drawWingRoomShell, drawWingShell, drawBendShell, drawDoor, drawSideJamb, drawFloorJamb});
})();

;
// orsay-middle-gallery-art.js
// Mid-level architectural treatments. Colors without room-level photographs
// are neutral visual studies. Existing work, guide, and passage layers remain
// responsible for all displayed images and interactive openings.
(() => {
  'use strict';

  const floorY = 415;
  const cachedSurfaces = new Map();
  const roomProfiles = {
    room55: {plaster: '#b8aea0', shadow: '#8c8278', trim: '#ad9e8a', lights: [315, 491, 686], divisions: [243, 601]},
    room56: {plaster: '#a6aca6', shadow: '#747b76', trim: '#9d9d8c', lights: [300, 514, 690], divisions: [226, 394, 617]},
    room57: {plaster: '#9da2a1', shadow: '#696f73', trim: '#898c89', lights: [248, 490, 707], divisions: [114, 783], vault: true},
    room58: {plaster: '#beb8a8', shadow: '#8b8679', trim: '#aca38e', lights: [285, 455, 690], divisions: [230, 755], vault: true},
    room59: {plaster: '#aaa29d', shadow: '#797370', trim: '#8f827f', lights: [278, 490, 737], divisions: [302, 641]},
    room60: {plaster: '#b1aaa1', shadow: '#7c766d', trim: '#a39281', lights: [339, 486, 682], divisions: [242, 550]},
    room61: {plaster: '#d2cdc1', shadow: '#aeaa9d', trim: '#b8ada0', lights: [318, 501, 663], divisions: [231, 415, 742], stone: true},
    room62: {plaster: '#c7c7bc', shadow: '#a0a196', trim: '#a8a99a', lights: [328, 503, 692], divisions: [271, 606], stone: true},
    room63: {plaster: '#c9c6bb', shadow: '#9ea098', trim: '#abac9e', lights: [253, 500, 678], divisions: [330, 604], stone: true},
    room64: {plaster: '#c5c9c3', shadow: '#9ca6a1', trim: '#a8b2a9', lights: [269, 491, 668], divisions: [348, 605, 757], stone: true},
    room65: {plaster: '#d3cabb', shadow: '#ad9e8f', trim: '#b8a38d', lights: [304, 505, 664], divisions: [242, 590, 740], stone: true},
    room66: {plaster: '#c1b7a8', shadow: '#937e6e', trim: '#a98e76', lights: [272, 506, 684], divisions: [143, 766], stone: true},
    room67: {plaster: '#b6bbb5', shadow: '#858e8a', trim: '#a5aaa0', lights: [176, 315, 458, 613, 738], divisions: [257, 544]},
    room68: {plaster: '#a8afa9', shadow: '#747e7b', trim: '#9a9e93', lights: [289, 487, 706], divisions: [224, 579]},
    room69a: {plaster: '#b4b2a5', shadow: '#7f827a', trim: '#a4a492', lights: [316, 509, 698], divisions: [230, 406, 579]},
    room69b: {plaster: '#b4b2a5', shadow: '#7f827a', trim: '#a4a492', lights: [313, 506, 693], divisions: [218, 398, 594]},
    room70: {plaster: '#aeb4aa', shadow: '#78837b', trim: '#a0a696', lights: [242, 467, 714], divisions: [337, 610]},
    room71: {plaster: '#b4b0a6', shadow: '#808078', trim: '#a09d8e', lights: [259, 489, 708], divisions: [307, 597, 788]},
    room72: {plaster: '#b0b4ae', shadow: '#7e8884', trim: '#99a79d', lights: [236, 470, 706], divisions: [359, 590]}
  };
  // These treatments distinguish the authored rooms within their documented
  // museum families. They do not establish measured partition or opening shapes.
  const roomStructures = {
    room55: {wall: 'pilasters', door: 'arch'},
    room56: {wall: 'ashlar', door: 'stone'},
    room57: {wall: 'ashlar', door: 'arch'},
    room58: {wall: 'pilasters', door: 'stone'},
    room59: {wall: 'panels', door: 'arch'},
    room60: {wall: 'alcove', door: 'flush'},
    room61: {wall: 'timber', door: 'timber'},
    room62: {wall: 'alcove', door: 'timber'},
    room63: {wall: 'rails', door: 'flush'},
    room64: {wall: 'rails', door: 'flush'},
    room65: {wall: 'pilasters', door: 'timber'},
    room66: {wall: 'timber', door: 'timber'},
    room67: {wall: 'pilasters', door: 'stone'},
    room68: {wall: 'rails', door: 'flush'},
    room69a: {wall: 'alcove', door: 'stone'},
    room69b: {wall: 'alcove', door: 'stone'},
    room70: {wall: 'panels', door: 'flush'},
    room71: {wall: 'rails', door: 'flush'},
    room72: {wall: 'panels', door: 'flush'}
  };
  const doorFinishes = {
    arch: {body: '#aca191', light: '#e4d8bf', shade: '#776d60', reveal: '#b4a48c', inside: '#655e59'},
    stone: {body: '#a7a598', light: '#dfd8c6', shade: '#73736b', reveal: '#a7a497', inside: '#5a615d'},
    timber: {body: '#855e48', light: '#c8a282', shade: '#513e33', reveal: '#a17b5e', inside: '#615c54'},
    flush: {body: '#747e7c', light: '#bac3b6', shade: '#4a5556', reveal: '#99a39b', inside: '#4b585d'}
  };

  function mark(paint, x, y, width, height, color) {
    if (width <= 0 || height <= 0) return;
    paint.fillStyle = color;
    paint.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  function vertical(paint, x, y, width, height, colors) {
    const shade = paint.createLinearGradient(0, y, 0, y + height);
    colors.forEach((color, i) => shade.addColorStop(i / (colors.length - 1), color));
    mark(paint, x, y, width, height, shade);
  }

  function shape(paint, points, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    if (color) {
      paint.fillStyle = color;
      paint.fill();
    }
  }

  function line(paint, points, width, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.strokeStyle = color;
    paint.lineWidth = width;
    paint.stroke();
  }

  function grain(x, y, seed) {
    return ((Math.imul(x + 23 + seed, 59357) ^ Math.imul(y + 271, 31019)) >>> 7) & 255;
  }

  function texture(paint, x, y, width, height, light, shadow, seed) {
    for (let row = 0; row < height; row += 6) {
      for (let col = grain(row, x, seed) % 23; col < width - 5; col += 23) {
        const fleck = grain(col, row, seed);
        if (fleck > 110) continue;
        mark(paint, x + col, y + row + fleck % 3, 1 + fleck % 5, 1, fleck % 2 ? light : shadow);
      }
    }
  }

  function glow(paint, x, y, width, height, color) {
    const wash = paint.createRadialGradient(x, y, 8, x, y, Math.max(width, height) / 2);
    wash.addColorStop(0, color);
    wash.addColorStop(1, '#0000');
    mark(paint, x - width / 2, y - height / 2, width, height, wash);
  }

  function stoneFloor(paint, width, height, cool = false) {
    const tiles = cool ? ['#969691', '#a1a19b', '#a8a79e', '#939591'] : ['#a6a193', '#aaa79a', '#9d9a90', '#b2ada0'];
    mark(paint, 0, floorY, width, height - floorY, tiles[0]);
    for (let row = 0, y = floorY; y < height; row++) {
      const depth = 27 + row * 4;
      for (let column = 0, x = -(row % 2) * 76; x < width; x += 152, column++) {
        const color = tiles[(row + column * 3) % tiles.length];
        mark(paint, x, y, 152, depth, color);
        mark(paint, x, y, 152, 2, '#6d6f6861');
        mark(paint, x + 1, y + 2, 149, 1, '#e0d8b95c');
        mark(paint, x, y + 2, 1, depth - 2, '#6e6d613f');
      }
      y += depth;
    }
    texture(paint, 0, floorY, width, height - floorY, '#f0dec43e', '#524c3f26', 91);
    vertical(paint, 0, floorY, width, 35, ['#2b282c5e', '#2b282c18', '#0000']);
    vertical(paint, 0, height - 52, width, 52, ['#0000', '#514b404a']);
  }

  function plankFloor(paint, width, height, kind = 'oak') {
    const colors = kind === 'plum' ? ['#695346', '#785e4d', '#735949', '#866a55'] :
      kind === 'balcony' ? ['#99806b', '#a0876e', '#a99075', '#9a866f'] :
        ['#897565', '#826f5e', '#917e6e', '#856e5e'];
    mark(paint, 0, floorY, width, height - floorY, colors[0]);
    for (let y = floorY, row = 0; y < height; row++) {
      const depth = 16 + row * 2;
      const pitch = 137 + row * 8;
      for (let x = -((row * 39 + 30) % pitch), i = 0; x < width; x += pitch, i++) {
        const shade = grain(i, row, 109) % colors.length;
        mark(paint, x, y, pitch, depth, colors[shade]);
        mark(paint, x, y, pitch, 1, '#4e3a31a1');
        mark(paint, x + 1, y + 1, pitch - 2, 1, '#d9bd9c55');
        mark(paint, x, y + 1, 1, depth - 1, '#45382f7a');
        for (let fiber = 4; fiber < depth - 1; fiber += 4) {
          const end = grain(x, y + fiber, 27);
          mark(paint, x + 11 + end % 27, y + fiber, 24 + end % 47, 1, end % 2 ? '#e4c6a052' : '#523f3526');
        }
      }
      y += depth;
    }
    vertical(paint, 0, floorY, width, 40, ['#241d205e', '#31252321', '#0000']);
    vertical(paint, 0, height - 48, width, 48, ['#0000', '#33251d4c']);
  }

  function roomRoof(paint, width, vault) {
    vertical(paint, 0, 0, width, 84, ['#383e41', '#5e6765', '#41494b']);
    for (let x = 20; x < width; x += 182) {
      const w = Math.min(150, width - x - 8);
      vertical(paint, x + 6, 5, w - 9, 36, ['#6d7a79', '#a0ada6', '#bfc8b9']);
      mark(paint, x, 4, w, 4, '#383f3f');
      mark(paint, x, 41, w, 5, '#3e4a49');
      mark(paint, x + 62, 8, 4, 33, '#4f5f5d');
      mark(paint, x + 66, 8, 1, 33, '#c8d2c140');
      mark(paint, x + 111, 8, 4, 33, '#5a6866');
      shape(paint, [[x + 25, 10], [x + 50, 10], [x + 72, 37], [x + 49, 37]], '#f4f3da29');
    }
    mark(paint, 0, 46, width, 6, '#353f3e');
    mark(paint, 0, 52, width, 2, '#d9d0b37a');
    if (vault) return;
    vertical(paint, 0, 55, width, 24, ['#c2bdab', '#aaab9e', '#747a72']);
    mark(paint, 0, 63, width, 1, '#e6ddc155');
    mark(paint, 0, 78, width, 4, '#636b65');
    mark(paint, 0, 82, width, 2, '#d3c9b170');
  }

  function galleryLighting(paint, heads, plaster, width) {
    paint.save();
    paint.beginPath();
    paint.rect(0, 84, width, 302);
    paint.clip();
    for (const x of heads) {
      glow(paint, x, 153, 205, 283, '#fff2d844');
      const cone = paint.createLinearGradient(0, 111, 0, 348);
      cone.addColorStop(0, '#ffefcc21');
      cone.addColorStop(1, '#0000');
      shape(paint, [[x - 10, 99], [x + 11, 99], [x + 76, 311], [x - 79, 311]], cone);
    }
    paint.restore();
    mark(paint, 0, 83, width, 3, plaster);
  }

  function pilaster(paint, x, head, base, profile) {
    const height = base - head;
    mark(paint, x + 19, head + 2, 10, height, '#44483c3b');
    vertical(paint, x, head, 21, height, [profile.trim, profile.plaster, profile.shadow]);
    mark(paint, x, head, 3, height, '#e4dbc1b0');
    mark(paint, x + 18, head, 3, height, '#58594e85');
    for (const off of [6, 10, 14]) {
      mark(paint, x + off, head + 16, 1, height - 27, '#5a5b5058');
      mark(paint, x + off + 1, head + 16, 1, height - 27, '#e8e0ca40');
    }
    mark(paint, x - 5, head - 9, 31, 5, profile.plaster);
    mark(paint, x - 3, head - 4, 27, 7, profile.trim);
    mark(paint, x - 3, head - 1, 27, 1, '#5d5b4f9c');
    mark(paint, x - 3, base - 9, 27, 7, profile.trim);
    mark(paint, x - 5, base - 2, 31, 5, profile.shadow);
    mark(paint, x - 5, base - 2, 31, 2, '#e4d2b5a8');
  }

  function insetWall(paint, width, profile, variant) {
    const upper = 129;
    const lower = variant === 'alcove' ? 352 : 327;
    const positions = [38, ...profile.divisions, width - 39];
    for (let index = 1; index < positions.length; index++) {
      const x = positions[index - 1] + 8, span = positions[index] - x - 9;
      if (span < 60) continue;
      mark(paint, x, upper, span, lower - upper, profile.shadow);
      vertical(paint, x + 3, upper + 3, span - 8, lower - upper - 6,
        [profile.trim, profile.plaster, profile.plaster, profile.trim]);
      mark(paint, x + 2, upper + 2, 4, lower - upper - 4, '#4d534d48');
      mark(paint, x + span - 3, upper + 2, 2, lower - upper - 4, '#f5ead0a6');
      mark(paint, x + 2, lower - 2, span - 4, 2, '#f7f0d361');
    }
  }

  function lowerAshlar(paint, width, profile, seed) {
    for (let row = 0, y = 300; y < 399; row++, y += 32) {
      const offset = row % 2 ? -60 : 0;
      for (let x = offset; x < width; x += 120) {
        const face = grain(x, y, seed) % 2 ? profile.trim : profile.shadow;
        vertical(paint, x, y, 119, 31, [profile.trim, face]);
        mark(paint, x, y, 119, 2, '#e2d5ba7a');
        mark(paint, x + 117, y + 2, 2, 29, '#51564e4f');
      }
    }
    mark(paint, 0, 296, width, 4, '#d5c8ae');
    mark(paint, 0, 300, width, 2, '#626157');
  }

  function timberWainscot(paint, width, profile) {
    const y = 335;
    vertical(paint, 0, y, width, 67, ['#b08c6a', '#967450', '#6d5546']);
    for (let x = 54; x < width - 84; x += 129) {
      const span = Math.min(108, width - x - 36);
      mark(paint, x, y + 10, span, 45, '#775c49');
      vertical(paint, x + 3, y + 13, span - 6, 38, ['#b68d69', '#a17e5f', '#8d6b53']);
      mark(paint, x + 3, y + 13, span - 6, 1, '#d7ad867f');
      texture(paint, x + 4, y + 16, span - 9, 29, '#ce9d763f', '#69473640', x % 83);
    }
    mark(paint, 0, y, width, 5, '#c4a180');
    mark(paint, 0, y + 5, width, 2, '#6d5445');
    mark(paint, 0, 398, width, 4, profile.trim);
  }

  function displayRails(paint, width, profile) {
    mark(paint, 0, 113, width, 3, profile.shadow);
    mark(paint, 0, 116, width, 2, '#e4e0cf');
    mark(paint, 0, 358, width, 7, profile.shadow);
    mark(paint, 0, 358, width, 2, '#ded4bb');
    mark(paint, 0, 364, width, 1, '#6b6d63');
    for (const x of profile.divisions) {
      mark(paint, x - 4, 116, 12, 243, profile.trim);
      mark(paint, x - 4, 116, 2, 243, '#eae5d07b');
      mark(paint, x + 6, 118, 2, 239, '#60696383');
    }
  }

  function wallStructure(paint, width, profile, family, seed) {
    if (family === 'pilasters') {
      mark(paint, 0, 101, width, 5, profile.trim);
      mark(paint, 0, 106, width, 1, '#e1d7bd96');
      for (const x of profile.divisions) pilaster(paint, x, 123, 401, profile);
    }
    if (family === 'ashlar') lowerAshlar(paint, width, profile, seed);
    if (family === 'alcove' || family === 'panels') insetWall(paint, width, profile, family);
    if (family === 'timber') timberWainscot(paint, width, profile);
    if (family === 'rails') displayRails(paint, width, profile);
  }

  function backWall(paint, width, profile, seed, family) {
    const {plaster, shadow, trim, divisions, lights, vault} = profile;
    const wallTop = vault ? 53 : 84;
    vertical(paint, 0, wallTop, width, floorY - wallTop, [shadow, plaster, plaster, shadow]);
    texture(paint, 0, wallTop, width, floorY - wallTop, '#e5dbc45e', '#61605233', seed);
    for (const x of divisions) {
      mark(paint, x, 94, 11, 275, '#55594c16');
      mark(paint, x, 94, 3, 267, '#c4bca143');
      mark(paint, x + 3, 94, 2, 267, '#55594c3e');
    }
    // The pale display partitions continue past the rail into the shallow
    // soffit. Warm mounting edges stay over the documented stone walkway.
    if (profile.stone) {
      mark(paint, 0, 97, width, 2, '#ddd7c0');
      mark(paint, 0, 100, width, 2, '#89867b');
      for (const x of divisions) {
        vertical(paint, x - 1, 102, 9, 248, ['#cfccbd', '#bab7aa', '#9e9e93']);
        mark(paint, x + 1, 107, 2, 233, '#eee3cc75');
        mark(paint, x + 8, 105, 1, 243, '#7776675e');
      }
    }
    mark(paint, 0, 352, width, 2, '#f1e7ca60');
    vertical(paint, 0, 354, width, 48, [trim, shadow]);
    texture(paint, 0, 356, width, 44, '#e1d4bc35', '#504c3d38', seed + 10);
    mark(paint, 0, 361, width, 3, '#655e504a');
    mark(paint, 0, 364, width, 2, '#e9dbba48');
    mark(paint, 0, 400, width, 5, '#656459');
    mark(paint, 0, 405, width, 4, '#c9bea5');
    mark(paint, 0, 409, width, 6, '#67635a');
    wallStructure(paint, width, profile, family, seed);
    if (!vault) galleryLighting(paint, lights, plaster, width);
  }

  function room(paint, width, height, id, profile) {
    roomRoof(paint, width, profile.vault);
    backWall(paint, width, profile, Number(id.slice(4, 6)) * 17, roomStructures[id].wall);
    if (profile.stone) stoneFloor(paint, width, height);
    else plankFloor(paint, width, height);
    window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,'middle',0,profile.stone);
    for (const x of profile.lights) glow(paint, x * 1.02, 457, 164, 82, '#f4dea126');
    if (profile.stone) {
      // Separate exhibit platform material from the verified stone circulation strip.
      for (const [x, end] of id === 'room66' ? [[145, 755]] : [[247, 743]]) {
        mark(paint, x, 398, end - x, 17, '#81634e');
        mark(paint, x, 399, end - x, 2, '#c8a17a');
        mark(paint, x + 3, 410, end - x - 6, 2, '#ad815d41');
      }
    }
  }

  function archPoints(x, y, width, height, spring) {
    return [[x, y + height], [x, y + spring], [x + Math.round(width * .12), y + 11],
      [x + Math.round(width * .26), y + 3], [x + Math.round(width * .43), y],
      [x + Math.round(width * .57), y], [x + Math.round(width * .74), y + 3],
      [x + Math.round(width * .88), y + 11], [x + width, y + spring], [x + width, y + height]];
  }

  function glassArch(paint, x, y, width, height, mode) {
    const shadows = mode === 'bridge';
    shape(paint, archPoints(x - 7, y - 7, width + 14, height + 12, 45), '#c7bbb0');
    shape(paint, archPoints(x - 4, y - 3, width + 8, height + 6, 43), '#736e64');
    paint.save();
    shape(paint, archPoints(x, y, width, height, 40));
    paint.clip();
    vertical(paint, x, y, width, height, shadows ? ['#74888d', '#a4b9b9', '#d6ded2'] :
      ['#809a9e', '#a7baba', '#d9d7c0']);
    for (let mullion = x + 18; mullion < x + width; mullion += 30) {
      mark(paint, mullion, y, 3, height, '#586d71');
      mark(paint, mullion + 3, y, 1, height, '#cbd7c5b0');
    }
    for (let bar = y + 36; bar < y + height; bar += 31) {
      mark(paint, x, bar, width, 3, '#637c7e');
      mark(paint, x, bar + 3, width, 1, '#c8d5c8');
    }
    mark(paint, x + width / 2, y, 5, height, '#53676b');
    shape(paint, [[x + 26, y], [x + 50, y], [x + 117, y + height], [x + 98, y + height]], '#fff9d644');
    shape(paint, [[x + 53, y], [x + 59, y], [x + 131, y + height], [x + 126, y + height]], '#fff9d625');
    texture(paint, x, y, width, height, '#fff5cc38', '#637c7030', x % 117);
    paint.restore();
    mark(paint, x - 9, y + height - 3, width + 18, 5, '#a1927e');
    mark(paint, x - 11, y + height + 2, width + 22, 4, '#d5c8ad');
    mark(paint, x - 8, y + height + 6, width + 16, 9, '#796f61');
  }

  function railing(paint, left, width, beamY, phase = 0) {
    mark(paint, left, beamY, width, 8, '#4b5653');
    mark(paint, left, beamY - 3, width, 3, '#d2c09f');
    mark(paint, left, beamY + 7, width, 2, '#8f9382');
    for (let x = left + 9 + phase; x < left + width - 4; x += 51) {
      mark(paint, x, beamY + 8, 4, floorY - beamY - 13, '#455451');
      mark(paint, x + 4, beamY + 11, 1, floorY - beamY - 18, '#bdc3ac');
      mark(paint, x + 5, beamY + 9, 44, floorY - beamY - 14, '#5b878428');
      shape(paint, [[x + 8, beamY + 10], [x + 16, beamY + 10],
        [x + 31, floorY - 5], [x + 22, floorY - 5]], '#e4e7cb28');
    }
    for (let x = left + 2; x < left + width - 15; x += 262) {
      vertical(paint, x, beamY - 4, 16, floorY - beamY + 4, ['#c2b399', '#9b8d78', '#776f61']);
      mark(paint, x + 3, beamY, 3, floorY - beamY - 2, '#d0bf9e99');
      mark(paint, x - 3, beamY - 8, 22, 6, '#d2c4a9');
      mark(paint, x - 1, floorY - 7, 18, 7, '#ada086');
    }
    mark(paint, left, floorY - 5, width, 5, '#797161');
    mark(paint, left, floorY, width, 3, '#d5c5a681');
  }

  function nave(paint, left, width, top, mode) {
    const dark = mode === 'rodin';
    paint.save();
    paint.beginPath();
    paint.rect(left, top, width, floorY - top);
    paint.clip();
    vertical(paint, left, top, width, floorY - top, dark ? ['#817d70', '#acaa93', '#6d6e62'] :
      ['#939184', '#b4ab96', '#7c7a6c']);
    texture(paint, left, top, width, floorY - top, '#f6dfb329', '#5a514331', 92);
    mark(paint, left, top, width, 4, '#ded5ba');
    mark(paint, left, top + 4, width, 4, '#848478');
    const pitch = mode === 'south' ? 237 : 266;
    for (let x = left - 14; x < left + width; x += pitch) {
      glassArch(paint, x + 20, top + 25, pitch - 47, 137, 'nave');
      vertical(paint, x + 4, top + 20, 10, 229, ['#c0ae93', '#aa9d87', '#746c60']);
      mark(paint, x + 5, top + 22, 2, 174, '#d6c4a4');
      mark(paint, x + 11, top + 24, 2, 171, '#73685a');
      for (let lower = x + 31; lower < x + pitch - 44; lower += 62) {
        mark(paint, lower, top + 184, 48, 44, '#706f64');
        vertical(paint, lower + 3, top + 187, 42, 36, ['#726e62', '#9e977d']);
        mark(paint, lower + 3, top + 187, 42, 2, '#b3a992');
      }
    }
    mark(paint, left, top + 174, width, 3, '#a99880');
    mark(paint, left, top + 231, width, 8, '#6f7168');
    for (let x = left + 11; x < left + width; x += 117) {
      shape(paint, [[x, top + 242], [x + 57, top + 242], [x + 106, 410], [x - 18, 410]], '#e2cda445');
    }
    railing(paint, left, width, mode === 'south' ? 338 : 331);
    paint.restore();
  }

  function balcony(paint, width, height, id) {
    roomRoof(paint, width, false);
    plankFloor(paint, width, height, 'balcony');
    if (id === 'rodin') {
      const profile = {plaster: '#a8a08e', shadow: '#696c61', trim: '#938976',
        divisions: [82, 235, 526, 582, 1516], lights: [470, 1165], vault: false};
      backWall(paint, width, profile, 81);
      nave(paint, 590, width - 630, 108, 'rodin');
      for (const x of [580, width - 84]) {
        vertical(paint, x, 103, 17, 312, ['#cabd9f', '#b4aa96', '#968d76']);
        mark(paint, x + 1, 107, 4, 295, '#dcccac');
        mark(paint, x + 14, 111, 2, 294, '#786f60');
      }
    } else {
      nave(paint, 0, width, 94, id === 'middleSouthWing' ? 'south' : 'seine');
    }
    for (let x = id === 'rodin' ? 670 : 118; x < width; x += 270) {
      shape(paint, [[x, floorY], [x + 61, floorY], [x + 128, 577], [x + 50, 577]], '#f3ce9a33');
      line(paint, [[x + 51, floorY], [x + 103, 568]], 2, '#f3d6b240');
    }
  }

  function westConnector(paint, width, height) {
    roomRoof(paint, width, false);
    vertical(paint, 0, 84, width, 331, ['#8d8b83', '#c2bcae', '#beb6a4', '#8b8172']);
    texture(paint, 0, 87, width, 324, '#eadbb742', '#665c4933', 44);
    for (let x = 6; x < width; x += 370) {
      mark(paint, x + 22, 110, 3, 272, '#d8c9af96');
      mark(paint, x + 25, 110, 2, 272, '#7d735d7a');
      mark(paint, x + 5, 111, 36, 5, '#838071');
      mark(paint, x + 11, 116, 24, 2, '#c9b592');
      glow(paint, x + 23, 173, 144, 175, '#fff4cf3d');
    }
    mark(paint, 0, 369, width, 3, '#d8c6a4');
    vertical(paint, 0, 373, width, 42, ['#9f9887', '#7f7b6b', '#656759']);
    mark(paint, 0, 409, width, 3, '#c7b99f');
    stoneFloor(paint, width, height);
  }

  function medalCase(paint, x) {
    const base = 472, w = 178, height = 75, top = 343;
    shape(paint, [[x - 3, base - 2], [x + w + 12, base - 2], [x + w + 28, base + 8], [x - 19, base + 8]], '#493d3055');
    for (const leg of [x + 11, x + w - 18]) {
      vertical(paint, leg, 419, 9, 51, ['#665d4b', '#948375', '#4d463a']);
      mark(paint, leg + 2, 422, 2, 43, '#c9b19a75');
      mark(paint, leg - 3, 468, 15, 3, '#3e392d');
    }
    vertical(paint, x, top, w, height, ['#565446', '#b6aa8e', '#716955']);
    mark(paint, x + 5, top + 5, w - 10, 61, '#98aaa298');
    vertical(paint, x + 8, top + 11, w - 16, 47, ['#625f52', '#8c866d', '#999179']);
    for (let i = 0; i < 3; i++) {
      const trayX = x + 19 + 52 * i;
      mark(paint, trayX, top + 20, 38, 25, '#565e57');
      mark(paint, trayX + 2, top + 22, 34, 19, '#736f61');
      shape(paint, [[trayX + 15, top + 24], [trayX + 23, top + 24], [trayX + 26, top + 27], [trayX + 26, top + 34],
        [trayX + 22, top + 37], [trayX + 14, top + 37], [trayX + 11, top + 34], [trayX + 11, top + 28]], '#a98e58');
      mark(paint, trayX + 15, top + 26, 5, 7, '#d0b474');
    }
    shape(paint, [[x + 13, top + 6], [x + 45, top + 6], [x + 102, top + 58], [x + 75, top + 58]], '#f0f1dc35');
    mark(paint, x, top, w, 3, '#ded4b6');
    mark(paint, x, top + 67, w, 3, '#d3bf97');
    mark(paint, x, top + 70, w, 6, '#675d4c');
  }

  function medalBridge(paint, width, height) {
    roomRoof(paint, width, false);
    vertical(paint, 0, 84, width, 331, ['#8e968f', '#a2aaa4', '#687471']);
    for (let x = 24; x < width - 38; x += 174) {
      glassArch(paint, x + 11, 108, 126, 204, 'bridge');
    }
    railing(paint, 0, width, 344, 11);
    stoneFloor(paint, width, height, true);
    for (const x of [106, 274, 448, 623, 800]) {
      shape(paint, [[x - 31, floorY], [x + 27, floorY], [x + 73, 599], [x + 8, 599]], '#ead6a83a');
    }
    medalCase(paint, 294);
    medalCase(paint, 586);
  }

  function pavilion(paint, width, height, id) {
    const upper = id !== 'pav2';
    const high = id === 'pav4';
    const plum = high ? ['#312936', '#684e5d', '#533b49'] : ['#352b36', '#68515f', '#4c3947'];
    vertical(paint, 0, 0, width, floorY, plum);
    texture(paint, 288, 54, width - 288, 342, '#edccb644', '#2d26333a', high ? 89 : 41);
    mark(paint, 0, 0, width, 34, '#342c35');
    mark(paint, 0, 34, width, 5, '#a8907f');
    mark(paint, 0, 39, width, 9, '#43323b');
    const rail = upper ? 246 : 197;
    if (upper) {
      vertical(paint, 26, 0, 223, floorY, high ? ['#d1cfc0', '#8b7e80', '#504856'] :
        ['#c6c7bb', '#756d73', '#453d49']);
      shape(paint, [[25, 0], [249, 0], [214, 66], [66, 79]], '#d8dfce');
      for (let x = 54; x < 243; x += 39) {
        line(paint, [[x, 0], [x - 8, 74]], 4, '#738786');
        line(paint, [[x + 3, 0], [x - 5, 73]], 1, '#b6c4b9');
      }
      mark(paint, 27, 75, 219, 6, '#bbaea3');
      const levels = high ? [107, rail, 368] : [93, rail, 357];
      for (const y of levels) {
        vertical(paint, 43, y - 5, 180, 81, ['#413842', '#6d5a61', '#3a2d35']);
        mark(paint, 43, y + 19, 178, 21, '#b69083');
        mark(paint, 43, y + 19, 178, 2, '#e2b8a5');
        mark(paint, 45, y - 10, 177, 3, '#dac5ab');
        for (let x = 48; x < 217; x += 38) {
          mark(paint, x, y - 7, 33, 26, '#92a49936');
          mark(paint, x, y - 7, 2, 27, '#cbbfb0a0');
          shape(paint, [[x + 7, y - 6], [x + 11, y - 6], [x + 20, y + 19], [x + 15, y + 19]], '#f5e6cc53');
        }
        glow(paint, 113, y + 55, 128, 45, '#ffdf9f29');
      }
      vertical(paint, 248, 0, 40, floorY, ['#a25149', '#bc6858', '#8c4540']);
      mark(paint, 248, 0, 5, floorY, '#d28164');
      mark(paint, 282, 0, 6, floorY, '#583039');
    } else {
      vertical(paint, 35, 52, 195, 345, ['#b77360', '#9a5f50', '#7d463e']);
      mark(paint, 35, 53, 6, 345, '#db9a7e');
      mark(paint, 226, 54, 4, 342, '#5a343b');
      mark(paint, 234, 66, 632, 2, '#d0aa9060');
    }
    const heads = id === 'pav2' ? [340, 620, 786] : high ? [384, 514, 676, 793] : [344, 474, 654];
    galleryLighting(paint, heads, '#a4857631', width);
    const baseX = upper ? 288 : 35;
    mark(paint, baseX, 392, width - baseX, 10, '#745654');
    mark(paint, baseX, 402, width - baseX, 4, '#a17c68');
    mark(paint, 0, 409, width, 6, '#6c534c');
    plankFloor(paint, width, height, 'plum');
    shape(paint, [[48, floorY], [upper ? 241 : 210, floorY], [357, 558], [130, 558]], '#edc98c2d');
    for (const [i, x] of heads.entries()) {
      glow(paint, x + 4 * i, 479, 168, 94, '#eab78c28');
    }
  }

  function dome(paint, large) {
    const outer = large ? [[153, 116], [188, 73], [253, 31], [327, 7], [573, 7], [647, 31], [712, 73], [747, 116]] :
      [[77, 160], [125, 104], [215, 78], [685, 78], [775, 104], [823, 160]];
    const inner = large ? [[166, 111], [202, 75], [263, 38], [336, 17], [564, 17], [637, 38], [698, 75], [734, 111]] :
      [[97, 154], [138, 111], [221, 91], [679, 91], [762, 111], [803, 154]];
    shape(paint, outer, '#8d8370');
    paint.save();
    shape(paint, inner);
    paint.clip();
    vertical(paint, 77, 7, 746, 160, large ? ['#eee6ca', '#d2cbb7', '#bab6a2'] :
      ['#ded5bf', '#c5c6b6', '#9da99d']);
    for (const x of [263, 331, 386, 450, 514, 569, 637]) {
      const bottom = 450 + (x - 450) * 1.42;
      line(paint, [[x, large ? 10 : 83], [Math.round((x + bottom) / 2), large ? 55 : 115], [bottom, large ? 112 : 157]],
        x === 450 ? 5 : 3, '#8a897956');
      line(paint, [[x + 3, large ? 12 : 85], [bottom + 4, large ? 113 : 158]], 1, '#fcf0cf7b');
    }
    texture(paint, 77, 7, 746, 160, '#fff4dc59', '#6c655833', 97);
    paint.restore();
    line(paint, outer, 3, '#7c7365');
    line(paint, inner, 4, '#e3d4b5');
    if (large) {
      mark(paint, 163, 113, 574, 4, '#e8d9b8');
      mark(paint, 153, 117, 594, 6, '#917e67');
    } else {
      mark(paint, 82, 157, 736, 5, '#e6d8bd');
      mark(paint, 78, 162, 744, 6, '#8e8374');
      for (const x of [78, 806]) {
        vertical(paint, x, 166, 16, 243, ['#c2b59d', '#ad9e86', '#8b7f6c']);
        mark(paint, x + 3, 174, 2, 220, '#e1d4b9');
        mark(paint, x + 11, 174, 3, 220, '#91816d');
        mark(paint, x - 3, 402, 22, 8, '#b29d83');
      }
    }
  }

  function woodwork(paint, x, w, continuous) {
    const top = continuous ? 100 : 119;
    vertical(paint, x, top, w, floorY - top, ['#8b624a', '#976c51', '#644634']);
    mark(paint, x - 2, top, w + 4, 8, '#b48966');
    mark(paint, x - 3, top - 2, w + 6, 3, '#deb890');
    mark(paint, x, top + 10, w, 5, '#553b2e');
    const frames = continuous ? 3 : 2;
    const span = Math.floor((w - 20) / frames);
    for (let i = 0; i < frames; i++) {
      const left = x + 10 + i * span;
      vertical(paint, left, top + 23, span - 5, floorY - top - 46, ['#b18862', '#bda07a', '#997354']);
      mark(paint, left, top + 23, span - 5, 3, '#cfaa82');
      mark(paint, left, top + 27, 3, floorY - top - 58, '#76523b');
      mark(paint, left + span - 7, top + 27, 2, floorY - top - 58, '#d3ae84');
      mark(paint, left, floorY - 24, span - 5, 3, '#6b4836');
      texture(paint, left + 4, top + 27, span - 11, floorY - top - 51, '#e2bb8b47', '#54392830', i * 17);
      const b = left + Math.round(span / 2);
      const y = top + 51;
      line(paint, [[b, y + 41], [b - 6, y + 23], [b - 4, y + 10], [b, y + 3], [b + 4, y + 10], [b + 6, y + 23], [b, y + 41]],
        2, '#8e6048');
      line(paint, [[b - 1, y + 42], [b + 4, y + 52], [b + 2, y + 65]], 1, '#e5bc88');
    }
    mark(paint, x - 3, floorY - 13, w + 6, 5, '#a98160');
    mark(paint, x - 5, floorY - 8, w + 10, 8, '#614636');
  }

  function hearth(paint) {
    vertical(paint, 631, 201, 88, 205, ['#b6a794', '#cdb99e', '#a08a76']);
    mark(paint, 635, 204, 80, 4, '#ead6bc');
    mark(paint, 638, 214, 74, 77, '#927f6c');
    vertical(paint, 643, 219, 64, 67, ['#dbc8ab', '#c7ad91', '#a88e75']);
    line(paint, [[649, 225], [699, 225], [699, 279]], 2, '#ead6b9');
    mark(paint, 628, 295, 95, 9, '#d8c0a1');
    mark(paint, 625, 294, 101, 3, '#f0ddbf');
    mark(paint, 631, 304, 89, 7, '#8d7968');
    vertical(paint, 641, 315, 68, 85, ['#66594c', '#524844', '#918471']);
    shape(paint, archPoints(648, 325, 54, 64, 18), '#383a39');
    for (const x of [654, 667, 681, 694]) mark(paint, x, 363, 3, 25, '#a49273');
    mark(paint, 649, 368, 50, 3, '#c2ab82');
    mark(paint, 644, 395, 63, 4, '#765e49');
    mark(paint, 625, 400, 101, 6, '#e3ccaa');
    mark(paint, 622, 406, 107, 9, '#a28b74');
    mark(paint, 620, 415, 111, 4, '#c7ad8b');
  }

  const shells = {
    medalBridge,
    middleSouthWing: balcony,
    westMiddleWing: westConnector,
    rodin: balcony,
    terrace1870: balcony,
    pav2: pavilion,
    pav3: pavilion,
    pav4: pavilion
  };
  const details = {
    room57: paint => dome(paint, false),
    room58: paint => dome(paint, true),
    room61: paint => woodwork(paint, 613, 113, false),
    room65: hearth,
    room66: paint => woodwork(paint, 145, 610, true)
  };

  function layer(key, width, height, paint) {
    let canvas = cachedSurfaces.get(key);
    if (!canvas || window.ORSAY_RECAST?.stale(canvas)) {
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const brush = canvas.getContext('2d');
      if (!brush?.createLinearGradient || !brush.createRadialGradient) return null;
      brush.imageSmoothingEnabled = false;
      paint(brush);
      if(key.startsWith('shell:'))window.ORSAY_ATELIER?.finish(brush,width,key.split(':')[1]);
      cachedSurfaces.set(key, canvas);
    }
    return canvas;
  }

  function drawShell({id, width, height}) {
    const profile = roomProfiles[id];
    const draw = shells[id];
    if (!profile && !draw) return false;
    const canvas = layer(`shell:${id}:${width}:${height}`, width, height,
      paint => profile ? room(paint, width, height, id, profile) : draw(paint, width, height, id));
    if (!canvas) return false;
    ctx.drawImage(canvas, 0, 0);
    return true;
  }

  function drawDetail({id}) {
    const draw = details[id];
    if (!draw) return false;
    const canvas = layer(`detail:${id}`, SIDE_W, H, draw);
    if (!canvas) return false;
    ctx.drawImage(canvas, 0, 0);
    return true;
  }

  function portalProfile(half, top, curve) {
    if (!curve) return [[-half, floorY], [-half, top], [half, top], [half, floorY]];
    const crown = (n, h) => [Math.round(half * n), top + Math.round(curve * h)];
    return [[-half, floorY], [-half, top + curve], crown(-.88, .55), crown(-.64, .24),
      crown(-.32, .06), [0, top], crown(.32, .06), crown(.64, .24), crown(.88, .55),
      [half, top + curve], [half, floorY]];
  }

  function portalInner(paint, half, top, curve, finish) {
    paint.save();
    shape(paint, portalProfile(half, top, curve));
    paint.clip();
    vertical(paint, -half, top, half * 2, floorY - top, ['#333d41', finish.inside, '#89928a']);
    shape(paint, [[-half, top], [-half + 13, top + 19], [-half + 13, floorY - 41], [-half, floorY]],
      finish.reveal);
    shape(paint, [[half, top], [half - 12, top + 20], [half - 12, floorY - 41], [half, floorY]],
      finish.shade);
    mark(paint, -half + 13, top + 20, 2, floorY - top - 61, '#c7c4b07d');
    mark(paint, half - 14, top + 20, 2, floorY - top - 61, '#363c3c8a');
    shape(paint, [[-half + 13, 374], [half - 12, 374], [half, floorY], [-half, floorY]],
      '#a59177');
    line(paint, [[-15, 375], [-23, floorY]], 1, '#d4bda067');
    line(paint, [[12, 375], [21, floorY]], 1, '#5d514546');
    window.ORSAY_ARCHITECTURE_REFINEMENT?.passage(paint,0,top+20,half-13,374,'#839493');
    paint.restore();
  }

  function wallPortal(paint, style, type) {
    const finish = doorFinishes[style];
    const half = type === 'opening' ? 47 : 44;
    const top = type === 'opening' ? 133 : 135;
    const arch = style === 'arch' ? 31 : 0;
    shape(paint, portalProfile(half + 13, top - 13, arch + (arch ? 4 : 0)), '#4b474294');
    shape(paint, portalProfile(half + 12, top - 12, arch + (arch ? 3 : 0)), finish.body);
    shape(paint, portalProfile(half + 7, top - 7, arch), finish.shade);
    shape(paint, portalProfile(half + 4, top - 4, arch), finish.light);
    portalInner(paint, half, top, arch, finish);

    if (arch) {
      const crown = polygonIndex => portalProfile(half + 12, top - 12, 34)[polygonIndex];
      for (const item of [2, 4, 6, 8]) {
        const [x, y] = crown(item);
        line(paint, [[x, y], [Math.round(x * .83), y + 9]], 1, '#6f655a');
      }
      shape(paint, [[-5, top - 14], [5, top - 14], [4, top - 5], [-4, top - 5]], '#e7d6b9');
      for (const y of [top + 35, top + 100, top + 166, top + 232]) {
        mark(paint, -half - 11, y, 7, 1, '#727166');
        mark(paint, half + 4, y, 7, 1, '#6d685d');
      }
    } else if (style === 'stone') {
      mark(paint, -half - 13, top - 13, half * 2 + 26, 4, finish.light);
      mark(paint, -half - 10, top - 9, half * 2 + 20, 3, finish.body);
      mark(paint, -half - 10, top + 8, 4, floorY - top - 10, '#e7dcca91');
      mark(paint, half + 7, top + 8, 4, floorY - top - 10, '#64635f91');
    } else if (style === 'timber') {
      mark(paint, -half - 11, top - 11, half * 2 + 22, 5, '#b88c67');
      for (const x of [-half - 10, half + 7]) {
        mark(paint, x, top + 2, 2, floorY - top - 6, '#dfb08592');
        for (let y = top + 13; y < floorY - 7; y += 36) {
          mark(paint, x + 3, y, 1, 18, '#5f473c66');
        }
      }
    } else {
      mark(paint, -half - 6, top - 6, half * 2 + 12, 3, '#bac6bd');
      mark(paint, -half - 5, top + 4, 2, floorY - top - 8, '#c3cec3');
      mark(paint, half + 5, top + 4, 2, floorY - top - 8, '#465250');
    }

    mark(paint, -half - 7, floorY - 2, half * 2 + 14, 3, finish.light);
    mark(paint, -half - 5, floorY + 1, half * 2 + 10, 3, finish.shade);
    const end = type === 'opening' ? 463 : 452;
    const wash = paint.createLinearGradient(0, floorY + 4, 0, end);
    wash.addColorStop(0, '#cba87962');
    wash.addColorStop(1, '#0000');
    shape(paint, [[-half + 2, floorY + 4], [half - 2, floorY + 4], [half + 21, end], [-half - 21, end]], wash);
  }

  function sideOpening(paint, style) {
    const finish = doorFinishes[style];
    vertical(paint, 0, 190, 49, 224, ['#303c3f', finish.inside, '#9d998b']);
    shape(paint, [[0, 382], [37, 382], [49, floorY], [0, floorY]], '#91816d');
    shape(paint, [[34, 201], [48, 190], [48, floorY], [34, floorY]], finish.reveal);
    vertical(paint, 48, 185, 14, 230, [finish.light, finish.body, finish.shade]);
    mark(paint, 48, 187, 2, 227, finish.light);
    mark(paint, 59, 187, 3, 227, finish.shade);
    mark(paint, 45, 183, 20, 6, finish.light);
    if (style === 'arch' || style === 'stone') {
      for (const y of [218, 278, 338, 398]) mark(paint, 51, y, 9, 2, '#e3d7c094');
    } else {
      mark(paint, 52, 194, 2, 207, finish.light);
      mark(paint, 56, 194, 1, 207, finish.shade);
    }
    mark(paint, 0, floorY, 48, 3, finish.light);
    shape(paint, [[0, 419], [45, 419], [70, 454], [0, 454]], '#c4a77d32');
  }

  function floorOpening(paint, style) {
    const finish = doorFinishes[style];
    const depth = paint.createLinearGradient(0, 517, 0, 620);
    depth.addColorStop(0, '#fff0cb18');
    depth.addColorStop(1, '#4e4e392c');
    shape(paint, [[-43, 514], [43, 514], [72, 620], [-72, 620]], depth);
    for (const sign of [-1, 1]) {
      shape(paint, [[sign * 51, 514], [sign * 43, 514], [sign * 67, 620], [sign * 74, 620]], finish.body);
      line(paint, [[sign * 44, 515], [sign * 68, 620]], 2, finish.light);
    }
    mark(paint, -70, 608, 140, 3, finish.shade);
    mark(paint, -70, 611, 140, 1, '#d7c0a082');
  }

  function drawDoor(id, x, type = 'door', span) {
    const style = roomStructures[id]?.door;
    if (!style) return false;
    if (type === 'side-left' || type === 'side-right') {
      const canvas = layer(`side:${style}`, 72, 276, paint => {
        paint.translate(0, -180);
        sideOpening(paint, style);
      });
      if (!canvas) return false;
      if (type === 'side-left') {
        ctx.drawImage(canvas, 0, 180);
      } else {
        ctx.save();
        ctx.translate(span, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(canvas, 0, 180);
        ctx.restore();
      }
      return true;
    }
    const floor = type === 'floor';
    if (!floor && type !== 'door' && type !== 'opening') return false;
    const y = floor ? 512 : 115;
    const canvas = layer(`portal:${style}:${type}`, 152, floor ? 108 : 350, paint => {
      paint.translate(76, -y);
      if (floor) floorOpening(paint, style);
      else wallPortal(paint, style, type);
    });
    if (!canvas) return false;
    ctx.drawImage(canvas, x - 76, y);
    return true;
  }

  window.ORSAY_MIDDLE_GALLERY_ART = Object.freeze({drawShell, drawDetail, drawDoor});
})();

;
// orsay-ground-gallery-art.js
// Ground-floor finishes remain visual studies. Door locations, artwork slots
// and display evidence belong to the existing scene and navigation layers.
(() => {
  'use strict';

  const wallFoot = 415;
  const foreEdge = 501;
  const wallMargin = 102;
  const surfaceLimit = 6;
  const layers = new Map();
  const palettes = {
    classical: {plaster:'#b9b4aa', highlight:'#ddd4c5', shade:'#99958e', dado:'#696257', floor:'#86745f', light:'#f9e3ad', fascia:'#3c4141'},
    realism: {plaster:'#b2aea3', highlight:'#d8cfc0', shade:'#929087', dado:'#655d50', floor:'#7f6b54', light:'#fff0c1', fascia:'#383e3c'},
    portrait: {plaster:'#afada7', highlight:'#d0cdc2', shade:'#8b8986', dado:'#585950', floor:'#7d6e60', light:'#f4e5be', fascia:'#353b3d'},
    study: {plaster:'#b7b7b0', highlight:'#d7d7ca', shade:'#95978e', dado:'#687166', floor:'#8b7a66', light:'#edf0d8', fascia:'#424b47'},
    colonnade: {plaster:'#b9b8b2', highlight:'#e4ded0', shade:'#96958a', dado:'#70675a', floor:'#8d7860', light:'#f6e6ba', fascia:'#3d4848'},
    research: {plaster:'#796776', highlight:'#a18b9b', shade:'#524955', dado:'#544752', floor:'#716453', light:'#f6d9a1', fascia:'#332a34'},
    archive: {plaster:'#958d94', highlight:'#b4a7ad', shade:'#706871', dado:'#595058', floor:'#726251', light:'#f2d7a7', fascia:'#392f38'},
    model: {plaster:'#a5a8a2', highlight:'#cdd2c5', shade:'#828982', dado:'#5a665c', floor:'#a9a69a', light:'#f4efd5', fascia:'#343e3c'}
  };

  // These are existing display centres, not newly asserted museum wall positions.
  const scenes = {
    room1:{style:'classical', lights:[408,688], wall:'panels', panels:[[266,542],[559,817]], door:'stone', ceiling:'coffer'},
    room2:{style:'classical', lights:[418,703], wall:'panels', panels:[[269,839]], door:'stone', ceiling:'coffer'},
    room3:{style:'classical', lights:[422,720], wall:'piers', piers:[264,611,843], door:'stone', ceiling:'coffer'},
    room4:{style:'realism', lights:[219,390,687], wall:'rail', door:'oak', ceiling:'beam'},
    room5:{style:'realism', lights:[206,414,687], wall:'rail', door:'oak', ceiling:'beam', passage:'oak', grain:1},
    room6:{style:'realism', lights:[402,704], wall:'piers', piers:[275,594,818], door:'ashlar', ceiling:'rib', passage:'stone', grain:2},
    room7:{style:'realism', lights:[486,720], wall:'piers', piers:[363,596,860], door:'ashlar', ceiling:'rib', passage:'stone', daybreak:176},
    room8a:{style:'study', lights:[503,724], wall:'lining', panels:[[364,637]], door:'flush', ceiling:'track'},
    room8b:{style:'study', lights:[389,538], wall:'lining', panels:[[357,665]], door:'flush', ceiling:'track', grain:1},
    room8c:{style:'study', lights:[313,501,716], wall:'lining', panels:[[239,391],[411,607],[628,817]], door:'flush', ceiling:'track', grain:2},
    room9:{style:'portrait', lights:[286,399,522,753], wall:'panels', panels:[[236,609],[649,842]], door:'oak', ceiling:'coffer'},
    room9bis:{style:'portrait', lights:[508,764], wall:'piers', piers:[409,622,850], door:'ashlar', ceiling:'rib', grain:2},
    room10a:{style:'study', lights:[501,706], wall:'lining', panels:[[371,655]], door:'flush', ceiling:'track', grain:3},
    room10b:{style:'research', lights:[82,330,494,727], trim:'plain', grain:1},
    room11:{style:'portrait', lights:[481,738], wall:'panels', panels:[[387,608],[636,841]], door:'oak', ceiling:'coffer', grain:1},
    room12:{style:'portrait', lights:[537,735], wall:'rail', door:'flush', ceiling:'track', grain:2},
    room13:{style:'portrait', lights:[490,737], wall:'piers', piers:[380,631,839], door:'ashlar', ceiling:'rib', grain:3},
    room14:{style:'portrait', lights:[409,721], wall:'panels', panels:[[275,544],[578,871]], door:'oak', ceiling:'coffer', passage:'oak', grain:4},
    room18:{style:'portrait', lights:[336,534,734], wall:'lining', panels:[[223,649],[664,843]], door:'flush', ceiling:'track', passage:'stone', grain:5},
    lille1:{style:'colonnade', lights:[385,850,1127,1800], trim:'broad', bays:530},
    lille2:{style:'colonnade', lights:[328,755,1278,1835,2380,2840], trim:'double', bays:530},
    seine1:{style:'colonnade', lights:[506,966,1260,1918,2390,2850], trim:'moulded', bays:390, grain:2},
    seine2:{style:'colonnade', lights:[506,912,1280,1650,2140,2670], trim:'compound', bays:390, grain:3},
    paris:{style:'model', lights:[210,445,710], trim:'double', paving:true},
    tempI:{style:'archive', lights:[], trim:'plain', paving:true},
    tempII:{style:'archive', lights:[506], trim:'broad'}
  };

  function box(paint, x, y, w, h, ink) {
    if (w <= 0 || h <= 0) return;
    paint.fillStyle = ink;
    paint.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function wash(paint, x, y, w, h, stops) {
    const shade = paint.createLinearGradient(0, y, 0, y + h);
    for (const [at, ink] of stops) shade.addColorStop(at, ink);
    box(paint, x, y, w, h, shade);
  }

  function shape(paint, points, ink) {
    paint.fillStyle = ink;
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    paint.fill();
  }

  function grain(x, y, seed) {
    return ((Math.imul(x + 371, 132049) ^ Math.imul(y + seed * 19 + 73, 90127)) >>> 11) & 127;
  }

  function grainMark(paint, x, y, width, height, seed) {
    for (let row = 5; row < height; row += 7) {
      for (let column = (row * 23) % 29; column < width - 8; column += 28) {
        const speck = grain(column + x, row + y, seed);
        if (speck % 5 > 2) continue;
        box(paint, x + column, y + row, 2 + speck % 7, 1, speck % 2 ? '#f7e7c910' : '#3f393214');
      }
    }
  }

  function ovalLight(paint, x, y, horizontal, vertical, light, alpha) {
    paint.save();
    paint.translate(x, y);
    paint.scale(horizontal, vertical);
    const shade = paint.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, light + alpha);
    shade.addColorStop(.55, light + '14');
    shade.addColorStop(1, light + '00');
    box(paint, -1, -1, 2, 2, shade);
    paint.restore();
  }

  function heading(paint, width, palette, design, offset) {
    const spaced = design.bays || 220;
    wash(paint, 0, 0, width, wallMargin, [[0,'#232828'],[.44,palette.fascia],[1,'#2f3534']]);
    for (let x = -((offset % spaced + spaced) % spaced) - spaced; x < width; x += spaced) {
      wash(paint, x + 10, 11, spaced - 20, 43, [[0,'#a7a59b'],[.57,'#b7b8ab'],[1,'#8f938a']]);
      box(paint, x + 8, 9, spaced - 16, 3, '#3c4240');
      box(paint, x + 12, 14, spaced - 24, 1, '#d2d3c43c');
      box(paint, x + 12, 48, spaced - 24, 3, '#747d76');
      box(paint, x + 12, 51, spaced - 24, 2, '#d1cbbb');
      box(paint, x + 8, 55, spaced - 16, 5, '#464a46');
      box(paint, x, 5, 10, 58, '#353d3b');
      box(paint, x + 5, 9, 2, 49, '#68706a');
    }
    box(paint, 0, 66, width, 6, '#1c2223');
    box(paint, 0, 73, width, 6, palette.dado);
    box(paint, 0, 79, width, 3, palette.highlight);
    wash(paint, 0, 82, width, 15, [[0,palette.plaster],[.26,palette.shade],[1,palette.dado]]);
    box(paint, 0, 97, width, 4, '#494844');
    box(paint, 0, 100, width, 4, palette.shade);
    if (!design.ceiling) return;

    const first = -((offset % spaced + spaced) % spaced) - spaced;
    if (design.ceiling === 'coffer') {
      for (let x = first; x < width; x += spaced) {
        box(paint, x + 12, 13, spaced - 24, 38, '#363e3c');
        box(paint, x + 22, 18, spaced - 44, 30, palette.dado);
        wash(paint, x + 27, 20, spaced - 54, 25, [[0,'#8b8b7e'],[.32,'#bbc2b4'],[1,'#a2ab9d']]);
        box(paint, x + 23, 47, spaced - 46, 2, '#d9d7c56a');
        box(paint, x + 13, 51, spaced - 26, 2, '#dcc6a367');
      }
      box(paint, 0, 76, width, 4, palette.highlight);
      box(paint, 0, 92, width, 3, '#ede1c984');
    } else if (design.ceiling === 'beam') {
      wash(paint, 0, 69, width, 17, [[0,'#3f3b34'],[.35,'#665d4e'],[1,'#484237']]);
      box(paint, 0, 71, width, 2, '#c4b19480');
      for (let x = first + 78; x < width; x += spaced) {
        box(paint, x, 67, 12, 18, '#574d41');
        box(paint, x + 3, 70, 3, 11, '#a49277');
      }
    } else if (design.ceiling === 'track') {
      box(paint, 0, 84, width, 20, '#8c958c');
      box(paint, 0, 96, width, 6, '#374642');
      box(paint, 0, 97, width, 1, '#a5b1a4');
      for (const x of design.lights) {
        box(paint, x - 8, 100, 16, 6, '#46524e');
        box(paint, x - 4, 106, 8, 2, '#dcd9b9');
      }
    } else {
      for (const x of design.piers) {
        shape(paint, [[x - 31,61],[x + 29,61],[x + 19,100],[x - 18,100]], '#424744');
        shape(paint, [[x - 25,63],[x + 21,63],[x + 15,103],[x - 13,103]], palette.shade);
        box(paint, x - 20, 99, 42, 8, palette.dado);
        box(paint, x - 20, 99, 42, 2, palette.highlight);
      }
    }
  }

  function shapedWall(paint, width, palette, design) {
    const rail = design.wall === 'rail';
    const bottom = rail ? 337 : 366;
    box(paint, 0, bottom, width, 397 - bottom, palette.shade);
    if (rail) {
      wash(paint, 0, bottom + 4, width, 57, [[0,'#7c6f5d'],[.28,'#8b7c66'],[1,'#726554']]);
      box(paint, 0, bottom, width, 5, '#544d42');
      box(paint, 0, bottom + 1, width, 2, '#c6bba3');
      box(paint, 0, 385, width, 2, '#aea08c');
      for (let x = 26; x < width; x += 146) {
        box(paint, x, bottom + 8, 2, 38, '#4d433752');
        box(paint, x + 2, bottom + 8, 1, 38, '#d1bea04d');
      }
    } else if (design.wall === 'piers') {
      box(paint, 0, bottom, width, 3, palette.highlight);
      box(paint, 0, bottom + 3, width, 4, palette.dado);
      for (const x of design.piers) {
        wash(paint, x - 15, 105, 30, 287, [[0,palette.shade],[.18,palette.plaster],[.84,palette.plaster],[1,palette.shade]]);
        box(paint, x - 16, 111, 3, 285, palette.highlight);
        box(paint, x + 13, 111, 4, 285, palette.dado);
        box(paint, x - 22, 107, 44, 9, palette.shade);
        box(paint, x - 22, 108, 44, 2, palette.highlight);
        box(paint, x - 21, 353, 42, 8, palette.dado);
        box(paint, x - 21, 353, 42, 2, palette.highlight);
        box(paint, x - 23, 391, 46, 8, palette.dado);
      }
    } else {
      box(paint, 0, bottom, width, 3, palette.highlight);
      box(paint, 0, bottom + 4, width, 2, palette.dado);
      for (const [x, end] of design.panels) {
        const span = end - x;
        const lining = design.wall === 'lining';
        const top = lining ? 130 : 113;
        const base = bottom - (lining ? 12 : 4);
        box(paint, x, top, span, base - top, lining ? '#75827458' : '#77736865');
        box(paint, x + 3, top + 3, span - 6, base - top - 6, palette.plaster);
        if (lining) {
          box(paint, x + 5, top + 6, span - 10, base - top - 12, '#e6e3d537');
          box(paint, x + 7, top + 8, span - 14, base - top - 16, '#a7ad9b40');
        } else {
          box(paint, x + 4, top + 4, span - 8, 2, palette.highlight);
          box(paint, x + 4, top + 4, 2, base - top - 8, palette.highlight);
          box(paint, x + 4, base - 6, span - 8, 2, palette.shade);
          box(paint, x + span - 6, top + 4, 2, base - top - 8, palette.shade);
          box(paint, x + 12, top + 11, span - 24, 1, '#ece0c879');
        }
      }
    }
  }

  function plaster(paint, width, palette, design, offset) {
    wash(paint, 0, wallMargin, width, wallFoot - wallMargin, [[0,palette.shade],[.35,palette.plaster],[.69,palette.plaster],[1,palette.shade]]);
    grainMark(paint, 0, wallMargin, width, wallFoot - wallMargin, design.grain || 0);

    if (design.wall) shapedWall(paint, width, palette, design);
    else legacyDado(paint, width, palette, design, offset);
    for (const x of design.lights) ovalLight(paint, x, 195, 137, 111, palette.light, design.style === 'research' ? '50' : '57');
    box(paint, 0, 397, width, 4, palette.dado);
    box(paint, 0, 400, width, 1, palette.highlight);
    wash(paint, 0, 401, width, wallFoot - 401, [[0,palette.shade],[.24,palette.dado],[1,'#4f4c40']]);
  }

  function legacyDado(paint, width, palette, design, offset) {
    const bays = design.bays || width;
    const band = design.trim === 'broad' ? 331 : design.trim === 'hewn' ? 366 : 348;
    const step = design.trim === 'compound' ? 90 : design.trim === 'plain' ? 190 : 142;
    for (let x = -((offset % bays + bays) % bays); x < width; x += bays) {
      if (design.bays) {
        box(paint, x, 104, 16, 296, palette.shade);
        box(paint, x + 3, 107, 5, 279, palette.plaster);
        box(paint, x + 2, 108, 1, 276, palette.highlight);
        box(paint, x + 13, 108, 2, 282, '#524d4160');
        box(paint, x - 2, 388, 20, 5, palette.highlight);
      }
      for (let inset = 17; inset < bays - step / 2; inset += step) {
        const span = Math.min(step - 12, bays - inset - 9);
        if (span < 40) continue;
        box(paint, x + inset, band + 7, span, 397 - band - 8, palette.shade);
        box(paint, x + inset + 2, band + 8, span - 4, 397 - band - 11, palette.plaster);
        box(paint, x + inset + 2, band + 8, span - 4, 1, '#f5e8cc50');
      }
    }
    box(paint, 0, band, width, 2, palette.dado);
    box(paint, 0, band + 2, width, 2, palette.highlight);
    if (design.trim === 'double' || design.trim === 'moulded') box(paint, 0, band + 5, width, 1, '#76716999');
  }

  function parquet(paint, width, height, palette, design, offset) {
    box(paint, 0, wallFoot, width, height - wallFoot, palette.floor);
    const rows = design.paving ? [28,34,42,49,53] : [12,14,17,20,23,27,30,34,38];
    for (let row = 0, y = wallFoot; y < height; row++) {
      const depth = Math.min(rows[Math.min(row, rows.length - 1)], height - y);
      const board = design.paving ? 158 : 166 + row * 9;
      const first = -((offset + board * (row % 3) / 3) % board) - board;
      for (let x = first; x < width; x += board) {
        const index = grain(x + offset, y, design.grain || 0);
        box(paint, x, y, board, depth, palette.floor);
        box(paint, x, y, board, depth, index % 2 ? '#efe1c514' : '#372e2515');
        box(paint, x, y, board, 1, '#302c2656');
        box(paint, x, y + 1, board, 1, '#e4d2af67');
        box(paint, x, y + 2, 1, depth - 2, '#4d473b59');
        box(paint, x + 3, y + 3, 1, depth - 4, '#e3d4ba27');
        for (let ix = 0; ix < 3; ix++) {
          const at = grain(x + ix * 19 + offset, y + 18, row);
          box(paint, x + 12 + at % 29, y + 5 + at % Math.max(1, depth - 8), board - 62 - at % 22, 1, '#e6c39825');
          if (!design.paving) box(paint, x + 50 + at % 13, y + 5 + (at + 4) % Math.max(1, depth - 8), board - 72 - at % 27, 1, '#3e2e2130');
        }
      }
      y += depth;
    }
    grainMark(paint, 0, wallFoot, width, height - wallFoot, design.grain || 0);
    paint.save();
    paint.beginPath();
    paint.rect(0, wallFoot, width, height - wallFoot);
    paint.clip();
    for (const x of design.lights) ovalLight(paint, x + 21, 486, 114, 107, palette.light, '55');
    if (design.daybreak) {
      const x = design.daybreak;
      shape(paint, [[x - 48,wallFoot],[x + 28,wallFoot],[x + 169,570],[x + 42,570]], '#e6eeda48');
      shape(paint, [[x - 28,wallFoot],[x - 24,wallFoot],[x + 67,570],[x + 61,570]], '#65746c59');
      shape(paint, [[x + 7,wallFoot],[x + 11,wallFoot],[x + 124,570],[x + 117,570]], '#65746c59');
    }
    wash(paint, 0, wallFoot, width, height - wallFoot, [[0,'#28272555'],[.16,'#2827250a'],[.64,'#28272500'],[1,'#29241d39']]);
    paint.restore();
  }

  function cassattPartitions(paint, width, sections, palette) {
    for (const [index, item] of sections.entries()) {
      const x = 35 + index * 385, panelWidth = Math.min(385, width - x);
      wash(paint, x, 60, panelWidth, wallFoot - 60, [[0,palette.shade],[.36,item.color],[.82,item.color],[1,palette.dado]]);
      grainMark(paint, x, 79, panelWidth, 309, index);
      box(paint, x + 1, 81, 4, 312, '#f0ddca47');
      box(paint, x + panelWidth - 5, 81, 3, 312, '#3c3a364a');
      box(paint, x, 393, panelWidth, 2, '#e6cfaa50');
      box(paint, x, 395, panelWidth, 10, palette.dado);
      ovalLight(paint, x + 192, 188, 177, 115, palette.light, '48');
    }
    heading(paint, width, palette, {bays:385}, 0);
    for (let x = 228; x < width; x += 385) {
      box(paint, x - 2, 88, 4, 26, '#5f544a');
      box(paint, x - 17, 112, 34, 9, '#353837');
      box(paint, x - 14, 114, 28, 2, '#6b6759');
      box(paint, x - 13, 119, 26, 2, '#d7bb85');
      box(paint, x - 10, 121, 20, 2, '#f7e6bb');
    }
  }

  function shellLayer(zone, width, height, sections = []) {
    const design = scenes[zone];
    if (!design || (zone === 'tempI' && !sections.length)) return false;
    const palette = palettes[design.style];
    const offset = window.ORSAY_CONTINUOUS_ROOMS?.offset?.() || 0;
    const key = zone + ':' + width + ':' + height + ':' + offset;
    let layer = layers.get(key);
    if (!layer || window.ORSAY_RECAST?.stale(layer)) {
      layer = document.createElement('canvas');
      layer.width = width;
      layer.height = height;
      const paint = layer.getContext('2d');
      if (!paint?.createRadialGradient) return false;
      heading(paint, width, palette, design, offset);
      plaster(paint, width, palette, design, offset);
      parquet(paint, width, height, palette, design, offset);
      window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,design.style,offset,design.paving,design.style==='research');
      if (zone === 'tempI') cassattPartitions(paint, width, sections, palette);
      window.ORSAY_ATELIER?.finish(paint,width,zone);
      if (layers.size >= surfaceLimit) layers.delete(layers.keys().next().value);
      layers.set(key, layer);
    }
    return layer;
  }

  function drawShell(zone,width,height,sections){
    const layer=shellLayer(zone,width,height,sections);
    if(!layer)return false;
    ctx.drawImage(layer, 0, 0);
    return true;
  }

  function drawArtworkLight(zone, x, top) {
    if (!scenes[zone]) return false;
    box(ctx, x - 2, top - 49, 4, 22, '#54564f');
    box(ctx, x - 1, top - 48, 2, 17, '#969286');
    box(ctx, x - 7, top - 50, 14, 6, '#595047');
    box(ctx, x - 6, top - 50, 12, 2, '#c5a472');
    box(ctx, x - 3, top - 34, 6, 6, '#8d754e');
    box(ctx, x - 22, top - 29, 44, 7, '#493f34');
    box(ctx, x - 21, top - 27, 42, 4, '#b39161');
    box(ctx, x - 18, top - 23, 36, 3, '#ffe9aa');
    box(ctx, x - 13, top - 30, 26, 2, '#69706a');
    box(ctx, x - 13, top - 25, 26, 2, '#e0c79a');
    box(ctx, x - 10, top - 23, 20, 1, '#f9ebc8');
    return true;
  }

  function drawDoorTrim(x, top, half, profile, palette) {
    if (!profile) return;
    const left = x - half;
    const right = x + half;
    if (profile === 'stone') {
      box(ctx, left - 11, top - 12, half * 2 + 22, 8, palette.shade);
      box(ctx, left - 15, top - 16, half * 2 + 30, 6, palette.highlight);
      box(ctx, left - 6, top - 7, half * 2 + 12, 4, '#faf0df74');
      for (const edge of [left - 6, right - 8]) {
        box(ctx, edge, top, 14, wallFoot - top, palette.shade);
        box(ctx, edge + 2, top, 8, wallFoot - top - 10, palette.plaster);
        box(ctx, edge + 2, top + 3, 2, wallFoot - top - 12, palette.highlight);
        box(ctx, edge - 3, wallFoot - 15, 20, 12, palette.plaster);
        box(ctx, edge - 3, wallFoot - 15, 20, 2, palette.highlight);
      }
    } else if (profile === 'oak' || profile === 'ashlar') {
      const timber = profile === 'oak';
      const body = timber ? '#6d5d4a' : palette.shade;
      const edge = timber ? '#aa9474' : palette.highlight;
      box(ctx, left - 4, top - 6, half * 2 + 8, 22, body);
      box(ctx, left - 4, top - 7, half * 2 + 8, 3, edge);
      for (const post of [left, right - 12]) {
        box(ctx, post, top + 9, 12, wallFoot - top - 9, body);
        box(ctx, post + 1, top + 14, 2, wallFoot - top - 17, edge);
        if (timber) box(ctx, post + 5, top + 29, 1, wallFoot - top - 45, '#473a2d86');
        else for (let y = top + 62; y < wallFoot; y += 49) box(ctx, post + 2, y, 10, 2, '#5a574d63');
      }
    } else {
      box(ctx, left - 1, top - 3, half * 2 + 2, 12, palette.highlight);
      box(ctx, left + 7, top + 8, half * 2 - 14, 4, '#7b8279');
      box(ctx, left, top + 6, 5, wallFoot - top - 9, palette.highlight);
      box(ctx, right - 6, top + 6, 4, wallFoot - top - 9, palette.shade);
    }
  }

  function drawDoor(zone, x, type) {
    const design = scenes[zone];
    if (!design) return false;
    const palette = palettes[design.style];
    const half = type === 'temporary' ? 55 : 57;
    const inside = type === 'temporary' ? 36 : 33;
    const top = 122;
    const threshold = type === 'temporary' ? 474 : type === 'opening' ? 463 : 452;
    const lip = type === 'temporary' ? 65 : type === 'opening' ? 68 : 64;
    const lintel = type === 'temporary' ? palette.dado : palette.shade;
    if (!ctx?.createLinearGradient || !ctx?.createRadialGradient) return false;
    ovalLight(ctx, x, 259, 125, 146, '#292b25', '4b');
    box(ctx, x - half, top, half * 2, wallFoot - top, lintel);
    box(ctx, x - half + 4, top + 5, half * 2 - 8, wallFoot - top - 5, palette.plaster);
    box(ctx, x - half + 8, top + 10, half * 2 - 16, wallFoot - top - 10, '#565952');
    box(ctx, x - inside - 8, top + 14, 2 * inside + 16, wallFoot - top - 14, '#353e3c');
    wash(ctx, x - inside, top + 25, inside * 2, 193, [[0,'#333d3b'],[.38,'#78857b'],[1,'#a1a79a']]);
    if (design.door) {
      // A low baseboard beyond the reveal reads as another room. No leaf, bars or steps.
      box(ctx, x - inside, 329, inside * 2, 7, '#b5b3a0');
      box(ctx, x - inside, 334, inside * 2, 4, '#777a6c');
    }
    box(ctx, x - inside, 338, inside * 2, 5, '#596459');
    wash(ctx, x - inside, 343, inside * 2, wallFoot - 343, [[0,'#aaa18b'],[1,'#7f725b']]);
    shape(ctx, [[x - inside - 8,top + 14],[x - inside,top + 25],[x - inside,wallFoot],[x - inside - 8,wallFoot]], '#6f766d');
    shape(ctx, [[x + inside + 8,top + 14],[x + inside,top + 25],[x + inside,wallFoot],[x + inside + 8,wallFoot]], '#49554f');
    box(ctx, x - half, top, half * 2, 3, palette.highlight);
    box(ctx, x - half + 4, top + 5, 3, wallFoot - top - 5, palette.highlight);
    box(ctx, x + half - 8, top + 5, 3, wallFoot - top - 5, palette.shade);
    drawDoorTrim(x, top, half, design.door, palette);
    window.ORSAY_ARCHITECTURE_REFINEMENT?.passage(ctx,x,top+25,inside,wallFoot-3,'#949784');
    box(ctx, x - half, wallFoot - 3, half * 2, 6, palette.dado);
    box(ctx, x - inside, wallFoot + 1, inside * 2, 2, palette.highlight);
    shape(ctx, [[x - inside,wallFoot + 3],[x + inside,wallFoot + 3],[x + lip,threshold],[x - lip,threshold]], '#cfb89856');
    box(ctx, x - lip + 1, threshold - 1, lip * 2 - 2, 1, '#67574837');
    return true;
  }

  function drawSidePassage(zone, side, span) {
    const design = scenes[zone];
    if (!design?.door) return false;
    const left = side === 'left', edge = left ? 0 : span;
    const palette = palettes[design.style];
    const jamb = left ? 48 : span - 62;
    const near = left ? player.x < 160 : player.x > span - 160;
    wash(ctx, left ? 0 : span - 48, 190, 48, 225, [[0,'#3d4843'],[.52,'#69776c'],[1,'#778377']]);
    shape(ctx, [[edge,395],[left ? 33 : span - 33,395],[left ? 48 : span - 48,415],[edge,415]], '#a69b83');
    shape(ctx, left ? [[32,200],[48,190],[48,415],[32,415]] : [[span-48,190],[span-32,200],[span-32,415],[span-48,415]], palette.shade);
    const wood = design.door === 'oak';
    box(ctx, jamb, 185, 14, 230, wood ? '#796651' : palette.plaster);
    box(ctx, jamb + (left ? 3 : 9), 188, 2, 225, wood ? '#bda785' : palette.highlight);
    box(ctx, jamb - 3, 182, 20, 7, palette.dado);
    box(ctx, jamb - 3, 182, 20, 2, palette.highlight);
    box(ctx, jamb - 2, 406, 18, 9, palette.shade);
    box(ctx, left ? 0 : span - 48, 415, 48, 3, near ? '#d5c6a9' : '#a59c86');
    return true;
  }

  function drawFloorPassage(zone, x) {
    const profile = scenes[zone]?.passage;
    if (!profile) return false;
    const top = 514, bottom = 620;
    const wood = profile === 'oak';
    shape(ctx, [[x-43,top],[x+43,top],[x+72,bottom],[x-72,bottom]], wood ? '#bf9f6630' : '#bdbaab3c');
    for (const side of [-1, 1]) {
      shape(ctx, [[x+side*43,top],[x+side*51,top],[x+side*74,bottom],[x+side*66,bottom]], wood ? '#74624d' : '#918779');
      shape(ctx, [[x+side*45,top],[x+side*48,top],[x+side*71,bottom],[x+side*68,bottom]], wood ? '#d1b891' : '#e3d8bd');
    }
    box(ctx, x - 69, 608, 138, 3, wood ? '#8e795e' : '#b9ac95');
    box(ctx, x - 69, 608, 138, 1, '#e2ceb490');
    return true;
  }

  function drawForeground({zone, left, right, height}) {
    if (!zone.startsWith('0-')) return false;
    const id = zone.slice(2);
    const special = {'temp-i':'tempI', 'temp-ii':'tempII'};
    const key = /^\d/.test(id) ? 'room' + id : special[id] || id.replace('lille-', 'lille').replace('seine-', 'seine');
    const design = scenes[key];
    if (!design) return false;
    const palette = palettes[design.style], width = right - left;
    box(ctx, left, foreEdge, width, height - foreEdge, palette.dado);
    box(ctx, left, foreEdge, width, 4, palette.highlight);
    box(ctx, left, foreEdge + 4, width, 2, palette.shade);
    box(ctx, left + 4, foreEdge + 11, width - 8, height - foreEdge - 17, palette.shade);
    box(ctx, left + 6, foreEdge + 12, width - 12, height - foreEdge - 21, palette.plaster);
    if (design.wall === 'rail') {
      box(ctx, left + 6, foreEdge + 12, width - 12, height - foreEdge - 21, '#88765f');
      box(ctx, left + 4, foreEdge + 9, width - 8, 3, '#b9a383');
    } else if (design.wall === 'panels') {
      box(ctx, left + 7, foreEdge + 12, width - 14, 2, palette.highlight);
      box(ctx, left + 7, height - 15, width - 14, 2, palette.shade);
    }
    box(ctx, left, height - 8, width, 8, palette.dado);
    return true;
  }

  window.ORSAY_GROUND_GALLERY_ART = Object.freeze({shellLayer, drawShell, drawDoor, drawSidePassage, drawFloorPassage, drawArtworkLight, drawForeground});
})();
