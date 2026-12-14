// Keep architecture, artwork positions and camera math unchanged; resize only the stage.
(() => {
  if(typeof document==='undefined'||typeof window==='undefined')return;
  if(document.documentElement?.classList?.contains('review-mode'))return;
  const stage=document.getElementById('scene'),app=document.querySelector('.app');
  if(!stage||!app||typeof stage.getBoundingClientRect!=='function')return;
  const toggle=document.getElementById('walkView');
  let pending=false,chosen=false;
  function setView(active){
    chosen=true;
    app.classList.toggle('walking',active);
    toggle.textContent=active?'展开馆介':'沉浸漫游';
    toggle.setAttribute('aria-pressed',String(active));
    fit();
  }
  toggle.hidden=false;
  toggle.addEventListener('click',()=>{
    setView(!app.classList.contains('walking'));
    focusWalkingSurface();
  });
  // Only compact automatically for keyboard walking. Touch targets stay put.
  document.addEventListener('keydown',event=>{
    if(!chosen&&event.defaultPrevented&&movementKeyMap[event.key]&&keys.size&&
      window.matchMedia('(min-width: 621px) and (pointer: fine)').matches)setView(true);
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
    const availableHeight=narrow?viewportHeight:(app.clientWidth-32-border)*9/16+border;
    const height=Math.max(viewportHeight<520?180:narrow?290:260,Math.min(app.classList.contains('walking')?availableHeight:620,Math.floor(viewportHeight-top-remaining-6)));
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
