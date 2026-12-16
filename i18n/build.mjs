import fs from 'node:fs';
import vm from 'node:vm';
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8');
export function languagePack(bundles,digest){
  const dictionary={...JSON.parse(read('labels.json')),...JSON.parse(read('ui.json'))};
  const notes=JSON.parse(read('notes.json'));
  const en=read('english.js').replace('EN_LABELS',()=>JSON.stringify(dictionary)).replace('EN_NOTES',()=>JSON.stringify(notes));
  new vm.Script(en);
  const file='en-'+digest(en).slice(0,16)+'.js';
  bundles.set(file,Buffer.from(en));
  return {file,css:read('layout.css'),controls:read('controls.js')};
}
