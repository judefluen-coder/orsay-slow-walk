import {languagePack} from './i18n/build.mjs';
import {optimize} from './optimize.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url)),dist=path.join(root,'site');
assert(process.argv[2],'Usage: node import-formal.mjs <museum source directory>');
const source=path.resolve(process.argv[2]);
assert(source!==dist,'Import from the development source, not the publication directory');
const digest=content=>crypto.createHash('sha256').update(content).digest('hex');
const unique=values=>[...new Set(values)];
const reviewFiles=['orsay-review.html','orsay-review.js','orsay-review-center.css','orsay-review.css','orsay-review-version.js','orsay-review-bridge.js','orsay-review/index.html'];
function localFile(reference){
  const file=String(reference).split(/[?#]/)[0];
  assert(file&&!/^(?:[a-z][\w+.-]*:|[\\/])/i.test(file)&&!file.includes('\\')&&!file.split('/').includes('..'),'portable runtime asset: '+reference);
  return file.replace(/^\.\//,'');
}
function withParameter(reference,key,value){
  const [withoutHash,...hash]=reference.replaceAll('&amp;','&').split('#');
  const [file,...query]=withoutHash.split('?'),parameters=new URLSearchParams(query.join('?'));
  parameters.delete(key);
  if(value!==null)parameters.set(key,value);
  return file+(parameters.size?'?'+parameters.toString():'')+(hash.length?'#'+hash.join('#'):'');
}
function transformReferences(html,transform){
  return html.replace(/<(script|link|a)\b[^>]*>/gi,(tag,kind)=>{
    const attribute=kind.toLowerCase()==='script'?'src':'href';
    return tag.replace(new RegExp('\\b'+attribute+'\\s*=\\s*(["\'])(.*?)\\1','i'),(match,quote,reference)=>{
      const filename=reference.split(/[?#]/)[0];
      const asset=(kind.toLowerCase()==='script'&&filename.endsWith('.js'))||(kind.toLowerCase()==='link'&&filename.endsWith('.css'));
      return asset||filename==='orsay.html'?attribute+'='+quote+transform(reference,asset?'v':'build')+quote:match;
    });
  });
}
let html=fs.readFileSync(path.join(source,'orsay.html'),'utf8');
html=html.replace(/^.*<(?:script|link)\b[^>]*(?:src|href)=["'](orsay-review(?:-version|-bridge)?\.(?:js|css))(?:\?[^"']*)?["'][^>]*>.*\r?\n/gm,'');
const reviewMode="const ORSAY_REVIEW_MODE=new URLSearchParams(location.search).get('review')==='1';\nconst orsayStorageKey=key=>ORSAY_REVIEW_MODE?`orsay-review:${key}`:key;\nif(ORSAY_REVIEW_MODE)document.documentElement?.classList?.add('review-mode');";
assert.equal(html.split(reviewMode).length,2,'review integration must match the inspected source');
html=html.replace(reviewMode,'const orsayStorageKey=key=>key;');
html=transformReferences(html,(reference,key)=>withParameter(reference,key,null));
assert(!/ORSAY_REVIEW_MODE|orsay-review-(?:bridge|version)|orsay-review\.css/.test(html));
// Keep data and painters editable separately, but avoid dozens of blocking
// requests in an exported walk. Preserve source ordering at both inline-script boundaries.
const bundles=new Map();
function bundle(first,last,name){
  const begin=html.indexOf('<script src="'+first+'.js">');
  const endTag='<script src="'+last+'.js"></script>';
  const end=html.indexOf(endTag,begin);
  assert(begin>=0&&end>=begin);
  const group=html.slice(begin,end+endTag.length);
  const pattern=/<script src="([\w.-]+\.js)"><\/script>/g;
  assert(!group.replace(pattern,'').trim(),'Only ordered external scripts can be bundled');
  const content=[...group.matchAll(pattern)].map(([,id])=>'// '+id+'\n'+fs.readFileSync(path.join(source,localFile(id)),'utf8')).join('\n;\n');
  new vm.Script(content,{filename:name});
  bundles.set(name,Buffer.from(content));
  html=html.replace(group,'<script src="'+name+'"></script>');
}
bundle('orsay-catalog','orsay-evidence','orsay-works.js');
bundle('orsay-scene-type','orsay-ground-gallery-art','orsay-scenes.js');
bundle('orsay-collection-ui','orsay-ambience','orsay-visit.js');
// Serve the large walk runtime as a cacheable file. The entry can paint its
// own status before any of the museum's external files have arrived.
const runtime=html.match(/<script>\s*(const orsayStorageKey=key=>key;)([\s\S]*?)<\/script>/);
assert(runtime,'expected one public walking script');
new vm.Script(runtime[2],{filename:'orsay-walk.js'});
bundles.set('orsay-walk.js',Buffer.from(runtime[2]));
html=html.replace(runtime[0],'<script src="orsay-walk.js"></script>');
const locale=languagePack(bundles,digest);
const social=fs.readFileSync(path.join(root,'docs/press/social.jpg'));
bundles.set('social.jpg',social);
html=html.replace('</title>',`</title>
<meta name="description" content="Explore the Musée d’Orsay on foot in a pixel-art browser game. 在像素奥赛走到画前。">
<meta property="og:type" content="website">
<meta property="og:title" content="Orsay Slow Walk · 奥赛，慢慢逛">
<meta property="og:description" content="Walk past the station clock, find Monet’s poppies and look closer.">
<meta property="og:image" content="https://judefluen-coder.github.io/orsay-slow-walk/social.jpg?v=${digest(social).slice(0,12)}">
<meta property="og:image:alt" content="Orsay Slow Walk, a pixel-art museum">
<meta name="twitter:card" content="summary_large_image">`);
html=html.replace('</head>',()=>'<style>'+locale.css+'</style></head>');
const readings=await optimize(bundles,digest);
bundles.set('orsay-visit.js',Buffer.concat([bundles.get('orsay-visit.js'),Buffer.from('\n;'+locale.controls)]));
const dependencies=[];
html=html.replace(/<link rel="stylesheet" href="[^"]+">|<script src="[^"]+"><\/script>/g,tag=>{
  dependencies.push(tag);
  return '';
});
assert.equal(dependencies.filter(tag=>tag.startsWith('<script')).length,6);
const opening=fs.readFileSync(path.join(root,'opening.html'),'utf8').replace('__EN_PACK__',locale.file);
html=html.replace(/<link rel="preload" as="image" href="assets\/plates\/museum.webp" fetchpriority="high">/,'')
  .replace('<body>',()=>'<body>\n'+opening)
  .replace('</body>',()=>'<template id="walkFiles">\n'+dependencies.join('\n')+
    '\n</template>\n<script>'+runtime[1]+'\nopenOrsay(document.getElementById("walkFiles").content);</script>\n</body>');
const linked=[];
transformReferences(html,(reference,key)=>{if(key==='v')linked.push(localFile(reference));return reference;});
const cacheScope={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(source,'image-cache-manifest.js'),'utf8'),cacheScope,{timeout:1000});
const images=unique(Object.values(cacheScope.window.ORSAY_LOCAL_IMAGES).map(localFile)).sort();
assert(images.length,'Image cache must not be empty');
vm.runInNewContext(fs.readFileSync(path.join(source,'image-thumbnail-manifest.js'),'utf8'),cacheScope,{timeout:1000});
const thumbnailEntries=Object.entries(cacheScope.window.ORSAY_LOCAL_THUMBNAILS||{}).map(([original,preview])=>[localFile(original),localFile(preview)]);
assert.deepEqual(thumbnailEntries.map(([original])=>original).sort(),images,'Every original must have a thumbnail mapping');
const thumbnails=unique(thumbnailEntries.map(([,preview])=>preview)).sort();
assert(thumbnails.every(file=>/^assets\/image-thumbnails\/[a-f0-9]{24}\.webp$/.test(file)),'Thumbnail paths must refer to generated previews');
assert(linked.includes('image-thumbnail-manifest.js'),'The museum must load its thumbnail manifest');
// review-additions contains actual artwork records; it is not the review tool.
const plates=['halls','more','salons','station','passage','seats','doors','museum'].map(id=>'assets/plates/'+id+'.webp');
const wallPreviews=Object.entries(cacheScope.window.ORSAY_WALL_PREVIEWS||{}).map(([file,preview])=>{
  assert(thumbnails.includes(file)&&preview==='assets/image-thumbnails/quick-v1/'+path.basename(file),'unknown wall preview: '+preview);
  return localFile(preview);
});
const extraAssets=unique(['social.jpg',locale.file,...wallPreviews,...readings,...plates,'orsay-room28-clock.svg','assets/scenes/campana.png','assets/scenes/salle-des-fetes.png','assets/scenes/nave.png','assets/scenes/restaurant.png',...linked.filter(file=>file.endsWith('.css'))]);
const inputs=unique(['orsay.html',...linked,...extraAssets]);
const runtimeFiles=unique(['index.html',...inputs,...images,...thumbnails]);
assert(!runtimeFiles.some(file=>reviewFiles.includes(file)),'Review tools must not enter the public package');
const contents=new Map([['orsay.html',Buffer.from(html)]]);
for(const file of runtimeFiles.filter(file=>!['index.html','orsay.html'].includes(file))){
  const bytes=bundles.get(file)??fs.readFileSync(path.join(source,localFile(file)));
  assert(bytes.length,'Empty runtime asset: '+file);
  contents.set(file,bytes);
}
const hash=crypto.createHash('sha256');
for(const file of inputs)hash.update(file+'\n').update(contents.get(file)).update('\n');
const sha256=hash.digest('hex'),cacheKey=sha256.slice(0,16);
html=transformReferences(html,(reference,key)=>withParameter(reference,key,key==='v'?digest(contents.get(localFile(reference))).slice(0,16):cacheKey));
contents.set('orsay.html',Buffer.from(html));
contents.set('index.html',contents.get('orsay.html'));
// All inputs are validated before changing the GitHub package. The source stays intact.
for(const [file,bytes] of contents){
  const destination=path.join(dist,file);
  fs.mkdirSync(path.dirname(destination),{recursive:true});
  fs.writeFileSync(destination,bytes);
}
for(const file of fs.readdirSync(dist))if(/^en-[a-f0-9]{16}\.js$/.test(file)&&file!==locale.file)fs.rmSync(path.join(dist,file));
for(const file of reviewFiles)fs.rmSync(path.join(dist,file),{force:true});
const oldAlias=path.join(dist,'orsay-review');
if(fs.existsSync(oldAlias)&&fs.readdirSync(oldAlias).length===0)fs.rmdirSync(oldAlias);
fs.writeFileSync(path.join(dist,'.nojekyll'),'');
const manifest={entry:'index.html',primarySource:'orsay.html',sourceSha256:digest(contents.get('index.html')),
  scripts:[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(match=>match[1]),images,thumbnails,extraAssets,
  bytes:runtimeFiles.reduce((bytes,file)=>bytes+contents.get(file).length,0),runtimeFiles:runtimeFiles.length,
  release:{kind:'public',inputs,sha256,hashMethod:'canonical-cache-urls-v1',cacheKey}};
fs.writeFileSync(path.join(root,'static-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({status:'PACKAGED',kind:'public',cacheKey,scripts:manifest.scripts.length,images:images.length,thumbnails:thumbnails.length,runtimeFiles:runtimeFiles.length}));
