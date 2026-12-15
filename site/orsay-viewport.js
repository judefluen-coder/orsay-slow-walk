// Keep architecture, artwork positions and camera math unchanged; resize only the stage.
(() => {
  if(typeof document==='undefined'||typeof window==='undefined')return;
  if(document.documentElement?.classList?.contains('review-mode'))return;
  const stage=document.getElementById('scene'),app=document.querySelector('.app');
  if(!stage||!app||typeof stage.getBoundingClientRect!=='function')return;
  const toggle=document.getElementById('walkView');
  // Place location and navigation outside the scene so no window or artwork is obscured.
  const rail=document.createElement('div');
  rail.className='room-rail';
  const about=app.querySelector('.museum-info');
  const meta=app.querySelector('.gallery-meta');
  rail.append(meta,about,document.getElementById('route'));
  stage.before(rail);
  // Let the arches scale in the space between the masthead and its actions.
  const arches=app.querySelector('.topline-right');
  app.querySelector('.identity').after(arches);
  arches.setAttribute('aria-hidden','true');
  const copies=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  arches.innerHTML=`<svg viewBox="0 0 300 100" preserveAspectRatio="xMidYMax meet"><circle cx="210" cy="36" r="35" fill="#ffcb36"/>${copies(4,i=>`<path fill="currentColor" transform="translate(${i*66} 0)" d="M0 100V49a48 48 0 0 1 96 0v51H66V49a18 18 0 0 0-36 0v51z"/>`)}</svg>`;
  app.querySelector('.identity-name').insertAdjacentHTML('beforebegin','<span class="station-type" aria-hidden="true">Orsay</span>');
  const paths={
    findPainting:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
    toggleMiniMap:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',
    openAtlas:'M3 20h18M5 16V9m7 7V9m7 7V9M2 6l10-4 10 4z',
    openJournal:'M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h4'
  };
  for(const [id,d] of Object.entries(paths)){
    document.getElementById(id).insertAdjacentHTML('afterbegin',`<svg class="tool-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`);
  }
  document.addEventListener('pointerdown',e=>{if(!about.contains(e.target))about.open=false});
  about.addEventListener('keydown',e=>{
    if(e.key==='Escape'){about.open=false;about.querySelector('summary').focus()}
  });
  let pending=false;
  function setView(active){
    about.open=false;
    app.classList.toggle('walking',active);
    toggle.textContent=active?'退出沉浸':'沉浸漫游';
    toggle.setAttribute('aria-pressed',String(active));
    fit();
  }
  app.querySelector('.identity').setAttribute('aria-label','奥赛，慢慢逛');
  toggle.hidden=false;
  toggle.addEventListener('click',()=>{
    setView(!app.classList.contains('walking'));
    focusWalkingSurface();
  });
  function fit(){
    pending=false;
    const narrow=window.matchMedia('(max-width:620px)').matches;
    const viewportHeight=window.visualViewport?.height||window.innerHeight;
    const style=getComputedStyle(stage),border=parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
    const siblings=[...app.children],stageIndex=siblings.indexOf(stage);
    const remaining=siblings.slice(stageIndex+1).reduce((height,node)=>{
      const css=getComputedStyle(node);
      return height+node.getBoundingClientRect().height+(parseFloat(css.marginTop)||0)+(parseFloat(css.marginBottom)||0);
    },0);
    const top=stage.getBoundingClientRect().top+window.scrollY;
    // Expanded source notes can scroll normally; a short landscape still retains a usable room.
    const availableHeight=narrow?viewportHeight:Math.max(620,(app.clientWidth-32-border)*9/16+border);
    const height=Math.max(viewportHeight<520?180:narrow?290:260,Math.min(availableHeight,Math.floor(viewportHeight-top-remaining-6)));
    const availableWidth=app.clientWidth-(narrow?12:32);
    const width=narrow||viewportHeight<520?availableWidth:Math.min(availableWidth,Math.round((height-border)*16/9+border));
    app.style.setProperty('--walking-height',height+'px');
    app.style.setProperty('--walking-width',Math.max(280,width)+'px');
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(fit);}}
  if(typeof ResizeObserver==='function'){
    const observer=new ResizeObserver(schedule);
    for(const node of app.children)if(node!==stage)observer.observe(node);
  }
  window.addEventListener('resize',schedule);
  window.visualViewport?.addEventListener('resize',schedule);
  fit();
})();
