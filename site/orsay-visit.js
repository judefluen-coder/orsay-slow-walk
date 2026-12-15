// orsay-collection-ui.js
// A room-bound study folio. Opening it never changes the visitor's position.
(() => {
  const additions = [
    ...(window.ORSAY_COLLECTION_GROUND_ADDITIONS || []),
    ...(window.ORSAY_COLLECTION_UPPER_ADDITIONS || []),
    ...(window.ORSAY_COLLECTION_MIDDLE_ADDITIONS || []),
    ...(window.ORSAY_REVIEW_ADDITIONS || []),
    ...(window.ORSAY_COMPLETION_ADDITIONS || [])
  ];
  const additionIds = new Set(additions.map(work => work.id));
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const officialId = work => work.source?.match(/\/(?:oeuvres|artworks)\/[^/?#]+-(\d+)(?:[?#]|$)/)?.[1];
  // A shared exhibition URL can describe several different works. Only an official
  // object identifier is a safe cross-language deduplication key.
  const sourceKey = work => officialId(work) || work.id;
  const isArtwork = work => work.objectType!=='architecture' && (!!officialId(work) || window.ORSAY_GUIDE_KINDS?.[work.id]==='artwork');
  const appearances = new Map(Object.entries(window.ORSAY_SCENE_ASSOCIATIONS || {}));
  const drawnAppearances = new Map(Object.entries(window.ORSAY_SCENE_DRAWN_ASSOCIATIONS || {}));
  const existingScene = (work,zone) => (drawnAppearances.get(work.id)||[]).includes(zone);
  const byZone = new Map();
  const isImage = work => !!(work.imageUrl || work.file);
  const evidenceZonesFor = work => {
    if (work.zoneIds) return work.zoneIds;
    if (work.zoneId) return [work.zoneId];
    if (['collection','archiveContext','gallery','scheduledExhibition','programContext'].includes(work.locationScope)) return [];
    if(work.room==='terrace1880')return ['2-sculpture-connector','2-terrace-1880'];
    if(work.locationScope==='seineGallery')return ['0-seine-1','0-seine-2'];
    if(work.locationScope==='pavilionMiddleRange')return ['2-pavilion-amont'];
    if(work.locationScope==='pavilion'&&['3','4'].includes(String(work.floor)))return [`${work.floor}-art-nouveau`];
    const namedRooms={'里尔画廊 1':'0-lille-1','里尔画廊 2':'0-lille-2','罗丹平台':'2-terrace-rodin',terrace1870:'2-terrace-1870',terrace1880:'2-terrace-1880',sculptureAisle:'0-sculpture',paris:'0-paris'};
    if(namedRooms[work.room])return [namedRooms[work.room]];
    const number = String(work.room || (catalog.includes(work) ? '36' : ''));
    if (number === '69') return ['2-69a','2-69b'];
    if (!/^\d+[abc]?$|^9bis$/.test(number)) return [];
    const level = Number.parseInt(number) >= 50 ? '2' : Number.parseInt(number) >= 28 ? '5' : '0';
    return [`${level}-${number}`].filter(id => visitZones.has(id));
  };
  const zonesFor = work => [...new Set([...evidenceZonesFor(work),...(appearances.get(work.id)||[]),...(work.appearanceZoneIds||[])])].filter(id=>visitZones.has(id));
  const entryKind = work => isArtwork(work) ? 'artwork' : /architecture|clock|tower|cafe|restaurant/i.test(work.id) || /钟厅|车站时钟|餐厅里抬头|塔楼与|从中层平台/.test(work.title) ? 'architecture' : 'topic';
  function addToZone(work,zone) {
    const entries = byZone.get(zone) || [];
    const previous = entries.findIndex(item => sourceKey(item) === sourceKey(work));
    if (previous < 0) entries.push(work);
    else if (additionIds.has(work.id)) {
      const old=entries[previous];
      appearances.set(work.id,[...new Set([...(appearances.get(old.id)||[]),...(appearances.get(work.id)||[])])]);
      drawnAppearances.set(work.id,[...new Set([...(drawnAppearances.get(old.id)||[]),...(drawnAppearances.get(work.id)||[])])]);
      entries[previous] = work;
    }
    byZone.set(zone, entries);
  }
  for (const work of [...visitGuideIndex.values()]) {
    if (!isArtwork(work) && !appearances.has(work.id)) continue;
    for (const zone of zonesFor(work)) addToZone(work,zone);
  }
  let openZone = null, readerId = null, lastZone = null;
  let visible = [];
  const statusText = work => work.status==='location-conflict' ? '不同馆方记录的陈列地点存在冲突，当前在展未确认。' : work.locationScope==='archiveContext' ? '这是一件档案阅读作品，不表示原作此刻在本厅展出。' : work.locationScope==='gallery' ? '馆方地点记录到画廊范围，尚不能确定具体厅号与墙位。' : work.locationScope==='seineGallery' ? '馆方地点记录到塞纳画廊范围，1／2 分段与墙位未确认。' : ['collection','programContext','scheduledExhibition'].includes(work.locationScope) ? '与本区主题关联的数字阅读，不作为本厅原作在展证明。' : !isArtwork(work) ? '建筑或专题导览，来源见原始资料；不计作一件馆藏作品。' : !additionIds.has(work.id) ? '陈列时间与地点以作品说明和馆方档案为准。' : work.status === 'index-location-unconfirmed' || work.evidenceMethod === 'official-page-index' ? '检索记录提供厅号线索，尚待逐件档案复核。' : work.locationText ? `${work.locationText}；馆方地点记录不等于具体墙位或当天现场核验。` : '馆方逐件档案提供本厅范围，具体墙位未核实。';
  const sceneCandidates = zone => (byZone.get(zone)||[]).filter(work => {
    if(!isImage(work))return false;
    if(existingScene(work,zone))return true;
    if(!isArtwork(work))return false;
    if(['archiveContext','collection','programContext','scheduledExhibition'].includes(work.locationScope))return false;
    if(work.status==='location-conflict'||work.status==='index-location-unconfirmed'||work.evidenceMethod==='official-page-index')return false;
    return true;
  });
  const registeredPlacements = new Map();
  function registerScenePlacements(zone,works) {
    registeredPlacements.set(zone,new Set(works.map(work=>sourceKey(work.work||work))));
    for(const item of works){const work=item.work||item;if(work?.id&&!((byZone.get(zone)||[]).some(entry=>sourceKey(entry)===sourceKey(work))))addToZone(work,zone);}
    lastZone=null;
  }
  const hasScenePlacement = (work,zone) => existingScene(work,zone)||registeredPlacements.get(zone)?.has(sourceKey(work));
  const entryLabel = (work,zone) => !isArtwork(work) ? entryKind(work)==='architecture'?'空间导览':'专题阅读' : hasScenePlacement(work,zone)?'漫游中的作品':'延伸阅读';
  const normalized = work => ({...work, readerOnly:true, imagePage:work.imagePage || work.source,
    question:work.question || '先停一会儿，看看这件作品怎样引导你的目光。',
    focus:work.focus || {x:50,y:50,label:'作品整体',note:'先看整幅构图或整体形体，再核对讲解中的细节。'},
    collectionSupplement:additionIds.has(work.id)
  });
  function sync(zone = currentAtlasZoneId()) {
    if (zone === lastZone) return;
    lastZone = zone;
    const count = (byZone.get(zone) || []).length;
    $('roomCollectionCount').textContent = count ? String(count) : '';
    $('openRoomCollection').setAttribute('aria-label', count ? `查看本厅 ${count} 条作品档案` : '查看本厅作品收录情况');
  }
  function render() {
    const items = byZone.get(openZone) || [], query = $('collectionSearch').value.trim().toLocaleLowerCase();
    visible = items.filter(work => [work.title,work.original,work.artist,work.inventoryNumber].join(' ').toLocaleLowerCase().includes(query));
    $('collectionTitle').textContent = walkZoneLabel(openZone) || '本厅作品册';
    $('collectionRoomNumber').textContent = /^\d+-\d+[abc]?$|^0-9bis$/.test(openZone || '') ? openZone.split('-').slice(1).join('-') : 'M’O';
    const artCount=items.filter(isArtwork).length,topicCount=items.length-artCount;
    $('collectionCount').textContent = `${artCount} 件作品${topicCount?` · ${topicCount} 篇空间与专题`:''}`;
    $('collectionResultCount').textContent = query ? `${visible.length} 条匹配` : '看完合上，继续在原地漫游';
    $('collectionGrid').innerHTML = visible.map(work => `<li class="collection-item" data-entry-kind="${entryKind(work)}"><button type="button" class="collection-work" data-collection-work="${escape(work.id)}"><div class="collection-image">${isImage(work) ? `<img loading="lazy" decoding="async" src="${escape(imageUrl(work,700))}" data-full-src="${escape(imageUrl(work,1700))}" data-remote-src="${escape(remoteImageUrl(work,700))}" alt="${escape(work.artist || '')}《${escape(work.title)}》"><span class="collection-no-image" hidden>图像暂未加载<br>可阅读档案与讲解</span>` : '<span class="collection-no-image">空间与故事<br>打开阅读</span>'}${readGuides.has(work.id) ? '<span class="collection-read">曾打开</span>' : ''}</div><p class="collection-entry-kind">${entryLabel(work,openZone)}</p><h3>${escape(work.title)}</h3><p>${escape(work.artist || '奥赛导览')}${work.year?` · ${escape(work.year)}`:''}</p><p class="collection-original">${escape(work.original||'')}</p></button><details class="collection-evidence"><summary>作品与陈列资料</summary><p>${escape(statusText(work))}</p><a href="${escape(work.locationEvidenceSource || work.source)}" target="_blank" rel="noopener noreferrer">${officialId(work)?'馆方作品档案':isArtwork(work)?'馆方展览与研究':'原始资料'} ↗${work.inventoryNumber ? ` · ${escape(work.inventoryNumber)}` : ''}</a></details></li>`).join('');
    $('collectionEmpty').hidden = visible.length > 0;
    $('collectionEmptyText').textContent = items.length ? '没有找到匹配的作品，试试作者、原文题名或清除搜索。' : '这里暂时没有作品阅读条目。可以合上作品册，继续沿通道探索。';
    $('collectionScopeText').textContent = '作品册汇集本段漫游的作品、关联阅读和空间故事。“漫游中的作品”描述本 Demo 的呈现；“延伸阅读”不代表原作在这里展出。每件作品的陈列依据可单独展开。馆方目录记录、当日现场与具体墙位分别核对，这里的计数不是实馆全部藏品或当季完整陈列总数。';
    for (const img of $('collectionGrid').querySelectorAll('img')) {
      const sources=[...new Set([img.getAttribute('src'),img.dataset.fullSrc,img.dataset.remoteSrc].filter(Boolean))];
      let next=0;
      img.addEventListener('error',()=>{if(++next<sources.length){img.src=sources[next];return}img.hidden=true;img.nextElementSibling.hidden=false;});
    }
  }
  function open() {
    if (pendingVisitResume || stairWalk || liftRide) return;
    openZone = currentAtlasZoneId();
    if (!openZone) return;
    readerId = null;
    keys.clear();$('collectionSearch').value='';render();
    $('collectionShade').classList.add('open');$('openRoomCollection').setAttribute('aria-expanded','true');$('closeCollection').focus();
  }
  function close() {
    keys.clear();readerId=null;$('collectionShade').classList.remove('open');$('openRoomCollection').setAttribute('aria-expanded','false');focusWalkingSurface();
  }
  function view(id) {
    // A stale button cannot open a work after moving to another room.
    if (currentAtlasZoneId() !== openZone) {close();return false;}
    const work = (byZone.get(openZone) || []).find(item => item.id === id);
    if (!work) return false;
    readerId=id;$('collectionShade').classList.remove('open');
    openViewer(normalized(work));
    $('artIndex').textContent='本厅作品册 · 数字阅读';
    const index=visible.findIndex(item=>item.id===id);
    $('collectionReaderNav').hidden=false;
    $('collectionReaderPosition').textContent=`${index+1} / ${visible.length} · 本厅作品册`;
    $('collectionPrevious').disabled=index<=0;$('collectionNext').disabled=index<0||index>=visible.length-1;
    return true;
  }
  function returnToShelf() {
    $('collectionReaderNav').hidden=true;
    if (!readerId || currentAtlasZoneId() !== openZone) {readerId=null;return false;}
    const id=readerId;readerId=null;render();$('collectionShade').classList.add('open');keys.clear();
    ($('collectionGrid').querySelector(`[data-collection-work="${id}"]`) || $('closeCollection')).focus();
    return true;
  }
  function next(direction) {
    const index=visible.findIndex(item=>item.id===readerId),work=visible[index+direction];
    if (index>=0 && work) {stopVoice();view(work.id);}
  }
  $('openRoomCollection').addEventListener('click',open);
  $('closeCollection').addEventListener('click',close);
  $('collectionShade').addEventListener('click',event=>{if(event.target===$('collectionShade'))close();});
  $('collectionSearch').addEventListener('input',render);
  $('collectionGrid').addEventListener('click',event=>{const button=event.target.closest('[data-collection-work]');if(button)view(button.dataset.collectionWork);});
  $('collectionOpenAtlas').addEventListener('click',()=>{close();openAtlas();});
  $('collectionPrevious').addEventListener('click',()=>next(-1));
  $('collectionNext').addEventListener('click',()=>next(1));
  window.ORSAY_COLLECTION_UI={open,close,sync,returnToShelf,view,byZone,additions,sourceKey,isArtwork,entryKind,sceneCandidates,existingScene,zonesFor,registerScenePlacements,hasScenePlacement};
  sync();
})();

;
// orsay-gallery-layout.js
// Existing Demo display/interaction coordinates, not physical museum wall positions.
window.ORSAY_EXISTING_DISPLAY_LAYOUT=[{"zone":"-1-cafe-gare","doors":[{"x":180,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"0-core-c","doors":[{"x":180,"y":365,"facing":"up"},{"x":300,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"0-core-f","doors":[{"x":430,"y":390,"facing":"up"},{"x":715,"y":390,"facing":"up"},{"x":185,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"0-entrance","doors":[{"x":700,"y":440,"facing":"down"},{"x":500,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"0-aisle","doors":[{"x":450,"y":440,"facing":"down"},{"x":360,"y":365,"facing":"up"},{"x":520,"y":365,"facing":"up"},{"x":215,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"0-1","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"525","id":"ingresSource","source":"https://www.musee-orsay.fr/fr/oeuvres/la-source-525","x":369,"y":188,"w":76,"h":155},{"key":"1028","id":"ingresVenusPaphos1852","source":"https://www.musee-orsay.fr/fr/oeuvres/venus-paphos-1028","x":630,"y":192,"w":115,"h":151}],"points":[{"id":"ingresSource","x":500,"y":390,"facing":"up"},{"id":"ingresVenusPaphos1852","x":740,"y":390,"facing":"up"}]},{"zone":"0-2","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"328","id":"geromeCockfight","source":"https://www.musee-orsay.fr/fr/oeuvres/jeunes-grecs-faisant-battre-des-coqs-328","x":300,"y":213,"w":238,"h":132},{"key":"977","id":"tissotFaustMarguerite1860","source":"https://www.musee-orsay.fr/fr/oeuvres/rencontre-de-faust-et-de-marguerite-977","x":590,"y":213,"w":220,"h":132}],"points":[{"id":"geromeCockfight","x":500,"y":390,"facing":"up"},{"id":"tissotFaustMarguerite1860","x":740,"y":390,"facing":"up"}]},{"zone":"0-3","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"98","id":"cabanelVenus","source":"https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-98","x":285,"y":215,"w":273,"h":126},{"key":"16649","id":"bouguereauVenus1879","source":"https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-16649","x":667,"y":189,"w":107,"h":155}],"points":[{"id":"cabanelVenus","x":500,"y":390,"facing":"up"},{"id":"bouguereauVenus1879","x":740,"y":390,"facing":"up"}]},{"zone":"0-4","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"10865","id":"daumierRepublic","source":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-10865","x":335,"y":204,"w":110,"h":136},{"key":"10052","id":"daumierLaundress1863","source":"https://www.musee-orsay.fr/fr/oeuvres/la-blanchisseuse-10052","x":632,"y":203,"w":110,"h":140},{"key":"6284","id":"daumierBaillot1833","source":"https://www.musee-orsay.fr/fr/oeuvres/claude-baillot-6284","x":169,"y":209,"w":103,"h":128}],"points":[{"id":"daumierBaillot1833","x":200,"y":390,"facing":"up"},{"id":"daumierRepublic","x":500,"y":390,"facing":"up"},{"id":"daumierLaundress1863","x":740,"y":390,"facing":"up"}]},{"zone":"0-5","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"345","id":"milletAngelus1859","source":"https://www.musee-orsay.fr/fr/oeuvres/langelus-345","x":132,"y":215,"w":151,"h":126},{"key":"342","id":"milletGleaners","source":"https://www.musee-orsay.fr/fr/oeuvres/des-glaneuses-342","x":323,"y":210,"w":181,"h":132},{"key":"888","id":"bretonGleanersRecall1859","source":"https://www.musee-orsay.fr/fr/oeuvres/le-rappel-des-glaneuses-888","x":574,"y":214,"w":228,"h":129},{"key":"341","id":"milletShepherdess1863","source":"https://www.musee-orsay.fr/fr/oeuvres/bergere-avec-son-troupeau-341","x":554,"y":411,"w":134,"h":76}],"points":[{"id":"milletAngelus1859","x":200,"y":390,"facing":"up"},{"id":"milletGleaners","x":500,"y":390,"facing":"up"},{"id":"milletShepherdess1863","x":620,"y":380,"facing":"down"},{"id":"bretonGleanersRecall1859","x":740,"y":390,"facing":"up"}]},{"zone":"0-6","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"925","id":"courbetWounded","source":"https://www.musee-orsay.fr/fr/oeuvres/lhomme-blesse-925","x":300,"y":209,"w":208,"h":132},{"key":"926","id":"courbetSource1868","source":"https://www.musee-orsay.fr/fr/oeuvres/la-source-926","x":648,"y":191,"w":114,"h":153}],"points":[{"id":"courbetWounded","x":500,"y":390,"facing":"up"},{"id":"courbetSource1868","x":740,"y":390,"facing":"up"}]},{"zone":"0-7","doors":[{"x":300,"y":365,"facing":"up"}],"images":[{"key":"927","id":"courbetAtelier","source":"https://www.musee-orsay.fr/fr/oeuvres/latelier-du-peintre-927","x":389,"y":209,"w":194,"h":117},{"key":"924","id":"courbetBurial1849","source":"https://www.musee-orsay.fr/fr/oeuvres/un-enterrement-ornans-924","x":612,"y":216,"w":220,"h":104}],"points":[{"id":"courbetAtelier","x":500,"y":390,"facing":"up"},{"id":"courbetBurial1849","x":740,"y":390,"facing":"up"}]},{"zone":"0-lille-1","doors":[{"x":650,"y":440,"facing":"down"},{"x":1450,"y":440,"facing":"down"},{"x":2300,"y":440,"facing":"down"}],"images":[{"key":"1052","id":"delacroixMaroc","source":"https://www.musee-orsay.fr/fr/oeuvres/passage-dun-gue-au-maroc-1052","x":300,"y":201,"w":170,"h":128},{"key":"20417","id":"hebertMalaria1849","source":"https://www.musee-orsay.fr/fr/oeuvres/la-malaria-20417","x":765,"y":201,"w":170,"h":128},{"key":"2355","id":"carpeauxSelf1859","source":"https://www.musee-orsay.fr/fr/oeuvres/autoportrait-2355","x":1090,"y":202,"w":75,"h":114}],"points":[{"id":"delacroixMaroc","x":380,"y":390,"facing":"up"},{"id":"hebertMalaria1849","x":840,"y":390,"facing":"up"},{"id":"carpeauxSelf1859","x":1120,"y":390,"facing":"up"}]},{"zone":"0-8a","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"252","id":"fromentinNile","source":"https://www.musee-orsay.fr/fr/oeuvres/vue-du-nil-252","x":401,"y":218,"w":204,"h":127},{"key":"83242","id":"beatoCamels1880","source":"https://www.musee-orsay.fr/fr/oeuvres/une-famille-de-chameaux-83242","x":672,"y":214,"w":102,"h":132}],"points":[{"id":"fromentinNile","x":500,"y":390,"facing":"up"},{"id":"beatoCamels1880","x":740,"y":390,"facing":"up"}]},{"zone":"0-8b","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"20387","id":"fromentinEzneh1876","source":"https://www.musee-orsay.fr/fr/oeuvres/souvenir-dezneh-haute-egypte-20387","x":459,"y":206,"w":158,"h":139}],"points":[{"id":"fromentinEzneh1876","x":500,"y":390,"facing":"up"}]},{"zone":"0-8c","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"941","id":"harrisonSolitude1893","source":"https://www.musee-orsay.fr/fr/oeuvres/la-solitude-941","x":252,"y":208,"w":120,"h":120},{"key":"8035","id":"vallottonDinner1899","source":"https://www.musee-orsay.fr/fr/oeuvres/le-diner-effet-de-lampe-8035","x":423,"y":208,"w":156,"h":120},{"key":"271991","id":"claudelImplorante1899","source":"https://www.musee-orsay.fr/fr/oeuvres/limplorante-271991","x":645,"y":208,"w":145,"h":120}],"points":[{"id":"harrisonSolitude1893","x":280,"y":390,"facing":"up"},{"id":"vallottonDinner1899","x":500,"y":390,"facing":"up"},{"id":"claudelImplorante1899","x":740,"y":390,"facing":"up"}]},{"zone":"0-lille-2","doors":[{"x":550,"y":440,"facing":"down"},{"x":1100,"y":440,"facing":"down"},{"x":1500,"y":440,"facing":"down"}],"images":[{"key":"25601","id":"geromeJerusalem","source":"https://www.musee-orsay.fr/fr/oeuvres/jerusalem-25601","x":245,"y":201,"w":165,"h":132}],"points":[{"id":"geromeJerusalem","x":320,"y":390,"facing":"up"}]},{"zone":"0-9","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"1029","id":"amauryDuvalLoynes1862","source":"https://www.musee-orsay.fr/fr/oeuvres/madame-de-loynes-1029","x":252,"y":205,"w":70,"h":132},{"key":"21004","id":"sargentPailleron1879","source":"https://www.musee-orsay.fr/fr/oeuvres/edouard-pailleron-21004","x":355,"y":205,"w":89,"h":132},{"key":"9168","id":"bonnatPasca","source":"https://www.musee-orsay.fr/fr/oeuvres/madame-pasca-9168","x":471,"y":182,"w":103,"h":167},{"key":"5706","id":"carpeauxAnnaBust1860","source":"https://www.musee-orsay.fr/fr/oeuvres/anna-foucart-5706","x":704,"y":205,"w":120,"h":132}],"points":[{"id":"amauryDuvalLoynes1862","x":200,"y":390,"facing":"up"},{"id":"sargentPailleron1879","x":380,"y":390,"facing":"up"},{"id":"bonnatPasca","x":500,"y":390,"facing":"up"},{"id":"carpeauxAnnaBust1860","x":740,"y":390,"facing":"up"}]},{"zone":"0-9bis","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"1761","id":"carpeauxUgolin","source":"https://www.musee-orsay.fr/fr/oeuvres/ugolin-et-ses-fils-1761","x":447,"y":206,"w":132,"h":132},{"key":"208862","id":"carpeauxAnnaMask1860","source":"https://www.musee-orsay.fr/fr/oeuvres/masque-danna-foucart-208862","x":704,"y":205,"w":120,"h":132}],"points":[{"id":"carpeauxUgolin","x":500,"y":390,"facing":"up"},{"id":"carpeauxAnnaMask1860","x":740,"y":390,"facing":"up"}]},{"zone":"0-10a","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"265955","id":"cabaillotSalon1874","source":"https://www.musee-orsay.fr/fr/oeuvres/le-salon-de-1874-265955","x":409,"y":210,"w":185,"h":124}],"points":[{"id":"cabaillotSalon1874","x":500,"y":390,"facing":"up"},{"id":"morisotCradle1872","x":740,"y":390,"facing":"up"}]},{"zone":"0-10b","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"stevensHonfleur1891MNR","id":"stevensHonfleur1891MNR","source":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","x":42,"y":230,"w":76,"h":112},{"key":"renoirJuliaDaudetMNR","id":"renoirJuliaDaudetMNR","source":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","x":449,"y":175,"w":84,"h":90},{"key":"puvisHistory1866MNR","id":"puvisHistory1866MNR","source":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","x":684,"y":213,"w":105,"h":112},{"key":"rodinEternalSpring1884MNR","id":"rodinEternalSpring1884MNR","source":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","x":534,"y":331,"w":78,"h":65},{"key":"anonymousMountainMNR527","id":"anonymousMountainMNR527","source":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","x":684,"y":395,"w":112,"h":65}],"points":[{"id":"stevensHonfleur1891MNR","x":80,"y":390,"facing":"left"},{"id":"mnrSainteVictoireFront","x":320,"y":355,"facing":"down"},{"id":"mnrSainteVictoireBack","x":320,"y":450,"facing":"up"},{"id":"rodinEternalSpring1884MNR","x":460,"y":390,"facing":"right"},{"id":"renoirJuliaDaudetMNR","x":500,"y":380,"facing":"up"},{"id":"puvisHistory1866MNR","x":720,"y":390,"facing":"right"},{"id":"anonymousMountainMNR527","x":740,"y":450,"facing":"down"}]},{"zone":"0-11","doors":[{"x":300,"y":365,"facing":"up"}],"images":[{"key":"1467","id":"cezanneKettle","source":"https://www.musee-orsay.fr/fr/oeuvres/nature-morte-la-bouilloire-1467","x":369,"y":210,"w":224,"h":137},{"key":"10891","id":"cezanneRouvelMNR","source":"https://www.musee-orsay.fr/fr/oeuvres/tete-de-vieillard-le-pere-rouvel-bennecourt-10891","x":665,"y":208,"w":146,"h":138}],"points":[{"id":"cezanneKettle","x":500,"y":390,"facing":"up"},{"id":"cezanneRouvelMNR","x":740,"y":390,"facing":"up"}]},{"zone":"0-12","doors":[{"x":300,"y":365,"facing":"up"}],"images":[{"key":"707","id":"manetBalcony","source":"https://www.musee-orsay.fr/fr/oeuvres/le-balcon-707","x":461,"y":201,"w":160,"h":147},{"key":"975","id":"tissotTwoSisters1863","source":"https://www.musee-orsay.fr/fr/oeuvres/les-deux-soeurs-975","x":665,"y":208,"w":146,"h":138}],"points":[{"id":"manetBalcony","x":500,"y":390,"facing":"up"},{"id":"tissotTwoSisters1863","x":740,"y":390,"facing":"up"}]},{"zone":"0-13","doors":[{"x":300,"y":365,"facing":"up"}],"images":[{"key":"9998","id":"degasFamily","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-famille-9998","x":385,"y":207,"w":216,"h":139},{"key":"16722","id":"degasValernesMNR","source":"https://www.musee-orsay.fr/fr/oeuvres/evariste-de-valernes-16722","x":665,"y":208,"w":146,"h":138}],"points":[{"id":"degasFamily","x":500,"y":390,"facing":"up"},{"id":"degasValernesMNR","x":740,"y":390,"facing":"up"}]},{"zone":"0-14","doors":[{"x":700,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[{"key":"713","id":"manetZola","source":"https://www.musee-orsay.fr/fr/oeuvres/emile-zola-713","x":324,"y":210,"w":165,"h":132},{"key":"712","id":"manetOlympia1863","source":"https://www.musee-orsay.fr/fr/oeuvres/olympia-712","x":609,"y":214,"w":225,"h":124}],"points":[{"id":"manetZola","x":500,"y":390,"facing":"up"},{"id":"manetOlympia1863","x":740,"y":390,"facing":"up"}]},{"zone":"0-18","doors":[{"x":700,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[{"key":"904","id":"manetDejeuner1863","source":"https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-904","x":255,"y":215,"w":160,"h":126},{"key":"309","id":"morisotButterflies","source":"https://www.musee-orsay.fr/fr/oeuvres/chasse-aux-papillons-309","x":438,"y":214,"w":190,"h":130},{"key":"991","id":"manetMorisotFan1872","source":"https://www.musee-orsay.fr/fr/oeuvres/berthe-morisot-leventail-991","x":683,"y":201,"w":99,"h":143}],"points":[{"id":"manetDejeuner1863","x":300,"y":390,"facing":"up"},{"id":"morisotButterflies","x":500,"y":390,"facing":"up"},{"id":"manetMorisotFan1872","x":740,"y":390,"facing":"up"}]},{"zone":"0-seine-1","doors":[{"x":180,"y":440,"facing":"down"},{"x":1500,"y":365,"facing":"up"}],"images":[{"key":"16029","id":"weigeleChauchard1903","source":"https://www.musee-orsay.fr/fr/oeuvres/hippolyte-alfred-chauchard-16029","x":423,"y":201,"w":165,"h":132},{"key":"880","id":"corotCatalpa1869","source":"https://www.musee-orsay.fr/fr/oeuvres/le-catalpa-souvenirs-de-ville-davray-880","x":775,"y":202,"w":190,"h":129},{"key":"16983","id":"dupreOak1860","source":"https://www.musee-orsay.fr/fr/oeuvres/le-chene-16983","x":1050,"y":204,"w":170,"h":130},{"key":"337","id":"milletLittleShepherdess","source":"https://www.musee-orsay.fr/fr/oeuvres/la-petite-bergere-337","x":1310,"y":198,"w":101,"h":132},{"key":"10901","id":"rousseauStormPond1865","source":"https://www.musee-orsay.fr/fr/oeuvres/la-mare-ciel-orageux-10901","x":1600,"y":213,"w":145,"h":103},{"key":"20531","id":"diazWoodlandRoad1865","source":"https://www.musee-orsay.fr/fr/oeuvres/la-route-sous-bois-20531","x":2420,"y":209,"w":157,"h":114}],"points":[{"id":"weigeleChauchard1903","x":500,"y":390,"facing":"up"},{"id":"corotCatalpa1869","x":860,"y":390,"facing":"up"},{"id":"dupreOak1860","x":1120,"y":390,"facing":"up"},{"id":"milletLittleShepherdess","x":1360,"y":390,"facing":"up"},{"id":"rousseauStormPond1865","x":1680,"y":390,"facing":"up"},{"id":"diazWoodlandRoad1865","x":2500,"y":390,"facing":"up"}]},{"zone":"0-seine-2","doors":[{"x":900,"y":440,"facing":"down"},{"x":1900,"y":440,"facing":"down"},{"x":2600,"y":365,"facing":"up"}],"images":[{"key":"113","id":"carolusGlove1869","source":"https://www.musee-orsay.fr/fr/oeuvres/la-dame-au-gant-113","x":423,"y":201,"w":165,"h":132}],"points":[{"id":"carolusGlove1869","x":500,"y":390,"facing":"up"}]},{"zone":"0-paris","doors":[{"x":145,"y":440,"facing":"down"}],"images":[{"key":"9130","id":"navletParis1855","source":"https://www.musee-orsay.fr/fr/oeuvres/vue-generale-de-paris-prise-de-lobservatoire-en-ballon-9130","x":130,"y":267,"w":153,"h":60}],"points":[{"id":"navletParis1855","x":200,"y":390,"facing":"up"},{"id":"peduzziOperaModel","x":500,"y":390,"facing":"up"},{"id":"munierOperaQuarter1914","x":720,"y":390,"facing":"up"}]},{"zone":"0-sculpture","doors":[{"x":850,"y":440,"facing":"down"},{"x":1350,"y":440,"facing":"down"},{"x":1700,"y":440,"facing":"down"},{"x":2100,"y":440,"facing":"down"},{"x":2450,"y":440,"facing":"down"},{"x":2800,"y":440,"facing":"down"},{"x":3000,"y":440,"facing":"down"},{"x":1100,"y":365,"facing":"up"},{"x":1450,"y":365,"facing":"up"},{"x":1800,"y":365,"facing":"up"}],"images":[],"points":[{"id":"falguiereTarcisius","x":1060,"y":390,"facing":"up"},{"id":"bartholdiLiberty1889","x":1480,"y":390,"facing":"up"},{"id":"holzerGoTogether2026","x":1940,"y":390,"facing":"up"},{"id":"coutureRomans1847","x":2260,"y":390,"facing":"up"},{"id":"orsayNaveArchitecture","x":2700,"y":390,"facing":"up"}]},{"zone":"0-temp-i","doors":[{"x":180,"y":440,"facing":"down"},{"x":2910,"y":440,"facing":"down"}],"images":[],"points":[{"id":"cassattBanjo1894","x":1980,"y":390,"facing":"up"},{"id":"cassattMother1897","x":2760,"y":390,"facing":"up"}]},{"zone":"0-temp-ii","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"bartholdiVrContext2026","id":"bartholdiVrContext2026","source":"https://adherents-carte-blanche.musee-orsay.fr/une-statue-pour-la-liberte-expo-css5-museeorsay-pg51-ei1126255.html","x":450,"y":195,"w":110,"h":172}],"points":[{"id":"bartholdiVrContext2026","x":500,"y":390,"facing":"up"}]},{"zone":"2-core-c","doors":[{"x":500,"y":365,"facing":"up"},{"x":300,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"2-core-f","doors":[{"x":250,"y":440,"facing":"down"},{"x":430,"y":390,"facing":"up"},{"x":715,"y":390,"facing":"up"},{"x":185,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"2-pavilion-amont","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"8068","id":"vuillardClaudeBernheim1906","source":"https://www.musee-orsay.fr/fr/oeuvres/claude-bernheim-de-villers-8068","x":282,"y":227,"w":150,"h":150},{"key":"9090","id":"rousseauSnakeCharmer1907","source":"https://www.musee-orsay.fr/fr/oeuvres/la-charmeuse-de-serpents-9090","x":555,"y":225,"w":152,"h":152},{"key":"152410","id":"denisDoveScreenRight1896","source":"https://www.musee-orsay.fr/fr/oeuvres/paravent-aux-colombes-panneau-droit-152410","x":757,"y":293,"w":84,"h":84}],"points":[{"id":"vuillardClaudeBernheim1906","x":420,"y":390,"facing":"up"},{"id":"rousseauSnakeCharmer1907","x":620,"y":390,"facing":"up"},{"id":"denisDoveScreenRight1896","x":800,"y":390,"facing":"up"}]},{"zone":"2-tower-t","doors":[{"x":180,"y":440,"facing":"down"},{"x":710,"y":365,"facing":"up"}],"images":[{"key":"orsayTower2","id":"orsayTower2","source":"https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee","x":350,"y":210,"w":250,"h":156}],"points":[{"id":"orsayTower2","x":500,"y":390,"facing":"up"}]},{"zone":"2-50","doors":[{"x":180,"y":440,"facing":"down"}],"images":[],"points":[{"id":"danielDupuisExpo1889","x":360,"y":390,"facing":"up"},{"id":"yencesseViolet1900","x":680,"y":390,"facing":"up"}]},{"zone":"2-51","doors":[{"x":700,"y":365,"facing":"up"},{"x":550,"y":365,"facing":"up"}],"images":[],"points":[{"id":"fritelPoetry1900","x":500,"y":390,"facing":"up"},{"id":"fritelApollo1900","x":680,"y":390,"facing":"up"}]},{"zone":"2-core-d","doors":[{"x":180,"y":440,"facing":"down"},{"x":500,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"2-restaurant","doors":[],"images":[],"points":[{"id":"restaurantArchitecture","x":500,"y":390,"facing":"up"}]},{"zone":"2-55","doors":[{"x":700,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[{"key":"6300","id":"dalouProneSketch1883","source":"https://www.musee-orsay.fr/en/artworks/homme-couche-sur-le-ventre-6300","x":291,"y":271,"w":98,"h":98},{"key":"141","id":"cormonCain1880","source":"https://www.musee-orsay.fr/fr/oeuvres/cain-141","x":434,"y":227,"w":142,"h":142},{"key":"8002","id":"holzerWarHistory55","source":"https://www.musee-orsay.fr/fr/oeuvres/la-guerre-8002","x":636,"y":261,"w":108,"h":108},{"key":"5029","id":"cabet1871","source":"https://www.musee-orsay.fr/en/artworks/mil-huit-cent-soixante-et-onze-5029","x":790,"y":256,"w":54,"h":54}],"points":[{"id":"dalouProneSketch1883","x":340,"y":390,"facing":"up"},{"id":"cormonCain1880","x":500,"y":390,"facing":"up"},{"id":"holzerWarHistory55","x":680,"y":390,"facing":"up"},{"id":"cabet1871","x":800,"y":390,"facing":"up"}]},{"zone":"2-56","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"6289","id":"dalouForgeron1886","source":"https://www.musee-orsay.fr/fr/oeuvres/forgeron-6289","x":260,"y":259,"w":110,"h":110},{"key":"15334","id":"hoetgerHumanMachine1902","source":"https://www.musee-orsay.fr/fr/oeuvres/machine-humaine-15334","x":429,"y":217,"w":152,"h":152},{"key":"68130","id":"dalouChatimentsRelief","source":"https://www.musee-orsay.fr/fr/oeuvres/les-chatiments-ndeg-3-68130","x":635,"y":259,"w":110,"h":110}],"points":[{"id":"dalouForgeron1886","x":300,"y":390,"facing":"up"},{"id":"hoetgerHumanMachine1902","x":500,"y":390,"facing":"up"},{"id":"dalouChatimentsRelief","x":680,"y":390,"facing":"up"}]},{"zone":"2-57","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"54","id":"bashkirtseffMeeting1884","source":"https://www.musee-orsay.fr/fr/oeuvres/un-meeting-54","x":265,"y":442,"w":90,"h":90},{"key":"holzerArchiveVoices","id":"holzerArchiveVoices","source":"https://www.musee-orsay.fr/en/program/whats-on/exhibitions/jenny-holzer-jai-vu","x":447,"y":243,"w":116,"h":116},{"key":"9246","id":"devambezCharge1902Archive","source":"https://www.musee-orsay.fr/fr/oeuvres/la-charge-9246","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"bashkirtseffMeeting1884","x":360,"y":390,"facing":"left"},{"id":"holzerArchiveVoices","x":500,"y":390,"facing":"up"},{"id":"devambezCharge1902Archive","x":680,"y":390,"facing":"right"}]},{"zone":"2-58","doors":[{"x":700,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[{"key":"9174","id":"bastienLepageHaymaking1877","source":"https://www.musee-orsay.fr/en/artworks/les-foins-9174","x":618,"y":225,"w":144,"h":144}],"points":[{"id":"bastienLepageHaymaking1877","x":500,"y":390,"facing":"up"},{"id":"lhermitteHarvestPay1882","x":680,"y":390,"facing":"up"}]},{"zone":"2-59","doors":[{"x":700,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[{"key":"4948","id":"bartholomeCryingGirl1894","source":"https://www.musee-orsay.fr/fr/oeuvres/petite-fille-pleurant-4948","x":429,"y":217,"w":152,"h":152},{"key":"1070","id":"moreauJason1865","source":"https://www.musee-orsay.fr/fr/oeuvres/jason-1070","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"bartholomeCryingGirl1894","x":500,"y":390,"facing":"up"},{"id":"moreauJason1865","x":680,"y":390,"facing":"right"}]},{"zone":"2-60","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"25604","id":"blancheProust1892","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-marcel-proust-25604","x":271,"y":241,"w":128,"h":128},{"key":"holzerStoneAndLight","id":"holzerStoneAndLight","source":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-10/Brochure%20Expo-Holzer_web_1.pdf","x":612,"y":213,"w":146,"h":146}],"points":[{"id":"blancheProust1892","x":320,"y":390,"facing":"up"},{"id":"holzerStoneAndLight","x":680,"y":390,"facing":"up"}]},{"zone":"2-61","doors":[{"x":180,"y":440,"facing":"down"},{"x":780,"y":365,"facing":"up"}],"images":[{"key":"98135","id":"vanDeVeldeChair","source":"https://www.musee-orsay.fr/fr/oeuvres/fauteuil-98135","x":436,"y":231,"w":138,"h":138},{"key":"271395","id":"danethanAquarelles1888","source":"https://www.musee-orsay.fr/fr/oeuvres/les-aquarelles-271395","x":255,"y":243,"w":126,"h":126}],"points":[{"id":"danethanAquarelles1888","x":320,"y":390,"facing":"up"},{"id":"vanDeVeldeChair","x":500,"y":390,"facing":"up"},{"id":"hortaAubecqEnsemble1904","x":680,"y":390,"facing":"right"}]},{"zone":"2-62","doors":[{"x":780,"y":440,"facing":"down"}],"images":[{"key":"5195","id":"bugattiWalkingPanther1904","source":"https://www.musee-orsay.fr/fr/oeuvres/panthere-marchant-5195","x":421.5,"y":202,"w":167,"h":167},{"key":"15601","id":"pomponDuck1911","source":"https://www.musee-orsay.fr/fr/oeuvres/canard-15601","x":625,"y":239,"w":130,"h":130}],"points":[{"id":"bugattiWalkingPanther1904","x":500,"y":390,"facing":"up"},{"id":"pomponDuck1911","x":680,"y":390,"facing":"up"}]},{"zone":"2-63","doors":[{"x":780,"y":440,"facing":"down"}],"images":[{"key":"1735","id":"galleSuchANight","source":"https://www.musee-orsay.fr/fr/oeuvres/par-une-telle-nuit-1735","x":434,"y":227,"w":142,"h":142},{"key":"3337","id":"galleDragonflyCabinet1904","source":"https://www.musee-orsay.fr/fr/oeuvres/vitrine-aux-libellules-3337","x":636,"y":261,"w":108,"h":108}],"points":[{"id":"galleSuchANight","x":500,"y":390,"facing":"up"},{"id":"galleDragonflyCabinet1904","x":680,"y":390,"facing":"up"}]},{"zone":"2-64","doors":[{"x":180,"y":440,"facing":"down"},{"x":780,"y":365,"facing":"up"}],"images":[{"key":"12088","id":"majorelleWaterlilyLamp","source":"https://www.musee-orsay.fr/fr/oeuvres/nenuphar-12088","x":434,"y":227,"w":142,"h":142},{"key":"19235","id":"guimardStainedGlass1897","source":"https://www.musee-orsay.fr/fr/oeuvres/vitrail-19235","x":620,"y":281,"w":88,"h":88}],"points":[{"id":"majorelleWaterlilyLamp","x":500,"y":390,"facing":"up"},{"id":"guimardStainedGlass1897","x":680,"y":390,"facing":"up"}]},{"zone":"2-65","doors":[{"x":180,"y":440,"facing":"down"},{"x":780,"y":365,"facing":"up"}],"images":[{"key":"153349","id":"bugattiDrageoir1910","source":"https://www.musee-orsay.fr/fr/oeuvres/drageoir-153349","x":266,"y":265,"w":104,"h":104},{"key":"3357","id":"carriesGrenouillard","source":"https://www.musee-orsay.fr/fr/oeuvres/le-grenouillard-3357","x":438,"y":235,"w":134,"h":134}],"points":[{"id":"bugattiDrageoir1910","x":320,"y":390,"facing":"up"},{"id":"carriesGrenouillard","x":500,"y":390,"facing":"up"},{"id":"damptKnightFireplace1906","x":680,"y":390,"facing":"right"}]},{"zone":"2-66","doors":[{"x":780,"y":440,"facing":"down"}],"images":[{"key":"121974","id":"lachenalMistletoeSaucer","source":"https://www.musee-orsay.fr/fr/oeuvres/soucoupe-service-gui-121974","x":433,"y":215,"w":144,"h":144},{"key":"19114","id":"charpentierDiningRoom1901","source":"https://www.musee-orsay.fr/fr/oeuvres/boiserie-de-salle-manger-19114","x":626,"y":231,"w":128,"h":128}],"points":[{"id":"lachenalMistletoeSaucer","x":500,"y":390,"facing":"up"},{"id":"charpentierDiningRoom1901","x":680,"y":390,"facing":"up"}]},{"zone":"2-west-south-connector","doors":[{"x":480,"y":440,"facing":"down"},{"x":1500,"y":440,"facing":"down"},{"x":2600,"y":440,"facing":"down"}],"images":[],"points":[{"id":"orsayMiddleTerraceView","x":2020,"y":390,"facing":"up"}]},{"zone":"2-west-connector","doors":[{"x":500,"y":365,"facing":"up"},{"x":1400,"y":365,"facing":"up"},{"x":2300,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"2-terrace-rodin","doors":[{"x":1250,"y":440,"facing":"down"},{"x":500,"y":365,"facing":"up"}],"images":[{"key":"15645","id":"rodinGatesOfHell","source":"https://www.musee-orsay.fr/fr/oeuvres/porte-de-lenfer-15645","x":908,"y":173,"w":125,"h":187},{"key":"15630","id":"rodinMinotaur1885","source":"https://www.musee-orsay.fr/fr/oeuvres/minotaure-15630","x":1191,"y":212,"w":104,"h":106}],"points":[{"id":"rodinGatesOfHell","x":980,"y":390,"facing":"up"},{"id":"rodinMinotaur1885","x":1240,"y":390,"facing":"up"}]},{"zone":"2-terrace-1870","doors":[{"x":1200,"y":365,"facing":"up"}],"images":[{"key":"2016","id":"barriasNature1899","source":"https://www.musee-orsay.fr/fr/oeuvres/la-nature-se-devoilant-2016","x":1484,"y":248,"w":132,"h":132}],"points":[{"id":"barriasNature1899","x":1540,"y":390,"facing":"up"}]},{"zone":"2-terrace-1880","doors":[{"x":1224,"y":335,"facing":"down"}],"images":[{"key":"15496","id":"pomponPolarBear","source":"https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-15496","x":1361,"y":281,"w":78,"h":78}],"points":[{"id":"pomponPolarBear","x":1400,"y":315,"facing":"up"}]},{"zone":"2-67","doors":[],"images":[{"key":"8046","id":"cezanneAuvers","source":"https://www.musee-orsay.fr/fr/oeuvres/route-de-village-auvers-8046","x":163,"y":275,"w":94,"h":94},{"key":"370","id":"pissarroEnnery","source":"https://www.musee-orsay.fr/fr/oeuvres/route-dennery-370","x":288,"y":275,"w":94,"h":94},{"key":"8055","id":"renoirGladioli","source":"https://www.musee-orsay.fr/fr/oeuvres/glaieuls-8055","x":413,"y":275,"w":94,"h":94},{"key":"109909","id":"vuillardSalon","source":"https://www.musee-orsay.fr/fr/oeuvres/le-salon-aux-trois-lampes-rue-saint-florentin-109909","x":538,"y":275,"w":94,"h":94},{"key":"10872","id":"derainBridge","source":"https://www.musee-orsay.fr/fr/oeuvres/pont-de-charing-cross-10872","x":663,"y":275,"w":94,"h":94}],"points":[{"id":"cezanneAuvers","x":200,"y":390,"facing":"up"},{"id":"pissarroEnnery","x":340,"y":390,"facing":"up"},{"id":"renoirGladioli","x":460,"y":390,"facing":"up"},{"id":"vuillardSalon","x":580,"y":390,"facing":"up"},{"id":"derainBridge","x":700,"y":390,"facing":"up"}]},{"zone":"2-sculpture-connector","doors":[{"x":300,"y":440,"facing":"down"},{"x":680,"y":440,"facing":"down"},{"x":900,"y":440,"facing":"down"},{"x":1130,"y":440,"facing":"down"},{"x":1600,"y":440,"facing":"down"},{"x":2070,"y":440,"facing":"down"},{"x":1224,"y":365,"facing":"up"}],"images":[{"key":"15496","id":"pomponPolarBear","source":"https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-15496","x":1361,"y":281,"w":78,"h":78}],"points":[]},{"zone":"2-68","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"10906","id":"lautrecSeule","source":"https://www.musee-orsay.fr/fr/oeuvres/seule-10906","x":421.5,"y":202,"w":167,"h":167},{"key":"7998","id":"lautrecJaneAvril1892","source":"https://www.musee-orsay.fr/fr/oeuvres/jane-avril-dansant-7998","x":246,"y":287,"w":82,"h":82},{"key":"704","id":"lautrecLeLit1892","source":"https://www.musee-orsay.fr/fr/oeuvres/le-lit-704","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"lautrecJaneAvril1892","x":260,"y":390,"facing":"up"},{"id":"lautrecSeule","x":500,"y":390,"facing":"up"},{"id":"lautrecLeLit1892","x":680,"y":390,"facing":"right"}]},{"zone":"2-69a","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"78756","id":"marvilleVercingetorix1865","source":"https://www.musee-orsay.fr/fr/oeuvres/le-vercingetorix-daime-millet-expose-au-salon-de-1865-78756","x":268,"y":257,"w":102,"h":102},{"key":"bartholdiLibertyRoute","id":"bartholdiLibertyRoute","source":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde","x":457,"y":273,"w":96,"h":96},{"key":"ferniqueAssembly1884","id":"ferniqueAssembly1884","source":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde","x":622,"y":223,"w":136,"h":136}],"points":[{"id":"marvilleVercingetorix1865","x":320,"y":390,"facing":"up"},{"id":"bartholdiLibertyRoute","x":500,"y":390,"facing":"up"},{"id":"ferniqueAssembly1884","x":680,"y":390,"facing":"up"}]},{"zone":"2-69b","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"271246","id":"soitouxRepublic1850","source":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-271246","x":268,"y":257,"w":102,"h":102},{"key":"112483","id":"flamantMonduitWorkshop1876","source":"https://www.musee-orsay.fr/fr/oeuvres/vue-interieure-des-ateliers-monduit-lors-de-la-realisation-de-la-liberte-eclairant-le-monde-112483","x":432,"y":213,"w":146,"h":146},{"key":"5983","id":"clesingerRepublic1878","source":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-5983","x":638,"y":255,"w":104,"h":104}],"points":[{"id":"soitouxRepublic1850","x":320,"y":390,"facing":"up"},{"id":"flamantMonduitWorkshop1876","x":500,"y":390,"facing":"up"},{"id":"clesingerRepublic1878","x":680,"y":390,"facing":"up"}]},{"zone":"2-70","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"160","id":"denisMuses","source":"https://www.musee-orsay.fr/fr/oeuvres/les-muses-160","x":421.5,"y":202,"w":167,"h":167},{"key":"8019","id":"bonnardWhiteCat1894","source":"https://www.musee-orsay.fr/fr/oeuvres/le-chat-blanc-8019","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"denisMuses","x":500,"y":390,"facing":"up"},{"id":"bonnardWhiteCat1894","x":680,"y":390,"facing":"right"}]},{"zone":"2-71","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"174095","id":"bonnardAlley","source":"https://www.musee-orsay.fr/fr/oeuvres/lallee-darbres-174095","x":421.5,"y":202,"w":167,"h":167},{"key":"174032","id":"bonnardPlaceClichy1894","source":"https://www.musee-orsay.fr/fr/oeuvres/place-clichy-174032","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"bonnardAlley","x":500,"y":390,"facing":"up"},{"id":"bonnardPlaceClichy1894","x":680,"y":390,"facing":"right"}]},{"zone":"2-72","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"8021","id":"bonnardCrepuscule","source":"https://www.musee-orsay.fr/fr/oeuvres/crepuscule-8021","x":421.5,"y":202,"w":167,"h":167},{"key":"8022","id":"bonnardWomanCat1891","source":"https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-femme-assise-au-chat-8022","x":710,"y":310,"w":90,"h":90}],"points":[{"id":"bonnardCrepuscule","x":500,"y":390,"facing":"up"},{"id":"bonnardWomanCat1891","x":680,"y":390,"facing":"right"}]},{"zone":"3-core-f","doors":[{"x":430,"y":390,"facing":"up"},{"x":715,"y":390,"facing":"up"},{"x":185,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"3-art-nouveau","doors":[],"images":[{"key":"9262","id":"masekLibuse","source":"https://www.musee-orsay.fr/fr/oeuvres/la-prophetesse-libuse-9262","x":300,"y":221,"w":90,"h":111},{"key":"122053","id":"kastnerChair1899","source":"https://www.musee-orsay.fr/fr/oeuvres/chaise-122053","x":425,"y":221,"w":120,"h":111},{"key":"9267","id":"stuckWildHunt1899","source":"https://www.musee-orsay.fr/fr/oeuvres/la-chasse-sauvage-9267","x":615,"y":221,"w":120,"h":111}],"points":[{"id":"masekLibuse","x":360,"y":390,"facing":"up"},{"id":"kastnerChair1899","x":500,"y":390,"facing":"up"},{"id":"stuckWildHunt1899","x":760,"y":390,"facing":"up"}]},{"zone":"4-core-f","doors":[{"x":430,"y":390,"facing":"up"},{"x":715,"y":390,"facing":"up"},{"x":185,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"4-art-nouveau","doors":[],"images":[{"key":"12082","id":"loosChair1898","source":"https://www.musee-orsay.fr/fr/oeuvres/chaise-12082","x":341,"y":221,"w":120,"h":111},{"key":"3609","id":"mackmurdoChair1886","source":"https://www.musee-orsay.fr/fr/oeuvres/chaise-3609","x":615,"y":221,"w":120,"h":111}],"points":[{"id":"loosChair1898","x":500,"y":390,"facing":"up"},{"id":"mackmurdoChair1886","x":760,"y":390,"facing":"up"}]},{"zone":"5-core-f","doors":[{"x":430,"y":390,"facing":"up"},{"x":715,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"5-tower-t","doors":[{"x":180,"y":440,"facing":"down"},{"x":710,"y":365,"facing":"up"}],"images":[{"key":"orsayTower5","id":"orsayTower5","source":"https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee","x":350,"y":210,"w":250,"h":156}],"points":[{"id":"orsayTower5","x":500,"y":390,"facing":"up"}]},{"zone":"5-28","doors":[{"x":500,"y":365,"facing":"up"}],"images":[],"points":[{"id":"room28ClockArchitecture","x":160,"y":380,"facing":"up"},{"id":"gervex1885jury","x":360,"y":390,"facing":"up"}]},{"zone":"5-29","doors":[],"images":[{"key":"1010","id":"monet1873poppies","source":"https://www.musee-orsay.fr/fr/oeuvres/coquelicots-1010","x":225,"y":201,"w":150,"h":116},{"key":"807","id":"monetGardenWomen1866","source":"https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-807","x":64,"y":213,"w":118,"h":104},{"key":"715","id":"monetMagpie1869","source":"https://www.musee-orsay.fr/fr/oeuvres/la-pie-715","x":397,"y":201,"w":127,"h":116}],"points":[{"id":"monetGardenWomen1866","x":140,"y":390,"facing":"left"},{"id":"monet1873poppies","x":320,"y":390,"facing":"up"},{"id":"monetMagpie1869","x":480,"y":390,"facing":"up"}]},{"zone":"5-30","doors":[],"images":[{"key":"1092","id":"monet1872basin","source":"https://www.musee-orsay.fr/fr/oeuvres/le-bassin-dargenteuil-1092","x":253,"y":201,"w":165,"h":116},{"key":"1099","id":"monetArgenteuilRegatta1874","source":"https://www.musee-orsay.fr/fr/oeuvres/les-barques-regates-argenteuil-1099","x":452,"y":209,"w":150,"h":106}],"points":[{"id":"monet1872basin","x":360,"y":390,"facing":"up"},{"id":"monetArgenteuilRegatta1874","x":520,"y":390,"facing":"up"}]},{"zone":"5-31","doors":[],"images":[{"key":"1147","id":"degas1876cafe","source":"https://www.musee-orsay.fr/fr/oeuvres/dans-un-cafe-1147","x":218,"y":201,"w":165,"h":116},{"key":"265643","id":"caillebotteBoat1877","source":"https://www.musee-orsay.fr/fr/oeuvres/partie-de-bateau-265643","x":65,"y":202,"w":118,"h":117},{"key":"1151","id":"degasDanceClass1873","source":"https://www.musee-orsay.fr/fr/oeuvres/la-classe-de-danse-1151","x":437,"y":202,"w":118,"h":117}],"points":[{"id":"caillebotteBoat1877","x":120,"y":390,"facing":"up"},{"id":"degas1876cafe","x":320,"y":390,"facing":"up"},{"id":"degasDanceClass1873","x":480,"y":390,"facing":"up"}]},{"zone":"5-32","doors":[],"images":[{"key":"1297","id":"monet1874bridge","source":"https://www.musee-orsay.fr/fr/oeuvres/le-pont-dargenteuil-1297","x":458,"y":201,"w":165,"h":116},{"key":"1304","id":"guillauminValhubert1880","source":"https://www.musee-orsay.fr/fr/oeuvres/la-place-valhubert-1304","x":254,"y":201,"w":165,"h":116},{"key":"1291","id":"monetCamilleDeathbed1879","source":"https://www.musee-orsay.fr/fr/oeuvres/camille-sur-son-lit-de-mort-1291","x":680,"y":201,"w":110,"h":118}],"points":[{"id":"guillauminValhubert1880","x":320,"y":390,"facing":"up"},{"id":"monet1874bridge","x":580,"y":390,"facing":"up"},{"id":"monetCamilleDeathbed1879","x":740,"y":390,"facing":"up"}]},{"zone":"5-33","doors":[],"images":[{"key":"279524","id":"bracquemond1878","source":"https://www.musee-orsay.fr/fr/oeuvres/etude-pour-les-muses-des-arts-279524","x":317,"y":211,"w":122,"h":105},{"key":"272533","id":"bracquemondParabereTureen1892","source":"https://www.musee-orsay.fr/fr/oeuvres/dessin-preparatoire-pour-une-soupiere-service-parabere-272533","x":79,"y":216,"w":94,"h":94}],"points":[{"id":"bracquemondParabereTureen1892","x":100,"y":390,"facing":"up"},{"id":"bracquemond1878","x":260,"y":390,"facing":"up"}]},{"zone":"5-34","doors":[],"images":[{"key":"1182","id":"monet1886","source":"https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-gauche-1182","x":300,"y":201,"w":165,"h":116},{"key":"1183","id":"monetUmbrellaRight1886","source":"https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-droite-1183","x":127,"y":201,"w":140,"h":116}],"points":[{"id":"monetUmbrellaRight1886","x":200,"y":390,"facing":"up"},{"id":"monet1886","x":360,"y":390,"facing":"up"}]},{"zone":"5-35","doors":[],"images":[{"key":"78695","id":"renoir1907","source":"https://www.musee-orsay.fr/fr/oeuvres/grand-nu-78695","x":250,"y":213,"w":150,"h":138},{"key":"266458","id":"monetDieppe1897","source":"https://www.musee-orsay.fr/fr/oeuvres/sur-la-falaise-de-dieppe-266458","x":91,"y":213,"w":137,"h":138},{"key":"1286","id":"monetRouenPortal1892","source":"https://www.musee-orsay.fr/fr/oeuvres/la-cathedrale-de-rouen-le-portail-vu-de-face-1286","x":430,"y":213,"w":70,"h":138}],"points":[{"id":"monetDieppe1897","x":160,"y":390,"facing":"up"},{"id":"renoir1907","x":320,"y":390,"facing":"up"},{"id":"monetRouenPortal1892","x":460,"y":390,"facing":"up"}]},{"zone":"5-36","doors":[],"images":[{"key":"741","id":"fritillaries","source":"https://www.musee-orsay.fr/fr/oeuvres/fritillaires-couronne-imperiale-dans-un-vase-de-cuivre-741","x":731,"y":201,"w":118,"h":102},{"key":"742","id":"italian","source":"https://www.musee-orsay.fr/fr/oeuvres/litalienne-742","x":981,"y":201,"w":118,"h":102},{"key":"14057","id":"self1887","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-14057","x":1231,"y":201,"w":118,"h":102},{"key":"744","id":"eugene","source":"https://www.musee-orsay.fr/fr/oeuvres/eugene-boch-744","x":1481,"y":201,"w":118,"h":102},{"key":"14058","id":"arlesienne","source":"https://www.musee-orsay.fr/fr/oeuvres/larlesienne-14058","x":577.5,"y":213,"w":65,"h":72},{"key":"78696","id":"night","source":"https://www.musee-orsay.fr/fr/oeuvres/la-nuit-etoilee-78696","x":577.5,"y":352,"w":65,"h":72},{"key":"746","id":"bedroom","source":"https://www.musee-orsay.fr/fr/oeuvres/la-chambre-de-van-gogh-arles-746","x":1772.5,"y":213,"w":65,"h":72},{"key":"747","id":"self1889","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-747","x":1772.5,"y":352,"w":65,"h":72},{"key":"750","id":"siesta","source":"https://www.musee-orsay.fr/fr/oeuvres/la-meridienne-750","x":738.5,"y":519,"w":103,"h":49},{"key":"755","id":"church","source":"https://www.musee-orsay.fr/fr/oeuvres/leglise-dauvers-sur-oise-vue-du-chevet-755","x":988.5,"y":519,"w":103,"h":49},{"key":"751","id":"gachet","source":"https://www.musee-orsay.fr/fr/oeuvres/le-docteur-paul-gachet-751","x":1238.5,"y":519,"w":103,"h":49},{"key":"754","id":"cottages","source":"https://www.musee-orsay.fr/fr/oeuvres/chaumes-de-cordeville-auvers-sur-oise-754","x":1488.5,"y":519,"w":103,"h":49},{"key":"753","id":"roses","source":"https://www.musee-orsay.fr/fr/oeuvres/roses-et-anemones-753","x":1621,"y":201,"w":118,"h":102}],"points":[{"id":"arlesienne","x":670,"y":360,"facing":"left"},{"id":"night","x":670,"y":430,"facing":"left"},{"id":"fritillaries","x":790,"y":355,"facing":"up"},{"id":"siesta","x":790,"y":430,"facing":"down"},{"id":"italian","x":1040,"y":355,"facing":"up"},{"id":"church","x":1040,"y":430,"facing":"down"},{"id":"self1887","x":1290,"y":355,"facing":"up"},{"id":"gachet","x":1290,"y":430,"facing":"down"},{"id":"eugene","x":1540,"y":355,"facing":"up"},{"id":"cottages","x":1540,"y":430,"facing":"down"},{"id":"roses","x":1680,"y":355,"facing":"up"},{"id":"bedroom","x":1750,"y":360,"facing":"right"},{"id":"self1889","x":1750,"y":430,"facing":"right"}]},{"zone":"5-37","doors":[],"images":[{"key":"1144","id":"degasBlue","source":"https://www.musee-orsay.fr/fr/oeuvres/danseuses-bleues-1144","x":2000,"y":204,"w":108,"h":132},{"key":"1170","id":"renoirGabrielle","source":"https://www.musee-orsay.fr/fr/oeuvres/gabrielle-la-rose-1170","x":2132,"y":204,"w":100,"h":132},{"key":"303","id":"morisotHydrangea","source":"https://www.musee-orsay.fr/fr/oeuvres/lhortensia-303","x":2255,"y":204,"w":108,"h":132}],"points":[{"id":"degasBlue","x":2060,"y":390,"facing":"up"},{"id":"renoirGabrielle","x":2160,"y":390,"facing":"up"},{"id":"morisotHydrangea","x":2280,"y":390,"facing":"up"}]},{"zone":"5-cachin-entry","doors":[{"x":300,"y":440,"facing":"down"},{"x":800,"y":440,"facing":"down"},{"x":300,"y":365,"facing":"up"},{"x":800,"y":365,"facing":"up"},{"x":70,"y":365,"facing":"up"},{"x":1050,"y":365,"facing":"up"},{"x":1190,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"5-38","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"537","id":"seurat1887","source":"https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-dos-537","x":430,"y":210,"w":145,"h":132},{"key":"153","id":"crossIrmaClare1891","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-madame-henri-edmond-cross-153","x":265,"y":214,"w":90,"h":125},{"key":"542","id":"seuratCircus1891","source":"https://www.musee-orsay.fr/fr/oeuvres/le-cirque-542","x":685,"y":213,"w":110,"h":112}],"points":[{"id":"crossIrmaClare1891","x":260,"y":390,"facing":"left"},{"id":"seurat1887","x":500,"y":390,"facing":"up"},{"id":"seuratCircus1891","x":720,"y":390,"facing":"right"}]},{"zone":"5-core-d","doors":[{"x":180,"y":440,"facing":"down"},{"x":500,"y":390,"facing":"up"}],"images":[],"points":[]},{"zone":"5-39","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"25640","id":"signac1893","source":"https://www.musee-orsay.fr/fr/oeuvres/femme-lombrelle-25640","x":430,"y":210,"w":145,"h":132},{"key":"669","id":"lucePileDrivers1902","source":"https://www.musee-orsay.fr/fr/oeuvres/les-batteurs-de-pieux-669","x":210,"y":210,"w":165,"h":132}],"points":[{"id":"lucePileDrivers1902","x":280,"y":390,"facing":"up"},{"id":"signac1893","x":500,"y":390,"facing":"up"}]},{"zone":"5-40","doors":[{"x":180,"y":440,"facing":"down"}],"images":[{"key":"150","id":"cross1908cypresses","source":"https://www.musee-orsay.fr/fr/oeuvres/les-cypres-cagnes-150","x":405,"y":210,"w":190,"h":132},{"key":"279803","id":"selmersheimRascasse1914","source":"https://www.musee-orsay.fr/fr/oeuvres/rascasse-et-citrons-279803","x":638,"y":210,"w":165,"h":132},{"key":"271327","id":"laRochefoucauldEm1900","source":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-monsieur-e-m-1900-271327","x":752,"y":427,"w":95,"h":105}],"points":[{"id":"cross1908cypresses","x":500,"y":390,"facing":"up"},{"id":"selmersheimRascasse1914","x":740,"y":390,"facing":"up"},{"id":"laRochefoucauldEm1900","x":680,"y":450,"facing":"right"}]},{"zone":"5-41","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"denis1903imitation","id":"denis1903imitation","source":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne","x":430,"y":201,"w":155,"h":109},{"key":"denis1903imitationLight","id":"denis1903imitationLight","source":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne","x":660,"y":201,"w":130,"h":109}],"points":[{"id":"denis1903imitation","x":500,"y":390,"facing":"up"},{"id":"denis1903imitationLight","x":720,"y":390,"facing":"up"}]},{"zone":"5-42","doors":[{"x":180,"y":365,"facing":"up"}],"images":[],"points":[{"id":"signac1892wellArchive","x":500,"y":390,"facing":"up"}]},{"zone":"5-43","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"8028","id":"serusier1888talisman","source":"https://www.musee-orsay.fr/fr/oeuvres/le-talisman-paysage-au-bois-damour-8028","x":420,"y":218,"w":170,"h":88}],"points":[{"id":"serusier1888talisman","x":500,"y":390,"facing":"up"}]},{"zone":"5-44","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"8004","id":"gauguin1898whitehorse","source":"https://www.musee-orsay.fr/fr/oeuvres/le-cheval-blanc-8004","x":420,"y":201,"w":170,"h":109}],"points":[{"id":"gauguin1898whitehorse","x":500,"y":390,"facing":"up"}]},{"zone":"5-45","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"25629","id":"redon1901frieze","source":"https://www.musee-orsay.fr/fr/oeuvres/frise-de-fleurs-marguerite-rose-25629","x":440,"y":205,"w":130,"h":160}],"points":[{"id":"redon1901frieze","x":500,"y":390,"facing":"up"}]},{"zone":"5-46","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"123437","id":"zolaShadow1886","source":"https://www.musee-orsay.fr/fr/oeuvres/emile-zola-1840-1902-romancier-123437","x":252,"y":208,"w":90,"h":125}],"points":[{"id":"zolaShadow1886","x":260,"y":390,"facing":"up"},{"id":"rivierechatnoir1887","x":500,"y":390,"facing":"up"},{"id":"salisShadow1886","x":680,"y":390,"facing":"up"}]},{"zone":"5-47","doors":[{"x":180,"y":365,"facing":"up"}],"images":[{"key":"123577","id":"caranDrums","source":"https://www.musee-orsay.fr/fr/oeuvres/tambours-montant-lassaut-123577","x":406,"y":214,"w":190,"h":126},{"key":"123478","id":"caranHorseMurat","source":"https://www.musee-orsay.fr/fr/oeuvres/figure-cheval-murat-123478","x":670,"y":214,"w":125,"h":126}],"points":[{"id":"caranDrums","x":500,"y":390,"facing":"up"},{"id":"caranHorseMurat","x":740,"y":390,"facing":"up"}]},{"zone":"5-core-c","doors":[],"images":[],"points":[]},{"zone":"5-cafe","doors":[{"x":3070,"y":440,"facing":"down"},{"x":2580,"y":365,"facing":"up"}],"images":[],"points":[{"id":"campanaClockArchitecture","x":2960,"y":390,"facing":"up"}]},{"zone":"5-terrace","doors":[{"x":810,"y":440,"facing":"down"},{"x":180,"y":365,"facing":"up"}],"images":[],"points":[]},{"zone":"5-cafe-west","doors":[{"x":260,"y":440,"facing":"down"}],"images":[],"points":[]},{"zone":"5-cachin","doors":[{"x":1550,"y":440,"facing":"down"},{"x":1800,"y":440,"facing":"down"},{"x":2150,"y":440,"facing":"down"},{"x":2450,"y":440,"facing":"down"},{"x":2750,"y":440,"facing":"down"},{"x":3000,"y":440,"facing":"down"},{"x":1270,"y":440,"facing":"down"}],"images":[],"points":[]}];

;
// orsay-gallery-display.js
// Connect the existing room corpus to walking, without upgrading catalogue locations
// into measured wall positions. Original paintings and circulation anchors stay intact.
(() => {
  const collection=window.ORSAY_COLLECTION_UI;
  if(!collection)return;
  const key=work=>collection.sourceKey(work);
  const baseline=new Map((window.ORSAY_EXISTING_DISPLAY_LAYOUT||[]).map(item=>[item.zone,item]));
  const cache=new Map();
  // Curated digital placements use spare rear-wall space without another row
  // in the cutaway or any assertion about the original hang.
  const studyPlacements={
    '0-14':{
      'completion-709':{x:550,y:375,facing:'up',drawX:512,drawY:212,w:76,h:127,wall:'back',radius:32},
      'completion-9990':{x:78,y:370,facing:'up',drawX:44,drawY:222,w:68,h:105,wall:'back',radius:34}
    },
    '2-71':{
      'collection-174109':{x:366,y:375,facing:'up',drawX:328,drawY:221,w:76,h:107,wall:'back',radius:34,captionWidth:108},
      'collection-174096':{x:650,y:375,facing:'up',drawX:614,drawY:222,w:72,h:105,wall:'back',radius:34,captionWidth:92,captionTitle:'白衣逆光'}
    }
  };
  const relocated=new Set(['hortaAubecqEnsemble1904','damptKnightFireplace1906','gervex1885jury','fritelPoetry1900','fritelApollo1900']);
  const escape=value=>String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sourceId=work=>String(work.source||'').match(/\/(?:oeuvres|artworks)\/[^/?#]+-(\d+)/)?.[1];
  const sculptureIds=new Set(['16058','4813','15496','15567','15564','15645','6300','5029','16029']);
  const isSculpture=(work,zone)=>outlines.has(work.id)||work.objectType==='sculpture'||sculptureIds.has(sourceId(work))||/terrace-(?:1870|1880|rodin)/.test(zone)&&!['89351','9493'].includes(sourceId(work));
  function bounds(zone){
    if(zone==='5-35')return [54,510];
    if(zone==='5-36')return [530,1890];
    if(zone==='5-37')return [1910,2400];
    if(zone==='0-sculpture')return [640,W-80];
    if(zone==='0-aisle')return [54,590];
    if(zone==='5-cachin')return [CACHIN_BEND_X+90,WING_W-90];
    return [player.zone==='seine2'?200:64,navigationSceneWidth()-74];
  }
  function standable(zone,x,y){
    const previous=player.zone;
    try{if(zone==='2-terrace-1880')player.zone='terrace1880';return canMove(x,y)}finally{player.zone=previous}
  }
  // Capacity belongs to the room, not to the number of catalogue records.
  // Keep one readable foreground face; the complete corpus remains in the folio.
  function frontSpans(zone){
    const [left,right]=bounds(zone),old=baseline.get(zone)||{images:[],doors:[]};
    let spans=[[left+14,right-14]];
    const cuts=(old.doors||[]).filter(d=>d.facing==='down').map(d=>[d.x-75,d.x+75]);
    for(const image of old.images)if(501<image.y+image.h+53&&620>image.y-13)cuts.push([image.x-20,image.x+image.w+20]);
    for(const [a,b] of cuts)spans=spans.flatMap(([l,r])=>b<=l||a>=r?[[l,r]]:[[l,Math.max(l,a)],[Math.min(r,b),r]].filter(([x,y])=>y>x));
    return spans;
  }
  function frontSlots(zone,count){
    const places=[],w=132,h=64,gap=60,margin=14;
    for(const [left,right] of frontSpans(zone)){
      const capacity=Math.max(0,Math.floor((right-left-2*margin+gap)/(w+gap)));
      const n=Math.min(capacity,count-places.length);
      for(let i=0;i<n;i++){
        const x=left+(right-left)/2+(i-(n-1)/2)*(w+gap),y=zone==='2-terrace-1880'?330:390;
        if(standable(zone,x,y))places.push({x,y,facing:'down',drawX:x-w/2,drawY:514,w,h,wall:'front'});
      }
    }
    return places;
  }
  function slots(zone,count){
    const [left,right]=bounds(zone),span=right-left,result=[];
    if(span>1300||/terrace|sculpture|temp-|seine|lille|cachin/.test(zone)){
      // Long galleries retain continuous walking. Doors occupy floor openings;
      // source-backed image stops are spaced along the existing gallery span.
      const old=baseline.get(zone)||{images:[],points:[],doors:[]};
      const blocked=old.images.map(image=>[image.x-22,image.x+image.w+22]);
      for(const door of (old.doors||[]).filter(d=>d.facing!=='down'))blocked.push([door.x-85,door.x+85]);
      const drawnKeys=new Set(old.images.map(image=>key(image)));
      for(const point of old.points){const work=visitGuideIndex.get(point.id);if(work&&(work.imageUrl||work.file)&&!drawnKeys.has(key(work)))blocked.push([point.x-100,point.x+100]);}
      for(let i=0;i<count;i++){
        const ideal=left+(right-left)*(i+1)/(count+1),half=90;
        const candidates=[];
        for(let x=left+half;x<=right-half;x+=18)if(!blocked.some(([a,b])=>x+half>a&&x-half<b)&&standable(zone,x,zone==='2-terrace-1880'?315:365))candidates.push(x);
        const x=candidates.sort((a,b)=>Math.abs(a-ideal)-Math.abs(b-ideal))[0];
        if(x===undefined)break;
        blocked.push([x-half,x+half]);
        const terrace=zone==='2-terrace-1880';
        result.push({x,y:terrace?315:365,facing:'up',drawX:x-75,drawY:terrace?250:190,w:150,h:150,wall:'back'});
      }
      result.push(...frontSlots(zone,count-result.length));
      return result;
    }
    // Add side/foreground displays to the fixed cutaway. They leave existing
    // rear paintings and the floor-level side passages uncovered.
    const original=baseline.get(zone)||{images:[],points:[],doors:[]};
    const occupied=original.images.map(image=>({x:image.x-13,y:image.y-13,w:image.w+26,h:image.h+53}));
    for(const door of (original.doors||[]).filter(d=>d.facing!=='down'))occupied.push({x:door.x-72,y:110,w:144,h:310});
    const renderedKeys=new Set(original.images.map(image=>key(image)));
    for(const point of original.points){const work=visitGuideIndex.get(point.id);if(work&&(work.imageUrl||work.file)&&!renderedKeys.has(key(work)))occupied.push({x:point.x-95,y:177,w:190,h:216});}
    const overlaps=p=>occupied.some(b=>p.drawX-9<b.x+b.w&&p.drawX+p.w+9>b.x&&p.drawY-9<b.y+b.h&&p.drawY+p.h+40>b.y);
    const side=zone==='2-51'?0:span>600?4:2;
    for(let i=0;i<side&&result.length<count;i++){
      const onLeft=i%2===0,row=Math.floor(i/2),x=onLeft?left+78:right-78;
      const place={x,y:row?415:355,facing:onLeft?'left':'right',drawX:onLeft?left+3:right-86,drawY:row?310:173,w:83,h:83,wall:onLeft?'left':'right'};
      if(!overlaps(place)&&standable(zone,place.x,place.y))result.push(place);
    }
    result.push(...frontSlots(zone,count-result.length));
    return result;
  }
  function entriesFor(zone=currentAtlasZoneId()){
    if(cache.has(zone))return cache.get(zone);
    const old=baseline.get(zone)||{images:[],points:[]};
    const drawn=new Set(old.images.map(item=>key(item)));
    const existingPoints=new Map(old.points.map(point=>[key(visitGuideIndex.get(point.id)||point),point]));
    const candidates=collection.sceneCandidates?collection.sceneCandidates(zone):(collection.byZone.get(zone)||[]);
    const missing=candidates.filter(work=>(work.imageUrl||work.file)&&!drawn.has(key(work)));
    const newWorks=missing.filter(work=>!existingPoints.has(key(work))||relocated.has(existingPoints.get(key(work))?.id));
    const selectedPlacements=studyPlacements[zone];
    const placed=new Map();
    if(selectedPlacements)for(const work of newWorks){
      const place=selectedPlacements[work.id];
      if(place&&work.status==='official-room-record'&&work.locationScope==='room'&&standable(zone,place.x,place.y))placed.set(key(work),place);
    }
    const remaining=newWorks.filter(work=>!placed.has(key(work)));
    const available=slots(zone,remaining.length);
    // These large fragments / exceptionally narrow source images need a full-height
    // display. Keep their complete images in the folio until such space exists.
    const tallWorks=new Set(['10737','25651','8018','70032']);
    const ordered=remaining.sort((a,b)=>Number(relocated.has(existingPoints.get(key(b))?.id))-Number(relocated.has(existingPoints.get(key(a))?.id)));
    for(const place of available){
      const index=ordered.findIndex(work=>!tallWorks.has(sourceId(work))||place.h>=150);
      if(index<0)continue;
      placed.set(key(ordered.splice(index,1)[0]),place);
    }
    const entries=missing.map(work=>{
      const oldPoint=existingPoints.get(key(work)),point=oldPoint&&!relocated.has(oldPoint.id)?oldPoint:null;
      const canonical=oldPoint&&visitGuideIndex.get(oldPoint.id)||work;
      const sculpture=isSculpture(canonical,zone);
      const place=point?{...point,drawX:point.x-(sculpture?76:82),drawY:sculpture?240:190,w:sculpture?152:164,h:sculpture?170:156,wall:'back'}:placed.get(key(work));
      if(!place)return null;
      if(sculpture&&!point&&place.wall==='back'){place.drawY=zone==='2-terrace-1880'?228:215;place.h=175;place.w=158;place.drawX=place.x-79;}
      if(zone==='0-sculpture'&&canonical.id==='completion-8594'&&place.wall==='back'){
        // Keep the archive image, its digital plinth and its reading position
        // beside the stair rather than letting the label read as a stair sign.
        const right=GROUND_CAFE_PORTAL_X-90;
        place.w=Math.min(place.w,110);
        place.drawX=Math.min(place.drawX,right-place.w);
        place.x=place.drawX+place.w/2;
      }
      return {work:canonical,place,sculpture,added:true};
    }).filter(Boolean);
    // Some older wall images had no E point at all (notably the Seine gallery).
    for(const image of old.images){
      if(existingPoints.has(key(image)))continue;
      const work=visitGuideIndex.get(image.id)||candidates.find(w=>key(w)===key(image));
      if(!work)continue;
      const x=image.x+image.w/2;
      entries.push({work,place:{x,y:365,facing:'up',wall:'back'},added:false});
    }
    cache.set(zone,entries);
    collection.registerScenePlacements?.(zone,entries);
    return entries;
  }
  const originalCaption=captionPlate;
  captionPlate=function(value,x,y,w,status=''){
    const clean=String(value).replace(/\s*·\s*(数字图像|数字导览|位置示意).*$/,'');
    const work=[...visitGuideIndex.values()].find(work=>work.title===clean);
    const subtitle=/暂不可用|暂缺/.test(status)?'图像暂不可用 · 可按 E 阅读':/加载中/.test(status)?'图像载入中':work?[work.artist,work.year].filter(Boolean).join(' · '):'';
    return originalCaption(clean,x,y,w,subtitle);
  };
  function framed(work,p){
    const {drawX:x,drawY:y,w,h,wall:face}=p;
    if(face==='left'||face==='right'){
      const edge=face==='left'?x-10:x+w+4;
      polygon(face==='left'?[[x-12,y-20],[x+w+7,y-6],[x+w+7,y+h+42],[x-12,y+h+50]]:[[x-7,y-6],[x+w+12,y-20],[x+w+12,y+h+50],[x-7,y+h+42]],'#8f9690');
      rect(edge,y-14,7,h+53,'#596563');rect(edge+2,y-14,2,h+53,'#a4aaa1');
    }
    const {image}=framedArtwork(work,x,y,w,h);
    const plateWidth=p.captionWidth??w+12,plateX=x+(w-plateWidth)/2;
    if(p.captionTitle)originalCaption(p.captionTitle,plateX,y+h+11,plateWidth,image.failed?'图像暂不可用 · 可按 E 阅读':[work.artist,work.year].filter(Boolean).join(' · '));
    else captionPlate(work.title,plateX,y+h+11,plateWidth,image.failed?'暂缺':'');
  }
  // Percentage contours registered to the local thumbnails only. The viewer
  // keeps the complete museum photograph, including the original surround.
  const outlines=new Map([
    ['weigeleChauchard1903','4,57 16,41 34,37 35,14 42,9 56,9 63,13 67,37 84,41 97,59 93,65 66,73 65,80 74,85 74,89 31,89 32,85 40,81 39,74 10,64'],
    ['falguiereTarcisius','6,86 11,77 17,74 14,70 15,42 18,37 24,37 27,49 34,50 38,57 52,59 62,62 75,66 86,71 89,77 96,86'],
    ['bartholdiLiberty1889','21,93 26,88 31,85 29,66 32,55 28,53 33,45 26,36 30,33 24,20 19,9 28,8 26,15 36,31 45,32 40,26 49,29 50,23 52,29 60,26 55,31 59,39 64,40 69,48 76,45 87,48 72,59 70,70 73,91'],
    ['completion-16015','24,94 26,80 36,77 40,47 50,32 44,23 46,13 52,10 59,12 61,19 68,21 73,25 76,38 75,67 82,89 45,99'],
    ['completion-6036','17,94 19,89 25,85 24,73 20,71 22,60 13,62 25,38 40,30 37,22 42,17 49,18 54,21 52,28 63,35 64,29 72,27 75,30 74,37 82,39 87,51 81,78 74,86 81,89 80,94 55,99 29,99'],
    ['completion-8594','20,95 20,90 45,83 40,79 47,68 42,51 23,71 20,71 39,48 45,43 35,41 26,55 21,55 36,25 46,21 44,11 51,7 61,8 64,13 60,19 67,23 65,34 59,43 60,56 53,84 80,89 80,95 54,99'],
    ['completion-6465','33,96 33,91 39,86 29,56 24,33 36,16 48,18 55,10 65,8 69,13 60,21 67,25 62,35 66,48 60,78 68,90 68,96'],
    ['completion-5036','4,98 7,86 23,84 33,71 21,69 31,60 30,45 46,34 45,25 36,18 40,10 48,8 58,15 68,18 89,36 91,48 90,55 95,98'],
    ['completion-8154','14,97 16,86 23,66 14,63 24,59 31,49 34,46 32,38 24,35 34,25 45,23 41,16 47,11 56,12 58,23 68,28 68,45 65,46 71,60 68,71 72,97'],
    ['completion-16012','7,78 12,65 22,58 18,34 25,27 29,25 25,20 29,14 39,13 43,17 40,25 52,28 62,44 61,53 73,74 86,79 88,85 66,91 41,89'],
    ['completion-175048','8,94 9,86 18,79 6,73 17,66 28,40 40,36 52,23 45,19 46,13 56,9 68,14 81,17 85,26 82,49 91,80 96,84 96,92 56,97 25,97'],
    ['rodinGatesOfHell','17,99 17,9 29,9 31,4 71,4 73,9 87,9 87,99'],
    ['rodinMinotaur1885','20,79 32,63 39,59 38,44 44,37 44,30 50,26 57,28 64,26 74,30 73,39 76,44 70,55 72,64 69,76 76,79 76,88 32,91'],
    ['barriasNature1899','22,96 23,88 33,86 30,43 24,33 25,24 37,11 47,10 56,17 65,21 70,17 72,27 65,33 59,33 54,52 55,82 63,90 64,96'],
    ['pomponPolarBear','7,82 10,68 17,49 23,32 34,26 55,25 68,20 76,15 87,15 93,20 91,25 82,29 78,37 70,44 74,73 80,76 82,81 57,82 55,55 44,58 50,76 56,82 40,82 27,62 19,75 22,82'],
    ['review-15564','13,96 15,79 21,75 18,37 23,28 32,25 27,16 31,10 43,9 48,15 46,22 57,24 75,40 87,30 93,32 89,65 75,96'],
    ['completion-15413','11,94 12,83 21,79 17,70 21,65 27,64 25,39 30,31 43,28 45,19 51,13 58,12 65,18 74,18 79,36 75,42 74,73 85,80 86,94'],
    ['completion-200186','30,98 31,91 45,87 39,74 40,65 30,39 31,25 41,17 43,8 51,6 58,9 54,19 62,27 60,32 67,53 62,54 61,46 55,65 54,86 74,92 74,98'],
    ['completion-165829','28,95 27,69 34,67 32,59 39,52 37,37 45,34 35,26 34,20 41,12 47,10 50,6 57,8 58,14 67,18 66,25 61,32 68,60 72,69 75,71 75,95 41,99'],
    ['completion-204680','24,92 19,76 28,65 33,42 44,34 41,25 32,22 34,14 42,9 62,9 68,16 67,23 58,25 56,34 67,44 71,65 83,74 77,84 76,93 52,96'],
    ['collection-648','10,90 18,83 8,54 13,47 24,45 28,34 34,31 32,26 38,9 52,5 61,6 68,19 70,44 85,85 42,94'],
    ['bartholomeCryingGirl1894','15,87 18,54 18,28 23,20 39,19 48,17 73,38 74,57 83,72 85,91 79,96 19,96'],
    ['carriesGrenouillard','5,88 5,78 12,76 16,66 25,68 31,57 35,23 42,8 54,6 60,13 59,23 67,26 69,34 77,35 85,50 83,73 93,77 97,86 75,96 29,97'],
    ['vanDeVeldeChair','7,89 6,51 19,47 27,45 73,44 91,45 97,48 96,81 68,82 65,91 62,75 46,75 43,90 41,79 23,86'],
  ].map(([id,line])=>{
    const points=line.split(' ').map(pair=>pair.split(',').map(Number));
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const l=Math.min(...xs),r=Math.max(...xs),b=Math.max(...ys),t=Math.min(...ys);
    const clip='polygon('+points.map(([u,v])=>u+'% '+v+'%').join(',')+')';
    return [id,{l,r,b,t,clip,points}];
  }));
  function sculpture(work,x,y,w,h,foreground=false){
    const base=y+h,center=x+w/2,depth=foreground?10:27;
    const objectHeight=Number(work.dimensionsCm?.height);
    const small=!foreground&&h>120&&objectHeight>0&&objectHeight<=65;
    const image=scenicImage(work,{x,width:w});
    const shape=/image-thumbnails\//.test(image.src)?outlines.get(work.id):null;
    const glass=small||!shape;
    const height=small?Math.min(h,82):h;
    const iw=image.naturalWidth||w,ih=image.naturalHeight||height;
    const {l,r,b,t}=shape||{l:0,r:100,b:100,t:0};
    const scale=Math.min((w-8)*100/(iw*(r-l)),height*100/(ih*(b-t)));
    const width=Math.round(iw*scale),fullH=Math.round(ih*scale);
    // Keep the source photograph rigid. Only the cast shadow and the
    // visible side of its mount change as the visitor passes it.
    const depthShift=reduceAmbientMotion?.matches?0:Math.round(6*Math.max(-1,Math.min(1,(player.x-center)/310)));
    const left=Math.round(center-width*(l+r)/200-depthShift*.48),top=Math.round(base-fullH*b/100);
    const radius=Math.min(w/2,Math.max(w*.31,width*(r-l)/200+5));
    const a=Math.round(center-radius),z=Math.round(center+radius),span=z-a;
    polygon([[a-4,base+depth-5],[z,base+depth-5],[z+18,base+depth+4],[a-10,base+depth+4]],'#1a17183d');
    rect(a,base,span,depth,'#bcb09b');rect(a+2,base,4,depth,'#ded2bd');
    const side=depthShift<0?a:z-6-depthShift;
    rect(side,base,6+Math.abs(depthShift),depth,'#82786b');
    rect(side+(depthShift<0?6-depthShift:-2),base,2,depth,'#ded0b2');
    rect(a,base,span,4,'#50463f6b');rect(a-2,base+depth-4,span+4,4,'#554c43');
    rect(a-3,base+depth-5,span+6,2,'#ede1c6');
    polygon([[a+4,base-6],[z-5,base-6],[z+4,base+1],[a-4,base+1]],'#e9dfcd');
    rect(a-4,base+1,span+8,2,'#988874');
    if(glass){
      const cap=base-height-8;
      rect(a,cap,span,height+8,'#93b2b938');
      for(const edge of [a,z-2]){rect(edge,cap,2,height+8,'#5b6b68');rect(edge+2,cap,1,height+8,'#fff6dc')}
      rect(a,cap,span,3,'#4c5350');rect(a,cap+3,span,1,'#e4f3ee');
      polygon([[a+3,cap+6],[a+18,cap+6],[a+3,cap+53]],'#f7fffc74');
    }
    rect(a+6-depthShift,base-2,span-12,3,'#3a312c85');
    showSceneImage(image,left,top,width,fullH,shape?.clip);
    if(image.complete&&image.naturalWidth){
      ctx.save();
      if(shape){
        ctx.beginPath();
        for(const [u,v] of shape.points)ctx.lineTo(left+width*u/100,top+fullH*v/100);
        ctx.closePath();ctx.clip();
      }
      ctx.drawImage(image,left,top,width,fullH);ctx.restore();
    }
    const labelWidth=Math.min(w,150);
    captionPlate(small?`${work.title} · 高 ${objectHeight} cm`:work.title,center-labelWidth/2,base+depth+(foreground?1:5),labelWidth,image.failed?'暂缺':'');
  }
  const originalObject=drawScenicObjectImage;
  drawScenicObjectImage=function(work,x,y,w,h){
    const zone=currentAtlasZoneId();
    if(isSculpture(work,zone)){
      const height=Math.max(115,h);
      return sculpture(work,x,415-height,w,height);
    }
    return originalObject(work,x,y,w,h);
  };
  function occupiedSpans(zone,entries){
    const fronts=entries.filter(entry=>entry.added&&entry.place.wall==='front');
    return fronts.length?frontSpans(zone).filter(([l,r])=>fronts.some(entry=>entry.place.x>l&&entry.place.x<r)):[];
  }
  function supplementalFrontWall(zone,spans){
    if(!spans.length)return;
    const color=['5-36','5-37'].includes(zone)?galleryPigments.vanGogh:/^5-/.test(zone)?galleryPigments.slate:galleryPigments.neutral;
    for(const [left,right] of spans){
      if(window.ORSAY_RECAST?.cutaway(ctx,zone,left,right))continue;
      if(window.ORSAY_GROUND_GALLERY_ART?.drawForeground({zone,left,right,height:H}))continue;
      if(window.ORSAY_IMPRESSIONIST_ART?.drawForeground({zone,left,right,height:H}))continue;
      if(zone==='2-51'&&window.ORSAY_FETE_HALL_ART?.drawForeground({left,right,height:H}))continue;
      rect(left,501,right-left,H-501,pigmentShade(color,-.12));
      rect(left,501,right-left,5,pigmentShade(color,.28));
      rect(left,506,right-left,4,pigmentShade(color,-.28));
      rect(left,611,right-left,9,pigmentShade(color,-.3));
    }
  }
  function drawEntry(entry){
    if(!entry.added)return;
    const p=entry.place;
    if(entry.sculpture)sculpture(entry.work,p.drawX,p.drawY,p.w,p.h,p.wall==='front');
    else framed(entry.work,p);
  }
  // Compress only the drawn depth beside the cutaway. A doorway retains the
  // full walkable depth, including the projection used in the adjacent room.
  let frontWeight=0;
  function accountForWall(left,right){
    const edge=Math.min(player.x-left,right-player.x);
    frontWeight=Math.max(frontWeight,Math.min(1,(edge+8)/45));
  }
  const originalSprite=sprite;
  sprite=function(time){
    if(stairWalk||cachinBendWalk)return originalSprite(time);
    const zones=player.zone==='main'?['5-35','5-36','5-37']:player.zone==='groundAisle'?['0-aisle','0-sculpture']:player.zone==='middleWing'||player.zone==='terrace1880'?['2-terrace-1880']: [currentAtlasZoneId()];
    const displays=zones.map(zone=>({zone,entries:entriesFor(zone)}));
    for(const zone of zones)window.ORSAY_FURNITURE?.galleryFurniture(zone);
    for(const {entries} of displays)for(const entry of entries)if(entry.place.wall!=='front')drawEntry(entry);
    frontWeight=0;
    if(player.zone==='main')accountForWall(ROOM_START+118,ROOM_END-118);
    for(const display of displays){
      display.spans=occupiedSpans(display.zone,display.entries);
      for(const [l,r] of display.spans)accountForWall(l,r);
    }
    const result=originalSprite(time);
    if(player.zone==='main'){
      frontWall();
      for(const work of catalog)if(work.place.wall==='front')frame(work);
    }
    // Paint the cutaway over the room and its guests. The traveller has a separate layer.
    for(const {zone,entries,spans} of displays){
      supplementalFrontWall(zone,spans);
      for(const entry of entries)if(entry.place.wall==='front')drawEntry(entry);
    }
    return result;
  };
  function nearby(facingOnly=true){
    let best=null,distance=Infinity;
    for(const entry of entriesFor()){
      const p=entry.place;if(facingOnly&&p.facing!==player.facing)continue;
      const d=Math.hypot(player.x-p.x,(player.y-p.y)*1.5);
      const limit=p.radius??(p.wall==='left'||p.wall==='right'?30:p.wall==='front'?Math.min(44,p.w*.45):65);
      if(d<limit&&d<distance){best=entry;distance=d;}
    }
    return best;
  }
  const originalMiddleNote=nearMiddleNote;
  nearMiddleNote=function(){const work=originalMiddleNote();return relocated.has(work?.id)?null:work};
  nearRoom28Note=function(){return false};
  const originalNearWork=nearWork;
  nearWork=function(){return nearby()?.work||originalNearWork()};
  const originalRoomUI=setRoomUI;
  const direction={up:'上',down:'下',left:'左',right:'右'};
  const touchControls=window.matchMedia?.('(max-width:620px) and (pointer:coarse)');
  function cleanHint(html){
    return html.replace(/(?:；|，|、| · )?(?:原作)?(?:真实|实际|准确|当季|当日)?(?:门位|墙位|展位|站位|跨度|位置|尺度|距离|运行|隔墙|分配|走向)(?:与[^<；，。]*?)?(?:仍|尚)?(?:待核|未核|未配准|未知|示意)/g,'')
      .replace(/（[^）]*(?:待核|示意|推定)[^）]*）/g,'')
      .replace(/(?:；|，| · )?[^<>；，。]*(?:待核|待复核|未核|未配准|未确认)[^<>；，。]*/g,'')
      .replace(/(?:Demo )?示意楼梯/g,'楼梯').replace(/示意入口|图示开口|图示位置|示意门/g,'入口')
      .replace(/ · (?:位置示意|数字图像台|非现场设施)/g,'').replace(/；<\//g,'</').replace(/（\s*）|\(\s*\)/g,'');
  }
  let lastOverride='';
  setRoomUI=function(){
    const entry=nearby(false);
    const target=entry?resolveInteraction():null;
    const work=target?.work||(!target&&entry?.work);
    const override=work&&!stairWalk&&!liftRide&&!cachinBendWalk
      ?work.id+':'+(target?'view':entry.place.facing):'';
    if(override!==lastOverride){lastNearby='';lastOverride=override;}
    const result=originalRoomUI();
    const hint=$('nearby');
    const visitorTitles={'0-8a':'8a 厅','0-8b':'8b 厅','0-temp-i':'临时展区 I','0-temp-ii':'临时展区 II','2-55':'55 · 战争主题','2-57':'57 · J’AI VU','2-60':'60 · J’AI VU','2-69a':'69a 厅','2-69b':'69b 厅','5-42':'42 厅'};
    const title=visitorTitles[currentAtlasZoneId()];if(title)$('roomName').textContent=title;
    let html=hint?.innerHTML||'';
    if(hint&&!override){
      html=cleanHint(html);
      if(/待核|未核|推定|未配准|候选/.test(html))html='<small>'+escape($('roomName').textContent)+'</small><strong>沿展墙慢慢走，靠近作品后按 E 观赏。</strong>';
      if(!liftFloors.includes(player.zone)&&!/^core[CD]/.test(player.zone)&&!stairWalk&&!liftRide){
        const heading=String($('roomName').textContent||'奥赛').split('；')[0].replace(/（[^）]*(?:待核|示意|推定)[^）]*）/g,'');
        html=html.replace(/<small>[\s\S]*?<\/small>/,`<small>${escape(heading)}</small>`);
      }
    }
    if(override){
      const action=target?'按 E 观赏':'向'+direction[entry.place.facing]+'转身，观赏';
      html=`<small>${[work.artist,work.year].filter(Boolean).map(escape).join(' · ')}</small><strong>${action}《${escape(work.title)}》</strong>`;
    }
    if(touchControls?.matches)html=html.replace(/按 E\s*观赏/g,'点「观赏」').replace(/按 E\s*/g,'点「观赏」');
    if(hint&&hint.innerHTML!==html)hint.innerHTML=html;
    // The formal walking view already displays this heading above the stage.
    if(hint)hint.classList.toggle('repeats-room',html.startsWith('<small>'+escape($('roomName').textContent)+'</small>'));
    // Curatorial provenance remains in work details / the collection's evidence
    // disclosure. Main walking UI only carries visitor-facing viewing guidance.
    if(typeof holzerRouteCue==='function')for(const id of ['holzerRouteText','holzerRouteMobileText']){
      const el=$(id);if(el?.textContent)el.textContent=el.textContent.split('。')[0].replace(/LED.*$/,'');
    }
    return result;
  };
  // Shared local cutouts for the historical exhibition study.
  function drawStudy(p,id,x,base){
    const work=visitGuideIndex.get(id),shape=outlines.get(id);
    if(!work||!shape)return;
    const image=scenicImage(work);
    if(!image.naturalWidth||!image.src.includes('image-thumbnails/'))return;
    const {l,r,t,b,points}=shape;
    const scale=Math.min(11700/(image.naturalWidth*(r-l)),16900/(image.naturalHeight*(b-t)));
    const w=scale*image.naturalWidth,h=scale*image.naturalHeight;
    p.save();p.translate(x-(l+r)*w/200,base-b*h/100);p.beginPath();
    for(const [u,v] of points)p.lineTo(u*w/100,v*h/100);
    p.closePath();p.clip();p.drawImage(image,0,0,w,h);p.restore();
  }
  window.ORSAY_GALLERY_DISPLAY={drawStudy,get frontWeight(){return frontWeight},entriesFor,nearby,clearCache:()=>cache.clear(),sculpture,baseline};
  setRoomUI();
})();

;
// orsay-architecture-refinement.js
// Architectural finishes for the existing fixed-view Orsay scenes.
// Materials follow ORSAY_PALETTE.md; pixel joints, fittings and mouldings remain
// graphic interpretations. No floor plans, doors, collision bounds or work data change.
(() => {
  const shade=pigmentShade;
  function softVertical(x,y,w,h,top,bottom){
    const gradient=ctx.createLinearGradient?.(0,y,0,y+h);
    if(gradient?.addColorStop){gradient.addColorStop(0,top);gradient.addColorStop(1,bottom);ctx.fillStyle=gradient;ctx.fillRect(x,y,w,h)}
    else rect(x,y,w,h,top);
  }
  function stoneFace(x,y,w,h,tone){
    rect(x,y,w,h,tone);rect(x,y,w,2,shade(tone,.16));
    rect(x,y,2,h,shade(tone,.09));rect(x+w-2,y,2,h,shade(tone,-.15));
    rect(x,y+h-2,w,2,shade(tone,-.16));
  }
  quietWoodFloor=function(x,width,dark=true){
    const tones=dark?['#6c5d50','#706154','#756658','#6e6054']:['#a08d73','#a49176','#9e8b72','#a6947a'];
    const phase=window.ORSAY_CONTINUOUS_ROOMS?.offset()||0;
    ctx.save();ctx.beginPath();ctx.rect(x,415,width,205);ctx.clip();
    rect(x,415,width,205,tones[0]);
    let row=0,y=416;
    while(y<620){
      const height=15+Math.floor((y-415)/26),length=168+row*8,offset=[0,.36,.69,.18][row%4]*length;
      const first=Math.floor((x+phase)/length);
      for(let col=first-1,left=first*length-offset-phase;left<x+width;left+=length,col++){
        const color=tones[((row*3+col*7)%4+4)%4];
        rect(left,y,length-1,height-1,color);
        rect(left,y,length,1,dark?'#39352f50':'#796b563d');
        rect(left+length-1,y,1,height,dark?'#37352f50':'#74685240');
        rect(left+3,y+1,length-7,1,dark?'#b9a68c24':'#e7d5b329');
        // Two long, discontinuous fibres keep wood readable without adding noise.
        rect(left+11,y+Math.round(height*.38),length*.43,1,dark?'#c0ad9220':'#d9c7a71e');
        rect(left+length*.39,y+Math.round(height*.72),length*.49-12,1,dark?'#332c241b':'#5d51421a');
        if((row+col)%4===0){rect(left+length*.64,y+height*.4,17,1,'#302c251b');rect(left+length*.67,y+height*.4+2,8,1,'#d3bfa01c')}
      }
      y+=height;row++;
    }
    // Contact at the wall and a broad, quiet foreground falloff; no colour wash over art.
    softVertical(x,415,width,16,'#1e242456','#1e242400');
    softVertical(x,566,width,54,'#22272200','#22272218');ctx.restore();
  };
  groundStoneFloor=function(span){
    rect(0,415,span,205,'#b0aca3');
    let row=0,y=416;
    while(y<620){
      const h=28+row*3,w=176+row*7,offset=row%2?w*.5:0;
      for(let x=-w+offset,col=0;x<span;x+=w,col++){
        const tone=['#b7b2a8','#b3afa5','#b9b4aa'][(row+col)%3];
        rect(x+1,y+1,w-2,h-2,tone);rect(x+2,y+2,w-4,1,'#dfd9cb61');
        rect(x+w-1,y,1,h,'#8a89813b');rect(x,y+h-1,w,1,'#82837a32');
        rect(x+18,y+Math.floor(h*.7),w*.4,1,'#e6dfd115');
      }
      y+=h;row++;
    }
    softVertical(0,415,span,15,'#3f433a48','#3f433a00');
    softVertical(0,573,span,47,'#3e433e00','#3e433e12');
  };
  const originalFloor=floor;
  floor=function(){
    if(['61','62','63','64','65','66'].some(number=>player.zone==='room'+number)){
      rect(0,281,W,135,galleryPigments.neutral);groundStoneFloor(W);return;
    }
    return originalFloor();
  };
  wall=function(x1,x2,color=galleryPigments.neutral){
    const width=x2-x1,left=Math.max(0,x1-35),right=x2+35;
    ceiling(x1,x2);rect(left,100,right-left,315,color);
    if(paintedUpperGallery(x1)){
      softVertical(left,100,right-left,36,'#0c151d32','#0c151d00');
      softVertical(left,350,right-left,57,'#15212900','#15212922');
      // A few matte plaster flecks instead of an all-over decorative grid.
      for(let y=146;y<368;y+=59)for(let x=x1+31+(y%3)*23;x<x2;x+=193){rect(x,y,25,1,'#eceee807');rect(x+43,y+18,11,1,'#18232b06')}
      rect(left,393,right-left,2,shade(color,.1));rect(left,395,right-left,12,shade(color,-.16));
      rect(left,405,right-left,2,shade(color,-.25));rect(left,408,right-left,7,'#303639');return;
    }
    // Preserve the existing wall divisions and pilaster coordinates. Paired
    // hairline joints and bevels give depth without replacing the room geometry.
    for(let row=0,y=119;y<365;y+=53,row++){
      rect(x1,y,width,1,shade(color,-.055));rect(x1,y+1,width,1,shade(color,.05));
      for(let x=Math.floor(x1/212)*212+(row%2)*106;x<x2;x+=212)if(x>=x1)rect(x,y+2,1,50,shade(color,-.035));
    }
    softVertical(left,100,right-left,28,'#272d3220','#272d3200');
    const l=x1/studyScale,r=x2/studyScale;
    for(let segment=l;segment<r;segment+=480)for(const offset of [52,171,306,428]){
      const x=(segment+offset)*studyScale;if(x>=x2)continue;
      rect(x-21,102,45,289,shade(color,-.09));
      rect(x-18,103,36,286,shade(color,.12));rect(x-18,103,4,286,shade(color,.21));
      rect(x+12,107,6,282,shade(color,-.055));rect(x+18,107,5,282,shade(color,-.19));
      rect(x-25,97,51,6,shade(color,.2));rect(x-21,103,43,5,shade(color,.08));
      rect(x-18,108,36,2,shade(color,-.06));
      stoneFace(x-23,366,47,12,shade(color,-.03));stoneFace(x-27,378,55,11,shade(color,.07));
      rect(x-27,389,55,4,shade(color,-.17));
    }
    rect(x1,391,width,3,shade(color,.14));rect(x1,394,width,13,shade(color,-.14));
    rect(x1,407,width,3,shade(color,.04));rect(x1,410,width,5,shade(color,-.32));
  };
  artworkLight=function(centerX,top){
    const light=top>110&&ctx.createRadialGradient?.(centerX,top-20,2,centerX,top-20,74);
    if(light?.addColorStop){
      light.addColorStop(0,'#fff1b680');light.addColorStop(.5,'#ffde8e2e');light.addColorStop(1,'#ffde8e00');
      ctx.fillStyle=light;ctx.fillRect(centerX-74,top-94,148,148);
    }
    if(window.ORSAY_GROUND_GALLERY_ART?.drawArtworkLight(player.zone,centerX,top))return;
    const upper=paintedUpperGallery(centerX),y=top-(upper?47:38),metal=upper?'#424a4e':'#9f8964';
    rect(centerX-6,y-19,12,12,upper?'#3d4549':'#777970');rect(centerX-5,y-19,9,2,upper?'#768084':'#a6a28e');
    rect(centerX-2,y-8,4,13,upper?'#5b6468':'#b29a72');rect(centerX-2,y-8,1,13,upper?'#a8afae':'#d1bc94');
    polygon([[centerX-21,y+4],[centerX+21,y+4],[centerX+25,y+10],[centerX-25,y+10]],shade(metal,.12));
    rect(centerX-25,y+10,50,7,metal);rect(centerX-25,y+10,50,2,shade(metal,.35));
    rect(centerX-25,y+15,50,3,shade(metal,-.35));rect(centerX-18,y+16,36,2,'#e5d6b0');
    rect(centerX-23,y+11,2,4,shade(metal,.2));rect(centerX+21,y+11,2,4,shade(metal,-.18));
    // Restrained spread, with no hard rectangle over the original painting.
    for(let n=0;n<3;n++)polygon([[centerX-17,y+19],[centerX+17,y+19],[centerX+44+n*10,top+96],[centerX-44-n*10,top+96]],'#f3dfad04');
  };
  function reveal(x,width,top,frameTone='#c3bfae'){
    const half=width/2,base=415,inner=width-24;
    rect(x-half-7,top-7,width+14,base-top+13,shade(frameTone,-.27));
    rect(x-half-4,top-5,width+8,base-top+10,frameTone);
    rect(x-half,top,width,base-top,'#30383b');
    // Offset inner planes communicate an open volume rather than a flat closed panel.
    rect(x-half+12,top+13,inner,base-top-13,'#676f6c');
    rect(x-half+12,top+13,inner,Math.max(0,338-top-13),'#858c86');
    softVertical(x-half+12,top+13,inner,Math.min(165,Math.max(1,338-top-13)),'#26363838','#26363800');
    rect(x-half+12,338,inner,5,'#656c61');
    polygon([[x-half+12,343],[x+half-12,343],[x+half,base],[x-half,base]],'#a39379');
    polygon([[x-half,top],[x-half+12,top+13],[x-half+12,343],[x-half,base]],'#646c68');
    polygon([[x+half-12,top+13],[x+half,top],[x+half,base],[x+half-12,343]],'#444f4f');
    polygon([[x-half,top],[x+half,top],[x+half-12,top+13],[x-half+12,top+13]],'#454f51');
    rect(x-half-4,top-5,width+8,3,shade(frameTone,.22));rect(x-half-4,top-2,3,base-top+7,shade(frameTone,.14));
    rect(x+half+1,top-2,3,base-top+7,shade(frameTone,-.15));
    window.ORSAY_ATELIER?.vista(ctx,x,top+13,inner/2,409);
    rect(x-half-4,411,width+8,4,'#d0c4ac');rect(x-half-4,415,width+8,3,'#655f50');
    polygon([[x-half,418],[x+half,418],[x+half+20,449],[x-half-20,449]],'#b1a084');
    rect(x-half,418,width,2,'#dacbae');
    polygon([[x-half-1,448],[x+half+20,448],[x+half+23,452],[x-half-20,452]],'#5f5a4b12');
  }
  function refinedGalleryDoor(x,kind,width,top){
    const zone=player.zone;
    return (kind!=='landmark'&&(window.ORSAY_GROUND_GALLERY_ART?.drawDoor(zone,x,kind)
      ||window.ORSAY_MIDDLE_GALLERY_ART?.drawDoor?.(zone,x,kind)))
      ||window.ORSAY_IMPRESSIONIST_ART?.drawDoor?.(zone,x,kind,width,top)
      ||window.ORSAY_UPPER_GALLERY_ART?.drawDoor?.(zone,x,kind,width,top);
  }
  galleryDoor=function(x){
    const exits=sideExitDirections(),span=navigationSceneWidth();
    if((x===90&&exits.left)||(x===span-90&&exits.right))return;
    if(window.ORSAY_RECAST?.portal(ctx,x))return;
    if(player.zone==='groundAisle'&&window.ORSAY_PUBLIC_AREAS_ART){window.ORSAY_PUBLIC_AREAS_ART.drawNaveDoor(x);return}
    if(refinedGalleryDoor(x,'door'))return;
    doorwayWash(x);reveal(x,100,130);
  };
  galleryOpening=function(x){
    const exits=sideExitDirections(),span=navigationSceneWidth();
    if((x<=90&&exits.left)||(x>=span-90&&exits.right))return;
    if(window.ORSAY_RECAST?.portal(ctx,x))return;
    if(player.zone==='groundAisle'&&window.ORSAY_PUBLIC_AREAS_ART){window.ORSAY_PUBLIC_AREAS_ART.drawNaveDoor(x);return}
    if(refinedGalleryDoor(x,'opening'))return;
    doorwayWash(x);reveal(x,100,130,'#c7c5b7');
  };
  landmarkDoor=function(x,width=86,top=226){
    if(window.ORSAY_RECAST?.portal(ctx,x,width,top))return;
    if(refinedGalleryDoor(x,'landmark',width,top))return;
    reveal(x,width,top,'#cabb9c');
  };
  trafficLift=function(center,width=126,top=173,kind='f-core'){
    const x=center-width/2,height=415-top,opening=liftRide?.kind===kind?width*.32*liftRide.opening:0;
    if(window.ORSAY_PUBLIC_AREAS_ART&&['f-core','e-core','c-core','d-core'].includes(kind)){
      window.ORSAY_PUBLIC_AREAS_ART.drawLift(center,width,top,kind,opening,liftRide?.kind===kind);
      return;
    }
    // Same shaft and door leaf extents; brushed metal is modelled by a handful
    // of stable vertical bands, never a full-screen shader or moving texture.
    rect(x-12,top-12,width+24,height+20,'#626b69');rect(x-8,top-9,width+16,height+13,'#d0d2ca');
    rect(x-5,top-5,width+10,height+7,'#828b88');rect(x,top,width,height,'#273437');
    rect(x+10,top+12,width-20,height-23,'#626e6d');rect(x+18,top+18,width-36,height-41,'#7d8781');
    rect(x+18,top+height*.58,width-36,3,'#c0c6b9');rect(x+18,top+height*.58+3,width-36,2,'#4f5e5b');
    polygon([[x+12,395],[x+width-12,395],[x+width-2,415],[x+2,415]],'#a8aa9c');
    const leafWidth=width/2-10-opening;
    for(const [left,tone] of [[x+8,'#9aa3a2'],[center+2+opening,'#889694']]){
      rect(left,top+11,leafWidth,height-18,tone);
      rect(left,top+11,2,height-18,shade(tone,.22));rect(left+leafWidth-3,top+11,3,height-18,shade(tone,-.28));
      const bands=[[.08,.18,.09],[.3,.08,.18],[.55,.23,-.08],[.84,.08,.12]];
      for(const [at,w,amount] of bands)rect(left+2+(leafWidth-6)*at,top+15,Math.max(1,(leafWidth-6)*w),height-28,shade(tone,amount));
      for(let y=top+32;y<392;y+=43)rect(left+5,y,Math.max(1,leafWidth-11),1,'#e1e6dc0c');
      rect(left+4,397,Math.max(1,leafWidth-8),5,shade(tone,-.18));
    }
    polygon([[x,top],[x+width,top],[x+width-9,top+11],[x+9,top+11]],'#465452');
    rect(x-8,top-9,width+16,4,'#e1e2da');rect(x-8,top-5,3,height+9,'#bdc5bd');rect(x+width+5,top-5,3,height+9,'#727e78');
    rect(x-5,410,width+10,7,'#bcc3b7');for(let y=412;y<417;y+=2)rect(x+2,y,width-4,1,'#78857b');
    rect(x-8,417,width+16,4,'#747d70');rect(x-8,421,width+16,2,'#414e48');
    rect(center-18,top-34,36,23,'#879083');rect(center-15,top-31,30,17,'#273b37');
    rect(center-14,top-30,28,1,'#57685d');ctx.fillStyle='#ece8cb';ctx.font='12px Georgia,serif';ctx.fillText(floorNumber(player.zone),center-4,top-18);
    const by=top+Math.round(height*.58),bx=x+width+13;
    stoneFace(bx,by,15,30,'#adb6a6');rect(bx+3,by+5,9,9,'#586f64');
    polygon([[bx+7,by+7],[bx+4,by+11],[bx+10,by+11]],liftRide?.kind===kind?'#efd19a':'#dae0ca');
    rect(bx+5,by+19,5,4,'#677a6b');rect(bx+6,by+20,3,1,'#cbd2bb');
    polygon([[x-8,424],[x+width+8,424],[x+width+18,432],[x+2,432]],'#26352c19');
  };
  function stairPortal(x,y,w,h,direction){
    if(window.ORSAY_RECAST?.stair(x,y,w,h,direction))return;
    const base=y+h,down=direction==='down';
    rect(x-9,y-11,w+18,h+18,'#7e807d');rect(x-6,y-8,w+12,h+12,'#cfceca');
    rect(x,y,w,h,'#3a3f3e');rect(x+12,y+12,w-26,h-34,'#747773');
    polygon([[x+12,y+12],[x+w-14,y+12],[x+w-26,y+27],[x+26,y+27]],'#515553');
    rect(x+26,y+27,w-52,down?h-107:62,'#5f635f');
    rect(x+w-26,y+25,12,down?h-64:70,'#424744');
    if(down){
      polygon([[x+14,base-22],[x+w-15,base-22],[x+w-29,base-83],[x+29,base-83]],'#2a312e');
      for(let n=4;n>=0;n--){const l=x+16+n*3,r=x+w-17-n*3,b=base-25-n*10;
        polygon([[l,b],[r,b],[r-3,b-8],[l+3,b-8]],['#b1b1ab','#a1a49e','#8e938c','#7d847c','#6e756e'][n]);
        rect(l,b,r-l,2,'#cacac16b');rect(l+3,b-9,r-l-6,2,'#3a423b');
      }
      for(let n=0;n<3;n++){const px=x+w-18-n*6,foot=base-22-n*19;rect(px,foot-31,3,31,'#4f5651');rect(px,foot-31,1,29,'#bec1b8')}
      polygon([[x+w-19,base-54],[x+w-32,base-92],[x+w-28,base-94],[x+w-15,base-55]],'#9ea49a');
      polygon([[x+w-19,base-54],[x+w-32,base-92],[x+w-30,base-93],[x+w-17,base-54]],'#cccdc5');
    }else{
      polygon([[x+29,y+76],[x+w-15,y+76],[x+w-15,y+62],[x+39,y+62]],'#9c9e98');
      rect(x+29,y+76,w-44,3,'#4c534c');rect(x+w-24,y+28,9,39,'#494e4a');
      polygon([[x+15,base-28],[x+w-15,base-28],[x+w-26,y+78],[x+30,y+78]],'#555a54');
      for(let n=4;n>=0;n--){const l=x+17+n*3,r=x+w-16-n*2,b=base-35-n*17;
        polygon([[l,b],[r,b],[r-2,b-9],[l+3,b-9]],n%2?'#b2b4ad':'#bfc0b9');
        rect(l,b,r-l,8,'#81857d');rect(l,b,r-l,2,'#dbdad3');rect(l,b+6,r-l,2,'#535a53');
        rect(l+6,b-7,Math.max(1,r-l-14),1,'#d6d5cd2c');
      }
      for(let n=0;n<3;n++){const px=x+w-17-n*4,foot=base-28-n*34;rect(px,foot-34,3,34,'#525952');rect(px,foot-34,1,32,'#bcc0b7')}
      polygon([[x+w-18,base-61],[x+w-26,base-128],[x+w-22,base-130],[x+w-14,base-62]],'#a4a99f');
      polygon([[x+w-18,base-61],[x+w-26,base-128],[x+w-24,base-129],[x+w-16,base-61]],'#d0d0c7');
    }
    const landing=down?22:28;
    if(window.ORSAY_RECAST?.loaded('passage')){
      for(const ix of [x+14,x+w-25]){
        rect(ix,y+14,10,53,'#273237');rect(ix+3,y+16,2,48,'#bd9a60');
        rect(ix+2,y+27,6,15,'#ffd495');rect(ix+3,y+29,4,10,'#fff2cf');
      }
    }
    polygon([[x+12,base-landing],[x+w-14,base-landing],[x+w,base],[x,base]],'#abada6');
    polygon([[x,y],[x+12,y+12],[x+12,base-landing],[x,base]],'#b4b5b0');
    polygon([[x+w,y],[x+w-14,y+12],[x+w-14,base-landing],[x+w,base]],'#767b74');
    rect(x+10,y+14,2,h-landing-14,'#d3d4cc');rect(x+w-14,y+14,2,h-landing-14,'#4b534c');
    rect(x-6,y-8,w+12,4,'#dfded8');rect(x-6,y-4,3,h+8,'#c6c8c1');
    rect(x-5,base,w+10,4,'#cfcec6');rect(x-5,base+4,w+10,3,'#6b7169');
    polygon([[x-5,base+7],[x+w+5,base+7],[x+w+15,base+14],[x+5,base+14]],'#373c3523');
  }
  stairEntrance=function(x,y,w,h){stairPortal(x,y,w,h,'up')};
  schematicStairEntrance=function(x,y,w,h,direction){stairPortal(x,y,w,h,direction)};
  fCoreStairEntrance=function(x,y,w,h){stairPortal(x,y,w,h,player.zone==='core5'?'down':'up')};
  groundStudyDesk=function(x,title){
    // Same digital lectern footprint, with a recognisable book and framed legs.
    polygon([[x-57,475],[x+63,475],[x+73,482],[x-46,482]],'#35372d28');
    for(const left of [x-46,x+37]){rect(left,428,9,47,'#5b5242');rect(left,429,2,43,'#9c8662');rect(left+7,432,2,42,'#3b4033')}
    rect(x-39,462,78,5,'#6c604a');rect(x-39,462,78,1,'#b29b72');
    polygon([[x-55,413],[x+55,413],[x+65,432],[x-65,432]],'#b1966c');
    polygon([[x-53,415],[x+53,415],[x+61,430],[x-61,430]],'#9b815c');
    rect(x-65,432,130,6,'#60513b');rect(x-65,432,130,2,'#c1a67a');rect(x-65,436,130,2,'#3c4132');
    polygon([[x-42,409],[x-2,413],[x,428],[x-48,422]],'#b3a17b');polygon([[x+2,413],[x+42,409],[x+48,422],[x,428]],'#9a8865');
    polygon([[x-41,406],[x-2,411],[x,425],[x-47,419]],'#f1e7c9');polygon([[x+2,411],[x+41,406],[x+47,419],[x,425]],'#ddd1af');
    rect(x-1,412,2,14,'#99876a');rect(x+7,410,2,10,'#ad5643');
    for(const [dx,len] of [[-33,22],[13,21]])for(let y=412;y<419;y+=3)rect(x+dx,y,len,1,'#8f86603b');
    captionPlate(title,x-68,445,136,'数字阅读点 · 位置示意');
  };
  drawArtNouveauDisplayStudy=function(){
    rect(35,100,830,307,galleryPigments.artNouveau);
    softVertical(35,100,830,28,'#86887c22','#86887c00');
    for(const x of [242,406,604,776]){rect(x,120,1,272,'#878c7b40');rect(x+1,120,2,272,'#f6f4e854')}
    rect(35,388,830,3,'#e0ddd1');rect(35,391,830,14,'#b1b1a2');
    rect(35,405,830,3,'#dedbcc');rect(35,408,830,7,'#717b69');
  };
  drawRoom61Woodwork=function(){
    // Existing right-side wood fragment; no invented ornamental motif or new bay.
    rect(613,119,113,288,'#6a4c35');rect(619,125,101,276,'#a47e58');
    rect(623,129,93,266,'#b38e62');rect(624,133,91,261,'#c09b6f');
    for(const x of [635,663,691]){
      rect(x-2,142,18,241,'#78563a');rect(x,144,14,236,'#a07851');rect(x+2,146,2,231,'#d4af7d');rect(x+12,148,2,230,'#6e4d34');
      rect(x+4,149,7,227,'#b68d60');
      polygon([[x-2,164],[x+1,151],[x+9,141],[x+15,140],[x+15,145],[x+10,147],[x+6,155],[x+3,166]],'#705035');
      polygon([[x,163],[x+3,152],[x+10,144],[x+14,143],[x+10,148],[x+6,157],[x+4,166]],'#c5a070');
      for(let y=184;y<365;y+=41){rect(x+5,y,1,23,'#e3bb831c');rect(x+8,y+9,1,27,'#68482b20')}
      rect(x-2,380,18,3,'#d1ab77');
    }
    rect(613,119,113,5,'#e0bc88');rect(613,124,113,3,'#8d6745');
    rect(613,127,3,266,'#c7a270');rect(723,127,3,266,'#4b3f2f');
    rect(611,393,117,4,'#c7a16e');rect(611,397,117,7,'#745138');rect(608,404,123,7,'#ae895e');rect(608,411,123,4,'#584833');
  };
  drawRoom65Fireplace=function(){
    // The documented fireplace remains a decorative object, never an exit.
    // Refine existing stone planes and an unlit grate, without fabricated relief.
    stoneFace(632,201,87,204,'#b29a7e');stoneFace(638,208,75,191,'#d0b99a');
    rect(642,214,67,85,'#846f57');rect(645,217,61,79,'#b69a7b');
    rect(649,222,53,70,'#c8ad8c');rect(649,222,53,2,'#e4cfac');
    rect(652,228,47,2,'#d7bc97');rect(652,282,47,2,'#8d765a');
    for(const x of [638,707]){rect(x,218,3,76,'#ad9272');rect(x,222,1,68,'#ecdbb9')}
    rect(626,295,99,4,'#f0d9b3');rect(626,299,99,7,'#cbb08a');rect(630,306,91,6,'#816b51');
    rect(641,315,69,83,'#675641');rect(646,320,59,74,'#373d32');
    rect(649,323,53,66,'#242e27');rect(649,323,53,3,'#171f1c');
    rect(650,383,50,10,'#5b5a43');rect(652,383,46,2,'#8f8060');
    for(const x of [655,668,681,694]){rect(x,362,3,30,'#6d7158');rect(x,362,1,28,'#c1ae82');rect(x-1,361,5,3,'#8b8d68')}
    rect(651,372,48,3,'#b7a57a');rect(651,375,48,2,'#434d36');
    rect(625,397,101,4,'#e8d3ae');rect(625,401,101,6,'#c4a781');
    rect(622,407,107,8,'#9e8465');rect(620,415,111,4,'#d2b995');
  };
  const originalRoom66=drawRoom66Woodwork;
  drawRoom66Woodwork=function(){
    originalRoom66();
    for(const x of [163,345,527,736]){rect(x+2,125,1,249,'#ddbb862d');rect(x+8,126,2,249,'#2f2d2333')}
    for(const x of [183,365,547])for(let y=153;y<350;y+=51){rect(x+13,y,1,30,'#d7af7b14');rect(x+107,y+13,1,37,'#352a2116')}
    rect(145,393,610,2,'#e1b984');rect(145,400,610,2,'#503b2d');
  };
  // Draw only into cached shells. Coordinates are in the existing 620px world.
  // Finish details are illustrative, with no new doors, exhibits or landmarks.
  function gallerySurface(p,w,family,offset=0,stone=false,dim=false){
    if(!p.createLinearGradient)return;
    const box=(x,y,a,b,c)=>{p.fillStyle=c;p.fillRect(Math.round(x),Math.round(y),a,b)};
    const wash=(y,h,colors)=>{
      const g=p.createLinearGradient(0,y,0,y+h);
      colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
      box(0,y,w,h,g);
    };
    const classic=family==='classical',slate=family==='slate',high=family==='upper';
    const bay=classic?220:slate?145:high?176:family==='middle'?182:family==='portrait'?220:200;
    const start=-((offset%bay)+bay)%bay;
    const paneY=slate?15:high?17:family==='middle'?8:12;
    const paneH=slate?50:family==='middle'?33:42;
    // Thick iron mullions, pale panes, leaded upper lights and broken reflections.
    for(let x=start;x<w;x+=bay){
      const l=x+9,b=bay-18;
      box(l-4,paneY-4,b+8,paneH+8,'#202d32');
      const sky=p.createLinearGradient(0,paneY,0,paneY+paneH);
      sky.addColorStop(0,dim?'#415058':'#77939e');
      sky.addColorStop(.65,dim?'#7e8c89':'#d5e5df');
      sky.addColorStop(1,dim?'#a09e8f':'#fff4cd');
      box(l,paneY,b,paneH,sky);
      for(let i=0;i<paneH-4;i+=3){
        const r=l+18+Math.floor((paneH-i)*.68);
        box(r,paneY+i,13,3,'#fffef641');box(r+18,paneY+i,4,3,'#ffffff54');
      }
      for(let n=1;n<(classic?4:3);n++){
        const j=l+Math.round(b*n/(classic?4:3));
        box(j-2,paneY,4,paneH,'#34454a');box(j+2,paneY,1,paneH,'#eaf0e4');
      }
      box(l,paneY+9,b,2,'#405355');box(l,paneY+11,b,1,'#f3f7e4aa');
      box(l,paneY+paneH-3,b,3,'#4e636578');
      box(x-3,2,6,paneY+paneH+3,'#526064');
      box(x-3,3,1,paneY+paneH,'#8a9792');
      for(const y of [7,paneY+paneH-2])box(x-1,y,2,2,'#c4b99b');
    }
    const base=paneY+paneH+6;
    box(0,base,w,3,'#151f23');box(0,base+3,w,2,'#b5b6a9');
    if(family==='middle'){
      for(let x=0;x<w;x+=bay){
        box(x,base+12,bay,6,'#424947');box(x,base+13,bay,1,'#939384');
        for(let i=0;i<3;i++){
          const a=x+30+i*58;
          box(a,base+17,3,9,'#433d35');box(a-4,base+24,12,8,'#373938');
          box(a-3,base+31,10,3,'#fce6aa');
        }
      }
    }
    if(classic||family==='portrait'){
      box(0,base+6,w,11,'#62574a');
      for(let x=start;x<w;x+=12){
        box(x,base+6,7,8,'#bfb29a');box(x,base+6,2,7,'#e2d8c4');
      }
      box(0,base+17,w,4,'#ece1c5');box(0,base+21,w,3,'#807465');
    }
    wash(101,132,['#171b23a3','#24232435','#34221a00']);
    wash(322,93,['#27182200','#211b2148']);
    if(family==='realism'||family==='portrait'||classic){
      const oak=family==='realism';
      const y=oak?342:376;
      box(0,y,w,415-y,oak?'#594638':'#756e61');
      box(0,y,w,3,'#d3ba90');box(0,y+3,w,4,'#41392f');
      for(let x=start;x<w;x+=96){
        box(x+5,y+9,85,398-y,oak?'#47352d':'#595549');
        box(x+7,y+11,82,395-y,oak?'#745944':'#908675');
        box(x+8,y+11,80,2,'#ffffff29');box(x+7,y+12,2,392-y,'#f1e1bd44');
      }
      box(0,408,w,7,'#38332e');box(0,406,w,2,'#c2a578');
    }
    // Chevron joints on timber, never on stone circulation surfaces.
    if(!stone&&(classic||slate||family==='portrait')){
      const pitch=slate?62:classic?75:56;
      const first=-((offset%(pitch*2)+pitch*2)%(pitch*2));
      p.save();p.beginPath();p.rect(0,415,w,205);p.clip();
      for(let x=first,i=0;x<w;x+=pitch,i++){
        const dir=i%2?-1:1;
        for(let y=391,j=0;y<650;y+=16,j++){
          const tone=Math.abs((x+offset)*31+j*73)%19;
          const a=y+(dir===1?0:22),b=y+(dir===1?22:0);
          p.fillStyle=slate?['#433733','#53423a','#503e38','#56473f'][tone%4]:
            ['#7b604c','#715845','#856952','#866a52','#80604b'][tone%5];
          p.beginPath();p.moveTo(x,a);p.lineTo(x+pitch,b);p.lineTo(x+pitch,b+17);p.lineTo(x,a+17);p.fill();
          for(let k=0;k<pitch;k+=3){
            const v=a+Math.round(dir*22*k/pitch);
            box(x+k,v,3,1,'#25191355');box(x+k,v+1,3,1,'#ffdea438');
            if(k>tone&&k<pitch-6)box(x+k,v+5+tone%6,3,1,'#efcc901f');
          }
          box(x,a,1,16,'#20181052');
        }
      }
      p.restore();
    }
    wash(415,205,['#130f15a6','#1a13142b','#f7c78212','#20171c68']);
    // Light through the transoms breaks into short reflections on polished boards.
    if(!dim&&family!=='middle'){
      const interval=bay*(slate?3:2);
      const first=-((offset%interval+interval)%interval);
      for(let x=first;x<w+bay;x+=interval){
        for(let y=0;y<198;y+=3){
          const dx=x+Math.floor(y*.44)-32;
          const alpha=(.025+.135*Math.sin(Math.PI*y/198))*(y%49<4?.23:1);
          for(let i=0;i<3;i++)box(dx+i*bay*.21,415+y,Math.floor(bay*.19),3,'rgba(255,229,168,'+alpha+')');
        }
      }
      for(let x=first;x<w+bay;x+=interval){
        const g=p.createLinearGradient(0,56,0,411);
        g.addColorStop(0,'#fff4ce24');g.addColorStop(1,'#ffebbf00');
        for(let y=104;y<405;y+=3){
          const l=x+bay*.9-(y-60)*.43;
          box(l,y,Math.round(bay*.49),3,g);box(l-22,y,14,3,g);
        }
      }
    }
  }

  // A glimpse of the far wall and a continuous floor inside the existing opening.
  function passage(p,x,y,half,base,tone){
    if(!p.createLinearGradient||half<12)return;
    const left=x-half,w=2*half,h=base-y;
    const box=(a,b,c,d,color)=>{p.fillStyle=color;p.fillRect(a,b,c,d)};
    const g=p.createLinearGradient(0,y,0,base);
    if(!g?.addColorStop)return;
    for(const [at,c] of [[0,'#131e25'],[.29,'#344549'],[.7,tone],[.9,'#c2b89f'],[1,'#867c67']])g.addColorStop(at,c);
    box(left,y,w,h,g);
    const wall=base-54;
    const transom=y+Math.round(h*.29);
    for(let i=0;i<3;i++){
      const pane=Math.floor((w-20)/3);
      box(left+10+pane*i,transom-17,pane-2,15,'#899c99');
      box(left+10+pane*i,transom-9,pane-2,7,'#d4d2ac');
    }
    box(left,wall-9,w,2,'#d4c3a2');box(left,wall-7,w,8,'#49433c');
    for(const [a,b,c] of [[0,7,'#182525a6'],[7,2,'#e1d6b074'],[w-12,3,'#d5c99a85'],[w-9,9,'#1a20226b']])box(left+a,y,b,h-54,c);
    box(left+9,y+Math.round(h*.29),w-21,3,'#d7d0b475');
    box(left+9,y+Math.round(h*.29)+3,w-21,5,'#1f2b2c54');
    for(let j=0;j<54;j+=2){
      const k=Math.round((54-j)*.24);
      box(left,wall+j,k,2,'#28282584');box(x+half-k,wall+j,k,2,'#342c2199');
      box(left+k+3,wall+j,3,2,'#ffdf954a');
    }
    box(left,y,3,h,'#11191987');box(x+half-3,y,3,h,'#1018188a');
    window.ORSAY_ATELIER?.vista(p,x,y,half,base);
  }
  window.ORSAY_ARCHITECTURE_REFINEMENT=Object.freeze({gallerySurface,passage,version:'2026-11-17',functions:['quietWoodFloor','groundStoneFloor','floor','wall','artworkLight','galleryDoor','galleryOpening','landmarkDoor','trafficLift','stairEntrance','schematicStairEntrance','fCoreStairEntrance','groundStudyDesk','drawArtNouveauDisplayStudy','drawRoom61Woodwork','drawRoom65Fireplace','drawRoom66Woodwork']});
})();

;
// orsay-furniture-refinement.js
// Furniture studies use the existing footprints and source-backed material families.
// They refine the pixel silhouette; they do not assert measured or current placement.
(() => {
  const timber={edge:'#514839',dark:'#6c5a43',body:'#967c58',light:'#c0a477',top:'#d0b58a'};
  function leg(x,y,h,color='#46514b',width=5){
    polygon([[x,y],[x+width,y],[x+width+2,y+h],[x-1,y+h]],color);
    rect(x+1,y+1,1,Math.max(1,h-2),'#b8b49a70');rect(x-2,y+h,width+5,2,'#26332b4d');
  }
  function footShadow(x,y,w){
    polygon([[x+7,y],[x+w-8,y],[x+w+3,y+5],[x+w-2,y+8],[x-3,y+8],[x-7,y+4]],'#30342d1d');
    rect(x+8,y+1,w-16,3,'#242c2520');
  }
  function bench(x,y,w=150,back=false,palette=timber){
    const seatY=y+(back?32:7),floorY=seatY+(back?29:40);
    footShadow(x,floorY-3,w);
    if(back){
      for(const px of [x+13,x+w-19])leg(px,y+4,53,palette.edge,5);
      polygon([[x+4,y+3],[x+w-5,y+3],[x+w-1,y+8],[x+w-3,y+31],[x+2,y+31],[x,y+7]],palette.dark);
      for(let row=0;row<3;row++){
        rect(x+4,y+6+row*8,w-10,6,palette.body);
        rect(x+5,y+6+row*8,w-13,1,palette.light);
      }
      rect(x+7,y+4,w-17,2,palette.top);rect(x+w-6,y+9,3,21,palette.edge);
    }
    for(const px of [x+17,x+w-24])leg(px,seatY+9,back?21:31,palette.edge,7);
    rect(x+21,seatY+25,w-45,4,palette.dark);rect(x+22,seatY+25,w-47,1,palette.light);
    polygon([[x+7,seatY-3],[x+w-9,seatY-3],[x+w-1,seatY+4],[x+1,seatY+4]],palette.top);
    polygon([[x+1,seatY+4],[x+w-1,seatY+4],[x+w-3,seatY+12],[x+3,seatY+12]],palette.dark);
    rect(x+4,seatY+5,w-9,3,palette.body);rect(x+7,seatY-2,w-17,1,palette.light);
    for(let n=1;n<3;n++)rect(x+8,seatY-3+n*2,w-19,1,'#59482f26');
    rect(x+4,seatY+10,w-9,2,palette.edge);
    for(const px of [x+19,x+w-22]){rect(px,seatY+7,2,2,palette.top);rect(px+1,seatY+8,1,1,palette.dark);}
  }
  function loungeChair(x,y){
    footShadow(x-3,y+54,59);
    for(const px of [x+4,x+42])leg(px,y+37,18,'#3d3d35',5);
    polygon([[x+5,y+1],[x+45,y+1],[x+51,y+7],[x+48,y+32],[x+2,y+32],[x,y+7]],'#743c36');
    polygon([[x+7,y+2],[x+43,y+2],[x+47,y+7],[x+45,y+27],[x+4,y+27],[x+3,y+8]],'#b45d4b');
    rect(x+7,y+3,35,2,'#d48568');rect(x+5,y+7,2,17,'#c8765b');rect(x+43,y+9,3,19,'#8b443c');
    polygon([[x+4,y+28],[x+47,y+28],[x+52,y+35],[x+48,y+44],[x+1,y+44],[x-2,y+35]],'#833c35');
    polygon([[x+5,y+29],[x+45,y+29],[x+49,y+34],[x+46,y+38],[x+3,y+38],[x+1,y+34]],'#ce775d');
    rect(x+3,y+38,43,3,'#a54e41');rect(x+7,y+30,34,1,'#e19b74');
  }
  function saucerCup(x,y){
    if(!reduceAmbientMotion?.matches){
      for(let i=0;i<2;i++){
        const phase=(last/2700+x*.17+i*.5)%1;
        for(let j=0;j<5;j++){
          const dx=Math.round(3*Math.sin(phase*7+j*.5+i));
          rect(x+3+dx,y-2-Math.floor(22*phase)-j*2,2,2,phase<.55?'#fff9df85':phase<.82?'#fff9df48':'#fff9df18');
        }
      }
    }
    rect(x-3,y+6,19,2,'#4e47352e');
    polygon([[x-4,y+5],[x+13,y+5],[x+16,y+7],[x+11,y+9],[x-2,y+9],[x-5,y+7]],'#d8d4bd');
    rect(x-1,y,11,7,'#e8e7d7');rect(x,y,8,1,'#fff9e7');rect(x+1,y+1,6,2,'#66513b');
    rect(x+10,y+1,4,5,'#c8cebf');rect(x+11,y+2,2,2,'#8e7c61');rect(x,y+6,9,1,'#b5bcad');
  }
  function petalChair(x,y,blue){
    const c=blue?['#416e70','#78a5a3','#a4c4bb','#568887']:['#786d48','#aea578','#d1c598','#938b60'];
    footShadow(x-2,y+69,34);
    // Fine metal legs and separate upholstered seat distinguish it from a bar stool.
    for(const [dx,back] of [[5,true],[23,true],[2,false],[27,false]])leg(x+dx,y+(back?28:43),back?42:27,'#9d8b5e',3);
    rect(x+5,y+51,22,2,'#83754f');rect(x+6,y+51,20,1,'#c9b986');
    for(const [dx,dy,flip] of [[0,0,false],[14,0,true],[0,15,true],[14,15,false]]){
      polygon([[x+dx+4,y+dy],[x+dx+10,y+dy],[x+dx+14,y+dy+4],[x+dx+14,y+dy+12],[x+dx+10,y+dy+17],[x+dx+4,y+dy+18],[x+dx,y+dy+13],[x+dx,y+dy+5]],c[0]);
      polygon([[x+dx+4,y+dy+2],[x+dx+10,y+dy+2],[x+dx+12,y+dy+5],[x+dx+12,y+dy+11],[x+dx+9,y+dy+15],[x+dx+5,y+dy+16],[x+dx+2,y+dy+12],[x+dx+2,y+dy+5]],flip?c[3]:c[1]);
      rect(x+dx+4,y+dy+2,6,2,c[2]);
    }
    rect(x+13,y+12,2,23,c[0]);
    polygon([[x+2,y+34],[x+25,y+34],[x+31,y+40],[x+28,y+46],[x-1,y+46],[x-3,y+40]],c[0]);
    polygon([[x+3,y+34],[x+24,y+34],[x+28,y+39],[x+25,y+42],[x+1,y+42],[x,y+38]],c[1]);
    rect(x+4,y+35,20,2,c[2]);rect(x+1,y+43,26,2,c[3]);
  }
  function woodCafeTable(x,y){
    footShadow(x-38,y+48,83);
    leg(x-4,y+9,37,'#625c45',7);
    polygon([[x-5,y+42],[x+5,y+42],[x+23,y+48],[x+23,y+51],[x-21,y+51],[x-21,y+48]],'#4b5147');
    rect(x-18,y+47,37,2,'#8b8c70');
    polygon([[x-32,y-7],[x+32,y-7],[x+41,y],[x+41,y+7],[x-41,y+7],[x-41,y]],'#4a382d');
    polygon([[x-31,y-7],[x+31,y-7],[x+40,y],[x+33,y+3],[x-34,y+3],[x-40,y]],'#92704b');
    rect(x-30,y-6,60,2,'#b39567');rect(x-38,y+4,76,2,'#694c36');rect(x-31,y+8,63,3,'#4c4133');
    for(const [dx,dy,w] of [[-26,-2,22],[-11,0,33],[15,-2,13]])rect(x+dx,y+dy,w,1,'#d0af7a38');
    saucerCup(x-6,y-13);
  }
  function gallerySettee(x,w=140,y=399){
    const foot=y+51;
    footShadow(x,foot-2,w);
    for(const lx of [x+13,x+w-19])leg(lx,foot-11,11,'#493b30',6);
    polygon([[x+9,y+1],[x+w-9,y+1],[x+w-3,y+6],[x+w-3,y+29],[x+w-10,y+36],[x+10,y+36],[x+3,y+29],[x+3,y+6]],'#534139');
    for(const [left,right] of [[x+8,x+w/2-2],[x+w/2+2,x+w-8]]){
      rect(left,y+6,right-left,23,'#758579');
      rect(left,y+6,right-left,2,'#a7ab94');
      rect(left,y+9,2,18,'#8e9988');
      rect(right-2,y+9,2,18,'#59685c');
      rect(left+6,y+24,right-left-12,1,'#b6b59c');
      rect(left+2,y+20,right-left-4,7,'#455c50');
      rect(left+3,y+9,right-left-6,11,'#5e786a');
      for(let x=left+10;x<right-5;x+=15){
        rect(x-2,y+14,6,3,'#486054');rect(x,y+12,2,7,'#486054');
        rect(x,y+15,2,2,'#d6bb85');
      }
    }
    polygon([[x+7,y+28],[x+w-7,y+28],[x+w,y+36],[x+w-5,y+41],[x+5,y+41],[x,y+36]],'#a3a68e');
    rect(x+5,y+37,w-10,7,'#52665a');rect(x+8,y+37,w-16,2,'#819280');
    rect(x+8,y+44,w-16,4,'#59463b');rect(x+10,y+44,w-20,1,'#aa8767');
    for(const dx of [2,w-11]){
      rect(x+dx,y+24,9,11,'#6e5543');rect(x+dx+1,y+24,7,2,'#be9973');
    }
  }
  function galleryStoneSeat(x,w){
    const foot=449;
    footShadow(x,foot-1,w);
    for(const sx of [x+11,x+w-35]){
      polygon([[sx,419],[sx+24,419],[sx+22,447],[sx+2,447]],'#a59d86');
      rect(sx+3,425,4,19,'#d0c8ae');rect(sx+17,425,4,20,'#827b67');
      rect(sx+1,446,23,3,'#777264');
    }
    polygon([[x+8,408],[x+w-8,408],[x+w,416],[x+w-3,424],[x+3,424],[x,416]],'#a69b83');
    polygon([[x+8,408],[x+w-8,408],[x+w-2,415],[x+2,415]],'#d0c4a8');
    rect(x+7,415,w-14,2,'#eee4cb');rect(x+5,421,w-10,2,'#8c806a');
    rect(x+w*.31,412,w*.25,1,'#f5f0df75');
  }
  function galleryPrintCabinet(x,w){
    footShadow(x,447,w);
    for(const sx of [x+7,x+w-13])leg(sx,436,11,'#4e473a',6);
    polygon([[x+5,401],[x+w-5,401],[x+w,407],[x+w,438],[x,438],[x,407]],'#52554a');
    rect(x+3,407,w-6,30,'#716c58');rect(x+6,409,w-12,1,'#b7a78a');
    for(let row=0;row<3;row++){
      const sy=411+row*8;
      rect(x+6,sy,w-12,7,'#8e8067');rect(x+6,sy,w-12,1,'#ab9978');
      rect(x+w/2-4,sy+3,8,2,'#cbc3a2');rect(x+w/2-3,sy+5,6,1,'#484438');
    }
    polygon([[x+6,399],[x+w-6,399],[x+w+2,404],[x+w,408],[x,408],[x-2,404]],'#a9997e');
    rect(x+6,400,w-12,2,'#d0bc95');rect(x+2,406,w-4,2,'#675f4e');
  }
  function galleryBentChair(x){
    footShadow(x+1,448,52);
    for(const dx of [8,37])leg(x+dx,427,21,'#554333',5);
    polygon([[x+7,419],[x+4,407],[x+7,396],[x+15,392],[x+34,392],[x+42,397],[x+46,407],[x+42,419],[x+38,419],[x+41,407],[x+37,399],[x+31,397],[x+17,397],[x+11,400],[x+9,408],[x+12,419]],'#72533b');
    rect(x+15,393,20,2,'#c29970');rect(x+24,399,4,19,'#997650');
    polygon([[x+11,419],[x+39,419],[x+47,425],[x+44,432],[x+5,432],[x+2,425]],'#5b4b38');
    polygon([[x+12,419],[x+38,419],[x+44,425],[x+7,425]],'#a38c62');
    rect(x+8,426,32,3,'#88754f');rect(x+9,426,29,1,'#cbb28a');
  }
  const galleryFurnishing={
    '0-1':['settee',532,153], '0-2':['stone',353,149], '0-3':['oak',542,164],
    '0-4':['stone',554,167], '0-5':['oak',309,162], '0-6':['stone',547,178],
    '0-8a':['oak',497,144], '0-8b':['drawers',352,104], '0-8c':['settee',563,125],
    '0-9':['oak',614,133], '0-9bis':['drawers',526,107], '0-10a':['settee',556,139],
    '0-11':['stone',465,125], '0-12':['oak',508,156], '0-13':['stone',545,152],
    '0-14':['settee',588,146], '0-18':['oak',271,137],
    '2-57':['drawers',585,102], '2-58':['stone',337,155], '2-59':['settee',271,131],
    '2-60':['drawers',489,101], '2-61':['chair',614], '2-62':['drawers',275,107],
    '2-63':['chair',337], '2-64':['drawers',294,119], '2-65':['chair',607],
    '2-66':['drawers',293,116], '2-68':['drawers',612,79], '2-70':['oak',272,127],
    '2-71':['settee',273,123], '2-72':['chair',334],
    '5-29':['oak',339,111], '5-30':['stone',383,128], '5-31':['settee',334,139],
    '5-32':['oak',583,151], '5-33':['drawers',175,105], '5-34':['settee',388,144],
    '5-35':['stone',340,116], '5-37':['oak',2211,133],
    '5-38':['stone',515,154], '5-39':['oak',553,165], '5-40':['stone',322,143],
    '5-41':['drawers',291,112], '5-43':['oak',295,138], '5-44':['settee',554,150],
    '5-45':['settee',601,151], '5-47':['drawers',341,137]
  };
  function galleryFurniture(zone){
    const furnishing=galleryFurnishing[zone];
    if(!furnishing)return false;
    // Presentation furnishings sit against the wall, north of the walking
    // plane. Coordinates describe the Demo, not the museum's installed furniture.
    const [style,x,width]=furnishing;
    if(window.ORSAY_RECAST?.furniture(ctx,x,width,style))return true;
    if(style==='settee')gallerySettee(x,width);
    else if(style==='stone')galleryStoneSeat(x,width);
    else if(style==='drawers')galleryPrintCabinet(x,width);
    else if(style==='chair')galleryBentChair(x);
    else bench(x,400,width);
    window.ORSAY_ATELIER?.furniture(ctx,x,width||50,style);
    return true;
  }
  casework=function(){gallerySettee(1130,140,391);loungeChair(1455,402);};
  archiveReadingStand=function(x){
    footShadow(x-34,484,68);
    for(const dx of [-26,20])leg(x+dx,436,44,'#574d3f',7);
    rect(x-22,473,46,4,'#716049');rect(x-21,473,44,1,'#bb9d73');
    polygon([[x-40,415],[x+32,415],[x+44,432],[x+40,440],[x-35,440],[x-42,432]],'#594938');
    polygon([[x-37,416],[x+31,416],[x+41,431],[x-36,431]],'#a38966');
    rect(x-35,433,75,2,'#cfb58c');rect(x-33,437,72,2,'#473b31');
    polygon([[x-31,416],[x-3,419],[x+28,416],[x+35,427],[x,431],[x-27,427]],'#f0e0bf');
    rect(x-1,419,2,11,'#a99272');
    for(let n=0;n<3;n++){
      rect(x-24+n,420+n*2,16,1,'#ae9f85');
      rect(x+6,420+n*2,18,1,'#b5a788');
    }
  };
  cafeSeat=function(x,back=false){
    const y=back?450:532;
    petalChair(x-57,y-22,false);petalChair(x+36,y-22,true);
    woodCafeTable(x,y);
  };
  function terraceChair(x,y){
    footShadow(x-3,y+55,34);
    for(const [dx,b] of [[4,true],[23,true],[1,false],[27,false]])leg(x+dx,y+(b?8:35),b?47:20,'#4e6659',3);
    polygon([[x+3,y+1],[x+23,y+1],[x+29,y+6],[x+27,y+32],[x+1,y+32],[x-1,y+6]],'#37594f');
    rect(x+3,y+6,21,20,'#8da58d');rect(x+3,y+5,21,2,'#bdc4a3');
    for(let i=0;i<4;i++)rect(x+6+i*5,y+8,2,17,i%2?'#647f6e':'#d0c9a1');
    polygon([[x+1,y+30],[x+27,y+30],[x+31,y+36],[x+27,y+41],[x-2,y+41],[x-3,y+36]],'#375b4f');
    polygon([[x+3,y+31],[x+26,y+31],[x+28,y+35],[x+25,y+37],[x,y+37],[x,y+34]],'#92aa90');
    rect(x+2,y+32,23,2,'#b2bea0');rect(x+2,y+39,25,2,'#658371');
  }
  terraceTable=function(x,y){
    terraceChair(x-22,y+5);terraceChair(x+65,y+5);
    footShadow(x-11,y+55,84);
    leg(x+27,y+18,35,'#435d50',7);
    polygon([[x+25,y+49],[x+34,y+49],[x+52,y+54],[x+49,y+58],[x+12,y+58],[x+9,y+54]],'#4b6354');
    rect(x+13,y+53,35,2,'#a0aa8c');
    polygon([[x,y+3],[x+62,y+3],[x+73,y+13],[x+73,y+18],[x-11,y+18],[x-11,y+13]],'#706f5a');
    polygon([[x,y+3],[x+62,y+3],[x+72,y+12],[x+64,y+14],[x-2,y+14],[x-10,y+12]],'#e2d6bb');
    rect(x+2,y+4,58,2,'#f6e7c5');rect(x-8,y+15,77,2,'#acaa8b');
    rect(x+17,y+9,35,1,'#c2b69755');saucerCup(x+16,y-1);
  };
  function gareChair(x,y){
    footShadow(x-4,y+59,36);
    for(const [dx,back] of [[3,true],[25,true],[0,false],[28,false]])leg(x+dx,y+(back?3:38),back?56:21,'#3e5548',3);
    polygon([[x+2,y],[x+25,y],[x+29,y+4],[x+29,y+31],[x-1,y+31],[x-1,y+5]],'#2f5247');
    rect(x+3,y+4,22,22,'#597d67');rect(x+4,y+4,20,2,'#8ba18a');
    for(let i=0;i<3;i++){rect(x+5+i*7,y+8,4,13,'#6f8b72');rect(x+6+i*7,y+8,1,13,'#829d80');}
    polygon([[x+1,y+29],[x+26,y+29],[x+31,y+35],[x+28,y+40],[x-3,y+40],[x-4,y+35]],'#3a5b49');
    rect(x,y+31,27,5,'#7c9276');rect(x+3,y+31,22,1,'#a4b197');rect(x-1,y+38,29,2,'#52735b');
  }
  function gareFurniture(){
    // Keep the existing upholstered banquette and counter footprints.
    footShadow(276,438,297);
    rect(278,348,291,77,'#927c5c');rect(280,346,287,4,'#b6a07a');
    for(let n=0;n<7;n++){
      const x=284+n*40;
      polygon([[x+2,350],[x+35,350],[x+38,354],[x+38,410],[x,410],[x,355]],'#c6b18b');
      rect(x+3,352,31,3,'#e1cda5');rect(x+3,356,2,50,'#d7c199');rect(x+35,357,2,51,'#a58d68');
      rect(x+18,370,2,3,'#ab936f');
    }
    polygon([[278,412],[568,412],[574,421],[568,432],[277,432],[274,421]],'#405e4b');
    rect(280,414,284,8,'#8c9e7c');rect(281,414,282,2,'#b2ba93');rect(280,425,284,5,'#5c795c');
    for(let x=321;x<563;x+=40)rect(x,415,1,14,'#4a684f');
    for(const x of [288,548])leg(x,431,15,'#61533f',7);
    footShadow(603,440,224);
    rect(608,378,214,64,'#3f5c4f');rect(613,385,204,48,'#6c8570');
    for(let i=0;i<5;i++){
      const x=618+i*39;rect(x,389,33,39,'#526e5a');rect(x+2,391,29,2,'#8a9d7d');rect(x+31,391,2,34,'#344f42');
    }
    rect(612,434,207,6,'#314c3f');rect(616,440,7,7,'#484f3f');rect(807,440,7,7,'#484f3f');
    polygon([[608,366],[817,366],[827,373],[827,379],[603,379],[603,373]],'#7d7560');
    polygon([[608,366],[817,366],[825,372],[816,374],[610,374],[604,371]],'#e2d4b3');rect(609,367,207,2,'#f5e5bf');rect(604,376,221,3,'#a79a79');
    rect(623,325,184,40,'#40564c');rect(628,330,174,29,'#8ca89a');
    polygon([[630,331],[799,331],[790,337],[639,337]],'#d4e0ce55');
    rect(632,332,3,25,'#e3e9d5');rect(710,329,3,31,'#4c6c5d');rect(625,359,180,6,'#536958');
    for(const x of [646,673,738,765]){rect(x,349,18,7,'#b39455');rect(x+3,346,12,4,'#dcc18b');rect(x+5,346,7,1,'#eee0b0');}
    for(const x of [346,503]){
      ctx.save();ctx.translate(0,62);
      const seated=window.ORSAY_RECAST?.furniture(ctx,x-65,130,'bistro');
      ctx.restore();if(seated)continue;
      footShadow(x-43,505,87);leg(x-4,461,42,'#455548',7);
      polygon([[x-5,500],[x+5,500],[x+24,506],[x+21,510],[x-21,510],[x-24,506]],'#465448');
      rect(x-19,504,39,2,'#83917b');
      polygon([[x-32,447],[x+32,447],[x+41,454],[x+41,462],[x-41,462],[x-41,454]],'#8d8166');
      polygon([[x-31,447],[x+31,447],[x+40,454],[x+32,457],[x-32,457],[x-40,454]],'#e0d2b2');
      rect(x-31,448,61,2,'#f6e7c5');rect(x-38,458,76,2,'#b8aa87');saucerCup(x-7,439);
      gareChair(x+29,470);
    }
  }
  function restaurantFurniture(){
    for(const x of [176,362,548,734]){
      footShadow(x-68,473,138);
      for(const dx of [-53,36]){
        const cx=x+dx;
        // The museum identifies translucent contemporary Foggini chairs.
        polygon([[cx+3,394],[cx+8,387],[cx+22,385],[cx+30,393],[cx+29,435],[cx+2,435],[cx,405]],'#a57e4c85');
        polygon([[cx+5,396],[cx+10,390],[cx+21,389],[cx+27,395],[cx+25,429],[cx+6,429]],'#e3bd7b83');
        for(const [px,py,w,h] of [[7,397,2,25],[12,392,2,30],[18,396,2,25],[23,399,2,22]])rect(cx+px,py,w,h,'#fff0b36b');
        polygon([[cx+3,431],[cx+27,431],[cx+31,438],[cx+27,444],[cx,444],[cx-2,438]],'#b08a51c9');
        rect(cx+3,433,23,4,'#e0bf82b3');rect(cx+5,433,18,1,'#fff1bcaa');
        for(const [px,b] of [[4,true],[24,true],[1,false],[27,false]])leg(cx+px,b?424:441,b?50:33,'#b49b68b3',3);
      }
      leg(x-36,437,36,'#827254',5);leg(x+30,437,36,'#827254',5);
      polygon([[x-52,413],[x+52,413],[x+62,424],[x+57,449],[x-57,449],[x-62,424]],'#c8b99a');
      polygon([[x-52,413],[x+52,413],[x+61,423],[x+54,426],[x-54,426],[x-61,423]],'#fcf1d6');
      polygon([[x-60,425],[x+60,425],[x+55,448],[x-55,448]],'#e6d8b9');
      for(const [dx,w] of [[-49,3],[-22,2],[17,3],[47,3]]){
        polygon([[x+dx,426],[x+dx+w,426],[x+dx+w+2,447],[x+dx-1,447]],dx<0?'#fff2d4':'#c6b690');
      }
      rect(x-51,414,102,1,'#fff9e6');rect(x-54,447,108,2,'#bcad8c');
      for(const px of [-26,26]){
        polygon([[x+px-9,417],[x+px+7,417],[x+px+11,420],[x+px+7,423],[x+px-9,423],[x+px-12,420]],'#e0dbc4');
        rect(x+px-7,418,14,3,'#fff9e7');rect(x+px-4,419,8,1,'#c5c8b6');
        rect(x+px-16,417,1,8,'#889486');rect(x+px+14,417,2,8,'#9fa392');
      }
      rect(x-4,406,7,9,'#819a87');rect(x-3,406,2,8,'#d7e1cc');rect(x-7,403,14,3,'#a5b19b');rect(x-4,399,8,4,'#d6c99f');
    }
  }
  function serviceLedge(){
    footShadow(93,426,99);rect(98,392,88,33,'#405d4e');
    for(let i=0;i<4;i++){const x=103+i*20;rect(x,397,16,23,'#78906f');rect(x+1,398,13,2,'#a7b18b');rect(x+14,399,2,20,'#314c40');}
    rect(95,422,94,5,'#304a3e');
    polygon([[95,380],[189,380],[194,386],[192,391],[91,391],[90,386]],'#9b967a');
    rect(95,381,94,3,'#efe1bd');rect(92,387,100,2,'#c5bd98');
  }
  function clockRoomCabinet(){
    footShadow(374,440,73);
    for(const x of [378,435])leg(x,432,13,'#3f4d40',6);
    polygon([[374,372],[446,372],[448,435],[373,435]],'#354c40');
    rect(377,376,66,54,'#657b60');rect(377,376,66,3,'#8da180');
    for(const x of [382,411]){
      rect(x,384,26,43,'#3f5c47');rect(x+2,386,22,38,'#72886a');
      rect(x+3,387,19,2,'#95a080');rect(x+22,390,2,32,'#536b50');
    }
    rect(403,398,2,8,'#c4b388');rect(414,398,2,8,'#c4b388');
    rect(376,430,68,6,'#3c5745');rect(375,432,71,2,'#293f34');
    polygon([[374,364],[445,364],[451,369],[450,375],[369,375],[368,369]],'#8c7756');
    polygon([[374,364],[445,364],[450,369],[444,371],[374,371],[369,369]],'#c5b086');
    rect(375,365,68,2,'#e6d4ac');rect(370,372,79,2,'#a08b65');
    for(const x of [382,404,426]){
      rect(x+1,345,12,20,'#827454');rect(x,344,11,20,'#d5c39a');
      rect(x+2,346,7,13,'#eee4c5');rect(x+2,346,7,2,'#fff0d1');
      rect(x+2,360,7,2,'#8a8669');rect(x-1,364,15,2,'#ad9871');
    }
  }
  function terraceBarCounter(x){
    rect(x-12,377,211,50,'#365442');rect(x-8,382,202,40,'#758b67');
    for(let px=x-5;px<x+190;px+=26){
      rect(px,384,21,35,'#3c604b');rect(px+2,386,17,29,'#617d5d');
      rect(px+3,387,14,2,'#9ca97e');rect(px+17,388,2,26,'#476748');
    }
    rect(x-13,422,213,6,'#334d3b');rect(x-12,423,210,2,'#587454');
    rect(x-17,429,221,4,'#263e32');rect(x-17,426,221,3,'#536b50');
    polygon([[x-11,367],[x+198,367],[x+205,373],[x+204,380],[x-17,380],[x-18,373]],'#847b5f');
    polygon([[x-11,367],[x+198,367],[x+204,372],[x+196,375],[x-10,375],[x-17,372]],'#d2c39d');
    rect(x-10,368,206,2,'#efe0b7');rect(x-15,376,217,2,'#ae9d78');
    for(const [dx,dy,w,h] of [[17,359,16,10],[143,354,24,15]]){
      rect(x+dx,dy,w,h,'#958b6b');rect(x+dx+2,dy,w-4,2,'#d9ceaa');
      rect(x+dx+3,dy+4,w-6,2,'#b8ad88');rect(x+dx+3,dy+8,w-6,2,'#c6bb94');
      if(h>10)rect(x+dx+3,dy+12,w-6,2,'#aaa07d');
    }
  }

  drawCafeDeLaGare=function(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell('groundCafe',SIDE_W,H)){
  rect(0,0,SIDE_W,415,'#ded4bf');floor();
  rect(0,415,SIDE_W,205,'#c0b39b');rect(0,415,SIDE_W,5,'#8b826d');
  for(let y=425;y<620;y+=43){
    rect(0,y,SIDE_W,2,'#d9cdb5');
    for(let x=(Math.floor(y/43)%2)*70-140;x<SIDE_W;x+=140){rect(x,y+2,2,40,'#9c927c');rect(x+5,y+5,130,2,'#d1c5ad55')}
  }
  rect(0,590,SIDE_W,30,'#6f65512b');
  rect(0,0,SIDE_W,86,'#ece5d4');
  for(const x of [80,315,550,785]){
    rect(x-7,0,53,93,'#bdb5a1');rect(x,0,39,89,'#e2dccb');rect(x+5,0,28,89,'#f3ebd9');
    rect(x-10,85,59,10,'#aaa18d');rect(x-6,83,51,5,'#f3ebd9');
    for(const y of [22,61])for(const dx of [7,27]){rect(x+dx,y,4,4,'#b7ae98');rect(x+dx,y,3,2,'#d2c8b3')}
  }
  rect(0,95,SIDE_W,17,'#bdb49e');rect(0,95,SIDE_W,5,'#f3e9d3');rect(0,112,SIDE_W,6,'#9a947e');
  rect(0,118,SIDE_W,270,'#dfd4bd');
  for(let y=159;y<372;y+=40)rect(32,y,SIDE_W-64,2,'#eee4ce88');
  for(const x of [44,846]){rect(x,118,13,276,'#bdb49b');rect(x+3,118,7,276,'#e9dfc8');rect(x-5,389,23,16,'#b4a78a')}
  rect(0,390,SIDE_W,10,'#b7a98d');rect(0,400,SIDE_W,7,'#e9ddc2');rect(0,407,SIDE_W,8,'#8d826a');
  for(const x of [340,504]){
    rect(x-2,205,4,48,'#827357');rect(x-22,252,44,5,'#b5955d');rect(x-18,257,36,5,'#e9d5a3');
    polygon([[x-15,264],[x+15,264],[x+46,332],[x-46,332]],'#f6e5b41a');
  }
  }
  gareFurniture();
  label('CAFÉ DE LA GARE',85,116,21,'#344a4b');label(scene.clientWidth<620?'运营方室内照：梁、卡座、柜台':'运营方室内照参考：浅色钢梁、米色卡座、深绿椅与柜台',scene.clientWidth<620?425:245,260,11,'#304347','sans-serif');
  stairEntrance(130,219,100,184);label('↑ 经示意楼梯返回 0 层中央通道',76,324,12,'#f7e8d0','sans-serif');label(scene.clientWidth<620?'照片未定年 · 布局与入口待核':'照片拍摄日未知；家具数量、布局、入口和楼梯位置均未核',scene.clientWidth<620?540:420,278,11,'#304347','sans-serif');
  visitor(725,305,'#4c5e56','down','host','cafeHostWoman');
  const serving=!reduceAmbientMotion?.matches&&t%10600>7400;
  visitor(260,370,'#475b51',serving?'left':'down','host','cafeHostMan');
  visitor(237,468,'#9a7264',serving?'left':'up','guest','cafeGuestWoman');visitor(198,520,'#697887','up','guest','cafeGuestOlder');
  waitingRope(185,526,96);
  sprite(t);
};

  drawMuseumRestaurant=function(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell('restaurant',SIDE_W,H)){
  floor();rect(0,0,SIDE_W,415,'#e5d8bd');
  // Quiet ceiling colour fields indicate historic decoration without inventing a mural.
  rect(0,0,SIDE_W,115,'#b29b79');rect(12,7,SIDE_W-24,95,'#e8d3ad');rect(30,13,SIDE_W-60,80,'#f2e3c6');
  polygon([[129,19],[771,19],[726,84],[174,84]],'#ae8c64');polygon([[138,23],[762,23],[722,79],[178,79]],'#d7bc95');
  polygon([[166,31],[734,31],[709,70],[191,70]],'#b89880');polygon([[170,34],[730,34],[707,66],[193,66]],'#cbb19a');
  for(const x of [48,794]){rect(x,25,58,48,'#c0a478');rect(x+4,29,50,40,'#ecdbb8');rect(x+16,39,26,20,'#d6bf98')}
  rect(0,102,SIDE_W,6,'#a58b62');rect(0,108,SIDE_W,8,'#f0dfbc');rect(0,116,SIDE_W,5,'#c9b08a');
  for(let x=20;x<SIDE_W;x+=24)rect(x,110,9,4,'#b39b71');
  for(const x of [122,308,494,680]){
    rect(x-7,147,132,226,'#bfa782');rect(x-4,150,126,220,'#f4e7c9');
    rect(x+4,159,110,202,'#a18e70');rect(x+9,164,100,192,'#708c84');
    rect(x+15,170,88,179,'#c0d1c3');rect(x+15,170,42,179,'#dce4d2');
    rect(x+15,294,88,55,'#afc3b4');rect(x+55,164,7,192,'#ece5ca');rect(x+9,228,100,6,'#d7d9bf');
    rect(x+19,174,4,111,'#f1f0d8');rect(x+66,174,3,111,'#e1e9d2');
    rect(x-12,139,142,6,'#a78c62');rect(x-16,145,150,6,'#ebdab6');rect(x-10,371,138,8,'#aa9470');rect(x-14,368,146,5,'#f3e4c4');
    rect(x+17,382,84,15,'#d4c29e');rect(x+20,385,78,2,'#b5a17b');
  }
  for(const x of [88,274,460,646,832]){
    rect(x,128,19,270,'#c8b590');rect(x+4,134,11,256,'#eee0c0');rect(x+6,143,3,242,'#f7ebd0');
    rect(x-5,128,29,7,'#d3b989');rect(x-8,135,35,5,'#efdfba');rect(x-5,394,29,9,'#b8a17a');
  }
  rect(0,401,SIDE_W,8,'#efe1c3');rect(0,409,SIDE_W,6,'#7c705b');
  }
  restaurantFurniture();
  polygon([[144,484],[219,484],[267,594],[160,594]],'#f4e9c91a');polygon([[516,484],[591,484],[639,594],[532,594]],'#f4e9c916');
  label(scene.clientWidth<620?'奥赛餐厅':'RESTAURANT DU MUSÉE D’ORSAY',scene.clientWidth<620?400:181,151,19,scene.clientWidth<620?'#263b40':'#fff2d9');label(scene.clientWidth<620?'旧酒店餐厅 · 壁画与座椅据馆方介绍':'旧酒店餐厅 · 天顶壁画与当代座椅据馆方介绍',scene.clientWidth<620?390:165,182,12,scene.clientWidth<620?'#263b40':'#fff2d9','sans-serif');
  galleryDoor(90);label('← D 交通区方向 · 真实公众入口待核',64,324,12,'#fff2d9','sans-serif');
  label('↑ 抬头读建筑',441,324,12,'#fff2d9','sans-serif');
  label('壁画图案、桌椅数目及具体方位为示意',491,276,11,'#fff2d9','sans-serif');sprite(t);
};

  drawWestCafe=function(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawTerrace('cafeWest',SIDE_W,H)){terraceSkyline();terracePaving();terraceRailing()}
  // Refine the existing distant stone silhouette without inventing a named sculpture.
  rect(697,319,112,95,'#b8b099');rect(704,322,98,84,'#d7ccb2');rect(794,325,8,81,'#aea58d');
  rect(688,309,130,12,'#e6d9bc');rect(707,282,93,27,'#d9ceb5');rect(717,268,73,14,'#e9dfc4');
  rect(731,258,44,10,'#c6bea6');rect(690,412,128,11,'#a99d82');rect(685,423,139,5,'#ebe0c2');
  polygon([[688,428],[815,428],[847,457],[720,457]],'#6d705936');
  terraceTable(399,431);terraceTable(710,477);
  serviceLedge();terraceCupSign(140,345);
  rect(192,609,136,5,'#f0e0bb');rect(192,615,136,5,'#8f866e');
  label('↓ 返回露台 · 分段示意',118,301,12,'#263b40','sans-serif');
  label('CAFÉ · 馆方图示；柜台位置未知',99,248,13,'#263b40','sans-serif');label('露台西端 · 家具与石雕的具体站位未核',289,455,14,'#263b40');sprite(t);
};
  // Used by the small, explicit inline replacements in the base scene functions.
  window.ORSAY_FURNITURE=Object.freeze({bench,casework:()=>casework(),galleryFurniture,gareFurniture,restaurantFurniture,serviceLedge,clockRoomCabinet,terraceBarCounter});
})();

;
// orsay-continuous-rooms.js
// Join existing horizontal groups. Room coordinates, doors, interactions and
// visit records remain owned by the ordinary walking code.
(() => {
  const order=['core5','west28','west29','west30','west31','west32','west33','west','main'];
  const defaults={core5:900,west28:680,west29:600,west30:670,west31:600,west32:1080,west33:470,west:670,main:3150};
  // Only existing bidirectional side crossings. Keep cross-walls, stair and lift links separate.
  const sideOrders=[
    ['room3','room2','room1'],['room6','room5','room4'],['room11','room12','room13'],
    ['room39','room40'],['room43','room44','room45','room46','room47'],
    ['room55','room58','room59'],['room56','room57','room60'],
    ['room61','room64','room65'],['room62','room63'],
    ['room68','room69a','room69b'],['room70','room71','room72']
  ];
  function createLayout(widths=defaults,chain=order){
    let offset=0;
    return chain.map((zone,index)=>{
      const width=Number(widths[zone]);
      if(!Number.isFinite(width)||width<=110)throw new Error('Invalid continuous room width: '+zone);
      const item={zone,width,offset,left:index?54:0,right:index===chain.length-1?width:width-56};
      offset+=width-110;
      return item;
    });
  }
  function project(layout,zone,x,viewport){
    const item=layout.find(room=>room.zone===zone);
    if(!item||!Number.isFinite(viewport)||viewport<=0)return null;
    const last=layout[layout.length-1],total=last.offset+last.width;
    const globalX=item.offset+x;
    const globalCamera=Math.max(0,Math.min(Math.max(0,total-viewport),globalX-viewport*.43));
    return {globalX,globalCamera,camera:globalCamera-item.offset,center:Math.max(0,(viewport-total)/2),viewport,total,item};
  }
  function seamPlayerFragment(item,x,y){
    if(!item||y<350||y>455)return null;
    const left=Math.round(x)-32,top=Math.round(415+(y-281)*205/339)-72,width=64,height=128;
    if(item.left>0&&left<item.left&&left+width>item.left)return {left,top,width,height,clipLeft:0,clipRight:left+width-item.left};
    if(item.right<item.width&&left<item.right&&left+width>item.right)return {left,top,width,height,clipLeft:item.right-left,clipRight:0};
    return null;
  }
  const api={createLayout,project,seamPlayerFragment,capturing:false,active:()=>false,offset:()=>0,seam:()=>false,preparePosition:()=>null,beforeDraw(){},afterDraw(){},drawPlayerFragment(){}};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(typeof window==='undefined')return;
  window.ORSAY_CONTINUOUS_ROOMS=api;
  if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof player==='undefined')return;
  const stage=document.getElementById('scene'),world=document.getElementById('world'),images=document.getElementById('sceneImages');
  if(!stage||!world||!images||typeof world.cloneNode!=='function')return;
  const layout=createLayout({...westWidths,core5:SIDE_W,main:W});
  const sideWidths=Object.fromEntries(sideOrders.flat().map(zone=>[zone,SIDE_W]));
  const layouts=[layout,...sideOrders.map(chain=>createLayout(sideWidths,chain))];
  const byZone=new Map(layouts.flatMap(group=>group.map(item=>[item.zone,{group,item}])));
  const cache=new Map(),padding=180;
  let host=null,view=null,playerLayer=null;
  const styles=(node,values)=>Object.assign(node.style,values);
  function active(){return byZone.has(player.zone)&&!stairWalk&&!liftRide&&!cachinBendWalk;}
  function offset(){return active()?byZone.get(player.zone).item.offset:0;}
  function seam(side){
    if(!active())return false;
    const {item}=byZone.get(player.zone);
    return side==='left'?item.left>0:item.right<item.width;
  }
  function ensureHost(){
    if(host)return;
    host=document.createElement('div');host.id='continuousRooms';host.className='continuous-room-neighbors';host.setAttribute('aria-hidden','true');
    styles(host,{position:'absolute',inset:'0',overflow:'hidden',pointerEvents:'none',zIndex:'0'});
    stage.insertBefore(host,world);
  }
  function placement(item,projection,scale){
    return {left:`${(projection.center+item.offset-projection.globalCamera)*scale}px`,transform:`scale(${scale})`,clipPath:`inset(0 ${W-item.right}px 0 ${item.left}px)`};
  }
  function preparePosition(){
    if(!active()){if(host){host.hidden=true;host.dataset.active='false';}if(playerLayer)playerLayer.hidden=true;view=null;return null;}
    const group=byZone.get(player.zone).group;
    const scale=Math.max(.01,stage.clientHeight/H),projection=project(group,player.zone,player.x,stage.clientWidth/scale);
    if(!projection)return null;
    view={...projection,scale};camera=projection.camera;
    styles(world,placement(projection.item,projection,scale));
    const boundary=document.getElementById('sceneBoundary');if(boundary)boundary.hidden=true;
    return {center:projection.center,scale};
  }
  const imageState=nodes=>nodes.map(image=>`${image.currentSrc||image.src}|${image.naturalWidth}|${image.naturalHeight}|${!!image.failed}|${!!image.requested}`).join(';');
  function capture(item,time,signature){
    const savedPlayer={...player},savedCamera=camera,savedWorld=world.style.cssText,savedImages=images.style.cssText;
    const savedVisible=[...visibleSceneImages];
    const entry=cache.get(item.zone)||{pane:document.createElement('div')};
    entry.pane.dataset.room=item.zone;entry.pane.setAttribute('aria-hidden','true');
    styles(entry.pane,{position:'absolute',top:'0',height:`${H}px`,width:`${item.right-item.left}px`,overflow:'hidden',transformOrigin:'top left',pointerEvents:'none'});
    try{
      api.capturing=true;
      // Drawing has no traffic side effects. Keep floor labels and visit state
      // untouched; each group remains on a single level.
      player.zone=item.zone;player.x=Math.max(54,Math.min(item.width-56,view.globalX-item.offset));
      camera=view.globalCamera-item.offset;
      styles(world,placement(item,view,view.scale));
      draw(time);
      const raster=document.createElement('canvas'),width=item.right-item.left;
      raster.width=width;raster.height=H;raster.setAttribute('aria-hidden','true');
      styles(raster,{position:'absolute',left:'0',top:'0',width:`${width}px`,height:`${H}px`,transform:'none',clipPath:'none'});
      raster.getContext('2d').drawImage(world,item.left,0,width,H,0,0,width,H);
      const photoLayer=document.createElement('div');photoLayer.className='scene-images';photoLayer.setAttribute('aria-hidden','true');
      styles(photoLayer,{left:`${-item.left}px`,top:'0',transform:'none',clipPath:'none'});
      const dependencies=[...visibleSceneImages];
      for(const image of dependencies)if(!image.hidden&&image.naturalWidth>0){
        const copy=image.cloneNode(true);copy.removeAttribute('id');photoLayer.appendChild(copy);
      }
      const labelLayer=stage.querySelector(':scope > .scene-labels')?.cloneNode(true);
      if(labelLayer){labelLayer.removeAttribute('id');styles(labelLayer,{left:`${-item.left}px`,top:'0',transform:'none',clipPath:'none'});}
      entry.pane.replaceChildren(raster,photoLayer,...(labelLayer?[labelLayer]:[]));
      // Moving figures need only a narrow strip. Keep the architecture and images cached.
      if(window.ORSAY_PEOPLE?.hasAudience?.(item.zone)){
        const strip=document.createElement('canvas');
        strip.width=width;strip.height=144;
        styles(strip,{position:'absolute',left:'0',top:'376px',width:width+'px',height:'144px',transform:'none'});
        entry.audience=strip.getContext('2d');
        entry.audience.translate(-item.left,-376);
        entry.pane.insertBefore(strip,photoLayer);
      }
      entry.images=dependencies;entry.imageState=imageState(dependencies);entry.signature=signature;
      cache.set(item.zone,entry);
      if(entry.pane.parentNode!==host)host.appendChild(entry.pane);
      return entry;
    }finally{
      Object.assign(player,savedPlayer);camera=savedCamera;world.style.cssText=savedWorld;images.style.cssText=savedImages;
      visibleSceneImages.clear();for(const image of savedVisible)visibleSceneImages.add(image);
      api.capturing=false;
    }
  }
  function beforeDraw(time){
    if(api.capturing)return;
    if(playerLayer)playerLayer.hidden=true;
    if(!active()){if(host){host.hidden=true;host.dataset.active='false';}view=null;return;}
    preparePosition();if(!view)return;
    ensureHost();host.hidden=false;host.dataset.active='true';
    const needed=new Set();
    for(const item of byZone.get(player.zone).group){
      const left=item.offset+item.left,right=item.offset+item.right;
      if(right<view.globalCamera-padding||left>view.globalCamera+view.viewport+padding)continue;
      needed.add(item.zone);
      if(item.zone===player.zone)continue;
      // Refresh a cached room when a new part approaches the viewport, on a
      // resize, or as one of its requested images finishes loading/falls back.
      let signature=`${window.ORSAY_RECAST?.revision||0}:${stage.clientWidth}:${stage.clientHeight}:${document.getElementById('floorName')?.textContent}:${Math.floor((view.globalCamera-item.offset)/padding)}`;
      if(item.zone==='west28')signature+=`:${Math.floor(Date.now()/60000)}`;
      let entry=cache.get(item.zone);
      if(!entry||entry.signature!==signature||entry.imageState!==imageState(entry.images))entry=capture(item,time,signature);
      if(entry.audience){
        entry.audience.clearRect(item.left,376,item.right-item.left,144);
        window.ORSAY_PEOPLE.audience(item.zone,time,entry.audience,view.globalX-item.offset);
      }
      entry.pane.hidden=false;
      styles(entry.pane,{left:`${(view.center+item.offset+item.left-view.globalCamera)*view.scale}px`,transform:`scale(${view.scale})`});
    }
    for(const [zone,entry] of cache){
      if(!needed.has(zone)){entry.pane.remove();cache.delete(zone);}
      else if(zone===player.zone)entry.pane.hidden=true;
    }
    // The caller's ordinary draw immediately rebuilds the current room's
    // labels and image visibility after these isolated neighbor captures.
  }
  function afterDraw(){
    if(api.capturing)return;
    if(!active()){if(host){host.hidden=true;host.dataset.active='false';}if(playerLayer)playerLayer.hidden=true;}
  }
  function playerClip(left,width){
    if(!active()||!view)return 'none';
    const room=view.item;
    return `inset(0 ${Math.max(0,left+width-room.right)}px 0 ${Math.max(0,room.left-left)}px)`;
  }
  function drawPlayerFragment(x,y,facing,step,coat){
    if(api.capturing||!active()||!view)return;
    const fragment=seamPlayerFragment(view.item,player.x,player.y);
    if(!fragment){if(playerLayer)playerLayer.hidden=true;return;}
    if(!playerLayer){
      playerLayer=document.createElement('canvas');playerLayer.id='continuousRoomPlayer';playerLayer.setAttribute('aria-hidden','true');
      playerLayer.width=64;playerLayer.height=128;
      styles(playerLayer,{position:'absolute',width:'64px',height:'128px',transformOrigin:'top left',pointerEvents:'none',zIndex:'2'});
      stage.insertBefore(playerLayer,images);
    }
    const context=playerLayer.getContext('2d');context.clearRect(0,0,64,128);
    // The main sprite ends at the same cut as the room.
    // Only its missing half is painted here, outside this room's clipping plane
    // and inside the existing side passage. No room/background pixels overlap.
    pixelVisitor(x,y,facing,step,coat,studyScale,'visitor','player',(rx,ry,w,h,color)=>{
      context.fillStyle=color;context.fillRect(Math.round(rx)-fragment.left,Math.round(ry)-fragment.top,Math.round(w),Math.round(h));
    });
    styles(playerLayer,{left:`${(view.center+view.item.offset+fragment.left-view.globalCamera)*view.scale}px`,top:`${fragment.top*view.scale}px`,transform:`scale(${view.scale})`,clipPath:`inset(0 ${fragment.clipRight}px 0 ${fragment.clipLeft}px)`});
    playerLayer.hidden=false;
  }
  Object.assign(api,{active,offset,seam,preparePosition,beforeDraw,afterDraw,playerClip,drawPlayerFragment,layout,layouts});
})();

;
// orsay-stops.js
window.ORSAY_STOPS=[
  {"id":"collection-816","area":"0-1","zone":"room1","x":240,"y":390,"facing":"down"},
  {"id":"collection-818","area":"0-1","zone":"room1","x":440,"y":390,"facing":"down"},
  {"id":"ingresSource","area":"0-1","zone":"room1","x":500,"y":390,"facing":"up"},
  {"id":"collection-1038","area":"0-1","zone":"room1","x":640,"y":390,"facing":"down"},
  {"id":"ingresVenusPaphos1852","area":"0-1","zone":"room1","x":740,"y":390,"facing":"up"},
  {"id":"collection-20595","area":"0-2","zone":"room2","x":240,"y":390,"facing":"down"},
  {"id":"collection-174210","area":"0-2","zone":"room2","x":440,"y":390,"facing":"down"},
  {"id":"geromeCockfight","area":"0-2","zone":"room2","x":500,"y":390,"facing":"up"},
  {"id":"collection-121956","area":"0-2","zone":"room2","x":640,"y":390,"facing":"down"},
  {"id":"tissotFaustMarguerite1860","area":"0-2","zone":"room2","x":740,"y":390,"facing":"up"},
  {"id":"collection-1034","area":"0-3","zone":"room3","x":240,"y":390,"facing":"down"},
  {"id":"collection-9534","area":"0-3","zone":"room3","x":440,"y":390,"facing":"down"},
  {"id":"cabanelVenus","area":"0-3","zone":"room3","x":500,"y":390,"facing":"up"},
  {"id":"bouguereauVenus1879","area":"0-3","zone":"room3","x":740,"y":390,"facing":"up"},
  {"id":"daumierBaillot1833","area":"0-4","zone":"room4","x":200,"y":390,"facing":"up"},
  {"id":"collection-648","area":"0-4","zone":"room4","x":440,"y":390,"facing":"down"},
  {"id":"daumierRepublic","area":"0-4","zone":"room4","x":500,"y":390,"facing":"up"},
  {"id":"collection-272956","area":"0-4","zone":"room4","x":620,"y":390,"facing":"down"},
  {"id":"daumierLaundress1863","area":"0-4","zone":"room4","x":740,"y":390,"facing":"up"},
  {"id":"milletAngelus1859","area":"0-5","zone":"room5","x":200,"y":390,"facing":"up"},
  {"id":"collection-335","area":"0-5","zone":"room5","x":380,"y":390,"facing":"down"},
  {"id":"milletGleaners","area":"0-5","zone":"room5","x":500,"y":390,"facing":"up"},
  {"id":"milletShepherdess1863","area":"0-5","zone":"room5","x":620,"y":380,"facing":"down"},
  {"id":"bretonGleanersRecall1859","area":"0-5","zone":"room5","x":740,"y":390,"facing":"up"},
  {"id":"collection-16690","area":"0-6","zone":"room6","x":140,"y":355,"facing":"left"},
  {"id":"collection-16691","area":"0-6","zone":"room6","x":140,"y":430,"facing":"left"},
  {"id":"courbetWounded","area":"0-6","zone":"room6","x":500,"y":390,"facing":"up"},
  {"id":"courbetSource1868","area":"0-6","zone":"room6","x":740,"y":390,"facing":"up"},
  {"id":"courbetAtelier","area":"0-7","zone":"room7","x":500,"y":390,"facing":"up"},
  {"id":"courbetBurial1849","area":"0-7","zone":"room7","x":740,"y":390,"facing":"up"},
  {"id":"delacroixMaroc","area":"0-lille-1","zone":"lille1","x":380,"y":390,"facing":"up"},
  {"id":"hebertMalaria1849","area":"0-lille-1","zone":"lille1","x":840,"y":390,"facing":"up"},
  {"id":"carpeauxSelf1859","area":"0-lille-1","zone":"lille1","x":1120,"y":390,"facing":"up"},
  {"id":"fromentinNile","area":"0-8a","zone":"room8a","x":500,"y":390,"facing":"up"},
  {"id":"beatoCamels1880","area":"0-8a","zone":"room8a","x":740,"y":390,"facing":"up"},
  {"id":"fromentinEzneh1876","area":"0-8b","zone":"room8b","x":500,"y":390,"facing":"up"},
  {"id":"harrisonSolitude1893","area":"0-8c","zone":"room8c","x":280,"y":390,"facing":"up"},
  {"id":"leGrayBrick1856Archive","area":"0-8c","zone":"room8c","x":440,"y":390,"facing":"down"},
  {"id":"vallottonDinner1899","area":"0-8c","zone":"room8c","x":500,"y":390,"facing":"up"},
  {"id":"claudelImplorante1899","area":"0-8c","zone":"room8c","x":740,"y":390,"facing":"up"},
  {"id":"geromeJerusalem","area":"0-lille-2","zone":"lille2","x":320,"y":390,"facing":"up"},
  {"id":"collection-69378","area":"0-lille-2","zone":"lille2","x":1060,"y":390,"facing":"up"},
  {"id":"collection-468","area":"0-lille-2","zone":"lille2","x":2080,"y":390,"facing":"up"},
  {"id":"amauryDuvalLoynes1862","area":"0-9","zone":"room9","x":200,"y":390,"facing":"up"},
  {"id":"collection-20707","area":"0-9","zone":"room9","x":340,"y":390,"facing":"down"},
  {"id":"sargentPailleron1879","area":"0-9","zone":"room9","x":380,"y":390,"facing":"up"},
  {"id":"bonnatPasca","area":"0-9","zone":"room9","x":500,"y":390,"facing":"up"},
  {"id":"collection-3080","area":"0-9","zone":"room9","x":540,"y":390,"facing":"down"},
  {"id":"carpeauxAnnaBust1860","area":"0-9","zone":"room9","x":740,"y":390,"facing":"up"},
  {"id":"carpeauxUgolin","area":"0-9bis","zone":"room9bis","x":500,"y":390,"facing":"up"},
  {"id":"carpeauxAnnaMask1860","area":"0-9bis","zone":"room9bis","x":740,"y":390,"facing":"up"},
  {"id":"cabaillotSalon1874","area":"0-10a","zone":"room10a","x":500,"y":390,"facing":"up"},
  {"id":"morisotCradle1872","area":"0-10a","zone":"room10a","x":740,"y":390,"facing":"up"},
  {"id":"stevensHonfleur1891MNR","area":"0-10b","zone":"room10b","x":80,"y":390,"facing":"left"},
  {"id":"mnrSainteVictoireBack","area":"0-10b","zone":"room10b","x":320,"y":450,"facing":"up"},
  {"id":"mnrSainteVictoireFront","area":"0-10b","zone":"room10b","x":320,"y":355,"facing":"down"},
  {"id":"rodinEternalSpring1884MNR","area":"0-10b","zone":"room10b","x":460,"y":390,"facing":"right"},
  {"id":"renoirJuliaDaudetMNR","area":"0-10b","zone":"room10b","x":500,"y":380,"facing":"up"},
  {"id":"puvisHistory1866MNR","area":"0-10b","zone":"room10b","x":720,"y":390,"facing":"right"},
  {"id":"anonymousMountainMNR527","area":"0-10b","zone":"room10b","x":740,"y":450,"facing":"down"},
  {"id":"collection-375","area":"0-11","zone":"room11","x":140,"y":355,"facing":"left"},
  {"id":"collection-136066","area":"0-11","zone":"room11","x":140,"y":430,"facing":"left"},
  {"id":"collection-1479","area":"0-11","zone":"room11","x":440,"y":390,"facing":"down"},
  {"id":"cezanneKettle","area":"0-11","zone":"room11","x":500,"y":390,"facing":"up"},
  {"id":"cezanneRouvelMNR","area":"0-11","zone":"room11","x":740,"y":390,"facing":"up"},
  {"id":"collection-979","area":"0-12","zone":"room12","x":140,"y":355,"facing":"left"},
  {"id":"review-905","area":"0-12","zone":"room12","x":140,"y":430,"facing":"left"},
  {"id":"review-976","area":"0-12","zone":"room12","x":440,"y":390,"facing":"down"},
  {"id":"manetBalcony","area":"0-12","zone":"room12","x":500,"y":390,"facing":"up"},
  {"id":"tissotTwoSisters1863","area":"0-12","zone":"room12","x":740,"y":390,"facing":"up"},
  {"id":"collection-9994","area":"0-13","zone":"room13","x":140,"y":355,"facing":"left"},
  {"id":"collection-9996","area":"0-13","zone":"room13","x":140,"y":430,"facing":"left"},
  {"id":"collection-10782","area":"0-13","zone":"room13","x":340,"y":390,"facing":"down"},
  {"id":"degasFamily","area":"0-13","zone":"room13","x":500,"y":390,"facing":"up"},
  {"id":"collection-9997","area":"0-13","zone":"room13","x":540,"y":390,"facing":"down"},
  {"id":"degasValernesMNR","area":"0-13","zone":"room13","x":740,"y":390,"facing":"up"},
  {"id":"completion-9990","area":"0-14","zone":"room14","x":80,"y":390,"facing":"up"},
  {"id":"collection-710","area":"0-14","zone":"room14","x":160,"y":390,"facing":"down"},
  {"id":"review-706","area":"0-14","zone":"room14","x":340,"y":390,"facing":"down"},
  {"id":"manetZola","area":"0-14","zone":"room14","x":500,"y":390,"facing":"up"},
  {"id":"review-711","area":"0-14","zone":"room14","x":540,"y":390,"facing":"down"},
  {"id":"completion-709","area":"0-14","zone":"room14","x":540,"y":390,"facing":"up"},
  {"id":"manetOlympia1863","area":"0-14","zone":"room14","x":740,"y":390,"facing":"up"},
  {"id":"collection-606","area":"0-18","zone":"room18","x":160,"y":390,"facing":"down"},
  {"id":"manetDejeuner1863","area":"0-18","zone":"room18","x":300,"y":390,"facing":"up"},
  {"id":"collection-990","area":"0-18","zone":"room18","x":340,"y":390,"facing":"down"},
  {"id":"morisotButterflies","area":"0-18","zone":"room18","x":500,"y":390,"facing":"up"},
  {"id":"collection-579","area":"0-18","zone":"room18","x":540,"y":390,"facing":"down"},
  {"id":"manetMorisotFan1872","area":"0-18","zone":"room18","x":740,"y":390,"facing":"up"},
  {"id":"weigeleChauchard1903","area":"0-seine-1","zone":"seine1","x":500,"y":390,"facing":"up"},
  {"id":"corotCatalpa1869","area":"0-seine-1","zone":"seine1","x":860,"y":390,"facing":"up"},
  {"id":"dupreOak1860","area":"0-seine-1","zone":"seine1","x":1120,"y":390,"facing":"up"},
  {"id":"milletLittleShepherdess","area":"0-seine-1","zone":"seine1","x":1360,"y":390,"facing":"up"},
  {"id":"rousseauStormPond1865","area":"0-seine-1","zone":"seine1","x":1680,"y":390,"facing":"up"},
  {"id":"carolusGlove1869","area":"0-seine-1","zone":"seine1","x":1860,"y":390,"facing":"up"},
  {"id":"diazWoodlandRoad1865","area":"0-seine-1","zone":"seine1","x":2500,"y":390,"facing":"up"},
  {"id":"carolusGlove1869","area":"0-seine-2","zone":"seine2","x":500,"y":390,"facing":"up"},
  {"id":"weigeleChauchard1903","area":"0-seine-2","zone":"seine2","x":700,"y":390,"facing":"up"},
  {"id":"corotCatalpa1869","area":"0-seine-2","zone":"seine2","x":1040,"y":390,"facing":"up"},
  {"id":"dupreOak1860","area":"0-seine-2","zone":"seine2","x":1420,"y":390,"facing":"up"},
  {"id":"milletLittleShepherdess","area":"0-seine-2","zone":"seine2","x":1840,"y":390,"facing":"up"},
  {"id":"rousseauStormPond1865","area":"0-seine-2","zone":"seine2","x":2240,"y":390,"facing":"up"},
  {"id":"diazWoodlandRoad1865","area":"0-seine-2","zone":"seine2","x":2780,"y":390,"facing":"up"},
  {"id":"navletParis1855","area":"0-paris","zone":"paris","x":200,"y":390,"facing":"up"},
  {"id":"peduzziOperaModel","area":"0-paris","zone":"paris","x":500,"y":390,"facing":"up"},
  {"id":"munierOperaQuarter1914","area":"0-paris","zone":"paris","x":720,"y":390,"facing":"up"},
  {"id":"completion-16015","area":"0-sculpture","zone":"groundAisle","x":860,"y":390,"facing":"up"},
  {"id":"falguiereTarcisius","area":"0-sculpture","zone":"groundAisle","x":1060,"y":390,"facing":"up"},
  {"id":"completion-6465","area":"0-sculpture","zone":"groundAisle","x":1100,"y":390,"facing":"down"},
  {"id":"bartholdiLiberty1889","area":"0-sculpture","zone":"groundAisle","x":1480,"y":390,"facing":"up"},
  {"id":"completion-5036","area":"0-sculpture","zone":"groundAisle","x":1520,"y":390,"facing":"down"},
  {"id":"completion-8154","area":"0-sculpture","zone":"groundAisle","x":1900,"y":390,"facing":"down"},
  {"id":"holzerGoTogether2026","area":"0-sculpture","zone":"groundAisle","x":1940,"y":390,"facing":"up"},
  {"id":"coutureRomans1847","area":"0-sculpture","zone":"groundAisle","x":2260,"y":390,"facing":"up"},
  {"id":"completion-16012","area":"0-sculpture","zone":"groundAisle","x":2260,"y":390,"facing":"down"},
  {"id":"completion-6036","area":"0-sculpture","zone":"groundAisle","x":2460,"y":390,"facing":"up"},
  {"id":"completion-175048","area":"0-sculpture","zone":"groundAisle","x":2620,"y":390,"facing":"down"},
  {"id":"orsayNaveArchitecture","area":"0-sculpture","zone":"groundAisle","x":2700,"y":390,"facing":"up"},
  {"id":"completion-8594","area":"0-sculpture","zone":"groundAisle","x":2860,"y":390,"facing":"up"},
  {"id":"cassattBanjo1894","area":"0-temp-i","zone":"tempI","x":1980,"y":390,"facing":"up"},
  {"id":"cassattMother1897","area":"0-temp-i","zone":"tempI","x":2760,"y":390,"facing":"up"},
  {"id":"bartholdiVrContext2026","area":"0-temp-ii","zone":"tempII","x":500,"y":390,"facing":"up"},
  {"id":"vuillardClaudeBernheim1906","area":"2-pavilion-amont","zone":"pav2","x":420,"y":390,"facing":"up"},
  {"id":"rousseauSnakeCharmer1907","area":"2-pavilion-amont","zone":"pav2","x":620,"y":390,"facing":"up"},
  {"id":"denisDoveScreenRight1896","area":"2-pavilion-amont","zone":"pav2","x":800,"y":390,"facing":"up"},
  {"id":"orsayTower2","area":"2-tower-t","zone":"tower2","x":500,"y":390,"facing":"up"},
  {"id":"danielDupuisExpo1889","area":"2-50","zone":"medalBridge","x":360,"y":390,"facing":"up"},
  {"id":"yencesseViolet1900","area":"2-50","zone":"medalBridge","x":680,"y":390,"facing":"up"},
  {"id":"fritelPoetry1900","area":"2-51","zone":"feteHall","x":340,"y":390,"facing":"down"},
  {"id":"fritelApollo1900","area":"2-51","zone":"feteHall","x":540,"y":390,"facing":"down"},
  {"id":"restaurantArchitecture","area":"2-restaurant","zone":"museumRestaurant","x":500,"y":390,"facing":"up"},
  {"id":"dalouProneSketch1883","area":"2-55","zone":"room55","x":340,"y":390,"facing":"up"},
  {"id":"cormonCain1880","area":"2-55","zone":"room55","x":500,"y":390,"facing":"up"},
  {"id":"holzerWarHistory55","area":"2-55","zone":"room55","x":680,"y":390,"facing":"up"},
  {"id":"cabet1871","area":"2-55","zone":"room55","x":800,"y":390,"facing":"up"},
  {"id":"dalouForgeron1886","area":"2-56","zone":"room56","x":300,"y":390,"facing":"up"},
  {"id":"collection-15200","area":"2-56","zone":"room56","x":440,"y":390,"facing":"down"},
  {"id":"hoetgerHumanMachine1902","area":"2-56","zone":"room56","x":500,"y":390,"facing":"up"},
  {"id":"dalouChatimentsRelief","area":"2-56","zone":"room56","x":680,"y":390,"facing":"up"},
  {"id":"bashkirtseffMeeting1884","area":"2-57","zone":"room57","x":360,"y":390,"facing":"left"},
  {"id":"holzerArchiveVoices","area":"2-57","zone":"room57","x":500,"y":390,"facing":"up"},
  {"id":"devambezCharge1902Archive","area":"2-57","zone":"room57","x":680,"y":390,"facing":"right"},
  {"id":"collection-9226","area":"2-58","zone":"room58","x":160,"y":390,"facing":"down"},
  {"id":"review-16720","area":"2-58","zone":"room58","x":340,"y":390,"facing":"down"},
  {"id":"bastienLepageHaymaking1877","area":"2-58","zone":"room58","x":500,"y":390,"facing":"up"},
  {"id":"review-265582","area":"2-58","zone":"room58","x":540,"y":390,"facing":"down"},
  {"id":"lhermitteHarvestPay1882","area":"2-58","zone":"room58","x":680,"y":390,"facing":"up"},
  {"id":"collection-9269","area":"2-59","zone":"room59","x":160,"y":390,"facing":"down"},
  {"id":"collection-21819","area":"2-59","zone":"room59","x":340,"y":390,"facing":"down"},
  {"id":"bartholomeCryingGirl1894","area":"2-59","zone":"room59","x":500,"y":390,"facing":"up"},
  {"id":"collection-9484","area":"2-59","zone":"room59","x":540,"y":390,"facing":"down"},
  {"id":"moreauJason1865","area":"2-59","zone":"room59","x":680,"y":390,"facing":"right"},
  {"id":"collection-158","area":"2-59","zone":"room59","x":740,"y":355,"facing":"right"},
  {"id":"blancheProust1892","area":"2-60","zone":"room60","x":320,"y":390,"facing":"up"},
  {"id":"collection-9161","area":"2-60","zone":"room60","x":440,"y":390,"facing":"down"},
  {"id":"holzerStoneAndLight","area":"2-60","zone":"room60","x":680,"y":390,"facing":"up"},
  {"id":"hortaAubecqEnsemble1904","area":"2-61","zone":"room61","x":140,"y":355,"facing":"left"},
  {"id":"collection-20764","area":"2-61","zone":"room61","x":140,"y":430,"facing":"left"},
  {"id":"danethanAquarelles1888","area":"2-61","zone":"room61","x":320,"y":390,"facing":"up"},
  {"id":"collection-160916","area":"2-61","zone":"room61","x":440,"y":390,"facing":"down"},
  {"id":"vanDeVeldeChair","area":"2-61","zone":"room61","x":500,"y":390,"facing":"up"},
  {"id":"collection-3275","area":"2-61","zone":"room61","x":620,"y":390,"facing":"down"},
  {"id":"collection-15498","area":"2-62","zone":"room62","x":140,"y":355,"facing":"left"},
  {"id":"collection-5177","area":"2-62","zone":"room62","x":140,"y":430,"facing":"left"},
  {"id":"collection-25577","area":"2-62","zone":"room62","x":200,"y":390,"facing":"down"},
  {"id":"collection-152916","area":"2-62","zone":"room62","x":380,"y":390,"facing":"down"},
  {"id":"bugattiWalkingPanther1904","area":"2-62","zone":"room62","x":500,"y":390,"facing":"up"},
  {"id":"collection-15534","area":"2-62","zone":"room62","x":580,"y":390,"facing":"down"},
  {"id":"pomponDuck1911","area":"2-62","zone":"room62","x":680,"y":390,"facing":"up"},
  {"id":"collection-1389","area":"2-63","zone":"room63","x":140,"y":355,"facing":"left"},
  {"id":"collection-22694","area":"2-63","zone":"room63","x":140,"y":430,"facing":"left"},
  {"id":"collection-1397","area":"2-63","zone":"room63","x":280,"y":390,"facing":"down"},
  {"id":"galleSuchANight","area":"2-63","zone":"room63","x":500,"y":390,"facing":"up"},
  {"id":"collection-105244","area":"2-63","zone":"room63","x":480,"y":390,"facing":"down"},
  {"id":"galleDragonflyCabinet1904","area":"2-63","zone":"room63","x":680,"y":390,"facing":"up"},
  {"id":"collection-69322","area":"2-64","zone":"room64","x":140,"y":355,"facing":"left"},
  {"id":"collection-19205","area":"2-64","zone":"room64","x":140,"y":430,"facing":"left"},
  {"id":"majorelleWaterlilyLamp","area":"2-64","zone":"room64","x":500,"y":390,"facing":"up"},
  {"id":"collection-143052","area":"2-64","zone":"room64","x":520,"y":390,"facing":"down"},
  {"id":"guimardStainedGlass1897","area":"2-64","zone":"room64","x":680,"y":390,"facing":"up"},
  {"id":"damptKnightFireplace1906","area":"2-65","zone":"room65","x":140,"y":355,"facing":"left"},
  {"id":"collection-262772","area":"2-65","zone":"room65","x":140,"y":430,"facing":"left"},
  {"id":"bugattiDrageoir1910","area":"2-65","zone":"room65","x":320,"y":390,"facing":"up"},
  {"id":"carriesGrenouillard","area":"2-65","zone":"room65","x":500,"y":390,"facing":"up"},
  {"id":"collection-122018","area":"2-65","zone":"room65","x":520,"y":390,"facing":"down"},
  {"id":"collection-6276","area":"2-66","zone":"room66","x":140,"y":355,"facing":"left"},
  {"id":"collection-3450","area":"2-66","zone":"room66","x":140,"y":430,"facing":"left"},
  {"id":"lachenalMistletoeSaucer","area":"2-66","zone":"room66","x":500,"y":390,"facing":"up"},
  {"id":"charpentierDiningRoom1901","area":"2-66","zone":"room66","x":680,"y":390,"facing":"up"},
  {"id":"orsayMiddleTerraceView","area":"2-west-south-connector","zone":"middleSouthWing","x":2020,"y":390,"facing":"up"},
  {"id":"rodinGatesOfHell","area":"2-terrace-rodin","zone":"rodin","x":980,"y":390,"facing":"up"},
  {"id":"rodinMinotaur1885","area":"2-terrace-rodin","zone":"rodin","x":1240,"y":390,"facing":"up"},
  {"id":"barriasNature1899","area":"2-terrace-1870","zone":"terrace1870","x":1540,"y":390,"facing":"up"},
  {"id":"review-15567","area":"2-terrace-1880","zone":"terrace1880","x":380,"y":315,"facing":"up"},
  {"id":"review-15564","area":"2-terrace-1880","zone":"terrace1880","x":720,"y":315,"facing":"up"},
  {"id":"completion-15413","area":"2-terrace-1880","zone":"terrace1880","x":1040,"y":315,"facing":"up"},
  {"id":"completion-200186","area":"2-terrace-1880","zone":"terrace1880","x":1220,"y":315,"facing":"up"},
  {"id":"pomponPolarBear","area":"2-terrace-1880","zone":"terrace1880","x":1400,"y":315,"facing":"up"},
  {"id":"completion-165829","area":"2-terrace-1880","zone":"terrace1880","x":1720,"y":315,"facing":"up"},
  {"id":"completion-204680","area":"2-terrace-1880","zone":"terrace1880","x":2040,"y":315,"facing":"up"},
  {"id":"cezanneAuvers","area":"2-67","zone":"room67","x":200,"y":390,"facing":"up"},
  {"id":"pissarroEnnery","area":"2-67","zone":"room67","x":340,"y":390,"facing":"up"},
  {"id":"renoirGladioli","area":"2-67","zone":"room67","x":460,"y":390,"facing":"up"},
  {"id":"vuillardSalon","area":"2-67","zone":"room67","x":580,"y":390,"facing":"up"},
  {"id":"derainBridge","area":"2-67","zone":"room67","x":700,"y":390,"facing":"up"},
  {"id":"pomponPolarBear","area":"2-sculpture-connector","zone":"middleWing","x":1400,"y":390,"facing":"up"},
  {"id":"lautrecJaneAvril1892","area":"2-68","zone":"room68","x":260,"y":390,"facing":"up"},
  {"id":"lautrecSeule","area":"2-68","zone":"room68","x":500,"y":390,"facing":"up"},
  {"id":"lautrecLeLit1892","area":"2-68","zone":"room68","x":680,"y":390,"facing":"right"},
  {"id":"collection-78617","area":"2-68","zone":"room68","x":740,"y":355,"facing":"right"},
  {"id":"marvilleVercingetorix1865","area":"2-69a","zone":"room69a","x":320,"y":390,"facing":"up"},
  {"id":"soitouxRepublic1850","area":"2-69a","zone":"room69a","x":440,"y":390,"facing":"down"},
  {"id":"bartholdiLibertyRoute","area":"2-69a","zone":"room69a","x":500,"y":390,"facing":"up"},
  {"id":"ferniqueAssembly1884","area":"2-69a","zone":"room69a","x":680,"y":390,"facing":"up"},
  {"id":"soitouxRepublic1850","area":"2-69b","zone":"room69b","x":320,"y":390,"facing":"up"},
  {"id":"flamantMonduitWorkshop1876","area":"2-69b","zone":"room69b","x":500,"y":390,"facing":"up"},
  {"id":"clesingerRepublic1878","area":"2-69b","zone":"room69b","x":680,"y":390,"facing":"up"},
  {"id":"collection-8065","area":"2-70","zone":"room70","x":340,"y":390,"facing":"down"},
  {"id":"denisMuses","area":"2-70","zone":"room70","x":500,"y":390,"facing":"up"},
  {"id":"collection-85465","area":"2-70","zone":"room70","x":540,"y":390,"facing":"down"},
  {"id":"bonnardWhiteCat1894","area":"2-70","zone":"room70","x":680,"y":390,"facing":"right"},
  {"id":"collection-8042","area":"2-70","zone":"room70","x":740,"y":355,"facing":"right"},
  {"id":"collection-174089","area":"2-71","zone":"room71","x":240,"y":390,"facing":"down"},
  {"id":"collection-174109","area":"2-71","zone":"room71","x":360,"y":390,"facing":"up"},
  {"id":"collection-174039","area":"2-71","zone":"room71","x":440,"y":390,"facing":"down"},
  {"id":"bonnardAlley","area":"2-71","zone":"room71","x":500,"y":390,"facing":"up"},
  {"id":"collection-174090","area":"2-71","zone":"room71","x":640,"y":390,"facing":"down"},
  {"id":"bonnardPlaceClichy1894","area":"2-71","zone":"room71","x":680,"y":390,"facing":"right"},
  {"id":"collection-174096","area":"2-71","zone":"room71","x":640,"y":390,"facing":"up"},
  {"id":"collection-174040","area":"2-71","zone":"room71","x":740,"y":355,"facing":"right"},
  {"id":"collection-8015","area":"2-72","zone":"room72","x":340,"y":390,"facing":"down"},
  {"id":"bonnardCrepuscule","area":"2-72","zone":"room72","x":500,"y":390,"facing":"up"},
  {"id":"bonnardWomanCat1891","area":"2-72","zone":"room72","x":680,"y":390,"facing":"right"},
  {"id":"collection-8033","area":"2-72","zone":"room72","x":740,"y":355,"facing":"right"},
  {"id":"masekLibuse","area":"3-art-nouveau","zone":"pav3","x":360,"y":390,"facing":"up"},
  {"id":"kastnerChair1899","area":"3-art-nouveau","zone":"pav3","x":500,"y":390,"facing":"up"},
  {"id":"stuckWildHunt1899","area":"3-art-nouveau","zone":"pav3","x":760,"y":390,"facing":"up"},
  {"id":"loosChair1898","area":"4-art-nouveau","zone":"pav4","x":500,"y":390,"facing":"up"},
  {"id":"mackmurdoChair1886","area":"4-art-nouveau","zone":"pav4","x":760,"y":390,"facing":"up"},
  {"id":"orsayTower5","area":"5-tower-t","zone":"tower5","x":500,"y":390,"facing":"up"},
  {"id":"room28ClockArchitecture","area":"5-28","zone":"west28","x":160,"y":380,"facing":"up"},
  {"id":"gervex1885jury","area":"5-28","zone":"west28","x":320,"y":390,"facing":"down"},
  {"id":"monetGardenWomen1866","area":"5-29","zone":"west29","x":140,"y":390,"facing":"left"},
  {"id":"collection-995","area":"5-29","zone":"west29","x":200,"y":390,"facing":"down"},
  {"id":"monet1873poppies","area":"5-29","zone":"west29","x":320,"y":390,"facing":"up"},
  {"id":"collection-996","area":"5-29","zone":"west29","x":380,"y":390,"facing":"down"},
  {"id":"monetMagpie1869","area":"5-29","zone":"west29","x":480,"y":390,"facing":"up"},
  {"id":"collection-1093","area":"5-30","zone":"west30","x":140,"y":355,"facing":"left"},
  {"id":"monet1872basin","area":"5-30","zone":"west30","x":360,"y":390,"facing":"up"},
  {"id":"monetArgenteuilRegatta1874","area":"5-30","zone":"west30","x":520,"y":390,"facing":"up"},
  {"id":"caillebotteBoat1877","area":"5-31","zone":"west31","x":120,"y":390,"facing":"up"},
  {"id":"collection-1143","area":"5-31","zone":"west31","x":200,"y":390,"facing":"down"},
  {"id":"degas1876cafe","area":"5-31","zone":"west31","x":320,"y":390,"facing":"up"},
  {"id":"collection-10001","area":"5-31","zone":"west31","x":380,"y":390,"facing":"down"},
  {"id":"degasDanceClass1873","area":"5-31","zone":"west31","x":480,"y":390,"facing":"up"},
  {"id":"collection-306","area":"5-32","zone":"west32","x":140,"y":355,"facing":"left"},
  {"id":"collection-368","area":"5-32","zone":"west32","x":140,"y":430,"facing":"left"},
  {"id":"guillauminValhubert1880","area":"5-32","zone":"west32","x":320,"y":390,"facing":"up"},
  {"id":"collection-78037","area":"5-32","zone":"west32","x":520,"y":390,"facing":"down"},
  {"id":"monet1874bridge","area":"5-32","zone":"west32","x":580,"y":390,"facing":"up"},
  {"id":"monetCamilleDeathbed1879","area":"5-32","zone":"west32","x":740,"y":390,"facing":"up"},
  {"id":"collection-357","area":"5-32","zone":"west32","x":920,"y":355,"facing":"right"},
  {"id":"collection-1158","area":"5-32","zone":"west32","x":920,"y":430,"facing":"right"},
  {"id":"bracquemondParabereTureen1892","area":"5-33","zone":"west33","x":100,"y":390,"facing":"up"},
  {"id":"bracquemond1878","area":"5-33","zone":"west33","x":260,"y":390,"facing":"up"},
  {"id":"monetUmbrellaRight1886","area":"5-34","zone":"west","x":200,"y":390,"facing":"up"},
  {"id":"collection-10317","area":"5-34","zone":"west","x":220,"y":390,"facing":"down"},
  {"id":"monet1886","area":"5-34","zone":"west","x":360,"y":390,"facing":"up"},
  {"id":"collection-1181","area":"5-34","zone":"west","x":420,"y":390,"facing":"down"},
  {"id":"collection-21123","area":"5-34","zone":"west","x":520,"y":355,"facing":"right"},
  {"id":"monetDieppe1897","area":"5-35","zone":"main","x":160,"y":390,"facing":"up"},
  {"id":"collection-1179","area":"5-35","zone":"main","x":180,"y":390,"facing":"down"},
  {"id":"renoir1907","area":"5-35","zone":"main","x":320,"y":390,"facing":"up"},
  {"id":"collection-75417","area":"5-35","zone":"main","x":380,"y":390,"facing":"down"},
  {"id":"monetRouenPortal1892","area":"5-35","zone":"main","x":460,"y":390,"facing":"up"},
  {"id":"collection-143","area":"5-36","zone":"main","x":620,"y":390,"facing":"down"},
  {"id":"arlesienne","area":"5-36","zone":"main","x":670,"y":360,"facing":"left"},
  {"id":"night","area":"5-36","zone":"main","x":670,"y":430,"facing":"left"},
  {"id":"fritillaries","area":"5-36","zone":"main","x":790,"y":355,"facing":"up"},
  {"id":"siesta","area":"5-36","zone":"main","x":790,"y":430,"facing":"down"},
  {"id":"italian","area":"5-36","zone":"main","x":1040,"y":355,"facing":"up"},
  {"id":"church","area":"5-36","zone":"main","x":1040,"y":430,"facing":"down"},
  {"id":"self1887","area":"5-36","zone":"main","x":1290,"y":355,"facing":"up"},
  {"id":"gachet","area":"5-36","zone":"main","x":1290,"y":430,"facing":"down"},
  {"id":"eugene","area":"5-36","zone":"main","x":1540,"y":355,"facing":"up"},
  {"id":"cottages","area":"5-36","zone":"main","x":1540,"y":430,"facing":"down"},
  {"id":"roses","area":"5-36","zone":"main","x":1680,"y":355,"facing":"up"},
  {"id":"bedroom","area":"5-36","zone":"main","x":1750,"y":360,"facing":"right"},
  {"id":"self1889","area":"5-36","zone":"main","x":1750,"y":430,"facing":"right"},
  {"id":"collection-756","area":"5-36","zone":"main","x":1740,"y":390,"facing":"down"},
  {"id":"degasBlue","area":"5-37","zone":"main","x":2060,"y":390,"facing":"up"},
  {"id":"renoirGabrielle","area":"5-37","zone":"main","x":2160,"y":390,"facing":"up"},
  {"id":"morisotHydrangea","area":"5-37","zone":"main","x":2280,"y":390,"facing":"up"},
  {"id":"crossIrmaClare1891","area":"5-38","zone":"room38","x":260,"y":390,"facing":"left"},
  {"id":"collection-533","area":"5-38","zone":"room38","x":240,"y":390,"facing":"down"},
  {"id":"collection-3010","area":"5-38","zone":"room38","x":440,"y":390,"facing":"down"},
  {"id":"seurat1887","area":"5-38","zone":"room38","x":500,"y":390,"facing":"up"},
  {"id":"collection-20705","area":"5-38","zone":"room38","x":640,"y":390,"facing":"down"},
  {"id":"seuratCircus1891","area":"5-38","zone":"room38","x":720,"y":390,"facing":"right"},
  {"id":"collection-3023","area":"5-39","zone":"room39","x":140,"y":355,"facing":"left"},
  {"id":"lucePileDrivers1902","area":"5-39","zone":"room39","x":280,"y":390,"facing":"up"},
  {"id":"signac1893","area":"5-39","zone":"room39","x":500,"y":390,"facing":"up"},
  {"id":"collection-3011","area":"5-39","zone":"room39","x":740,"y":355,"facing":"right"},
  {"id":"collection-7994","area":"5-40","zone":"room40","x":140,"y":355,"facing":"left"},
  {"id":"collection-163328","area":"5-40","zone":"room40","x":140,"y":430,"facing":"left"},
  {"id":"cross1908cypresses","area":"5-40","zone":"room40","x":500,"y":390,"facing":"up"},
  {"id":"selmersheimRascasse1914","area":"5-40","zone":"room40","x":740,"y":390,"facing":"up"},
  {"id":"laRochefoucauldEm1900","area":"5-40","zone":"room40","x":680,"y":450,"facing":"right"},
  {"id":"denis1903imitation","area":"5-41","zone":"room41","x":500,"y":390,"facing":"up"},
  {"id":"denis1903imitationLight","area":"5-41","zone":"room41","x":720,"y":390,"facing":"up"},
  {"id":"serusier1888talisman","area":"5-43","zone":"room43","x":500,"y":390,"facing":"up"},
  {"id":"gauguin1898whitehorse","area":"5-44","zone":"room44","x":500,"y":390,"facing":"up"},
  {"id":"redon1901frieze","area":"5-45","zone":"room45","x":500,"y":390,"facing":"up"},
  {"id":"zolaShadow1886","area":"5-46","zone":"room46","x":260,"y":390,"facing":"up"},
  {"id":"rivierechatnoir1887","area":"5-46","zone":"room46","x":500,"y":390,"facing":"up"},
  {"id":"salisShadow1886","area":"5-46","zone":"room46","x":680,"y":390,"facing":"up"},
  {"id":"caranDrums","area":"5-47","zone":"room47","x":500,"y":390,"facing":"up"},
  {"id":"caranHorseMurat","area":"5-47","zone":"room47","x":740,"y":390,"facing":"up"},
  {"id":"campanaClockArchitecture","area":"5-cafe","zone":"main","x":2960,"y":390,"facing":"up"},
  {"id":"review-311","area":"5-cachin","zone":"wing","x":1740,"y":390,"facing":"up"},
  {"id":"review-304","area":"5-cachin","zone":"wing","x":2180,"y":390,"facing":"up"},
  {"id":"review-297","area":"5-cachin","zone":"wing","x":2620,"y":390,"facing":"up"}
];

;
// orsay-lessons.js
// Each question has two ways into the same work. Responses are readings, not scores.
// A key can occur on different tours, so notes belong to a tour and a stop together.
window.ORSAY_LESSONS=[
  {
    name:'人物与目光',hint:'当画里的人看不见你，你站在什么位置？',
    summary:'把三张脸排在一起。弯腰的劳动者、闭眼的伤者和直视你的女人，让你依次有机会做旁观者、近距离的见证人和被注视的人。再看一幅肖像时，试着找出它给你安排的位置。',
    stops:[
      ['milletGleaners','三个人都低着头。你先注意到什么？',
        ['弯下的背','背部一高一低，像把弯腰、伸手、起身拆成了三个节拍。试试只看肩线，劳动的时间也能被画出来。'],
        ['远处的麦堆','后方的麦子堆得那么高，前景的手却一次只能捡起几根。把这两个尺度放在一起，丰收的画面就有了另一层意思。'],
        '米勒让拾穗者占据近景，却没有用清晰的表情替我们说明她们的感受。下一站，库尔贝把一张脸送到你眼前。靠得更近，就能更懂他吗？'],
      ['courbetWounded','他闭着眼睛。哪一处改变了你对这个姿势的判断？',
        ['靠树的身体','先遮住胸前的红色。放松的手臂、微仰的脸，原本也可以属于一个正在小睡的人。'],
        ['衬衣上的血迹','试着在心里抹去那一小片红。伤口占的面积很小，却能把整片林地从休息之所变成事件现场。'],
        '和《拾穗者》拉开的距离相比，这幅自画像允许你凑得很近。可闭着的眼睛让你只能猜测。下一站，试试与画中人对视几秒。'],
      ['manetOlympia1863','在这间屋子里，谁在看谁？',
        ['奥林匹亚看我','沿着她的目光往画外走，落点恰好是你站的地方。再看花束，你也许会开始猜，谁刚刚把花送来？'],
        ['送花者看向她','从花束往上看，送花者的脸朝向床上的人。顺着这条视线走，却遇见一双朝向画外的眼睛。'],
        '马奈借用了欧洲绘画里斜倚女子的构图。花束、房间与两位女性的视线把这个古老姿势带进了当时巴黎的社会关系中。画外的人也在场。']
    ]
  },
  {
    name:'雕塑的轮廓',hint:'眼睛能沿着雕塑的边缘走多远？',
    summary:'试着用手指在空中重画三件作品。门上彼此打断的身体、坐像围出的空隙、白熊连贯的脊背，是三种组织空间的办法。细节最少的一件，也可以最有重量。',
    stops:[
      ['rodinGatesOfHell','从门顶沿着一侧往下看，视线在哪里停住？',
        ['笔直的门框','门框给了眼睛一把直尺。越是贴着直边看，越能觉出旁边身体的翻转和倾斜。'],
        ['重叠的人群','挑一个身体，试着从头追到脚。另一条胳膊或一片阴影很快会把你带到下一个人身上。'],
        '门的建筑秩序和浮雕的人群互相牵制。罗丹让有些身体几乎脱离门面，有些又沉进背景。下一站只剩一个人，眼睛能安静下来吗？'],
      ['completion-15413','顺着《地中海》的手臂看。你更留意哪一边？',
        ['身体的外缘','头、弯起的膝盖与身体底部围出一座稳固的小山。即使暂时忽略五官，姿势也显得沉静。'],
        ['身体间的空隙','看手臂与腿之间露出的背景。把它当成一块有边界的形，抬起的膝盖就在给这块空白定形。'],
        '对比罗丹门上交叠的肢体，马约尔让人体向自身收拢。下一站，试着用一条线把一只正在走动的动物画下来。'],
      ['pomponPolarBear','从鼻尖沿背部走到尾端，哪里让你感到它在动？',
        ['前伸的头','头颈向前探出，背部平缓延伸。只看上半身，也能感觉到一股缓慢向前的力。'],
        ['错开的四肢','看腿间的负形，也就是轮廓之间留下的空白。前后两组间隙给平滑的大体块加上了步伐。'],
        '蓬蓬省去大部分毛发细节，光线可以在连续的表面上滑过。把它和《地中海》的静坐相比，同样简洁的体块，也能让你感觉到时间在流动。']
    ]
  },
  {
    name:'巴黎的一天',hint:'从郊外走进咖啡馆，再站到车站大钟前。三个地方的时间一样快吗？',
    summary:'这是一条想象中的一日散步。莫奈让目光走过草坡，德加让它在桌沿前停顿，车站大钟把个人感受和公共时间放在一起。下次坐进咖啡馆，试试从桌边看出去，给自己取一个景。',
    stops:[
      ['monet1873poppies','假如你也在草地上，想从哪里开始走？',
        ['坡顶的两个人','把远处的一大一小与近处的一大一小连起来。画家没有铺出小路，你的眼睛却已经沿斜坡走了一遍。'],
        ['近处的红花','近处红点大，远处红点碎。眼睛沿着大小变化往坡上走，刚才只是颜色的东西就有了距离。'],
        '这幅画在 1874 年第一次印象派展览上展出。画里的闲暇很容易感染我们。下一站也有人在休息，看看你还愿不愿意走近。'],
      ['degas1876cafe','要在画中坐下来，你会选哪张桌子？',
        ['最靠近我的桌子','桌面被画框切断，仿佛你已经坐在旁桌。可它也横在你和人物之间，让距离变得难以跨越。'],
        ['两个人的桌子','两个人挨得很近，视线却没有交会。顺着男人望去的方向，眼睛很快就走出了画框。'],
        '在草坡上，对角线带你向前。德加把桌边折成几段，视线要绕一下才抵达人物。人物的沉默是我们的观感，单凭姿态无法断定他们的生活。'],
      ['campanaClockArchitecture','停在钟前，把它当作一幅画。你先看到了什么？',
        ['钟面和刻度','把视线绕着圆周走一圈。刻度把时间等分，刚才两幅画里的时间却很难用分钟衡量。'],
        ['钟面背后的光','钟面同时也是一扇窗。向外看时，原本用来读时间的结构，成了给巴黎取景的画框。'],
        '奥赛车站在 1900 年启用。今天你可以在这里停留，把原本催促旅客看时间的钟当作风景。空间用途一变，观看它的方式也跟着变了。']
    ]
  },
  {
    name:'画得像，才真实吗？',hint:'从《泉》走到梵高的卧室，看四位画家怎样决定哪些细节值得留下。',
    summary:'安格尔取舍人体比例，让线条连贯。马奈压缩明暗，让你意识到画面和自己的位置。莫奈放大红点，让眼睛感到风景的距离。梵高用色块安排房间的情绪。四种选择可以同时成立。下一次面对一幅画，先问一句：画家改动了什么，让我更清楚地感到了什么？',
    stops:[
      ['ingresSource','用眼睛沿着举起的手臂滑到腰间。哪里最像水在流？',
        ['罐口落下的水','水流几乎竖直，正好给旁边的身体作了参照。回头看腰部，那一点弯曲会显得更明显。'],
        ['手臂到腰的曲线','如果用铅笔沿外缘勾一遍，你很可能愿意一笔画到底。停在腰际看看，身体被拉得多么修长。'],
        '安格尔把明暗衔接得很细，皮肤显得可信。可为了让曲线延续，他也拉长了身体。学院绘画所追求的理想美，已经包含对眼前形体的改造。去看马奈怎样处理同样明亮的皮肤。',
        ['奥赛馆藏解读','https://artsandculture.google.com/asset/wd/UgGazOdHtaBluA']],
      ['manetOlympia1863','把视线从白床单移到手臂。什么让你分清两者？',
        ['边缘突然变深','看手臂下沿那道深色。回想《泉》里缓慢转暗的皮肤，这里明暗过渡短得多，轮廓像被剪了出来。'],
        ['两种不同的白','床单的褶皱有偏冷的灰，皮肤则偏暖。即使不靠浓重的阴影，两大片亮色也能分开。'],
        '马奈借用提香《乌尔比诺的维纳斯》的姿势，让一个直视观众的当代女子占据画面。1865 年沙龙上的争议牵涉题材，也牵涉这种显得平、显得生硬的画法。下一站，连轮廓也要松开了。',
        ['Smarthistory 作品分析','https://smarthistory.org/edouard-manet-olympia/']],
      ['monet1873poppies','靠近看一朵红花，再退回整幅画。花瓣是什么时候出现的？',
        ['近看只剩红点','试着数一朵花的花瓣。画笔停在一个色斑上，你却借着周围的绿和其他红点认出了整片花田。'],
        ['远看才像花田','看右下方的人，再找左上方较小的一对。两组人物替你建立远近，红点便也有了大小和距离。'],
        '马奈用边缘分开身体和床单，莫奈却让边缘消散。前景的红斑大得有些夸张，反倒接近一眼望过去时花朵抢先跳出来的感觉。1874 年，观众在第一次印象派展览看到了这幅画。',
        ['奥赛馆藏解读','https://artsandculture.google.com/asset/xQGTinA-MPxcVg?hl=en']],
      ['bedroom','如果今晚睡在这里，你会感到安稳，还是有点不安？',
        ['安稳','大块的床铺和成双的椅子让房间有了秩序。看看墙和地板，阴影很少打断这些大片颜色。'],
        ['有点不安','沿着床沿和地板向窗户望去。斜线挤向后墙，墙上的画框也在倾斜。即使家具很熟悉，空间也可能让人觉得摇晃。'],
        '梵高在 1888 年写给弟弟提奥的信中，谈到想用颜色传达休息的感觉。信谈的是最初构思，奥赛这幅是 1889 年的版本。你可以同时知道他的愿望，也保留自己刚才的感受。',
        ['梵高致提奥，第 705 封信','https://vangoghletters.org/vg/letters/let705/letter.html']]
    ]
  },
  {
    name:'雪有几种白？',hint:'从一条泥泞的小路走到莫奈的栅栏前，看看阴影怎样替雪上色。',
    summary:'吉约曼用露出的泥土量雪的厚薄，西斯莱借成排的树把白地推向远方，莫奈则在阴影里摆进冷色。再遇到一面白墙，找一找背光处和迎光处的颜色。你也许会发现，知道一件东西是白的，和看出它此刻是什么颜色，是两种本领。',
    stops:[
      ['collection-375','沿着凹路走向那个小小的人影。哪一边的雪显得更厚？',
        ['路面露出的褐色','顺着断断续续的土色往前走。每当深色露出来，覆盖在上面的浅色就有了薄薄的一层。试着用手挡住路面，厚薄感还在吗？'],
        ['右边隆起的雪坡','从右边的栅栏往下看，雪坡上有一块带蓝的灰。坡面转过去的地方，画家只换了颜色，没有给整座坡勾边。'],
        '标题里有个容易漏掉的词，凹路。道路低于两侧地面，雪把高低差显了出来。吉约曼还竖起一棵极深的树，给那些相近的浅色找了一个参照。到下一幅，看看一排树又能做什么。'],
      ['collection-579','把画面左侧那排树遮起来，再放开。村庄离你有多远？',
        ['遮住后村庄变近','房屋和教堂仍然很小，可你少了一串能量出距离的刻度。最靠近你的树干一直伸到画外，远处的树却能被一眼看全。'],
        ['放开后路变长','沿树干落地的地方连一条线。相邻的间隔越往远处越紧，左边这条暗带把目光送进村子，右边大片浅色才显得开阔。'],
        '画家让重复的物体随着距离缩小、变密，这是一种安排纵深的办法。和上一幅的独树对照，西斯莱这排树几乎成了一把透视尺。下一站，尺子会横过来。'],
      ['monetMagpie1869','先别找喜鹊。栅栏前的雪，和栅栏投下的影子，分别偏什么颜色？',
        ['光里偏暖','把视线从发亮的地面挪向天空。两处都很浅，雪上却像多了一点奶油色。它紧靠着蓝灰的影子，那点暖意就更容易被察觉。'],
        ['影子里偏蓝','沿斜影找到横栏，再看它穿过雪地时的颜色。深浅告诉你那里背光，蓝灰和暖白之间的差别又让你感觉到冬日的空气。'],
        '这幅雪景在 1869 年被沙龙评审拒绝。今天我们会被题名引去找那一点黑，莫奈却把大半幅画留给了眼睛常常概括成一个“白”字的东西。试着给其中三块白各起一个名字。',
        ['奥赛馆藏解读','https://artsandculture.google.com/asset/wd/rQGnadHwK8lSmg']]
    ]
  },
  {
    name:'谁在舞台之外？',hint:'从歌剧院剖面走进乐池和排练室，换三个位置看一场演出。',
    summary:'模型让你看清整座建筑，乐池里的近景让你听见似乎就在身边的演奏，排练室的边角留下了等待的时间。取景有一种很具体的力量，画框移动一点，原来的配角就能成为主角。',
    stops:[
      ['peduzziOperaModel','红色背景前，哪一部分比你想象的更占地方？',
        ['高耸的舞台上方','看中央挑得很高的深色空间。把它的高度和旁边一层层小房间比一比。舞台上方得容纳布景升降，观众从座位上很难看清这部分体积。'],
        ['一层层的观众席','看看层层叠起的席位。试着给自己挑一个座位，想象坐下之后，刚刚一览无余的空间会有多少消失在视野之外。'],
        '纵剖模型把通常隔开观众、演员和后台的墙切开了。你拥有一个买票也得不到的视点。下一站看德加怎样把视野压低。这里比较的是观看位置，两件作品并不指向同一场演出。'],
      ['collection-10001','画名里有歌剧院。你能找到一张完整的舞者的脸吗？',
        ['先看到了乐手','顺着斜向上伸的木管乐器找到吹奏者。德加的朋友、巴松管演奏家迪奥就在这里。乐手的五官能辨认，舞者却只剩裙摆和腿。'],
        ['先看到了裙摆','最亮的色彩挤在画幅顶端。试着想象画框再往上抬一点。你也许能看清舞者，却会失去下面这群穿黑衣、专心工作的人。'],
        '把这幅画同模型并排看。一件用剖面交代各部分的关系，一件靠画框截断身体。德加把平日藏在舞台下方的乐手推到眼前，连本该成为焦点的演出也能充当背景。',
        ['奥赛馆藏解读','https://artsandculture.google.com/asset/the-orchestra-at-the-opera/zgGLjRgFDFBXbA?hl=en']],
      ['degasDanceClass1873','舞者终于完整地出现了。她们当中，有多少人正在跳舞？',
        ['我注意到等待的人','看近处系绿腰带的背影，再看沿墙散开的人。有人侧身，有人把重心交给一条腿。等待也有很多姿势。'],
        ['我先看拄杖的老师','沿老师的手杖向下，找到它落在地面的位置。周围舒展开的空地，给你留出想象舞步的地方，也把挤在边上的学生衬得更密。'],
        '舞台上，动作要在同一拍完成。德加选取的排练时间容得下很多不同的节奏。再看《歌剧院乐队》，试着说出这两幅画分别把哪一种工作放到了前景。']
    ]
  },
  {
    name:'镜子里的三个人',hint:'库尔贝、德加和梵高各自给自己画了一张脸。先把眼睛遮住，看看还剩下什么。',
    summary:'一双抓紧头发的手、一支几乎被暗色吞没的炭笔、一片绕着头部旋转的蓝绿。自画像也是画家安排自己怎样被看见的机会。只凭表情给人下判断以前，先找出他为这张脸安排的道具和背景。',
    stops:[
      ['collection-272956','遮住库尔贝睁大的眼睛，还有哪一处让你感到紧张？',
        ['指尖抓进头发','试着把两只手也挡住。脸的大小没变，包围它的压力却减弱了。弯曲的指节和向外张开的手臂把这张脸牢牢夹在中间。'],
        ['袖子贴着画边','白袖一下子冲到画框边上，手肘被切断。你很难想象在自己和他之间再放得下一张桌子。'],
        '标题给了你“绝望”这个词，画家又用手势、光线和裁切把这种表情推到近处。一幅自画像能像一场表演那样精心安排。下一站，手从头顶移到了画幅下方。'],
      ['collection-9997','德加把手放得很低。假如画框在胸口截断，你会漏掉什么？',
        ['手中的细炭笔','炭笔在暗衣前很容易漏看。把它放回画面，一位穿着正式的年轻人多了一个具体的身份。你正在看一位会画画的人怎样画自己。'],
        ['底边那一线桌面','从暖色桌边往上看，深色衣服几乎融进背景，脸才从大片深褐色里亮起来。和库尔贝的白袖比，这里的手需要你主动去找。'],
        '同样是画手，库尔贝借助手势把情绪推向观众，德加只给一件工作工具留了很小的位置。下一张画里看不到双手，试着从别处找出画家动手的痕迹。'],
      ['self1889','先看梵高的衣领，再看耳后的背景。画笔走的方向有什么变化？',
        ['衣服里也有曲线','沿翻领向下，蓝绿色短线贴着衣服的结构转折。再把目光移到肩外，相似的颜色还在，线条却可以自由地弯出一圈又一圈。'],
        ['脸周围转得更快','用眼睛沿着耳后的一道弧线走。很快就会遇到另一道弧线。再看橙红的胡须，暖色把脸从周围的蓝绿里分离出来。'],
        '这一次，画家的手通过每一笔留下的方向出现。笔触的运动与面部相对稳定的轮廓可以同时被看见。把这种张力说清楚，比从画面猜测他的病情更有依据。',
        ['奥赛馆藏解读','https://artsandculture.google.com/asset/self-portrait/9gFw_1Vou2CkwQ']]
    ]
  },
  {
    name:'玻璃里长出一株花',hint:'从加莱的玻璃浅钵走到睡莲灯，看自然形态怎样变成器物的结构。',
    summary:'植物可以停留在器壁上，也能从表面凸起，最终成为支撑一盏灯的构件。下次看到一件装饰繁复的东西，想象把花叶全部拿掉。它还能站稳、盛水或照亮房间吗？',
    stops:[
      ['galleSuchANight','先看浅钵的蓝绿色。你觉得枝条贴在表面，还是沉在里面？',
        ['像一层剪影','看深色枝条横过亮处的边缘。它们能像一幅平面图案那样被读出来，可越靠近弯曲的杯壁，后面的颜色就越难辨清。'],
        ['像沉在深水里','从器口看到下方收窄的地方。同一种蓝绿渐渐变深，枝条也变得难以分辨。玻璃让你同时看见表面和表面后面的东西。'],
        '把这幅景象画在纸上，纸张的弯曲和厚薄未必重要。到了这件浅钵上，透过器壁的光也参与了构图。下一件作品会把表面变得更难一眼看穿。'],
      ['collection-22694','这张局部图里，贝壳是怎样从玻璃里冒出来的？',
        ['边缘凸起的亮线','沿粉色贝壳的棱脊看，亮线一条条改变方向。即使只看照片，你也可能想伸手摸一摸那里。'],
        ['半透明的棕色','看浅色贝壳之间的棕色形体。深浅变化让它一会儿像皮肤，一会儿像水里的根茎。题名中的手与海藻，在这里很难彻底分开。'],
        '加莱让图案凸出表面，海洋生物也改变了这只手的轮廓。走到下一盏灯前，再试试把植物形象从器物上拿掉。'],
      ['majorelleWaterlilyLamp','假如要把这盏灯上的花去掉，应该从哪里拆？',
        ['先取下花冠','浅色花瓣围成灯罩。去掉花冠，也就去掉了让光从里面透出来的那一层玻璃。'],
        ['沿着茎往下找','那根弯曲的茎恰好托起灯罩。到了底座，它又变宽、分叉，像植物扎根，也给上方的重量找到了落脚点。'],
        '马若雷勒与多姆工坊把金属和玻璃接成一株植物。这是理解新艺术设计的一条线索。自然形态不只供人描摹，也可以决定一件日用品各部分怎样相接。',
        ['大都会艺术博物馆 · 1900 年前后的设计','https://www.metmuseum.org/essays/design-1900-25']]
    ]
  },
  {
    name:'梵高的三种蓝',hint:'留在 36 厅，从河面、肖像走到教堂。哪一种蓝离你最近？',
    summary:'河上的蓝被倒影切开，肖像里的蓝贴着脸颊，教堂上方的蓝又从窗子里冒了出来。下次看画，先找一块颜色的边界。它和什么相接，会改变你对远近的感觉。',
    stops:[
      ['night','在罗讷河上，星光和岸边的灯光，哪一种更像是伸手就能碰到的？',
        ['天上的星','每颗星周围都有一圈更浅的蓝。把星星想成小孔，天空会不会忽然像一层近在眼前的幕布？'],
        ['水里的灯','岸边的灯很小，落到水里却成了长长的黄柱。横向的蓝笔触把黄柱截断，一路把光送到近岸。'],
        '试着用手遮住河面。少了那些竖长的倒影，远岸一下退到了哪里？下一幅画里也有星星，看看它们离人的脸有多近。'],
      ['eugene','欧仁·博克背后那片深蓝，你把它看成什么？',
        ['遥远的夜空','把目光从左上方的亮星移向稀疏的小点。没有地平线拦住你，画框外似乎还能接上很长一段星空。'],
        ['贴身的背景','顺着额头、鼻尖和下巴的轮廓走一遍。深蓝紧挨着浅黄，脸的边缘像被剪出来一样清晰。'],
        '上一幅有河岸帮你量距离，这里只剩一张脸和几颗星。下一站有一座厚重的建筑，看看它能不能把天空挡在身后。'],
      ['church','顺着教堂的屋顶看一圈，哪一处让你重新注意到蓝色？',
        ['屋脊外的天空','沿着屋脊外面那一圈蓝看，笔触在转弯。墙体轮廓起伏，天空也像在顺着它流动。'],
        ['墙上的尖窗','把视线从天空移到尖窗。相似的深蓝在厚墙中间再次出现，窗像被凿穿的洞，也像嵌上去的蓝玻璃。'],
        '回看欧仁的脸。深蓝曾把脸从背景里托出来，这一次它又从建筑内部透出来。你觉得哪一幅更有纵深？']
    ]
  },
  {
    name:'在船上，还是在岸上？',hint:'沿五层 30、31、32 厅走，试着给每一幅河景找一个观众席。',
    summary:'先隔水看帆，再坐到划船人的对面，最后沿桥望向远岸。画家没有画出你的身体，船边的斜线、人物的大小和画框的截断却给你留下了一个位置。',
    stops:[
      ['monetArgenteuilRegatta1874','要在河边找个位置看帆船，你会先用什么判断距离？',
        ['帆的大小','比较最显眼的一片帆和远处的小三角。它们的形状相近，大小的变化就成了衡量水面有多宽的尺子。'],
        ['画底的水','从画面下沿到最近的帆船，中间横着一段没有船的水。试着遮掉一半，船队似乎会突然靠岸。'],
        '莫奈在你和船之间留了余地。下一幅里，卡耶博特把你请上了船。留意画框下沿还有没有水。'],
      ['caillebotteBoat1877','划船人正对着你。你坐得离他有多近？',
        ['膝盖快碰到了','裤腿被画面下缘截住，想象把那双腿补完整。你的膝盖好像也得往旁边让一让。'],
        ['船舷把我围住了','沿左右两条木船舷朝自己这边看。它们越分越开，最后从画框两边出去，把你也圈进了船。'],
        '上一站你能看清整条船，这一次连船头船尾都看不全。下一站，看看莫奈怎样让你重新站稳。'],
      ['monet1874bridge','把手指沿着桅杆向上移，在哪里感到画面稳了下来？',
        ['竖直的桅杆','近处的桅杆和远处的桥墩都向上立着。把它们一根根连起来，你会发现水面上有了前后两排标尺。'],
        ['横过来的桥','桥面从右边伸进画里，和水中的倒影隔着一段距离。注意倒影的边缘比桥面松散了多少。'],
        '回看划船人的船舷。刚才斜线把你拉进船里，现在桥墩和桅杆让你能隔着水观看。试着说出自己站的位置。']
    ]
  },
  {
    name:'谁隔开了一家人？',hint:'从摇篮的薄纱，到阳台的栏杆，再到客厅里的椅子。留意人和人之间的东西。',
    summary:'薄纱让两个人隔着一层光相望，栏杆把你留在外面，椅背又在一家人中间划了条线。人物之间的关系，有时可以先从家具和织物读起。',
    stops:[
      ['morisotCradle1872','莫里索画的这层纱，更像一道屏障，还是一根连线？',
        ['挡在中间','先看孩子的小脸，再看纱外那张清楚得多的脸。隔着薄纱，你得靠得更近才能确认孩子的表情。'],
        ['把两人连起来','沿薄纱下缘找到搭在摇篮边的手，再沿着另一只弯起的手臂回到母亲脸上。她的目光又把你送回孩子身边。'],
        '同一层纱既能挡住视线，也能指路。下一幅里，试试对马奈那道绿色栏杆做同样的观察。'],
      ['manetBalcony','阳台上几个人离得很近。你先看见了哪一道分界？',
        ['栏杆横在眼前','栏杆从一边横到另一边，截住白裙。想象把它撤掉，你与坐着的女子之间还剩多少距离？'],
        ['身后的暗门','两件白衣服紧贴着黑暗的室内。把目光停在白衣之间，才看清还有人站在更深处。'],
        '栏杆把你和人物分开，明暗又把人物分成前后两排。下一站我们走进屋里，看看还有什么能把人分开。'],
      ['degasFamily','德加把一家人放进同一间屋子。你的目光在哪里绕了弯？',
        ['右边的椅背','深色椅背挡住了男人的大半个身体。想看清他的脸，你几乎得在心里绕到椅子另一侧。'],
        ['中间的白围裙','两个孩子身上的白把目光从左往右带。再看她们的朝向，一个面向画外，一个转向右边。'],
        '回看《阳台》的栏杆。在这间客厅里，椅背、围裙和身体朝向也能组织距离。这些是画面给人的感受，不能单凭它们断定一家人的感情。']
    ]
  },
  {
    name:'田野里的暂停键',hint:'从底层米勒厅走到五层梵高厅，看站立、低头和躺下怎样改变时间。',
    summary:'一群羊还在移动，两个人把工具留在地上，最后两个人干脆躺进麦秸里。沿途你看见了三种停顿。再看一幅静止的画，试试找出刚才还在动的东西。',
    stops:[
      ['milletShepherdess1863','先别看牧羊女的脸。画里哪里还有动静？',
        ['一排羊背','羊背密密地挤成一条起伏的带子，低下去的头藏进草里。试着从左数到右，眼睛也跟着羊群慢慢挪动。'],
        ['合在身前的手','两只手收在身前，低下的头与手靠得很近。她和身后那片铺开的羊群仿佛各有自己的速度。'],
        '米勒在同一片地上画出两种节奏。再往前走，看看另一对低头的人把手放在哪里。'],
      ['milletAngelus1859','假如只看《晚祷》里两个人的手，你能猜出什么刚刚停了下来？',
        ['拿下的帽子','男子双手把帽子放在身前。想象他重新戴上帽子，画面会更接近日常劳动中的哪一刻？'],
        ['插在土里的叉子','叉柄斜着立在身旁，手却已经离开了它。视线在工具和空出来的手之间来回，就能补出放手的一瞬。'],
        '上一幅里，牧羊女身后的羊群还在吃草。这里工具静了下来。接下来上楼，去看梵高怎样画一次更长的休息。'],
      ['siesta','在《午休》里，你先从哪里看出了身体的重量？',
        ['枕着手臂的头','顺着弯起的手肘看向脸。手臂临时成了枕头，头的重量也跟着有了着落。'],
        ['脱在一旁的鞋','鞋留在身体旁边。想象醒来后还得坐起、伸手、穿鞋，休息的时间一下子被拉长了。'],
        '梵高在这里借用了米勒的构图。回看刚才的《晚祷》，比较直立的深色身影和横卧的蓝色身影。两幅画里的地平线各留了多少天空？',
        ['奥赛博物馆 · 《午休》','https://artsandculture.google.com/asset/wd/LwFmpmDARcicFQ']]
    ]
  },
  {
    name:'猫把画框撑长了',hint:'跟着博纳尔，从 70 厅走到 72 厅。看看一只猫、一条路和一幅窄画怎样改变尺度。',
    summary:'白猫的长腿撑起身体，林荫道把距离拉长，最后一幅窄画迫使眼睛上下游走。形状既可以来自画里的东西，也可以来自画框本身。',
    stops:[
      ['bonnardWhiteCat1894','假如把白猫的四条腿缩短一半，哪里变化最大？',
        ['拱起来的背','先沿着猫背走一遍，再想象整条弧线降到地面附近。它看上去还像在小心翼翼地试探吗？'],
        ['肚子下面的空隙','从两条白腿之间看进去，背景露出一块窄长的形状。缩短腿，这块形状也会消失。'],
        '博纳尔把猫画得像一座小拱门。下一幅试试从一排树干中间找路，看看空隙还能把你带去哪里。'],
      ['bonnardAlley','把林荫道当成一条隧道，你从哪里走进去？',
        ['从脚下的绿地','从最下方那片鲜绿开始，沿两侧的红褐色向里走。绿色越收越窄，路反倒显得更长。'],
        ['从两排树干中间','树干一根接一根往后排，上方的树冠连成一片。试试遮住树冠，通道还那么深吗？'],
        '白猫腿下的空隙让身体架高，这里的空隙把地面推远。下一站的画框很窄，试试一眼同时看到人和猫。'],
      ['bonnardWomanCat1891','这次你是从上往下看，还是从下往上找？',
        ['先看女人的脸','从深色的头发向下，经过浅色衣服和裙子，才遇见脚边那一小团深色。两块深色像替目光定了两个落点。'],
        ['先找到猫','猫的尾巴在下方打了个弯。顺着弯曲的轮廓往上找，看看周围的植物里有没有相似的线。'],
        '试着用手挡住上方一截花叶，再放开。窄长的画幅给了目光一段路程，和刚才走过的林荫道有点像。']
    ]
  },
  {
    name:'色点在多远处相遇？',hint:'从 38 厅走到 40 厅。用看画实验的放大镜和眯眼模式，比较三种颜色相遇的方式。',
    summary:'在马戏团里找弧线，在肖像里找色块的边，在港口找倒影。拉开距离后，细小笔触会合成较大的形状，但有些边缘仍然清楚。试试找出最晚消失的那一条。',
    stops:[
      ['seuratCircus1891','先看修拉的《马戏团》。如果眯起眼睛，哪里还能看出速度？',
        ['奔跑的白马','马身是一大块很亮的横向形状。眯起眼睛让腿部细节淡去，白色仍然从左向右冲出去。'],
        ['弯曲的场地','沿着场地的弧线走，再看后面一排排端坐的观众。平直的座席让前面的转弯显得更急。'],
        '细小色点组成了一整场演出。下一站，西涅克只画一个人。看看同样细碎的颜色怎样让她站稳。'],
      ['signac1893','在《撑伞的女人》里，放大哪一道边最有意思？',
        ['脸与橙色背景','沿着鼻尖走到下巴。冷色的脸和橙色的背景在很窄的地方相遇，即使缩小，侧脸也依然清楚。'],
        ['绿袖与紫裙','把两种颜色交界的地方放大，再退回整幅画。袖子圆鼓鼓的体积，靠哪些深浅变化留了下来？'],
        '轮廓让密集的色点有了边界。到了港口，看看陆地上的边界落进水里，会发生什么。'],
      ['collection-7994','比较港口上方和水里的颜色。哪一种形状最难在倒影里找全？',
        ['帆的三角形','先认出一片粉帆，再垂直向下找。水里还有相近的粉红，却很难把三条边都接起来。'],
        ['塔的竖边','沿塔身最直的一条边向下看。水面上一截一截的横笔触把它打断，浅色仍然聚在附近。'],
        '回看刚才那张侧脸。眯眼时，人脸的轮廓能留下来，水上的形状却散开了。用相似的细笔触，画家同时给了你坚硬的石头和流动的水。']
    ]
  }
];

;
// orsay-guide.js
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
  let trip=null,tour=null,next=null,paused=null,pausedBend=null,pausedArrival=null;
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
    pausedArrival=paused?trip.onArrival:null;
    trip=null;status();requestVisitSave();
  }
  $('guideToggle').onclick=()=>{
    if(trip)stop();
    else if(paused)start(paused,pausedArrival);
    focusWalkingSurface();
  };
  $('guideEnd').onclick=()=>{stop(true);focusWalkingSurface()};
  function start(s,onArrival=null){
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
    paused=null;pausedBend=null;pausedArrival=null;
    trip={s,onArrival,zone:null,steps:[],stall:0,path:null,bend};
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
    if(a.onArrival){a.onArrival();return}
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
  window.ORSAY_GUIDE={walkTo(id,onArrival){
    const target=stops.find(s=>s.id===id);
    if(!target)return false;
    active=tour=next=null;start(target,onArrival);
    return !!trip;
  },get moving(){return !!trip},get bendDirection(){return trip?.bend||1},snapshot,stop,advance,mapResults,showLesson};
})();

;
// orsay-palettes.js
window.ORSAY_PALETTES={"assets/completion-content/15413-2.jpg":["#4b4f53","#656564","#7b7b7b","#94928d","#d0ccc6"],"assets/completion-content/15413.jpg":["#78746d","#818080","#949189","#b2aea7","#d3cfc8"],"assets/completion-content/16012.jpg":["#080808","#4c4c4c","#868686","#b3b3b3","#cecece"],"assets/completion-content/16015.jpg":["#473b34","#6b5b50","#827265","#968e88","#c1bdb9"],"assets/completion-content/165829.jpg":["#514c4a","#876d63","#989897","#a79b94","#a8a7a8"],"assets/completion-content/175048.jpg":["#342419","#676460","#958270","#a39d96","#bfbeb9"],"assets/completion-content/200186.jpg":["#555149","#7c7062","#958d84","#d7d7d5","#e5e6e4"],"assets/completion-content/204680.jpg":["#3e3c3a","#62605e","#a6a5a2","#c4c5c3","#cfcfce"],"assets/completion-content/5036.jpg":["#1b1815","#463e3a","#89725f","#ae9c8d","#dbccbc"],"assets/completion-content/6036.jpg":["#1d1e18","#4f4a37","#686553","#b3ad99","#d3d2c1"],"assets/completion-content/6465.jpg":["#5b5a5a","#686664","#6b6b6b","#878177","#bab2a5"],"assets/completion-content/709.jpg":["#442019","#696759","#7a7563","#89846d","#9c9682"],"assets/completion-content/8154.jpg":["#2c2927","#8b8885","#c5b19e","#c9c8c7","#e0e0df"],"assets/completion-content/8594.jpg":["#332f25","#74674a","#8b8574","#b5afa3","#d6d2c8"],"assets/completion-content/9990.jpg":["#1e1a16","#3d2d18","#4a3e2a","#916f48","#b9a483"],"assets/image-cache/0169ef5ec7481b1b98df.jpg":["#1a100b","#3c210b","#63350e","#5d4025","#896745"],"assets/image-cache/01ba862f57ddb1b56e61.jpg":["#1b1f32","#323640","#907743","#a78a41","#ab9d70"],"assets/image-cache/02d61b3d8c9960f405e5.jpg":["#24231f","#2f2c26","#3c362b","#5c4934","#827358"],"assets/image-cache/03d7b9bccefe8699e939.jpg":["#1a1208","#412a1a","#7e4828","#756b52","#b39a73"],"assets/image-cache/04a9dc76313c3142ccca.jpg":["#503f35","#56515d","#7a8785","#be9861","#d3bfa0"],"assets/image-cache/060228706efc646e25be.jpg":["#3c342d","#766152","#848179","#c0afa2","#e3e4e4"],"assets/image-cache/065ea495744105d0185c.jpg":["#2a1b09","#4e2b10","#5d3315","#683b1b","#945c2e"],"assets/image-cache/06b63ed8c0f1dfa7eec5.jpg":["#16120a","#27190e","#775f2f","#a68a5d","#c7ad84"],"assets/image-cache/072bac3f0d9b192d1e27.jpg":["#3a2f29","#5b555e","#90705f","#bc916c","#c6ac9f"],"assets/image-cache/08f45dcf2fa87a07976d.jpg":["#403927","#615d43","#7c714a","#877d5f","#ad9b72"],"assets/image-cache/099a34db998f351bbd0d.jpg":["#0f110f","#1b382b","#40604e","#7f8978","#9eb1a5"],"assets/image-cache/09c9f642f21e7bc1e4c8.jpg":["#80898a","#9db4c3","#bdb1ac","#bec5c1","#dfccc4"],"assets/image-cache/0ab28af43600e08ff1b7.jpg":["#462410","#64584e","#8b5829","#9c8773","#d3d1cf"],"assets/image-cache/0cb4d237dad9b8fbe799.jpg":["#5b5a54","#696862","#757671","#878680","#aaa69e"],"assets/image-cache/0eea4b79b7be37f0ac58.jpg":["#7c7b76","#9b9b99","#b9b5af","#d7d5d1","#eae9e7"],"assets/image-cache/0f7277cb70b9f9d309c7.jpg":["#34332e","#48453f","#5f584e","#7c7870","#a29e98"],"assets/image-cache/0f75cf51ce80a80ca9cd.jpg":["#98a69e","#b3b8b5","#bfc2bd","#cbd0d1","#e1e2e0"],"assets/image-cache/10ca7b54176ba9426752.jpg":["#6d5133","#916c42","#b9894d","#d5ac7e","#eeceab"],"assets/image-cache/122cd9603edf799b29a6.jpg":["#464f29","#565c59","#7c7b68","#a6a2a2","#e2e9f4"],"assets/image-cache/12717592fde1ab7dadfb.jpg":["#3c3122","#53442d","#827250","#9da287","#c2c7a4"],"assets/image-cache/12ac85b61efc29eb335a.jpg":["#544127","#987d4b","#c0b189","#d8cea8","#e5deb9"],"assets/image-cache/14881b8692d6cf382b3e.jpg":["#252019","#5f4927","#878270","#b6a688","#c5c7c2"],"assets/image-cache/14a4fb78513453ccc781.jpg":["#473827","#534f53","#927e6f","#9d8547","#b09f71"],"assets/image-cache/14ee43ef936485272c3d.jpg":["#272823","#4c4c46","#6d6b66","#8a857b","#afa695"],"assets/image-cache/14fd92af6ad95e09fe65.jpg":["#6a643e","#5c6a60","#93826a","#ba9a35","#9aa884"],"assets/image-cache/153cb13f9f4ad7cc132b.jpg":["#42392d","#71604a","#8e8877","#bda586","#bbc6b9"],"assets/image-cache/175c94991fb3bec5147c.jpg":["#26373f","#274863","#396582","#61715a","#618690"],"assets/image-cache/17efa8ca872915a7f2d5.jpg":["#3f2f25","#4f4139","#80756e","#d4d4d4","#ededed"],"assets/image-cache/19b0c2df309048c139b3.jpg":["#626b53","#88755c","#80889a","#a48d80","#aca1a3"],"assets/image-cache/1a211813e9b74f28e34a.jpg":["#566933","#768439","#849262","#a8b391","#b2c0ac"],"assets/image-cache/1b87783f5aa10ff70ee3.jpg":["#a16a46","#96856a","#aa864e","#bba988","#d2c9b1"],"assets/image-cache/1bfbf11fdddc562e1b14.jpg":["#5c524a","#988c7f","#aea193","#bbad9e","#cabaa9"],"assets/image-cache/1c76d2d7a7ccd924364a.jpg":["#665b55","#7c7876","#818183","#9c9087","#bfb9b4"],"assets/image-cache/1d45709eba8bbb6d19dd.jpg":["#715544","#9d8069","#bc9f86","#cfb299","#e3d0c3"],"assets/image-cache/1d5203acdad67b9ac722.jpg":["#1b1511","#4a3a32","#6f4936","#7f6755","#857979"],"assets/image-cache/1d921fc5be2a50fbb995.jpg":["#3b302d","#504b4b","#888584","#b3b3b4","#cccccc"],"assets/image-cache/20a943c4c9bca6269276.jpg":["#3a3528","#454336","#6c5f3f","#9a885d","#bea673"],"assets/image-cache/22b2216d966999c46260.jpg":["#a76e49","#d48b4e","#ada797","#ddc7a6","#e6d6bf"],"assets/image-cache/22dd1def57c2106ef7a1.jpg":["#37331a","#3b3721","#483e21","#564724","#74612d"],"assets/image-cache/22f57b29f660d3e27d56.jpg":["#2c2519","#4d4334","#87817a","#a5a2a0","#c9c5c2"],"assets/image-cache/237cbe3e7034e41d2243.jpg":["#536136","#5a694e","#808144","#969066","#a9b4a7"],"assets/image-cache/24dc18ce595c27d04897.jpg":["#4a4f3b","#596258","#706f57","#6c7b74","#868a79"],"assets/image-cache/272ac20ee5e7c0a49b4c.jpg":["#3e301a","#644716","#83631d","#a98f6e","#d1b98b"],"assets/image-cache/281db05b08c1bc1ae891.jpg":["#2b2e25","#484832","#605a52","#7c7a6e","#8e9d9c"],"assets/image-cache/28739537d6175aef7fcc.jpg":["#53635b","#647670","#878877","#919a92","#bcb9aa"],"assets/image-cache/2949e4e4550f333f3a68.jpg":["#392c20","#583f29","#67543d","#866d4f","#a99673"],"assets/image-cache/2997bc417bc43c558317.jpg":["#343434","#625c4f","#7d745e","#938b77","#c3bcab"],"assets/image-cache/2a750ea184619effd592.jpg":["#262110","#473e1d","#70673d","#ac9e75","#c2b98e"],"assets/image-cache/2ac334707e6afcccaffd.jpg":["#3c3725","#594836","#665b59","#8d7366","#989191"],"assets/image-cache/2b365abb5da6bc8154cd.jpg":["#515b4c","#746f56","#80806f","#a59877","#d1c29c"],"assets/image-cache/2bcdd4c36b77d651b507.jpg":["#392f29","#573524","#5c3e2a","#79593c","#b2946f"],"assets/image-cache/2c775e587e713363f9c8.jpg":["#302d29","#4b4a42","#715a3a","#716b5b","#c4bba3"],"assets/image-cache/2f132a8109fa563e860f.jpg":["#65796e","#77968c","#a6a285","#9db4a6","#ccc8ae"],"assets/image-cache/2fdbf59b22420adf280d.jpg":["#4b6244","#c65c4c","#758787","#ce9d6e","#c2b6af"],"assets/image-cache/2fe5afb9e8f3b3d3bc56.jpg":["#3b4565","#38499d","#838996","#908c6a","#c0b79e"],"assets/image-cache/3030a319c0f479ceb0df.jpg":["#1c0905","#37220f","#645d3f","#b0a17a","#dacfac"],"assets/image-cache/30aeff2d83b188fd1b05.jpg":["#7c5e3e","#a07733","#a17a46","#b78835","#b88647"],"assets/image-cache/31f4f58f9c1ff97bdf74.jpg":["#2f2f2f","#565656","#6d6d6d","#959595","#cdcdcd"],"assets/image-cache/324d77f07275b81f84f3.jpg":["#261706","#4e3d20","#776642","#8d866a","#c2ad7d"],"assets/image-cache/3260843d8618702e9bfc.jpg":["#1e150b","#352313","#6d4324","#785c34","#9c7857"],"assets/image-cache/3276d0438093db16851d.jpg":["#182422","#1b2623","#1e2824","#222b25","#3c483d"],"assets/image-cache/3342efb5d783bd74a0b6.jpg":["#000000","#020101","#716d68","#b1b4b0","#cac5c2"],"assets/image-cache/337a85cfeda0f32dafd6.jpg":["#3a2b14","#57411a","#6d5225","#b0a178","#e1d09e"],"assets/image-cache/340492dc1df13be28584.jpg":["#645a58","#6d615f","#796c69","#847670","#9d8f88"],"assets/image-cache/340ab1d6b6da97a41133.jpg":["#342a19","#4b6f5c","#916d39","#c29c46","#b1b39b"],"assets/image-cache/3461fd45f9036dd34bb2.jpg":["#442e23","#765c48","#917965","#bda182","#ddc4a1"],"assets/image-cache/3462204bcdd5396afa55.jpg":["#322717","#60482b","#827a5c","#bdb298","#e0dac5"],"assets/image-cache/3555262c0501f6dee3c4.jpg":["#76736a","#8e7765","#a1a49d","#b3a380","#bbb499"],"assets/image-cache/36912985bfc73959fde7.jpg":["#322e25","#433d30","#5b4f3b","#8b7052","#c7a97d"],"assets/image-cache/371ee5393c6660803432.jpg":["#22200c","#292b1a","#554d1a","#66684b","#bbb185"],"assets/image-cache/382da5f6ca5694df61e7.jpg":["#342111","#514223","#715329","#8e6d3c","#a98f66"],"assets/image-cache/3881586aff27bdc02660.jpg":["#7c7b79","#8f8d8b","#9c9b9a","#aaaaa8","#bfbebd"],"assets/image-cache/394f82c76a85cfaeed41.webp":["#2e3652","#7d604c","#7f7676","#a88861","#b1a28e"],"assets/image-cache/39d606577213022c4073.jpg":["#454733","#465a48","#6a6a51","#786a31","#a0815b"],"assets/image-cache/3a14b60128e657290e47.jpg":["#292019","#5e5042","#757068","#a49c90","#c5c3bc"],"assets/image-cache/3a16490af3cae6656c11.jpg":["#201d18","#2a251d","#604b2b","#ab8852","#c9b593"],"assets/image-cache/3a89f83dabc0770d3e48.jpg":["#8a7237","#8396aa","#ae9550","#c6b476","#c1be9b"],"assets/image-cache/3cf1773f8373fbe3128c.jpg":["#181f1d","#363329","#735f3b","#836f44","#b0936c"],"assets/image-cache/3d406be5552c13490e0a.jpg":["#1e1e1d","#403e3b","#5c5a56","#7c7b78","#979695"],"assets/image-cache/3d5ab9d1b15aed2d65b3.jpg":["#43461a","#4d4e32","#5b6310","#898259","#bbb3aa"],"assets/image-cache/3dbeb7b03697cea9613a.jpg":["#49301d","#4d4331","#6a4d36","#826d55","#b19979"],"assets/image-cache/3f1d2ec5aec1e87e74be.jpg":["#4d3825","#535557","#7b5423","#706a61","#9c7d55"],"assets/image-cache/4036f2b9fd6055c31fde.jpg":["#150d0d","#504e48","#827f78","#a1a098","#c2c6c2"],"assets/image-cache/40d9e512e778625ddd89.jpg":["#6e8481","#8aadb9","#b9a778","#aebeba","#a7c7d2"],"assets/image-cache/4350049619483f085290.jpg":["#626572","#738095","#9b9795","#909baa","#a9abad"],"assets/image-cache/4670571c3b8b07099a0f.jpg":["#3c2e27","#755443","#beb5b0","#dcc8bf","#d9d9d9"],"assets/image-cache/46bc78d3cb667af5df36.jpg":["#707162","#a68d61","#acc08c","#ddb75e","#d9cb9e"],"assets/image-cache/475b52b70b096871790e.jpg":["#5c513e","#8a6c3e","#a87830","#ae8248","#c4ab86"],"assets/image-cache/482426689481bac481e2.jpg":["#40493c","#475a5d","#72653d","#616f64","#8b8762"],"assets/image-cache/49601a3bf81a8cb8d303.jpg":["#1a1d1b","#302216","#514c40","#b9a786","#c6c5b3"],"assets/image-cache/49c2657f9ec63ae5703d.jpg":["#1b1712","#443a2e","#784e33","#64584c","#907259"],"assets/image-cache/49cff39e600e464f69c6.jpg":["#726c5a","#8b9268","#949e9a","#b79981","#c2bb9d"],"assets/image-cache/4a746f002cfd42e9f4f7.jpg":["#303e46","#526859","#847a68","#b0a968","#b3b5a5"],"assets/image-cache/4b8a2847fe7db36915e2.jpg":["#363e29","#435035","#5a5b3b","#667353","#9c977d"],"assets/image-cache/4bbc86fb27179625ac5f.jpg":["#271c0c","#3e2e12","#6a5324","#a58a4e","#c2a971"],"assets/image-cache/4bfea9f9cd10da3c0419.jpg":["#222217","#454130","#42423d","#565751","#bba475"],"assets/image-cache/4c40cfce99730a419d63.jpg":["#748b91","#84949c","#9fa7aa","#b7b6b4","#c7c5c7"],"assets/image-cache/4cd9f3e56438a9e85369.jpg":["#533c1e","#675c49","#90744a","#bd9b5a","#cab583"],"assets/image-cache/4ce1ac0424f691c75760.jpg":["#8d877e","#afb0b3","#c8c2bd","#c7c9cd","#ddd9d3"],"assets/image-cache/4d55831963ee14d77e77.jpg":["#503526","#6c3d24","#6b513c","#815a37","#8e7864"],"assets/image-cache/4dafcca0fa7fdf554ec1.jpg":["#3d3932","#644837","#885c41","#927e68","#b49b84"],"assets/image-cache/4e1c2adb9b4f75526a10.jpg":["#211414","#303039","#6e6047","#a78d63","#bba689"],"assets/image-cache/4efe6f864cd288204c20.jpg":["#3e3e3e","#656565","#858585","#c3c3c3","#f6f6f6"],"assets/image-cache/4f9a6768079a304e5112.jpg":["#181815","#4a4538","#686857","#7d7e7b","#a4a49f"],"assets/image-cache/4fff2b571f106f6f815e.jpg":["#4c4527","#68532d","#746442","#947f5f","#ae9b81"],"assets/image-cache/5000e58bb222c44a829a.jpg":["#2f2310","#3b2d1c","#735632","#93825b","#b39b6c"],"assets/image-cache/50d6aba3d0b33ebae35a.jpg":["#1b1510","#3a2519","#614221","#a1906c","#b9b494"],"assets/image-cache/519b4ee9f2dfbe899892.jpg":["#6d4939","#a06952","#a87864","#bc8c73","#caa691"],"assets/image-cache/52887c851b664cdf9d84.jpg":["#342920","#4e3b28","#5c482e","#6b502f","#826942"],"assets/image-cache/53ed7dbed26186f7b031.jpg":["#40516e","#76818a","#a1a190","#a5aba5","#bdc4c1"],"assets/image-cache/55822b0c970e3c64519b.jpg":["#61604a","#8d7d5d","#9b9b8e","#b39e80","#beb5a5"],"assets/image-cache/55f4e2d70e5d2cf9d082.jpg":["#353019","#5f5028","#64634a","#796443","#81826b"],"assets/image-cache/5612fdacd7e639df8aee.jpg":["#251e14","#2d2d1a","#433923","#555431","#897450"],"assets/image-cache/56f6ca1d707bde480989.jpg":["#392f1e","#7b580e","#6c6451","#af8c44","#d5c9b0"],"assets/image-cache/58336a1814bacb5da319.jpg":["#403913","#58522b","#9a8558","#c9b48f","#edd09e"],"assets/image-cache/5863b835f213c25a15c9.jpg":["#14170a","#1b1d12","#222319","#5e553a","#ac966c"],"assets/image-cache/58dad04c290d280e5b7b.jpg":["#18212a","#2c474f","#615651","#5c7079","#97908e"],"assets/image-cache/5a1a09acfff675cb197a.jpg":["#5c573f","#9f764f","#d9965e","#aba382","#d1c8a4"],"assets/image-cache/5a49106f378bbba25025.jpg":["#7d6853","#978368","#af956e","#b1ae9d","#cac6b6"],"assets/image-cache/5a8646377723e527fd76.jpg":["#53575c","#60708b","#9f6862","#bbae92","#caaf66"],"assets/image-cache/5aaef67de9c52a9f6092.jpg":["#4d4034","#6b4d39","#78674a","#9a8145","#a08f61"],"assets/image-cache/5b3e87ab3fbcf9365fb1.jpg":["#736e5d","#948d7a","#b1a587","#cabb95","#d6caab"],"assets/image-cache/5d63540baf0cd839bc29.jpg":["#474c51","#757b79","#7b8594","#9d9594","#b1adab"],"assets/image-cache/5d70f6399844b23d2ab5.jpg":["#3f3926","#50595b","#69583f","#626d75","#807d76"],"assets/image-cache/5e31f28c8714ee76a6c2.jpg":["#542c20","#95562f","#ab9a8d","#c8c7c1","#efefec"],"assets/image-cache/60d19e56672b0831511c.jpg":["#34342d","#45473b","#787f70","#b1b9a9","#d1d8c8"],"assets/image-cache/619b984af27843efb548.jpg":["#453926","#604f32","#7c6d4b","#8b7c57","#9c8755"],"assets/image-cache/62e9da45b5cbc093b9d4.jpg":["#6a4124","#7b7b64","#a8875e","#abad97","#f1e9de"],"assets/image-cache/651ffbc988d534beb9ff.jpg":["#573a1b","#866b4a","#ae9372","#cdb293","#dfccb3"],"assets/image-cache/6574ce9616cec68829f4.jpg":["#1e1e1d","#403e3b","#5c5a56","#7c7b79","#979695"],"assets/image-cache/65d2541090cabd8efcfc.jpg":["#938064","#aaa68a","#c0a377","#bdad8f","#bcb5a0"],"assets/image-cache/666eb0777ecc30c09efe.jpg":["#33271e","#605040","#817566","#aa9885","#ddd6c8"],"assets/image-cache/6721765a2843515d5d72.jpg":["#4b605d","#777e6d","#949985","#b2a992","#c4bcb3"],"assets/image-cache/69fd198f666b429cc84e.jpg":["#6d7d72","#b0a893","#abb0a6","#c3b8a3","#d1cdc2"],"assets/image-cache/6a5c00998e58e7866f20.jpg":["#3a220e","#572d0d","#623611","#56452e","#a3a39b"],"assets/image-cache/6abc5f651fe6b3163e3a.jpg":["#52474a","#706a70","#9e8e87","#c7b8a4","#dbd1c7"],"assets/image-cache/6c07d96c93576ae3fd84.jpg":["#6a6554","#907e64","#8b8277","#a8977b","#c4beba"],"assets/image-cache/6c183e05d687260dfed2.jpg":["#433923","#684e30","#7f5538","#8a6754","#9d7c65"],"assets/image-cache/6c8325d71019a2795bbe.jpg":["#725e3e","#817351","#9d8256","#a0a396","#c3b8a3"],"assets/image-cache/6dc81423a4052341861c.jpg":["#3a2e1f","#594427","#724a25","#766942","#988255"],"assets/image-cache/6e01c6f083a041ffe0d7.jpg":["#321e13","#433727","#624931","#885f40","#c58a5c"],"assets/image-cache/6e054e31165f140bdba1.jpg":["#38332e","#535456","#74716e","#8f8578","#c0c1c1"],"assets/image-cache/6efaa3f8ee1f80c0a39d.jpg":["#322e25","#41372a","#564630","#6a5539","#897350"],"assets/image-cache/6f5ab4259e2f6cc63d2b.jpg":["#1c2422","#3f4744","#7c8881","#98a49a","#dae6da"],"assets/image-cache/6fac4c498c3284551388.webp":["#382918","#78552a","#76716a","#c0925e","#cdbdb1"],"assets/image-cache/6fb96a9dd4f6e6b8ca55.jpg":["#514638","#597367","#8e7365","#9f9d99","#b6b0aa"],"assets/image-cache/722994827d7cbd92bba1.jpg":["#694730","#8a6745","#a1875e","#bcb19e","#e9e9e2"],"assets/image-cache/7311cc590838a088d86b.jpg":["#262520","#414e46","#645a3e","#5a736c","#90938a"],"assets/image-cache/73285cd2373e8f7cfe9a.jpg":["#33332e","#4a4a43","#695041","#79725c","#b9a480"],"assets/image-cache/74cf6f58ec2610a1a0d7.jpg":["#322a23","#514331","#6c624d","#a8856a","#c4b58e"],"assets/image-cache/74e378faa444fbed0eaf.jpg":["#000000","#090909","#454545","#a6a6a6","#fdfdfd"],"assets/image-cache/75a815e3efea3bb7e4d4.jpg":["#576c71","#8c8b70","#b59372","#909c94","#bdb7a9"],"assets/image-cache/75ea8b297c0b306aec8d.jpg":["#293820","#376e5f","#9f9a77","#d7c99a","#ede7c0"],"assets/image-cache/768063532b9930d54390.jpg":["#000000","#1e1e1e","#dadada","#ffffff","#ffffff"],"assets/image-cache/774ea8babe05484d9c97.jpg":["#3b412e","#4d4d37","#6a684d","#908972","#bdb7a3"],"assets/image-cache/77b4c64f344571b7d816.jpg":["#514735","#7f704e","#8c8268","#a59b7a","#b2ac95"],"assets/image-cache/788bd6fecff8fed38003.jpg":["#415146","#4d6e50","#737b3a","#6a7b56","#a3966f"],"assets/image-cache/7ae19dbdd35120ac28c9.jpg":["#1a1208","#412a1b","#7e4828","#7c644a","#ada17b"],"assets/image-cache/7b5feaa8d3c87014dc79.jpg":["#1a1514","#4b3b2e","#75614c","#8d816a","#b8a086"],"assets/image-cache/7be1b429e0d3f54fba3c.jpg":["#473b24","#5c4b2d","#645941","#7d6550","#98816c"],"assets/image-cache/7c0aa25e4733b923dd90.jpg":["#46341b","#624219","#59503f","#897856","#aea48b"],"assets/image-cache/7cd932e0252c378dba34.jpg":["#4b605d","#777e6d","#949985","#b2a992","#c4bcb3"],"assets/image-cache/7d596b57210f3b92247a.jpg":["#7a7552","#a8936a","#aaa695","#c8ad81","#c9c6b5"],"assets/image-cache/7d7bf8c8692ea0ab5a11.jpg":["#4d4a48","#5f6063","#777677","#8f9196","#b8b7b5"],"assets/image-cache/7d944fe7f4d5efd871d8.jpg":["#4f3d35","#685041","#786857","#95836f","#baa896"],"assets/image-cache/7e64089e5a6de71d02d0.jpg":["#516558","#62798f","#888774","#c2a780","#9fafaf"],"assets/image-cache/7f9c39de94e57e973be4.jpg":["#281e19","#41362a","#66442f","#826a47","#af9164"],"assets/image-cache/8178812538cf015e140a.jpg":["#63695a","#908a67","#8c908e","#baaa8a","#c8c2ac"],"assets/image-cache/8198fd358ddfe3233983.jpg":["#322e25","#413729","#56472f","#69553a","#887250"],"assets/image-cache/81fc290ee5b57be8a4d8.jpg":["#1d1409","#34200a","#3d260b","#4a3216","#835826"],"assets/image-cache/822b0226185041d29576.jpg":["#373737","#424141","#535353","#858583","#bfbfbe"],"assets/image-cache/82395e3785723514f54c.jpg":["#2d1d17","#5e4b3b","#7b715e","#8b7e6a","#aea48f"],"assets/image-cache/82ba4aebc6f8450717f3.jpg":["#552716","#7f4025","#915a40","#bf885e","#d4bca8"],"assets/image-cache/838f21bfea3c47d0884d.jpg":["#61412e","#996f44","#8f8483","#b39f8e","#d1c0ab"],"assets/image-cache/840ba5eeef0755dc2229.jpg":["#111007","#60573b","#a79873","#bcaa81","#ccc098"],"assets/image-cache/866b4a0ff9805f814d87.jpg":["#6e421c","#857a72","#9e7d59","#979797","#b0b0af"],"assets/image-cache/87410ba75439b9dbd567.jpg":["#343a32","#5d4026","#735432","#625f5c","#deccab"],"assets/image-cache/877dea5884b182d5c3ca.jpg":["#4a360f","#604b26","#765a0a","#a48345","#dfe0de"],"assets/image-cache/87d5564f4f1f6efde9d4.jpg":["#7a654f","#988673","#bcac97","#dad7cf","#e9e9e9"],"assets/image-cache/8866675e0f684cbc5d61.jpg":["#2b3023","#383e35","#696145","#7a7768","#a19278"],"assets/image-cache/88da5e60637196b4450e.jpg":["#334246","#3c6054","#556d55","#7a7054","#8d987a"],"assets/image-cache/8a31ac01df42e88be641.jpg":["#493a31","#7b716a","#a59685","#cbbcab","#d3cecd"],"assets/image-cache/8b8a3fafad8b0cc0d7ff.jpg":["#5e5950","#7a6854","#817674","#ab9680","#c2b4a1"],"assets/image-cache/8cbd8a3224df266eb809.jpg":["#555138","#6d6446","#76725d","#93886e","#acaf9f"],"assets/image-cache/8e1d1d789e9c6d705435.jpg":["#45403a","#525252","#746557","#a18368","#d1b093"],"assets/image-cache/90254503f9d1d1101849.jpg":["#4b3f2b","#635238","#806b41","#8c8060","#d0c09e"],"assets/image-cache/90311897a3bce9c5917f.jpg":["#766253","#9d8774","#b39b85","#c5ad94","#d4bca4"],"assets/image-cache/90385e6f12530e04fd70.jpg":["#2d1e0a","#5c4315","#876626","#977d48","#ae9e7e"],"assets/image-cache/9141871d5de170b82540.jpg":["#2c2013","#513a19","#574a32","#8a7347","#b1a470"],"assets/image-cache/91a24f1dd4c712a37873.jpg":["#282330","#352f46","#5b4b46","#555563","#818077"],"assets/image-cache/96084028501d54ec2d4d.jpg":["#3a4454","#3669a2","#63788e","#95734e","#b9b590"],"assets/image-cache/9692504f086be5bff86b.jpg":["#28282a","#43433c","#80755d","#d3c989","#d5cfa2"],"assets/image-cache/988ab812414c87d27a9d.jpg":["#474747","#656565","#878787","#b7b7b7","#e0e0e0"],"assets/image-cache/98d86593c1d3a0445824.jpg":["#332c27","#5c5545","#ad6e5a","#9f9179","#c2aa8c"],"assets/image-cache/9942cf1131068ade2a1d.jpg":["#6f6760","#989691","#a4a39e","#a8a8a4","#c4c1be"],"assets/image-cache/9c307f37ca78ef6e3da3.jpg":["#816149","#947e65","#b18e6e","#b6a492","#c9b6a3"],"assets/image-cache/9c81f6b22881b3255568.jpg":["#2b191c","#473435","#796a59","#878277","#c0b8a1"],"assets/image-cache/9e87cee5909c71d89781.jpg":["#362c24","#66503b","#8d7458","#b4aa8f","#e0d6b9"],"assets/image-cache/9ede231ff91ddc3faf89.jpg":["#473e1f","#7e6932","#9b976b","#c4bfa0","#d3d5cd"],"assets/image-cache/9edf0bed1e4d8b0f0ff6.jpg":["#645745","#976b54","#848486","#aa8c7f","#bdada0"],"assets/image-cache/a048dc1531481641af7b.jpg":["#383b3d","#797a55","#96aabe","#d3d1cf","#cedeed"],"assets/image-cache/a10c30dcfe6d1d6f979b.jpg":["#6e6150","#998565","#a1a290","#c2bc9e","#d3d2b6"],"assets/image-cache/a13b99b069cce38b0f38.jpg":["#535e5a","#667f91","#8f8e7b","#839daf","#a9b0b2"],"assets/image-cache/a2a2346c7b279ccffb54.jpg":["#392816","#5e4731","#816952","#918480","#c5b6ac"],"assets/image-cache/a3635db84c1ff38951e4.jpg":["#646c55","#849098","#a48e5f","#a2a5a2","#c0b19b"],"assets/image-cache/a41e909fd7933ad9232b.jpg":["#275c5d","#726150","#c05c29","#627f87","#c7b388"],"assets/image-cache/a5be6c4558c988d4178c.jpg":["#3b3a39","#525150","#686564","#8d8c8b","#c9c8c5"],"assets/image-cache/a69d57cbee8891740f3c.jpg":["#494322","#655b35","#7c6d48","#9b8e79","#c1b098"],"assets/image-cache/a6dd2e49e27ee5d09264.jpg":["#202019","#26231c","#322c1f","#7c5c34","#9c815d"],"assets/image-cache/a8dffea0de6e0b0dc359.jpg":["#1d1c18","#3a261b","#242f2b","#2e3932","#5a4932"],"assets/image-cache/aa416b996a0b16ae6a0d.jpg":["#5f5435","#8f8258","#a9885e","#b1afa6","#d7d4cd"],"assets/image-cache/aa7182483f0726ebb86c.jpg":["#212d28","#45534a","#677165","#8d9890","#d2d2c9"],"assets/image-cache/aa90ae1471c8fd578ea9.jpg":["#ada667","#a1adaa","#c1aa6c","#b7ae87","#bcbeaf"],"assets/image-cache/ab5b5aa9c75d79fe6172.jpg":["#010101","#090a0a","#2b2f32","#656a6e","#afbac5"],"assets/image-cache/abffa767fbbf959fce24.jpg":["#0f0a08","#261f19","#41372b","#645038","#9a7f59"],"assets/image-cache/aceb566976523bdeb6a3.jpg":["#5c595e","#887f78","#898e92","#9c968f","#abaaa6"],"assets/image-cache/acfad22f86a33b71c9c8.jpg":["#202323","#2c2f2e","#63543e","#897a5d","#ac9878"],"assets/image-cache/af424ea05226009de1ab.jpg":["#575758","#7b7770","#89939a","#b39f8f","#b2b4b7"],"assets/image-cache/b055a124eac2c39deb2f.jpg":["#585f52","#7d7455","#728190","#98846f","#a39e99"],"assets/image-cache/b1e2f119584208762554.jpg":["#1f1c16","#1c2b2b","#402a14","#60371b","#7f633d"],"assets/image-cache/b26994aba7844487727d.jpg":["#28140b","#35270f","#57340f","#6a5624","#8f7032"],"assets/image-cache/b290115e8f6a35663743.jpg":["#482827","#6c433b","#877566","#bca285","#cfc9c1"],"assets/image-cache/b29fa2e7b611083ef6af.jpg":["#34312d","#847f7c","#b7afad","#c4bfbd","#dad7d7"],"assets/image-cache/b36f452886ab69959497.jpg":["#301205","#5b401f","#9e7a47","#ab9065","#c7b08e"],"assets/image-cache/b3ad7489ebbadf45e02d.jpg":["#281f12","#3e2610","#503814","#4e4028","#8e7847"],"assets/image-cache/b3ae18c9e993dd20e14e.jpg":["#414d41","#675f4c","#747e6c","#988e72","#9db1a8"],"assets/image-cache/b439fdae5f1e8250764d.jpg":["#271c11","#2d2a1c","#2b4043","#574530","#827a68"],"assets/image-cache/b49666de242147847c4d.jpg":["#382816","#543d1f","#866742","#a68d67","#c3a77b"],"assets/image-cache/b4a31da69be179932599.jpg":["#5b594e","#776d58","#96835e","#a8a28d","#d8cfbe"],"assets/image-cache/b4a8b8aabe985b8c6bd8.jpg":["#4e463e","#5e584f","#5d5c58","#856b4f","#9c8a75"],"assets/image-cache/b4bdf99998fa5f8bd6e4.jpg":["#000000","#000000","#4e4e4e","#fdfdfd","#ffffff"],"assets/image-cache/b53e9d87c52e6b9f2285.jpg":["#625c4b","#767266","#989a92","#92aec5","#bac4c8"],"assets/image-cache/b67500582ceaba328af9.jpg":["#412523","#665247","#a19a8f","#d5d6cf","#e0e3e4"],"assets/image-cache/b67d274d305e835703bc.jpg":["#695e61","#806f70","#978782","#9d979d","#cbc8c9"],"assets/image-cache/b6ca76f4399945feeb35.jpg":["#24241f","#41392c","#67583b","#737668","#bdb18e"],"assets/image-cache/b71775da62719e7affe8.jpg":["#11110f","#272419","#613f15","#895011","#af9028"],"assets/image-cache/b771ee5557492eaec974.jpg":["#271b14","#462e19","#553d1b","#6d451f","#85671d"],"assets/image-cache/b7f3fc172215b5ea60e6.jpg":["#745732","#7b816e","#aa9368","#8a9d94","#a3ab9e"],"assets/image-cache/b801e3d94fffb61ae280.jpg":["#2d2928","#534b3b","#6b6755","#938569","#b5a989"],"assets/image-cache/bab0bb2a7a8595449a7a.jpg":["#2a2721","#413024","#5e4228","#7c6037","#9e7f53"],"assets/image-cache/bc282863172a1fb2607f.jpg":["#283531","#424f50","#676a5d","#7e7664","#9a856c"],"assets/image-cache/bcae0ef1a102e0a993a6.jpg":["#5f5d51","#736f5e","#837d6b","#b6b09c","#d0cbbc"],"assets/image-cache/bd930b6376482d0c8ceb.jpg":["#665838","#965135","#868351","#ab9756","#baab7a"],"assets/image-cache/bdd705fce246b4e357ef.jpg":["#37231f","#aa1f20","#dc2c24","#b85b48","#c1a695"],"assets/image-cache/bde8e7a51150e68ee8a9.jpg":["#4e4137","#697571","#947c5e","#849ca5","#a7b3b3"],"assets/image-cache/bedd0644c4f24521889a.jpg":["#343332","#605f5f","#acaba9","#c5c5c5","#d2d3d2"],"assets/image-cache/bfc77742921e62dcdb05.jpg":["#533e3c","#725a4f","#58626a","#76796f","#9b8970"],"assets/image-cache/bff6363646bb5a1c763f.jpg":["#242521","#413c2f","#6d3b2d","#565849","#78725a"],"assets/image-cache/c053bf79dc32bc17b526.jpg":["#423b39","#67675f","#886335","#957558","#ada183"],"assets/image-cache/c2004988e4630420fa06.jpg":["#8c5c56","#89736a","#a47265","#c48256","#ca9079"],"assets/image-cache/c3b6d8192ad3d9138f4a.jpg":["#404646","#64665d","#8e6e49","#65797b","#a29777"],"assets/image-cache/c5175f4c97650a52f352.jpg":["#667672","#889ca1","#aba49a","#b5b8b4","#cbcbc8"],"assets/image-cache/c5700473f8d7bc752dfa.jpg":["#975c24","#a6816b","#d38a70","#ddad7b","#e1af98"],"assets/image-cache/c5f3a768bfb96ed22e1f.jpg":["#3b3934","#74695d","#a9a29a","#c4b6a6","#d9cfc1"],"assets/image-cache/c71f4bd398589d5617f8.jpg":["#3d381d","#5e4b29","#97784c","#a99b7c","#c8c0a8"],"assets/image-cache/c86bbf589b74b9214248.jpg":["#0f0e0a","#3a2616","#896235","#967d54","#c39e79"],"assets/image-cache/ca38aa867a93a66baaa8.jpg":["#3a2c1d","#655345","#8a7157","#a3948a","#d3cdcf"],"assets/image-cache/cb16a8218581b15091e2.jpg":["#575048","#826d5c","#a19c91","#e1e0df","#e9e9ea"],"assets/image-cache/cb43eb9a9bc2ca287c54.jpg":["#3b3125","#634f29","#726747","#8e7846","#a29a81"],"assets/image-cache/cb6a760c79c1b16853d0.jpg":["#332d27","#5c5645","#ac6e5a","#9e9178","#c0a98b"],"assets/image-cache/cbe6d87b0853e7541914.jpg":["#19130d","#3c2e1f","#665540","#7f735f","#b8a88d"],"assets/image-cache/cd0822631eb2907c028a.jpg":["#434e5f","#676461","#686f78","#a18f76","#b8ae9e"],"assets/image-cache/cd1e29cf0847bb806067.jpg":["#52483a","#766b61","#b49978","#c5c4ca","#e6dfdb"],"assets/image-cache/cf5aa599d08a91dd439f.jpg":["#3b3734","#796e64","#aa9c8f","#cdbdad","#d6c8b9"],"assets/image-cache/d059fe0c5e41e73aa211.jpg":["#3c2a13","#3f392a","#8e661d","#a28357","#d1b57c"],"assets/image-cache/d0c79373b79ee6de3139.jpg":["#62503b","#9a753d","#957c5a","#cfb187","#d7c6a8"],"assets/image-cache/d11b82e49b7fef03fe7f.jpg":["#322d2b","#7d766b","#898986","#a1a099","#c3c7c2"],"assets/image-cache/d1ea158b667f547ecc00.jpg":["#675a36","#a2603f","#89683d","#a37f38","#b99d5a"],"assets/image-cache/d2a4ee21b00c7ef20b86.jpg":["#000000","#010101","#6c6c6c","#fefefe","#ffffff"],"assets/image-cache/d2cff4c35aa1d8dea184.jpg":["#322c25","#6f5a4e","#7e7468","#9c7c6c","#aca097"],"assets/image-cache/d30a6cfb3a2ab54f3830.jpg":["#3b200d","#604a3e","#966035","#b68e5f","#d6c3a1"],"assets/image-cache/d37240b1b070f9171854.jpg":["#463f30","#7c7775","#837e7d","#9b9694","#cbc9c8"],"assets/image-cache/d398e98dce4c4eed8ec2.jpg":["#553f26","#8a7558","#beae96","#e0d9cf","#e4dfd9"],"assets/image-cache/d3af95762bbd925ccd8b.jpg":["#675a36","#a2603f","#89683d","#a38038","#b89c5a"],"assets/image-cache/d3d64adcc1b08e9ac1bb.jpg":["#54453c","#906151","#9e9282","#cba98a","#d6cdbc"],"assets/image-cache/d583c17fffb22e8c651c.jpg":["#5c4e4c","#8b6e56","#9a7d60","#a5825c","#b09983"],"assets/image-cache/d60f4aefaf89213619b6.jpg":["#372d1b","#4a6e5b","#906e39","#c09b47","#b0b29a"],"assets/image-cache/d674f94e49a5c6e9b0e8.jpg":["#63422d","#7b5a41","#98785a","#b39576","#d3b895"],"assets/image-cache/d67ff8dfad9fe4f0601d.jpg":["#3d382b","#684f35","#7d6d55","#a79375","#bebcb1"],"assets/image-cache/d73b441a298ca10367bd.jpg":["#2b2314","#35362a","#664d21","#957f57","#d6b386"],"assets/image-cache/d7f1f62620a497024739.jpg":["#34464a","#4a5451","#4f6065","#8c8d8e","#bbc0c6"],"assets/image-cache/d91b15b213889959cd20.jpg":["#3f382e","#5f5241","#816850","#b1916b","#e8c494"],"assets/image-cache/d9cb3a7a8a2f6911fa16.jpg":["#55604c","#67776a","#928d7f","#8090bb","#c5b9c7"],"assets/image-cache/dacbf8f2c4a27f4526ab.jpg":["#7a452b","#a37961","#ca936d","#d8b69d","#e0cbb7"],"assets/image-cache/db8e3bddf5891fc59056.jpg":["#3a2e1d","#524530","#845d3d","#92876b","#b3aa91"],"assets/image-cache/dc8f97bba348c1d8c5a4.jpg":["#223631","#2e4e4e","#70644f","#9e8d57","#d7ae5c"],"assets/image-cache/dccaae846638a644bed9.jpg":["#567c8e","#87a7ad","#a1b7bd","#b7c2be","#c0ccce"],"assets/image-cache/de6701e734c5bd2edd0d.jpg":["#464735","#555644","#726a50","#778171","#8e8f75"],"assets/image-cache/dea56f1bb03048d4573f.jpg":["#312619","#645d4f","#b9b7b0","#e0dfd9","#e7e7e6"],"assets/image-cache/ded903dfc3012d14d442.jpg":["#3c3718","#564219","#6d5b36","#9f8c68","#dbcab1"],"assets/image-cache/dedc85361cb4b3cf0cfb.jpg":["#302c28","#665f56","#98866f","#a59889","#c8b59d"],"assets/image-cache/df2be122f3d099a9b3d0.jpg":["#613212","#8b755a","#b9b29c","#c0bdad","#cdc8b6"],"assets/image-cache/e0115bb10fdcdca40f8f.jpg":["#553e29","#6f6454","#9c6a48","#988e79","#c69871"],"assets/image-cache/e059ed6f52fdce2571f1.jpg":["#3b280d","#4c3a12","#684a16","#846622","#9a804f"],"assets/image-cache/e07ed5bfc201b8212595.jpg":["#2c342b","#3a4739","#525b49","#80856d","#b4c3a1"],"assets/image-cache/e1e20429ea9da2466cf1.jpg":["#48291b","#625244","#9a908b","#b5b4b6","#dededf"],"assets/image-cache/e1f3a57a97be13641f30.jpg":["#4d3e29","#535b51","#6d6549","#7f6d49","#9d835c"],"assets/image-cache/e234419c3e904bebb6fa.jpg":["#3a2c22","#574835","#685d4e","#928068","#b6a895"],"assets/image-cache/e252de13e7d620625c3b.jpg":["#434538","#56614c","#7c6e4c","#8f8c67","#c5b089"],"assets/image-cache/e27e58f472487937fc14.jpg":["#4c4c37","#777355","#8a8d8b","#a7a8a5","#b6b9b9"],"assets/image-cache/e3020fe2c833264319ab.jpg":["#3e2206","#553910","#7e5621","#a68144","#d3b77f"],"assets/image-cache/e3bf7d9ee8033a6c8f2c.jpg":["#2f2e29","#36443b","#624321","#684c40","#a3977e"],"assets/image-cache/e3e2fbc34d682150fe00.jpg":["#765e4f","#b8b6b3","#c4c6c5","#ccc8c1","#ced0cf"],"assets/image-cache/e4f1480f973de8770522.jpg":["#4a5756","#6b6d5f","#8e9c99","#babba9","#c0c5b9"],"assets/image-cache/e52f38d66ce2f6d3ecb0.jpg":["#483f3b","#776f69","#acaaa6","#e4e5e2","#f9f9f7"],"assets/image-cache/e5c1cd0c6f4e182fb834.jpg":["#161c19","#40433d","#70726f","#8d8d89","#999794"],"assets/image-cache/e66be05532e14047c6f9.jpg":["#687d93","#9fa09c","#a4abb6","#c0b2a6","#c1bcbe"],"assets/image-cache/ea6c4c217d25026b95c2.jpg":["#200d23","#3f2d39","#7b6963","#d5d4d4","#e9eae8"],"assets/image-cache/eb3c0c27b4398765dad5.jpg":["#342720","#5b4a34","#746b52","#95815f","#939d86"],"assets/image-cache/eb7852f3ef7027a96bed.jpg":["#625b56","#867e77","#a19891","#bcb3ad","#d1cdc9"],"assets/image-cache/ec2be878e572de89703a.jpg":["#5e606b","#837779","#8a97a2","#ada49e","#cfc9b8"],"assets/image-cache/ec56c13eb19152738f7d.jpg":["#64421f","#845b33","#a19582","#bdb5a7","#c1c3bd"],"assets/image-cache/ed074806d9ab3590d4de.jpg":["#2b351e","#434a2b","#606254","#989182","#b5b7b7"],"assets/image-cache/ed124cfac72659ac5f4b.jpg":["#503517","#846537","#9d917e","#b6a78e","#b5b4b4"],"assets/image-cache/edda451479dda70ccaf0.jpg":["#251a15","#4c3b2c","#816647","#928c73","#bbaf8d"],"assets/image-cache/eea3a5738496d2373516.jpg":["#7f4221","#99665c","#c89a97","#d1d0d0","#dedede"],"assets/image-cache/ef1cd92563ca8e5ce76a.jpg":["#3e5150","#666758","#7490a5","#b3a9a0","#c0c2c5"],"assets/image-cache/f00bbf9aa40e571a1573.jpg":["#656158","#697599","#b97f45","#aba38e","#d3a345"],"assets/image-cache/f02c46ad1cbbc8cae4e8.jpg":["#302d27","#5b4c42","#6a635c","#bbb0a4","#ecdfd0"],"assets/image-cache/f1a05d0fcfaf23354abf.jpg":["#342118","#53381c","#734323","#8f4913","#a16618"],"assets/image-cache/f1ebc039a5d86c4a8288.jpg":["#8e7559","#b0a890","#d0ac7b","#b1bc9e","#d6c4ae"],"assets/image-cache/f259b10cea6be475c55a.jpg":["#423a30","#675745","#8f7f63","#aba287","#d9d7c5"],"assets/image-cache/f25e2c69be51000e6165.jpg":["#383838","#706452","#808284","#a29f9a","#b0b0b1"],"assets/image-cache/f3f4d145bc20a6f9e258.jpg":["#1f1d1b","#3e271d","#4f4132","#88472c","#948367"],"assets/image-cache/f40bf55e59fb2e1ababe.jpg":["#3a463d","#5a6450","#677477","#989e87","#b4bcb9"],"assets/image-cache/f573cb02ca15f6ebc495.jpg":["#4e4130","#6f5136","#94633f","#a68542","#ae915f"],"assets/image-cache/f59327b12ad3863c4da8.jpg":["#36384a","#4f635f","#5e7c7e","#88928b","#909da2"],"assets/image-cache/f7654e96c28f8da8a6ca.jpg":["#3e3d24","#59594c","#80735f","#928f84","#b7ad9c"],"assets/image-cache/fce0de20789f9f1dd18f.jpg":["#2d301c","#504a27","#7a632e","#8c7c4a","#b7af81"],"assets/image-cache/fcfa1fdd20bd69b63f2b.jpg":["#201f22","#574e38","#837b55","#958961","#b5a87f"],"assets/image-cache/fd027f51731eebc3e896.jpg":["#070b0f","#3b3c3e","#828482","#b9b6b0","#d7d7d3"],"assets/image-cache/fe5cf437ab4e954f9bfc.jpg":["#5c5544","#89785a","#958f77","#b8b79d","#d0cfaf"],"assets/image-cache/fefc8bd3165f966b87a4.jpg":["#404a5c","#6b604c","#847a5b","#c68f44","#bf9f6b"]};

;
// orsay-temperature.js
window.ORSAY_TEMPERATURE={"assets/completion-content/15413-2.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eIiId3d3d3d4iIh3d3d3eIiZmId3d3eIiImYd3d3d4iIiJh3d3d3iIiIiHd3d3eIiZiId3d3eIiJmIh3d3d4iIiYiHd3d3mZmJiJl2dmiIiIiImXZmeIiIiHiIhmZmZmZmZmZmY=","assets/completion-content/15413.jpg":"d3d3d3d3d3d3d3d3iHd3d3d3d3iIiId3d3d3iIiJiHd3d3eIiZeJh3eIiIiYd4mHeIiImZmYiZh4iIiIiZmZmXiImIiJiIiZeIiIiJh4iIh4iIiImHiYiHiYiImYiZmIeJiIiZmJmZh4mIiJmZmpiHiYiIiZmZiIeZiIiIiIiIg=","assets/completion-content/16012.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/completion-content/16015.jpg":"maqqqqqrqqqZqqqpmqqqqpqaqqmJuqqqmZqqqZeJqqqZmqqqmYeqqpmaqqmZd6qqmZqqmKl4qqqZmaqJqIeaqomqqoiXh6qqmaqpmYiYqqqZmqmZmZmqqpmZqZmaqZqqmZmYiaqYmZmIiIiIiIiIiHeIiIiIiZiIeId4mIiIiIg=","assets/completion-content/165829.jpg":"d3d3d3d3d3d3d3d4h3d3d3d3d4iId3d3d3d3iIeHd3d3d3eIiId3d3d3d4iId3d3d3d3h3d3d3d3d3d4iHd3d3d3d4h3d3d3d3d3iHd3d3d3d3eIiId3d3d33ZiavHd3d3fu7u7ud3d3d+7u7u13d3d3zu7u7Xd3d3eJy7mYd3c=","assets/completion-content/175048.jpg":"iIiIiHd3d4eIiIiXd3d3h4iImZiHd3eHmImIiIh3iIeIiIiHd3iJhoiIiHd3iJl3qpiHd3d3iHfuuYiIiId4d+6oh3eIiIh37qiHeHiIiHful4d4eImJd+yHd3iIiYjs7pd3d3eJiM6Id3d3d4iIi4iZiIiIiImamZmpmZmqmZk=","assets/completion-content/200186.jpg":"d3d3d3d3d3d3d3d4qHd3d3d3d3iXd3d3d3d3mrh3d3d3d3iJund3d3d3eIiqd3d3d3d4iaqHd3d3d3eZqod3d3d3d5qqh3d3d3d3ial3d3d3d3d5p3d3d3d3d3mnd3d3d3d3eZd3d3d3d3d4l3d3d3d3eIiZmHd3d3d3eIh3d3c=","assets/completion-content/204680.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4h3d3d3d3d3iHd3d3d3d3d3d3d3d3d3iIiId3d3d3eIiIh3d3d3d4h3eHd3d3d4iHeIh3d3d3iId3iHd3d3d4h3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/completion-content/5036.jpg":"d3d3d3eHd3eHd3eJqIiId3d4iLu7l3d4iHiIrMuqd3iIiJmbu8uneIiImZq83Ll2iIiZq7msq5Z4iJm6qqu7p4iIm7u8y7uXiIiqqqqquqd4iau7qqqrp3iJm8uqqaunvLubuqq6q6ftyquqq7u7t+mqu7u7uqqouImZmZmZmZo=","assets/completion-content/6036.jpg":"mZmHeId4qZmZmYZ3d3iZmZmZhnd3eJmZmZmGiHdomJmpqYeIh3iJiKqqiIiIiKqZqqmYiJmZmqqqqYmIqZmZqqqZiZmqqZmZqqmZmpmpiZmqqpmamamZmZmaqZqZqamImZmqqpmpmZiZmaq6mqmZiIiJmqqpmYd4d4iaqqmYh3c=","assets/completion-content/6465.jpg":"d3d3d3d3d3d3d3d3iYd3d3d3eIiZh3d3d3d5mZl3d3d3d4qaqYd3d3d4qZqYd3d3d3eaiZh3d3d3d6qZiHd3d3d3mpmJd3d3d3eKmYl3d3d3d3mqmHd3d3d3eKqYd3d3d3d3qZh3d3d3d3epmXd3d3d3eZmZl3d3d3d4iIiHd3c=","assets/completion-content/709.jpg":"iImZiIiIiIiIiIiKiIiIiIiIiJ64iImZiIiInNmZmZqZmLm5d5mZmZmHendmiZmZmZibh2eZmZmZqqyZqZmZmpmqvc7smZmamqm+7u6ImZqZma7u7qmZmpmJnu7uyaqqmYic7s7pqquZmZruruuqqpmZmJqr2pqqmZmZmqqqmqo=","assets/completion-content/8154.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3iHd3d3d3d3eId3d3d3d4h3eId3d3d3h3eIh3d3d3d3d3iHd3d3d3d4h3d3d3d3d4iHd3d3d3d3d3eHd3d3eHd3iId3d3d3d3iId3d3etl4d4h47HeO13d3d4i+t+6nd3d3iI7p7rqqqaqqre4=","assets/completion-content/8594.jpg":"eImYiIiImZl4iIiIeJmZmIq4iIiJmZmZ25maiIeJmZmqmZiHiIqpmrqZmJiIiZiIyomYmImYmbrKiImHmbm829uIiZeJqa26qomZmImZvqqZiO65iJmtmbqZvriI3d7eqYiHiIiZmZm6qXd3iIiJmamYd3h3iIiJiIiIiIiIiZk=","assets/completion-content/9990.jpg":"qqqqqqqoiImqqqqruqh3iau8u7u664d5vNl4rL7sl4nd6c7Mjuh3ec3u7uh5lXd6vO7Nx3dliImruZmYy3mpiZiIiIjO7cuJl3d4iJm8moqYd3d4iZp3ipiIiIiJmInNmI7oiZmZqsyYiKiImYioiqmYmZmIiIiKqZmZmZmIiYo=","assets/image-cache/0169ef5ec7481b1b98df.jpg":"7su+7u7t7u7uzM7u7u7u7t7u7trO7u7uzLus3u7c7u66iIiLuJrsqqmHeIqZiJmauIeJi7iJ2Zqod57syYiJupiI7euoiIm6qIismIiIiIqpmIiIiIiIq6mZiZiIiJmrqqmZmIiqq827qqqYiJzMzcu7qqmIibvNzN3MzLu6zd4=","assets/image-cache/01ba862f57ddb1b56e61.jpg":"Z1VVREREREVVVVRmZUNERVVVWpmqhUVEVVWLu7uXRERVVXvMvKhERFVVbczOzEVEVVVbze3JRERVVVbdzKVERFVVVa3M10REVVVXzN3elkRmau7sy+7utXzu7u697u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/02d61b3d8c9960f405e5.jpg":"qZmIiZmIiIiIiIeYh3d4iIiIiMqHiIeJiImK64d4iZqImYnZd3eKqoiZiId3d4mamIiKl5mHiIiYd6uqqqiIiId4mZmrp3iIl4iIiIiHd3iIh3eHeIiHeIh4d4eIrbh4h3iIiIeamHiHiIiId3eHeIiIh3iIiIiImZmYiJmZmZk=","assets/image-cache/03d7b9bccefe8699e939.jpg":"mZmZmqqqrd6ZmZmZiJq+7pmZmXiYiK7uiImXe9mInt2IiIh72oee3JmZmYmqh57smZmamZ3KruypmZrtzu6+7su5zu7u7u7t7u7u7u7u7uy67u7u7u7u7Jnezu7u7u7siImZvu7u7uyIiIrbrO7e7oiIiaiau83tiIiIiZqbzO0=","assets/image-cache/04a9dc76313c3142ccca.jpg":"7u7u7u7u7u7u7u7u7u7u7u7MzMzLvMzu7mVmZWVWZ+7uZUVGZUZn7u5mZVl1RWfu7nVUV1RERe7udkVUVURF7u5lm2VVVDXu7qzcdGvmRu7unMkiO97J7u65ZiMp3Nvu7rdmNia83e7u27ucq+7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/060228706efc646e25be.jpg":"d3d3d3d3d3d3d3eIiHd3d3d3d4iIh3d3d3d4mc7Hd3d3d3ie7ud3d3d3eL7t53d3d3eIve7Xd3d3iIiqvsd3d3iIiJqs2Hd3d4iIiamZd3d3iIiImqqHd3eIiIiIqod3d3iIiIiah3d3iIiIiImHd4iIiIiIiId3d3d3d3d3d3c=","assets/image-cache/065ea495744105d0185c.jpg":"m8zMzMzMzMqs3e7u7u7u26ze7t3Mvu7srO7s3t3O7uy97u7u3c7u7L3u7u7uve7sve7u7u697uu87u7N7aq926zd65rJmqvKrN3amqqb3uqrzMqamZ3u66vMypqZru7rqrzaiZnN7uyqrNqZmc3u7Kqs2omZze7smprLiInM3ds=","assets/image-cache/06b63ed8c0f1dfa7eec5.jpg":"yqqqqqqquqy5mZmZmZmZm8qZmZmZmZmbuZmZmsqJmZu5mZmd7pmZm7mZmZvuqZmbuZmYiL6Zmqy5mYiIrIiazaq6iIibiJzey5h3iIiIje6nd3eIiIiO7qmYiIiIiO7uu7iIiIiJ7u67iIh3d4iM7piIh3iIiIju3d3dzc3d7u4=","assets/image-cache/072bac3f0d9b192d1e27.jpg":"MzMzNL3d2nY0MzMznO3bdlVEZkTMzMp2ZlXcVrvMynZ3Zsx6u7vJZpdmvrypvLlluJzu66m+6WV53u7rvN7rZmju7u267O5lZ97d7svb7mVoiKzu7r7tZXd43e7s7shlipre7ZzNypaauavNvd6cuonLvLqt3a27ebzMzc3MzMs=","assets/image-cache/08f45dcf2fa87a07976d.jpg":"yay7m8y7zLvZrMusu7y7qtmsy6zLqqqq6qvLqqu7mZnpjMurq7upmtmtzKu7vKqsu87ezcvMzcyd3bzOq6qslZqszM272rzLmaqorcu6rMyIiZdqu7mru5iZmIq7u7y8mJmqqru7y7uYqru7u8zMzJm7u8u8ze7tqrqry7ze7u4=","assets/image-cache/099a34db998f351bbd0d.jpg":"dWdmZmdmZmdkd3d3dnd3ZlR3d3d2d3dmVHd3fKZmdmZUeId4d2mmZmR4mHdpepZmZHeIqZeLyGZkd4nZd4yoVlNniahmZFdVVGRVREZEJWVVZlVERkM1dWZmVURVVEZ1dHWFhUYlRkV2dnVlVUVFVmVUZ3ZUVGeIhnZ5dlZlaJk=","assets/image-cache/09c9f642f21e7bc1e4c8.jpg":"d2d3ZmZmZmZmZmaJuGVVZhERElXKMzMzIRESQnkyMzMyIiOHmEMzMyIiIjaoMyMzIiIjOJZEQ0QzRDR5mqh3VFVVVZmZqIh4mZmaqZqqqquqqqqamqqqu6q7mJmZqrq6qZmYmqmrupiYiHmqmqqqVodnV5qqq7pnmHdmiHiGZXg=","assets/image-cache/0ab28af43600e08ff1b7.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eHd3d3d3eHd4h3d3d3d3d3h3d3d3d3h3eId4iZiIiXeM3e7u7u7u6p7u7u7M7u3Kmp7u3t3u7sqLru7e7u7uuYqu7t7u7u65i87uy4ju7uqO7smbd6eIiHmHd3l3h3d3d3d3d3d3d3c=","assets/image-cache/0cb4d237dad9b8fbe799.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eIiHd3d3d3d5mpd3d3d3d4mZl3d3d3d3iZmHd3d3d3eZqnd3d3d3eKqqd3d3d3d3qqqHd3d3d3iqqpd3d3d3eKqql3d3d3eJqqqXd3d3d4mZh3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/0eea4b79b7be37f0ac58.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eId3d3d3d3d4iHh3d3d3d4iIeXeId3d3iIh6d4h3d3iJmHh3eHd3iZmYiHh4iHeIiIiIeHeId4iImIiYmHh3d3d3d3d3d3c=","assets/image-cache/0f7277cb70b9f9d309c7.jpg":"d3iIh3d3d3d3iIiYiZqHd3iIiJmpiYd3eIiZmZmJd3d3eImamoh3d3d4eYqaiHd3d3d3irmId3d3d3eaiIh4iHd3iJmIiIiId4mZmImIiIiIiZmYiYmIiIiZqIiJiJmIiJqpmYiIiJiImYiJmZmYiIh4iIiJmYiIiHeHh4h3iIg=","assets/image-cache/0f75cf51ce80a80ca9cd.jpg":"d3d3d3iHd3d3d3ZlVWeHd3d3ZmVVVXd3d3ZmdmZmZ3d3Zmd3d2Zmd3dmd3d3d2Zod2Z3d3d3Zmh3d3d3d3dmaHd3d3d3d2Zodmd3d3d3Zmh3d3d3d3dmeHd3d3d3d2Z4d3d3d3d3Z4d3eHd3d3d4d3d4h3d3d3d3d3d4iIh3d3c=","assets/image-cache/10ca7b54176ba9426752.jpg":"7u7u7u7u7u7u7d3d7u7u7e7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7tzu7u7u7u7u7t7e7u7u7u3t7u7u7u7u7u3u7u7u7u7u7e7u7u7u7u7tzO7u7u7u3d3Mzu7u7u3dzczO7u7u3d3dzczu7u7d7uzM7u7u7u7t0=","assets/image-cache/122cd9603edf799b29a6.jpg":"d3dmITMiQxVnZlYSNTEhVkRDZkZnUkdUMzRmVmZEZUJFVVVmVVVERFVWZmZmZlZWZ2ZmZmZmZleauqq8mZmYibzMu5vc2r3MiZmpmqmYmZl4mpmqqrqpiXd3d3d3eHd2d3d3ZlVVZFd3d3d3VERUZ3d4d3d2ZmZ3iIiIiImIiIc=","assets/image-cache/12717592fde1ab7dadfb.jpg":"qpmZmZmqvMuZiIiImJmpqpmaqqqqu6qpmZqqvMzMu5mYibve3e27qZiJvc3d3cupqZu8zcy7yqm6vMzMy7u6mbqszavMuqqYuru7vMy6qqmpqqu6zKqqmaqqqqvKmqqpqqmZmrqamZmpmZqqqqq6qpmZmZmry7uqmpmaqqqsy7o=","assets/image-cache/12ac85b61efc29eb335a.jpg":"qaqqq7q7u7uaqrq7u7u6q6qru7u7u7rdqrvMy7u7u+27u8zLu7u87bu7u7u7u7zsy7vLu7u7vN27vMy7u7u9zc3czczLy8293N7e3MzMzdu6693cy8zN7e7u7u7sy+7t7u7t7tzc28zN7u7u7d7qm93u7u7u7u6a3e7u7u7u7ts=","assets/image-cache/14881b8692d6cf382b3e.jpg":"3MzN3dy7u7y4iIiJmWVVWZm7iYiJh2ZqqLzLqZmYdnunrN3M24d3e7qN7t7IiYd7zbrcyoiIh3vN3NmcqZqYi6qql96b2pmrpniYqprLy5y4iZiZmZiZi7iKmZqbqJiLuHqYh3mYiIunarmXiJeIerd4qZmYiGd63M3d3dzcu70=","assets/image-cache/14a4fb78513453ccc781.jpg":"rLuZq6mqq82duHWqloZne52Zh6uXhmd7voqqu8t4h4qc3u3qd3mZqt7c2e5lup3t7ru37nbLfe7L2rzMh7he7u3Y7u7duG7u63fu7t3IeLyomu27mYmpiryM7u7t7u7u7t7u7u7u7u7u7u7d7t7u7smIaHeIiZqaury8uqvMqpo=","assets/image-cache/14ee43ef936485272c3d.jpg":"d3d3d3d3d3d3d3eHd3d3d3d3d5l3d3d3d3d3iYd3d3d3d3d4mHd3d4iIiIiqh3d3d5qqqpqpd3d3qqmIiqqHd3eZqHeKmod3d4iYd3l5h3d3h4h3eXmXd3eHiHeIeId3d4d4d4h4h3d3iZqYmImId3eaqqqqqql3eIiIiIiIiHc=","assets/image-cache/14fd92af6ad95e09fe65.jpg":"7uxO7u7pZmzu6Tjt7u12eO7rXu3uied37u6K7u5neXju7qruylVHd+3u687sp3ip7e7u7L2neJnu7shEaYd4ec7aqHiuh3iZ7uh37u53d53u2Hru7qd3meyLau7u6HaL65hX7u7lEoju3Fe87uURaO7oiO7u5CA47u7q7u7nRFk=","assets/image-cache/153cb13f9f4ad7cc132b.jpg":"h4iJmZiJiGZ2ZmeHdnd3ZXdmd3d3d2ZVh3d3h3d3ZlWJd3eId3dmaImZqah3iaqZi7uqy6qruqm7u7vMvay6q7zLu7yrmrqrzNqau7uququ7yoq6u6qqu7u7qKm7u7vMzKu5mrq6rMy8y7u8zLqrmszdzd3d3dy7zO7u7e3d7tw=","assets/image-cache/175c94991fb3bec5147c.jpg":"MiIiECEQIzQREQAgAAACIREAEAAgAAEAAAAAAAAgABEAAAAAAAAAABEAAAAAAAAARDIyEQAAAAB1hXZlQ2REZUREVEVCczNUZXNDNDNjM1VmgoRXU0EiV2VjZXeGZDJGVEJjZ5hURVVlVFNFZERkRGZBBWdkRFRFUzEDdmVVVEU=","assets/image-cache/17efa8ca872915a7f2d5.jpg":"d3d3d3d3d3d3d3iZmYd3d3d4mZiomYd3d4mZmaqZmHd3qpm7u6iZd3iqmbzMqZmHeaqZq7y5mZd5qpuqq6mal3mpmqqqqaqXeJqYmpmZmpd3qpmKqImZh3eZmYqpmZh3d4mZm8qZmHd3d5mby5mHd3d3iJq6mHd3d3d3d3d3d3c=","assets/image-cache/19b0c2df309048c139b3.jpg":"MkdkV0QzNEVFZXVEV2RFVWmIh1VVeVREaJhkOFVmczV4ZVR5ZEVTNIeHZ6qURGVEh4iHeaZUVXdoiIeImIZ4ZomZh3q3h5mIiph3ireZmYeqp3mru6qrq7vKmrusu7u7zMzNzLi8yprd3du8qaq6irzczMzbu6mZ3M3dze3Lu7s=","assets/image-cache/1a211813e9b74f28e34a.jpg":"d3d2dndnZ4h3d3d3Z3d3iXiIh3d3d3iIiIiIiHeIiIiZmpmqqpmamrvN3MzbqsiZvN7dzMzLuqq6zty8y7rcy6rOzLrNurvNu73busuqu83e7u3d7su7vMzLzd3c293d3evd3dzKy7ve7N28yqrO7rvN3u27qp28us3dzd3bqro=","assets/image-cache/1b87783f5aa10ff70ee3.jpg":"7u7u67y8y73u7u7rvLuqre3O7u7O7aqt7u7u7u7qqq3u7u7u7eqqre7N7u7sypqt7r3u7suqmq3tve7unKqarey87u6cqZqt7svu7suqqqzu3O7u6qq7rO7t7u7qrLys7u3u7sq7zK3u7e7u67vLre7u7u7uq8u97u7u7u27zM0=","assets/image-cache/1bfbf11fdddc562e1b14.jpg":"u7qqqqq6q7u6qqqqqqqqu7qqqqqqqqu7qqqqqqqqqruqqqqqqqqqu6qqqqqqqqq7qqqqqqqqqbuqqqqpmZmZvLqqqpiZmJmsuqqqqqqZmau6qqqqqqqaq7qqqqqqqpqrqqqqqqqpmauqqqqqqqmZqqqqqqqqmZmaqaqqqqqqmao=","assets/image-cache/1c76d2d7a7ccd924364a.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3iHd3eXd3d3eriqh8h3d3d6vNy32Hd3d3nN3MrYd3d3er3d3dl3d3ecrLzNyXd3d7y7q83ad3d3u6u7vNp3d3eIiauqmHd3d3d3d3d3c=","assets/image-cache/1d45709eba8bbb6d19dd.jpg":"u8y7upmZmZnMy8zMuZmZmczLvLvLqZmZzczMu8vKmZnNzMy8u8u6mc3MzMy7u7y5zd3czMzMu8rN3dzMzMzMy83N3MzMzMzMzc3czMzMzMzN3dzMzMzM3M3d3MzMu8zczd3MzMy8zNzN3dzdzMzM3M3dzM3czMzdzd3d3d3Mzdw=","assets/image-cache/1d5203acdad67b9ac722.jpg":"mt7Ly77arLqKuHd3eryr3ZuXd3d37rq6m4d3d3eLqZmKuqd3d3eJmYrO6XeIh4iImrzLuqupqquau7vL3qu9y4q7u83tusu7irq7zdt57Kqaq9yqh3i6ipqrdnh3iIi8mqhWeHd4d56KhWd3d3d3jod3d3d3d4mLmaqYmaqZm6s=","assets/image-cache/1d921fc5be2a50fbb995.jpg":"Z3Z3d3d3d3dnd3dnd3d3d3d4d3d3d3d3d3iHd3d3d3d3eIiIh3d3d3d4iIiHd3d3d3d4iHd3d3d3d3d4iIh3d3d3iYiImHd3d3eJmYmYd3d3d4iaqIh3d3d3eJmYd3d3d3d3iIh3d3d3d3eJmYd3d3d3iqqqqXd3d3eJmZmZd3c=","assets/image-cache/20a943c4c9bca6269276.jpg":"d3eJmZiIiIiHiJupmIiIh5iYvc2rl4iHq6ut7s7ZiIeZnL3t7u2Ih4i9ze7u7piIibvN7u7suYiIq73u7u26iImrru7u7sqIiZqb7u7u2oiKmJnO7uu5iYm7qb3s6ZqYiKu5nMrZmYmJmsrN3bmrq4q7zd283N3dqpvLuqu8zN0=","assets/image-cache/22b2216d966999c46260.jpg":"q83cy6qqqqre7u7tzMu8zO7ufu7sy7zL7ul77u7N3cvu2qvO7u7u7ey7u6zu7u7u7d7u7e7u7u7qu7up66mZ3uq7u4nqmZnu66u7mul4mO7tmqqc7YiJ7ty7u63uu7ztu7u7zMu7u7u7u7u8u7u7u7vMzMzLu7vLu7u7y7u7u7o=","assets/image-cache/22dd1def57c2106ef7a1.jpg":"qqqqmqmZqqm6mqqpmqqpqbqqqqmqqpmqq6u7q8uqqqurq6q7u6qqq6qqqryruqqbq7qr3Lqpm6qrqqvu66qbuZqqre7tqqupqqm+7t3Lu6mamr3u28u6uaqqq93M3MrJqqq8zczMvMq7zMyrusq8283LqqzMzN3bqqqqrMzMvdw=","assets/image-cache/22f57b29f660d3e27d56.jpg":"iIiIiIiId3eIiIiKqIiHd4iIiImYiIh3iIiIiZmIiIeIiIiamYiId4iIiaqpmIiHiIiJmqmYiIeIiJmrqZiIh4iImqqpmIiHiIiLqpmoiHeIiIuqmZh3d4iIipmZmHd3iHeKmZmYd3eIiImZmZh3d4iIiZmYiHd3d3d4iIh3d3c=","assets/image-cache/237cbe3e7034e41d2243.jpg":"zMmXaHhopTbO7ciZqTQyR8vcqbuph0iH7My6qquIq8m6q7qamoq5q765qpqpmZiq3ZeZmYmXqZvduaqoeJqHiczbmIyoqHd3u8uIiphkV4i6qYeZiIV5qNuqiMy6u97bupqt7tzN3u67ysve7dyt7tzN3N7dzd3O3dt43u7c3s4=","assets/image-cache/24dc18ce595c27d04897.jpg":"h3d3dmZmZmiHZmVVVVZlaJl3dlVVZ3h4iHZ3dmeIiGeIh3d3d2dlZ4iId5iHd2ZnmZh4iIiJmIiZmZqImIiId5qpmYqaiHiImcqYqpq5mYiYuYiYiamZiZiIiaqYiaqZiIiZqqiIipmYiZmqqYiImpiKqruqmImIiaqqq6qpmZk=","assets/image-cache/272ac20ee5e7c0a49b4c.jpg":"7u7t3u7t7u7e7dzd7u7u7t7c3u7u7u7u7u7u7u7u7u7KzuiO7e7u7riIiIjN7u7uypiIiJiKu93JmYiJ7buanLiZmL7tzdzduImZmr3tze3JiKqZm97uzNqb7u27zM3t2qze7u3M3d3azu7u7tzN3cm97u7cu8y82r3d3cvMzM4=","assets/image-cache/281db05b08c1bc1ae891.jpg":"mZmamZiZmZmZqZmIiZiIiJqqmomIiZmJqrqpmYiJmHiaqpl4l3mYeJh3d4dmmph4h3d3d2Z5mHiniHd2aJmIeKqYeIe3qamZqHd3iHZ3iImqd4d2Z1ZniKqXmIVXV3d4q5h4plZGZniql2apdmVnmZmYhmVUWJqqmZmqmHiZmZk=","assets/image-cache/28739537d6175aef7fcc.jpg":"dnZmVVVmZndlVlVVZnZmZ3eZZmd3Z2hmiJiGiHdmdmaZmXd3eHd2ZYmZiKmod3Zld2d62Zl3lmV3eGiZiHWEVXaHh5mIVzNniHiHmZVEI1aIeHeJlkMjRnZ5aImXRER4dmRnmahndXd5ZHiZmIiIl5iFiYmHeJmJmImZvMuIiZk=","assets/image-cache/2949e4e4550f333f3a68.jpg":"vMzMzNzMze27zMvMzMzN7bvMzMzMzM3MzMzMzM3Mzd3MzMyqnMzL3M3d3Ypsu7i7zd3Mq5qsyczN3du5vbuovMzMu8mdy8jMzMzM2r3Myt27u8rLmIvM3au7q8uojN7tqqq7y7uN7u3Kqqy7u97czdzMzMzd3d3czMzN3dzM3d0=","assets/image-cache/2997bc417bc43c558317.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4h3d3d3d3iKqpd3d4mZmqu5h3d4qZmqq5d3d3mqqqqpd3d3eqqqqqh3d3eKqqq6qHd3d6qqqIqpd3d5qoqoirl3d3q4eKqKqod3ebmJqquqqHeJmZmaqqmZl4mZmZmqmZmXeIiIiIiIiIc=","assets/image-cache/2a750ea184619effd592.jpg":"zMzMzMzMzMzMzMzMzMzMzMzMzMy6vM3cy7vMztuszMzLu7vN7b3czLu7u7zMzuy8zMzN3rvu7N7u3N3tmc7sq93d3eqansu77t3dysysu7vt3u7M2pq7y93t3My5msu7y8u6qpmau7vMy7uqqZm7vNy6q7qZmbzM3My7uqqqzMw=","assets/image-cache/2ac334707e6afcccaffd.jpg":"mJiJp3aWZ1epqYmod6doiZiZmqmHlniqh4iaqqmpmqmGd4maq6u8qnZmeImqq9yqd2aHmJm7q6l3eoiZqamamXiai7qZq83MeqiLupjKq9x5yaupmbmZuniaqKqquYmYh3eIu8u6mYipmbvLzMy6qbuqu8u7y6yZqqq7vMu7uqo=","assets/image-cache/2b365abb5da6bc8154cd.jpg":"iIeYqIqXiIuZeIiqmZVomIeGiby5dWeJh3h87cvId5qIeIvt65iJiouYm+3IZ5uZiayru72Ieap3i93d7cmIjonMzd3e3Km9id7d3d3Mmc6Izd3c3cyZq4jdzN3tvamqmdysvNy9uampzbq7u825mamczKury5maq7u7zMy6qZs=","assets/image-cache/2bcdd4c36b77d651b507.jpg":"3d3d3d3d3c7MzczdzLzMzrq6mb3cvMzdmbmZnNzMvM2py93N3MvN3Zmoud3czMzNqImIu73NzM2oiZiJrM3MzZiIiIiJzMzNmIiIiIiczM2ZiIiIiIjMvJmoiIiIiLu8mKqIiIiJ3t2ZqoiIiHiry7u4iIiKuaqby7qqmau7u7w=","assets/image-cache/2c775e587e713363f9c8.jpg":"iIiIiIiIiImIiIiIiHiIiIiIiIiIeIiIiIiIiIiIh3eIiIiIyYd5h4iIiIioh3i3iIiIiJh3eKeIiIiImYd5h97LmJm5iHd37rqZiLyYd5ju7uiImYmtx+7u6ZmKvN6nd3d5mId3d3d3d3iZiId3d3eL3Kq7mIqXit3e3dyr3bc=","assets/image-cache/2f132a8109fa563e860f.jpg":"h4h4Zpl5h4Zmd2ZWVXZVZVVndmdUVmZVZViFV0RFaFZlWqUlQ0SKZ2VZqFd0VatnVWmrmJqau1dUm6y4nLu7VlWqq6iau6pmVKqamJq7qHZVmYupmainZlWZi6iIqJZmZYeLlmeqhWdlaMyXR4mGZ1WLxVdFVWd3dnZUZVVXeIg=","assets/image-cache/2fdbf59b22420adf280d.jpg":"mmholsmIdoiaeGiGto6naJqYh6iY7stnioqpeYnu7GiJnNp4mu6rVnmc7WiN3jlFaJzupm1EVCRnfe6+rUZ0I2i+7u3cR4U0d+7u7t5mdc567u7u2mZU7oju7e5upc7teN7u7U6o7nqKru6pTmfuWYTsiGy+V8vIiIiXRHpoZYc=","assets/image-cache/2fe5afb9e8f3b3d3bc56.jpg":"IQAAAAAAAAAAAAAAAgAAAAAAAABGQAAAAAAAAEVSAAAAAAABVFIAAAAAA2RXZ7UAAAJ3dFR71yAAJndVWIVmUCBFViQ1dFZTVmZVVlVmdlioZ3ZmZmVVZ5VnVnZ4h7qerIVI3e7uzM68dt3M7uvdzpvJzNzNy9y9m8q7uqzLu6o=","assets/image-cache/3030a319c0f479ceb0df.jpg":"y7u7u7qqq725mqmpmZmZnMmaqZmKmZmcyZmpzJqZmZy5mZrdyqmZnMmZmt2qqpmcyZma3aqqqZzJmc3duqqqnMqZmK3cqaqsyqnMvNvMy6zKrLq6qprMvMq5u7uqmbusuKm7u7u7uYrJqru7u8zcq8maqqqrqrqcyau7u7qZmZw=","assets/image-cache/30aeff2d83b188fd1b05.jpg":"7u7u7u7u7u7u7u7t3u7u7u7u7d3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7t7u7u7u7u3e7u7u7u7u7d7u7u7u7u7szu7u7u7u7uuq3u7u7u7u6qqr3u7u7u7szL3u7u7u7u3M3Nu+7u7u4=","assets/image-cache/31f4f58f9c1ff97bdf74.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/324d77f07275b81f84f3.jpg":"uqqru7vMy7zLq7vLu7q6vLqqq8y8y6qau6rNuYm7zKq6rLq6m7y7qrzO3e7Ny6qr7d7u7d7czKvu3Mzu7d3uu+y8u+7u7uyq67uZ3e7u3LvLqqvu7u7Lzaqru87t3t3cqau7vt3u7tyZmru7u6qqqqqpqrururqqqru7uru7u7o=","assets/image-cache/3260843d8618702e9bfc.jpg":"qZmZmZmZmZmZmZiJmZmZmZmpmZiZmZmZm7y5mZmZmZmrvLrNupmZmaqZru7tyZmZmZm97t3rmamZme7u7u7d3Jmc7u7u7u7umb3u7u7u7u2r3u7u7u7uzc3t7u7u3dzOvNzMzd7u3d7M3u7u7u3M3e7u7u7u3N3d7e7u7u7u7t0=","assets/image-cache/3276d0438093db16851d.jpg":"d3dnd2Zmd3d3dmZmZmZ3d3d3d3ZmZ3d3dnZnZmZmZnd2ZmZmZmZmZnZmZmZmZmZmdmZmZmZmZmZ2ZmZ3h2ZmZnZmZld2ZmZmdmZmZXhmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdmZmZmZmZmc=","assets/image-cache/3342efb5d783bd74a0b6.jpg":"d3d4iImId3d3eIh3d4iHd3eIh3eGZ4h3eIiZh4h4eId4d4hWiHd2h4h2dmd4d2Z4iIZ3d3d3dmiIhneIeHmZiIiHiIh3eImIiJiId3iYiIh4iIZniYeIiHiJh2d3d4iHd4mId3eIiId3eIiHeIiId3d3d4iIiId3d3d4d4iHd3c=","assets/image-cache/337a85cfeda0f32dafd6.jpg":"u8zMzN3e7u67vN3d3u7u7rvN3d7u7u7uu83d7u7u7u7Mzd3u7u7u7su8u927zMvMmou73uvO2928zNrOzc3dzKu93LzM6929u63aibu87KyrzMmKnJ3drLvMuKqcrNzNqrupqqyszN2qq7vMzMzLzaqqu8vLy8zNq7u7vLzLy80=","assets/image-cache/340492dc1df13be28584.jpg":"mIiIiIiZmYiIiIiIiZmZmJiZiIiJmZiImJmIiIiJiIiYmYiIiIiIiJmIiYmYiIiImYiJiYmYiImZmImIiZiIiJiImYiIiYiIiImZmZiIiIiIiZiJiIiIiJiJmIiZiIiImImYmZmYiIiZmZiZmZmYiJiIiIiZmZiImIiIiImIiIg=","assets/image-cache/340ab1d6b6da97a41133.jpg":"QyM0WqmZmapRNTWKqLurq4MEeIqr3cmsmHd3qazM3O6Ziqq5rc3e7omJqJmZru7udoMzOZju7u7MhorZru7u7u7s7umuzu7u3bqK6a7uze3taXfpnu3t7LhWmqibqs7tyHaJuJu73MuHeIeYiXfEuK1FaoiDMVWEzu52WIMzN1Y=","assets/image-cache/3461fd45f9036dd34bb2.jpg":"mrvMvM27zcurzN3MzM3dy6vN3dzMzMzbq83d3czMu8ubzd3d3dzLu6vN3d3d3d3cq8zd3d3d3duru83d3d3dy6vN3e3d3e3bq83d7d3e7durzd3t3e7t25qrvMzN3dzLmqu8zMzMy7qaqrvMzMzLupmaqru7u7q6mZmZmaqqqqk=","assets/image-cache/3462204bcdd5396afa55.jpg":"zMzN3d3d3M3Kqqqrq7qqu7qru7qrqqq7uruu6qqpmavMu67tqqmJq8zK27eaqamru7fq54qpmry6mbuqmamZq7q77suqmJqry+3u3ql4qpvdzLzcmGi5ms3rqrqZmqmaupmaqqmqmZu6qqmZqZmaq7qaqqqpmqqszMzMzMzMzMw=","assets/image-cache/3555262c0501f6dee3c4.jpg":"Z2ZmZmZ3d3dnZmaIiIh4mXeHiJqaqqvLiZmru7zM3d6ZqrzN3d7u7rzMzd3d3e3dqqqqmZiYiat5mZmqqneImJqqqqqoeIiJeJmWVnhWiIl4iZmYiIirmYmpqqmYiZeKmaqquqmWeKuqi8zMqIeKu5hp3dyHiJvMl1jdu4iZrM0=","assets/image-cache/36912985bfc73959fde7.jpg":"mZmJiIiImZmJmM3MqpiamYmZvr3e7rqpmqqu7bzuurqqqq7u7Zmau7qqru7sy5mpqqqe7u25mqmaqq7u7rmqqZmqre7uubqpmKqr7t2ZuqqZqqnO24m7qpiauc3KicuqmImpy8mIuqqXabm6p4eauZdombu4d3iamIiYmZiIiIk=","assets/image-cache/371ee5393c6660803432.jpg":"uZmszNu8zLqYmZq+3cvLuaqqms7e3LmqqZqZ7u7tuaq6qYre7u3bmrusmZzM3eyq3cuYrNzs26ndy5zcvMua2cu6rcqsiavp2qms26qIiam5qb3cqYiIiamZvKq6mbiJmKm4eZmIqYmUaeqZqZmZiYNH2uqZqYmKuIq8yqqrqZs=","assets/image-cache/382da5f6ca5694df61e7.jpg":"7u7N3dzc3Lu7zM3Mzcq6q7vN7s3Mu6uru9zezuzO3uvJndzO7K7t7cu97M3urt3u683d3e6t7e7r3tze7sru7tvuzd3e2u3uvO6+3L7b3u3d7r7Lrs2+7O7urNze3Z3s7e6a2+7trezL7Yru7u683K3se+7u7uzLvN7N7M7u7Lo=","assets/image-cache/3881586aff27bdc02660.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3iIeHd3d3d3eIiIh3d3d3eIiIiId3d3d4iIiIh3d3d4h5iZh3d3d3h3iXeId3d3d3eId4h3d3d4iIiIeId3d3d3eIiIh3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/394f82c76a85cfaeed41.webp":"yZmZmZmZmZyiIRESESIiO6GJqrupq7sroqq7uqqcyzuhu6q5upmZK7Obq6q7m7ors5qrrturzDu0mpm+utu7O7O8qam8y6ortMypmqvLqTuzqqvM7u7dS7K87uzO7u5Ls97tyb3O7kuz7szb7e7uO7RVd3d3dVQ6yZmqqpqpmZw=","assets/image-cache/39d606577213022c4073.jpg":"mJeZmJirioyFd3eIdouafYeJl2eImqqeq6uWZ3mqqp6pqXVneZqZnbeYZmd4iamNloiId3m7uY2nicl3esupjKiJqLd6y6mcuJmKvImJqZuomqiu7cuprLqHit3sq6qrp5rO7u7bu7zt7u7u7uqsze7t7u7u7azN7e7u7u7uzL0=","assets/image-cache/3a14b60128e657290e47.jpg":"mpmqqpmamZmZmZmqmZmZmZmZmHd3eImZiZmYZ2ZoeZqaiZhnZmh5mZqJiGZ2aHmZmYmYZ4hoeZmZiZhmZmh5mZqJmIZmaYmZqomZmYiJmZmamJvLupqYmZqZmb2qmpiJmomYqrqZiImaiZiIiIiJmZqaqqqrqYmph4iImImZmao=","assets/image-cache/3a16490af3cae6656c11.jpg":"maqqmZmamZqIiZiIiIiIiIiIicqIiJiIiIje7piIiIiIiO7uqJiIiIiIzO7tuIiIiIju7u7qiIiIiL3u7tmIiIiIm+68mIiIiIiay6iIiIiIiIm8iIiIiIiIipmIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIqpmaqqqqqqs=","assets/image-cache/3a89f83dabc0770d3e48.jpg":"EREREBFu7u4RESISIt7u7iIhIlyX7u7uEiEivu7u7u4SISLu7u7u7od3Zq7u7u7u7u7t7u7u3u7u7u7u67q63u7u7tiIp3fu7u7rd4l3ju7u7ZdmVWju7u7shlVmbu7u7u3Iru66ru7u7u7u7u7t3u7u7u7u7u3u3u7u7u7u7u4=","assets/image-cache/3cf1773f8373fbe3128c.jpg":"7u3uy87t7t7u7dzNqt3d3d3t3e7K3Mzd3u7u7tvMzN3u3u7LmImrzu7u7KqHd4vN3u3drXd3ebzd7cvId3d3q93d2Id3Z3eJ3N24d3ZmZ2nL3aqHdmZmaLzMjJd2ZmZoqqmNp3ZmZmjNy623eKlmZ7moqGZ97oZ4uad2Znd3hog=","assets/image-cache/3d406be5552c13490e0a.jpg":"iIiIiIiIiIiIiIiIiIiIiIiIh3eIiIiIiIiHd3eIiIiIh3d3d3iIiIiHd3d3d4d4iId3d3d3d3iIh3d3d4d3eIiHd3d3h3d3d3d3d3eHd3d3d3d3d3d3d3d3d3d3d3d3d3h3d3d3d3d3eHd3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/3d5ab9d1b15aed2d65b3.jpg":"q5qru7uqmZnO3u7t7t3Z2s7bzsze7r65q+7Mypu8mZmZmYm4mYurqpuYmsmanMy6i7icy5md7rqM6Zu6iZ7sypiYjLiJnu3amZq8uYie7uucvMy6ic7u653M3bq97t3arNzcvN3d3dus3d7d3d3u66rd3t3t7e7rmqqqqqqpqqk=","assets/image-cache/3dbeb7b03697cea9613a.jpg":"3MzLu73d3t3Lu6qYvMze3Mqqu7rcy97cyqq8u7vLzszKqs3KurrOzMqqq9m7vN28yqqt2Lu87tvKmr7ZvM7svcqardvN3uvOyqqrycze267KvczLzMzbrMrN3d3MzMy8y7zu3uy8zbzMy83c3dyqvLu6zM3u7su7y7u7u8zMy7w=","assets/image-cache/3f1d2ec5aec1e87e74be.jpg":"zd3d3d3dzdvu7u7u7u7u7e7Lu7zLu6zt7qiHd4d1SO3uqJh3eZlo7e6oh3eHmInt7qd3d5mIie3up4d3RXVI7e6omFVEREjt7sqZiIiJm+3uy7mZmZmb7e7Kd4mqq7zt7sqoeKu7vO7u7u7u7u7u7e7u7u7u7u7uq6qruru7u8o=","assets/image-cache/4036f2b9fd6055c31fde.jpg":"d4iJmIiJd5d4iImYiYl4qHiIiIismXe5h4iJmL6Zd4iHiImIrpl4h4eIiIediHiXeImImJiIeId4h4iIh4iLiGiKh2d3ind3d4lmd3aKd3eHd3d2d4l4d3d3Z3Z3eodmd3Znd3erh2aHZmd3Zoh3ZodmZ3Z3eHZ3iGZ3Z3Z3d3c=","assets/image-cache/40d9e512e778625ddd89.jpg":"MzMyMyMjMiEjNEQzMzNDMiIiMze7YiMxITIinu7UERESIiTN3eshEjMyJr3e7SEiIzMmzu7sIiITIzTu7ukiESIjI87uxCIhMiITXuplUzIzMkRal1RlMjMzRGllVWVjNCM0VWVTRWVDIzNFVFJGZ0QzMzVUU0ZnREM0NDVBJGc=","assets/image-cache/4350049619483f085290.jpg":"ZVVViHd5mHpEQ0VVVXiYikRERFVVZ3eKRERFd1Rmh4tUQzV2RVaIeUMzNFQ0Vnd5RERERFREVmhENERERURFaFNDNERUNDNHUzNEQzNENFZDMzNEVERFZ1M0VEVVVFZoVERVVVVmZmhTNFVWVmZneWVGd2Zmd3iLh3iqqqmrurw=","assets/image-cache/4670571c3b8b07099a0f.jpg":"d3d3d3d3d3d3d5mqqod3d3d73d3tzKd3d367zu3Mynd3fczd3dzLd3eMzM3dzMt3d5zMzN3cyHd3jMzM3cynd3d6zNzdzId3d3e97d3Lh3d3d3rczcuHd3d3d6u7ynd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/46bc78d3cb667af5df36.jpg":"yJnqmcucy+vujumZq77u6+7e7bvs3u7u7u7u7u7u7u7u7u3u7u7u7u7u6s7u7u7u7u7pzO7e7u7u7u3u7c7u7s3bvMu6y+7u7su63Mqo7u3u2svb6qre7O7s29zcnL7c7svNzqze7uvbu7vIm8zK2smWZmVnWczO3JqIpniJma0=","assets/image-cache/475b52b70b096871790e.jpg":"7u7u7u7u7u3u7u7ty+7u7e7u7u3u6+7t7u7u7u6s7u3u7u7tyr3c7e7u7urLrszt3u7L3u2c3e3u7u7u7qzN7d7u7u7uyszc3u7u7u6q3sre7u7u6sq6q97u7u3Myb6c7u7u7M26vL3u7u7srJzcvd7u7rvLnc3N3u7u3Nys294=","assets/image-cache/482426689481bac481e2.jpg":"d2VUVodlVWZlVERXiGdUVmRVh67dqnRWZonKvrzellZVi7ztmaqnVmVs7YWKzelVZoWnh4h7pVZ5xmiImHuWRnq2Z4mYeVVFWMhWjLdURVVYhUq8y5REVVVVbe7ut0RWZ5ir3u23NVW8y8us3KqXZru8zcvLvMypu8zd7cuqu5k=","assets/image-cache/49601a3bf81a8cb8d303.jpg":"h4iZmHd3d3eHeJmId3d3d3d4mpl3eId3d3q6qXd4d3d3jeqpeMmHd3eb26l5q8d3eZzcqYma2HeJvd24eYmpd4jM3tu8map3iIne7u3bzHeHiK3u7d3dh3eIrK3d3M3Jh3i6msy5m7mYmYmZmImbuZm6mZmZmZupmaupmZmZm7o=","assets/image-cache/49c2657f9ec63ae5703d.jpg":"iIiIiImZmYiHiL7rmZmYiIiM7u6oiIiIiJ7u7riIiIiIi+7syZiIiIiL7u3piIiIiJrO6riIeImImZmrmIiIiYiIiJqHh4iIiIeHiIeoeIiImHeIiKqrmYmZiIiImaqqmph4iJiczMyZmYh4mLzMu5mZmXiIvd2riZmZd4i8zKs=","assets/image-cache/49cff39e600e464f69c6.jpg":"MzIzVFllVlVkQ0S4vXZ3d5iHVdvaiZu7mql3d8u5qaqImqc0rZu6qbyqqbqtrNuN3auKeoztzavrzaqavOnLqu3dy4u4l5vM3uy8ird5q9zMu8yazIfOzdzeuqmal9rcze6aq7uaqrrJzbvM2KrIib27ua25p7mpvtzJfKl4mJk=","assets/image-cache/4a746f002cfd42e9f4f7.jpg":"dmZ3ZnZmZ1V4d3l4mXd4d4iHeIiZmXi6i6V5mZmaWJtnlUeLrO45qYeVR3vu6zWpeddWnu7pRWVox5ruzOcxIqvHbt7utmUkq4Vb7pZMaUaJZUiHZWppeGZmVrZWVVdmdphEdVVVVWZ2q3SGWId3d3d3l1WaqHh3d3Z4d3d3eXY=","assets/image-cache/4b8a2847fe7db36915e2.jpg":"iamZmszduruImIiIrMu5q5moiIiJmqm7iJiZiIiaqamZmamYiJmqqpmKupiIiaqLqYmpmamJqYq5iJmampqpmamaq7qbm7mYqZmqmpmLqZmrmZmKmXd4iaupmpmad2Z5u6mIiZmZiImqmYiJqpiIeLqZiHiaiIeIupmIiIiIiIo=","assets/image-cache/4bbc86fb27179625ac5f.jpg":"7u7u7u7u7u7u7u7u7MzM7e7u7u7u7tzN7u7u7u7u7s7u7u7e7u7u7u7u7u3b3u7u7u7uy7q+7u7e7u7Lmrzt7czN7u6KzNzbzMy8y6q6jdvLy6uoq5icy7u9qImrmau7u6qZmaqqq7u7uqmZqqq7u7u7u7qqqru7u7u7u7u7urs=","assets/image-cache/4bfea9f9cd10da3c0419.jpg":"iIiImJiIiIiIiImZmYiIiIiIjNy7mIiIiIiM7u6IiIiIiIi+2YiIiIiIiIq6iIiIiIiIiIyIiIh3eIiIjYiIiHd3d4iNiIiId3d3iJyIiIh3d3eIzIiIiHd3d4juiIiIiIiIiOuIiIiIiIiL7IiIiId3iL7umIh3d3d3rMuHd3c=","assets/image-cache/4c40cfce99730a419d63.jpg":"mZiIiHd3d4iId3d3dmZmeIh3dmd2VmZ4d3dmZlRGZ3dmZmZVZVZmeHdWZVVVZmZodURFVWZmVUZkVDVXZVRWZlRERERFVFVXM0RFVERVU0ZVZEVURHdlVod1RFVmeIiId3d3dnd4iIh2d4d3d3d3eHd3d3d3dnd4h3d3d3d3d4g=","assets/image-cache/4cd9f3e56438a9e85369.jpg":"zd3dzNzN3dzd7d3c3d3dzNxmVVVEVVXc3Mqqu7u6mN3dqru8zNzM3tyqq7zM3d3d3cu83N7czN3dzN3d3LvL3d3d3N7u7u7d3e3e7N3u7t3tmu7uzO7u3u287u7u7u7d7u7u7u7u7t7e7u7u7u7u3dzd3d3d3Mzdze7t7t3d3dw=","assets/image-cache/4ce1ac0424f691c75760.jpg":"iIiIiZiIh4iYiImZiIh3eIiIiJmIiHiIiIiIiIiIiIeIiIiIiImJiIh4eIdmhnh3iIeHh2eGeHdomIiJmqmZiWaZhnd3d3dnZ6mYd3d4mIlVmXVnd4iYeGZ4dTRDRVVmd4h3ZlRUREWIiIiIiId3ZoiIiIiIiIiHiIiIiIiIiIg=","assets/image-cache/4d55831963ee14d77e77.jpg":"7u7u7u7N3M7u7u7u3Lu6ve7u7u7cmanN7u7u7t2Jmszu7u7uvJiazO7u7u6ru5vM7u7u7azMu7vu7u7rq9y7u97u7uqpvLu77u7u6Zmsu7vu3N3pmbzLu+7Ly9mZvMu77szLuavMzLzdzLvKu8zMzNysq6qrzMy83c3Mu7vMzMw=","assets/image-cache/4dafcca0fa7fdf554ec1.jpg":"nJeZmKvMvM6oZ6mYeKqs7phZibqJqZvtmoaKvInJm+2XaJq7l7q8y4VImqq5m9zdl3mru8mp3e56m8zNyaje7Zmszdyrqu7uqKy7vK3e3u2Kq6u8ve7e7Jqqu7zd7u7suYq7ve3eze3bvc3N7s297N7u3e7u7M7c3u7u7u7u7t0=","assets/image-cache/4e1c2adb9b4f75526a10.jpg":"3Ou6h4h2ZnjM3KiJqYdVV8usiImJl2Zmu7qIiJmIZmfKuoiZrpdEV6uomezetzNHqZjO7e2lRFeqiL7u7oVUVsyaru7udVZWzLqs7uy5dne8mYneyay5ZuiZiN7Ke9y5p4mZzrqZzcuHeIm+2pqs3Id3id7Ku6q7h3d67rmsuJo=","assets/image-cache/4efe6f864cd288204c20.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/4f9a6768079a304e5112.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d5iId3d3d3d4qqqXd3d3d3qZupd3d3d3epu5h3d3d3d6qrmYd3d3d3mZmZh3d3d3eIiJqXd3d3d3iImYd3d3d3d3iZd3d3d3d4mJh3d3d3d3mpqYd3d3d4qqmal3d3d3d4iIh3d3d3d3d3d3d3c=","assets/image-cache/4fff2b571f106f6f815e.jpg":"q8u7u7u7u5q7u7u83cqqmru7u83e2ruqzLu73e3bzMrMy7vd3tvNy7y6rN3ey93LvMvM3u3M3bze7d3d3Mzcy97u3dzMzMzK7tzMzMzMzLrczMzMzMzMyrzMvMy8zMu6vMvMzLzMy7u8y7vMvMzMzbu7uru7zd3eu7u6qrvNzu4=","assets/image-cache/5000e58bb222c44a829a.jpg":"m87LvLu7mZi+7u7tq7qpmM7u7tvKqqmY3u7u7tu7upjO7u7u3bmqqM3u7u7Nqrmp3t7u7suZqbre7u7ty6mrys3u7c3aur3bzd7arbzMvdq8zMmKmpnLu73MuYmrq7rM3u7KeIvMqarNy8qby7uZqpm97u7u7u3LirvM3tzNzLs=","assets/image-cache/50d6aba3d0b33ebae35a.jpg":"3d7tupmZunfdu825u7iah9uZrLubuYuHu83cuqnMqpfu7duaurvMl7vu3azKu8mHu87tytu6upe6qrvruqqquLqqu7q7u7zIzJvMubvLvKrNjJu6u7q97pqaq8yaq8vOuJm7nZucur66rN29qZmJ25u8vqm8uauprbqsysy7u6o=","assets/image-cache/519b4ee9f2dfbe899892.jpg":"3u7tzu7u7u7u7uvN7u7u7u7e7u3u7u7u7u7e3N7s3u7e7u7s3u3O7t7u7uze7s7d7t7u3N3dzu3u3rma3Mze7O7Oyqvd3dzt3t7d287tve7e7u3szu2s7s7e7uzO7c7u3u7N273czu7e7u7t7u7e7t7u7u7u7u7u3u7u7u7u7u4=","assets/image-cache/52887c851b664cdf9d84.jpg":"u7vLuqqZmZmrvMzLqZmIibvLzLu6mYiJu7vMzMqpiIm7u7zdy6mZibu7u7zLubqZuqq7u7u5u5msuZq7u6q7mZuqqbyrqauZm6qZqp2ZmZqZqpmprZmZqpiamamtmJmZiKuZqqyomZqJq6qrremJmYqpzL3O7JmZq93e7t7tuqs=","assets/image-cache/53ed7dbed26186f7b031.jpg":"ZmZ2Z3dnd3dmZ3Z3eHZ2d2iHZ3d3d3eGd4dmd3Z3d3d3d1Z4h2Z2d3dmNnmYZmd3ZkQ2d4l2Z3d2VCR3qWZmdnZlIliXZnd3d3VDRoVWd2ZnZDM3Y0RWdmUzIzZe4zNWczIkNTaTMzZzIiEzMzMzNmMiITIjMzM1YzQiMzQzMzQ=","assets/image-cache/55822b0c970e3c64519b.jpg":"mIiIiIiIiIqGZnZmZ3dmaZd3d3d4dmZ6qIeImIiIiIqXZ3eId4iIirqqmZiIeImL27uqupmZmZuoqZe8mIiIm7yImLzNzMzd3bu8zM3e3M3Lu8zMzczN7svMzMzczMzMzMzMzMvMzM3MzMzMzMzMzdy8vMy83MzNy7y7zMzMzM0=","assets/image-cache/55f4e2d70e5d2cf9d082.jpg":"qYiZiaiIqaqamZqrqavbqrqpiaut3buquqvLu+7cyZq6m+7u7u7Luruq7u7uvcuqrLqu7u6uuIibupzOy63IZ6qprMqru6d4qqmaqprdiIiJqZipm5iIiJmZmam8mIiIuqmZiLuamZnMzM3Jq8zMzbu8zKmazMzMqqu7u7u7zMw=","assets/image-cache/5612fdacd7e639df8aee.jpg":"mZiImZiJiaq6mamIiImZqrzLmZmamaqpvLqZmKqYqZrMypmZmZjMurupmqmarN3Ju6q7uZrM3ZmZq6maqr3biqqpmYmc3cuamZmImb3t2qqZmIiZzKq7vJmYiZvKqru7mZmavarJqqqZiYnKmcmqmamZmambqZmZmZmaqqrLvLs=","assets/image-cache/56f6ca1d707bde480989.jpg":"3u7d3u7czd3u7u7u7u7u7u7u7d3u7u7u7pmYmJqrqu7uqZmZmaqq7u6YmZmqqpnu7neIiJmpm+3umJmYqYrd7u6pmqu7mb3t7suby86nue3uqZm6vdmo7e6Jiaq3eZzt7oiJmZmqmu7u7u7u7u7u7u7u7u7u7u7u7u3Mze3Mze4=","assets/image-cache/58336a1814bacb5da319.jpg":"6Vzu7d3JdWjune7t3cy1Wu7u7u7rzLdr7u7u7uvMt4vd3d7u28zLzM3t3u7Nze7czM3u7c7u7M3Nzu7uze3Lu8vO7u7t3Lu8qb7u7uu6qqu5nu7uy7zay7qd7u7uzuzdqazu7u6p3O2qrO7u7unc3KzM7u7u7szMvMzu7u7u7d0=","assets/image-cache/5863b835f213c25a15c9.jpg":"iIiIiIiIiImIiIiJmIiIiIiIiN7qiIiIiIiK7d2YiIiIiInu7YiIiIiIiM7piIiIiIiIvcmIiIiIh4i8yYiIiIiIiKy4qYiIiIiIjJiIiIiIiIiJiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","assets/image-cache/58dad04c290d280e5b7b.jpg":"dmZkRUVSVollUzJFMzMzR2VTMRN4Q0VmZGMhFquDR4Z2dEM33FVYllRmVDfbeHVWVVVURsmnZVVlRFVVRVeph2VGVVVFU3V9dVVVVVVVVY11VVVWVFRVm3ZFZVVUVVScdleGVVRURYyFZURGVFRGipl2VGiFVUd6mLpmapVmaHo=","assets/image-cache/5a1a09acfff675cb197a.jpg":"zMzMzMzczMvLu6vMvLu7u8u5jO6ru7u8y7uO7ru7u7vLvKitzO7Lq8vNyZ7e7uqry+7ZiZ7t66vO7ux4ruq7u97b7L7c7u7s7u27nc3u7u3u7tq7ze7t7e7u7qrO7s3t7u7umc7uze3u7u653u7u7e7u7u3u7u7tzc3d3d3d3uw=","assets/image-cache/5a49106f378bbba25025.jpg":"h2dnd4iIl3mYZ3ZneZmHeJh3Z3eJmIiIqZmHeJmKqpqqrKiLqJ3am9yryazarbmL7d7u7t3u7d7N3LvNy8rM3rzJq8y7yqqru6msqsuqmZrMysurzMzLy8yqqqzN3d3Nqpqr3N3d3c2rm87u7t7d3qus7uzOy827vM7u3s3d3N4=","assets/image-cache/5a8646377723e527fd76.jpg":"7c3u7u7u7u7czu7u7ulntt3ovu7uoRFB7uZ4ZWcwMzBVZGMyIiSLYDRCEEpFrd7TmnlkR8ZZveapu8lqyiSHd8mr23vYIzh0m7nLick0Z6a7qKisiDXNjKq53KbEJZidzLqmi1M0aYue51zGhEiam+hHu0nDRqtcVJqUNkR5iKw=","assets/image-cache/5aaef67de9c52a9f6092.jpg":"zMzc3c3d3O7u7u7u7u7u3e7u7u7u7u7u7u7uuZ3u7t7u7u6rvu7u3u7u7svO7u7t7t7bu7vO7u7teZq7u7zu7e58qqu6uu7u7n2rqqm77u3ujqupqsvu7u6Lq7y7q87s7qq8u7u7vtztu7u7u7ut7O2rvM3cu7zc7Kqry7rLus0=","assets/image-cache/5b3e87ab3fbcf9365fb1.jpg":"qqu7u7u7zNy7u7qqqr3c3Lu7yqqavN3curvKqqm83Ly7u8qpiLztnLu7y6h3rMusu7y5iHe7zMy7u8mZh8zMy7u7upmIy8y7u7u5mom8zLvMzMqbiqvMvMzMuqqZq8u7zdzLq7vMzMzNzMzMy8zMzMzMzMzMzMzMvMy7zMzMvMs=","assets/image-cache/5d63540baf0cd839bc29.jpg":"UjMzIiIjRWZWd3Z4d3d3Z0V3d3iXd4dnVndmV5hmd2dndmWaqoZ3ZmZ2ZZqplmdndnd2mqmXd2dmd3aKmYd3Z3d3ZnqZh3dnZndliop3d2dmd2WZiXZ3Z1V3dqh5d3dnRph4mImIiXVGiHmHeHeKZUWJmHeJeJhUYiIREiIiEhU=","assets/image-cache/5d70f6399844b23d2ab5.jpg":"Z0NDIjMzNERHczMzMzNERURDM41zRURVZkdEuVR4V1VlVmZmZohqdmZlaJl3mriWd3d5mpmqiYiJmZmamaqKmbvLy5qYnKqpvNu7mpq8qpmqq7uquZu7qZm7vM26vLqZmaq7zKzLupmYmbzbzLu6mpmqu8u6qqqqiJq6qamqqpk=","assets/image-cache/5e31f28c8714ee76a6c2.jpg":"d3d3eId3eIh3d3equYiIiHd77u7u7riId3zu7u7uyIh3feue7N7IiHd9667qvtiId33Znuq+2Ih3fMiO6J3YiHd87L7rvdiId47u7u7u6Yh3ju7u7u7piHd+7u7u7umId37u7u7u6Yh3ju7u7u7qiHee7d7czOmIiIiHiIiIiIg=","assets/image-cache/60d19e56672b0831511c.jpg":"iIiIiIiIiIiIiIiIiHiIiIiIiIiIh3iIh4iIh5uIeIiIeIiIipiIiImKmJiIiIiId3h3h4iHd3h3d3eHeId3eHiHeIeKh3d4eJd4iImHd3d5eIiIi5d3d3h3eIiIiIh3d4eIiIiIiHeIiIiIiJiIiHiIiImImJiIh3d3iIiIiIg=","assets/image-cache/619b984af27843efb548.jpg":"vMzMzMy7y8y7zMzMzMzLzLu8zMzd3MzLqrvMzN3MzMuZqqq8y7zLupqruqquy7uqqru6uq3Kqpmqu8zLuqu6maq87dy7q7upqrvsu8ya3KmZu8686qzcqZq7ut7tzMupmqu77bqqqqqqmZqpqaq7upqqqaq7vMu7mavKvcuru7o=","assets/image-cache/62e9da45b5cbc093b9d4.jpg":"iIiIiImZmqqJmrmIiZmZqoqruYiImZq7jqrqmZq97MuNh9iaqpmcuou925iJmZu6mauYiImZnKmZq4iIiZmcqZmrqqmZmcypqrd3d3d3jLm6p3d3d3eLysqYh3d3eKrKze7u7u7dzMnu3t3MzN7cys3u7u7u7t3cmYiIq83u7u4=","assets/image-cache/651ffbc988d534beb9ff.jpg":"qrq7u7qruqqs3c3d7d3cuq3d3t3d7tzLrd7u7e3u7cut3t3d3d3dy67d7e7d3u7Lru3d3e3d3cyt7t3e7d7c3L7d3d3d3t3bvt3d7e3O3du9zc3t7c7uy73d3d3u7u7brN3czN7e7sut3dy8zc3dy6zd3czNzMzLvLzMzLzMzMs=","assets/image-cache/6574ce9616cec68829f4.jpg":"iIiIiIiIiIiIiIiIiIiIiIiId3eIiIiIiIiHd3iIiIiIh3d3d3iIiIiHd3d3d4d4iId3d3d3d3iIh3d3d4d3eIiHd3d3h3d3d3d3d3eHd3d3d3d3d3d3d3d3d3d3d3d3d3h3d3d3d3d3eHd3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/65d2541090cabd8efcfc.jpg":"qqu6qqu7u6mpqrurvN25iJmq7u66qqqqmZm7qImYmZmIibuoiIiIiZmaqpqZmZia3uzN7u7u7Lu7vM7u7u7ty7u7u7u7u7qqu7rNypqqmZmqqqqpmZmaqsyZmqu6qqu7u7u7vMzMy6rLvO7tyrzLuru7vNy7zMy6qqu8zMzMzMs=","assets/image-cache/666eb0777ecc30c09efe.jpg":"q7ururq7u6uqqqqqqquqq6qpmqqqqrmrqqqqqqqsururqaqqqr3su6uZqqqqvMuaqpiqqqu8uZqZmYiIq7u6mZiKqIq7upmJmIu6mqqZmYqpiZmZmZmZiqmZmZmZmZqbqZmqqZmZmZqqmaqpmZmYirupqqmZmZiKu6qpqaqZqqs=","assets/image-cache/6721765a2843515d5d72.jpg":"3bqZqqvd3KqVinaJne7tulVWdniqzty6YzRomYu9u6pkNFmqvMy6qWdmaaq7u5mqiHeJqZmqqZmHd4mZmImpmYdniJmYiqmHd2eIiIh5mIdTN4iYiIdniGM5eJmIl2iJVmmZmHeXeHhTiZqYmYZ6y0WZqZqoeImZeaqqqqmJiJk=","assets/image-cache/69fd198f666b429cc84e.jpg":"h3moeHiIiJlli4iGZ3iImYismYiIiIiZiKyYiYiHh5mI2oiIiIiImZqoioeHd4iZuYiIiIh4mJm4d4iId4mZmqh3iIh4iJiqiXd3d4eIiKuYh4iIiIiKuol5iHiZiqu7iJipqqqrurq7qqqaqququru7qZmaqqq6q7u6qqq7u7o=","assets/image-cache/6a5c00998e58e7866f20.jpg":"iqq6q6qqqpiu7uy97e7d2b7tqZrN7u7qrtl4iJ3u7uq+qKqYju7u6r6pu7qe7u7qvtm7qq7u7uq+6bq6zu7u6r7rm7re7u7qvu2qrN7u7uq+7sze3u7u6q7u7u7u7u7qru7u7u7u7uqu7e7e3u7u6p3t7t3d7u7Zi7u7u6u7u6g=","assets/image-cache/6abc5f651fe6b3163e3a.jpg":"iImZmqiJmZiZqqq7hmiJqZmbzMhVeKqpmJmrpVaJqal3eJmGeIqbqXeJmZmIiZqYd6qqmZh3mpmGm6mamXiYmHeKe7qbiIiYiJh8y6yZmIh3d3zKnJmpiXl4jMeKqrqZuZmcqtuamqm5zL7MuZmImZqqqqmamZmZmZmZmZmZmZk=","assets/image-cache/6c07d96c93576ae3fd84.jpg":"zMy7u7vMy7vMzLuqu7u7u8zN3Mu6u7zMy62s26q8y7zJjL3LmYibu7eMzbmHZmebloy8uXdndquHnczbdmd6qpiburqHVmaaqIqpqnd3hmq4ipmoZ2h2e7l6qpZ3Zmabu5qqZnd2ebvLu6l2Zneru8u7upiJq8u7y7u7u7u7u7w=","assets/image-cache/6c183e05d687260dfed2.jpg":"7u7u3N7u7u7t3u6piK3e7t3d6suYiLzuy82865mYre67vL3uvOqt3qu7ze7N3aq9q7u8zt3cqLy7q7zdzcvKnLq8vd29yrurq7zN3L3bu6yty83Mvdy7rM7bzdu97dqr3czt3Lzty6vMzu7t3d3Lzb3u7u7u7u7uze3u7t7e7u4=","assets/image-cache/6c8325d71019a2795bbe.jpg":"3Mubusze7u62mnV3i83u7qeqpmVZ7t3uyqqne5ruyu7IqnZoae28zquqpnVc7avOupqqeK7dy73Kmpqqzc3cvcqYmqvNzLu+yqqqq8zN3u66u7zL3u7u7qmqqqvMu8zeqqmZqa3u7t26qpmYm87u7qqqmYic3t3uzMyqqqze7d4=","assets/image-cache/6dc81423a4052341861c.jpg":"q7u7uqq7uZirrNu7uqq4aKq+7O7ruaebqa7d3O6pmbu5ve667qmaurrO7sqcvMu6ys7tm93rzumqve7N6+6u2qqbzd7rzuzbqK672+7u7tyomZvN3u7u26qYmc7uzu7LqZmqzuzM3bupmavO6pmqq6mZrM7pmqmaqaqrzLqZmZo=","assets/image-cache/6e01c6f083a041ffe0d7.jpg":"u5qazNzLu7u7qpvs3czM27uam+qszM3bq7qc6Zze3cysy7zprM7NzN7L7ums7u7c7u7u6a7s7MvO7uu5ru7sut7u7rid7cu73u7u2Jmuu7rd7u3Ynu7Nu729zKmb7N3Lq96qmprLzKuazMmZmu27q6zMuKiZvq3qmqmImJnsztk=","assets/image-cache/6e054e31165f140bdba1.jpg":"ZmZmZmZmZmZmZmZmZmZmZndmZmeGZmZmZmeWbMZmZmZ3d5qu2XaXZmd3d+7sunZ3d2Zn3dx2dnd3d3jty3ZmZ3d3ee7LdmZmd3d33rh2ZmZ3d3aexmZmZnd3d5ypd3d3d3d3iId3d3d3d3eZmHd3d3d3eJmZh3d3d3d3d3d3d3c=","assets/image-cache/6efaa3f8ee1f80c0a39d.jpg":"mZmZmZmaqqqZmZmZmZmZmpmZma3ZiZmbmZmZq8uJmZyZmZmc2omZrJmZmIm4iZnMmZmIeIiJmdyZmHd4h4mq3JmZiIiYiKvcmJmZmImJvMyImImpiqmsy4iIeIiIq6vLiIiIiImZm7uImIiZmqmZmpmZqZq5q7qqu7u7u7u7u7o=","assets/image-cache/6f5ab4259e2f6cc63d2b.jpg":"ZmZmZmd3d3dmZmZmd3d3d2ZnZnd3d3d3d3ZmZ3h3dnd3d3dnd3d3Z3dnd2ZmZ3Znd2d3dmZmdnd2ZmZod2Zmd3ZmZ4mHZ3Z3d2Z3h2ZmZmd3ZmZlZmdnZ2ZmZmVmd3ZndlVmVWZmZnd2Zmdmdnd2d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/6fac4c498c3284551388.webp":"y7vMzM3e7u7bve7N7u7u7umb7qqs7u7tyZzMqq3u7u6XjbzGbO7u7lZ6vtQ+7uzuAGUpxU7uqe4AUgrnbu6a7kRnfLaL7t7ue6jckirsvt7ut3yhGt67rnvsrdIs3t7sjuu+0jzt7u6s6a7Xfu2+7M7t3d3e7d3t7u7u7u7u7u4=","assets/image-cache/6fb96a9dd4f6e6b8ca55.jpg":"hWmph3d2Zmhmm6qYd2VVaGm6uYmrumZnaJqququ8p2hli6u7y724iWRom8uru6h5dplqpmh4q3qJq3yVZ4iIm5h7jJerubu8qYqHq7m5iZqpibqqdnZmeZiJunZVVmZ4l4mpdWZmZnmYq8p1dmd2eZzby4Z3d3d77ty5qZmZq60=","assets/image-cache/722994827d7cbd92bba1.jpg":"eImqzIzrd3eIearMvut3d4iKu8vu2Yd3iIq8y+7bh3eIis3c7eyXd4iavMzs7qd3iJraq+7uuIiIq9qr7u25iIis663uyrqIiKrbzsuqzKiKu+vey6q8qIrd3t7Kqb65it7t3e3LzbeLzt7t3c3suIre7u7tzMypiu3u7e7sq6g=","assets/image-cache/7311cc590838a088d86b.jpg":"hUREREZ2VFaFRrrENpdFeIVI2aM2qFh4hEeXozapiZiEeHmjNJe5mIW5djVkiNl4h4d3uKR3u3eYd3ind4ipeJl6eJd42ah3Vnd4h3eYh3hGd3h3d5iHeFdnd3d3eId4h3d3d3ipiJmoiIiJiaqqmLqYqpvMu7uru7u8q8vLu8w=","assets/image-cache/73285cd2373e8f7cfe9a.jpg":"iYeHhlVVVmeId3d4ZmmrvIh3d4h2aHmHh3d3mYqrnJaHd2eJiLu854h3Z3qZ7piHiGdni6nMp3eId2apqd2oeIiHd7ju7IiIdmeJmO65iIiKmLqI3ZmJiJqJvIismYiIid26qc26mHiJ3LuojMvIiIm7mIjNvMyYmamqmJqZmJk=","assets/image-cache/74cf6f58ec2610a1a0d7.jpg":"it3d3d3dzM2c7d3d3d3d7r7d3d3c3d3u7t3M3d3b3u687Kze7evty7zsjO6tyqiIvO2N3Jmqmomr3ay6mpqqm5rNqbh4mKiam7u4qYiYqKuZm7mImJipypmbu5m4iLrKqqvMqbh4icru3My4qIiay67u7LmamKu6vu7u2piIrKk=","assets/image-cache/74e378faa444fbed0eaf.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/75a815e3efea3bb7e4d4.jpg":"ze7d3e7d7O6nRX3d3d3bzoZUVp3Jq8vOZVuTWYV5lp5kRmZ3dmZmenZ4eIZneszOhnd2Z1Z97d52YyNGVWzu7lVCAjRWir3eZVMkZpdpvt6qYyNUeJrN7u64IjWZrc3uh3hjN4mczd6IiGQ2iYm83oeIiGWIis3eiaqbqKq83u4=","assets/image-cache/75ea8b297c0b306aec8d.jpg":"7u7d3d3MzMzu3d3d3czMzO7d3d3dzMzM7t3d3dzMzMztqZl1Z4iZzN5kZ1AAMBbM3XMmIEQUCMzdwyRWQ2h7zN3biGdwKKzM3d2meIeau8zd3cqaqru7vN3MzLmbu7u7zLu7uYu7u7uqqquoeaq7u6qqqqmaqrq7qqqqqqqqqqo=","assets/image-cache/768063532b9930d54390.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/774ea8babe05484d9c97.jpg":"uqqpqqq6qruqmaqqmpmru6mYm6mqq7u6upmqqpmsypqpiZmpmIqqqamqqaqpmquqmqqqqqmZmqqqqqqpqZmamamZmZiZmZmamZmYiImZmampmZiIiZmZqpmamIeYmZmqmZmYiIiJmYmJmJmZmZmYiImZmZmZiHeHmZmZmZiIiIk=","assets/image-cache/77b4c64f344571b7d816.jpg":"mau8zLvLu7qJqb3dy8yZu4m6y8yrzMq7qojLzLzMvMupm8vMu7rMvKmbzMzLq8y7mpq8zMysu6qZmrvMu6u7qqqru8zLu5qpqrirrcu8mqqZubupu7uaq6q5u7uZzKmrmaqru7u8uaqKurq7u7zKqYq6u8vLvLqam7q7u7u7u6o=","assets/image-cache/788bd6fecff8fed38003.jpg":"ipqHuGiYdniJeJjIZpyYl5l4qpd4q5m6uYfJh2adurvHeLqHiHzM28aIm6d5jMvdxou7loybt7unnbmYy7ynebqbuombzZhmu8u4eWvLZmfNzddne7l2Zru8xndq3saHq72Xd2i7qoeby3d2ZszLdWmqh3ZnvMyGiayah4i7vLc=","assets/image-cache/7ae19dbdd35120ac28c9.jpg":"mZmZmqqqre6ZmZmZiJq+7pmZmYiYiK7uiImXe9mInt2IiIh72oee3JmZmYmqh57smZmamZ3KnuypmZrtzu6+7su5zu7u7u7t7u7u7u7u7uy67u7u7u7u7Jnezu7u7u7siImZvu7u7uyIiIrbrO7e7oiIiaiau83tiIiIiZmazO0=","assets/image-cache/7b5feaa8d3c87014dc79.jpg":"m7u8y6uquZq7zMzMypqYiavMzM3MmaiZmJq7u7yqupqanMqbyqu5uZqJqMy7qYeaeXipy6iXd3h4mHeXmHd3d3eHd4iIiql3d3d3eZebund3eHeHd5u6d3d6iHd3mqp3iIqHd3ebuneZqpmZmZiHd5mIiIiZmZmZmZmaqpqZmZk=","assets/image-cache/7be1b429e0d3f54fba3c.jpg":"q7u7u6u7u7urvaq6q7u7u6u+urqru7y7q8yqqqu7vLqr3Kq7u7u8uqvKq8zMzLy7q6qru73NzLqpqLu7vN3Mysupi7u8y8zKqql6u8y5zLqauqu7uqrMypq7vMzKu9zKmrzNzMzbzLqJvM3NzcrLupq9zMzNyrzLzM3M3MzMzcw=","assets/image-cache/7c0aa25e4733b923dd90.jpg":"zM3d3d7u7u283d3dzO7u7b3d3dzM3u7tvM7e6qvN7u283u7Ki93e7bve65mZrN7uu97JiYmZvu27zKqIiaqs26rLqoiJua3sqsrLiZmpvNy6zMuZmarNzLvLqqmZqt7cvdq7qpmqrdzNysqqqarNy+7uyqqqqqzL3su7u7uqu8s=","assets/image-cache/7cd932e0252c378dba34.jpg":"3bqZqqvd3KqVinaJne7tulVWdniqzty6YzRomYu9u6pkNFmqvMy6qWdmaaq7u5mqiHeJqZmqqZmHd4mZmImpmYdniJmYiqmHd2eIiIh5mIdTN4iYiIdniGM5eJmIl2iJVmmZmHeXeHhTiZqYmYZ6y0WZqZqoeImZeaqqqqmJiJk=","assets/image-cache/7d596b57210f3b92247a.jpg":"qaqYeIupiImruWZmZ4d4eLupiImZiImZqpmZh3eIiImZmZiLmpqqiauq293t7u7su8zt7u3d7u2qzMzN3Nzu7e7u7c7u7u7ty73dqq3u7u3t3ey8u6qYnLu7zMy6mIh4q8ze7u7dy6nMuryp3Lzcu7u5rczeuYu7zNzO3e7KzN0=","assets/image-cache/7d7bf8c8692ea0ab5a11.jpg":"ZndmZmZmZmZ3d2ZmZmZmZnd2ZmZniHZmd3ZmZ4mphmZ3dmZ3mZl2ZndmZmeamHZmd2ZmiZh4iHZ3ZmeJmGd3dmZmd5qpZ2ZmZnd3qql3dmZmZnqqqXd2ZlVnqWmpdmZ2VXmFeYhmZmZViZiJmIZVVlZ4iJmZl2ZmVVVVVmZmZmY=","assets/image-cache/7d944fe7f4d5efd871d8.jpg":"upqZmau8zMuqqqqqq7u8u7uqu7uqqru7uqu7uqqru8u6rKmqq7u7u6qrmpqrq7u7uruJmruru7u6qomZu6u7u6qqqpq6q6u7upmambu7zcu6mpmaqqqsy8uJmpuqu7ury6qpqqqqq8u6u6q7qpmry8u7uru7ubu7y8y8u7y7u6s=","assets/image-cache/7e64089e5a6de71d02d0.jpg":"mIh2d4mJl3mHZURmeJmGaJY0ZVV5q6dWZlS92H7apkVVI73Mju2lNnZEvOuu3IhmdXl8lnu4mbrKhUYTZTIl69tSMyMyIiN65UEjMREjMmnGVDRRIiNDjIgyNDQyNEOoVEZKQjMzI2mrc3yiIzIkrqsjJrIjMyS+mERDNFREVr0=","assets/image-cache/7f9c39de94e57e973be4.jpg":"iImZmomZqruYiaqd7rzuzJiKqbzpia7KmJqqyLiZvLuYiZqouau8y6iKqrmrrcvcmImrurnN7Myorrq8urq83JnOu7y7uIrumd3cqrqoec2qy8yauYl5vbuqu83ZiXi7vKzO7uqKmO7M7u7u6o3L7svM3t7tvt7u3cvKq97t3dw=","assets/image-cache/8178812538cf015e140a.jpg":"maqpdme8lmd3q6t3h5u6qYd3eXmrp7vKq5eIeLy6mamt2qmqmau7q7q6u7u6y6qqzLq8y6u5qoi7u7u5m3aJutyoqXaat3mszNqZiovLiImYnN7u7u7u2Jqr3u7u7t7uiHZ3eZqqiZmHd2d3iIdnd3dmZmd4iIdnqId3iIh4h4g=","assets/image-cache/8198fd358ddfe3233983.jpg":"mZmZmZmZqqqZmZmZmZmZmpmZma3ZmZmbmZmZq9uJmZyZmZmc2omZrJmZmIm4iZnMmZmIeIiJmdyZmHd3iImq3JmZh4iYiKvcmJqZmImJvMyImImpiqmsy4iIeIiIq6vLiIiIiImZm7uImIiZmqmZmpmZqZq5q7qqu7u7u7u7u7o=","assets/image-cache/81fc290ee5b57be8a4d8.jpg":"qqq7u8zMzMuru7urvd3dzKu7uu7r3czMu7up7uzd3Mu7u7ru7NzMy6u7ubzLzMzLq6qYiJi8zLuqqIiIuZzMu6uYiIiJicy7q4iIiIiIvLuqmJiIiIisy7uoiIiIiIu6u7mIiIiN2qu8uYiIiIvZu83dmIiJvcqa7u7uqqmaqpo=","assets/image-cache/822b0226185041d29576.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/82395e3785723514f54c.jpg":"qqqqqqqqqqqqq6qqqqqqqqqruqqqqqqqqqu6qqqqqqqqq7qqqqqqqqqruqqqqqqqqqu7uqqrqqqqq8zLu7u7qqqau7u7q8y6qpmpiZmbubq7qZqaqpu6uqqqqpqqm7q7qqqqqqqaqqqqqqqqqpqqmqmqqqqpmZmZqqqpmZmZqZk=","assets/image-cache/82ba4aebc6f8450717f3.jpg":"u6qqqqqqqqvMzMzMzN3czO3u3d3M3e7e7e3MzLvM3t3e7Mu7u7ve7u7rzMzMze7u7uvM3u3u7u7u697s3u7u7u7q7uze7u7u7uve7u7u7u7u7M7u7u7u7u7t3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/838f21bfea3c47d0884d.jpg":"3e7u7dzO7u3c7u7uvc7u6Mze7u3M7u6my97u7tvu7ofK3e7u7u7smd3u3u7u7sq87ezO7u7tvsjMze7u7czeyru8ze7rze63yau83eq83qfIqpqJmJqtlqiaepnLp3jItpiqWuzahYmbx8xc7th2WryXq73txodnvui7vN3Id3Y=","assets/image-cache/840ba5eeef0755dc2229.jpg":"vM3d3u7t3dzN3d3d3d3d3d3u7u3d3d7uze7e7N3d3d3M3t7t3dzd3dzd7u3d3d3d3bre7d3d3d3My83M3d3czMy7m8zMzMzMzMuqqbzMzMzMzLqruqmrvMzLmpqqmZq8zLuqqqqqqrzLu7u6q7urvMuqqqqqqpmad3d3d4h3d3c=","assets/image-cache/866b4a0ff9805f814d87.jpg":"d3d3d3d3d3d3d3d5h3d3d3d3e+3ut3d3d3eO7u7od3d3d57u7ul3d3d3fu7u13d3d3d77u6nd3d3d3nu7od3d3d3ie7emHd3d3fN7u7sd3d3d5ys26x3d3d3yHzHfnd3d5zsve3e2nd3iHd7p3d4d3d3d3mnd3d3d3d3eId3d3c=","assets/image-cache/87410ba75439b9dbd567.jpg":"qYmInuntmIuGZ4zu7u5lWYh4eOm+p3ZYqpiL7I28d3iXd27OyI3JeJd4bs3uveppmHZ57u7s62mGVYze7ezreXZWyrzczOyJh2rL3bus7GmGfau7urvaaHaqyrvLy9x5d7ecvKvMy6qLh2unaLhWe4d2VmVWeGZoqZiImIiImZs=","assets/image-cache/877dea5884b182d5c3ca.jpg":"6HeIiIh4iZrrZ2VWd3d3ee52Z3Z3d3eL7qqXd3d3irvu7uuIh3ebvO7u7XeZzMus7u7uze3dy8vu7u7uy7y83u7u3u7u7u3e7u7u7u7t7dzu7u7u7u7u7u7u7u7s7tzM7u7u7tze7d7u7u7u7s3O7u7u7u7u7t7u7u7u7u7u7u4=","assets/image-cache/87d5564f4f1f6efde9d4.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eZmaqqd3d3d6u6u7p3d3d3m7qquXd3d3eKuqu3d3d3d3qqu6d3d3d3erzLt3d3d3irq7u6h3d3eru6qqqnd3d5u6qaqpd3d3i7uqq7d3d3eKzd3cqZh3d3eIiIiHd3d3d3d3d3d3c=","assets/image-cache/8866675e0f684cbc5d61.jpg":"iJiIiImZmZmHiIiIiIiJqZh4iIiZeJmZiImYiImYdmiHiZmpiYiYiYZmeZmJh2d4lmdmZ5h3iZmWdnd3iJmpqYZ2Zod4mpu5mZd3mIzLu9qZqYiLqrrLypmZibmqvczamZnuyrzdvNqaqazbmbu8upu7mqmZiImJm7u5iZmIiIk=","assets/image-cache/88da5e60637196b4450e.jpg":"eph3d3ZmZ2enipqFVWaLh5dUmnVGVYp4MjrMY0R5iXh3WN7lRHdmZ4ZXrbdFdVVmhmVpiomWVFeHeYmqdqlWRneZl3ZVmpVmh3iVVlRVVUXXeYdVRVR2WUV2l1RGhVRXRomIpTSIdURURUVEZ3dmVWVVVVWoiGZVZmZlV3eJd3c=","assets/image-cache/8a31ac01df42e88be641.jpg":"qrqaqpq6q7qau7qpuKqquYqrvLiIeZq5iZqaqZlqqrmJZoq6mpupmZmXe6mJq6mZ7d3u673e7u3MzMy7u7u8zIiIiIiHd3d3d3d2dmdmZmaIiIiHeId4iIiHiIh4d3d3h4d6qpqXiHeIiIqampiIiIh3iHmHmYeJiId3d3d3iJk=","assets/image-cache/8b8a3fafad8b0cc0d7ff.jpg":"3bqYiamcuqqqmYiamKmpmpqad6l4m6qKmZhmzsqZmpqZh4nNyYmpepiLzLzMuHqJh5zLu7u7qZqXnMy8y6qqioiLzM3KqpmJqXvMy7qaiJmHi8y7u7mauqmc3Ly7qZupuqzNvMy6iqqpq8zLy6mamZqry7u6qKiImZmJmZmYiJk=","assets/image-cache/8cbd8a3224df266eb809.jpg":"mIiJmZmZmaqXiImZmHd4iKiImZmIiIiZqYiJmYiImaq6iImZiImaqrqYiZmZmqqqqZmZmZmZmaqpmZqZmaqqqqmqqaqpmqqrqqqZmdy6qruquryq3MqquqqpmqvMuqq7qruru7u6ururvKq6q7uru7zM26vLu7uru7vczNzdzMs=","assets/image-cache/8e1d1d789e9c6d705435.jpg":"d3d3d3d3d3d3d3d3d4mHd3d3d3d4vKd3d3d3eczMl3d3d3ebzc3Zd3d3d6y9zcp3d3eLvLvN2nd3d3vMzN3el3d3i8y7zO6nd3iqzM3dzYd3fLu8zMzNd3esvLu83c13etzu3u7u7pd3vd3d3d3dl3e8zMvMzcuHd3d3d3iId3c=","assets/image-cache/90254503f9d1d1101849.jpg":"7t3dzdze3e7cy6qZmb263szMupmqvLrOy8u7qarMus7Ly8uqm8yqzsu7zLuay6rNy7u7u6u7qr3Lurqrq7uqvMu7qpmru6q828uqmJu7qr3KuqqYiZqq3tzMzMy6qaqs3M3d3dzMurzd3d3e3dyrzO3d3u7u7srO7u7u7u7u7c4=","assets/image-cache/90311897a3bce9c5917f.jpg":"zMzMzMzMzMzMzMvMy8zMzMy7y7u7u8zMzMzMu7zMzMy8zMy7u7u7zLzMu7qrurzMzLy8yqy7zMzMzMzMzLu8zMy7u8y7u7vMy7u7u7u6u7zLqqrMy7qqvMu7u8zMu7u8zLu7zMzLvMzMy7vMu7u7zMzMy8zMzMzczMvLvMzMzMw=","assets/image-cache/90385e6f12530e04fd70.jpg":"zMzMzMzMuqzLu7zMy8zMvcy7zMzM3d7dzN7czMzdzM3M7u7s3d3Mze7u7u7u7u7u7u7u7u7svu7u69rO3u7d7u7syu2+7uzu7u7Z2q7urO7u7uvZneuc3u7u7uma65vM7u7u3u7rmZvu7dzd3Nqqq+3dzMzMu8zLy8uru7uru7s=","assets/image-cache/9141871d5de170b82540.jpg":"7u7czMy7y83t7u3dzMzMq9u83e7u7Mus7d3r7u7uy7zu7tru697brO3dqru8qqu8y7qpmpqpqqvLupiaq7m7q9y7mKu7mLqr3cynqqqYqZrMy6iru5iZq7qqmKqqmJqrqZmZqqqZqqu6qqmqmpqrq7qaqZmZmZqr3MzMy7u7u8w=","assets/image-cache/91a24f1dd4c712a37873.jpg":"h2eYdndmZ3lmaJl2ZlZGZ3ZoqpdmdlVndonLl3d2VWd2d6p4eHZmV3Z4iWmZdVVXdneZaKhlVVdlh5holVVVV2SXmWeWVVVXZJeZZ5ZVVVdkh4lmllVVV2VoiGeWVVVXZWeIZ3ZmZmeHd4lndmd3eIZYmXd3d3d5uXeIZnmZiZo=","assets/image-cache/96084028501d54ec2d4d.jpg":"AAA2UAAAAAAAWaq6AAAAAACrrOwAAAAAAO7u3gAAAAAAPu7ucAAAAAAO7u6URBAAAAjsvXVFQwAARdhVVEREACBFxkRURVQx5DRWVERFZTNkNCNUNEVUVIV0nGQ0VVRE63eu7jVkNEXuqtme3chDRe6966ztzoRF7u7szu7u6lY=","assets/image-cache/9692504f086be5bff86b.jpg":"3u7u7u7u3dzu7u7u7u7u3e7u7u6r7u7M7u7uqHfu3czu7uyqh57d3O7u7Kqomt7s7e7rq7d2bezu7piKt3er3O7aeIdnd97s7ul4mGdnvL3u2ImYZme8vcyneIdmd5y9iaqpiHZ3eb52iJiYh3d5vneId3d3h3d4d3d3d3d3d3c=","assets/image-cache/988ab812414c87d27a9d.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/98d86593c1d3a0445824.jpg":"u6qqq+u6vLy6qqq87LuqvJqHmp3sq7qripmrru6aqsqpmYme7r3ryqqqm97uzbvKqrurvu7eusqJm+zu7uuYqHiK7O7u53iIeJndzu7od4mImsyt7th3eoiYy7zuiHd5mYjcvO6Zd4mZmMy97Il4iauYzKzpiIiJq6rMrOl5qIk=","assets/image-cache/9942cf1131068ade2a1d.jpg":"d3d3d3d3d3d3d3h3d3d3d3d3eIiHd3d3d3d5iJh3d3d3d4mIiHd3d3d3iJeIh3d3d3eJh4eHd3d3d3h4h4h3d3d3iIiHiHd3d3eIiIeId3d3d4iId4h3d3d3iYiIiHd3d3d5h4eIh3d3iHiHh3iHd3mZmIiZmZiHiImIiIiImZg=","assets/image-cache/9c307f37ca78ef6e3da3.jpg":"u73u7u7u7dy7vu7u7u7d3bu93u7t3czNu77u7u3dzMy7vu7e7dzczLu+7t7u3MzMqHmpqqqozdy4iJd3iqnd27m5yIebq83bu7vt18rOzMvM3OqrrO7c28u665ibvc3bu7u7y7u7u7u7u7u7u7u7u7u7u8u7u7u7zLzMzLzMu7w=","assets/image-cache/9c81f6b22881b3255568.jpg":"iIiIiZmZmJmIiIiImYiIiIiIiIiYiImZiIiIiZiIiZiIiIiJmYiJiIiIiJmZiImZmqqpmamIiZmYupmZqYiJmaq4qZvJd4mZmKnJmsl4iZmZmImZmYiJmYiJmZmZiImZmZmZmZmZmZmZmZmZq7upmZmZmZu7u7u6mZmau7uru8s=","assets/image-cache/9e87cee5909c71d89781.jpg":"3LqqmZmqqqvMupmIiIiJmty6mZioiZmZzLqZmcqZmYnMuZiJqZmZmdypmJmoiZma3LmZyamIiJncu6mrqqmYiczMqquruZmJ3NyrqKqqmIrM3LuomqqIibvMqpiqqpmZqqqaqauqmry6qpqqu6qZ3pqpmamYmazezM3t3e7u3c0=","assets/image-cache/9ede231ff91ddc3faf89.jpg":"uqqZmqqqmZqXd3Z6qZd3eJh3iLvMyomIl5qKvdzMvLqovarO3czMyqi8vN3d27zcmcu8zc3cvMyp2qzM3My8zKq6m8zdy7vcqrmaq727qsy7qZu9zry6u8uqq7u8zMy628u7zLvM3u3t3c3ey93u7t7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/9edf0bed1e4d8b0f0ff6.jpg":"3LzcqmZndlnJqqqoRVVVOKvu7uhVeHY33u7t7bWMuXnu7tvcs0rait7pl9ucqrmLp4mq3d3aqquZiZq968unmaiZmrzMy6c5uZqpzsrKuou5qZnM28y6nLqpiM7cvLybyZiIvLu6qp3rqpuqmaqZrOy6qquauqqd7by7uqu7u74=","assets/image-cache/a048dc1531481641af7b.jpg":"AAEREREREAARIiIiIiIiETRDMzMzMzMiMzMzMzREMzNEREVlVVV4l0RVVmVWaImZZnd3d3d4mZqIiIqpqYmZmcu8u7y7u5mpu67LvNvJmYeXZ3ZmhmZ4VHZWh1RFRERWmFeIZRERERGZZldnVERENIlmR3h3h4YzZ4YzM0Znd2Y=","assets/image-cache/a10c30dcfe6d1d6f979b.jpg":"y6q7y7u7u7y5iImqmZmarKmoiaqZmZq8qqiKqru6u7y6qJq6qru7vLqpqqqqq7u8u7qKqqqqu8ypqoq6qru7vLmaiqqru6u8yqmJi7upqqzLu5l3l5qarN3MmYiHiJqszMqZqHh4iavLu6qqiImJm8q7uqyYmZmszMu7vJqqq80=","assets/image-cache/a13b99b069cce38b0f38.jpg":"MxEAERMlUyI0IzESIUNmM2ZnVFRDVGY0ZmZ3ZlVlVVZUaXd3dqaGRFVqlmeYlVVEdnqYmHiHh4Z4iaq6qnaHl2V5p4aJh4eYZ4ioh4mVd5hVepqoiJVEVpeavLh2dUVVt3iZplNTRWc3iJqEQjJVRTQiJSAREkQ0AAACIAERM0Q=","assets/image-cache/a2a2346c7b279ccffb54.jpg":"qqu7zMzcyLu7vMzM3czIurzMzd3dzci6zM3d3c3cybq8zczM3ezJury8zN3d3MmbqauszNy8uppnzHecy7y6imVnVWd3eGVod6qImYmId2iHzpu7zMyqeavezLu8zKp4vu7by7vMqXe+7tu7u8ypiK3ty7usvJmZrdu7uqu8mZg=","assets/image-cache/a3635db84c1ff38951e4.jpg":"mHd3d3d6eXd4Z3ZmVmhmdniHZ2Z4Wnh2mYiHhruNrYmJqZiYu92tm4d2h2W9zKzLfKyqq83LjMzu7M3c3dyLy6vMvu3OvO3ciYmJu9m8vc2HeJaavO6r7Idmh5erqszul4Z3h3y4vu6od4Znas7u7oaJh3iKzu7umYmYmqre7u4=","assets/image-cache/a41e909fd7933ad9232b.jpg":"7u7u7u7u7uvu7u7ult7u6+7u7nIXnu7b7u7u0Vtu7tvu7u7qrr7uzO7u6uvJ7uvN7u4iQ1lSbM7u5TRTNEQs3u7jRFMjRBa+7qIzIiNDAA69ojIiIgdQLr7iIBMhrIIa7ukzQxE1V0Ht7WRDNULM7uvu5kRXYcvu6+7kZ3djzu4=","assets/image-cache/a5be6c4558c988d4178c.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4h4h3d3d3d3h4iHd3d3d3h4mId3d3d3eIiIh3d3d3d4iIh3d3d3d3iIh3d3d3d4h3eXd3d3d3iHd3d3d3d3iIh3eHd3eIiIiIh3d3d4iIiId3d3d3iIiIiHd3d3c=","assets/image-cache/a69d57cbee8891740f3c.jpg":"upmZmZmZmZm6qt2YmZmZmKq77bqZuqqqu7zd3d3NzMzN3d3d3c3d3c3czN3d3d3dvNzMzd3Mu7u8zNzcu8zLu7zM3d3Lu7u7zMu93dzMu7qqqqq83MzLqru6qqrMzMy6u8y6qrzMy7m8zMuqrMzLubzd3Mu7zLu8vN3d3c3dzNs=","assets/image-cache/a6dd2e49e27ee5d09264.jpg":"qZmZmZmZmqqYiIiIiIiIiYiIiIiYiIiJiIiImpiYiImIiIi+7siIiYiIiN3OuIiJiIid7u6YiImIiIvu7JiIiYiIiJzamIiJiId3d4iIiImId3d3iIiIiYd3iIiIiIiJiHeIiIiIiImId3d4iIiIiYiId3eIiIiKuqqZmZmZmas=","assets/image-cache/a8dffea0de6e0b0dc359.jpg":"d3d3d3ZmZmdmd3ZmZWZlZ2Z3Z7y2VVVnZ3ZozddVVWd3dmfu6VVmZ3d2Znq4dmZ3dnZ3eJmId3d2d3d4iIh3d3d3d4iIh3d3h4ioeIiIh3eoh5h4iIvIeJmJuIiIvbiIiIvJiImZmYmIm7vMu6mZiJu8zMze7bmZu7vM3d7sypk=","assets/image-cache/aa416b996a0b16ae6a0d.jpg":"VkiFVnV4iIhkeYiEVoiImXeJiHVXiImZiHiadEaIiIiHeKt2eIdniIiIuZd4h3eImqq6mIiHd3jtzMu6qqmqqt7u7t3MzM3d7u7u7czLu8zu7u7uu8y7q+7u7u7MvMvL7d3e7t6pvMzu7tzu3tu9zO3d3d7u683dvM3N3e7u7cw=","assets/image-cache/aa7182483f0726ebb86c.jpg":"iJiZiZiYiIeIiImImIeIh3d3h2d2d3ZmZ3Z3d3d3ZmZndmd3d3ZmZnd2Z3d3dmZmd3Z3d3ZmZmZ3dnZmZmZmZ2d2ZUVUVVVWZmZVVVVVVmVmZ4ZndmZmVnd3d3Z3dmZmiXh3d5d2ZmWXd3eYl2ZmZod3iYd3ZmZmd3d4dmZmZmY=","assets/image-cache/aa90ae1471c8fd578ea9.jpg":"iZmYh3iIiImJmZiXd3d4iYmpiIh3h3eJiZmIiIiIiJmIiIiIh4iIrGZndmZ3mr7cVmVVVWd73d1mZlVmeL3e7VVmZVZX3e7uVWZWZmze7u65hlVmve3u7u3ZVore7u7u7u7dze7u7tzu7u3e7u7c3e7u7u7s7u7t7u7u7d3u7tw=","assets/image-cache/ab5b5aa9c75d79fe6172.jpg":"d3d3d3d3d3d3d3d2Vnd3d3d3d0VVNnd3d3d1Z3d3d3d3d3d3Z3ZXd3d3ZzNDZkd3d3dlRFJGVnd3dmZXU1Zmd3d3Z3d1Zmd3d3dnd3d2d3d3d3d4h3Z3d3d3dnh3dnd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d2d3d3d3c=","assets/image-cache/abffa767fbbf959fce24.jpg":"iIiIiIiIiIiIiIipmIiIiIiIiKmIiImIiIh5rZiIiIiIiHieyIiIiIiIia7IiIiIiIiJzuiIiIiIiInu6oiIiIiIie7bmIiIiIiJrbmIiIiIiImZiZiIiIiIeJmZiIiIiIh3d3eIiIiIiId3iIiJmaqoiIiIiKzLqrqIiZmau7s=","assets/image-cache/aceb566976523bdeb6a3.jpg":"iIeHd3d3d4l2ZmZmVWVVWId3ZmZmVVVoiIhmeHhnZmh3d3d3d2aHeJiIh2eIiHeJh3eHd2d3d3h2Z3d3d3d3eXZ3eId3d4iJdnd4iHd3iJlmd4iId4eIiXd3d3eHiIiJeJiIh4eJiImZiIiIhniIiZiIiIiHeIiJqZmImZqJmYo=","assets/image-cache/acfad22f86a33b71c9c8.jpg":"u7zN7d7t3Myqq7zMzczMu6qrzLzM3My5q5q7u8vM3KeXiJmZmYqamXd5e7mYeHiod4qrmHeXeId3i6y3Z5h2ZneciuZnp2Znd4uJp2eXZmZoi7ipZoZmZmebd6hmhmZmZpqGl2h4dmZmmoZ4iYuWZneKdrzciqhpiamKyKvMzNs=","assets/image-cache/af424ea05226009de1ab.jpg":"dnd2ZWZUVVd4RWVXZlVFZ3ZFZlhlVVRYZUdnh1VERGhld2R1RWZmWGZGlWVVZnh3d1VWdlVmdmd3dmeHZneIdmeHdniYd3d3eIp3ibyHdmiYeXiZmYh3Zod3iZqayoepZ5iJmnu73rl4qIipm7zu63eXic3e7t26yZdUaKvM27w=","assets/image-cache/b055a124eac2c39deb2f.jpg":"RDJEREVWd2czM0RGZlRVZXlVRVhYdTRDmXVEV2iFVUSHhkRGiFVVRVVVVVepZniaE1ZlWKqVeZhHmqh5maNFVKqYqImag1mZqqqImrt4qpm7qpeby6zLu5mGaK3cvMy6eYmaztzt7Lt4nNzNzLm7vJrLzczMzLzLu7u8y8zLqss=","assets/image-cache/b1e2f119584208762554.jpg":"zt3bZmZmZmfe3cplZlVlZu7e62VVVVVW3t3biZhlVVbe3eqqqWVVVt3d3d3LhUVW3czL7u5kVVbdy5i+7nVVV9uYiYvciFVnyYiIiMyIdmi5iImIi4iHeKiIiIiIiIiJqIiIiLyYiImoiIiM7uurzd3Lze7uzMu73u7u7u7u7Mw=","assets/image-cache/b26994aba7844487727d.jpg":"3u7u7s3e7MzO7u7u7s3sqt7e7u7u27qbzu7u7u7sqpu83u7u7uutrave7u7u2qq9m7q97u7Kmc2ZmJrLrd7pzZiZmqq8ztmtqqvN7svuqayqq+7u7O6prJqrzu7t3pmsuty+7d3OuZu6zc3c3Lzbqpmtze27u87Lq7y8zM3d3cs=","assets/image-cache/b290115e8f6a35663743.jpg":"d3d4mZmHd3d3eJmZqruHd4eJqqqqqrh3ibuqq93Lu4eL27vu7Ku8t57by97sq+3InrvLu8u97cqOvMy6vN3My5687Lu8zcvbnr3su7zsu8qN3u28vczLyIvu3czMzMqniO7My8y8q4iIrdurzMrJh4iJu7vM3JiHiIiIqrqIh3c=","assets/image-cache/b29fa2e7b611083ef6af.jpg":"iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIh3iIiIh3eIiIh3iIh3d3iIiId3d3d3d4iIh3d3d3d3eIiHd3d3d3d3d3d3d3d4iIiHd3d3d4iIiIh3d3d3d3d3d3d3c=","assets/image-cache/b36f452886ab69959497.jpg":"7u7sq8zLzMzu69y83cyrzO7s3c7tzKzs7uzu3u7brNzu7u3u7rmryu7cu+7uyqqt3cve7u7rzd7LvN7u7t3e7t3N3d3u7bvM3dzN3O7cvd3Luqq87d7Mzry6q7zd7tzurN3d3M3d3u7e7u3e7e7u7t3e7d3u7u7u3u7e7u7u7u4=","assets/image-cache/b3ad7489ebbadf45e02d.jpg":"3cu7u7u7u6rty8zMzMu6me27u929uqmt7ru73My6qb7ey97bzKqpzu7c2+vMzLm87u2q6sy8yaru7KjMy6u5qu6ruay7q7mq6py5usyquqrom6qrzL3MmemZmru7ru266YiKzOua67u4mIrt7cvtrLmKq87u7d7czsq83d7tztk=","assets/image-cache/b3ae18c9e993dd20e14e.jpg":"ZEQzM0NHh1hURERFZVd3eaeJmamZqXiJl4iIiId3d3mYiIiIiIiIiZyZmJiIiIh5rMy7yIiHd3i8u6y7uYh2Z6mImZqruId4l3iaq7qoiIiHiq3MyqiIiXd5y926h3d5dmesu7qId2dmZoy7qYiIh3eYd2Z4qXZ3iamJl4q6mJo=","assets/image-cache/b439fdae5f1e8250764d.jpg":"mc2oiZm8ppqJzJmamazJqrvcuqqqrN3dzdzMzdzM3My7u6rNqK3aubqrus2YjdmIuqqqzbi9x5ibvc28l63XqnaZuZZ4eHE2md2Xdnh5U2eJqodWh4RVZ4iIh3dncAZoiIiIh2egBYmIiZmHZ2AHmZmJmZu6mIqqq7u7u7u7u7o=","assets/image-cache/b49666de242147847c4d.jpg":"3u7u7u7u3cve7u7e7u3Mu93u7u7u3MzL7e7u7u7d3dzu7t7u7u7d3O7u7u7t3u7d7u7u7uy+7u7e3c3d3Lze3szMy8zMqs7uuqy6qqqqve66qqqqqJq8zcy8zL3Yi8zLzdzN3duczMzMzMzczLvLzLvNzMvMy7u8zMzMy7vMy8w=","assets/image-cache/b4a31da69be179932599.jpg":"qqqqq6qqqqupiqiIiIiIiamquYiIiIiJqqu5iIiIh4mqu7qIiId3eKq7uod3d3d4qru6qIiIiImqq6qru7zLurmqqru6qruryqqaqqqqqqvKqaqqqqqqu8qqqqqqqqqrypmZmpmZqqreyrqpmZmqqu7cqqmZmaqq7u7cvLu7u7w=","assets/image-cache/b4a8b8aabe985b8c6bd8.jpg":"eIiIeIiIiIh4iIiHiIiIiIiIiIeIiIiIiIiIh4iIiIiIiIiIiIiIiIiIiIiIiIiIiIiId4iIiIh4iIh3eIiIiHh4eHd4iIiIiYeId3iIeIiKqIh5mZiImLurmZuZmKq7697rmKqr6d7t7umYia7qzu7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/b4bdf99998fa5f8bd6e4.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/b53e9d87c52e6b9f2285.jpg":"QzMzMzMyMzUyEiEiERERJDISISJBETETMiNiR3MkdBNlV3VmdVRURWY0VVREVVREVDZER1Z4dESZmYd2ZmZlaKmYmah1VVaJmZmqqYeHeZq6q6qqqqmampiKmZhzRaqqiIiZhlM0mruHh3ZlVUWaq4dmVVVkeqqrdkRWVVebuqs=","assets/image-cache/b67500582ceaba328af9.jpg":"Zmdmd3d3d3ZmZ2eJmJmIdmZpmph5mXh2ZmuqmKh3d3Zme6mZh3d3dmZ7qpl3d3h2ZmmrmHd3eHZmaImYh3eIdmZomZmXd3h2Zniqqod3iHZ3eJqqh3eIdmZmiZl3eIh2Zmect3eIiHZmZ563d4iId2d3nKeIiImHd3eKmIiImHc=","assets/image-cache/b67d274d305e835703bc.jpg":"qYiZiIiZmYuXZ3dmd3d3aZdmdmd3d2dpl2Z2eIiHdlmXdmeIiId3aZiGd3d4iHZ5qIeId3h4h3qoiIh3d3iIiqiIh3iHiIiKqIiIiImIiIqoiIeIiZiIiqmJmHiZmImrqZqoeJmYmJu5mZmIq4mJm6iIh3iaiIiKqpmJqZmaqZw=","assets/image-cache/b6ca76f4399945feeb35.jpg":"mZmZiImZu7uHd3iIiZjLu+6Xd3iIuYiI7ph4mIi6mZnumHnqiZmZme6YebqImZmX3Jd3eKrL2Yfch3d3mbqZq9yod3eZmqyqq6d3d4mpqImLp3d3ecmIiIq3d3d4h4d4iKd3eId4h3iIh3eJuXiIiIe5i9yneIiYiHiIiIiIiIg=","assets/image-cache/b71775da62719e7affe8.jpg":"iIfu7rd3d3eHd+7ux3d3d3d37u63d3d3d4eL2Xd3d3d3uHipd3d5d3e8d4u3d3yHd4l3eth3edl3eNh46HiN3Hes6njqer7aet7reNx77qp4rul77oru2a7qh3vu7u65jsd3d37u7qeOl3d3eO7ueXl3d3d37ul3eHd3d3eomHc=","assets/image-cache/b771ee5557492eaec974.jpg":"7u3t3MzMy7vuiN3dzLzcu+6Ine3Kre7t7oic7KzLzNvsuIiZnL3MzOzYiJib3dy77ciIjL3u3MqdqZmO6+zuy6yZmYqZye7trImZiZnq7e2ZmamJmcm8zYmaqYmZqaq7mImYmZmZq7yqiIibmZmru7uZmazKmbu6qZmZrOua3Ls=","assets/image-cache/b7f3fc172215b5ea60e6.jpg":"3t7t3d3u7u7u7u7u7u7u7u7cqqvLqqzu7ZiHd4Z3eO7uiId3h4iI7u6Id4d4h3fu7pdWh2Z2Z+7umWV4d2Vo3u6Yd2Z2dmbO7oh3d3Z3dt7uh3dnh3dm3u6Ydnh3Zmbe7pmHd3d3d97uu7u7y8vM7u7u7u7u7u7u7t3N3d3d3d0=","assets/image-cache/b801e3d94fffb61ae280.jpg":"iIiZiqmZqZmIiImIvamZmYt5iIiaeJqZmneIh4iIiJmql3iXiIqXiJqHeamIiZmrm4eKu7qZmquZmJq8uqmHmXiIibyqmHd3eJiImqmYd3d4mYmImYiIiHi5nIh3iIiHeLqrh2d3eJh3uquYdnd3iHaqq6mXd3eIh5mruqeIeIg=","assets/image-cache/bab0bb2a7a8595449a7a.jpg":"qZmpmZmZmZmYiIiIiIiIiKiIeIiIiIiIqIiIiriIiImoiLmb2oiJmamZrL3sqZmZqZnO7u7uyqqpmtzO2u7qqqmr7u7d7u26uqzd7t3u3sq6rMvN7u7uyrqsu93M3e7bury9zd3M3su7u+3c7N3d27zdze3d3d3dzM3czN3t3d0=","assets/image-cache/bc282863172a1fb2607f.jpg":"qqqrdoasmryYqJdmhmuaq5iZlWiHeZiqmIl2ZmaIiJmoiHZWVniJmpmIdlZVWImaqZd1VlVWeqq6l2RVVVZou7uVVVRFVVi8zJZlQzU2WKy6h1VDM1dYq8qGdjNFdmi7u4Z3VEZlWKuoh3hmZ2Vpm5eHmYd4h3l5mJeZqZmXank=","assets/image-cache/bcae0ef1a102e0a993a6.jpg":"mZmYiJmZmZmZmZmZmZmZmZmZmZiIiIiIqpmqqqqpqqqqqamqqqmamaqpqaqqqKqZqqmaqqmJqqqZmZqqqZmqqpqZmpmZmquqmZmZeZmZqqqZmZh5mJmqqZmYiYmYmZmZqpiIiIiZmZmqqYiIiZqZmaqpiJmaqqqZqqmImqqqqqo=","assets/image-cache/bd930b6376482d0c8ceb.jpg":"zMzt3N7dzd3Nze7u7u7e7szN7u7u7s3svs3N7u7uve68zM7u7u7N7rzMzu7u7szevcq+7u7u296bvMzd7d7u7Zqqvc3czO7cqsuszezu7syqzczszu7u7qnNq+vO7u7uve7ty+3u7u697u27zu7u7rzu7Lq+7u7uzN3t3e7u7u4=","assets/image-cache/bdd705fce246b4e357ef.jpg":"7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7pru7u7u7u7uq8ru7u7u7u6Zit7u7u7u7pmq7u7u7u7tqpmZzO7u7tyqvKqr7u7uvLvLu7ru7u6svM26u+7u7qu8zsq77u7sq7y6urru7smru7mZiqzuyruqu8vMuuyqq7q6mpqpw=","assets/image-cache/bde8e7a51150e68ee8a9.jpg":"yqqZibvKiIvJmYhnhlZ2eZmYl2mqmXd5m7mHZodmdnibyZhoZnd3eJupqGREVGZ5qpmZUyIjRnm6mZhiIiJGaerNuGIiMlZp68zIUiIyZmnqvMhSIjJmaemruVIiM2ZpuamYUSIjZmnc3cuCEiaqm+3e7u3Krd3e7u7u7u7u7u4=","assets/image-cache/bedd0644c4f24521889a.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3dnd3d3d3d3d3d3dnd3d3d3d3d3d3d3d3d3d3d3d3d3eHd3d3d3d3d3d3d3d3d3d4h3d3d3d3d3d3d3d3d3d3d3d3d3d3eJmZmZmZl3c=","assets/image-cache/bfc77742921e62dcdb05.jpg":"eJiZh5rMu8p4mImZmsy7u3iZqImay8vLiKmKuJq928uIqZq7rbvLu3eZm77dq6u6i7qIrNipyrqZqHaJ6KZ5u5pUZ3ZDdkm6tjVVMzNGJbqZVEIjNFQnupl2QzRWREjLh3iYiIhlWMuIiamZiJmJ3HiZmpqZmZvbeJqZqZqJits=","assets/image-cache/bff6363646bb5a1c763f.jpg":"iIiKis2aqqqIiIqJzZqZmYiHmqyempiIiIiJrKyrmZmIh67uyImJiIiH7u7pmZmZiHzrue6oeKuIjrd3etmYqoiOd3d3l4qqiHl3d3d3eJqXd3d3d3d4m5d3d3d3d3eal3d3d3d3d4iYd3d3d3h4iJh3d3d3d3d3mYiIiId3d3g=","assets/image-cache/c053bf79dc32bc17b526.jpg":"7uru7u7u7u7u6e7u3u3cu6ZpZlVURFZplltWZmZmVnmGa2ZmZ3VlaJZrZnZ5ypuLt4pmeZu8mIq7q4iqzNzc27y8mJmcu6ru7tyqiZusq7vt3Zmqu6yruu3rndzarKq77cu9vdq6qZvt3by8zK6bquvt3uyZnrqr7u7u7qm+u8w=","assets/image-cache/c2004988e4630420fa06.jpg":"7dzN3u7u7u7s3d3e7u7u7ezc3u7d7u7s7Nzu7u3u7u7cvO7uvN3u7MzM7O6JzM7uzdyqqqmcvO7M25uqq+7ezNzKzqqu7u7r7su+7d7u7Nnu7d7u3Mrau+7u7tvMu+7d7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/c3b6d8192ad3d9138f4a.jpg":"yodmV1VEVVbbiGZFVURUVt2odmRERVVWzdhmZFVVV3bN3XZWZ2Z3d3isxneLeHU0ZWqMqbl1REZ3eKynVVVWZ3eJmKl5u7zMiJmb6szM3NypmIjGfe7u7eqYZnZp7u7u7tnMhneu7u7u7u7Ld3va7u7u7u7tqIit7u7u7u7u7Lw=","assets/image-cache/c5175f4c97650a52f352.jpg":"VlVmd3dmVVVEREVFVERERERERERDNVVERERVVVR4REVVZ3ZohnlUVWZndpqniHV3d4dpqquHeImYhpqquodomHiImZrJh3iHd3dWmMiHh3ZVeGWJqYeYeGRnVrtndXdlZIZnp1ZmZmVVh4h2eHZVZWZ1ZmVmZUV2VFVFVVZURWc=","assets/image-cache/c5700473f8d7bc752dfa.jpg":"y7zczMzMu8zdzN7u7cu83t3e7u7u7u7u3d7u7u6u7u7t7u7u7r7u7t3e7u3e7u3u7d7u7d7u6s7u7u7t3u7u7u7u7u3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/c5f3a768bfb96ed22e1f.jpg":"iXiJh5m7qZiJeZmIibu5iJmZiYmJqqqImZmImYiZqpiamIiZmJmqqJmIqqiZmZmpqYm92JqqmanMmM7piamZme2Gi4mIqZmZd2ZqeYiamZl3ZmeIiJqpmZm5mZmIm6mZmqqZmpmZqqqJmpqqqqqqqnmqqqmZqqqpiaqaqZmZmZk=","assets/image-cache/c71f4bd398589d5617f8.jpg":"qrqqvMrNy6urq6qt2+rbm6qqu6ve2uqquqqqur3Ny6u7qqvOvsvMu7qqq7uqvdu9qqqqqqqqqru6uqqqqqqr3ru72qqquqvt3sq7q7zrqt7u7u2q3uuqze7u7Krd66rO7d3tu83Kut7u7u7r7u687u7u7u7u7u7u7u7u3u7u7u4=","assets/image-cache/c86bbf589b74b9214248.jpg":"7u7u3d3e7u7u7u7u7u7u7u7u7uyr3u7u7u7u3Oye7u7u7u7s7q3u7u7u7u3u3u7u7u7rrO3e7u7u7sisqI6u7u7siJuIrHjeynd3d3ervu6IzHd4eL7u7ovqd3d4nu7ujuh3d3h5zru8mId3h4jNqoiIh3eHeIy6h4iHd4iIiro=","assets/image-cache/ca38aa867a93a66baaa8.jpg":"zM3dzN3sybqrvMzM3dzJqru8zN3d3MmqzMzczd3NyZqpq4vM3Ly6mmaqZ7zLvLqJd+2HjMu8uopkVlVneHhmaGZVVVZVVUNHiLyZqpmJd2h33pu7zMyqeZjOrLvMzKp5qt7Mu7zMmni97uvLvMyaeL7u7Mu7zKl3vu7bu7rMqXc=","assets/image-cache/cb16a8218581b15091e2.jpg":"d3d3d3d3d3d3d3iczKh3d3d3eb3d2nd3d3ebusvbh3d3d63Ky9uXd3d3nMrLy5d3d3esy8zMd3d3d6u8zMyHd3d4iaq6qoh3d4iImZmoiYd3iIiZqqiJl3eIeKmZmIu3d4h3mZiIm5d3eIeJmIirh3eIiImYiJmHd4mIiId4iHc=","assets/image-cache/cb43eb9a9bc2ca287c54.jpg":"q6q7vMzLu7qqqqqqqru7uqu7qYiamqu7vLmJmampibu8qazd3uuZmrzJve7u7KmJvbir3M3uqYm9yartzu7bqs3uvO7u7urLzu7bze7u3MvO7rqbze3Mys7u6rzazNy6zd3c2ojNzcrN26mZq83cy7zbiKvMvMzKupiJmqqqu6o=","assets/image-cache/cb6a760c79c1b16853d0.jpg":"u6qqq+u7vMy6qqq87LqqrJqHmp3sq6qripmrru6aqrqpmIme7r3ryqqpm97uzbvKq7urzu7dusqJm+zu7uuYqIiK7O7u53iYeJndzu7od4iImsyt7th3eoiYy7zumHd5mYjcvO6Yd3mZmMy97Il4iauYzKzqiIiJq6rMrel5mIk=","assets/image-cache/cbe6d87b0853e7541914.jpg":"u6qZmrmZmYjLu6mbzJmZiMu7uYicuZmZzLyou7vLmZm8zKnMyqzKmbzLiau6isyqvLuaq6uJu7u7qqrMzIiqqruoibu8iamZq6mau7uJupqqu7qqqpq6qqq7qqmaqqqqqquqm6qaqqqqqpiaqomaqrqqqIqpd3ipu8qYeId3iIg=","assets/image-cache/cd0822631eb2907c028a.jpg":"hmZmZlZmZmaHZVd1RERDNWVFW6ZVVERFZVZ8dmZlVVaZh6daqph5iqqqVWiruarNy7pEVIvLze7LyUV0beze7bqoRWRK683uqaZWZVa7vM2IhmZlZZmqu6mYuVVUZ3iJyaqqh1QzNWm6uYeah3Z4m7mZmZitqpmby7q6qqmaqqs=","assets/image-cache/cd1e29cf0847bb806067.jpg":"7u7u7u7u7Ibe7u7uyXd1Vu7NyYd3d4Z37Zd3d3d3mHfoVVVVZmaJp+ZERFVVZ5mp6GZmVWaYeKrrdWZlZ4mau+yVVVZniJu67LdmZ3iZm7vsyaiZqpmrquu5mImqiZmZ66mYiaqZmpnqmYiZmaq7vOmZiaq6qqqq6qqqmZmqqZk=","assets/image-cache/cf5aa599d08a91dd439f.jpg":"u7uqqqqqqqq6qqqqqqqqqqqqqqqqqqqqqqqqqqqqqaqqqqqaqqmZqqqqqpmqmJmqqqmqiIiHiaqqqamHiIh4qqqZmIiZmHiaqoiJmpmImJqqiKqqqpmJmqqJqqqqmZmZqpmqqqqZmZqqmaqqqZmZmqqqqqqpmZmaqqqqqqqZmZo=","assets/image-cache/d059fe0c5e41e73aa211.jpg":"mavd7e7d3dmZnN3t3tzM6Zmc7u7u7u3pmZ3u7u7u7umZne7u7t3u6Zmc7u7u7u7pmZzu7u7u7umZnO7u7t7u6Zmc7u7e7u7pmZzu3tze7umZne7dzd3u6Zmc7t6+7u7pmZvu7u7u7umYje7u7u7u6Zd97u7u7u7piHiIiIiIiJg=","assets/image-cache/d0c79373b79ee6de3139.jpg":"vMy5m7vN3e673Lu7zM3d7qzNzcvN7am9vd7u673Jmryr3u7ZmqmZvNvLyqqaqZrMvru7upmZq7y6zcu5mqqqvevM7cu8qpm97svu3LvLzMzu3e7u7u7czO7u7u7u7tzu7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u4=","assets/image-cache/d11b82e49b7fef03fe7f.jpg":"d4iJmIiJd5d4iImYiYl4uHiIiJisiXe5h4iJmL6Zd4eHiImIrpl4h4eIiIediXiXeImImJiHeId4h4iIh4iLiHiKh3d3mnd3d4lmd3aKd3eHd3d3d4l4d3d3d3Z3eodmd3Znd3erh2aHZmd3Zoh3ZodmZ3Z2iHZ3iGZ3Z3Z3d3c=","assets/image-cache/d1ea158b667f547ecc00.jpg":"vO7e7uvLuZzN7u7u7c2pvO7u7u7N7u7r7u7u7t7t7uzu7u7u7e7u7u7u7u7u7urd7u7u7u7u6rzu7u7u7u7ty+7u7u7u7u7t7u7u7u7q7u3u7u7u7tnu7e7u7u7rqu7u7u7u7u2t7u7rnu7u7u7u7u7u7u7u7u7u7u7u3u7u7u4=","assets/image-cache/d2a4ee21b00c7ef20b86.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/d2cff4c35aa1d8dea184.jpg":"q7qqqru7uqqqq7qru7qqqaqqu7u6qqmImqqqqqqYh4iIiJmpiHiIiHiIiIiIiIiIiIiIiIiIiInMqZiHmZmaqs66qpe6upu6qpmYh5mZmZmZmZiImZmZmZmqq7u6qZmZvMupms3cy5ndypma3d3d293KmZrd3d3dzduqve3u3dw=","assets/image-cache/d30a6cfb3a2ab54f3830.jpg":"u6qqq7qqqpq7ze7t3e7bq87t3d3d3e7r3u7MmpiKvezuy4qbuqu97e7JeXvd13rt3sp5i93oeuzeuspqvtzs7M7L6py+y7zszrmtmp2JzezOt2rXnbu77N7IiNyt7r3t3uy87t7u7uzO7u7u7u7u687u7u7u7u7svu7u7u7u7co=","assets/image-cache/d37240b1b070f9171854.jpg":"eIiIiIiIiIh4iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJiIiIiIiImpmYeIiIiIiJqqqIiIiIiIiImYiIiIiIiIiamIiIiIiIiImYiIiIiIiIiJiIiIiIiIiYmIiIiIiImZmpiIeId3iZmZmHd3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/d398e98dce4c4eed8ec2.jpg":"iIibmZmYiIiIiJyqmZiIiIiInJupmIiIiYibvLmYiIiJiZu8yZiIiJmJm7y5mIiIiImbzLmIiIiImZzMuIiIiIiZm8y5iIiIiJmazLmYiIiIiZq7uqiIiIiJq7u6qIiIiImru7u4iIiIiJq7u6iIiIiImru7qoiIiIiqu7y7iIg=","assets/image-cache/d3af95762bbd925ccd8b.jpg":"vO7e7uvLuZzN7u7u7c2qvO7u7u7N7u7r7u7u7t7t7uzu7u7u7e7u7u7u7u7u7urd7u7u7u7u6rzu7u7u7u7ty+7u7u7u7u7t7u7u7u7q7u3u7u7u7tnu7e7u7u7rqu7u7u7u7u2t7u7rnu7u7u7u7u7u7u7u7u7u7u7u3u7u7u4=","assets/image-cache/d3d64adcc1b08e9ac1bb.jpg":"ze7u7u7tzbrL7L7u7u7rqru7ze7tuZq7qrm767q4ibu8rpnriKqIiq3Nhnh4nLp3zbmJm5eM14jbmLu6qoqpmbqay7y7q7q6uavLy8vLu76avbmbvM7u7qusmZu77smqvKqKqb2qqpm7mZq+63eZmsupq+7uqJqay7qrvdrLqqo=","assets/image-cache/d583c17fffb22e8c651c.jpg":"7uvO7qre7u7u7bzeyr7e7u7e3M25nMzenZm829uquqzsiqq8yrvKmsqO2au8u5m8yr7YvM3KqqzbzMi9vO7t3tu8qcy77e7uzLyKzKzu7u7sq3rMre7u7u3He8293u3u7rerzb3t7u7u7srNve3u7u7u7M2+7eze7u7u7c7u7u4=","assets/image-cache/d60f4aefaf89213619b6.jpg":"QyM0WqmZmapRNUaKqLurq4MEeIqr3cmbmHd3qazM3O6Jiqq5rM3e7omJqImZru7udoMzOZju7u7MhprZru7u7u7s7umuzu7u3aqK6Z7tze3tanfpnu3u7LhWmqibqs7syXaJuJur3MuHeIeYiXfEuK1FaoiCMVWEzu53WIMyN1Y=","assets/image-cache/d674f94e49a5c6e9b0e8.jpg":"7t3d3d3d3d7t3MzMzMzMzd3MzMzMzMzN3MzMzMzMzM3dzMzczMzM3d3dzMzMzd3e7dzM3Mzd3d7t3d3czN3d3e3d3dzMzd3d7d3d3czc3d7u3d3dzM3d3e7d3dzMzN3e7t3d3czd3d7u3d3d3d3d3u7u7t3d3d3e7u7u7u7u7u4=","assets/image-cache/d67ff8dfad9fe4f0601d.jpg":"iIiImZmIiHeYeIm6qruYiJiIiIuqu6iYmYh3d4vMypmZmYeLvM3Licvbrd3d3buZzMzczLvJiam7urzdy6ubqty6q93LzMzKvcu7zqvNzMm8u6aezty8uMuol87u2ZmYqsvM7c3qh3d3m8zM3bqXd4i9y7u6mHhnqby7upmZiIg=","assets/image-cache/d73b441a298ca10367bd.jpg":"u7q8ypiIiIi6mZmtqrqIiMuYid7u7qiZmIiZ7u7smqqIi+7u7u2qmYiu7u7u3d6piI7m3u7bzJmIdnvu7uzLmZl2bu7u6pmZh2Vt7u7JmZmXZpnu7GeZmbuspr7pdmmqu853fNyprMzbzJiN7tzu7t3M3N7u7u7u7u7u7u7u7u4=","assets/image-cache/d7f1f62620a497024739.jpg":"dmZmZmd3d2hlVVVVVWZmZ1VVVVdVVWZnZWVUWGVWZmd2ZVVXdoVoV3ZlVndmdVZXZVVVd2ZVVVZlRERWZ2VFV2VEREREVERXZVREVFVEREZlVEREREREVmVVRERFRFZXdVVERVVlVVZlVVVVVWVVV3VVVVZVVVVXhmZmZmZmZmc=","assets/image-cache/d91b15b213889959cd20.jpg":"iIiZmZiIiIiIiImZqZmIiKqqqqqpmZiIzc3Ly7qqmYi8zMzLuqqpiJq7zMy7qqmIiau83dzLupqImbzd3Mu7qpmZmsu6u7uqmqqpmauru7uru6maq7vN7cvMzLzu7u7u3e7u7u7u7u7e3u7u7u7u7s7O7u7u7u7uzuve7u7t7u4=","assets/image-cache/d9cb3a7a8a2f6911fa16.jpg":"MRAAAAAAABEyEAABAAABEkIQABIhEREiUyEQABJCIiN2UzIjIlUzNJh4dmdVZ2h4y6uZiIiszKncuph2Z3iIiLuaqZiId3Znupu6mYh4dmeYmYiIiHd3Z5mJh3mHdniImYmYiHiHd4maiImYeHiHeJh4iZiIeIiImHeHiHd5iIk=","assets/image-cache/dacbf8f2c4a27f4526ab.jpg":"u97dy6q97N673ty7u87szMze27u73uzMur7u7u7u7cy6zszMzN3uzKrOzMzMze67qs7MvLzM7ryqzsy7zMzuzLvezMu7vO7Mze7My7u77szu7t3MzM3uzO7u7d3d3u7M7u7tzd3u7szu7u7d3e7uzO7u7szb7u7M7u7u7u7u7u4=","assets/image-cache/db8e3bddf5891fc59056.jpg":"u8qZqaqqqru6qZmpmamZq8uauqu7yqmrzLqrvc3cyYvcuqy6rLqZi8y6q7yrupmazcqtmrypmavezM3py7iJvd3d3Oms6aqc3c7u7e3pmqvczOzNvKqrqsve7t7u7LurqZiIvbqqqqqpmZi8qZmaqqmZmaq5mZmauqqqqru7u7s=","assets/image-cache/dc8f97bba348c1d8c5a4.jpg":"h1Zldmd2d3hUIiNEMkI0VmRENr7tgyRWVDSO7u7rI0VUVM7u7u6TNmRG7u7u7pJWZEje7u7uQkZkOO7u7u4zNlRH7u7u5ERHZGju7u7kRFeHaM7u7rZFR4h3ju7ad2VWh5d6mnZYdniGd3m6hliHaIhpmreEVWd5mYqql4VnZ3k=","assets/image-cache/dccaae846638a644bed9.jpg":"ZVZFVmQ1ZjZlNVRGZmRlJGZGVVRWd3QkZmZ3ZnZVQzVmd2eHZ3h3ZmZmZ2ZlZjVVVTRUQyEBEBFTRVVWVUVkVWVVZlZWZkREZUVVVVZlMzNlRERERVUzElQzREREIQIwQyRFRUQxAAJUNFVEVTIAFGRDVVVURDNGd1VmdnZlZnk=","assets/image-cache/de6701e734c5bd2edd0d.jpg":"u6mru5iImquHeIiHeHeIi4iHeId4mqmah3d3d3iImZqHeId4iZiJq5maqZmYmZmrqZq6mamJibupmaqZqXiZupqYmYiauqmaqYiYmZmqqYmqmZiZqruXiJiIiairy7iIh4iZiIvMqoiId5iIisyqqZmIuaipzLmpqZrMzLrMy7s=","assets/image-cache/dea56f1bb03048d4573f.jpg":"iIh3d3d3iIiIh3d3d3d4iId3d3d3d3iId3d3d3d3iYh3d3d3d3iaiHd3h4iJmZiId3iImZmZd4h3d5mZmZh3iHd5iZmZp3eId3qqmZmXd4h3ibupead3eHeKiqp5qHd4d5h4qnmph3h5l3eamamYiGqYiJmZmYiIeIiIiHd3d3c=","assets/image-cache/ded903dfc3012d14d442.jpg":"vLu7u7qqqrur3Lu7u7qru7zMu7u7u6u8zdu7u6qqq8y7u7u7qqqrzbu7q7zMyqvNzLuru7vu3N3Mu7ut7e7u3d3My7zd7u3cvc3dy83u7cy827qr3O7uzM3MurzN3u7MzMy83N3d7czMzM3cze3dzM3MzM3MzMy7u7u8zcu7u7s=","assets/image-cache/dedc85361cb4b3cf0cfb.jpg":"ipqrqZmZmZiKuqu8uqzd2oqqqqqplpmoiqqZiaqYirmLuoeJqpmZuoqpqombqZiIipianc2pmIiKmIiKp6qYmJqqmHeHnamWm7uXh5i6qZeKqHeIl5mquYl3h4moqrvKrHmXu6nbu7m7rLirmqvMuazMyZqqu7zJmqu7u7qqu7k=","assets/image-cache/df2be122f3d099a9b3d0.jpg":"qaqqqqqqqryYmZmZmZmZq5iYmau6qZmbmIic7typmauYiK7u7tmIm5iJzu7u2ZmbmIne7u7pmauoie7u7smZq6iJnO7siZmbqImq7u2pqpqpmanO7LqpmqmpmYvpmqqbqamZqsmqqpupmZmZqqqqm6mZqZmZqqqbuqu7uqq7u7w=","assets/image-cache/e0115bb10fdcdca40f8f.jpg":"u73czMu7u7y7qZy7mLu7zLyu7qmaqqu73d7s7cmpmru+7u3u7cm9q7u77u7snO6pmaru7u7N6YqXud7u7urcu97s7u7u7qiKvu7u7tzu6auYnu7u3u3u3Jis7u3u7u7tl73u6omMu7uZ3ezXd5q7vLyqnbmpvMzLuqqqnt3N3Ls=","assets/image-cache/e059ed6f52fdce2571f1.jpg":"3u7dzN7u7t3e7tzd3e7u7t7u7bvLzu7u3u7tzO7O7u7M7uzL3uzt3d3t7Mve683N7u7u283svd7u7u7u3u7e7svN7u3e7t7t7d3e7N7uvt7u7u7u3u7Nze7u7t3u7t3t7u2ru87u7Mzu7u7uy+7ey+7u7e7s3N3c3d7dzMzN7u0=","assets/image-cache/e07ed5bfc201b8212595.jpg":"d3d3h4eIiHd4qHiIiId3d3iId3h3d3d3iZiHh4eId3eZmIiHd3d3d5mZh4h4d3d2mZmHeHd3d2aZmZd3d3d3d3iZl3d4dmd4Z3eHiIl2eKp3d3d4upiaqniId3iqmruamqiHeJl3qZmKl3d3iXeYiXh3d3eId4iIeId3d3d3d3c=","assets/image-cache/e1e20429ea9da2466cf1.jpg":"d3d3d3d3d3d3d4vJd3d3d3d3jdp3d3d3d3u8y7h3d3d3e6qquXd3d3d7qqq6d3d3d326qrt3d3d3fLqqund3d3d8qpmad3d3d3mqmpmZh3d3eYqqqqqsd3d6eeqpmI2Hd3p4t5d3e4d3d3e3d3d7d3d3d6d3d3l3d3d3h3d3d3c=","assets/image-cache/e1f3a57a97be13641f30.jpg":"q8zMurzuzMuqu7zMvN3Ny6q83Lu8zO7cq8u96rze7tyr25ztzs3u3Kq6vK7uvM7drdyqnNq6zNy7yoea2Kes3MuHZohUZ2vLyFVmZlVXWdu6ZlVVVWVZzLuXVFZ3ZWnMyqmYmZqHaty7mbqampqb3Muqmpuqmqzcy7uru7yrq9s=","assets/image-cache/e234419c3e904bebb6fa.jpg":"qqqpmZmJmqmZmZmZiJqaqbqpqrupmpqpqaqrqry6mqmsqrqpq7qaqau6u7q7qqqqqqqry7qquqqam8q7urq6qqqaq7vJubqqqqqru8mpqaqZmqq8uZqqqqmZmru4icqqmZmZq6iImaq6qqqbuZmZq8zKmZmZmZmZ3ciZiJmaqqk=","assets/image-cache/e252de13e7d620625c3b.jpg":"vLy6q8zMzN26yqmLzMzd7amsuZrKurvdqqzuzcmIiJq7vd3d2Wd3iNzays3Fd2Z43qrOyrmYZmjpiru9vqirnOl4uZu7u+2sqHeaiKu7zc2GdVqZmIzN3YeGi5mHi77Nl3e6mnmpm9yYd5h7iZdYmqeIhZt2hWeLuqunq7iYmaw=","assets/image-cache/e27e58f472487937fc14.jpg":"qXd3d2VEN4iKhmZmVEM0aIl2ZmZndFZ3iIaHZmeHdoeIhodWeIdnZ4iYdmZ4dmZmh3h2ZmZlZmWYiYdmZmd3dqmIp2Znd3d3upiId3h3d3e7qYiYeIiIh7upmamJiImZurqqmYiIiJq7u6qpmZqZqsy7q8upmpqqy7maqqvLu5k=","assets/image-cache/e3020fe2c833264319ab.jpg":"ze7ovc3uvMze7uqLzOy93d7u7qisy9zdvu7u2+7K7ey+7u7u7svt7s7u3u7u3u7u3u3d7u7O7u7e7e3O7u7u7d7u7u7u7u7s3u7u7u7u7uze7u7u7u7u7N7u7t7e7u7d3u7u3d7u7s7u7u7czu7u3e7u7d3u7u7sze7u7u7u7ts=","assets/image-cache/e3bf7d9ee8033a6c8f2c.jpg":"qYmInuntiIuGd4zu7u5lWYd4eOjOp3ZYqomM7I28d3mXd27Ot43JeZd4bs3uveppmHZ57u7s6mqGVZze7ezreXZnurzczOuJh2rL3bus7GmGfKu7urvaaXapyry7y9x5d7ecvKvMu6qLh2unaLdViod2V2VWeGZomYiImIiImZs=","assets/image-cache/e3e2fbc34d682150fe00.jpg":"d3d3d3d3ZmZ3yZmZh3d3dne6mpmXd3d3d5l3eYd3d3d3eXd6h3d3d3d5d3qXd3d3d3iqvd26l3d3ebzu7u7rd3d5h3mamIh3d3l3eJh3iHd3eHd4iHeXd3eHd3eHd6d3d3d3d4d3iHd3d3d3h3d3d3d3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/e4f1480f973de8770522.jpg":"y7qpqZiaqquomIh4ZnZ3iZiIh3h3dVaJiIiHZnd3eHiHiIZVVldmaIeHZFRGVGd4h4hkZFVWdlZ2ZkM1d4dEd2RjRERWZWdVdWNEV3Z3eGd3iIiHh3iZmoeJiJiId4mKd4eJiIiIiIp2iIiIiJmZmoeIiIiImYmJmZqZmZmZmao=","assets/image-cache/e52f38d66ce2f6d3ecb0.jpg":"d3d3d3d3d3d3d3d3d3d3d3d3iXd3d3d3d3eJd3d3d3d4mIh3d3d3d3iYiId3d3d3d4iIiIiHd3d3eIiIiId3d3d4iIiZiHd3d3eIiZmIh3d3d3iIiIiHd3d3iIiYiHd3d3eIiJmIl3d3d4iImZmXd3d3iIiJiId3d3d3d3d3d3c=","assets/image-cache/e5c1cd0c6f4e182fb834.jpg":"d4h3iId3d3eHeIiIiHd3d4iIiIiId3d3iIeIiYd3d3eIiIeHh3d3d4iHZpqIl3d3d4d3d4iHd3d3eHd3eGZ3d3d3d3d3dnd3d3d4d3d3Znd3eIh2d3dmZ3d3iGd3d4Znd3d3ZmZ4h2Z3d3Z2Znd2Znd3dnd2ZnZmd3d3d3d2d2Y=","assets/image-cache/e66be05532e14047c6f9.jpg":"q7us2pmYiIiYh37riHd2Zoh2ruuId2VVdmauxpd3Z3dURGsjZEMAADQ0VndVEAAAVWeJm6YSAhNmd4d3dDIjNDR3d3ZWVVRFQ2d3ZXZ3ZmZ3d4d4YhSHh4iIh3QnZVVmiJh3VqyDVGdliHdpiHVWhzWHZ5h1eIeHVXeJmYiIiHc=","assets/image-cache/ea6c4c217d25026b95c2.jpg":"d3h3eWZ3d3d3d3dnZ3d3d3d3dmZmd3d3d3d3Z3Znd3d3dnd3dmd3d3d3d6l3d3d3d3d3d3d3d3d3Z3Znd3d3d4dmdmd3eHd3h3Z3Z2Znd3eHd3Z3ZmZ3d3iHdmZmZ3h3eKmampiZqnd3iruqqpmHd3eLu7qqqod3d7q7u7u6qXc=","assets/image-cache/eb3c0c27b4398765dad5.jpg":"l3d3d3iId3iIiGZVZnZneIiZqpqIeJmZl4ic3d3bm8yHiYvN3du83Zqbqs3e7t3du7qrvM3e7t26qbrMzN7dzLq6qrzcy7nLmamLu6yZqb2Zqquamqmqq6mZuqmZqaqamImaqaqpqYmpmZqqqqmKmZmIiJmZmpqaqZmZmqqru6o=","assets/image-cache/eb7852f3ef7027a96bed.jpg":"iId3d3iIiZmIiIiIh3d4iYiImZmId3iIiIiZmZiIiIiImZmZmYiIiYmZmYmYiImYiJmZiImIiIiImZiIiZiIiIiJiIiYiImIiImJiIiIiIiIiZmJmImYiIiImJmIiIiIiIiYiIiIiIiIiJiIiIiZiIiIiIiIiZiIiIiIiIiJiYg=","assets/image-cache/ec2be878e572de89703a.jpg":"RERTNDM1RTUzM2MjMjdURVVUdEVERVVWVneFdVVWVWZmd5Z4dmdlZ2Z2hmV3VWZ4ZneFZmqIZniZeXh4d6qjZ8mpmry6qqiJqruru7mImqqpqpq5nViLqpaqmGaYVXu6Zpq4dYlniqmGmcupqZmoeGZnqqqpmImYdmWamZiIeJk=","assets/image-cache/ec56c13eb19152738f7d.jpg":"iId3iJh3d3eId53u7tp4d4eL7u7u7sh3eM7u7u7u64eK7u7u7u7ul43u7u7u7u7Ynu7u7u7u7uie7u7u7u7u6J7u7u7u7u7oje7u7u7u7ueM3u7u7u7ut4ne7u7u7u6HeK7d3d3u6nd3id3d3d2Xd3d3ir3cqHd3d3d3d3d3d3c=","assets/image-cache/ed074806d9ab3590d4de.jpg":"iKmZmJmIdlSZmJiJmIh1QpmZmImZh2E1mJqqmZmJh3iZmKuZmZmYmYiImqqZmYiriJqomYm4ebqHi6iZmHd6unZ8yJqYZ3qpVWnbu7l3eJllZoyKyXd4mWZUeqi7u7qZd3eIh3q6qYiIiHZViqqpiaqpiHm6u6qZqYiYibu7u5k=","assets/image-cache/ed124cfac72659ac5f4b.jpg":"d3d3eYd3d3d3d3fN6Xd3d3d3eO7Ld3d3d3d63uuHd3d3d3vu7cd3d3d3fO7e7Jd3d3d93O7u6Hd3d43O7u7sd3d3jt7ezu13d3et7u7O7Yd3qt3u7d7rd4nd7O7s3emHnMzu7czt67ie7e3d3e7s24re7u7u7u3KiIirzN3LqYg=","assets/image-cache/edda451479dda70ccaf0.jpg":"qay7vLu7u8u7uru6qpm8yaqs3e7brHdlmqzd7u7dureavd27rd3My6u82piK3cuXrMu5uZu8upiLu7y7qsy7uqzd7by6zLvMmby5qrqYmaqZmamqvKmImJmImprL2pmIiImZmrupmYiIqZmZqZiZiZqaqqqqmYmqu7zd7d7e3d0=","assets/image-cache/eea3a5738496d2373516.jpg":"d3d3d3d3d3d3d3d3d3d3d3d4mZqql3d3ee7u7u7u63d43u7u7u7up3e67u7u7u6Xd7npmZqofZd3yed3eMmuh3fI67u86p6Hd7jnd3fHfod4uOd3d7d+h3mo53d3qH2Heojnd3d3fJd3eed3d3d6p3d6x3d3d3ind3mHd3d3d3c=","assets/image-cache/ef1cd92563ca8e5ce76a.jpg":"IRESESIhAAAyMyM0QhEBADI0REemMhEQRmRHarp0MyFphoh5u6UzMmaXuYeoyUQzdoibl5qnZER2ZnuWeYplVId2aIqZqoZll3d4mruruXaHd4mqusy7pRAleqqs3KiFNHeJq92oh2VlRVaamYdmVFVVVmZmZUREM0VVVVRVVEQ=","assets/image-cache/f00bbf9aa40e571a1573.jpg":"FABL0AArfJIEEUzAMiucohYofuPrJ2ZCBkh907s3roIXUVzCeYq+shhxImHu7ty0Kqze1O7u7uXsne6+7u7u5+1HuO7u7u7ny3mqrN7u7ueqt4iYnu7u6LzHiIiO7u7o7sZnd3zu7uq8pmd2eOy5zImXd3Z42YiJh3dWZneId3g=","assets/image-cache/f02c46ad1cbbc8cae4e8.jpg":"d3d3d3d3eIh3d3eIiIiIiHd3iImpiIiId3iIiaqIiIh3d3eJqoiIiHd3d4qqiIiId3d3mqmIiIh3d4maqZiIiHd4mZqqqYiId4mZmqqpiId3iZmaqqqId3eJmaqqqpd3eIqqqqqqmHd4ipq9u6mZh4iLu73Mu7qYiJq7vLu7u6k=","assets/image-cache/f1a05d0fcfaf23354abf.jpg":"2qq7u8vLmZmZmrvMy+ypuqmqu8u77tvcqavMvMzdvNypq768zMzMu5mZrr7u3LzOmZmszu7LzM2ZmZrO7u3czJqZmr7u7MvMmaqavu7u3O2pqaqr7u7u7ZmZqpvu7t7rmJmt7e7u7uuZms3c3O7u7pmt3dy83u6+qr3M3d7e7u4=","assets/image-cache/f1ebc039a5d86c4a8288.jpg":"q5qpmqqZmZmrqaqqqqqquay7u6upmZqpq5mYqqqZmrmrqpqaqqqqurqrq6mqq6q6qqq7q7zNu8qqmrzNu7vcuquLu87t7d2qqq3u7t7u7tqr3u7u7u7u6ru+7u7u7u7qru7u7Zmt7uqu7u7u2rvu6q7u7u7t7s3avu7uvtuquro=","assets/image-cache/f259b10cea6be475c55a.jpg":"mZmph4rbqImZmImInruXmZiZiajdq8ybmZiMqKuqy7uJqa25rMu7vLuruom+zMqqmqu6qpu6q6isvLvai9yru6y7m8t5zbm7vZuqp2mKmKibmpmaeYiIl5qamruJiZmIq5m7mpmazKuqmaqamrybvaqpvLuqu6u7zMzczMzLu8s=","assets/image-cache/f25e2c69be51000e6165.jpg":"d3d3d3d3d2Z3d3d3d3d3Znd3d3d3d3d2d3d3d3d3d2Z3eJmZmZmHZnd6h3unebdmd46nd3d712Z3rqd3d3vYZneOp3d2euh3d46Ha6Zo6Hd3jYdpp2jod3d7d3iHd7dmd3t3d3d3p2Z3d3d3d3Z3Znd3d3d3d3d3d3d3d3d3d3c=","assets/image-cache/f3f4d145bc20a6f9e258.jpg":"fbvs7Km5moiu7u7qmrmZqcre2+2qqpiqiK7t7smZuKuIju7smImXeYeOyr6qqXd6iJ2YjbiHd4iLzJiMqHd4d43KmYu4d3d3jNmIibd3d4eJyYiIt3h3h3epiIeoiHeHd5h6d5mZeZd3d5h3iZh6d3d3h3d3iJl3d3eId3eLuHc=","assets/image-cache/f40bf55e59fb2e1ababe.jpg":"MyI0IiIiM1VDI0MlUhM0VVQ0VEZjE1NERUVmZWM0RHRmd2dmZVZ3iHd3eHd3h4iIiHeIiIh3mIiYh3eIiHiIeIiJiHd3d5l4mZmJmIiIiHeZiZipmYd3eIiaqpmZmXeJd3iYiJiIiIh4qIiYiYeIiHq5iYmZiYmqeIiZqqqZmZk=","assets/image-cache/f573cb02ca15f6ebc495.jpg":"7t7s7e7u7uju7u7u7u7u6O7u7uzu6d7o7u7u7O7uzuju7u7N7syd6e7u7N3uy7zqzu7s3e7Lu+ne7uy93svK6d3t673erdvq7u7srM7u7uvt7u7M3u7u6e7t7uze7u7p3e7t7M3e3und7u7rvM3Nud3u7tu7upiKzN7LqqqpiIk=","assets/image-cache/f59327b12ad3863c4da8.jpg":"d2ZmVVRFVVWIh3ZlVERERYmXdmZVRERViYh3dlVDNEV4eYZVRDIjNHqXVERDMzMzmHZEVURERDV2d3ZmZENERFRmZmRVVUNFVWVWVURERHZmVVVmVVRUVmZlVUVVVTM1dmZVVVVlI0VlZmZVZmM0ZHdmZVVmZUNFZmdmaIh3Zac=","assets/image-cache/f7654e96c28f8da8a6ca.jpg":"iaqqqqmZmpqImZmJmIiZmZiJiIeIeJiZmIiIdFiIiJmYiIqFWImIqqmJiod4iYq5qZmaiIiZmsqpmpqZmpqaupmrq6qqqZmqm8uruqu6rLeavLu7urust5nM3cqWqK2nmcy7yZlZrKmZtpu7mnurmamGTMqZu6iZmZmbupu7qqo=","assets/image-cache/fce0de20789f9f1dd18f.jpg":"usrO29upzLq53Ky73KncutntzKzNqe7Lye27rZu57pvK27y7mrnriuyqvLuaqc2avKq8u5up3suKmbvbu6vM6nmavNu3nd3qh6rO7ZrN7up3u87prM7u3Xi7zey9zd3d7Kq67tve3O7u7Lq63u3b7e7u7e3ezN3d7u7u7u67zcw=","assets/image-cache/fcfa1fdd20bd69b63f2b.jpg":"zMu8zMzM3e3Lu7u7vLvM3cu8y76sy8zdzMy7h5zMzM28u+yHe8vMzaqrynd7zMzNqJmpdmjMzM2oiJd3d4zMzZiId3d3eLzNl3d3d2dne7yHd3d2dneKq4d3d3d2d3iah3d3dmZnd3iHd3dnZ2d3eIeHd3d2d3d4qZiIiIiIiIk=","assets/image-cache/fd027f51731eebc3e896.jpg":"d3eIeHd4iHeId4hmdmaKh3Z3doh2ZmaHd2eIiHZ5hod3Z4iIdXh1Z3dnd3dld3Znd2eIeHV4dmd3Z4d4dXh2Z3dniIh1eIZnd2eIiHV4hmdmd3d4dnd2Z2dniIiGiId3d3eIiIZ4h3eIeIiIh3iId4h4iIiHiId3h4iIiIeIh4g=","assets/image-cache/fe5cf437ab4e954f9bfc.jpg":"y7uruqqqqquZmZqpmZmZmaqZqrqZmZmZqqqrupmZmZmqq6q6qpmZmrqrurqrqqmau7u7uru7u6q6u7u6q7y7q7q7rbqrurqrqbmeuqqaqZq6qp2qqpqamZqqnbqqqpmoiambu6qaiZiYqZqqqpqamamqqrqrqpmay8vLu7y7zMw=","assets/image-cache/fefc8bd3165f966b87a4.jpg":"7u7u7u7u7u7u7u7u7u7u7t7u7u7u3t7u7u7u7u7czu7u7N7u7uze7u7bzu7ZW73u7rmbdSKbu+7uqYkiI2ru7u6pmSNlTb7u7qmaabt8qe7uVZ26q7ju7u6Xm+qZt97u7req7Hbude7uiHrOhdu07u7qqe7u7u7u7u7u7u7u7u4="};

;
// orsay-studio.js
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
    ['course','五步细读','从观看到对照','沿着五个问题读画。'],
    ['thermal','冷暖','寻找冷暖交界','用红、蓝两通道的差值标出偏暖和偏冷的区域。小点取自数字缩略图，灰色与中性的区域留空。颜色感受还会随周围的颜色改变。'],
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
    const sample=window.ORSAY_TEMPERATURE?.[imageUrl(item,1700)];
    panel.innerHTML=`<div class="studyCaption">观察实验 · 只作用于当前图像</div>
      <div class="studyModes">${modes.map(([key,label])=>(key==='palette'&&!palette||key==='thermal'&&!sample)?'':`<button type="button" data-mode="${key}">${label}</button>`).join('')}</div>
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
      }else if(key==='thermal'){
        const blocks=Array.from(atob(sample),v=>[v.charCodeAt(0)>>4,v.charCodeAt(0)&15]).flat();
        tools.innerHTML='<label>只看明显的色差<input type="range" min="1" max="7" value="4"></label><p>橙点偏红　·　蓝点偏蓝</p>';
        const slider=tools.querySelector('input');
        slider.oninput=()=>{
          const dots=blocks.map((v,i)=>Math.abs(v-7)<+slider.value?'':'<circle cx="'+(i%16+.5)+'" cy="'+(Math.floor(i/16)+.5)+'" r=".125" fill-opacity=".84" fill="'+(v>7?'#ff712e':'#4cbbff')+'" stroke="white" stroke-width=".03"/>');
          layer.innerHTML='<svg viewBox="0 0 16 16" preserveAspectRatio="none">'+dots.join('')+'</svg>';
        };
        slider.oninput();
      }else if(key==='course'){
        const steps=[
          ['画面里有什么',item.short||item.question],
          [item.focus?.label||'目光落在哪里',item.focus?.note||item.question],
          [item.chapters?.[1]?.title||'艺术家做了什么选择',item.chapters?.[1]?.text||item.question],
          [item.chapters?.[2]?.title||'放回它的时代',item.chapters?.[2]?.text||item.short],
          ['再看一眼',document.querySelector('#acrossTime p')?.textContent||study?.[1]||item.question]
        ];
        tools.innerHTML='<div class="read-steps">'+steps.map((_,i)=>'<button>0'+(i+1)+'</button>').join('')+'</div>';
        const marks=[...tools.querySelectorAll('button')];
        const show=i=>{
          marks.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)));
          panel.querySelector('h3').textContent=steps[i][0];
          panel.querySelector('p').textContent=steps[i][1]||item.title;
          const focus=item.focus;
          layer.innerHTML=i===1&&focus?'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="'+Number(focus.x)+'" cy="'+Number(focus.y)+'" rx="9" ry="9" fill="none" stroke="#fff6bb" stroke-width=".6"/></svg>':'';
          if(i===2&&study)layer.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+study[2]+'"/></svg>';
          tools.querySelector('.pair-study')?.remove();
          const pair=document.querySelector('#acrossTime .pair-study');
          if(i===4&&pair)tools.append(pair.cloneNode(true));
        };
        marks.forEach((b,i)=>b.onclick=()=>show(i));show(0);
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

;
// orsay-viewport.js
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
  rail.append(meta,document.getElementById("openAmbience"),about,document.getElementById('route'));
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

;
// orsay-life.js
// The original world remains the collision plane. The glass, overhead fixtures,
// moving shadows and the near rail use a continuous horizontal coordinate.
(()=>{
  const sky=document.createElement('canvas'),paint=sky.getContext('2d');
  sky.id='lifeLayer';sky.setAttribute('aria-hidden','true');scene.insertBefore(sky,sceneImages);
  const weather=document.createElement('label');
  weather.innerHTML='窗外<select id="season"><option value="clear">晴朗</option><option value="rain">巴黎雨天</option><option value="snow">冬日飘雪</option></select>';
  $('ambience').querySelector('label').after(weather);
  const plate=$('season');
  let lastKey='',looking='',since=0;
  const rect=(x,y,w,h,c)=>{paint.fillStyle=c;paint.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
  const triangle=(c,...a)=>{paint.fillStyle=c;paint.beginPath();for(let i=0;i<a.length;i+=2)paint.lineTo(a[i],a[i+1]);paint.fill()};
  const hall=/^(groundEntrance|groundAisle|terrace\d+|wing|rodin|middleWing|middleSouthWing|westMiddleWing|tower\d|lille[12]|seine[12]|terrace5)$/;
  function skyLine(origin,span,t,z){
    const open=hall.test(z),field=z==='main'||z==='west28'||z==='room5'||z==='room6'||z==='room39';
    if(!open&&!field)return;
    const night=scene.dataset.light==='night',rain=plate.value==='rain',snow=plate.value==='snow';
    const cap=z==='terrace5'?218:z==='groundAisle'||z==='groundEntrance'?131:field?75:98;
    paint.save();paint.beginPath();paint.rect(0,0,span,cap);paint.clip();
    const offset=Math.round(origin*.56);
    if(rain||snow)rect(0,0,span,cap,rain?'#224f7954':'#e1f1ff4a');
    if((open||z==='main')&&!night){
      for(let j=-1;j<10;j++){
        const x=j*226-(offset-t*3)%226;
        rect(x,23,99,3,'#fffde341');rect(x+12,19,61,4,'#fffde331');
        rect(x+105,36,110,3,'#fffde34a');
      }
      for(let i=0;i<4;i++){
        const x=(span+130)-((offset*.32+t*20+i*31)%(span+150)),y=29+i%3*10+Math.sin(t+i)*6;
        for(let j=0;j<5;j++)rect(x+3*j,y-Math.abs(2-j)*(1+Math.sin(t*3+i)),3,2,'#26384aab');
      }
    }
    if(rain||snow)for(let i=0;i<span/4;i++){
      const x=(i*137+.5*Math.sin(i)*55-offset-t*(rain?67:15))%(span+16);
      const y=(i*73+t*(rain?234:28+i%16))%(cap+18);
      const u=x<0?x+span+16:x;
      if(snow)rect(u+Math.sin(t+i)*9,y,3,3,'#fffff1db');
      else{rect(u,y,1,6,'#e8f1ff9c');rect(u-2,y+6,2,6,'#e8f1ff8a')}
    }
    paint.restore();
  }
  function depth(origin,span,station){
    const near=Math.round(origin*1.14);
    const brass=station?'#b79458':'#ae8c59',dark=station?'#233337':'#372924';
    const pitch=station?473:586;
    for(let x=-(near%pitch);x<span+pitch;x+=pitch){
      const u=x+28;
      // Cut through the top of a steel arch or the lower lip of a canopy.
      if(station){
        triangle('#18282bce',u-93,0,u+93,0,u+60,9,u+33,25,u+13,49,u-14,49,u-30,27,u-59,10);
        rect(u-15,0,30,44,dark);rect(u-11,0,5,43,'#867453');
        for(let j=0;j<3;j++)rect(u+5,6+j*13,4,4,brass);
        rect(u-18,43,36,5,brass);rect(u-15,48,30,5,dark);
      }else{
        rect(u-36,0,72,8,dark);rect(u-25,8,50,4,brass);rect(u-16,12,32,6,dark);
      }
      // Near corners only. Keep all doorways, controls and labels clear.
      if(station){
        triangle('#141c205c',u-110,620,u-60,599,u+25,599,u+49,620);
        rect(u-53,604,119,16,dark);rect(u-52,604,116,3,brass);
        rect(u-44,599,99,5,'#605443');rect(u-44,598,99,2,'#ccad71');
      }
    }
  }
  function footprint(x,y,origin,dim){
    const bright=Math.max(0,Math.cos((origin+x+y*.42)*Math.PI/144));
    const drift=Math.round(Math.sin((origin+x)/197)*15);
    const opacity=dim?.3:.18+bright*.14;
    paint.save();paint.globalAlpha=opacity;
    triangle('#151326',x-15,y,x+15,y,x+drift+13,y+9,x+drift+19,y+21,x+drift-2,y+27,x+drift-21,y+18);
    paint.restore();
    visitorLayer.style.filter='brightness('+(dim?.94+bright*.12:.89+bright*.26).toFixed(2)+')';
  }
  function paintLife(t){
    const still=reduceAmbientMotion?.matches,z=player.zone,chain=window.ORSAY_CONTINUOUS_ROOMS;
    const scale=Math.max(.01,scene.clientHeight/H),span=scene.clientWidth/scale;
    const origin=chain?.active()?chain.offset()+camera:camera;
    if(!span||!isFinite(span))return;
    const x=player.x+parseFloat(canvas.style.left||0)/scale;
    const y=415+(player.y-281)*205/339+17*studyScale;
    const seconds=still?0:Math.floor(t/65)*.065;
    const key=[origin,seconds,z,span,plate.value,x,y,scene.dataset.light,!!liftRide,!!stairWalk,!!cachinBendWalk].join('|');
    if(key!==lastKey){
      lastKey=key;
      if(sky.width!==Math.ceil(span)){sky.width=Math.ceil(span);sky.height=H}
      paint.clearRect(0,0,sky.width,H);
      if(!stairWalk&&!liftRide&&!cachinBendWalk){
        skyLine(origin,span,seconds,z);
        depth(origin,span,hall.test(z));
        if(!visitorLayer.hidden)footprint(x,y,origin,scene.dataset.light==='night');
      }
    }
    const id=keys.size||stairWalk||liftRide||cachinBendWalk||window.ORSAY_GUIDE?.moving?'':resolveInteraction()?.work?.id||'';
    if(id!==looking){looking=id;since=t}
    const quiet=!!id&&t-since>2000;
    if(scene.classList.contains('contemplating')!==quiet)scene.classList.toggle('contemplating',quiet);
  }
  // One red beret follows a circuit with pauses at the same works every lap.
  // Adjacent rooms use the same clock, including during split-screen captures.
  const itinerary=[
    ['groundEntrance',401,525],['groundAisle',2630,2240],['groundAisle',1950,1480],
    ['core0',650,510],['core5',507,709],['west28',78,228],['west29',180,306],
    ['west30',246,419],['west32',269,575],['main',1230,1580],['main',2540,2860]
  ];
  function encounter(zone,time,pixel,viewerX,still){
    const s=still?0:time/1000,stage=Math.floor(s/17)%itinerary.length;
    const [room,a,b]=itinerary[stage];
    const draw=(x,y,appearance,facing,moving,extra={})=>window.ORSAY_PEOPLE.draw({
      x,y,appearance,facing,scale:studyScale*.94,step:moving?'walk':0,...extra
    },pixel,pigmentShade);
    if(room===zone){
      const second=s%17;
      const run=Math.min(Math.abs(b-a)/53,10);
      const pos=Math.min(1,second/run),x=Math.round(a+(b-a)*pos);
      const reading=second>run+3&&second<run+7;
      const y=477-Math.round(14*Math.max(0,1-Math.abs(x-viewerX)/87));
      draw(x,y,'beret',pos<1?(b>a?'right':'left'):reading?'down':'up',pos<1,{leaflet:reading,bow:reading?2:0});
    }
    if(['core0','core2','core3','core4','core5','coreC0','coreC2','coreD2','coreD5'].includes(zone)){
      const center=zone.startsWith('coreC')?300:zone.startsWith('coreD')?500:430;
      const tick=s%19;
      const sidestep=Math.min(1,Math.max(0,(tick-7)/1.65))-Math.min(1,Math.max(0,(tick-13)/1.65));
      draw(center+116+Math.round(sidestep*70),458,'guest7',sidestep===0?'up':sidestep===1?'down':tick<13?'right':'left',sidestep>0&&sidestep<1,{leaflet:tick>9&&tick<12});
    }
    if(zone==='main'){
      const time=s%20,photo=time>6&&time<10,x=2730+Math.round(Math.max(0,Math.min(1,time/4,(20-time)/4))*110);
      draw(x,467,'guest10',time<4?'right':time>16?'left':'up',time<4||time>16);
      if(photo){
        pixel(x+11,427,11,19,'#20303d');pixel(x+13,429,7,12,'#a2c1c8');pixel(x+14,441,7,5,'#e4ae80');
      }
    }
  }
  window.ORSAY_LIFE={paint:paintLife,encounter,quiet:()=>scene.classList.contains('contemplating')};
})();

;
// orsay-time.js
// Time walks are local studies. Only the existing guide can bring the visitor
// to an anchor. Motion in the historical layer never writes a modern checkpoint.
(()=>{
  const rail=document.querySelector('.room-rail');
  if(!rail)return;
  const places=[
    ['orsayNaveArchitecture','中央雕塑通道','0 层','大厅的穹顶下，列车曾经开进巴黎。'],
    ['room28ClockArchitecture','28 厅钟窗','5 层','从钟针后面望向塞纳河。'],
    ['campanaClockArchitecture','Café Campana 钟窗','5 层','在餐桌与行李之间寻找时间的刻度。']
  ];
  const periods=[
    ['1900','万国博览会','奥赛站启用。建筑师维克多·拉卢把金属骨架藏在石立面后。','电力牵引让列车能驶进封闭的大厅。这里将地下站台和上层候车空间画在同一幅剖面中。','旅客和行李分走不同的路线。斜坡、升降设备把街面和地下站台接起来。'],
    ['1930s','干线时代的尾声','站台的长度没有变，列车却越来越长。这座车站快要追不上铁路的变化了。','1939 年起，奥赛站主要服务近郊列车。眼前的车厢描绘的是转变前的年代。','从拥挤的站台看回大钟。旅客曾在这里等候开往法国西南部的列车。'],
    ['1986','美术馆开馆','车站变成美术馆。保留下来的大跨度穹顶，与新加入的低矮石墙之间，留出了两种尺度。','盖·奥伦蒂负责内部设计。分隔展厅的墙体也让雕塑有了安静的背景。','过去，时刻表催促旅客离开。如今，长椅邀请人们留下来。画面中雕塑的选择和摆位为示意。']
  ];
  const clocks=[
    ['这扇钟窗属于临河的立面。站内另有一座装饰华丽的金色大钟。','从钟后望出去，罗马数字是反向的。街上的人看到的才是正面。','1900 年开站。眼前的高处视线是对建筑的想象，旅客通常从下方进入。'],
    ['塞纳河沿岸的屋顶，像一把标尺，让人感觉到这面钟有多大。','站台在地下，街面以上的钟却是全城可见的时间标志。','想象一下，赶车的人抬头看钟，与我们站在钟背后看巴黎，视线正好相反。'],
    ['站房改建后，原来的时间装置成为观看城市的取景框。','请留意钟针划过天空的位置。玻璃的亮度让细窄的铁件也很醒目。','这里以开馆初期的材料和展具作空间推演。今天的餐厅布置没有被倒推到 1986 年。']
  ];
  const sources='<a href="https://www.musee-orsay.fr/en/node/283773" target="_blank" rel="noopener">奥赛馆史 ↗</a>　<a href="https://artsandculture.google.com/story/LgWBxC6S6xQA8A?hl=fr" target="_blank" rel="noopener">馆方影像档案 ↗</a>';
  const button=document.createElement('button');
  button.id='openTime';button.className='era-tool';button.title='时光漫游';button.setAttribute('aria-label','时光漫游');
  button.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 5v7l5 2M2 5l3-3m14 0 3 3"/></svg><span>时光</span>';
  rail.insertBefore(button,$('openAmbience'));
  const box=document.createElement('dialog');box.id='timeWalk';box.setAttribute('aria-label','时光漫游');
  document.body.append(box);
  let anchor=0,era=0,hero,art,view,frame,lastFrame,elapsed=0,step=0,place,station;
  const held=new Set(),width=2220;
  const close='<button class="era-close" aria-label="返回今天" data-now>×</button>';
  function menu(){
    if(stairWalk||liftRide||cachinBendWalk||pendingVisitResume){notify('请先回到展厅地面，再开启时光漫游。');return}
    keys.clear();box.className='era-menu';
    box.innerHTML=close+'<div class="era-ticket"><small>PARIS　 /　 GARE D’ORSAY</small><h2>时光漫游</h2><p>从所在展厅步行到一处旧站遗迹，再拨动时间。</p></div>'+
      places.map(([id,name,floor,text],i)=>'<button class="time-place" data-place="'+i+'"><small>'+floor+'</small><span><b>'+name+'</b><em>'+text+'</em></span><strong>'+(here(i)?'进入':'走去')+' →</strong></button>').join('')+
      '<footer>1900　/　1930 年代　/　1986　/　今天<br>历史画面为局部艺术复原。'+sources+'</footer>';
    box.showModal();
  }
  const here=i=>i===0?player.zone==='groundAisle':i===1?player.zone==='west28':player.zone==='main'&&player.x>=ROOM37_END;
  function arrive(i){
    if(!here(i))return;
    anchor=i;keys.clear();held.clear();elapsed=step=0;
    hero={x:width/2,y:497,facing:'up'};
    box.className='era-walk';
    box.innerHTML='<header><div><small>ORSAY　 /　 '+places[i][2]+'</small><h2>'+places[i][1]+'</h2></div><nav>'+periods.map(([year],k)=>'<button data-era="'+k+'">'+year+'</button>').join('')+'<button data-now>今天 ↗</button></nav></header>'+
      '<canvas id="past" aria-label="历史空间，可用方向键或 WASD 行走" tabindex="0"></canvas>'+
      '<div class="era-caption"><div><strong></strong><p></p></div><div class="era-pad">'+['left','up','down','right'].map((d,j)=>'<button data-dir="'+d+'" aria-label="'+['向左','向上','向下','向右'][j]+'">'+'←↑↓→'[j]+'</button>').join('')+'</div></div>'+
      '<footer>局部复原 · 站台层高、人物与陈列为推演。选择今天回到原位。　'+sources+'</footer>';
    art=$('past');view=art.getContext('2d');view.imageSmoothingEnabled=false;
    if(!box.open)box.showModal();
    for(const b of box.querySelectorAll('[data-dir]')){
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.dir)};
      b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>held.delete(b.dataset.dir);
    }
    change(0);lastFrame=performance.now();frame=requestAnimationFrame(run);
  }
  function change(num){
    era=num;place=-1;held.clear();
    box.dataset.period=num;
    box.querySelectorAll('[data-era]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.era===era)));
    art.focus({preventScroll:true});draw();
  }
  button.onclick=menu;
  box.onclick=e=>{
    const b=e.target.closest('button');
    if(e.target===box||b?.hasAttribute('data-now'))return box.close();
    if(!b)return;
    if(b.hasAttribute('data-era'))return change(+b.dataset.era);
    if(b.hasAttribute('data-place')){
      const i=+b.dataset.place;
      if(here(i))arrive(i);
      else{box.close();window.ORSAY_GUIDE.walkTo(places[i][0],()=>arrive(i))}
    }
  };
  box.onclose=()=>{if(box.open)return;cancelAnimationFrame(frame);held.clear();art=null;keys.clear();if(!window.ORSAY_GUIDE.moving)focusWalkingSurface()};
  const dir=e=>movementKeyMap[e.key];
  for(const type of ['keydown','keyup'])box.addEventListener(type,e=>{
    e.stopPropagation();if(!art||!dir(e))return;
    e.preventDefault();if(type==='keydown')held.add(dir(e));else held.delete(dir(e));
  });
  window.addEventListener('blur',()=>held.clear());
  function run(now){
    if(!box.open||!art)return;
    const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;
    const dx=held.has('right')-held.has('left'),dy=held.has('down')-held.has('up');
    if(dx||dy)hero.facing=dx?(dx>0?'right':'left'):(dy>0?'down':'up');
    const speed=dt*walkSpeed*226/(Math.hypot(dx,dy)||1);
    const x=Math.min(width-65,Math.max(65,hero.x+dx*speed)),y=Math.min(557,Math.max(461,hero.y+dy*speed*.56));
    const travel=Math.hypot(x-hero.x,y-hero.y);
    step=travel?(step+travel/36)%1:0;hero.x=x;hero.y=y;
    if(!reduceAmbientMotion?.matches)elapsed+=dt;
    if(travel||!reduceAmbientMotion?.matches||art.clientWidth!==station||era===2&&elapsed===0)draw();
    window.ORSAY_AMBIENCE?.past?.(era,anchor,now,travel);
    frame=requestAnimationFrame(run);
  }
  // The cutaway uses the same 620-unit height and actor scale as today's walk.
  const ink='#252932',ivory='#faebbd',gold='#d9a554';
  function rect(x,y,w,h,c){view.fillStyle=c;view.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function grad(y,h,...colors){
    const g=view.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
  }
  function path(points,c,line=0){
    view.beginPath();for(let k=0;k<points.length;k+=2)view.lineTo(points[k],points[k+1]);
    if(line){view.lineWidth=line;view.strokeStyle=c;view.stroke()}else{view.fillStyle=c;view.fill()}
  }
  function disk(x,y,r,c,stroke=0){
    view.beginPath();view.arc(x,y,r,0,Math.PI*2);
    if(stroke){view.strokeStyle=c;view.lineWidth=stroke;view.stroke()}else{view.fillStyle=c;view.fill()}
  }
  function halo(x,y,r,c){
    const g=view.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'#ffc55b00');rect(x-r,y-r,r*2,r*2,g);
  }
  function clock(x,y,r,glass){
    view.save();view.translate(x,y);view.scale(r/100,r/100);
    const metal=glass?'#202a32':'#916130';
    if(!glass){
      disk(0,0,114,'#4e3b2c');disk(0,0,109,gold);disk(0,0,102,ivory);
      for(let i=0;i<32;i++){view.rotate(Math.PI/16);disk(0,-106,3,'#ffe7ad')}
    }else view.scale(-1,1);
    for(const [size,weight] of [[100,5],[95,1],[75,2],[71,1],[11,3]])disk(0,0,size,metal,weight);
    const nums='XII I II III IV V VI VII VIII IX X XI'.split(' ');
    view.fillStyle=metal;view.font='bold 13px Georgia';view.textAlign='center';
    for(let i=0;i<60;i++){
      if(!(i%5)){view.fillText(nums[i/5],0,-80);rect(-1,-100,2,6,metal)}
      rect(-.65,-74,1.3,3,metal);view.rotate(Math.PI/30);
    }
    for(const [a,len,w] of [[-.91,46,5],[1.14,69,3],[elapsed*.105,68,.9]]){
      view.save();view.rotate(a);rect(-w/2,-len,w,len+17,metal);
      if(w>1)path([-w,-len+8,0,-len-5,w,-len+8,0,-len+18],metal);view.restore();
    }
    disk(0,0,5,metal);disk(0,0,2,gold);view.restore();
  }
  function paris(cam){
    const sky=[['#709ea8','#fff3bb'],['#9d707d','#ffbd75'],['#48779d','#f4e3ce']][era];
    rect(0,0,2400,450,grad(0,360,...sky));
    halo(410-cam*.1,154,165,'#fff8c5da');disk(410-cam*.1,154,31,'#fff6c7');
    for(let j=0;j<24;j++){
      const x=j*127-cam*.2-110+elapsed*1.5%120;
      rect(x,55+(j%4)*22,57+(j%5)*12,4,'#fff5ca57');
      rect(x+14,51+(j%4)*22,29,5,'#fff5ca42');
    }
    for(let i=0;i<40;i++){
      const x=i*64-cam*.4-(anchor===2?161:0),h=53+((i*17)%61),y=322-h;
      rect(x,y,62,h,'#9b8f82');path([x,y,x+10,y-22,x+54,y-22,x+62,y],'#4f5c6a');
      rect(x+14,y-31,6,19,'#886753');rect(x,y+2,62,4,'#e8d0aa');
      for(let n=0;n<4;n++)for(let k=0;k<3;k++)rect(x+6+n*14,y+11+k*16,7,11,(i+n+k)%5?'#525d60':'#f3c576');
    }
    if(anchor===2){
      const u=868-cam*.4-21;
      for(const dx of [-38,0,38]){
        const y=dx?203:180;rect(u+dx-19,y,38,88,'#d0bfa3');
        disk(u+dx,y,19,'#ddd2b6');rect(u+dx-2,y-32,4,15,ink);
        for(let n=-1;n<=1;n++)rect(u+dx+n*9-2,y+6,4,16,'#716e65');
      }
    }
    rect(0,310,2400,140,grad(310,130,'#94a8a2','#325969'));
    for(let i=0;i<90;i++)rect((i*431+elapsed*8)%2350-cam*.1,318+i*17%79,13+i%43,2,'#fbe7b763');
  }
  function clockRoom(cam){
    paris(cam);
    view.save();view.translate(-cam,0);
    for(const u of [170,638,1110,1582,2050]){
      const r=u===1110?213:189;
      for(let a=-3;a<=3;a++)rect(u+64*a-1,0,4,429,'#4b4842aa');
      for(let y=37;y<420;y+=95)rect(u-236,y,472,4,'#41464a99');
      if(u===1110)clock(u,203,r,true);
      else{
        rect(u-r,0,r*2,45,'#353536');
        for(let x=u-r;x<u+r;x+=14)rect(x,0,5,47,'#514641');
        rect(u-r,337,r*2,88,'#202932');
        for(let x=u-r;x<u+r;x+=22)rect(x,339,2,80,'#886844');
        rect(u-r,332,r*2,9,gold);
      }
      for(const x of [u-237,u+208]){
        rect(x,0,36,434,grad(0,440,'#1c2535','#604c42','#252c36'));
        rect(x+4,0,3,420,'#b79a68');rect(x+28,0,4,429,ink);
        for(let i=0;i<10;i++)disk(x+18,i*42+9,2,'#aa8c59');
      }
    }
    const accent=anchor===1?'#b38552':'#609189';
    for(let x=245;x<2200;x+=423){
      if(Math.abs(x-1110)<165)continue;
      rect(x,0,2,96,ink);halo(x,110,85,'#ffcd6494');disk(x,106,15,ivory);rect(x-17,95,35,6,accent);
    }
    view.restore();
  }
  function train(x,paint,band){
    for(let i=0;i<5;i++){
      const u=x+i*443;
      if(era===1&&!i){
        path([u-98,379,u-95,327,u-68,285,u-26,261,u+30,261,u+30,393,u-86,393],'#1a4149');
        path([u-86,327,u-63,291,u-27,273,u-8,273,u-8,327],'#eca56c');
        rect(u-92,340,95,10,'#ffdfa0');rect(u-96,356,98,3,gold);
        halo(u-83,373,55,'#ffb952be');disk(u-83,373,9,ivory);
      }
      rect(u,285,448,130,ink);
      path([u,284,u+16,260,u+404,260,u+430,281,u+430,392,u,392],paint);
      rect(u+12,263,391,6,'#929388');rect(u+3,276,421,5,'#142122');
      rect(u,286,430,58,band);rect(u,349,430,2,gold);rect(u,383,430,3,gold);
      for(let j=0;j<9;j++){
        const v=u+11+j*46;
        rect(v,291,37,47,'#1c2a30');rect(v+3,294,31,40,grad(294,40,'#a77748','#ffe39c'));
        rect(v+3,301,31,3,'#835e3a');
        if((i+j)%3){disk(v+19,317,6,'#493b31');rect(v+10,323,19,11,'#483d37')}
        path([v+3,295,v+18,295,v+4,319],'#fff6c65a');
        if(!j||j===8){rect(v-3,344,2,41,ink);rect(v+39,344,2,41,ink);rect(v+5,351,9,2,gold)}
        else rect(v+3,360,31,15,'#11181b32');
      }
      for(const a of [48,87,336,375]){disk(u+a,403,15,ink);disk(u+a,403,8,'#796950')}
      if(!i){halo(u+6,365,37,'#ffda80a6');disk(u+6,365,5,ivory)}
    }
  }
  function hall(cam){
    const opening=era===2;
    const steel=['#385455','#384653','#454337'][era],light=['#a0d3ce','#d99975','#c4d1db'][era];
    rect(0,0,2400,420,grad(0,430,light,'#fff0ba','#887357'));
    view.save();view.translate(-cam*.69,0);
    for(let x=-175;x<3100;x+=304){
      rect(x,0,301,230,'#fff4d025');
      for(let k=0;k<15;k++)rect(x+20*k,0,2,230,'#47534e69');
      for(let k=0;k<6;k++)rect(x,8+k*31,304,3,'#364a4e73');
      for(const [r,w,c] of [[154,19,steel],[149,4,'#b89b68'],[138,3,steel]]){
        view.beginPath();view.arc(x+152,220,r,Math.PI,Math.PI*2);view.strokeStyle=c;view.lineWidth=w;view.stroke();
      }
      rect(x-10,213,21,142,steel);rect(x-17,204,35,13,'#92744c');
      for(let j=0;j<10;j++){
        const a=(j+.5)*Math.PI/10;
        path([x+152+Math.cos(a)*139,220-Math.sin(a)*139,x+152+Math.cos(a)*151,220-Math.sin(a)*151],gold,3);
      }
      rect(x,222,304,18,steel);rect(x,226,304,3,'#c4a16c');
    }
    if(!opening){
      rect(0,232,2800,193,grad(233,192,'#655c4e','#1a2425'));
      const shift=reduceAmbientMotion?.matches?0:Math.max(0,elapsed%30-4)**1.6*16;
      train((era===1?595:470)-shift,era?'#224454':'#25473d',era?'#ceaa6f':'#6f4831');
    }
    view.restore();
    view.save();view.translate(-cam,0);
    const brass=era===1?'#c38a4b':'#ab8a57';
    for(let x=-90;x<width+100;x+=400){
      rect(x-32,0,64,39,steel);
      for(const d of [-1,1]){
        path([x,106,x+d*110,0,x+d*152,0,x,137],steel);
        path([x,116,x+d*120,0],brass,3);
      }
      rect(x-13,0,27,420,steel);rect(x-11,0,5,416,'#afab86');rect(x+4,0,6,416,'#172935');
      for(const y of [95,116,263,371,395]){
        rect(x-20,y,41,9,ink);rect(x-20,y,41,3,gold);
      }
      for(const d of [-1,1]){
        const u=x+d*85;rect(u,0,2,153,ink);disk(u,153,12,ivory);
        rect(u-7,135,15,8,brass);halo(u,154,62,'#ffcd5d88');
      }
    }
    if(opening){
      for(let x=-90;x<2240;x+=400){
        rect(x,197,400,231,'#d1bb96');rect(x-3,191,405,12,'#f7e3bb');rect(x,203,400,8,'#7c654f');
        for(let i=0;i<6;i++){
          rect(x,218+i*35,399,2,'#a58d7666');
          for(let j=0;j<4;j++)rect(x+j*99+(i%2)*47,218+i*35,1,35,'#8d755761');
        }
        for(let i=0;i<13;i++){rect(x+7+i*30,204,14,14,'#b99976');rect(x+7+i*30,204,11,10,'#efdebc')}
        rect(x+128,242,143,176,'#5c5147');rect(x+141,253,118,165,grad(253,155,'#3c3737','#897865','#daaf78'));
        for(let i=0;i<4;i++)rect(x+141,385+i*8,118,3,'#655143');
      }
    }else{
      rect(0,382,width,7,'#1a2f36');rect(0,381,width,2,brass);
      for(let x=0;x<width;x+=17)rect(x,389,4,32,steel);
      for(let x=0;x<width;x+=41)rect(x,411,39,6,'#94774b');
    }
    rect(0,30,width,14,steel);rect(0,43,width,3,brass);
    clock(1110,116,74,false);
    for(const x of [510,910,1310,1710]){
      rect(x-76,39,3,41,steel);rect(x+73,39,3,41,steel);
      rect(x-101,78,202,45,ink);rect(x-98,81,196,39,brass);rect(x-96,83,192,35,steel);
      view.font='bold 17px Georgia';view.textAlign='center';view.fillStyle=ivory;
      view.fillText(opening?'MUSÉE D’ORSAY':era?'PARIS   •   ORSAY':'P. O.    /    PARIS',x,107);
    }
    view.restore();
  }
  function luggage(x,y,c){
    rect(x+16,y-34,20,8,ink);rect(x+19,y-31,14,6,ivory);rect(x-2,y-27,58,29,'#342a27');
    rect(x,y-25,54,25,c);rect(x,y-19,54,2,'#5c412b');rect(x,y-25,54,2,'#d6a96a');
    for(const k of [8,42]){rect(x+k,y-25,4,25,'#57362b');rect(x+k-1,y-18,6,4,gold)}
  }
  function person(x,y,profile,facing,walking,scale=1.95,coat){
    window.ORSAY_PEOPLE.draw({x,y,scale,appearance:profile,facing,coat,step:walking},
      (a,b,w,h,c)=>rect(a,b,w,h,c),pigmentShade);
  }
  const statues=['completion-15413','pomponPolarBear','completion-16015','review-15564'];
  function draw(){
    station=art.clientWidth;
    const span=Math.round(Math.min(1540,Math.max(505,station*620/Math.max(1,art.clientHeight))));
    if(art.width!==Math.ceil(span/1.55)){art.width=Math.ceil(span/1.55);art.height=400}
    view.setTransform(art.width/span,0,0,400/620,0,0);view.imageSmoothingEnabled=false;
    const cam=Math.round(Math.max(0,Math.min(width-span,hero.x-span*.5)));
    if(anchor)clockRoom(cam);else hall(cam);
    view.save();view.translate(-cam,0);
    rect(0,419,width,201,grad(419,201,era===2?'#dfc7a4':'#bc956e','#815c47','#483735'));
    for(let j=0;j<7;j++){
      const y=423+17*j+j*j*2;
      rect(0,y,width,2,'#42323072');rect(0,y+2,width,2,'#f9d79766');
      for(let x=j%2*63;x<width;x+=126)rect(x,y,2,19+4*j,'#46373573');
    }
    for(let x=0;x<width+350;x+=278)
      path([x,421,x+88,421,x-59,620,x-173,620],'#ffe5a93b');
    if(era<2){
      if(era===1){
        for(const x of [415,797,1380,1750]){
          rect(x-21,439,152,5,'#34272688');
          for(const d of [-5,98])rect(x+d,396,8,44,ink);
          for(const y of [375,386,397,417]){rect(x-14,y,131,10,'#713e2b');rect(x-12,y,127,3,'#d6a165')}
        }
      }
      for(const x of era===1?[588,1610]:[228,665,1215,1855]){
        rect(x-19,440,135,7,'#18161f5a');luggage(x,438,'#91442d');luggage(x+55,438,'#596345');
        luggage(x+21,409,'#be8042');
      }
    }else{
      for(const [j,x] of [348,859,1363,1865].entries()){
        rect(x-69,437,159,8,'#493c344f');rect(x-63,387,126,52,'#a4967e');rect(x-62,390,113,45,'#d8cdb9');
        rect(x-68,382,136,8,'#f7eddb');rect(x-66,433,133,6,'#65584b');
        if(!anchor)window.ORSAY_GALLERY_DISPLAY.drawStudy(view,statues[j],x,383);
        else{rect(x-60,326,120,56,'#93b1ac64');rect(x-60,324,120,3,ink);for(const dx of [-60,57])rect(x+dx,324,3,58,ink);rect(x-33,369,66,11,'#775843');rect(x-29,366,59,6,ivory)}
      }
    }
    for(let i=0;i<9;i++){
      const x=115+i*241+Math.round(73*Math.sin(elapsed*.52+i*1.7)),dir=Math.cos(elapsed*.52+i*1.7)>0?'right':'left';
      const y=426+i%3*11;
      person(x,y,era===2?'guest'+i:i%2?'railLady':'railMan',dir,reduceAmbientMotion?.matches?0:'walk',1.76,[ink,'#873e32','#415b54','#684a39'][i%4]);
      if(era<2&&i%3===0)luggage(x-23,y+28,'#996236');
    }
    person(hero.x,hero.y,'player',hero.facing,step?{phase:step}:0,studyScale,'#466861');
    view.restore();
    for(let i=0;i<7;i++){
      const x=Math.round(104+i*427-cam*1.11);
      rect(x-49,598,135,22,ink);rect(x-46,594,130,6,'#bd9364');
      if(!era){luggage(x-18,594,'#68452c');luggage(x+34,594,'#925133')}
      else{rect(x-39,566,6,32,ink);rect(x+65,566,6,32,ink);rect(x-46,564,127,9,'#3b3030');rect(x-46,564,127,3,gold)}
    }
    const section=hero.x<815?0:hero.x<1410?1:2;
    if(place!==section){
      place=section;box.querySelector('.era-caption strong').textContent='0'+(place+1)+'　/　'+periods[era][1];
      box.querySelector('.era-caption p').textContent=anchor?clocks[era][place]:periods[era][2+place];
    }
  }
  window.ORSAY_TIME={paused:()=>box.open};
})();

;
// orsay-album.js
// Private, browser-local album. The visit clock pauses while the page is hidden
// or the album is open. History never changes the museum's navigation state.
(()=>{
  const rail=document.querySelector('.room-rail');
  if(!rail)return;
  const store=orsayStorageKey('orsay-album-3'),stops=new Map(window.ORSAY_STOPS.map(s=>[s.id,s]));
  const known=id=>visitGuideIndex.has(id),lookup=id=>visitGuideIndex.get(id);
  const blank=()=>({date:Date.now(),seconds:0,route:[],seen:[],duration:{},marks:[],trail:[]});
  let data=blank(),saved=true;
  try{
    const d=JSON.parse(localStorage.getItem(store));
    if(d&&Array.isArray(d.seen)&&Array.isArray(d.route)&&Array.isArray(d.marks)&&Array.isArray(d.trail)){
      data={...blank(),...d,seen:d.seen.filter(known),marks:d.marks.filter(known),route:d.route.filter(x=>visitZones.has(x))};
    }
  }catch{saved=false}
  const opener=document.createElement('button');opener.className='era-tool';opener.id='openAlbum';
  opener.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 3h16v18H4zM8 3v18m4-18v9l2.5-2 2.5 2V3"/></svg><span>我的奥赛</span>';
  opener.title='我的奥赛';opener.setAttribute('aria-label','我的奥赛');rail.insertBefore(opener,$('openTime'));
  const album=document.createElement('dialog');album.id='memoryBook';album.setAttribute('aria-label','我的奥赛');document.body.append(album);
  const save=document.createElement('button');save.type='button';save.id='starPiece';save.className='folio-button';
  $('viewerEyebrow').after(save);
  const memory=document.createElement('div');memory.id='acrossTime';$('shortGuide').after(memory);
  let watching=null,clock=performance.now(),timer=0,lastSample=0,portal=null,medium=null;
  function account(){
    const now=performance.now(),dt=Math.max(0,Math.min(5,(now-clock)/1000));clock=now;
    if(document.hidden||album.open||pendingVisitResume)return;
    if(window.ORSAY_TIME?.paused())return;
    data.seconds+=dt;
    if(watching)data.duration[watching]=(data.duration[watching]||0)+dt;
  }
  function persist(){
    clearTimeout(timer);timer=0;
    try{localStorage.setItem(store,JSON.stringify(data));saved=true}catch{saved=false}
  }
  function changed(){if(!timer)timer=setTimeout(persist,400)}
  setInterval(()=>{account();if(!document.hidden&&(data.route.length||watching))persist()},4000);
  window.addEventListener('pagehide',()=>{account();persist()});
  document.addEventListener('visibilitychange',()=>{clock=performance.now();persist()});
  function record(id){
    if(!visitZones.has(id)||mapInTransit()||pendingVisitResume)return;
    const moved=data.route.at(-1)!==id;
    if(moved){data.route.push(id);if(data.route.length>3000)data.route.shift();changed()}
    const t=performance.now();
    if(!moved&&t-lastSample<240)return;
    lastSample=t;
    const marker=$(currentLocalMapId)?.querySelector('.map-player');
    if(!marker)return;
    const x=Math.round(+marker.getAttribute('cx')),y=Math.round(+marker.getAttribute('cy'));
    const last=data.trail.at(-1);
    if(moved||!last||last[0]!==currentLocalMapId||Math.hypot(x-last[1],y-last[2])>2){
      data.trail.push([currentLocalMapId,x,y,id]);
      if(data.trail.length>6000)data.trail.splice(0,500);
    }
  }
  const pairs=[
    ['milletGleaners','monet1873poppies','两块田野里，人的腰背告诉你什么？米勒让三次弯腰占满近景。莫奈把散步的人分置在坡顶与坡底，眼睛跟着他们下坡。把人物挡住，劳动与闲暇的区别还剩多少？'],
    ['monet1873poppies','monetMagpie1869','把花田的红点换成雪地里那只黑鸟。两幅画都把很小的色块放进大片相近的颜色里，试着找出它们各自留住目光的位置。'],
    ['monet1873poppies','monet1886','同样是草地和伞，比较两幅画的地平线。你是在看人走过风景，还是仰头看风穿过衣裙？'],
    ['night','monet1874bridge','沿水面从下往上找。梵高把灯光一段段竖起来，莫奈笔下的桥与水纹却在横向延伸。你的目光分别在哪里停住？'],
    ['night','bedroom','把河岸与地板并排看。一个人怎样用蓝色和倾斜的线，画出一座开阔的城市与一间狭窄的屋子？'],
    ['self1889','fritillaries','花瓶与自画像都有活跃的背景。试着只看物体与背景相接的一圈。笔触在哪些地方顺着轮廓走，又在哪里穿过去？'],
    ['degas1876cafe','manetBalcony','咖啡桌边和阳台栏杆都在你与人物之间划了一道界线。哪一幅让你觉得能走进去，哪一幅让你停在外面？'],
    ['courbetWounded','milletGleaners','从低垂的脸移向闭着眼的脸。辨认不出目光时，你依靠肩、手还是身体的重量来理解他们的处境？'],
    ['seuratCircus1891','signac1893','先贴近看色点，再退到看得见整幅的位置。同样用小笔触排列色彩，为什么一幅显得飞快，另一幅却安静？'],
    ['pomponPolarBear','completion-15413','只看轮廓。沿着白熊的背走一遍，再沿坐像弯折的身体走一遍。圆滑的外缘如何让你感到重量和速度？']
  ];
  const author=w=>w.artist||(['night','self1889','bedroom','fritillaries','church','eugene','siesta'].includes(w.id)?'文森特·梵高':'');
  const palette=w=>window.ORSAY_PALETTES[imageUrl(w,1700)]||[];
  const title=id=>lookup(id)?.title||'';
  const thumb=id=>imageUrl(lookup(id),640);
  const name=id=>walkZoneLabel(id)||id;
  const closeNote=()=>{memory.hidden=true;memory.replaceChildren()};
  function showPair(w){
    closeNote();
    const earlier=data.seen.filter(id=>id!==w.id&&thumb(id)).reverse();
    const across=earlier.filter(id=>stops.get(id)?.area!==stops.get(w.id)?.area);
    const other=earlier.find(id=>pairs.some(([a,b])=>a===id&&b===w.id||b===id&&a===w.id))||
      across.find(id=>author(w)&&author(lookup(id))===author(w))||across[0];
    if(!other||!imageUrl(w,640))return;
    const old=lookup(other);
    const link=pairs.find(([a,b])=>a===other&&b===w.id||b===other&&a===w.id);
    const text=link?.[2]||(author(w)&&author(w)===author(old)?
      '同一位艺术家，两次不同的选择。把两张图缩到一样大，先比较视线的高低，再找最亮的部分。':
      '回想《'+old.title+'》中你先看到的地方。再看眼前这件作品，试试从'+(w.focus?.label||'最亮处')+'移开目光，哪一个细节把你带了回来？');
    memory.hidden=false;
    memory.innerHTML='<details><summary>沿途对看　·　'+mapHtml(old.title)+'</summary><div class="pair-study"></div><p>'+mapHtml(text)+'</p></details>';
    for(const work of [old,w]){
      const f=document.createElement('figure'),img=new Image(),caption=document.createElement('figcaption');
      img.src=imageUrl(work,640);img.alt=work.title;
      caption.textContent=[work.title,work.year].filter(Boolean).join(' · ');f.append(img,caption);memory.querySelector('div').append(f);
    }
    if(link)memory.querySelector('details').open=true;
  }
  function refreshHeart(){
    const on=data.marks.includes(watching);
    save.textContent=on?'♥ 已收藏':'♡ 收藏';save.setAttribute('aria-pressed',String(on));
  }
  function toggle(id){
    if(!id)return;
    if(data.marks.includes(id))data.marks=data.marks.filter(x=>x!==id);
    else data.marks.unshift(id);
    persist();refreshHeart();
  }
  save.onclick=()=>toggle(watching);
  function begin(item){
    account();watching=null;portal=null;closeNote();
    if(!window.ORSAY_COLLECTION_UI.isArtwork(item)&&!window.ORSAY_PALETTES[imageUrl(item,1700)]){save.hidden=true;return}
    watching=item.id;
    if(!known(watching)){watching=null;save.hidden=true;return}
    const image=scenicImages.get(item.id);
    if(image&&!image.hidden&&image.isConnected&&image.naturalWidth){
      const r=image.getBoundingClientRect(),s=scene.getBoundingClientRect();
      if(r.width&&r.right>s.left&&r.left<s.right&&r.top<s.bottom&&r.bottom>s.top)portal={rect:r,url:image.src};
    }
    save.hidden=false;refreshHeart();showPair(item);
    data.seen=data.seen.filter(id=>id!==item.id);data.seen.push(item.id);
    changed();
  }
  function flight(reverse){
    if(!portal||reduceAmbientMotion?.matches||!$('viewerImage').naturalWidth)return;
    const r=portal.rect,b=$('viewerImage').getBoundingClientRect();
    if(!b.width||!b.height)return;
    const i=new Image();i.src=portal.url;i.className='flight-image';i.alt='';
    Object.assign(i.style,{left:b.x+'px',top:b.y+'px',width:b.width+'px',height:b.height+'px'});
    document.body.append(i);
    const move='translate('+(r.x-b.x+(r.width-b.width)/2)+'px,'+(r.y-b.y+(r.height-b.height)/2)+'px) scale('+Math.min(r.width/b.width,r.height/b.height)+')';
    const anim=i.animate([{transform:move,opacity:.95},{transform:'none',opacity:1}],{duration:reverse?245:365,easing:'cubic-bezier(.2,.76,.19,1)',direction:reverse?'reverse':'normal'});
    anim.onfinish=anim.oncancel=()=>i.remove();
  }
  function opened(item){
    if(!portal)return;
    const mark=portal;
    $('viewerImage').decode().then(()=>requestAnimationFrame(()=>{if(portal===mark&&watching===item.id)flight(false)})).catch(()=>{});
  }
  function leaving(){account();flight(true);watching=null;portal=null;persist()}
  const fmt=s=>s>=60?Math.floor(s/60)+' 分 '+Math.floor(s%60)+' 秒':Math.floor(s)+' 秒';
  const favorites=()=>[...data.seen].sort((a,b)=>(data.duration[b]||0)-(data.duration[a]||0));
  const colors=['#253950','#586e6b','#dca662','#e5c796','#ffefcb'];
  const date=()=>new Date(data.date).toLocaleDateString('zh-CN');
  function routeMap(){
    const maps=$('albumMaps');
    const segments=[];
    for(const [id,x,y,area] of data.trail){
      const svg=$(id);
      if(!svg?.matches('svg.route-map')||!visitZones.has(area)||![x,y].every(Number.isFinite))continue;
      const level=evidence.zones[area].level;
      if(segments.at(-1)?.id!==id||segments.at(-1).level!==level)segments.push({id,level,points:[]});
      segments.at(-1).points.push([x,y]);
    }
    const unique=[...new Set(segments.map(a=>a.id+'|'+a.level))];
    for(const key of unique){
      const [id,level]=key.split('|');
      const svg=$(id).cloneNode(true);svg.removeAttribute('hidden');svg.removeAttribute('id');
      svg.querySelectorAll('.map-player,.map-player-halo,script').forEach(el=>el.remove());
      svg.querySelectorAll('*').forEach(el=>{for(const a of ['tabindex','id','role','data-map-target','filter'])el.removeAttribute(a)});
      for(const seg of segments.filter(s=>s.id+'|'+s.level===key)){
        const add=(tag,attrs)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);svg.append(el)};
        add('polyline',{points:seg.points.join(' '),stroke:'#cb4729','stroke-linejoin':'round','stroke-width':2.1,fill:'none'});
        for(const pt of [seg.points[0],seg.points.at(-1)])add('circle',{cx:pt[0],cy:pt[1],r:3,fill:'#cb4729',stroke:'#fff9d0'});
      }
      const f=document.createElement('figure'),c=document.createElement('figcaption');
      c.textContent=level+' 层　·　'+(Object.values(museumMapAreas).find(a=>a.map===id&&String(a.level)===level)?.title||'行走区域');
      f.append(c,svg);maps.append(f);
    }
  }
  function book(){
    account();persist();keys.clear();
    const best=favorites(),works=[...new Set([...data.marks,...best])].slice(0,9);
    const artists=new Map();
    for(const id of best){const a=author(lookup(id));if(a)artists.set(a,(artists.get(a)||0)+1)}
    const frequent=[...artists].sort((a,b)=>b[1]-a[1])[0];
    album.innerHTML='<button class="era-close" aria-label="返回展厅">×</button><small>MON ORSAY　 /　 '+date()+'</small><h2>我的奥赛</h2>'+
      '<p class="folio-stats">'+fmt(data.seconds)+'　 /　 '+new Set(data.route).size+' 个区域　 /　 '+best.length+' 件作品</p>'+
      '<div class="folio-body"><aside><canvas id="souvenir" width="900" height="1200" aria-label="参观画报"></canvas><div class="album-actions"><button id="printWalk">保存画报</button><button id="shareWalk">分享</button><button id="filmWalk">15 秒短片</button></div><output id="bookStatus"></output></aside>'+
      '<section><small>01　 /　 COUPS DE CŒUR</small><h3>沿途收藏</h3>'+
      (best.length?'<p>停留最久　《'+mapHtml(title(best[0]))+'》 · '+fmt(data.duration[best[0]]||0)+(frequent?'<br>看得最多　'+mapHtml(frequent[0])+' · '+frequent[1]+' 件':'')+'</p>':'<p>在展厅里按 E 观赏，喜欢的作品可以点「♡ 收藏」。</p>')+
      '<div class="memory-grid"></div><details id="moreWorks"><summary>全部记录与收藏　'+best.length+'</summary><div></div></details></section></div>'+
      '<section class="album-route"><small>02　 /　 ITINÉRAIRE</small><h3>走过的路</h3><div class="walk-places"></div><div id="albumMaps"></div><p>按行走顺序采样，地图为分区示意。停留时长记录打开作品的时间。</p></section>'+
      '<footer>'+(saved?'仅保存在此浏览器。':'当前浏览器无法保存，记录仅在本页有效。')+'<button id="restartAlbum">另起一页</button></footer>';
    album.querySelector('.era-close').onclick=()=>album.close();
    for(const id of works){
      const f=document.createElement('figure'),im=new Image(),caption=document.createElement('figcaption');
      im.alt=title(id);im.src=thumb(id);caption.textContent=title(id);
      const love=document.createElement('button');love.textContent=data.marks.includes(id)?'♥':'♡';love.title='收藏或取消收藏《'+title(id)+'》';
      love.onclick=()=>{toggle(id);book()};
      f.append(im,caption,love);album.querySelector('.memory-grid').append(f);
    }
    for(const id of best){
      const entry=document.createElement('button');
      entry.textContent=(data.marks.includes(id)?'♥　':'♡　')+title(id)+'　·　'+fmt(data.duration[id]||0);
      entry.onclick=()=>{toggle(id);book();$('moreWorks').open=true};
      album.querySelector('#moreWorks div').append(entry);
    }
    for(const id of data.route){
      const el=document.createElement('span');el.textContent=name(id);album.querySelector('.walk-places').append(el);
    }
    routeMap();
    $('restartAlbum').onclick=()=>{
      $('restartAlbum').textContent='确认重新计时，保留收藏，清空本页足迹';
      $('restartAlbum').onclick=()=>{
        data={...blank(),marks:data.marks};lastSample=0;record(currentAtlasZoneId());persist();book();
      };
    };
    if(!album.open)album.showModal();
    poster($('souvenir'),1);
    $('printWalk').onclick=()=>picture(false);$('shareWalk').onclick=()=>picture(true);$('filmWalk').onclick=film;
  }
  // Canvas vector artwork and locally sampled colour swatches keep the export
  // readable even under file://, where drawing photos can taint the canvas.
  function poster(canvas,progress){
    const p=canvas.getContext('2d'),blue='#143daa',paper='#fff4d7',rust='#ba4b31';
    const best=favorites(),pages=[...new Set([...data.marks,...best])].slice(0,9);
    const index=Math.min(pages.length-1,Math.floor(progress*pages.length));
    const chosen=progress===1?pages[0]:pages[index],w=lookup(chosen);
    const swatches=w&&palette(w).length?palette(w):colors;
    const label=(text,x,y,font,c=blue,wide=820)=>{
      p.fillStyle=c;p.font=font;p.fillText(text,x,y,wide);
    };
    const bar=(x,y,l,h,c)=>{p.fillStyle=c;p.fillRect(x,y,l,h)};
    const disc=(x,y,r,c)=>{p.fillStyle=c;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()};
    bar(0,0,900,1200,paper);
    label('ORSAY',34,166,'900 173px Georgia');
    label('PARIS    /    '+date(),49,217,'bold 23px monospace');
    label('慢 慢 逛　　Nº  '+String(new Set(data.route).size).padStart(2,'0'),617,216,'bold 22px system-ui');
    p.save();p.beginPath();p.rect(44,250,812,574);p.clip();
    for(let i=0;i<5;i++)bar(44,250+112*i,812,127,swatches[4-i]);
    const x=558+42*Math.sin(progress*Math.PI*2);
    disc(x,482,179,'#ffcb3b');
    for(let j=0;j<14;j++){
      const u=j*87-119-Math.floor(100*progress),y=530-j%4*15;
      bar(u,y,87,235,'#193362');bar(u+21,y-28,45,52,'#193362');
      for(let i=0;i<3;i++)for(let k=0;k<3;k++)bar(u+8+25*i,y+16+38*k,9,21,(j+k+i)%2?'#ffd293':'#486087');
    }
    for(const x of [108,450,792]){
      p.beginPath();p.arc(x,467,181,Math.PI,Math.PI*2);p.strokeStyle=blue;p.lineWidth=25;p.stroke();
      for(let i=-2;i<=2;i++)bar(x+i*56,467-Math.sqrt(170*170-(i*56)**2),6,310,blue);
      bar(x-179,463,20,300,blue);bar(x+158,463,20,300,blue);
    }
    bar(38,454,837,13,blue);bar(35,701,826,123,rust);bar(30,708,851,6,'#e7955d');
    p.save();p.translate(450,440);disc(0,0,128,blue);disc(0,0,114,paper);
    for(let i=0;i<60;i++){bar(-2,-109,i%5?2:5,i%5?9:18,blue);p.rotate(Math.PI/30)}
    p.rotate(-.8);bar(-5,-62,10,68,blue);p.rotate(1.9+progress*2*Math.PI);bar(-3,-84,6,91,blue);disc(0,0,8,rust);p.restore();
    const u=progress===1?430:80+progress*744;
    window.ORSAY_PEOPLE.draw({x:u,y:723,facing:'right',step:progress===1?0:'walk',scale:4},bar,pigmentShade);
    p.restore();
    label(w?'《'+w.title+'》':'从一座车站出发',42,906,'bold 51px "Songti SC",serif');
    label(w?[author(w),w.year].filter(Boolean).join('　 /　 '):'GARE D’ORSAY　 ·　 1900',48,961,'26px system-ui');
    bar(45,998,809,2,blue);
    const trail=data.route,idx=Math.min(trail.length-1,Math.floor(progress*trail.length));
    const rooms=trail.length?progress===1?[...new Set(trail)].slice(-5):trail.slice(Math.max(0,idx-3),idx+1):[];
    label(rooms.map(name).join('　→　'),48,1054,'bold 24px system-ui',blue,800);
    label(fmt(data.seconds)+'　　'+new Set(trail).size+' 个区域　　'+best.length+' 件作品',47,1140,'bold 28px system-ui');
    for(const [i,c] of swatches.entries())bar(633+44*i,1108,42,39,c);
  }
  function download(blob,title){
    const href=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=href;a.download=title;a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
  }
  function picture(share){
    const status=$('bookStatus');
    $('souvenir').toBlob(async blob=>{
      if(!blob){status.textContent='未能生成画报，请重试。';return}
      const name='我的奥赛.png',file=new File([blob],name,{type:blob.type});
      if(share&&navigator.canShare?.({files:[file]})){
        try{await navigator.share({files:[file],title:'我的奥赛'});return}
        catch(e){if(e.name==='AbortError')return}
      }
      download(blob,name);status.textContent=share?'已下载画报，可以把图片分享给朋友。':'画报已生成。';
    });
  }
  function film(){
    const status=$('bookStatus'),b=$('filmWalk'),canvas=$('souvenir');
    if(medium){medium.cancel();return}
    if(!canvas.captureStream||!window.MediaRecorder){status.textContent='浏览器不支持短片导出，请保存画报。';return}
    const type=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    if(!type){status.textContent='当前浏览器不支持视频编码。';return}
    const stream=canvas.captureStream(24),parts=[];
    let recorder,interrupted=false,id;
    const done=()=>{
      clearInterval(id);stream.getTracks().forEach(track=>track.stop());medium=null;
      poster(canvas,1);b.textContent='15 秒短片';
      album.querySelectorAll('button:not(.era-close)').forEach(btn=>btn.disabled=false);
    };
    try{
      recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:4000000});
      recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
      recorder.onstop=()=>{
        done();if(interrupted)return;
        if(!parts.length){status.textContent='视频未能写入。';return}
        download(new Blob(parts,{type}),'我的奥赛.'+(type.includes('mp4')?'mp4':'webm'));status.textContent='短片已生成。';
      };
      recorder.onerror=()=>{interrupted=true;status.textContent='录制中断，请重试。';done()};
      recorder.start();
    }catch{status.textContent='无法启动录制。';done();return}
    medium={cancel(){interrupted=true;if(recorder.state!=='inactive')recorder.stop();status.textContent='已取消录制。'}};
    album.querySelectorAll('button:not(.era-close):not(#filmWalk)').forEach(btn=>btn.disabled=true);
    b.textContent='取消录制';const start=performance.now();
    id=setInterval(()=>{
      const t=(performance.now()-start)/1000;
      if(document.hidden){medium?.cancel();return}
      poster(canvas,Math.min(1,t/14));
      status.textContent='正在生成画报动画　'+Math.min(15,Math.ceil(t))+' / 15 秒';
      if(t>=15){clearInterval(id);if(recorder.state!=='inactive')recorder.stop()}
    },1000/24);
  }
  opener.onclick=book;
  album.onkeydown=e=>e.stopPropagation();
  album.onclose=()=>{medium?.cancel();clock=performance.now();focusWalkingSurface()};
  window.ORSAY_ALBUM={begin,opened,leaving,record,paused:()=>album.open};
})();

;
// orsay-ambience.js
// Synthesised locally. No autoplay, microphone, recording or network audio.
(() => {
  const panel=document.getElementById('ambience'),button=document.getElementById('openAmbience');
  if(!panel||!button||typeof panel.showModal!=='function')return;
  const room=document.getElementById('scene'),volume=panel.querySelector('input'),mute=panel.querySelector('#muteAmbience');
  const light=panel.querySelector('select');
  const context=window.AudioContext||window.webkitAudioContext;
  let quiet=false,ac,out,filter,bed,enabled=false,x=0,y=0,zone,phase,steps=0,next=0;
  button.onclick=()=>{keys.clear();panel.showModal()};
  panel.addEventListener('keydown',e=>e.stopPropagation());
  panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
  light.onchange=()=>{room.dataset.light=light.value};
  function level(){
    if(out)out.gain.setTargetAtTime(enabled&&!document.hidden?+volume.value/100*(quiet?.38:1):0,ac.currentTime,.04);
    mute.setAttribute('aria-pressed',String(enabled));
    mute.textContent=enabled?'静音':'开启环境音';
  }
  function init(){
    ac=new context();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);
    const noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    const source=ac.createBufferSource();source.buffer=noise;source.loop=true;
    filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=260;
    bed=ac.createGain();bed.gain.value=.06;
    source.connect(filter).connect(bed).connect(out);source.start();
  }
  function note(f,d,g,bend=1,delay=0){
    const time=ac.currentTime+delay,osc=ac.createOscillator(),env=ac.createGain();
    osc.frequency.setValueAtTime(f,time);osc.frequency.exponentialRampToValueAtTime(f*bend,time+d);
    env.gain.setValueAtTime(.0001,time);env.gain.exponentialRampToValueAtTime(g,time+.008);
    env.gain.exponentialRampToValueAtTime(.0001,time+d);
    osc.connect(env).connect(out);osc.start(time);osc.stop(time+d+.02);
  }
  if(!context){mute.disabled=true;mute.textContent='浏览器不支持环境音';volume.disabled=true}
  mute.onclick=async()=>{
    try{
      if(!ac)init();
      if(!enabled)await ac.resume();
      enabled=!enabled;level();
      if(enabled)note(523,.42,.07);
      else if(ac.state==='running')setTimeout(()=>{if(!enabled)ac.suspend()},250);
    }catch{enabled=false;level();mute.textContent='声音不可用 · 重试'}
  };
  volume.oninput=level;
  document.addEventListener('visibilitychange',level);
  function tick(t){
    if(!enabled||document.hidden||panel.open)return;
    const looking=window.ORSAY_LIFE?.quiet()||false;
    if(looking!==quiet){quiet=looking;level()}
    const z=player.zone;
    const cafe=/Cafe|cafe|Restaurant/.test(z)||z==='main'&&player.x>=ROOM37_END;
    const stone=stairWalk||/core|tower|Aisle|Entrance|terrace/i.test(z);
    if(zone===z&&!liftRide)steps+=Math.min(20,Math.hypot(x-player.x,y-player.y));
    x=player.x;y=player.y;zone=z;
    if(steps>62){
      steps%=62;note(stone?260:156,stone?.21:.13,.115,.36);
      note(stone?580:352,.085,.028,.43,.032);
    }
    if(phase!==liftRide?.phase){
      phase=liftRide?.phase;
      if(phase?.includes('到站')){note(880,.7,.09);note(660,.8,.07,1,.16)}
    }
    if(t>=next){
      next=t+1900+Math.random()*1900;
      const rain=$('season')?.value==='rain';
      filter.frequency.setTargetAtTime(rain?1100:cafe?690:stone?380:210,ac.currentTime,.6);
      if(rain)note(1250,.12,.015,.26);
      if(z==='groundAisle'&&!quiet){
        for(let i=0;i<4;i++)note(120+i*13,.23,.03,.43,.29*i);
      }
      bed.gain.setTargetAtTime(cafe?.11:stone?.073:.04,ac.currentTime,.45);
      if(cafe){note(1650,.38,.025);note(2560,.22,.014,1,.02)}
      else if(z==='west28'||z==='groundAisle')note(405,.09,.024,.45);
    }
  }
  // A single low-resolution light layer shared by both sides of a crossing.
  // Anchor it to the museum floor; leave the original art viewer untouched.
  const air=document.createElement('canvas');
  air.setAttribute('aria-hidden','true');air.id='daylight';
  room.insertBefore(air,document.getElementById('visitorLayer'));
  const paint=air.getContext('2d');
  let previous='';
  function illuminate(time){
    const mode=light.value||'day',night=mode==='night',dusk=mode==='dusk',cloud=mode==='cloud';
    const chain=window.ORSAY_CONTINUOUS_ROOMS;
    const width=sceneViewportWorldWidth();
    if(!Number.isFinite(width)||width<=0)return;
    const origin=Math.round(chain?.active()?chain.offset()+camera:camera);
    const tick=reduceAmbientMotion?.matches?0:Math.floor(time/80);
    const stamp=[tick,mode,width,origin,player.zone,!!stairWalk,!!cachinBendWalk].join('/');
    if(stamp===previous)return;
    previous=stamp;
    const size=Math.ceil(width/2);
    if(air.width!==size){air.width=size;air.height=H/2}
    paint.setTransform(size/width,0,0,.5,0,0);
    paint.clearRect(0,0,width,H);
    const span=stairWalk||cachinBendWalk?SIDE_W:navigationSceneWidth();
    const margin=chain?.active()?0:Math.max(0,(width-span)/2);
    paint.save();paint.beginPath();paint.rect(margin,0,width-2*margin,H);paint.clip();
    paint.translate(margin-origin,0);
    const seconds=tick*.08;
    const veil=paint.createLinearGradient(0,0,0,H);
    veil.addColorStop(0,night?'#071438b8':dusk?'#8e443a38':cloud?'#244b7040':'#29467a12');
    veil.addColorStop(.55,night?'#0d194e7d':dusk?'#f8c97812':'#f5eac300');
    veil.addColorStop(1,night?'#111837a6':dusk?'#4a24484d':cloud?'#1d324233':'#54361c18');
    paint.fillStyle=veil;paint.fillRect(origin,0,width,H);
    const stone=/groundAisle|groundEntrance|terrace|Wing|rodin|wing|core|tower/.test(player.zone);
    const spacing=chain?.active()?276:stone?300:244;
    for(let i=Math.floor((origin-400)/spacing);i*spacing<origin+width+400;i++){
      const x=i*spacing+spacing*.48;
      const breeze=Math.sin(seconds*.24+i*.62);
      if(!night&&!cloud){
        const slide=Math.round(12*breeze),shift=dusk?320:stone?181:108;
        const sun=paint.createLinearGradient(0,62,0,H);
        const alpha=(.68+.26*Math.sin(seconds*.42+i*.53))*(stone?1:.65);
        paint.globalAlpha=alpha;
        sun.addColorStop(0,dusk?'#ffe6b673':'#fff6ce42');
        sun.addColorStop(.58,'#fff5d00a');sun.addColorStop(.66,'#fff4cd15');
        sun.addColorStop(.68,dusk?'#ffac5473':'#fff6c440');sun.addColorStop(1,'#fff2ca06');
        paint.fillStyle=sun;
        for(const dx of [-54,4]){
          const u=x+dx;
          paint.beginPath();paint.moveTo(u,30);paint.lineTo(u+46,30);
          paint.lineTo(u-shift+slide+69,H);paint.lineTo(u-shift+slide,H);paint.fill();
        }
        paint.globalAlpha=1;
      }
      if(night||dusk){
        const glow=paint.createRadialGradient(x,204,4,x,204,202);
        glow.addColorStop(0,night?'#ffe3a358':'#ffd08132');glow.addColorStop(1,'#fff0bd00');
        paint.fillStyle=glow;paint.fillRect(x-204,0,408,410);
        paint.save();paint.translate(x,454);paint.scale(1,.31);
        const pool=paint.createRadialGradient(0,0,5,0,0,125);
        pool.addColorStop(0,'#ffc57a4a');pool.addColorStop(1,'#ffcb8000');paint.fillStyle=pool;
        paint.fillRect(-125,-125,250,250);paint.restore();
      }
    }
    if((night||dusk)&&player.zone==='groundAisle'&&!stairWalk){
      const count=Math.round(W/1020)*3;
      for(let j=0;j<count;j++){
        const u=(j+.5)*W/count;
        if(u<origin-75||u>origin+width+75)continue;
        const glow=paint.createRadialGradient(u,125,11,u,125,75);
        glow.addColorStop(0,'#fff1bfe0');glow.addColorStop(.27,'#ffbd5870');glow.addColorStop(1,'#ffad4900');
        paint.fillStyle=glow;paint.fillRect(u-75,50,150,150);
      }
    }
    paint.restore();
  }
  let wheel=0,foot=0;
  function past(era,anchor,t,travel){
    if(!enabled||document.hidden)return;
    if(quiet){quiet=false;level()}
    if((foot+=travel)>56){foot=0;note(160,.19,.08,.5)}
    if(t<wheel)return;
    if(anchor){note(570,.09,.035,.6);wheel=t+1000}
    else if(era<2){
      note(104,.24,.10,.4);note(156,.18,.06,.36,.165);
      wheel=t+(era?520:710);
    }else{note(488,.58,.019,.65);wheel=t+3600}
  }
  window.ORSAY_AMBIENCE={tick,illuminate,past,paused:()=>panel.open};
})();
