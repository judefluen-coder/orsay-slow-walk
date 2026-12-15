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
  const isSculpture=(work,zone)=>work.objectType==='sculpture'||sculptureIds.has(sourceId(work))||/terrace-(?:1870|1880|rodin)/.test(zone)&&!['89351','9493'].includes(sourceId(work));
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
  function sculpture(work,x,y,w,h,foreground=false){
    // Source photographs remain intact: no generated substitute for the real object.
    // A plain stone plinth replaces the misleading gilt painting frame.
    const base=y+h,center=x+w/2;
    const terrace=player.zone==='middleWing'||player.zone==='terrace1880';
    if(foreground||!terrace||!window.ORSAY_SCULPTURE_TERRACE_ART?.drawPlinth({x,w,base})){
      polygon([[x-10,base+18],[x+w+14,base+18],[x+w+28,base+31],[x-23,base+31]],'#30342d28');
      rect(x+3,base-2,w-6,28,'#aaa596');rect(x+3,base-2,w-6,3,'#e4e0d4');
      rect(x+3,base+1,5,24,'#c4bfb0');rect(x+w-10,base+1,7,25,'#8c887e');
      rect(x-3,base-7,w+6,8,'#ddd9cd');rect(x-3,base-7,w+6,2,'#f4efe4');
    }
    // A small documented bronze should not read as a life-size statue. This
    // remains an intact photograph; its centimetre height is shown on the label.
    const objectHeight=Number(work.dimensionsCm?.height),smallObject=!foreground&&h>120&&objectHeight>0&&objectHeight<=65;
    if(!foreground&&window.ORSAY_ATELIER)ORSAY_ATELIER.base(ctx,x,base,w,ORSAY_ATELIER.hash(work.id)%12,smallObject);
    const photoHeight=smallObject?Math.min(h,80):h;
    const image=scenicImage(work,{x,width:w});showSceneImage(image,x,base-photoHeight,w,photoHeight);image.style.objectPosition='center bottom';
    if(image.complete&&image.naturalWidth){
      const ratio=Math.min(w/image.naturalWidth,photoHeight/image.naturalHeight),iw=image.naturalWidth*ratio,ih=image.naturalHeight*ratio;
      ctx.drawImage(image,Math.round(center-iw/2),Math.round(base-ih),Math.round(iw),Math.round(ih));
    }
    captionPlate(smallObject?`${work.title} · 高 ${objectHeight} cm`:work.title,center-Math.min(w,150)/2,foreground?base+11:base+32,Math.min(w,150),image.failed?'暂缺':'');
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
  window.ORSAY_GALLERY_DISPLAY={get frontWeight(){return frontWeight},entriesFor,nearby,clearCache:()=>cache.clear(),sculpture,baseline};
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
      if(window.ORSAY_RECAST?.loaded('seats')){
        ctx.save();ctx.translate(0,62);window.ORSAY_RECAST.furniture(ctx,x-65,130,'bistro');ctx.restore();continue;
      }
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
  // The guide shows two separate ground-floor belts. Each numbered boundary
  // is a display division; neither belt adds an opening to a neighboring wing.
  const groundOrders=[['room3','room2','room1'],['room6','room5','room4']];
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
  const groundWidths=Object.fromEntries(groundOrders.flat().map(zone=>[zone,SIDE_W]));
  const layouts=[layout,...groundOrders.map(chain=>createLayout(groundWidths,chain))];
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
      let signature=`${stage.clientWidth}:${stage.clientHeight}:${document.getElementById('floorName')?.textContent}:${Math.floor((view.globalCamera-item.offset)/padding)}`;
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

;
// orsay-palettes.js
window.ORSAY_PALETTES={"assets/completion-content/15413-2.jpg":["#4b4f53","#656564","#7b7b7b","#94928d","#d0ccc6"],"assets/completion-content/15413.jpg":["#78746d","#818080","#949189","#b2aea7","#d3cfc8"],"assets/completion-content/16012.jpg":["#080808","#4c4c4c","#868686","#b3b3b3","#cecece"],"assets/completion-content/16015.jpg":["#473b34","#6b5b50","#827265","#968e88","#c1bdb9"],"assets/completion-content/165829.jpg":["#514c4a","#876d63","#989897","#a79b94","#a8a7a8"],"assets/completion-content/175048.jpg":["#342419","#676460","#958270","#a39d96","#bfbeb9"],"assets/completion-content/200186.jpg":["#555149","#7c7062","#958d84","#d7d7d5","#e5e6e4"],"assets/completion-content/204680.jpg":["#3e3c3a","#62605e","#a6a5a2","#c4c5c3","#cfcfce"],"assets/completion-content/5036.jpg":["#1b1815","#463e3a","#89725f","#ae9c8d","#dbccbc"],"assets/completion-content/6036.jpg":["#1d1e18","#4f4a37","#686553","#b3ad99","#d3d2c1"],"assets/completion-content/6465.jpg":["#5b5a5a","#686664","#6b6b6b","#878177","#bab2a5"],"assets/completion-content/709.jpg":["#442019","#696759","#7a7563","#89846d","#9c9682"],"assets/completion-content/8154.jpg":["#2c2927","#8b8885","#c5b19e","#c9c8c7","#e0e0df"],"assets/completion-content/8594.jpg":["#332f25","#74674a","#8b8574","#b5afa3","#d6d2c8"],"assets/completion-content/9990.jpg":["#1e1a16","#3d2d18","#4a3e2a","#916f48","#b9a483"],"assets/image-cache/0169ef5ec7481b1b98df.jpg":["#1a100b","#3c210b","#63350e","#5d4025","#896745"],"assets/image-cache/01ba862f57ddb1b56e61.jpg":["#1b1f32","#323640","#907743","#a78a41","#ab9d70"],"assets/image-cache/02d61b3d8c9960f405e5.jpg":["#24231f","#2f2c26","#3c362b","#5c4934","#827358"],"assets/image-cache/03d7b9bccefe8699e939.jpg":["#1a1208","#412a1a","#7e4828","#756b52","#b39a73"],"assets/image-cache/04a9dc76313c3142ccca.jpg":["#503f35","#56515d","#7a8785","#be9861","#d3bfa0"],"assets/image-cache/060228706efc646e25be.jpg":["#3c342d","#766152","#848179","#c0afa2","#e3e4e4"],"assets/image-cache/065ea495744105d0185c.jpg":["#2a1b09","#4e2b10","#5d3315","#683b1b","#945c2e"],"assets/image-cache/06b63ed8c0f1dfa7eec5.jpg":["#16120a","#27190e","#775f2f","#a68a5d","#c7ad84"],"assets/image-cache/072bac3f0d9b192d1e27.jpg":["#3a2f29","#5b555e","#90705f","#bc916c","#c6ac9f"],"assets/image-cache/08f45dcf2fa87a07976d.jpg":["#403927","#615d43","#7c714a","#877d5f","#ad9b72"],"assets/image-cache/099a34db998f351bbd0d.jpg":["#0f110f","#1b382b","#40604e","#7f8978","#9eb1a5"],"assets/image-cache/09c9f642f21e7bc1e4c8.jpg":["#80898a","#9db4c3","#bdb1ac","#bec5c1","#dfccc4"],"assets/image-cache/0ab28af43600e08ff1b7.jpg":["#462410","#64584e","#8b5829","#9c8773","#d3d1cf"],"assets/image-cache/0cb4d237dad9b8fbe799.jpg":["#5b5a54","#696862","#757671","#878680","#aaa69e"],"assets/image-cache/0eea4b79b7be37f0ac58.jpg":["#7c7b76","#9b9b99","#b9b5af","#d7d5d1","#eae9e7"],"assets/image-cache/0f7277cb70b9f9d309c7.jpg":["#34332e","#48453f","#5f584e","#7c7870","#a29e98"],"assets/image-cache/0f75cf51ce80a80ca9cd.jpg":["#98a69e","#b3b8b5","#bfc2bd","#cbd0d1","#e1e2e0"],"assets/image-cache/10ca7b54176ba9426752.jpg":["#6d5133","#916c42","#b9894d","#d5ac7e","#eeceab"],"assets/image-cache/122cd9603edf799b29a6.jpg":["#464f29","#565c59","#7c7b68","#a6a2a2","#e2e9f4"],"assets/image-cache/12717592fde1ab7dadfb.jpg":["#3c3122","#53442d","#827250","#9da287","#c2c7a4"],"assets/image-cache/12ac85b61efc29eb335a.jpg":["#544127","#987d4b","#c0b189","#d8cea8","#e5deb9"],"assets/image-cache/14881b8692d6cf382b3e.jpg":["#252019","#5f4927","#878270","#b6a688","#c5c7c2"],"assets/image-cache/14a4fb78513453ccc781.jpg":["#473827","#534f53","#927e6f","#9d8547","#b09f71"],"assets/image-cache/14ee43ef936485272c3d.jpg":["#272823","#4c4c46","#6d6b66","#8a857b","#afa695"],"assets/image-cache/14fd92af6ad95e09fe65.jpg":["#6a643e","#5c6a60","#93826a","#ba9a35","#9aa884"],"assets/image-cache/153cb13f9f4ad7cc132b.jpg":["#42392d","#71604a","#8e8877","#bda586","#bbc6b9"],"assets/image-cache/175c94991fb3bec5147c.jpg":["#26373f","#274863","#396582","#61715a","#618690"],"assets/image-cache/17efa8ca872915a7f2d5.jpg":["#3f2f25","#4f4139","#80756e","#d4d4d4","#ededed"],"assets/image-cache/19b0c2df309048c139b3.jpg":["#626b53","#88755c","#80889a","#a48d80","#aca1a3"],"assets/image-cache/1a211813e9b74f28e34a.jpg":["#566933","#768439","#849262","#a8b391","#b2c0ac"],"assets/image-cache/1b87783f5aa10ff70ee3.jpg":["#a16a46","#96856a","#aa864e","#bba988","#d2c9b1"],"assets/image-cache/1bfbf11fdddc562e1b14.jpg":["#5c524a","#988c7f","#aea193","#bbad9e","#cabaa9"],"assets/image-cache/1c76d2d7a7ccd924364a.jpg":["#665b55","#7c7876","#818183","#9c9087","#bfb9b4"],"assets/image-cache/1d45709eba8bbb6d19dd.jpg":["#715544","#9d8069","#bc9f86","#cfb299","#e3d0c3"],"assets/image-cache/1d5203acdad67b9ac722.jpg":["#1b1511","#4a3a32","#6f4936","#7f6755","#857979"],"assets/image-cache/1d921fc5be2a50fbb995.jpg":["#3b302d","#504b4b","#888584","#b3b3b4","#cccccc"],"assets/image-cache/20a943c4c9bca6269276.jpg":["#3a3528","#454336","#6c5f3f","#9a885d","#bea673"],"assets/image-cache/22b2216d966999c46260.jpg":["#a76e49","#d48b4e","#ada797","#ddc7a6","#e6d6bf"],"assets/image-cache/22dd1def57c2106ef7a1.jpg":["#37331a","#3b3721","#483e21","#564724","#74612d"],"assets/image-cache/22f57b29f660d3e27d56.jpg":["#2c2519","#4d4334","#87817a","#a5a2a0","#c9c5c2"],"assets/image-cache/237cbe3e7034e41d2243.jpg":["#536136","#5a694e","#808144","#969066","#a9b4a7"],"assets/image-cache/24dc18ce595c27d04897.jpg":["#4a4f3b","#596258","#706f57","#6c7b74","#868a79"],"assets/image-cache/272ac20ee5e7c0a49b4c.jpg":["#3e301a","#644716","#83631d","#a98f6e","#d1b98b"],"assets/image-cache/281db05b08c1bc1ae891.jpg":["#2b2e25","#484832","#605a52","#7c7a6e","#8e9d9c"],"assets/image-cache/28739537d6175aef7fcc.jpg":["#53635b","#647670","#878877","#919a92","#bcb9aa"],"assets/image-cache/2949e4e4550f333f3a68.jpg":["#392c20","#583f29","#67543d","#866d4f","#a99673"],"assets/image-cache/2997bc417bc43c558317.jpg":["#343434","#625c4f","#7d745e","#938b77","#c3bcab"],"assets/image-cache/2a750ea184619effd592.jpg":["#262110","#473e1d","#70673d","#ac9e75","#c2b98e"],"assets/image-cache/2ac334707e6afcccaffd.jpg":["#3c3725","#594836","#665b59","#8d7366","#989191"],"assets/image-cache/2b365abb5da6bc8154cd.jpg":["#515b4c","#746f56","#80806f","#a59877","#d1c29c"],"assets/image-cache/2bcdd4c36b77d651b507.jpg":["#392f29","#573524","#5c3e2a","#79593c","#b2946f"],"assets/image-cache/2c775e587e713363f9c8.jpg":["#302d29","#4b4a42","#715a3a","#716b5b","#c4bba3"],"assets/image-cache/2f132a8109fa563e860f.jpg":["#65796e","#77968c","#a6a285","#9db4a6","#ccc8ae"],"assets/image-cache/2fdbf59b22420adf280d.jpg":["#4b6244","#c65c4c","#758787","#ce9d6e","#c2b6af"],"assets/image-cache/2fe5afb9e8f3b3d3bc56.jpg":["#3b4565","#38499d","#838996","#908c6a","#c0b79e"],"assets/image-cache/3030a319c0f479ceb0df.jpg":["#1c0905","#37220f","#645d3f","#b0a17a","#dacfac"],"assets/image-cache/30aeff2d83b188fd1b05.jpg":["#7c5e3e","#a07733","#a17a46","#b78835","#b88647"],"assets/image-cache/31f4f58f9c1ff97bdf74.jpg":["#2f2f2f","#565656","#6d6d6d","#959595","#cdcdcd"],"assets/image-cache/324d77f07275b81f84f3.jpg":["#261706","#4e3d20","#776642","#8d866a","#c2ad7d"],"assets/image-cache/3260843d8618702e9bfc.jpg":["#1e150b","#352313","#6d4324","#785c34","#9c7857"],"assets/image-cache/3276d0438093db16851d.jpg":["#182422","#1b2623","#1e2824","#222b25","#3c483d"],"assets/image-cache/3342efb5d783bd74a0b6.jpg":["#000000","#020101","#716d68","#b1b4b0","#cac5c2"],"assets/image-cache/337a85cfeda0f32dafd6.jpg":["#3a2b14","#57411a","#6d5225","#b0a178","#e1d09e"],"assets/image-cache/340492dc1df13be28584.jpg":["#645a58","#6d615f","#796c69","#847670","#9d8f88"],"assets/image-cache/340ab1d6b6da97a41133.jpg":["#342a19","#4b6f5c","#916d39","#c29c46","#b1b39b"],"assets/image-cache/3461fd45f9036dd34bb2.jpg":["#442e23","#765c48","#917965","#bda182","#ddc4a1"],"assets/image-cache/3462204bcdd5396afa55.jpg":["#322717","#60482b","#827a5c","#bdb298","#e0dac5"],"assets/image-cache/3555262c0501f6dee3c4.jpg":["#76736a","#8e7765","#a1a49d","#b3a380","#bbb499"],"assets/image-cache/36912985bfc73959fde7.jpg":["#322e25","#433d30","#5b4f3b","#8b7052","#c7a97d"],"assets/image-cache/371ee5393c6660803432.jpg":["#22200c","#292b1a","#554d1a","#66684b","#bbb185"],"assets/image-cache/382da5f6ca5694df61e7.jpg":["#342111","#514223","#715329","#8e6d3c","#a98f66"],"assets/image-cache/3881586aff27bdc02660.jpg":["#7c7b79","#8f8d8b","#9c9b9a","#aaaaa8","#bfbebd"],"assets/image-cache/394f82c76a85cfaeed41.webp":["#2e3652","#7d604c","#7f7676","#a88861","#b1a28e"],"assets/image-cache/39d606577213022c4073.jpg":["#454733","#465a48","#6a6a51","#786a31","#a0815b"],"assets/image-cache/3a14b60128e657290e47.jpg":["#292019","#5e5042","#757068","#a49c90","#c5c3bc"],"assets/image-cache/3a16490af3cae6656c11.jpg":["#201d18","#2a251d","#604b2b","#ab8852","#c9b593"],"assets/image-cache/3a89f83dabc0770d3e48.jpg":["#8a7237","#8396aa","#ae9550","#c6b476","#c1be9b"],"assets/image-cache/3cf1773f8373fbe3128c.jpg":["#181f1d","#363329","#735f3b","#836f44","#b0936c"],"assets/image-cache/3d406be5552c13490e0a.jpg":["#1e1e1d","#403e3b","#5c5a56","#7c7b78","#979695"],"assets/image-cache/3d5ab9d1b15aed2d65b3.jpg":["#43461a","#4d4e32","#5b6310","#898259","#bbb3aa"],"assets/image-cache/3dbeb7b03697cea9613a.jpg":["#49301d","#4d4331","#6a4d36","#826d55","#b19979"],"assets/image-cache/3f1d2ec5aec1e87e74be.jpg":["#4d3825","#535557","#7b5423","#706a61","#9c7d55"],"assets/image-cache/4036f2b9fd6055c31fde.jpg":["#150d0d","#504e48","#827f78","#a1a098","#c2c6c2"],"assets/image-cache/40d9e512e778625ddd89.jpg":["#6e8481","#8aadb9","#b9a778","#aebeba","#a7c7d2"],"assets/image-cache/4350049619483f085290.jpg":["#626572","#738095","#9b9795","#909baa","#a9abad"],"assets/image-cache/4670571c3b8b07099a0f.jpg":["#3c2e27","#755443","#beb5b0","#dcc8bf","#d9d9d9"],"assets/image-cache/46bc78d3cb667af5df36.jpg":["#707162","#a68d61","#acc08c","#ddb75e","#d9cb9e"],"assets/image-cache/475b52b70b096871790e.jpg":["#5c513e","#8a6c3e","#a87830","#ae8248","#c4ab86"],"assets/image-cache/482426689481bac481e2.jpg":["#40493c","#475a5d","#72653d","#616f64","#8b8762"],"assets/image-cache/49601a3bf81a8cb8d303.jpg":["#1a1d1b","#302216","#514c40","#b9a786","#c6c5b3"],"assets/image-cache/49c2657f9ec63ae5703d.jpg":["#1b1712","#443a2e","#784e33","#64584c","#907259"],"assets/image-cache/49cff39e600e464f69c6.jpg":["#726c5a","#8b9268","#949e9a","#b79981","#c2bb9d"],"assets/image-cache/4a746f002cfd42e9f4f7.jpg":["#303e46","#526859","#847a68","#b0a968","#b3b5a5"],"assets/image-cache/4b8a2847fe7db36915e2.jpg":["#363e29","#435035","#5a5b3b","#667353","#9c977d"],"assets/image-cache/4bbc86fb27179625ac5f.jpg":["#271c0c","#3e2e12","#6a5324","#a58a4e","#c2a971"],"assets/image-cache/4bfea9f9cd10da3c0419.jpg":["#222217","#454130","#42423d","#565751","#bba475"],"assets/image-cache/4c40cfce99730a419d63.jpg":["#748b91","#84949c","#9fa7aa","#b7b6b4","#c7c5c7"],"assets/image-cache/4cd9f3e56438a9e85369.jpg":["#533c1e","#675c49","#90744a","#bd9b5a","#cab583"],"assets/image-cache/4ce1ac0424f691c75760.jpg":["#8d877e","#afb0b3","#c8c2bd","#c7c9cd","#ddd9d3"],"assets/image-cache/4d55831963ee14d77e77.jpg":["#503526","#6c3d24","#6b513c","#815a37","#8e7864"],"assets/image-cache/4dafcca0fa7fdf554ec1.jpg":["#3d3932","#644837","#885c41","#927e68","#b49b84"],"assets/image-cache/4e1c2adb9b4f75526a10.jpg":["#211414","#303039","#6e6047","#a78d63","#bba689"],"assets/image-cache/4efe6f864cd288204c20.jpg":["#3e3e3e","#656565","#858585","#c3c3c3","#f6f6f6"],"assets/image-cache/4f9a6768079a304e5112.jpg":["#181815","#4a4538","#686857","#7d7e7b","#a4a49f"],"assets/image-cache/4fff2b571f106f6f815e.jpg":["#4c4527","#68532d","#746442","#947f5f","#ae9b81"],"assets/image-cache/5000e58bb222c44a829a.jpg":["#2f2310","#3b2d1c","#735632","#93825b","#b39b6c"],"assets/image-cache/50d6aba3d0b33ebae35a.jpg":["#1b1510","#3a2519","#614221","#a1906c","#b9b494"],"assets/image-cache/519b4ee9f2dfbe899892.jpg":["#6d4939","#a06952","#a87864","#bc8c73","#caa691"],"assets/image-cache/52887c851b664cdf9d84.jpg":["#342920","#4e3b28","#5c482e","#6b502f","#826942"],"assets/image-cache/53ed7dbed26186f7b031.jpg":["#40516e","#76818a","#a1a190","#a5aba5","#bdc4c1"],"assets/image-cache/55822b0c970e3c64519b.jpg":["#61604a","#8d7d5d","#9b9b8e","#b39e80","#beb5a5"],"assets/image-cache/55f4e2d70e5d2cf9d082.jpg":["#353019","#5f5028","#64634a","#796443","#81826b"],"assets/image-cache/5612fdacd7e639df8aee.jpg":["#251e14","#2d2d1a","#433923","#555431","#897450"],"assets/image-cache/56f6ca1d707bde480989.jpg":["#392f1e","#7b580e","#6c6451","#af8c44","#d5c9b0"],"assets/image-cache/58336a1814bacb5da319.jpg":["#403913","#58522b","#9a8558","#c9b48f","#edd09e"],"assets/image-cache/5863b835f213c25a15c9.jpg":["#14170a","#1b1d12","#222319","#5e553a","#ac966c"],"assets/image-cache/58dad04c290d280e5b7b.jpg":["#18212a","#2c474f","#615651","#5c7079","#97908e"],"assets/image-cache/5a1a09acfff675cb197a.jpg":["#5c573f","#9f764f","#d9965e","#aba382","#d1c8a4"],"assets/image-cache/5a49106f378bbba25025.jpg":["#7d6853","#978368","#af956e","#b1ae9d","#cac6b6"],"assets/image-cache/5a8646377723e527fd76.jpg":["#53575c","#60708b","#9f6862","#bbae92","#caaf66"],"assets/image-cache/5aaef67de9c52a9f6092.jpg":["#4d4034","#6b4d39","#78674a","#9a8145","#a08f61"],"assets/image-cache/5b3e87ab3fbcf9365fb1.jpg":["#736e5d","#948d7a","#b1a587","#cabb95","#d6caab"],"assets/image-cache/5d63540baf0cd839bc29.jpg":["#474c51","#757b79","#7b8594","#9d9594","#b1adab"],"assets/image-cache/5d70f6399844b23d2ab5.jpg":["#3f3926","#50595b","#69583f","#626d75","#807d76"],"assets/image-cache/5e31f28c8714ee76a6c2.jpg":["#542c20","#95562f","#ab9a8d","#c8c7c1","#efefec"],"assets/image-cache/60d19e56672b0831511c.jpg":["#34342d","#45473b","#787f70","#b1b9a9","#d1d8c8"],"assets/image-cache/619b984af27843efb548.jpg":["#453926","#604f32","#7c6d4b","#8b7c57","#9c8755"],"assets/image-cache/62e9da45b5cbc093b9d4.jpg":["#6a4124","#7b7b64","#a8875e","#abad97","#f1e9de"],"assets/image-cache/651ffbc988d534beb9ff.jpg":["#573a1b","#866b4a","#ae9372","#cdb293","#dfccb3"],"assets/image-cache/6574ce9616cec68829f4.jpg":["#1e1e1d","#403e3b","#5c5a56","#7c7b79","#979695"],"assets/image-cache/65d2541090cabd8efcfc.jpg":["#938064","#aaa68a","#c0a377","#bdad8f","#bcb5a0"],"assets/image-cache/666eb0777ecc30c09efe.jpg":["#33271e","#605040","#817566","#aa9885","#ddd6c8"],"assets/image-cache/6721765a2843515d5d72.jpg":["#4b605d","#777e6d","#949985","#b2a992","#c4bcb3"],"assets/image-cache/69fd198f666b429cc84e.jpg":["#6d7d72","#b0a893","#abb0a6","#c3b8a3","#d1cdc2"],"assets/image-cache/6a5c00998e58e7866f20.jpg":["#3a220e","#572d0d","#623611","#56452e","#a3a39b"],"assets/image-cache/6abc5f651fe6b3163e3a.jpg":["#52474a","#706a70","#9e8e87","#c7b8a4","#dbd1c7"],"assets/image-cache/6c07d96c93576ae3fd84.jpg":["#6a6554","#907e64","#8b8277","#a8977b","#c4beba"],"assets/image-cache/6c183e05d687260dfed2.jpg":["#433923","#684e30","#7f5538","#8a6754","#9d7c65"],"assets/image-cache/6c8325d71019a2795bbe.jpg":["#725e3e","#817351","#9d8256","#a0a396","#c3b8a3"],"assets/image-cache/6dc81423a4052341861c.jpg":["#3a2e1f","#594427","#724a25","#766942","#988255"],"assets/image-cache/6e01c6f083a041ffe0d7.jpg":["#321e13","#433727","#624931","#885f40","#c58a5c"],"assets/image-cache/6e054e31165f140bdba1.jpg":["#38332e","#535456","#74716e","#8f8578","#c0c1c1"],"assets/image-cache/6efaa3f8ee1f80c0a39d.jpg":["#322e25","#41372a","#564630","#6a5539","#897350"],"assets/image-cache/6f5ab4259e2f6cc63d2b.jpg":["#1c2422","#3f4744","#7c8881","#98a49a","#dae6da"],"assets/image-cache/6fac4c498c3284551388.webp":["#382918","#78552a","#76716a","#c0925e","#cdbdb1"],"assets/image-cache/6fb96a9dd4f6e6b8ca55.jpg":["#514638","#597367","#8e7365","#9f9d99","#b6b0aa"],"assets/image-cache/722994827d7cbd92bba1.jpg":["#694730","#8a6745","#a1875e","#bcb19e","#e9e9e2"],"assets/image-cache/7311cc590838a088d86b.jpg":["#262520","#414e46","#645a3e","#5a736c","#90938a"],"assets/image-cache/73285cd2373e8f7cfe9a.jpg":["#33332e","#4a4a43","#695041","#79725c","#b9a480"],"assets/image-cache/74cf6f58ec2610a1a0d7.jpg":["#322a23","#514331","#6c624d","#a8856a","#c4b58e"],"assets/image-cache/74e378faa444fbed0eaf.jpg":["#000000","#090909","#454545","#a6a6a6","#fdfdfd"],"assets/image-cache/75a815e3efea3bb7e4d4.jpg":["#576c71","#8c8b70","#b59372","#909c94","#bdb7a9"],"assets/image-cache/75ea8b297c0b306aec8d.jpg":["#293820","#376e5f","#9f9a77","#d7c99a","#ede7c0"],"assets/image-cache/768063532b9930d54390.jpg":["#000000","#1e1e1e","#dadada","#ffffff","#ffffff"],"assets/image-cache/774ea8babe05484d9c97.jpg":["#3b412e","#4d4d37","#6a684d","#908972","#bdb7a3"],"assets/image-cache/77b4c64f344571b7d816.jpg":["#514735","#7f704e","#8c8268","#a59b7a","#b2ac95"],"assets/image-cache/788bd6fecff8fed38003.jpg":["#415146","#4d6e50","#737b3a","#6a7b56","#a3966f"],"assets/image-cache/7ae19dbdd35120ac28c9.jpg":["#1a1208","#412a1b","#7e4828","#7c644a","#ada17b"],"assets/image-cache/7b5feaa8d3c87014dc79.jpg":["#1a1514","#4b3b2e","#75614c","#8d816a","#b8a086"],"assets/image-cache/7be1b429e0d3f54fba3c.jpg":["#473b24","#5c4b2d","#645941","#7d6550","#98816c"],"assets/image-cache/7c0aa25e4733b923dd90.jpg":["#46341b","#624219","#59503f","#897856","#aea48b"],"assets/image-cache/7cd932e0252c378dba34.jpg":["#4b605d","#777e6d","#949985","#b2a992","#c4bcb3"],"assets/image-cache/7d596b57210f3b92247a.jpg":["#7a7552","#a8936a","#aaa695","#c8ad81","#c9c6b5"],"assets/image-cache/7d7bf8c8692ea0ab5a11.jpg":["#4d4a48","#5f6063","#777677","#8f9196","#b8b7b5"],"assets/image-cache/7d944fe7f4d5efd871d8.jpg":["#4f3d35","#685041","#786857","#95836f","#baa896"],"assets/image-cache/7e64089e5a6de71d02d0.jpg":["#516558","#62798f","#888774","#c2a780","#9fafaf"],"assets/image-cache/7f9c39de94e57e973be4.jpg":["#281e19","#41362a","#66442f","#826a47","#af9164"],"assets/image-cache/8178812538cf015e140a.jpg":["#63695a","#908a67","#8c908e","#baaa8a","#c8c2ac"],"assets/image-cache/8198fd358ddfe3233983.jpg":["#322e25","#413729","#56472f","#69553a","#887250"],"assets/image-cache/81fc290ee5b57be8a4d8.jpg":["#1d1409","#34200a","#3d260b","#4a3216","#835826"],"assets/image-cache/822b0226185041d29576.jpg":["#373737","#424141","#535353","#858583","#bfbfbe"],"assets/image-cache/82395e3785723514f54c.jpg":["#2d1d17","#5e4b3b","#7b715e","#8b7e6a","#aea48f"],"assets/image-cache/82ba4aebc6f8450717f3.jpg":["#552716","#7f4025","#915a40","#bf885e","#d4bca8"],"assets/image-cache/838f21bfea3c47d0884d.jpg":["#61412e","#996f44","#8f8483","#b39f8e","#d1c0ab"],"assets/image-cache/840ba5eeef0755dc2229.jpg":["#111007","#60573b","#a79873","#bcaa81","#ccc098"],"assets/image-cache/866b4a0ff9805f814d87.jpg":["#6e421c","#857a72","#9e7d59","#979797","#b0b0af"],"assets/image-cache/87410ba75439b9dbd567.jpg":["#343a32","#5d4026","#735432","#625f5c","#deccab"],"assets/image-cache/877dea5884b182d5c3ca.jpg":["#4a360f","#604b26","#765a0a","#a48345","#dfe0de"],"assets/image-cache/87d5564f4f1f6efde9d4.jpg":["#7a654f","#988673","#bcac97","#dad7cf","#e9e9e9"],"assets/image-cache/8866675e0f684cbc5d61.jpg":["#2b3023","#383e35","#696145","#7a7768","#a19278"],"assets/image-cache/88da5e60637196b4450e.jpg":["#334246","#3c6054","#556d55","#7a7054","#8d987a"],"assets/image-cache/8a31ac01df42e88be641.jpg":["#493a31","#7b716a","#a59685","#cbbcab","#d3cecd"],"assets/image-cache/8b8a3fafad8b0cc0d7ff.jpg":["#5e5950","#7a6854","#817674","#ab9680","#c2b4a1"],"assets/image-cache/8cbd8a3224df266eb809.jpg":["#555138","#6d6446","#76725d","#93886e","#acaf9f"],"assets/image-cache/8e1d1d789e9c6d705435.jpg":["#45403a","#525252","#746557","#a18368","#d1b093"],"assets/image-cache/90254503f9d1d1101849.jpg":["#4b3f2b","#635238","#806b41","#8c8060","#d0c09e"],"assets/image-cache/90311897a3bce9c5917f.jpg":["#766253","#9d8774","#b39b85","#c5ad94","#d4bca4"],"assets/image-cache/90385e6f12530e04fd70.jpg":["#2d1e0a","#5c4315","#876626","#977d48","#ae9e7e"],"assets/image-cache/9141871d5de170b82540.jpg":["#2c2013","#513a19","#574a32","#8a7347","#b1a470"],"assets/image-cache/91a24f1dd4c712a37873.jpg":["#282330","#352f46","#5b4b46","#555563","#818077"],"assets/image-cache/96084028501d54ec2d4d.jpg":["#3a4454","#3669a2","#63788e","#95734e","#b9b590"],"assets/image-cache/9692504f086be5bff86b.jpg":["#28282a","#43433c","#80755d","#d3c989","#d5cfa2"],"assets/image-cache/988ab812414c87d27a9d.jpg":["#474747","#656565","#878787","#b7b7b7","#e0e0e0"],"assets/image-cache/98d86593c1d3a0445824.jpg":["#332c27","#5c5545","#ad6e5a","#9f9179","#c2aa8c"],"assets/image-cache/9942cf1131068ade2a1d.jpg":["#6f6760","#989691","#a4a39e","#a8a8a4","#c4c1be"],"assets/image-cache/9c307f37ca78ef6e3da3.jpg":["#816149","#947e65","#b18e6e","#b6a492","#c9b6a3"],"assets/image-cache/9c81f6b22881b3255568.jpg":["#2b191c","#473435","#796a59","#878277","#c0b8a1"],"assets/image-cache/9e87cee5909c71d89781.jpg":["#362c24","#66503b","#8d7458","#b4aa8f","#e0d6b9"],"assets/image-cache/9ede231ff91ddc3faf89.jpg":["#473e1f","#7e6932","#9b976b","#c4bfa0","#d3d5cd"],"assets/image-cache/9edf0bed1e4d8b0f0ff6.jpg":["#645745","#976b54","#848486","#aa8c7f","#bdada0"],"assets/image-cache/a048dc1531481641af7b.jpg":["#383b3d","#797a55","#96aabe","#d3d1cf","#cedeed"],"assets/image-cache/a10c30dcfe6d1d6f979b.jpg":["#6e6150","#998565","#a1a290","#c2bc9e","#d3d2b6"],"assets/image-cache/a13b99b069cce38b0f38.jpg":["#535e5a","#667f91","#8f8e7b","#839daf","#a9b0b2"],"assets/image-cache/a2a2346c7b279ccffb54.jpg":["#392816","#5e4731","#816952","#918480","#c5b6ac"],"assets/image-cache/a3635db84c1ff38951e4.jpg":["#646c55","#849098","#a48e5f","#a2a5a2","#c0b19b"],"assets/image-cache/a41e909fd7933ad9232b.jpg":["#275c5d","#726150","#c05c29","#627f87","#c7b388"],"assets/image-cache/a5be6c4558c988d4178c.jpg":["#3b3a39","#525150","#686564","#8d8c8b","#c9c8c5"],"assets/image-cache/a69d57cbee8891740f3c.jpg":["#494322","#655b35","#7c6d48","#9b8e79","#c1b098"],"assets/image-cache/a6dd2e49e27ee5d09264.jpg":["#202019","#26231c","#322c1f","#7c5c34","#9c815d"],"assets/image-cache/a8dffea0de6e0b0dc359.jpg":["#1d1c18","#3a261b","#242f2b","#2e3932","#5a4932"],"assets/image-cache/aa416b996a0b16ae6a0d.jpg":["#5f5435","#8f8258","#a9885e","#b1afa6","#d7d4cd"],"assets/image-cache/aa7182483f0726ebb86c.jpg":["#212d28","#45534a","#677165","#8d9890","#d2d2c9"],"assets/image-cache/aa90ae1471c8fd578ea9.jpg":["#ada667","#a1adaa","#c1aa6c","#b7ae87","#bcbeaf"],"assets/image-cache/ab5b5aa9c75d79fe6172.jpg":["#010101","#090a0a","#2b2f32","#656a6e","#afbac5"],"assets/image-cache/abffa767fbbf959fce24.jpg":["#0f0a08","#261f19","#41372b","#645038","#9a7f59"],"assets/image-cache/aceb566976523bdeb6a3.jpg":["#5c595e","#887f78","#898e92","#9c968f","#abaaa6"],"assets/image-cache/acfad22f86a33b71c9c8.jpg":["#202323","#2c2f2e","#63543e","#897a5d","#ac9878"],"assets/image-cache/af424ea05226009de1ab.jpg":["#575758","#7b7770","#89939a","#b39f8f","#b2b4b7"],"assets/image-cache/b055a124eac2c39deb2f.jpg":["#585f52","#7d7455","#728190","#98846f","#a39e99"],"assets/image-cache/b1e2f119584208762554.jpg":["#1f1c16","#1c2b2b","#402a14","#60371b","#7f633d"],"assets/image-cache/b26994aba7844487727d.jpg":["#28140b","#35270f","#57340f","#6a5624","#8f7032"],"assets/image-cache/b290115e8f6a35663743.jpg":["#482827","#6c433b","#877566","#bca285","#cfc9c1"],"assets/image-cache/b29fa2e7b611083ef6af.jpg":["#34312d","#847f7c","#b7afad","#c4bfbd","#dad7d7"],"assets/image-cache/b36f452886ab69959497.jpg":["#301205","#5b401f","#9e7a47","#ab9065","#c7b08e"],"assets/image-cache/b3ad7489ebbadf45e02d.jpg":["#281f12","#3e2610","#503814","#4e4028","#8e7847"],"assets/image-cache/b3ae18c9e993dd20e14e.jpg":["#414d41","#675f4c","#747e6c","#988e72","#9db1a8"],"assets/image-cache/b439fdae5f1e8250764d.jpg":["#271c11","#2d2a1c","#2b4043","#574530","#827a68"],"assets/image-cache/b49666de242147847c4d.jpg":["#382816","#543d1f","#866742","#a68d67","#c3a77b"],"assets/image-cache/b4a31da69be179932599.jpg":["#5b594e","#776d58","#96835e","#a8a28d","#d8cfbe"],"assets/image-cache/b4a8b8aabe985b8c6bd8.jpg":["#4e463e","#5e584f","#5d5c58","#856b4f","#9c8a75"],"assets/image-cache/b4bdf99998fa5f8bd6e4.jpg":["#000000","#000000","#4e4e4e","#fdfdfd","#ffffff"],"assets/image-cache/b53e9d87c52e6b9f2285.jpg":["#625c4b","#767266","#989a92","#92aec5","#bac4c8"],"assets/image-cache/b67500582ceaba328af9.jpg":["#412523","#665247","#a19a8f","#d5d6cf","#e0e3e4"],"assets/image-cache/b67d274d305e835703bc.jpg":["#695e61","#806f70","#978782","#9d979d","#cbc8c9"],"assets/image-cache/b6ca76f4399945feeb35.jpg":["#24241f","#41392c","#67583b","#737668","#bdb18e"],"assets/image-cache/b71775da62719e7affe8.jpg":["#11110f","#272419","#613f15","#895011","#af9028"],"assets/image-cache/b771ee5557492eaec974.jpg":["#271b14","#462e19","#553d1b","#6d451f","#85671d"],"assets/image-cache/b7f3fc172215b5ea60e6.jpg":["#745732","#7b816e","#aa9368","#8a9d94","#a3ab9e"],"assets/image-cache/b801e3d94fffb61ae280.jpg":["#2d2928","#534b3b","#6b6755","#938569","#b5a989"],"assets/image-cache/bab0bb2a7a8595449a7a.jpg":["#2a2721","#413024","#5e4228","#7c6037","#9e7f53"],"assets/image-cache/bc282863172a1fb2607f.jpg":["#283531","#424f50","#676a5d","#7e7664","#9a856c"],"assets/image-cache/bcae0ef1a102e0a993a6.jpg":["#5f5d51","#736f5e","#837d6b","#b6b09c","#d0cbbc"],"assets/image-cache/bd930b6376482d0c8ceb.jpg":["#665838","#965135","#868351","#ab9756","#baab7a"],"assets/image-cache/bdd705fce246b4e357ef.jpg":["#37231f","#aa1f20","#dc2c24","#b85b48","#c1a695"],"assets/image-cache/bde8e7a51150e68ee8a9.jpg":["#4e4137","#697571","#947c5e","#849ca5","#a7b3b3"],"assets/image-cache/bedd0644c4f24521889a.jpg":["#343332","#605f5f","#acaba9","#c5c5c5","#d2d3d2"],"assets/image-cache/bfc77742921e62dcdb05.jpg":["#533e3c","#725a4f","#58626a","#76796f","#9b8970"],"assets/image-cache/bff6363646bb5a1c763f.jpg":["#242521","#413c2f","#6d3b2d","#565849","#78725a"],"assets/image-cache/c053bf79dc32bc17b526.jpg":["#423b39","#67675f","#886335","#957558","#ada183"],"assets/image-cache/c2004988e4630420fa06.jpg":["#8c5c56","#89736a","#a47265","#c48256","#ca9079"],"assets/image-cache/c3b6d8192ad3d9138f4a.jpg":["#404646","#64665d","#8e6e49","#65797b","#a29777"],"assets/image-cache/c5175f4c97650a52f352.jpg":["#667672","#889ca1","#aba49a","#b5b8b4","#cbcbc8"],"assets/image-cache/c5700473f8d7bc752dfa.jpg":["#975c24","#a6816b","#d38a70","#ddad7b","#e1af98"],"assets/image-cache/c5f3a768bfb96ed22e1f.jpg":["#3b3934","#74695d","#a9a29a","#c4b6a6","#d9cfc1"],"assets/image-cache/c71f4bd398589d5617f8.jpg":["#3d381d","#5e4b29","#97784c","#a99b7c","#c8c0a8"],"assets/image-cache/c86bbf589b74b9214248.jpg":["#0f0e0a","#3a2616","#896235","#967d54","#c39e79"],"assets/image-cache/ca38aa867a93a66baaa8.jpg":["#3a2c1d","#655345","#8a7157","#a3948a","#d3cdcf"],"assets/image-cache/cb16a8218581b15091e2.jpg":["#575048","#826d5c","#a19c91","#e1e0df","#e9e9ea"],"assets/image-cache/cb43eb9a9bc2ca287c54.jpg":["#3b3125","#634f29","#726747","#8e7846","#a29a81"],"assets/image-cache/cb6a760c79c1b16853d0.jpg":["#332d27","#5c5645","#ac6e5a","#9e9178","#c0a98b"],"assets/image-cache/cbe6d87b0853e7541914.jpg":["#19130d","#3c2e1f","#665540","#7f735f","#b8a88d"],"assets/image-cache/cd0822631eb2907c028a.jpg":["#434e5f","#676461","#686f78","#a18f76","#b8ae9e"],"assets/image-cache/cd1e29cf0847bb806067.jpg":["#52483a","#766b61","#b49978","#c5c4ca","#e6dfdb"],"assets/image-cache/cf5aa599d08a91dd439f.jpg":["#3b3734","#796e64","#aa9c8f","#cdbdad","#d6c8b9"],"assets/image-cache/d059fe0c5e41e73aa211.jpg":["#3c2a13","#3f392a","#8e661d","#a28357","#d1b57c"],"assets/image-cache/d0c79373b79ee6de3139.jpg":["#62503b","#9a753d","#957c5a","#cfb187","#d7c6a8"],"assets/image-cache/d11b82e49b7fef03fe7f.jpg":["#322d2b","#7d766b","#898986","#a1a099","#c3c7c2"],"assets/image-cache/d1ea158b667f547ecc00.jpg":["#675a36","#a2603f","#89683d","#a37f38","#b99d5a"],"assets/image-cache/d2a4ee21b00c7ef20b86.jpg":["#000000","#010101","#6c6c6c","#fefefe","#ffffff"],"assets/image-cache/d2cff4c35aa1d8dea184.jpg":["#322c25","#6f5a4e","#7e7468","#9c7c6c","#aca097"],"assets/image-cache/d30a6cfb3a2ab54f3830.jpg":["#3b200d","#604a3e","#966035","#b68e5f","#d6c3a1"],"assets/image-cache/d37240b1b070f9171854.jpg":["#463f30","#7c7775","#837e7d","#9b9694","#cbc9c8"],"assets/image-cache/d398e98dce4c4eed8ec2.jpg":["#553f26","#8a7558","#beae96","#e0d9cf","#e4dfd9"],"assets/image-cache/d3af95762bbd925ccd8b.jpg":["#675a36","#a2603f","#89683d","#a38038","#b89c5a"],"assets/image-cache/d3d64adcc1b08e9ac1bb.jpg":["#54453c","#906151","#9e9282","#cba98a","#d6cdbc"],"assets/image-cache/d583c17fffb22e8c651c.jpg":["#5c4e4c","#8b6e56","#9a7d60","#a5825c","#b09983"],"assets/image-cache/d60f4aefaf89213619b6.jpg":["#372d1b","#4a6e5b","#906e39","#c09b47","#b0b29a"],"assets/image-cache/d674f94e49a5c6e9b0e8.jpg":["#63422d","#7b5a41","#98785a","#b39576","#d3b895"],"assets/image-cache/d67ff8dfad9fe4f0601d.jpg":["#3d382b","#684f35","#7d6d55","#a79375","#bebcb1"],"assets/image-cache/d73b441a298ca10367bd.jpg":["#2b2314","#35362a","#664d21","#957f57","#d6b386"],"assets/image-cache/d7f1f62620a497024739.jpg":["#34464a","#4a5451","#4f6065","#8c8d8e","#bbc0c6"],"assets/image-cache/d91b15b213889959cd20.jpg":["#3f382e","#5f5241","#816850","#b1916b","#e8c494"],"assets/image-cache/d9cb3a7a8a2f6911fa16.jpg":["#55604c","#67776a","#928d7f","#8090bb","#c5b9c7"],"assets/image-cache/dacbf8f2c4a27f4526ab.jpg":["#7a452b","#a37961","#ca936d","#d8b69d","#e0cbb7"],"assets/image-cache/db8e3bddf5891fc59056.jpg":["#3a2e1d","#524530","#845d3d","#92876b","#b3aa91"],"assets/image-cache/dc8f97bba348c1d8c5a4.jpg":["#223631","#2e4e4e","#70644f","#9e8d57","#d7ae5c"],"assets/image-cache/dccaae846638a644bed9.jpg":["#567c8e","#87a7ad","#a1b7bd","#b7c2be","#c0ccce"],"assets/image-cache/de6701e734c5bd2edd0d.jpg":["#464735","#555644","#726a50","#778171","#8e8f75"],"assets/image-cache/dea56f1bb03048d4573f.jpg":["#312619","#645d4f","#b9b7b0","#e0dfd9","#e7e7e6"],"assets/image-cache/ded903dfc3012d14d442.jpg":["#3c3718","#564219","#6d5b36","#9f8c68","#dbcab1"],"assets/image-cache/dedc85361cb4b3cf0cfb.jpg":["#302c28","#665f56","#98866f","#a59889","#c8b59d"],"assets/image-cache/df2be122f3d099a9b3d0.jpg":["#613212","#8b755a","#b9b29c","#c0bdad","#cdc8b6"],"assets/image-cache/e0115bb10fdcdca40f8f.jpg":["#553e29","#6f6454","#9c6a48","#988e79","#c69871"],"assets/image-cache/e059ed6f52fdce2571f1.jpg":["#3b280d","#4c3a12","#684a16","#846622","#9a804f"],"assets/image-cache/e07ed5bfc201b8212595.jpg":["#2c342b","#3a4739","#525b49","#80856d","#b4c3a1"],"assets/image-cache/e1e20429ea9da2466cf1.jpg":["#48291b","#625244","#9a908b","#b5b4b6","#dededf"],"assets/image-cache/e1f3a57a97be13641f30.jpg":["#4d3e29","#535b51","#6d6549","#7f6d49","#9d835c"],"assets/image-cache/e234419c3e904bebb6fa.jpg":["#3a2c22","#574835","#685d4e","#928068","#b6a895"],"assets/image-cache/e252de13e7d620625c3b.jpg":["#434538","#56614c","#7c6e4c","#8f8c67","#c5b089"],"assets/image-cache/e27e58f472487937fc14.jpg":["#4c4c37","#777355","#8a8d8b","#a7a8a5","#b6b9b9"],"assets/image-cache/e3020fe2c833264319ab.jpg":["#3e2206","#553910","#7e5621","#a68144","#d3b77f"],"assets/image-cache/e3bf7d9ee8033a6c8f2c.jpg":["#2f2e29","#36443b","#624321","#684c40","#a3977e"],"assets/image-cache/e3e2fbc34d682150fe00.jpg":["#765e4f","#b8b6b3","#c4c6c5","#ccc8c1","#ced0cf"],"assets/image-cache/e4f1480f973de8770522.jpg":["#4a5756","#6b6d5f","#8e9c99","#babba9","#c0c5b9"],"assets/image-cache/e52f38d66ce2f6d3ecb0.jpg":["#483f3b","#776f69","#acaaa6","#e4e5e2","#f9f9f7"],"assets/image-cache/e5c1cd0c6f4e182fb834.jpg":["#161c19","#40433d","#70726f","#8d8d89","#999794"],"assets/image-cache/e66be05532e14047c6f9.jpg":["#687d93","#9fa09c","#a4abb6","#c0b2a6","#c1bcbe"],"assets/image-cache/ea6c4c217d25026b95c2.jpg":["#200d23","#3f2d39","#7b6963","#d5d4d4","#e9eae8"],"assets/image-cache/eb3c0c27b4398765dad5.jpg":["#342720","#5b4a34","#746b52","#95815f","#939d86"],"assets/image-cache/eb7852f3ef7027a96bed.jpg":["#625b56","#867e77","#a19891","#bcb3ad","#d1cdc9"],"assets/image-cache/ec2be878e572de89703a.jpg":["#5e606b","#837779","#8a97a2","#ada49e","#cfc9b8"],"assets/image-cache/ec56c13eb19152738f7d.jpg":["#64421f","#845b33","#a19582","#bdb5a7","#c1c3bd"],"assets/image-cache/ed074806d9ab3590d4de.jpg":["#2b351e","#434a2b","#606254","#989182","#b5b7b7"],"assets/image-cache/ed124cfac72659ac5f4b.jpg":["#503517","#846537","#9d917e","#b6a78e","#b5b4b4"],"assets/image-cache/edda451479dda70ccaf0.jpg":["#251a15","#4c3b2c","#816647","#928c73","#bbaf8d"],"assets/image-cache/eea3a5738496d2373516.jpg":["#7f4221","#99665c","#c89a97","#d1d0d0","#dedede"],"assets/image-cache/ef1cd92563ca8e5ce76a.jpg":["#3e5150","#666758","#7490a5","#b3a9a0","#c0c2c5"],"assets/image-cache/f00bbf9aa40e571a1573.jpg":["#656158","#697599","#b97f45","#aba38e","#d3a345"],"assets/image-cache/f02c46ad1cbbc8cae4e8.jpg":["#302d27","#5b4c42","#6a635c","#bbb0a4","#ecdfd0"],"assets/image-cache/f1a05d0fcfaf23354abf.jpg":["#342118","#53381c","#734323","#8f4913","#a16618"],"assets/image-cache/f1ebc039a5d86c4a8288.jpg":["#8e7559","#b0a890","#d0ac7b","#b1bc9e","#d6c4ae"],"assets/image-cache/f259b10cea6be475c55a.jpg":["#423a30","#675745","#8f7f63","#aba287","#d9d7c5"],"assets/image-cache/f25e2c69be51000e6165.jpg":["#383838","#706452","#808284","#a29f9a","#b0b0b1"],"assets/image-cache/f3f4d145bc20a6f9e258.jpg":["#1f1d1b","#3e271d","#4f4132","#88472c","#948367"],"assets/image-cache/f40bf55e59fb2e1ababe.jpg":["#3a463d","#5a6450","#677477","#989e87","#b4bcb9"],"assets/image-cache/f573cb02ca15f6ebc495.jpg":["#4e4130","#6f5136","#94633f","#a68542","#ae915f"],"assets/image-cache/f59327b12ad3863c4da8.jpg":["#36384a","#4f635f","#5e7c7e","#88928b","#909da2"],"assets/image-cache/f7654e96c28f8da8a6ca.jpg":["#3e3d24","#59594c","#80735f","#928f84","#b7ad9c"],"assets/image-cache/fce0de20789f9f1dd18f.jpg":["#2d301c","#504a27","#7a632e","#8c7c4a","#b7af81"],"assets/image-cache/fcfa1fdd20bd69b63f2b.jpg":["#201f22","#574e38","#837b55","#958961","#b5a87f"],"assets/image-cache/fd027f51731eebc3e896.jpg":["#070b0f","#3b3c3e","#828482","#b9b6b0","#d7d7d3"],"assets/image-cache/fe5cf437ab4e954f9bfc.jpg":["#5c5544","#89785a","#958f77","#b8b79d","#d0cfaf"],"assets/image-cache/fefc8bd3165f966b87a4.jpg":["#404a5c","#6b604c","#847a5b","#c68f44","#bf9f6b"]};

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
// orsay-ambience.js
// Synthesised locally. No autoplay, microphone, recording or network audio.
(() => {
  const panel=document.getElementById('ambience'),button=document.getElementById('openAmbience');
  if(!panel||!button||typeof panel.showModal!=='function')return;
  const room=document.getElementById('scene'),volume=panel.querySelector('input'),mute=panel.querySelector('#muteAmbience');
  const light=panel.querySelector('select');
  const context=window.AudioContext||window.webkitAudioContext;
  let ac,out,filter,bed,enabled=false,x=0,y=0,zone,phase,steps=0,next=0;
  button.onclick=()=>{keys.clear();panel.showModal()};
  panel.addEventListener('keydown',e=>e.stopPropagation());
  panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
  light.onchange=()=>{room.dataset.light=light.value};
  function level(){
    if(out)out.gain.setTargetAtTime(enabled&&!document.hidden?+volume.value/100:0,ac.currentTime,.04);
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
      filter.frequency.setTargetAtTime(cafe?690:stone?380:210,ac.currentTime,.6);
      bed.gain.setTargetAtTime(cafe?.11:stone?.073:.04,ac.currentTime,.45);
      if(cafe){note(1650,.38,.025);note(2560,.22,.014,1,.02)}
      else if(z==='west28'||z==='groundAisle')note(405,.09,.024,.45);
    }
  }
  window.ORSAY_AMBIENCE={tick,paused:()=>panel.open};
  // Decode the four large plates once, without delaying the first playable frame.
  const preload=()=>['nave','restaurant','salle-des-fetes','campana'].forEach(name=>{
    window.ORSAY_ATELIER?.plate('assets/scenes/'+name+'.png').decode?.().catch(()=>{});
  });
  if(window.requestIdleCallback)window.requestIdleCallback(preload,{timeout:1500});else setTimeout(preload,200);
})();
