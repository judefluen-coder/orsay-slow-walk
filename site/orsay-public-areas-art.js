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
    if (!layer) {
      const newLayer=document.createElement('canvas');
      newLayer.width=w;newLayer.height=h;
      const p=newLayer.getContext('2d');
      if(!p?.createLinearGradient)return null;
      draw(p);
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
    const asset=assets[id];
    if(!asset.image) {
      if(typeof Image!=='function')return false;
      asset.image=new Image();asset.image.src=asset.src;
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
    }
    if(moving)rect(center-2-gap,top+8,2,h-12,edge);
    rect(x-8,top-8,width+16,3,'#e5dec0');rect(x-8,top-5,2,h+13,trim);
    rect(x-8,horizon-1,width+16,3,'#ddd8b7');rect(x-8,horizon+2,width+16,5,'#727c75');
    rect(x-8,horizon+8,width+16,1,'#4b5551');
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
