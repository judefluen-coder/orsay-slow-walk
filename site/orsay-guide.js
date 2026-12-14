// Directional input only. tick owns collision, thresholds, floor changes and camera.
(()=>{
  // Nodes are walkable scenes. The two sides of the Cachin bend share a canvas.
  const node=p=>p.zone==='wing'&&p.x>CACHIN_BEND_X?'wingLong':p.zone;
  const routes=new Map();
  function link(a,b,out,back){
    for(const [from,to,steps] of [[a,b,out],[b,a,back]]){
      if(!routes.has(from))routes.set(from,new Map());
      routes.get(from).set(to,steps);
    }
  }
  const left=[['x',0]],right=[['x',Infinity]];
  function corridor(...zones){
    zones.slice(1).forEach((z,i)=>link(zones[i],z,right,left));
  }
  const up=x=>[['x',x],['y',340]],down=x=>[['x',x],['y',465]];
  function portals(hall,items,above=false){
    for(const p of items){
      const x=p.naveRoomX??(p.naveSide?700:180);
      link(hall,'room'+p.number,above?up(p.x):down(p.x),above?down(x):up(x));
    }
  }
  corridor('core0','groundAisle','groundEntrance','lille1','lille2');
  portals('groundAisle',[...groundPortals,...groundLillePortals]);
  portals('groundAisle',[...groundOppositePortals,...groundSeinePortals],true);
  portals('lille1',lillePortals);
  portals('lille2',lille2Portals);
  portals('seine2',seinePortals);
  link('groundEntrance','seine1',up(500),down(180));
  link('groundEntrance','coreC0',down(700),up(180));
  link('groundAisle','paris',up(PARIS_AISLE_SEAM_X),down(PARIS_SCENE_SEAM_X));
  link('groundAisle','groundCafe',down(GROUND_CAFE_PORTAL_X),up(180));
  for(const [z,p] of Object.entries(temporaryPortals))link(z,p.zone,up(p.x),down(180));
  link('room7','tempI',up(ROOM7_TEMP_I_DOOR_X),down(TEMP_I_ROOM7_DOOR_X));

  for(const a of liftFloors)for(const b of liftFloors){
    if(a!==b)link(a,b,[['x',430],['lift',b]],[['x',430],['lift',a]]);
  }
  for(const [a,b,x,ride] of [['coreC0','coreC2',300,rideCLift],['coreD2','coreD5',500,rideDLift]]){
    const steps=[['x',x],['transfer',ride]];
    link(a,b,steps,steps);
  }
  corridor('core3','pav3');
  corridor('core4','pav4');
  corridor('westMiddleWing','core2','rodin','room67','middleWing');
  corridor('medalBridge','coreC2');
  corridor('coreD2','museumRestaurant');
  corridor('feteHall','middleSouthWing');
  link('middleWing','coreC2',right,right);
  link('middleWing','terrace1880',[['y',315]],[['y',385]]);
  link('core2','pav2',down(250),up(180));
  link('rodin','tower2',up(500),down(180));
  link('rodin','terrace1870',down(1250),left);
  link('terrace1870','westMiddleWing',up(SEINE_TERRACE_WEST_JUNCTION_X),left);
  link('terrace1870','middleSouthWing',right,right);
  link('feteHall','medalBridge',up(FETE_BRIDGE_PORTAL_X),down(180));
  link('feteHall','coreD2',up(550),down(180));
  portals('middleWing',middlePortals);
  portals('middleSouthWing',middleSouthPortals);
  portals('westMiddleWing',westMiddlePortals.filter(p=>p.side==='up'),true);
  for(const [a,b] of Object.entries(westMiddleOuter))link('room'+a,'room'+b,up(780),down(780));
  for(const [a,b] of Object.entries(middleSouthOuter))link('room'+a,'room'+b,down(700),up(180));

  corridor('core5',...westZones,'main');
  link('tower2','tower5',up(710),up(710));
  link('west28','tower5',up(500),down(180));
  link('main','terrace5',up(2580),down(810));
  link('terrace5','cafeWest',up(180),down(260));
  link('main','wing',down(CAFE_CACHIN_PORTAL_X),up(70));
  link('wing','coreD5',up(1050),down(180));
  link('wing','wingLong',up(CACHIN_BEND_X-30),down(CACHIN_BEND_X+50));
  corridor('wingLong','coreC5');
  for(const p of wingPortals)portals(node({zone:'wing',x:p.x}),[p],p.side==='up');
  for(const adjacent of [groundClassicNext,groundRealismNext,lilleInnerBayNext,middleEastNext,
    middleSouthInnerNext,middleSouthOuterNext,westMiddleInnerNext,westMiddleOuterNext,cachinBayNext,
    {39:'40', '69a':'69b'}]){
    for(const [a,b] of Object.entries(adjacent))corridor('room'+a,'room'+b);
  }
  function canGuide(){
    return routes.has(node(pendingVisitResume?.checkpoint||player));
  }
  // Measure the walk to each doorway, not just how many rooms it crosses.
  // Costs are in game pixels. Each lift ride takes two seconds in tick().
  const widths={main:W,groundAisle:W,lille1:W,lille2:W,wingLong:WING_W,
    middleWing:MIDDLE_W,terrace1870:WING_W,middleSouthWing:WING_W,
    westMiddleWing:WING_W,rodin:RODIN_W,...westWidths};
  function anchor(z,steps,x){
    if(steps===left)return 54;
    if(steps===right)return (widths[z]||SIDE_W)-56;
    return steps[0][0]==='x'?steps[0][1]:x;
  }
  function passage(z,to,steps,x){
    const out=anchor(z,steps,x),back=routes.get(to).get(z);
    const lift=['lift','transfer'].includes(steps.at(-1)[0]);
    const stairs=z==='groundCafe'||to==='groundCafe'?660:
      (z==='tower2'&&to==='tower5'||z==='tower5'&&to==='tower2')?1320:
      (z==='rodin'&&to==='core2'||z==='core2'&&to==='rodin')?900:0;
    const bend=z==='wing'&&to==='wingLong'||z==='wingLong'&&to==='wing';
    const vertical=steps.at(-1)[0]==='y'?Math.abs(steps.at(-1)[1]-385):0;
    const cost=Math.abs(out-x)+vertical+stairs+(lift?470*walkSpeed:bend?470:0)+5;
    return {x:bend?CACHIN_BEND_X+(to==='wing'? -55:55):anchor(to,back,out),cost,stairs};
  }
  // Different doors into a large room can lead to very different onward costs.
  // Keep the best price per arrival position, then follow that fixed itinerary.
  function itinerary(s){
    const target=node(s),queue=[{z:node(player),x:player.x,cost:0,path:[]}],best=new Map();
    let result=null,limit=Infinity;
    while(queue.length){
      queue.sort((a,b)=>b.cost-a.cost);
      const {z,x,cost,path}=queue.pop();
      if(cost>=limit)break;
      const key=z+':'+x;
      if(best.has(key))continue;
      best.set(key,cost);
      if(z===target){
        const total=cost+Math.abs(s.x-x);
        if(total<limit){limit=total;result=path}
        continue;
      }
      for(const [to,steps] of routes.get(z)||[]){
        if(path.some(edge=>edge.from===to))continue;
        const leg=passage(z,to,steps,x);
        if(avoidDemoStairs&&leg.stairs)continue;
        queue.push({z:to,x:leg.x,cost:cost+leg.cost,path:[...path,{from:z,to,steps}]});
      }
    }
    return result;
  }
  const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f\s《》·]/g,'').toLowerCase();
  const stops=window.ORSAY_STOPS.map(s=>{
    const w=visitGuideIndex.get(s.id);
    if(!w)return null;
    const artist=w.artist||'文森特·梵高';
    return {...s,w,artist,room:walkZoneLabel(s.area),text:normalize([w.title,artist,w.original].join(' '))};
  }).filter(Boolean);
  const matches=q=>stops.filter(s=>/^\d+[a-z]*厅?$/.test(q)?s.area.slice(2)===q.replace(/厅$/,''):s.text.includes(q));
  const picks=['monet1873poppies','milletGleaners','night','degas1876cafe'];
  const recommended=picks.map(id=>stops.find(s=>s.id===id)).filter(Boolean);
  const dialog=$('paintingGuide'),trigger=$('findPainting'),input=$('paintingQuery');
  const tours=window.ORSAY_LESSONS.map(t=>({
    ...t,items:t.stops.map(([id])=>stops.find(s=>s.id===id)),answers:new Map()
  }));
  let active=null;
  const lesson=$('tourLesson');
  function recap(t){
    const entries=t.items.map((s,i)=>{
      const pick=t.answers.get(s.id);
      return `<li><img src="${mapHtml(imageUrl(s.w,600))}" alt=""><span>${mapHtml(s.w.title)}<small>${pick==null?'尚未记录':t.stops[i][2+pick][0]}</small></span></li>`;
    }).join('');
    return `<details class="tourRecap"><summary>我的观察 · ${t.answers.size} / ${t.items.length}</summary><ol>${entries}</ol><p>${t.summary}</p></details>`;
  }
  function comparePrevious(t,i){
    const prev=t.items[i-1];
    if(!prev)return '';
    const pick=t.answers.get(prev.id);
    const title=mapHtml(prev.w.title);
    return `<details class="tourPrevious"><summary>回看上一站 · 《${title}》</summary>
      <img src="${mapHtml(imageUrl(prev.w,600))}" alt="${title}" loading="lazy">
      <small>${pick==null?t.stops[i-1][1]:'你留意到的是「'+t.stops[i-1][2+pick][0]+'」'}</small></details>`;
  }
  function showLesson(item){
    const t=active;
    const i=t?.items.findIndex(s=>s.id===item.id&&s.zone===player.zone)??-1;
    lesson.hidden=true;lesson.innerHTML='';
    if(i<0||resolveInteraction()?.work?.id!==item.id)return;
    const [,question,a,b,reading,source]=t.stops[i],following=t.items[i+1];
    const link=source?`<a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]} ↗</a>`:'';
    lesson.innerHTML=`<div class="tourLine">${t.name}　${i+1} / ${t.items.length}</div>
      <h3>${question}</h3>
      <div class="tourChoices">${[a,b].map(([label],k)=>`<button type="button" aria-pressed="false" data-choice="${k}">${label}</button>`).join('')}</div>
      ${comparePrevious(t,i)}
      <div class="tourAnswer" aria-live="polite"></div>
      <button type="button" class="tourContinue">${following?'步行去看《'+mapHtml(following.w.title)+'》 →':'回到展厅'}</button>`;
    lesson.hidden=false;
    const answer=lesson.querySelector('.tourAnswer');
    function explain(k){
      lesson.querySelectorAll('[data-choice]').forEach((button,n)=>button.setAttribute('aria-pressed',String(k===n)));
      answer.innerHTML=`<p>${[a,b][k][1]}</p><p>${reading}</p>${link}${!following||t.answers.size===t.items.length?recap(t):''}`;
      if(!following||t.answers.size===t.items.length)answer.querySelector('details').open=true;
    }
    if(t.answers.has(item.id))explain(t.answers.get(item.id));
    lesson.querySelector('.tourChoices').onclick=e=>{
      const button=e.target.closest('[data-choice]');
      if(!button)return;
      const k=Number(button.dataset.choice);
      t.answers.set(item.id,k);explain(k);requestVisitSave();
    };
    lesson.querySelector('.tourContinue').onclick=()=>{
      closeViewer();
      if(following&&$('collectionShade').classList.contains('open'))window.ORSAY_COLLECTION_UI.close();
      if(following){tour=t;next=following;start(following)}
      else{active=null;requestVisitSave()}
    };
  }
  let trip=null,tour=null,next=null,paused=null,pausedBend=null;
  const bar=$('guideProgress');
  function snapshot(){
    const target=trip?.s||paused;
    return {tour:tour?.name,next:next?.id,id:target?.id,area:target?.area,
      active:active?.name,notes:Object.fromEntries(tours.map(t=>[t.name,Object.fromEntries(t.answers)]))};
  }
  function restore(data){
    for(const t of tours)for(const s of t.items){
      const pick=data?.notes?.[t.name]?.[s.id];
      if(pick===0||pick===1)t.answers.set(s.id,pick);
    }
    active=tours.find(t=>t.name===data?.active)||null;
    tour=tours.find(t=>t.name===data?.tour)||null;
    next=tour?.items.find(s=>s.id===data?.next);
    if(!next)tour=null;
    paused=stops.find(s=>s.id===data?.id&&s.area===data?.area)||null;
    status();
  }
  function status(){
    const s=trip?.s||paused;
    bar.hidden=!s;
    if(!s)return;
    $('guideDestination').textContent=s.w.title;
    const left=trip?.path?.length;
    $('guideRemaining').textContent=(trip?(left==null?'出发':left?'还要经过 '+left+' 段路':'正在靠近'):'已暂停')+' · '+s.area[0]+' 层 '+s.room;
    $('guideToggle').textContent=trip?'暂停':'继续';
  }
  restore(pendingVisitResume?.guide);
  $('guideTours').onclick=e=>{
    const button=e.target.closest('[data-tour]');
    if(!button)return;
    const choice=tours[button.dataset.tour]||null;
    tour=tour===choice?null:choice;
    next=tour?.items.find(s=>!tour.answers.has(s.id))||tour?.items[0];input.value='';render();
  };
  function stop(cancel=false){
    if(!trip&&(!paused||cancel!==true))return;
    if(cancel===true)paused=null;
    else if(trip)paused=trip.s;
    pausedBend=paused&&cachinBendWalk?{flight:cachinBendWalk,direction:trip.bend}:null;
    trip=null;status();requestVisitSave();
  }
  $('guideToggle').onclick=()=>{
    if(trip)stop();
    else if(paused)start(paused);
    focusWalkingSurface();
  };
  $('guideEnd').onclick=()=>{stop(true);focusWalkingSurface()};
  function start(s){
    if(dialog.open)dialog.close();
    if($('mapShade').classList.contains('open'))closeMuseumMap();
    if(pendingVisitResume)finishVisitResume(!!pendingVisitResume.checkpoint);
    if(!canGuide()){
      setWalkTarget(s.area);openMuseumMap();
      $('mapActionStatus').textContent='已标记《'+s.w.title+'》所在的 '+s.room+'，请按地图步行。';
      return;
    }
    keys.clear();focusWalkingSurface();
    walkTargetId=null;renderWalkTarget();requestVisitSave();
    const bend=pausedBend&&pausedBend.flight===cachinBendWalk?pausedBend.direction:1;
    paused=null;pausedBend=null;
    trip={s,zone:null,steps:[],stall:0,path:null,bend};
    status();
    $('toast').hidden=true;
  }
  function plan(s){
    const z=node(player),here=z===node(s);
    if(trip.path?.[0]?.to===z)trip.path.shift();
    if(!trip.path||(!here&&trip.path[0]?.from!==z))trip.path=itinerary(s);
    const path=here?[['x',s.x],['y',s.y]]:trip.path?.[0]?.steps;
    if(!path)return null;
    if(z==='wing'||z==='wingLong')trip.bend=z==='wing'?1:-1;
    status();
    const steps=[];
    if(z==='room10b'){
      // Leave the lower side of the double-sided cases before changing lanes.
      if(player.y>=431)steps.push(['y',445],['x',460]);
      if(here&&s.y>=431)return [...steps,['y',365],['x',460],['y',445],...path];
      steps.push(['y',365]);
    }else steps.push(['y',z==='terrace1880'?315:385]);
    return [...steps,...path];
  }
  function fail(){
    stop();notify(avoidDemoStairs?'避开楼梯后没有可用路线，请在地图里检查路线偏好。':'引导已暂停，当前位置保留。可打开地图继续步行。');
  }
  function advance(dt){
    const a=trip;
    if(!a)return;
    if(keys.size||stairWalk||cachinBendWalk)return stop();
    if(a.zone!==node(player)){
      a.zone=node(player);a.steps=plan(a.s);a.stall=0;
      if(!a.steps)return fail();
    }
    while(a.steps.length){
      const [axis,to]=a.steps[0];
      if(axis==='lift'||axis==='transfer'){
        player.facing='up';
        if(!(axis==='transfer'?to():rideLift(to)))fail();
        return;
      }
      const delta=to-player[axis];
      if(Math.abs(delta)<.001){a.steps.shift();continue}
      a.stall=a.x===player.x&&a.y===player.y?a.stall+dt:0;
      a.x=player.x;a.y=player.y;
      if(a.stall>.6)return fail();
      return {vx:axis==='x'?Math.sign(delta):0,vy:axis==='y'?Math.sign(delta):0,remaining:Math.abs(delta)};
    }
    player.facing=a.s.facing;
    if(resolveInteraction()?.work?.id!==a.s.id)return fail();
    stop(true);lastNearby='';
    if(tour?.items.includes(a.s)){
      next=tour.items[tour.items.indexOf(a.s)+1];
      if(!next)tour=null;
    }
    notify('已到《'+a.s.w.title+'》前 · '+(window.matchMedia('(pointer:coarse)').matches?'点「观赏」':'按 E 观赏'));
  }
  function row(s,index){
    const archive=s.w.locationScope==='collection'?' · 馆藏档案':'';
    return `<button type="button" class="guideRow" data-painting="${mapHtml(s.id)}" data-area="${mapHtml(s.area)}">
      <img src="${mapHtml(imageUrl(s.w,600))}" alt="" loading="lazy"><span><b>${mapHtml(s.w.title)}</b><small>${mapHtml(s.artist)} · ${s.area[0]} 层 ${mapHtml(s.room)}${archive}</small></span><em>${!canGuide()?'地图指路':tour?(next===s?'下一站':tour.answers.has(s.id)?'已记录':(index+1)+' / '+tour.items.length):'带我去'} →</em></button>`;
  }
  function render(){
    const q=normalize(input.value),list=q?matches(q):tour?tour.items:[...recommended,...stops.filter(s=>!recommended.includes(s))];
    $('guideCount').textContent=q?(list.length?'找到 '+list.length+' 个观赏点':'未找到可引导的作品，试试其他画名或艺术家'):'推荐起步　·　共 '+stops.length+' 个观赏点';
    const menu=$('guideTours');
    menu.hidden=!!q;
    const order=[3,...tours.map((_,i)=>i).filter(i=>i!==3)];
    const choices=tour?[tours.indexOf(tour)]:order;
    menu.innerHTML=choices.map(i=>{
      const t=tours[i],count=t.answers.size;
      const badge=count===t.items.length?'✓':count?count+'/'+t.items.length:'';
      return `<button type="button" data-tour="${i}" aria-pressed="${t===tour}">${t.name}${badge?`<small> ${badge}</small>`:''}</button>`;
    }).join('')+(tour?'<button type="button" data-tour="all">换条路线</button>':'');
    if(tour)$('guideCount').textContent=tour.items.length+' 站 · '+tour.hint;
    $('guideHits').innerHTML=list.map(row).join('')+(tour?.answers.size?recap(tour):'');$('guideHits').scrollTop=0;
    const origin=pendingVisitResume?(pendingVisitResume.checkpoint?'从上次停留处继续。':'从底层入口出发。'):'';
    $('guideHelp').textContent=origin+(canGuide()?'选中作品后自动步行，沿途会经过门厅、楼梯或电梯。按方向键或点「暂停」接管。':'此处暂不支持自动步行。选中作品后，地图会标出前往展厅的路线。');
  }
  function open(q=''){
    if(q){tour=null;next=null}
    input.value=q;render();dialog.showModal();
    if(tour)$('guideHits').querySelector('[data-painting="'+next.id+'"]').focus();
    else if(!q&&window.matchMedia('(pointer:coarse)').matches)$('guideClose').focus();
    else input.focus();
  }
  function mapResults(query){
    const box=$('paintingMatches'),list=query?matches(normalize(query)):[];
    box.hidden=!list.length;
    box.innerHTML=list.length?`<button type="button" id="showPaintingHits">查看 ${list.length} 个作品观赏点 →</button>`:'';
    if(list.length){
      $('mapSearchCount').textContent='作品匹配 '+list.length+' 处 · 下方为相关展厅';
      $('showPaintingHits').onclick=()=>{const q=$('mapSearch').value;closeMuseumMap();open(q)};
    }
  }
  trigger.addEventListener('click',()=>{if(trip)stop();open()});
  $('guideClose').onclick=()=>dialog.close();
  input.oninput=()=>{tour=null;next=null;render()};
  $('guideHits').onclick=e=>{
    const hit=e.target.closest('[data-painting]')?.dataset;
    const s=hit&&stops.find(item=>item.id===hit.painting&&item.area===hit.area);
    if(s){active=tour;start(s)}
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&trip){stop();focusWalkingSurface()}});
  document.addEventListener('click',e=>{
    if(trip&&e.target.closest('button')&&!e.target.closest('#findPainting,#paintingGuide,#guideProgress'))stop();
  },true);
  window.addEventListener('blur',stop);
  window.ORSAY_GUIDE={get moving(){return !!trip},get bendDirection(){return trip?.bend||1},snapshot,stop,advance,mapResults,showLesson};
})();
