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
    galleryMan:{name:'白发胡须访客',gender:'男',age:'年长',hairStyle:'灰白短发',hair:'#ccc9ba',skin:'#b58a6e',rise:-1,shoulders:8,face:12,bag:null,coat:'#414d5b',trousers:'#4d514d',beard:'#b8b5a6'}
  };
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
    const walking=side&&step==='walk',pace=Math.round(8*scale);
    const cycle=walking?((right?x:-x)%(2*pace)+2*pace)%(2*pace):0;
    const phase=cycle%pace/pace,alternate=cycle>=pace;
    const lift=walking?Math.sin(Math.PI*phase):0;
    const stride=walking?0:step?2:0,rise=person.rise;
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
  }
  // Coordinates refer to visible labels in this rendering, never to navigation targets.
  // A companion shares the route, with a short delay when setting off.
  const walks={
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
    seine1:[['galleryWoman',428,673,720,'cafeGuestOlder']],
    seine2:[['entranceMan',541,783,3100]],
    lille1:[['galleryWoman',402,584,450]],
    lille2:[['cafeGuestWoman',608,825,2500]],
    rodin:[['entranceMan',907,1055,1600,'entranceWoman']],
    terrace1870:[['galleryWoman',560,796,3400]],
    wing:[['galleryWoman',414,639,800],['entranceMan',1774,2087,2020]],
    west29:[['galleryWoman',122,269,0,'entranceMan']],
    west30:[['galleryMan',162,330,7800]],
    west31:[['cafeGuestWoman',126,296,3200]],
    west32:[['entranceWoman',324,510,1400,'cafeGuestOlder']],
    room1:[['cafeGuestOlder',402,517,700]],
    room2:[['entranceMan',554,697,4500]],
    room3:[['entranceWoman',345,483,4500,'galleryMan']],
    room4:[['cafeGuestWoman',325,419,3800]],
    room5:[['galleryMan',207,287,2400]],
    room6:[['galleryWoman',345,472,6700]],
    room12:[['entranceWoman',676,787,1200]],
    room14:[['entranceMan',350,459,2300,'galleryWoman']],
    room38:[['galleryMan',313,481,6200]],
    room44:[['cafeGuestWoman',405,506,3000]],
    room63:[['galleryWoman',491,674,1100]],
    room68:[['cafeGuestOlder',337,502,4700]],
    main:[['galleryWoman',815,1002,3200,'entranceWoman'],['galleryMan',1502,1644,8700]],
    groundAisle:[['entranceMan',715,812,0],['entranceWoman',1245,1312,5100],['galleryMan',2410,2540,7400]]
  };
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
      const y=Math.max(minY,Math.round(459-6*aside.amount+i*3));
      draw({x,y,scale:guestScale(),appearance:i?partner:lead,facing,
        step:velocity?'walk':0,bow:Math.round(2*reading),
        gesture:!velocity&&talking&&!i&&wait<3830},paint,pigmentShade);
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
    }
  }
  function audience(zone,time,paint,viewerX=player.x,viewerY=415+(player.y-281)*205/339){
    const still=!!reduceAmbientMotion?.matches;
    const stamp=still?3800:time+seed;
    const pixel=(x,y,w,h,color)=>{
      paint.fillStyle=color;paint.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
    };
    if(zone==='groundAisle')tourGroup(stamp,pixel,1610);
    if(zone==='main')tourGroup(stamp+3100,pixel,1970);
    if(zone==='room11'||zone==='room13'||zone==='room67'||zone==='room71')sketcher(stamp,pixel,398);
    if(zone==='west')sketcher(stamp,pixel,302);
    if(zone==='museumRestaurant')service(stamp,pixel,220,669);
    if(zone==='groundCafe')service(stamp,pixel,580,680);
    if(zone==='west28')benchReader(stamp,pixel);
    // Tall object labels in the middle galleries end lower than the painting labels.
    const minY=zone==='room68'||zone==='room63'?464:449;
    for(const track of walks[zone]||[])galleryWalk(track,stamp,pixel,viewerX,viewerY,still,minY);
  }
  window.ORSAY_PEOPLE=Object.freeze({profiles,draw,audience,hasAudience:zone=>['west28','west','room11','room13','room67','room71','museumRestaurant','groundCafe'].includes(zone)||!!walks[zone]});
})();
