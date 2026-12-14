// All marks are optional reading aids. Filters never change a cached artwork.
(()=>{
  const panel=$('studioPanel'),figure=$('artFigure'),image=$('viewerImage'),layer=$('studyLayer');
  const studies={
    monet1873poppies:['两对人，一条斜坡','从坡顶的一大一小，沿着虚线走向近处撑伞的人。遮住两端的人物，坡度还那么明显吗？','M20 43 L67 80 M16 38 h9 v11 h-9 Z M56 69 h21 v23 H56 Z'],
    milletGleaners:['弯腰的节拍','跟着肩背的起伏从左向右看。最后一个人把身体稍稍抬高，三个姿势像把同一个动作分成几拍。','M19 58 Q26 32 40 43 Q49 38 57 53 M63 39 Q67 25 81 44 M0 32 H100'],
    monetMagpie1869:['横栏与斜影','先看栅栏横过雪地的方向，再顺着前景的影子找光源。横线停住了视线，斜线又把眼睛带向画外。','M3 53 L96 65 M12 63 L33 100 M25 68 L46 100 M55 68 L75 99'],
    degas1876cafe:['桌边绕出的路','从最近的桌角出发，顺着桌边走向酒杯。看看这些折线怎样把坐得很近的人隔开。','M87 99 L26 73 L2 78 M0 70 L68 54 L43 46 M48 43 L99 50'],
    bedroom:['床与地板','沿着床沿和地板看向远处。比较几条斜线的倾角，再看窗框的竖边，你觉得房间稳吗？','M51 42 L69 99 M64 36 L92 32 M12 100 L24 53 M30 3 L30 31 H44 V3'],
    self1889:['轮廓与回旋','先看肩膀和脸围出的稳定形状，再追踪右侧背景里转动的笔触。试试眯眼，哪一层先消失？','M14 98 L21 70 L39 56 M66 56 L89 66 L100 81 M80 22 C103 7 98 44 82 36 S89 17 90 30'],
    night:['水平的岸，垂直的光','水岸把天空和倒影分开。沿反光向上找岸边的灯，再比较星光与灯光在水面留下的差别。','M0 48 Q51 41 100 47 M27 46 L28 78 M45 46 L45 71 M56 46 L56 67 M68 45 L68 66 M91 46 L93 77'],
    manetBalcony:['栏杆的两侧','先看横杆切过身体的位置，再看两侧的绿窗。把下半截挡住，人物与你的距离有没有变化？','M13 1 V99 M92 2 V99 M0 58 H100 M20 58 L36 99 L49 58 L64 99 L80 58']
  };
  const modes=[
    ['lines','构图','三分网格','看主体离哪一个交点最近，再看看画家在哪里留下大片空白。网格是比较工具，不能据此推断创作意图。'],
    ['tone','黑白','拿走颜色','把色彩逐渐抽掉。原先醒目的两块颜色，现在还能靠明暗分开吗？'],
    ['blur','眯眼','先找大形','把笔触和细节暂时藏起来。最亮和最暗的形状还在引导你看同一个地方吗？'],
    ['crop','取景','收窄画框','拖动滑杆，从两侧遮住边缘。留意先消失的细节，和它带走的空间感。'],
    ['lens','放大','局部放大镜','在画上移动鼠标、轻触画面或拖动下方滑杆。放大的是当前图像，细节受原图分辨率限制。'],
    ['palette','色谱','五组取样色','色块来自这张数字图的缩略图，从暗到亮排列。点击色块放大对照。屏幕上的颜色与原作颜料可能有差异。']
  ];
  const grid='M33.33 0 V100 M66.67 0 V100 M0 33.33 H100 M0 66.67 H100';
  function clear(){
    image.style.filter='';image.style.clipPath='';layer.innerHTML='';
    figure.classList.remove('studying');
    figure.onpointerdown=figure.onpointermove=null;
    updateZoomControls();
  }
  function experiment(item){
    const palette=window.ORSAY_PALETTES[imageUrl(item,1700)];
    const study=studies[item.id];
    panel.innerHTML=`<div class="studyCaption">观察实验 · 只作用于当前图像</div>
      <div class="studyModes">${modes.map(([key,label])=>key==='palette'&&!palette?'':`<button type="button" data-mode="${key}">${label}</button>`).join('')}</div>
      <h3></h3><p></p><div class="studyTools"></div><button class="studyReset" type="button">恢复原图</button>`;
    const tools=panel.querySelector('.studyTools');
    function select(key){
      clear();tools.innerHTML='';
      panel.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===key)));
      const mode=modes.find(m=>m[0]===key);
      const [title,copy]=key==='lines'&&study?study:mode?mode.slice(2):['原图','选择一种观察方式，或回到讲解继续阅读。'];
      panel.querySelector('h3').textContent=title;panel.querySelector('p').textContent=copy;
      if(!mode)return;
      figure.classList.add('studying');updateZoomControls();
      if(key==='lines'){
        function mark(path){
          layer.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" vector-effect="non-scaling-stroke"/></svg>`;
        }
        mark(study?.[2]||grid);
        if(study){
          tools.innerHTML='<button type="button">切换三分网格</button>';
          let useGrid=false;
          tools.firstChild.onclick=e=>{useGrid=!useGrid;mark(useGrid?grid:study[2]);e.target.textContent=useGrid?'回看构图线':'切换三分网格'};
        }
      }else if(key==='lens'){
        tools.innerHTML='<label>左右<input type="range" value="50"></label><label>上下<input type="range" value="50"></label>';
        const [x,y]=tools.querySelectorAll('input');
        const lens=document.createElement('div');
        lens.className='studyLens';layer.append(lens);
        function move(){
          const pos=x.value+'% '+y.value+'%';
          lens.style.backgroundImage='url("'+image.src+'")';
          lens.style.backgroundPosition=pos;
          lens.style.clipPath='circle(22% at '+pos+')';
        }
        figure.onpointerdown=figure.onpointermove=e=>{
          const box=figure.getBoundingClientRect();
          x.value=100*(e.clientX-box.left)/box.width;
          y.value=100*(e.clientY-box.top)/box.height;
          move();
        };
        x.oninput=y.oninput=move;move();
      }else if(key==='palette'){
        tools.innerHTML=`<div class="studySwatches">${palette.map(c=>`<button type="button" aria-label="${c}" style="background:${c}"></button>`).join('')}</div><output></output>`;
        const sample=tools.querySelector('output');
        tools.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
          sample.textContent=palette[i].toUpperCase();sample.style.borderLeftColor=palette[i];
        });
        tools.querySelector('button').click();
      }else{
        const max=key==='crop'?42:100;
        tools.innerHTML=`<label>${mode[1]}强度 <output></output><input type="range" min="0" max="${max}" value="${key==='tone'?100:key==='crop'?20:50}"></label>`;
        const slider=tools.querySelector('input');
        slider.oninput=()=>{
          const n=Number(slider.value);tools.querySelector('output').textContent=n+'%';
          if(key==='crop')image.style.clipPath='inset(0 '+n+'%)';
          else image.style.filter=key==='tone'?'grayscale('+n+'%)':'blur('+n*.14+'px)';
        };
        slider.oninput();
      }
    }
    panel.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>select(b.dataset.mode));
    panel.querySelector('.studyReset').onclick=()=>{select(null);setZoom(1)};
    select('lines');
  }

  // Each edge carries its own evidence. The suggested works are viewing prompts.
  const people={
    '莫奈':'monet1873poppies','雷诺阿':'collection-1158','马奈':'manetBalcony','莫里索':'morisotCradle1872',
    '左拉':'manetZola','德加':'degasDanceClass1873','卡萨特':'cassattMother1897','梵高':'self1889',
    '高更':'gauguin1898whitehorse','米勒':'milletGleaners','毕沙罗':'pissarroEnnery','塞尚':'cezanneAuvers',
    '修拉':'seuratCircus1891','西涅克':'signac1893','加歇':'gachet'
  };
  const edges=[
    ['莫奈','雷诺阿','并肩写生','1869 年夏天，两人在塞纳河畔的蛙塘并肩作画。换一个地点再比较他们的风景，看看树影是被画成整片，还是拆成了小块。','大都会艺术博物馆','https://www.metmuseum.org/essays/auguste-renoir-1841-1919'],
    ['莫奈','马奈','互为画中人','1874 年夏天，马奈画莫奈一家时，莫奈也画了正在作画的马奈。试着在各自的人物画里找一找，观众被安排在多远的地方。','大都会艺术博物馆','https://www.metmuseum.org/art/collection/search/436965'],
    ['马奈','莫里索','画家与模特','《阳台》前排坐着的女子是画家贝尔特·莫里索。看过马奈笔下的她，再看她自己画的《摇篮》。两幅画中，人物的目光各自落在哪里？','奥赛馆藏解读','https://artsandculture.google.com/asset/wd/ggFK0UgXAd7OCA'],
    ['马奈','左拉','批评与声援','《奥林匹亚》受到批评时，作家左拉为马奈辩护。再去看马奈为左拉画的肖像，留意书桌和墙面上的图像。','奥赛馆藏解读','https://artsandculture.google.com/asset/olympia/ywFEI4rxgCSO1Q?hl=en'],
    ['马奈','德加','朋友与对手','两人既是朋友，也互相竞争。把《阳台》的栏杆与德加《咖啡馆里》的桌边放在一起想一想，画家怎样在你和人物之间留出距离？','大都会艺术博物馆','https://www.metmuseum.org/exhibitions/manet-degas'],
    ['德加','卡萨特','艺术交流','德加收藏卡萨特的作品，卡萨特也向收藏家推荐德加。看两人如何截取人物的动作，尤其留意那些没有看向你的脸。','美国国家美术馆','https://www.nga.gov/exhibitions/exhibition-degascassatt'],
    ['梵高','高更','共同生活与创作','1888 年秋，两位画家在阿尔勒的黄房子共同生活、作画约九周。下方作品供比较各自怎样使用颜色，创作时间不一定在这九周内。','大都会艺术博物馆','https://www.metmuseum.org/fr/toah/ht/10/euwf.html'],
    ['梵高','米勒','借鉴与再创作','梵高的《午休》取材于米勒的构图。再看米勒的另一件作品《拾穗者》，比较两人如何用弯曲的身体表现劳动与休息。','奥赛馆藏解读','https://artsandculture.google.com/asset/wd/LwFmpmDARcicFQ'],
    ['梵高','加歇','医生与肖像','加歇医生在奥维尔照看梵高，也热爱艺术。梵高让他托着脸坐在桌旁。把这个动作与梵高自画像中的姿势比较一下。','奥赛馆藏解读','https://artsandculture.google.com/asset/dr-paul-gachet/OQE_w8xp1TtbSw?hl=en'],
    ['塞尚','加歇','收藏与往来','塞尚曾以加歇家里的器物为题画静物，也画过医生的房子。加歇的家和收藏，把多位画家的作品联系在了一起。','大都会艺术博物馆','https://www.metmuseum.org/ko/press-releases/c233zanne-to-van-gogh-the-collection-of-doctor-gachet-opens-at-metropolitan-museum-may-25-1999-exhibitions'],
    ['塞尚','毕沙罗','共同探索风景','纽约现代艺术博物馆曾把两人 1865 至 1885 年间的作品放在一起研究。试着比较两幅乡村道路，路面是怎样把你带进画里的？','纽约现代艺术博物馆','https://www.moma.org/calendar/exhibitions/112'],
    ['修拉','西涅克','新印象派','1884 至 1891 年，修拉与西涅克密切交往。试着分别在近处和远处看色点，观察它们何时开始连成一片。','大都会艺术博物馆','https://www.metmuseum.org/exhibitions/listings/2001/paul-signac'],
    ['西涅克','莫奈','早期影响','西涅克早期的户外绘画受到莫奈影响。比较两人如何把亮处和暗处拆成小块颜色，哪些笔触更有规律？','大都会艺术博物馆','https://www.metmuseum.org/exhibitions/listings/2001/paul-signac']
  ];
  const names=Object.keys(people);
  const keys={'manetZola':'左拉','gachet':'加歇'};
  const reference=(a,b)=>({
    '梵高米勒':'siesta','塞尚加歇':'collection-1479','马奈左拉':'manetOlympia1863','德加马奈':'degas1876cafe'
  })[a+b]||people[a];
  function relations(item){
    const artist=visitGuideIndex.get(item.id)?.artist||item.artist||(['arlesienne','night','fritillaries','siesta','italian','church','self1887','gachet','eugene','cottages','roses','bedroom','self1889'].includes(item.id)?'梵高':'');
    const root=keys[item.id]||names.find(n=>artist.endsWith('·'+n)||artist===n);
    let center=root||'马奈';
    function branch(peer){
      const available=edges.filter(e=>e[0]===center||e[1]===center);
      const other=e=>e[0]===center?e[1]:e[0];
      const edge=available.find(e=>other(e)===peer)||available[0];
      const person=other(edge);
      const choices=[reference(person,center),reference(center,person)].filter(id=>id!==item.id);
      const workId=choices[0],work=visitGuideIndex.get(workId),stop=window.ORSAY_STOPS.find(s=>s.id===workId);
      panel.innerHTML=`<div class="studyCaption">${root?'从这件作品出发':'这件作品暂无已核实的人物关系 · 浏览其他人物'}</div>
        <div class="peopleGraph"><select aria-label="查看人物关系">${names.map(n=>`<option ${n===center?'selected':''}>${n}</option>`).join('')}</select>
          <div>${available.map(e=>`<button type="button" data-peer="${other(e)}" aria-pressed="${edge===e}"><small>${e[2]}</small>${other(e)}</button>`).join('')}</div></div>
        <h3>${center}与${person}</h3><p>${edge[3]}</p>
        <div class="relationRefs"><a href="${edge[5]}" rel="noopener noreferrer" target="_blank">${edge[4]} ↗</a><button type="button">以${person}为中心 →</button></div>
        <div class="relationWork"><img src="${mapHtml(imageUrl(work,600))}" alt=""><div><small>馆内延伸观赏 · ${stop.area[0]} 层 ${mapHtml(walkZoneLabel(stop.area))}</small><strong>${mapHtml(work.title)}</strong>
        <button type="button" data-save-work="${workId}"></button></div></div>`;
      panel.querySelector('select').onchange=e=>{center=e.target.value;branch();panel.querySelector('select').focus()};
      panel.querySelectorAll('[data-peer]').forEach(b=>b.onclick=()=>{branch(b.dataset.peer);panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
      panel.querySelector('.relationRefs button').onclick=()=>{const prev=center;center=person;branch(prev);panel.querySelector('select').focus()};
      const save=panel.querySelector('[data-save-work]');
      function refresh(){
        save.disabled=itineraryWorks.has(workId);
        save.textContent=save.disabled?'已加入行程':'＋ 加入行程';
      }
      save.onclick=()=>{
        if(!itineraryZone(stop.area))return;
        itineraryWorks.add(workId);addItineraryZone(stop.area);requestVisitSave();refresh();
      };
      refresh();
    }
    branch();
  }
  const tabs=$('studioTabs');
  function select(tab){
    clear();panel.hidden=tab==='read';panel.innerHTML='';
    tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(tab===b.dataset.study)));
    if(tab==='lab')experiment(current);
    if(tab==='people')relations(current);
  }
  tabs.onclick=e=>{
    const b=e.target.closest('[data-study]');
    if(!b)return;
    stopVoice();setZoom(1);select(b.dataset.study);$('readerPanel').scrollTop=0;
  };
  window.ORSAY_STUDIO={
    open(item){$('studioLab').hidden=!remoteImageUrl(item);select('read')},
    clear
  };
})();
