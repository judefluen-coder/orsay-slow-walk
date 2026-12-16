// Translate display text only. The walk, atlas, lesson answers and saved IDs keep
// their original data. This script is loaded only for the English edition.
((labels,notes)=>{
  const han=/[\u3400-\u9fff]/;
  const patterns=[
    [/^已到《(.+)》前 · (.+)$/,'$1 · $2'],
    [/^观察 (\d+) \/ (\d+)$/,'Detail $1 / $2'],
    [/^已走过 (\d+) 处$/,'Visited · $1'],
    [/^从《(.+)》到《(.+)》　(.+)$/,'$1 and $2 · $3'],
    [/^(?:收藏|看过的作品) · (\d+) 件。色谱取自.+的 (\d+) 件有配色数据的作品。$/,'Works · $1. This palette draws on $2 with colour data.'],
    [/^你留意到的是「(.+)」$/,'You chose $1'],
    [/^点「观赏」(?:看|观赏|读|阅读|打开|比较).+$/,'Tap View to look closer'],
    [/^按 E (?:看|读|打开|比较).+$/,'Press E to look closer'],
    [/^找到 (\d+) 个观赏点$/,'$1 stops found'],[/^推荐起步\s*·\s*共 (\d+) 个观赏点$/,'Start here · $1 stops'],
    [/^还要经过 (\d+) 段路/,'$1 sections to go'],[/^看过 (\d+) 处导览$/,'$1 guides opened'],
    [/^([↑↓→←] ?)?([−-]?\d+) 层$/,'$1Level $2'],[/^(\d+[a-z]*) (?:展)?厅$/,'Gallery $1'],
    [/^已展开 (\d+) \/ (\d+) 节.*$/,'$1 of $2 sections opened'],
    [/^点击画面上的标记，观察「(.+)」。$/,'Tap the marker to explore $1.'],
    [/^点画中标记，近看(.+)。$/,'Tap the marker to explore $1.'],
    [/^停留在 (.+) · 位置保持不变$/,'Return to $1 when you close this work.'],
    [/^按 E (?:观赏|欣赏|阅读)《(.+)》.*$/,'Press E for $1'],
    [/^带我去看《(.+)》 →$/,'Walk to $1 →'],
    [/^收藏或取消收藏《(.+)》$/,'Toggle favourite for $1'],
    [/^全部记录与收藏\s*(\d+)$/,'All entries ($1)'],
    [/^看过的作品与导览 · (\d+)$/,'Works and guides opened · $1']
  ];
  const words=Object.keys(labels).filter(k=>han.test(k)).sort((a,b)=>b.length-a.length);
  const fragments=new RegExp(words.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu');
  const memo=new Map();
  function phrase(s){
    if(Object.hasOwn(labels,s))return labels[s];
    if(Object.hasOwn(notes,s))return notes[s];
    if(s.endsWith(' ↗')&&Object.hasOwn(labels,s.slice(0,-2)))return labels[s.slice(0,-2)]+' ↗';
    const original=s;
    const resume=s.match(/^上次停在(.+)。看过的作品和行程已保留。$/);
    if(resume)return 'Last stop · '+phrase(resume[1])+'. Your history and route are saved.';
    if(/^约\s*\d/.test(s))return s.replace(/^约\s*/,'c. ');
    const tour=s.match(/^(\d+) 站 · (.+)$/);
    if(tour)return tour[1]+' stops · '+phrase(tour[2]);
    const floor=s.match(/^([−-]?\d+) 层 (.+)$/);
    if(floor)return 'Level '+floor[1]+' '+phrase(floor[2]);
    if(s.includes(' · ')&&!patterns.some(([re])=>re.test(s)))return s.split(' · ').map(phrase).join(' · ');
    if(s.length>42&&!patterns.some(([re])=>re.test(s)))return original;
    for(const [re,replacement] of patterns)if(re.test(s)){s=s.replace(re,replacement);break}
    const value=s.replace(/(\d+) (秒|分钟|分|小时|个区域|件作品)/g,(_,n,u)=>n+' '+({'秒':'s','分钟':'min','分':'min','小时':'hr','个区域':'areas','件作品':'works'})[u])
      .replace(/([−-]?\d+) 层/g,'Level $1').replace(/(\d+[a-z]*) (?:展)?厅/g,'Gallery $1')
      .replace(fragments,m=>labels[m])
      .replace(/[\u3400-\u9fff]+/g,m=>notes[m]||m)
      .replace(/[\u3000]/g,' ').replace(/[《「]/g,' “').replace(/[》」]/g,'” ').replace(/。/g,'. ').replace(/，/g,', ').replace(/\s+\./g,'.').trim();
    return han.test(value)?original:value.replace(/\b1 (works|areas|stops)\b/g,(_,unit)=>'1 '+unit.slice(0,-1));
  }
  function translate(s){
    if(typeof s!=='string'||!han.test(s))return s;
    if(memo.has(s))return memo.get(s);
    const key=s.trim(),result=phrase(key);
    const out=s.replace(key,()=>result);
    if(memo.size<12000)memo.set(s,out);
    return out;
  }
  window.orsayText=translate;
  const attrs=['aria-label','aria-valuetext','alt','placeholder','title'];
  function attribute(el,k){
    const value=el.getAttribute(k);
    if(value&&han.test(value)){const next=translate(value);if(next!==value)el.setAttribute(k,next)}
  }
  function scan(node){
    if(node.nodeType===3){
      const value=node.data;
      if(han.test(value)&&!node.parentElement?.closest('script,style,textarea,[translate=no]')){
        // The narrow map label for Paris spans two separate SVG text rows.
        const part=node.parentElement?.matches('text.map-micro')&&({'巴':'PA','黎':'RIS'})[value];
        const next=part||translate(value);if(next!==value)node.data=next;
      }
      return;
    }
    if(node.nodeType!==1||node.matches('script,style,template,textarea,[translate=no]'))return;
    for(const k of attrs)if(node.hasAttribute(k))attribute(node,k);
    for(let child=node.firstChild;child;child=child.nextSibling)scan(child);
  }
  scan(document.body);
  new MutationObserver(list=>{
    for(const m of list){
      if(!m.target.isConnected)continue;
      if(m.type==='attributes')attribute(m.target,m.attributeName);
      else if(m.type==='characterData')scan(m.target);
      else for(const n of m.addedNodes)if(n.isConnected)scan(n);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
})(EN_LABELS,EN_NOTES);
