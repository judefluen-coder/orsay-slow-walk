// Hold onto the original chapter objects so saved progress, search and copies
// of a work keep using the same array before and after its text arrives.
const readingPacks = (() => {
  const groups = [], owners = new WeakMap(), pending = new Map();
  function register(index, chapters) {
    const key = Math.floor(index/24);
    (groups[key] ||= []).push(chapters);
    owners.set(chapters,key);
    return chapters;
  }
  function install(key, texts) {
    const rows = groups[key].flat();
    if (rows.length!==texts.length || texts.some(t=>typeof t!=='string')) throw Error('Invalid reading pack');
    rows.forEach((row,i)=>row.text=texts[i]);
  }
  function ensure(item) {
    const key=owners.get(item.chapters);
    if (key===undefined || item.chapters[0].text) return null;
    if (pending.has(key)) return pending.get(key);
    const load=new Promise(resolve=>{
      function tryLoad(n) {
        const script=document.createElement('script');
        script.src='readings/'+readingFiles[key]+(n?'?retry='+n:'');
        const timeout=setTimeout(done,12000);
        function done(){
          clearTimeout(timeout);
          script.onload=script.onerror=null;script.remove();
          if(item.chapters[0].text) resolve(true);
          else if(n<2) setTimeout(()=>tryLoad(n+1),350*(n+1));
          else resolve(false);
        }
        script.onload=script.onerror=done;
        document.head.appendChild(script);
      }
      tryLoad(0);
    }).finally(()=>pending.delete(key));
    pending.set(key,load);
    return load;
  }
  function read(item,node,text) {
    const key=Symbol();
    node.readingKey=key;
    const load=ensure(item);
    if(!load){node.textContent=text();return}
    node.textContent='正在载入讲解…';
    load.then(ok=>{
      if(node.readingKey!==key||!node.isConnected)return;
      if(ok){node.textContent=text();return}
      const retry=document.createElement('button');
      retry.textContent='重新载入讲解';
      retry.onclick=()=>read(item,node,text);
      node.replaceChildren(retry);
    });
  }
  return {register,install,ensure,read};
})();
