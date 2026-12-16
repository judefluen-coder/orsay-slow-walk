import fs from 'node:fs';
import vm from 'node:vm';
import {parse} from 'acorn';
import {minify} from 'terser';

const helper=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8');

// Only the public bundle defers long readings. Leave the standalone development
// page unchanged. Fail at build time if a hook no longer matches its source.
function change(s,old,value){
  if(s.split(old).length!==2)throw Error('Check release format: '+old);
  return s.replace(old,()=>value);
}

export async function optimize(bundles,digest){
 const read=file=>bundles.get(file).toString('utf8');
 const readings=[];
 const pack=[],edits=[];
 let works=read('orsay-works.js'),walk=read('orsay-walk.js'),visit=read('orsay-visit.js'),scenes=read('orsay-scenes.js');
 function collect(node){
   if(!node||typeof node!=='object')return;
   if(node.type==='Property'&&(node.key.name||node.key.value)==='chapters'){
     const array=node.value,rows=array.elements,index=edits.length;
     const values=rows.map(row=>{
       const text=row.properties.find(p=>(p.key.name||p.key.value)==='text')?.value;
       if(text?.type!=='Literal'||!text.value)throw Error('Cannot extract text at '+row.start);
       return text;
     });
     (pack[Math.floor(index/24)]||=[]).push(...values.map(t=>t.value));
     let str=works.slice(array.start,array.end);
     for(const v of values.reverse())str=str.slice(0,v.start-array.start)+'""'+str.slice(v.end-array.start);
     edits.push([array.start,array.end,'readingPacks.register('+index+','+str+')']);
   }else Object.values(node).forEach(collect);
 }
 collect(parse(works,{ecmaVersion:'latest'}));
 for(const [a,b,s] of edits.reverse())works=works.slice(0,a)+s+works.slice(b);
 const files=pack.map((texts,i)=>{
   const s='readingPacks.install('+i+','+JSON.stringify(texts)+');',file=digest(s).slice(0,16)+'.js';
   readings.push('readings/'+file);
   bundles.set('readings/'+file,Buffer.from(s));
   return file;
 });
 console.log('Readings',edits.length,pack.flat().length,files.length);
 works='const readingFiles='+JSON.stringify(files)+';\n'+helper('reader.js')+'\n'+works;
 walk=change(walk,"$('chapterText').textContent=current.chapters[chapter].text;","{const item=current,i=chapter;readingPacks.read(item,$('chapterText'),()=>item.chapters[i].text)}");
 walk=change(walk,'const d=current.chapters[chapter],text=',"if($('deepGuide').open&&readingPacks.ensure(current)){notify('讲解正在载入，请稍后再听。');return}const d=current.chapters[chapter],text=");
 visit=change(visit,"panel.querySelector('p').textContent=steps[i][1]||item.title;",`const caption=panel.querySelector('p');
          if(i===2||i===3)readingPacks.read(item,caption,()=>item.chapters?.[i-1]?.text||steps[i][1]||item.title);
          else {caption.readingKey=null;caption.textContent=steps[i][1]||item.title}`);
 visit=change(visit,"clear();tools.innerHTML='';","clear();panel.querySelector('p').readingKey=null;tools.innerHTML='';");
 scenes=change(scenes,'  async function loadPlate(name,priority){',helper('recover.js')+'  async function loadPlate(name,priority){');
 scenes=change(scenes,'    failures.push(name);',`    failures.push(name);
    if(!deferredOnce.has(name)){
      deferredOnce.add(name);
      setTimeout(()=>{if(failures.includes(name))retryFailedPlates()},8000);
    }`);
 scenes=change(scenes,'if(target&&missing.every(name=>images[name]))invalid.add(target);',
   'if(target&&missing.every(name=>images[name]))invalid.add(target);else if(target)stranded.set(target,revision);');
 scenes=change(scenes,'stale:canvas=>invalid.has(canvas)','stale:canvas=>invalid.has(canvas)||stranded.get(canvas)<revision');
 // Translate before measuring labels and indexing titles. Leave graph keys intact.
 walk=change(walk,"let text=String(value??'');","let text=String(value??'');if(window.orsayText)text=window.orsayText(text);");
 walk=change(walk,"new SpeechSynthesisUtterance(text);u.lang='zh-CN'", "new SpeechSynthesisUtterance(window.orsayText?[window.orsayText(current.title),...($('deepGuide').open?[d.title,d.text]:[current.question,current.short]).map(window.orsayText)].join('. '):text);u.lang=window.orsayText&&!/[一-龥]/.test(u.text)?'en-US':'zh-CN'");
 visit=change(visit,"[w.title,artist,w.original].join(' ')", "[w.title,artist,w.original,window.orsayText?.(w.title),window.orsayText?.(artist)].join(' ')");
 visit=change(visit,"[work.title,work.original,work.artist,work.inventoryNumber]", "[work.title,work.original,work.artist,work.inventoryNumber,window.orsayText?.(work.title),window.orsayText?.(work.artist)]");
 visit=visit.replaceAll('p.fillText(text,x,y,','p.fillText(window.orsayText?window.orsayText(text):text,x,y,');
 // Keep top-level public names and the tick hook. Do not compress expressions
 // or change the order in which the classic scripts execute.
 for(const [key,code] of Object.entries({works,walk,visit,scenes})){
   const file='orsay-'+key+'.js';
   const {code:result}=await minify(code,{compress:false,mangle:{reserved:['tick']},format:{comments:/^!/}});
   new vm.Script(result,{filename:file});
   bundles.set(file,Buffer.from(result));
 }
 return readings;
}
