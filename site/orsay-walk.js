
const $=id=>document.getElementById(id);
const catalog=[...window.ORSAY_CATALOG];
const campanaClockNote={
  id:'campanaClockArchitecture',room:'Café Campana',readerOnly:true,locationScope:'cafeArchitecture',checkedAt:'2026-10-24',
  artist:'奥赛博物馆 · 建筑导览',title:'从车站时钟看一座博物馆',original:'Café Campana · l’horloge de la gare',year:'车站 1900 年启用；咖啡厅为后期改造',
  imageUrl:'https://commons.wikimedia.org/wiki/Special:FilePath/Main_Clock_face_in_the_Mus%C3%A9e_d%27Orsay.jpg?width=1100',
  imagePage:'https://commons.wikimedia.org/wiki/File:Main_Clock_face_in_the_Mus%C3%A9e_d%27Orsay.jpg',
  imageCredit:'DiscoA340，2022，CC BY-SA 4.0 / Wikimedia Commons',
  source:'https://www.musee-orsay.fr/fr/visite/restauration',
  extraSource:'https://www.epmo-musees.fr/sites/default/files/2021-07/RAMO-2016.pdf',extraSourceLabel:'馆方 2016 年报照片 ↗',
  question:'为什么走到这面钟前，比只看一张室内照片更能理解奥赛？',
  short:'先从你走来的印象派展厅回望通道，再面向钟窗：眼前保留的是车站外墙的大钟，周围是后来组织的咖啡厅。',
  chapters:[
    {title:'钟不是一件孤立的装饰',text:'奥赛原是一座铁路车站。现在的 Café Campana 位于五层印象派画廊出口，面向车站外立面的大钟。沿着刚走过的展厅来到钟前，钟面便成为行走的终点和向外看的窗口：同一件建筑构件，既提示旧车站，也帮助你辨认今天的博物馆位置。这里用像素形状保留这一关系，不复制钟面的实测尺寸。'},
    {title:'旧结构与新室内相遇',text:'馆方将咖啡厅描述为坎帕纳兄弟设计的、带梦幻水生意象的新艺术风格空间：有机形座椅、金色鳞片般的灯具和橙色珊瑚饰线，与铁框和玻璃钟窗并置。先找最直的钟框辐条，再找最弯曲的家具与饰线。区别来自你实际能看到的形状；“像海底”是设计主题，不等于旧车站原本如此。'},
    {title:'用脚步读出两翼的关系',text:'从印象派展厅走入咖啡厅，再沿另一侧去卡尚画廊，你会先经过钟窗这个可辨认的节点。馆方平面支持这几个区域的相对次序；它没有提供本 Demo 各门洞的精确坐标或当季桌椅位置。照片记录了某时的室内，不是今天的现场证明。下次走过这里，试着说出你是凭哪三个空间线索认出转角，而不是只记住某一幅画。'}
  ],focus:{x:50,y:49,label:'钟面的直线与周围的曲线',note:'从中央钟针向外追一条铁框辐条，再观察钟框之外的室内装饰。你能分清哪些属于旧车站、哪些属于后来的咖啡厅吗？'}
};
const restaurantArchitectureNote={
  id:'restaurantArchitecture',room:'奥赛餐厅',readerOnly:true,locationScope:'restaurantArchitecture',checkedAt:'2026-10-27',
  artist:'奥赛博物馆 · 建筑导览',title:'在餐厅里抬头：旧酒店与今天的博物馆',original:'Le Restaurant du musée d’Orsay',year:'旧酒店餐厅 · 今日仍作为餐厅使用',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/kow19382adcuyxs.jpg',imagePage:'https://www.musee-orsay.fr/fr/visite/restauration',imageCredit:'Musée d’Orsay 官网餐饮页室内图片；摄影署名待核',source:'https://www.musee-orsay.fr/fr/visite/restauration',
  question:'为什么在这个房间里要同时看天花和椅子？',
  short:'先从 D 侧走入，抬头找壁画，再低头看座椅。馆方把餐厅与小沙龙列为受保护的历史空间，同时指出当代设计椅子仍在其中使用。',
  chapters:[
    {title:'先用身体发现空间的层次',text:'从交通区步行进入餐厅，先不要急着看图片。抬头寻找天花与壁画所在的上方，再将视线移到桌椅。这个上、下的动作让你同时感到一处历史室内和一处仍在使用的餐厅。像素场景保留的是这两层关系；门位、家具数目、壁画图案及你的站位没有实测。'},
    {title:'旧酒店的装饰仍留在此处',text:'馆方将餐厅及其小沙龙称为受历史古迹保护的美好年代空间，指出天花有加布里埃尔·费里耶和本杰明－康斯坦的壁画。这里值得留意的不是把装饰当成绘画作品逐幅辨认，而是它们如何包围今天仍在行走、用餐的人。馆方页面没有提供每幅壁画的完整题名和精确方位，因此场景不能声称画出了原样。'},
    {title:'旧与新在一间房里共同使用',text:'馆方还提到雅各波·福吉尼设计的当代座椅。再从餐厅步行返回 D 一侧，到 51 厅看旧酒店节庆大厅的天顶装饰：两个空间都留有历史装饰，但今天的用途和观看姿态并不相同。地图支持它们同处这一馆翼附近；Demo 连接两处的门和步行距离仍是示意。馆方网页照片没有拍摄日期，不能用来证明本季桌椅的摆放。'}
  ],focus:{x:50,y:22,label:'上方壁画与下方座椅',note:'站在餐厅的数字观察点，先抬头，再把视线落到座椅；回到 51 厅时重复这个动作。'}
};
const room28Note=window.ORSAY_ROOM28_NOTE;
const room28ClockNote=window.ORSAY_ROOM28_CLOCK_NOTE;
const room29Note=window.ORSAY_ROOM29_NOTE;
const room29SecondNote=window.ORSAY_ROOM29_SECOND_NOTE;
const room29GardenNote=window.ORSAY_ROOM29_GARDEN_NOTE;
const room30Note=window.ORSAY_ROOM30_NOTE;
const room30RegattaNote=window.ORSAY_ROOM30_REGATTA_NOTE;
const room31Note=window.ORSAY_ROOM31_NOTE;
const room31DanceNote=window.ORSAY_ROOM31_DANCE_NOTE;
const room31BoatNote=window.ORSAY_ROOM31_BOAT_NOTE;
const room32Note=window.ORSAY_ROOM32_NOTE;
const room32SecondNote=window.ORSAY_ROOM32_SECOND_NOTE;
const room32ThirdNote=window.ORSAY_ROOM32_THIRD_NOTE;
const room33Note=window.ORSAY_ROOM33_NOTE;
const room33FelixNote=window.ORSAY_ROOM33_FELIX_NOTE;
const room33NextNote=window.ORSAY_ROOM33_NEXT_NOTE;
const room34Note=window.ORSAY_ROOM34_NOTE;
const room34RightUmbrellaNote=window.ORSAY_ROOM34_RIGHT_UMBRELLA_NOTE;
const room35Note=window.ORSAY_ROOM35_NOTE;
const room35MonetNote=window.ORSAY_ROOM35_MONET_DIEPPE_NOTE;
const room35CathedralNote=window.ORSAY_ROOM35_MONET_CATHEDRAL_NOTE;
const room37Note={...window.ORSAY_ROOM37[0],readerOnly:true,imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/sog1butntfv0bds.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/danseuses-bleues-1144',imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt'};
const room37MorisotNote={...window.ORSAY_ROOM37[1],readerOnly:true,imageUrl:'https://commons.wikimedia.org/wiki/Special:FilePath/Morisot%20-%20L%27hortensia,%201894.jpg',imagePage:'https://commons.wikimedia.org/wiki/File:Morisot_-_L%27hortensia,_1894.jpg',imageCredit:'图像：Wikimedia Commons 对应作品文件；馆方作品页核实作者与厅号。'};
const room37RenoirNote={...window.ORSAY_ROOM37[2],readerOnly:true};
const room38Note=window.ORSAY_ROOM38_NOTE;
const room38SecondNote=window.ORSAY_ROOM38_SECOND_NOTE;
const room38ThirdNote=window.ORSAY_ROOM38_THIRD_NOTE;
const room39Note=window.ORSAY_ROOM39_NOTE;
const room39SecondNote=window.ORSAY_ROOM39_SECOND_NOTE;
const room40Note=window.ORSAY_ROOM40_NOTE;
const room40SecondNote=window.ORSAY_ROOM40_SECOND_NOTE;
const room40ThirdNote=window.ORSAY_ROOM40_THIRD_NOTE;
const room41Note=window.ORSAY_ROOM41_NOTE;
const room41SecondNote=window.ORSAY_ROOM41_SECOND_NOTE;
const room42Note=window.ORSAY_ROOM42_NOTE;
const room43Note=window.ORSAY_ROOM43_NOTE;
const room44Note=window.ORSAY_ROOM44_NOTE;
const room45Note=window.ORSAY_ROOM45_NOTE;
const room46Note=window.ORSAY_ROOM46_NOTE;
const room46SecondNote=window.ORSAY_ROOM46_SECOND_NOTE;
const room46ZolaNote=window.ORSAY_ROOM46_ZOLA_NOTE;
const rodinTerraceNote=window.ORSAY_RODIN_TERRACE_NOTE;
const rodinMinotaurNote=window.ORSAY_RODIN_MINOTAUR_NOTE;
const room67Notes=window.ORSAY_ROOM67.map((item,index)=>({...item,readerOnly:true,locationScope:'middleRoom',checkedAt:index<2?'2026-10-20':'2026-10-26'}));
const room67Stops=[{x:210,label:'塞尚 · 乡村路'},{x:335,label:'毕沙罗 · 恩纳里'},{x:460,label:'雷诺阿 · 唐菖蒲'},{x:585,label:'维亚尔 · 客厅'},{x:710,label:'德兰 · 查令十字桥'}];
const middleWingNotes={...window.ORSAY_MIDDLE_WING_NOTES,...window.ORSAY_MIDDLE_WEST_NOTES,...window.ORSAY_MIDDLE_SOUTH_NOTES,...window.ORSAY_MIDDLE_TERRACE_NOTES,...window.ORSAY_HOLZER_GUIDES,'55':window.ORSAY_MIDDLE_SOUTH_NOTES['55']};
const room58NaturalismNote=window.ORSAY_ROOM58_NATURALISM_NOTE;
const room59JasonNote=window.ORSAY_ROOM59_JASON_NOTE;
const room60ProustNote=window.ORSAY_ROOM60_PROUST_NOTE;
const room57ArchiveNote=window.ORSAY_ROOM57_ARCHIVE_NOTE;
const room57MeetingNote=window.ORSAY_ROOM57_MEETING_NOTE;
const room56SecondNote=window.ORSAY_ROOM56_SECOND_NOTE;
const room56ForgeronNote=window.ORSAY_ROOM56_FORGERON_NOTE;
const room55HolzerNote=window.ORSAY_HOLZER_GUIDES['55'];
const room55DalouNote=window.ORSAY_ROOM55_DALOU_NOTE;
const room55CabetNote=window.ORSAY_ROOM55_CABET_NOTE;
const room50SecondNote=window.ORSAY_ROOM50_SECOND_NOTE;
const room68SecondNote=window.ORSAY_ROOM68_SECOND_NOTE;
const room68JaneNote=window.ORSAY_ROOM68_JANE_NOTE;
const room70SecondNote=window.ORSAY_ROOM70_SECOND_NOTE;
const room71SecondNote=window.ORSAY_ROOM71_SECOND_NOTE;
const room72SecondNote=window.ORSAY_ROOM72_SECOND_NOTE;
const room65FireplaceNote=window.ORSAY_ROOM65_FIREPLACE;
const room65DrageoirNote=window.ORSAY_ROOM65_DRAGEOIR;
const room61AubecqNote=window.ORSAY_ROOM61_AUBECQ;
const room61AquarellesNote=window.ORSAY_ROOM61_AQUARELLES;
const room51CeilingNote=window.ORSAY_ROOM51_CEILING_NOTE;
const room62SecondNote=window.ORSAY_ROOM62_SECOND_NOTE;
const room63DragonflyNote=window.ORSAY_ROOM63_DRAGONFLY_NOTE;
const room64StainedGlassNote=window.ORSAY_ROOM64_STAINED_GLASS_NOTE;
const room66SecondNote=window.ORSAY_ROOM66_SECOND_NOTE;
const room69SecondNote=window.ORSAY_ROOM69_SECOND_NOTE;
const room69SoitouxNote=window.ORSAY_ROOM69_SOITOUX_NOTE;
const room69AssemblyNote=window.ORSAY_ROOM69_ASSEMBLY_NOTE;
const room69MarvilleNote=window.ORSAY_ROOM69_MARVILLE_NOTE;
const feteProgram={validFrom:'2026-10-17',validThrough:'2026-11-01'};
function holzerStatus(now=new Date()){
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  return today<holzerProgram.starts?'10 月 20 日开幕，当前为预告':today>holzerProgram.validThrough?'展期已结束，当前陈列待复核':'展期中，具体安装与当日开放待核';
}
function room55ThemeLabel(now=new Date()){
  const phase=programPhase(holzerProgram,now);
  return phase==='upcoming'?'馆方新闻资料包：55 厅战争主题预告':phase==='announced-period'?'馆方新闻资料包指明 55 厅战争主题；当日画位待核':'战争主题重挂展期已结束；现行主题待核';
}
function room55DisplayLabel(now=new Date()){
  const phase=programPhase(holzerProgram,now);
  return phase==='upcoming'?'战争主题重挂预告':phase==='announced-period'?'战争主题 · 画位待核':'陈列待核';
}
const groundNotes={...window.ORSAY_GROUND_NOTES,...window.ORSAY_LILLE_NOTES,...window.ORSAY_LILLE2_NOTES,...window.ORSAY_SEINE_NOTES,...window.ORSAY_GROUND_EXTRA_NOTES};
const room14Olympia=window.ORSAY_ROOM14_OLYMPIA;
const room5Breton=window.ORSAY_ROOM5_BRETON;
const room5Angelus=window.ORSAY_ROOM5_ANGELUS;
const room5Shepherdess=window.ORSAY_ROOM5_SHEPHERDESS;
const room1Venus=window.ORSAY_ROOM1_VENUS;
const room4Laundress=window.ORSAY_ROOM4_LAUNDRESS;
const room4Baillot=window.ORSAY_ROOM4_BAILLOT;
const room2Tissot=window.ORSAY_ROOM2_TISSOT;
const room3BouguereauVenus=window.ORSAY_ROOM3_BOUGUEREAU_VENUS;
const room6Source=window.ORSAY_ROOM6_SOURCE;
const room18Dejeuner=window.ORSAY_ROOM18_DEJEUNER;
const room18ManetMorisot=window.ORSAY_ROOM18_MANET_MORISOT;
const groundLibertyNote=window.ORSAY_GROUND_LIBERTY_NOTE;
const holzerGoTogetherNote=window.ORSAY_HOLZER_GO_TOGETHER_NOTE;
const coutureRomansNote=window.ORSAY_COUTURE_ROMANS_NOTE;
const room7Burial=window.ORSAY_ROOM7_BURIAL;
const lille1SecondNote=window.ORSAY_LILLE1_SECOND_NOTE;
const lille1CarpeauxNote=window.ORSAY_LILLE1_CARPEAUX_NOTE;
const lille8aSecondNote=window.ORSAY_LILLE_8A_SECOND_NOTE;
const lille8cSecondNote=window.ORSAY_LILLE_8C_SECOND_NOTE;
const lille8cHarrisonNote=window.ORSAY_LILLE_8C_HARRISON_NOTE;
const lille8cLeGrayNote=window.ORSAY_LILLE_8C_LE_GRAY_NOTE;
const room10SecondNote=window.ORSAY_ROOM10_SECOND_NOTE;
const room13ValernesNote=window.ORSAY_DEGAS_VALERNES_NOTE;
const room12TissotNote=window.ORSAY_ROOM12_TISSOT_NOTE;
const room9bisAnnaMaskNote=window.ORSAY_CARPEAUX_ANNA_MASK_NOTE;
const room9AnnaBustNote=window.ORSAY_CARPEAUX_ANNA_BUST_NOTE;
const room9LoynesNote=window.ORSAY_LOYNES_PORTRAIT_NOTE;
const room9PailleronNote=window.ORSAY_PAILLERON_PORTRAIT_NOTE;
const room11RouvelNote=window.ORSAY_CEZANNE_ROUVEL_NOTE;
const room10bHistoryNote=window.ORSAY_MNR_HISTORY_NOTE;
const room10bStevensNote=window.ORSAY_MNR_STEVENS_NOTE;
const room10bMountainNote=window.ORSAY_MNR_MOUNTAIN_NOTE;
const room10bRodinNote=window.ORSAY_MNR_RODIN_NOTE;
const room10bCenterNotes=window.ORSAY_MNR_CENTER_NOTES;
const pavilionMiddleGuide=window.ORSAY_PAVILION_MIDDLE_GUIDE;
const cassattExhibitionGuide=window.ORSAY_CASSATT_EXHIBITION_GUIDE;
const pavilionNotes=window.ORSAY_PAVILION_NOTES;
const towerNotes=window.ORSAY_TOWER_NOTES;
const room47Note=window.ORSAY_ROOM47_NOTE;
const room47SecondNote=window.ORSAY_ROOM47_SECOND_NOTE;
const atlas=window.ORSAY_ATLAS;
const evidence=window.ORSAY_EVIDENCE;
const holzerProgram=evidence.programs.holzerJaiVu;
const monetProgram=evidence.programs.monetPaintingRoute;
const scene=$('scene'),canvas=$('world'),ctx=canvas.getContext('2d'),sceneImages=$('sceneImages'),visibleSceneImages=new Set();
const W=3150,H=620,WING_W=3150,MIDDLE_W=2450,SIDE_W=900,RODIN_W=1600,ROOM_START=520,ROOM_END=1900,ROOM37_END=2410,FETE_BRIDGE_PORTAL_X=700;
const CAFE_CACHIN_PORTAL_X=3070; // Plan confirms the turn below Campana; doorway coordinate is schematic.
const CACHIN_BEND_X=1225; // Virtual scene seam at the plan's bend; not a measured museum coordinate.
const ROOM7_TEMP_I_DOOR_X=300; // The guide confirms this entrance, but not its measured position.
const TEMP_I_ROOM7_DOOR_X=2910; // Room 7 follows temporary I from the public entrance; scene distance is schematic.
const cassattPlanSections=[
  {title:'序章 · 独立的选择',color:'#73777a',question:'她说“我可以独自生活，也热爱工作”；这句话怎样改变你接下来的观看？'},
  {title:'1 · 学习与传统',color:'#8c7770',question:'她在欧洲学习古典绘画，又坚持自己的美国身份；两者怎样进入同一画面？'},
  {title:'2 · 以绘画为业',color:'#917369',question:'拥有自己的画室并支付模特报酬，如何使绘画成为一份职业？'},
  {title:'3 · 我是独立的',color:'#799091',question:'参加印象派独立展，除了画法，还意味着怎样选择展示机会？'},
  {title:'4 · 印象派同伴',color:'#6d8390',question:'德加邀请她参加展览；同行关系是否等于师徒关系？'},
  {title:'5 · 艺术家与顾问',color:'#7b687e',question:'她为美国收藏家推荐作品，艺术史为何也包括作品跨海流动？'},
  {title:'6–7 · 现代女性',color:'#829991',question:'大型壁画已失传；粉彩、版画和数字复原还能留下哪些证据？'},
  {title:'8 · 行动与尾声',color:'#78958d',question:'从肖像到支持女性选举权的展览，独立如何变成公共行动？'}
];
const SEINE_TERRACE_GUIDE_X=1550; // Interaction distance is schematic, not measured museum metres.
const SEINE_TERRACE_WEST_JUNCTION_X=1200; // Scene seam on the continuous guide-drawn terrace, not a measured junction.
const PARIS_AISLE_SEAM_X=215,PARIS_SCENE_SEAM_X=145,PARIS_SEAM_HALF_WIDTH=80; // Open nave continuation; these are game coordinates.
const westWidths={west28:680,west29:600,west30:670,west31:600,west32:1080,west33:470,west:670}; // Schematic lengths; not measured dimensions.
const westZones=Object.keys(westWidths);
const westRooms=["28","29","30","31","32","33","34"];
const westZoneFor=number=>number==="34"?"west":`west${number}`;
const westWidth=()=>westWidths[player.zone];
const wingPortals=[{x:300,number:"39",name:"西涅克",side:'up'},{x:300,number:"38",name:"修拉",side:'down'},{x:800,number:"40",name:"克罗斯",side:'up'},{x:800,number:"41",name:"纸本陈列",side:'down'},{x:1550,number:"42",name:"主题待核",side:'down'},{x:1800,number:"43",name:"阿旺桥派",side:'down'},{x:2150,number:"44",name:"塔希提",side:'down'},{x:2450,number:"45",name:"雷东与纳比",side:'down'},{x:2750,number:"46",name:"黑猫",side:'down'},{x:3000,number:"47",name:"电影",side:'down'}];
const cachinOpenBays=['44','45','46','47'];
const cachinBayNext={'43':'44','44':'45','45':'46','46':'47'};
const cachinBayPrev={'44':'43','45':'44','46':'45','47':'46'};
const wingPortalRadius=portal=>cachinOpenBays.includes(portal.number)?112:65;
const middlePortals=[{x:300,number:'68',name:'洛特雷克'},{x:680,number:'69a',name:'展区候选'},{x:900,number:'69b',name:'展区候选'},{x:1130,number:'70',name:'纳比派'},{x:1600,number:'71',name:'马尔西耶－里维耶'},{x:2070,number:'72',name:'博纳尔'}];
const middleSouthPortals=[{x:480,number:'55',name:'历史绘画'},{x:1500,number:'58',name:'自然主义'},{x:2600,number:'59',name:'象征主义'}];
const middleSouthOuter={'55':'56','58':'57','59':'60'};
const middleSouthInner={'56':'55','57':'58','60':'59'};
const middleSouthOuterNext={'56':'57','57':'60'};
const middleSouthOuterPrev={'57':'56','60':'57'};
const middleSouthInnerNext={'55':'58','58':'59'};
const middleSouthInnerPrev={'58':'55','59':'58'};
const middleEastNext={'68':'69a','70':'71','71':'72'};
const middleEastPrev={'69a':'68','71':'70','72':'71'};
const westMiddlePortals=[{x:500,number:'61',name:'新艺术',side:'up'},{x:500,number:'62',name:'新艺术',side:'outer'},{x:1400,number:'63',name:'新艺术',side:'outer'},{x:1400,number:'64',name:'新艺术',side:'up'},{x:2300,number:'65',name:'新艺术',side:'up'},{x:2300,number:'66',name:'新艺术',side:'outer'}];
const westMiddleOuter={'61':'62','64':'63','65':'66'},westMiddleInner={'62':'61','63':'64','66':'65'};
const westMiddleInnerNext={'61':'64','64':'65'},westMiddleInnerPrev={'64':'61','65':'64'};
const westMiddleOuterNext={'62':'63'},westMiddleOuterPrev={'63':'62'};
const groundPortals=[{x:2100,number:'3',name:'学院派裸体'},{x:2450,number:'2',name:'新希腊派'},{x:2800,number:'1',name:'安格尔与德拉克洛瓦'}];
const groundClassicNext={'3':'2','2':'1'},groundClassicPrev={'2':'3','1':'2'};
const groundLillePortals=[{x:450,number:'13',name:'德加',naveRoomX:300},{x:850,number:'12',name:'现代生活',naveRoomX:300},{x:1350,number:'11',name:'塞尚',naveRoomX:300},{x:1700,number:'9bis',name:'卡尔波',naveRoomX:180}];
const groundSeinePortals=[{x:360,number:'18',name:'十九世纪六十年代',naveSide:true},{x:520,number:'14',name:'马奈',naveSide:true}];
const groundOppositePortals=[{x:1100,number:'6',name:'库尔贝'},{x:1450,number:'5',name:'米勒'},{x:1800,number:'4',name:'1848 与现实主义'}];
const groundRealismNext={'6':'5','5':'4'},groundRealismPrev={'5':'6','4':'5'};
const GROUND_CAFE_PORTAL_X=3000;
const allGroundPortals=[...groundPortals,...groundOppositePortals,...groundLillePortals,{number:'7'}];
const lillePortals=[{x:650,number:'8a',name:'主题待核',side:'down'},{x:1450,number:'8b',name:'东方主义线索 · 陈列待核',side:'down'},{x:2300,number:'8c',name:'当季专题',side:'down'}];
const lille2Portals=[{x:550,number:'9',name:'肖像',side:'down'},{x:1100,number:'10a',name:'历史画',side:'down'},{x:1500,number:'10b',name:'作品归属',side:'down'}];
const lilleInnerBayNext={'11':'12','12':'13'},lilleInnerBayPrev={'12':'11','13':'12'};
const seinePortals=[{x:900,number:'14',name:'马奈'},{x:1900,number:'18',name:'十九世纪六十年代'}];
const temporaryPortals={seine1:{x:1500,zone:'tempI'},seine2:{x:2600,zone:'tempII'}};
const liftFloors=['core0','core2','core3','core4','core5'];
const eLiftFloors=['core0','core2','core3','core4'];
const floorNumber=zone=>zone==='coreC0'?'0':zone==='coreC2'||zone==='coreD2'||zone==='museumRestaurant'||zone==='tower2'||zone==='rodin'?'2':zone==='coreC5'||zone==='coreD5'||zone==='wing'||zone==='tower5'?'5':zone==='core0'||zone==='core2'||zone==='core3'||zone==='core4'||zone==='core5'?zone.slice(4):zone==='pav2'?'2':zone==='pav3'?'3':zone==='pav4'?'4':zone==='groundAisle'?'0':zone==='groundCafe'?'-1':null;
const westNoteX=()=>Math.round(westWidth()*.55);
const player={x:180,y:390,facing:'right',zone:'groundEntrance'},keys=new Set(),visited=new Set(),readGuides=new Set(),openedChapters=new Map();
// A tap must survive two events between frames, but never leave a held key.
// Only the newest finger steers. Its predecessor cannot take over on release.
function createDirectionPad(onPress){
  let active=null,tap=null;
  function clear(){
    active?.button.classList.remove('steering');
    active=null;tap=null;
  }
  function release(id,completed){
    if(!active||active.id!==id)return;
    const pending=completed?tap:null;
    clear();tap=pending;
  }
  const end=e=>release(e.pointerId,e.type==='pointerup');
  function move(e){
    if(!active||e.pointerId!==active.id)return;
    const r=active.button.getBoundingClientRect();
    if(e.buttons===0||e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)clear();
  }
  // Capture can fail or be interrupted by the browser. Touch identifiers do
  // not match pointer IDs, so reconcile against the remaining touch targets.
  for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,end,true);
  window.addEventListener('pointermove',move,true);
  for(const type of ['touchend','touchcancel'])window.addEventListener(type,e=>{
    if(active?.touch&&!Array.from(e.touches).some(t=>t.target===active.button))release(active.id,type==='touchend');
  },{capture:true,passive:true});
  for(const type of ['blur','pagehide','orientationchange'])window.addEventListener(type,clear);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
  function bind(button,direction){
    button.addEventListener('contextmenu',e=>{e.preventDefault();clear()});
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      e.preventDefault();clear();onPress?.();
      const touch=e.pointerType==='touch';
      active={button,direction,id:e.pointerId,touch,repeatAt:touch?performance.now()+180:0};
      if(touch)tap=direction;
      button.classList.add('steering');
      try{button.setPointerCapture?.(e.pointerId)}catch{clear()}
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,end);
  }
  function motion(held,distance){
    // A browser gesture may end capture without delivering either release event.
    if(active?.touch&&active.button.hasPointerCapture?.(active.id)===false)clear();
    const single=tap;tap=null;
    const direction=single||(active&&(!active.touch||performance.now()>=active.repeatAt)?active.direction:null);
    const down=d=>direction===d||held.has(d);
    return {x:down('right')-down('left'),y:down('down')-down('up'),step:single?10:distance};
  }
  return {bind,clear,motion};
}
const walkPad=createDirectionPad(()=>window.ORSAY_GUIDE?.stop());
const movementInputs=new Map(),clearDirections=keys.clear.bind(keys);
keys.clear=()=>{walkPad.clear();movementInputs.clear();clearDirections()};
function setMovementInput(source,direction,pressed){
  if(pressed){window.ORSAY_GUIDE?.stop();movementInputs.set(source,direction);keys.add(direction);return}
  const previous=movementInputs.get(source);movementInputs.delete(source);
  if(previous&&![...movementInputs.values()].includes(previous))keys.delete(previous);
}
const movementKeyMap={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
function nativeControlTarget(target){return !!target?.closest?.('button,input,select,textarea,a[href],summary,[contenteditable="true"]')}

let camera=0,last=0,current=null,chapter=0,zoom=1,toastTimer=0,voiceOn=false,tripSaved=false,lastRoom='',lastNearby='',liftRide=null,stairWalk=null,walkSpeed=1;
let room35Seen=false,crossRoomCompared=false,acrossWingCompared=false,monetSignacCompared=false,monetMotifCompared=false,riverCompared=false;
const umbrellaNotesSeen=new Set();
const monetNotesSeen=new Set();
const riverNotesSeen=new Set();
const neoNotesSeen=new Set();
const groundNotesSeen=new Set();
const bartholdiRouteSeen=new Set();
let bartholdiVrRouteStage=0;
let modernLifeRouteStage=0;
let emotionPaletteRouteStage=0;
const room37NotesSeen=new Set();
const pavilionNotesSeen=new Set();
const pavilionLightwellSeen=new Set();
try{tripSaved=localStorage.getItem(orsayStorageKey('orsay-chicago-bedroom'))==='1'}catch(_){/* storage may be unavailable */}
try{const saved=Number(localStorage.getItem(orsayStorageKey('orsay-walk-speed')));if([.65,1,1.5].includes(saved))walkSpeed=saved}catch(_){/* storage may be unavailable */}
$('walkSpeed').value=String(walkSpeed);
function setWalkSpeed(value){
  const next=Number(value);if(![.65,1,1.5].includes(next))return;
  walkSpeed=next;$('walkSpeed').value=String(next);
  try{localStorage.setItem(orsayStorageKey('orsay-walk-speed'),String(next))}catch(_){/* session-only fallback */}
  requestVisitSave();
}
const commons='https://commons.wikimedia.org/wiki/Special:FilePath/';
const remoteImageUrl=(work,width=1100)=>work.imageUrl||(work.file?`${commons}${encodeURIComponent(work.file)}?width=${width}`:'');
const imageUrl=(work,width=1100)=>{
  const remote=remoteImageUrl(work,width);
  const original=window.ORSAY_LOCAL_IMAGES?.[remote.split('?')[0]];
  return (width<=700&&window.ORSAY_LOCAL_THUMBNAILS?.[original])||original||remote;
};
const imagePage=work=>work.imagePage||(work.file?`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(work.file.replaceAll(' ','_'))}`:work.source);
const scenicImages=new Map();
function scenicImageNearby(x,width=0){
  const padding=180,viewport=sceneViewportWorldWidth();
  return x+width>=camera-padding&&x<=camera+viewport+padding;
}
function scenicImage(work,bounds=null){
  if(!scenicImages.has(work.id)){
    const image=new Image();image.decoding='async';scenicImages.set(work.id,image);
  }
  const image=scenicImages.get(work.id);
  if(!image.requested&&(!bounds||scenicImageNearby(bounds.x,bounds.width))){
    image.requested=true;
    const sources=[...new Set([imageUrl(work,640),imageUrl(work,1700),remoteImageUrl(work,700)].filter(Boolean))];
    let next=0;
    image.onerror=()=>{if(++next<sources.length){image.src=sources[next];return}image.failed=true};
    if(sources.length)image.src=sources[0];else image.failed=true;
  }
  return image;
}
function showSceneImage(image,x,y,w,h,clip=''){
  if(image.style.clipPath!==clip)image.style.clipPath=clip;
  if(image.parentNode!==sceneImages)sceneImages.appendChild(image);
  image.style.left=`${Math.round(x)}px`;image.style.top=`${Math.round(y)}px`;
  image.style.width=`${Math.round(w)}px`;image.style.height=`${Math.round(h)}px`;
  visibleSceneImages.add(image);
}
function syncSceneImages(){
  sceneImages.style.left=canvas.style.left;sceneImages.style.clipPath=canvas.style.clipPath;
  sceneImages.style.transform=canvas.style.transform;
  for(const image of sceneImages.children){const hide=!visibleSceneImages.has(image)||!image.naturalWidth;if(image.hidden!==hide)image.hidden=hide}
}
function drawScenicReproduction(work,x,y,w,h){
  // A room-level record confirms the room, never this wall. Use the same freestanding display as archive images.
  drawScenicObjectImage(work,x,y,w,h);
}
const exhibitionExpired=(item,now=new Date())=>Boolean(item.validThrough&&new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)>item.validThrough);
const parisDay=(now=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
const feteActivityPhase=(now=new Date())=>parisDay(now)<feteProgram.validFrom?'upcoming':exhibitionExpired(feteProgram,now)?'ended':'current';
const terraceSeasonCue=(now=new Date())=>{const month=Number(parisDay(now).slice(5,7));return month>=6&&month<=8?'馆方称露台夏季开放；具体日期、天气和当日状态待核。':'馆方只公布露台夏季开放；当前月份没有现场开放依据，此处仅供数字漫游。'};
const dailyAccessException=(now=new Date())=>evidence.dailyAccessExceptions.find(item=>item.date===parisDay(now)&&item.scope==='whole-museum');
function museumClosure(now=new Date()){
  const exception=dailyAccessException(now);
  if(exception)return {...exception,closureKind:'temporary'};
  const schedule=evidence.regularAccessSchedule,day=parisDay(now);
  const weekday=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Paris',weekday:'short'}).format(now));
  if(!schedule.closedWeekdays.includes(weekday)&&!schedule.closedMonthDays.includes(day.slice(5)))return null;
  return {date:day,status:'closed',sourceId:schedule.sourceId,closureKind:'regular'};
}
function showDailyAccessNotice(now=new Date()){
  const item=museumClosure(now),notice=$('dailyAccessNotice');
  notice.hidden=!item;
  notice.innerHTML=item?`<strong>${item.date} · 奥赛${item.closureKind==='temporary'?'临时':'定期'}闭馆。</strong> 线上漫游照常开放。<a href="${evidence.sources[item.sourceId]}" target="_blank" rel="noopener noreferrer">查看馆方${item.closureKind==='temporary'?'日程':'开放时间'} ↗</a>`:'';
}
function room51ActivityHint(now=new Date()){
  const closure=museumClosure(now);
  if(closure)return `<small>原酒店节庆大厅 · ${closure.date} 全馆${closure.closureKind==='temporary'?'临时':'定期'}闭馆</small><strong>这里仍可虚拟漫游；当天没有现场假期活动 · <a href="${evidence.sources[closure.sourceId]}" target="_blank" rel="noopener noreferrer">馆方${closure.closureKind==='temporary'?'日程':'开放时间'} ↗</a></strong>`;
  const phase=feteActivityPhase(now);
  return phase==='upcoming'?'<small>原酒店节庆大厅 · 假期活动尚未开始</small><strong>馆方预告 10 月 17 日起开展；此前厅内用途待核</strong>':phase==='ended'?'<small>原酒店节庆大厅 · 假期活动资料已过期</small><strong>留意厅内装饰；当季用途待复核</strong>':'<small>原酒店节庆大厅 · 馆方活动安排至 11 月 1 日</small><strong>周二至周日 10–17 时有假期活动；当日请核实</strong>';
}
const programPhase=(item,now=new Date())=>parisDay(now)<item.starts?'upcoming':parisDay(now)>item.validThrough?'ended':'announced-period';
const zoneDatePhase=(zone,now=new Date())=>zone.validThrough?(zone.validFrom&&parisDay(now)<zone.validFrom?'upcoming':exhibitionExpired(zone,now)?'ended':'current'):'undated';
const zoneDisplayName=(zone,now=new Date())=>zoneDatePhase(zone,now)==='ended'?`历史专题 · ${zone.name}`:zone.name;
function holzerRouteCue(r,now=new Date()){
  if(programPhase(evidence.programs.holzerJaiVu,now)!=='announced-period')return '';
  const zoneId=`${r==='6'||r==='7'?'0':'2'}-${r}`;
  const stop=evidence.programs.holzerJaiVu.ledThemeRoute.stops.find(item=>item.candidateZoneIds.includes(zoneId));
  return stop?`${stop.theme} · 请比较图像与文字。此标记是主题学习线索；LED 实际走向${r==='6'||r==='7'?'及所在厅号':''}待核。`:'';
}
const room8cLabel=(now=new Date())=>programPhase(evidence.programs.echosInvisible8c,now)==='upcoming'?'青年视角专题待开展 · 当前陈列待核':programPhase(evidence.programs.echosInvisible8c,now)==='ended'?(programPhase(evidence.programs.leGray8c,now)==='announced-period'?'勒格雷公布展期 · 陈列待核':'当季陈列待复核'):'青年视角专题';
const room33Label=(now=new Date())=>zoneDatePhase(room33Note,now)==='upcoming'?'33 · 布拉克蒙待开展，当前陈列待核':parisDay(now)<=room33Note.validThrough?'33 · 布拉克蒙陈列':programPhase(evidence.programs.vuillardRoom33,now)==='upcoming'?'33 · 换展期，现况待核':programPhase(evidence.programs.vuillardRoom33,now)==='announced-period'?'33 · 维亚尔公布展期，陈列待核':'33 · 陈列资料过期，现况待核';
const room41Label=(now=new Date())=>zoneDatePhase(room41Note,now)==='upcoming'?'41 · 德尼专题预告，当前陈列待核':exhibitionExpired(room41Note,now)?'41 · 德尼历史专题，现况待核':'41 · 德尼纸本陈列';
const holzerRoomLabel=(number,now=new Date())=>programPhase(holzerProgram,now)==='ended'?`${number} ·《J’AI VU》历史专题，现况待核`:`${number} ·《J’AI VU》展场，陈列待核`;
const room8cImageLabel=(now=new Date())=>programPhase(evidence.programs.echosInvisible8c,now)==='upcoming'?'未开展专题数字预览 · 当前陈列待核':programPhase(evidence.programs.echosInvisible8c,now)==='ended'?'历史专题与馆藏档案数字图像 · 原作位置待核':'专题作品数字图像 · 非现场设施，实际墙位待核';
const active8cSecondNote=(now=new Date())=>programPhase(evidence.programs.echosInvisible8c,now)==='ended'?lille8cLeGrayNote:lille8cSecondNote;
const activeRoom33Note=(now=new Date())=>parisDay(now)>=room33NextNote.validFrom?room33NextNote:room33Note;
function nextDisplayFor(zoneId,now=new Date()){
  if(zoneId==='5-33'){
    const next=evidence.programs.vuillardRoom33,phase=programPhase(next,now);
    return `<small>${phase==='upcoming'?'下一档：维亚尔陈列':phase==='announced-period'?'馆方公布的维亚尔陈列期中；布拉克蒙仅为历史数字导览':'维亚尔公布展期已结束，现况待核'} 2026-12-15—2027-03-07；12 月 7–14 日厅况待核 · <a href="${evidence.sources[next.sourceId]}" target="_blank" rel="noopener noreferrer">馆方展讯 ↗</a></small>`;
  }
  if(zoneId==='0-8c'){
    const next=evidence.programs.leGray8c,phase=programPhase(next,now),echoEnded=programPhase(evidence.programs.echosInvisible8c,now)==='ended';
    const status=phase==='upcoming'?'馆方另预告勒格雷摄影陈列':phase==='ended'?'两项公布展期均已结束，现况待核':echoEnded?'勒格雷公布展期中；《Échos de l’Invisible》只作历史数字导览':'两项馆方公布展期重叠；是否共用展厅待核';
    return `<small>${status}；勒格雷 2026-11-10—2027-02-07，不能据此推断另一展已撤下 · <a href="${evidence.sources[next.sourceId]}" target="_blank" rel="noopener noreferrer">勒格雷展讯 ↗</a> · <a href="${evidence.sources[evidence.programs.echosInvisible8c.sourceId]}" target="_blank" rel="noopener noreferrer">《Échos》展讯 ↗</a></small>`;
  }
  return '';
}
// Four directional guide stations preserve turning and walking without claiming artwork wall positions.
const placements={
  fritillaries:{wall:'back',x:790,y:142,lookX:790,lookY:355},
  italian:{wall:'back',x:1040,y:142,lookX:1040,lookY:355},
  self1887:{wall:'back',x:1290,y:142,lookX:1290,lookY:355},
  eugene:{wall:'back',x:1540,y:142,lookX:1540,lookY:355},
  roses:{wall:'back',x:1680,y:142,lookX:1680,lookY:355},
  arlesienne:{wall:'left',x:610,y:139,lookX:670,lookY:360},
  night:{wall:'left',x:610,y:278,lookX:670,lookY:430},
  bedroom:{wall:'right',x:1805,y:139,lookX:1750,lookY:360},
  self1889:{wall:'right',x:1805,y:278,lookX:1750,lookY:430},
  siesta:{wall:'front',x:790,y:492,lookX:790,lookY:430},
  church:{wall:'front',x:1040,y:492,lookX:1040,lookY:430},
  gachet:{wall:'front',x:1290,y:492,lookX:1290,lookY:430},
  cottages:{wall:'front',x:1540,y:492,lookX:1540,lookY:430}
};
for(const work of catalog)work.place=placements[work.id];
$('hotspots').innerHTML=catalog.map(work=>`<button class="hotspot" type="button" data-id="${work.id}" aria-label="靠近《${work.title}》数字导览点"></button>`).join('');
function rect(x,y,w,h,color){
  // Legacy empty guide buttons were painted on the floor; the framed images and proximity prompt now carry that information.
  if((color==='#dce9e4'||color==='#203f54')&&h>=25&&h<=45)return;
  ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
// Architectural pigments are local to each space, never a global colour filter.
// Sources and provisional regions: ORSAY_PALETTE.md. RGB values are pixel-art
// approximations of dated photographs, not surveyed paint specifications.
const galleryPigments={slate:'#51565a',vanGogh:'#28547b',neutral:'#b9b8b2',stone:'#d0c8ba',artNouveau:'#d1d0c8'};
function pigmentShade(color,amount){
  const rgb=color.slice(1).match(/../g).map(value=>parseInt(value,16));
  return '#'+rgb.map(value=>Math.round(amount<0?value*(1+amount):value+(255-value)*amount).toString(16).padStart(2,'0')).join('');
}
const studyScale=H/270;
function studyRect(x,y,w,h,color){rect(x*studyScale,y*studyScale,w*studyScale,h*studyScale,color)}
// Scenery stays visual. The contextual names and uncertainty notes live in the HUD and atlas.
let sceneDebugLabels=typeof location!=='undefined'&&new URLSearchParams(location.search).has('debugLabels');
function label(value,x,y,size,color,face='Georgia'){
  if(!sceneDebugLabels)return;
  ctx.fillStyle=color;ctx.font=`${size}px ${face}`;ctx.fillText(value,x,y);
}
const sceneTypeFace='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
function sceneText(value,x,y,width,size,color,weight=500,align='left',role='label'){
  // Architecture stays pixelated; type is separately rasterised by the browser.
  // The Canvas path also keeps offline exports and non-DOM renderers complete.
  ctx.save();ctx.font=`${weight} ${size}px ${sceneTypeFace}`;
  let text=String(value??'');
  if(ctx.measureText(text).width>width){
    const letters=Array.from(text);
    while(letters.length&&ctx.measureText(letters.join('')+'…').width>width)letters.pop();
    text=letters.join('')+'…';
  }
  const drawn=window.ORSAY_SCENE_TYPE?.show({key:`${x}:${y}:${role}`,text,x,y,width,size,color,weight,align});
  if(!drawn){
    ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='top';
    ctx.fillText(text,x+(align==='center'?width/2:align==='right'?width:0),y);
  }
  ctx.restore();
}
function captionPlate(value,x,y,w,imageStatus='数字图像 · 墙位示意'){
  rect(x+1,y+2,w,29,'#272e2632');rect(x,y,w,29,'#e8dfc9');
  rect(x,y,w,1,'#f9efda');rect(x,y+28,w,1,'#b8ad96');rect(x,y+1,2,27,'#b9a77d');
  sceneText(String(value).replace(/ · 数字图像$/,''),x+7,y+4,w-14,11,'#303c35',600,'left','title');
  sceneText(imageStatus,x+7,y+17,w-14,9,'#625f52',400,'left','credit');
}
function roomPlaque(value,x,y){
  rect(x+2,y+3,39,30,'#19232355');rect(x,y,39,30,'#dfbf84');
  rect(x+1,y+1,37,28,'#253635');rect(x+2,y+2,35,1,'#58605a');
  sceneText(value,x+4,y+5,31,String(value).length>2?13:17,'#f7e6bd',600,'center','room');
}
function wayfindingSign(value,x,y,w=174){
  ctx.save();ctx.font=`600 11px ${sceneTypeFace}`;
  const measured=ctx.measureText(value)?.width;
  const width=Math.min(w,Math.max(48,Math.ceil((Number.isFinite(measured)?measured:value.length*9)+20)));
  ctx.restore();
  rect(x+1,y+2,width,26,'#20332c38');rect(x,y,width,26,'#b69b6f');
  rect(x+1,y+1,width-2,24,'#33463d');rect(x+2,y+2,width-4,1,'#617063');
  sceneText(value,x+9,y+6,width-18,11,'#f3ecd9',600,'center','direction');
}
function framedArtwork(work,x,y,w,h){
  window.ORSAY_RECAST?.screen(ctx,player.zone,x,y,w,h);
  const image=scenicImage(work,{x,width:w}),ready=image.complete&&image.naturalWidth>0&&image.naturalHeight>0;
  // Fit the frame to the image, inside the existing slot. Nothing moves a
  // viewing point or expands into the circulation clearance around that slot.
  const scale=ready?Math.min(w/image.naturalWidth,h/image.naturalHeight):1;
  const iw=ready?Math.max(1,Math.round(image.naturalWidth*scale)):w;
  const ih=ready?Math.max(1,Math.round(image.naturalHeight*scale)):h;
  const left=Math.round(x+(w-iw)/2),top=Math.round(y+(h-ih)/2);
  rect(left-6,top-4,iw+16,ih+16,'#19241e18');rect(left-5,top-3,iw+14,ih+14,'#19241e26');
  rect(left-8,top-8,iw+16,ih+16,'#4b4033');
  rect(left-7,top-7,iw+14,ih+14,'#a78a5b');
  rect(left-7,top-7,iw+14,1,'#e0cca0');rect(left-7,top-6,1,ih+12,'#c5ad7e');
  rect(left+iw+6,top-6,1,ih+13,'#6f593c');rect(left-6,top+ih+6,iw+12,1,'#6f593c');
  rect(left-5,top-5,iw+10,ih+10,'#786044');rect(left-4,top-4,iw+8,ih+8,'#baa174');
  rect(left-3,top-3,iw+6,ih+6,'#554b3d');rect(left-2,top-2,iw+4,ih+4,'#e1d7be');
  if(iw>=60&&ih>=55){
    rect(left-6,top-6,iw+12,2,'#edcf89');
    rect(left-6,top-4,2,ih+8,'#dcb97b');
    rect(left-6,top+ih+4,iw+12,2,'#75512e');
    rect(left+iw+4,top-4,2,ih+8,'#624629');
    for(const a of [left-8,left+iw])for(const b of [top-8,top+ih]){
      rect(a,b,8,8,'#846138');rect(a+1,b+1,6,5,'#dbb36c');
      rect(a+2,b+2,3,2,'#fff0b6');rect(a+5,b+5,2,2,'#59391e');
    }
  }
  window.ORSAY_ATELIER?.frame(ctx,left,top,iw,ih);
  rect(left,top,iw,ih,'#c9c3b5');showSceneImage(image,left,top,iw,ih);
  if(ready)ctx.drawImage(image,left,top,iw,ih);
  else sceneText(image.failed?'图片暂缺':'加载中',left+5,top+ih/2-5,Math.max(12,iw-10),9,'#465349',400);
  return {x:left,y:top,w:iw,h:ih,image};
}
function paintedUpperGallery(x=0){
  // Use the room being drawn, not the avatar's x, in the continuous 35–37 scene.
  // Regional material evidence does not establish exact roof bays or wall positions.
  return westZones.includes(player.zone)&&player.zone!=='west28'||player.zone==='main'&&x<ROOM37_END;
}
function ceiling(x1=0,x2=ROOM37_END){
  if(paintedUpperGallery(x1)){
    // Regional architectural study: diffuse glazing, charcoal ribs and a
    // shallow soffit, not a measured reconstruction of individual roof bays.
    const left=x1===35?0:x1,right=westZones.includes(player.zone)?Math.min(x2+35,westWidth()):x2;
    ctx.save();ctx.beginPath();ctx.rect(left,0,right-left,100);ctx.clip();
    rect(left,0,right-left,88,'#cbd2d3');rect(left,0,right-left,7,'#292f33');
    const phase=window.ORSAY_CONTINUOUS_ROOMS?.offset()||0;
    for(let x=Math.floor((left+phase)/142)*142+8-phase;x<right;x+=142){
      rect(x,9,130,57,'#e1e6e4');rect(x+5,14,120,43,'#eceee8');
      rect(x+6,21,117,2,'#d7dedc');rect(x+6,46,117,2,'#dce2de');
      rect(x+61,9,3,57,'#a2afb1');
      polygon([[x+126,7],[x+136,7],[x+130,70],[x+120,70]],'#3e474c');
      rect(x+123,9,2,49,'#727f83');
    }
    rect(left,66,right-left,10,'#333c40');rect(left,76,right-left,3,'#899396');
    rect(left,79,right-left,16,'#454c50');rect(left,95,right-left,5,'#30373a');ctx.restore();
    return;
  }
  const left=x1/studyScale,right=x2/studyScale,width=right-left;
  studyRect(left,0,width,32,'#43484b');studyRect(left,0,width,6,'#292d30');
  for(let x=left+8;x<right;x+=56){
    studyRect(x,5,42,21,'#7e878a');studyRect(x+2,7,38,17,'#c5d1d4');
    studyRect(x+4,9,34,13,'#e1e6e6');studyRect(x+19,5,3,22,'#50595e');
  }
  studyRect(left,29,width,8,'#858987');studyRect(left,37,width,7,'#d9d8d0');
}
function quietWoodFloor(x,width,dark=true){
  // Long boards keep the walkable plane quiet. Grain is deterministic, so it
  // never shimmers as the avatar moves or changes direction.
  const boards=dark?['#6e6052','#716254','#746557','#6b5e52']:['#9b896f','#9e8c73','#a18e75','#98866e'];
  ctx.save();ctx.beginPath();ctx.rect(x,415,width,205);ctx.clip();
  rect(x,415,width,205,boards[0]);
  for(let row=0,y=417;y<620;y+=18,row++){
    for(let col=0,left=x-174+(row%3)*58;left<x+width;left+=174,col++){
      const index=(row*3+col*7)%4;
      rect(left,y,173,17,boards[index]);
      rect(left,y,173,1,dark?'#423d373b':'#75665030');
      rect(left+172,y,1,18,dark?'#453e353f':'#6c604b3f');
      rect(left+8,y+5,76+(col%3)*19,1,'#d2c2aa18');
      rect(left+35,y+11,105-(row%3)*13,1,'#302c2414');
      if((row+col)%3===0)rect(left+18,y+8,38,1,'#c6b59d16');
    }
  }
  rect(x,415,width,5,'#252a286b');rect(x,420,width,5,'#252a2829');
  rect(x,425,width,7,'#252a2812');
  for(let band=0;band<5;band++)rect(x,575+band*9,width,9,'#232a26'+['04','07','0a','0d','11'][band]);
  ctx.restore();
}
function floor(){
  const darkWood=player.zone==='main'||westZones.includes(player.zone)||player.zone==='wing'||wingPortals.some(p=>player.zone==='room'+p.number);
  rect(0,281,W,135,galleryPigments.neutral);
  // The 2024 decorative-arts photographs show stone walking surfaces; only
  // the furniture display platforms are wood. No per-room tile survey exists.
  if(['61','62','63','64','65','66'].some(number=>player.zone==='room'+number)){
    rect(0,415,W,205,'#aaa79f');rect(0,415,W,5,'#777872');
    for(let row=0,y=425;y<620;y+=39,row++)for(let x=(row%2)*72-144;x<W;x+=144){
      rect(x+2,y,141,37,row%3===0?'#b5b1a9':row%3===1?'#a9a8a3':'#b2aaa1');
      rect(x+3,y,139,1,'#d3cec3');rect(x+7,y+29,128,1,'#918d8633');
    }
    return;
  }
  // Preserve each region's existing light/dark wood choice. For areas without
  // material evidence this remains a visual study, not a new surveyed floor.
  quietWoodFloor(0,W,darkWood);
}
function wall(x1,x2,color=galleryPigments.neutral){
  const width=x2-x1;
  const tone=color,shadow=pigmentShade(tone,-.18),light=pigmentShade(tone,.12),edge=pigmentShade(tone,-.3);
  ceiling(x1,x2);
  rect(Math.max(0,x1-35),100,width+70,315,tone);
  if(paintedUpperGallery(x1)){
    // Painted partitions have broad quiet surfaces, unlike the masonry study.
    // Preserve the gallery's sourced slate pigment and the existing art/door positions.
    for(let n=0;n<5;n++)rect(x1-35,100+n*5,width+70,5,'#111a21'+['22','16','0e','08','04'][n]);
    for(let y=132;y<382;y+=31)for(let x=x1+23+(y%3)*13;x<x2;x+=97){
      rect(x,y,17,1,'#e4e7df05');rect(x+41,y+12,9,1,'#101c2506');
    }
    rect(x1-35,394,width+70,14,pigmentShade(tone,-.13));
    rect(x1-35,394,width+70,2,pigmentShade(tone,.06));
    rect(x1-35,408,width+70,7,'#30373a');
    return;
  }
  const left=x1/studyScale,right=x2/studyScale,logicalWidth=right-left;
  // Quiet material joints are anchored in world space. Fewer, finer courses
  // leave the pictures dominant rather than resembling a tiled wallpaper.
  for(let row=0,y=52;y<158;y+=23,row++){
    studyRect(left,y,logicalWidth,.45,pigmentShade(tone,.055));
    studyRect(left,y+.45,logicalWidth,.35,pigmentShade(tone,-.035));
    for(let x=Math.floor(left/92)*92+(row%2)*46;x<right;x+=92){
      if(x>=left)studyRect(x,y,.4,23,pigmentShade(tone,-.025));
    }
  }
  for(let y=118;y<385;y+=41)for(let x=x1+23+(y%5)*17;x<x2;x+=137){
    rect(x,y,11,1,'#fff8eb07');rect(x+51,y+17,7,1,'#30373506');
  }
  for(let segment=left;segment<right;segment+=480){
    for(const offset of [52,171,306,428]){
      const x=segment+offset;if(x>=right)continue;
      studyRect(x-9,40,20,123,pigmentShade(tone,-.09));
      studyRect(x-8,40,16,120,shadow);studyRect(x-6,40,12,119,light);
      studyRect(x-6,46,1,107,pigmentShade(tone,.18));studyRect(x+5,46,1,107,pigmentShade(tone,-.06));
      studyRect(x-11,41,22,3,pigmentShade(tone,.2));studyRect(x-9,44,18,2,pigmentShade(tone,.075));
      studyRect(x-9,155,18,5,shadow);studyRect(x-11,160,22,3,light);
      studyRect(x-11,163,22,2,edge);
    }
  }
  studyRect(left,159,logicalWidth,8,edge);studyRect(left,166,logicalWidth,5,light);
  studyRect(left,171,logicalWidth,10,shadow);
}
function artworkLight(centerX,top){
  if(window.ORSAY_GROUND_GALLERY_ART?.drawArtworkLight(player.zone,centerX,top))return;
  if(paintedUpperGallery(centerX)){
    // A small dark fitting and restrained stepped spill leave the painting dominant.
    rect(centerX-2,top-59,4,16,'#343c40');rect(centerX-12,top-47,24,8,'#3c4448');
    rect(centerX-10,top-46,20,2,'#748084');rect(centerX-9,top-39,18,3,'#d7cba7');
    for(let n=0;n<4;n++){
      const half=30+n*12;
      polygon([[centerX-9,top-35],[centerX+9,top-35],[centerX+half,top+102],[centerX-half,top+102]],'#f4e4ba04');
    }
    rect(centerX-54,top+7,108,79,'#f0ead805');return;
  }
  const s=studyScale;
  rect(centerX-3*s,top-30*s,6*s,4*s,'#6a6f5f');rect(centerX-s,top-26*s,2*s,8*s,'#947e5c');
  rect(centerX-6*s,top-18*s,12*s,2*s,'#a17c4a');rect(centerX-14*s,top-16*s,28*s,5*s,'#d4b27b');
  rect(centerX-24*s,top-10*s,48*s,45*s,'#f4e1b41a');
}
function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...points[0]);for(const point of points.slice(1))ctx.lineTo(...point);ctx.closePath();ctx.fill()}
function sideWalls(){
  polygon([[ROOM_START+12,106],[ROOM_START+118,145],[ROOM_START+118,415],[ROOM_START+12,445]],pigmentShade(galleryPigments.vanGogh,-.2));
  polygon([[ROOM_END-12,106],[ROOM_END-118,145],[ROOM_END-118,415],[ROOM_END-12,445]],pigmentShade(galleryPigments.vanGogh,-.1));
  rect(ROOM_START+114,145,4,270,'#647783');rect(ROOM_END-118,145,4,270,'#647783');
}
function frontWall(){
  if(window.ORSAY_RECAST?.cutaway(ctx,'5-36',ROOM_START+118,ROOM_END-118))return;
  if(window.ORSAY_IMPRESSIONIST_ART?.drawForeground({zone:'5-36',left:ROOM_START+118,right:ROOM_END-118,height:H}))return;
  rect(ROOM_START+118,501,ROOM_END-ROOM_START-236,119,pigmentShade(galleryPigments.vanGogh,-.1));
  rect(ROOM_START+118,501,ROOM_END-ROOM_START-236,5,'#788b99');
  rect(ROOM_START+118,506,ROOM_END-ROOM_START-236,4,'#344b60');
  rect(ROOM_START+118,611,ROOM_END-ROOM_START-236,9,'#263c4d');
}
function frame(work){
  const p=work.place,w=p.wall==='back'?128:p.wall==='front'?113:75,h=p.wall==='back'?112:p.wall==='front'?59:82;
  const x=p.x-w/2,y=p.wall==='front'?514:p.y-h/2+110;
  if(p.wall==='back')artworkLight(x+w/2,y);
  const painted=framedArtwork(work,x,y,w,h),image=painted.image;
  const plateWidth=Math.max(104,w+8);
  captionPlate(`${work.title} · 数字图像`,x+(w-plateWidth)/2,y+h+16,plateWidth,image.failed?'数字图像 · 暂不可用':image.complete&&image.naturalWidth?'数字图像 · 墙位示意':'数字图像 · 加载中');
  if(visited.has(work.id))rect(painted.x+painted.w-10,painted.y+5,4,4,'#e7b66b');
}
function doorwayWash(x){
  for(const [left,right,darkAtStart] of [[x-140,x-57,false],[x+57,x+140,true]]){
    const gradient=ctx.createLinearGradient(left,0,right,0);
    if(gradient?.addColorStop){
      gradient.addColorStop(0,darkAtStart?'#1b292bd9':'#1b292b00');
      gradient.addColorStop(.72,'#2933339c');
      gradient.addColorStop(1,darkAtStart?'#1b292b00':'#1b292bd9');
      ctx.fillStyle=gradient;ctx.fillRect(left,122,right-left,293);
    }else{
      for(let i=0;i<5;i++)rect(left+i*(right-left)/5,122,(right-left)/5,293,darkAtStart?'#1b292b66':'#1b292b44');
    }
  }
}
function galleryDoor(x){
  const exits=sideExitDirections(),span=navigationSceneWidth();
  if((x===90&&exits.left)||(x===span-90&&exits.right))return;
  if(player.zone==='groundAisle'&&window.ORSAY_PUBLIC_AREAS_ART){window.ORSAY_PUBLIC_AREAS_ART.drawNaveDoor(x);return}
  if(window.ORSAY_GROUND_GALLERY_ART?.drawDoor(player.zone,x,'door'))return;
  doorwayWash(x);
  rect(x-57,122,114,293,'#827e73');rect(x-51,127,102,288,'#c2bcad');
  rect(x-44,135,88,280,'#394247');rect(x-33,146,66,269,'#535d60');
  rect(x-30,149,60,193,'#8e9693');rect(x-30,149,60,2,'#adb1a7');
  rect(x-30,338,60,4,'#62665d');rect(x-30,342,60,73,'#9b8b73');
  polygon([[x-13,342],[x-12,342],[x-24,415],[x-25,415]],'#766e5b55');
  polygon([[x+12,342],[x+13,342],[x+25,415],[x+24,415]],'#766e5b55');
  rect(x-30,343,60,1,'#c6b79b');
  polygon([[x-44,135],[x-30,149],[x-30,415],[x-44,415]],'#69736f');
  polygon([[x+30,149],[x+44,135],[x+44,415],[x+30,415]],'#4a5353');
  rect(x-57,122,114,5,'#e5ddca');rect(x-51,128,3,283,'#dad0ba');
  rect(x+48,128,3,283,'#8c8779');rect(x-57,411,114,5,'#c4b69a');
  polygon([[x-43,416],[x+43,416],[x+64,452],[x-64,452]],'#aa987c');
  rect(x-43,416,86,2,'#d8c9ab');
  polygon([[x-44,419],[x+44,419],[x+60,449],[x-60,449]],'#a9997e');
  rect(x-57,452,114,1,'#6b605035');
}
// Landmark rooms share the walkable threshold, while their smaller openings leave
// room for architecture above. No stairs are implied by a same-floor doorway.
function landmarkDoor(x,width=86,top=226){
  const half=Math.round(width/2),height=415-top;
  rect(x-half-9,top-9,width+18,height+17,'#bbaa8b');
  rect(x-half-5,top-5,width+10,height+9,'#e4d7bb');
  rect(x-half,top,width,height,'#354046');
  rect(x-half+8,top+10,width-16,height-10,'#596765');
  rect(x-half+15,top+18,width-30,height-18,'#949c93');
  rect(x-half+15,385,width-30,30,'#9c907a');
  rect(x-half+15,382,width-30,3,'#73766b');
  polygon([[x-half,top],[x-half+15,top+18],[x-half+15,415],[x-half,415]],'#6e7771');
  polygon([[x+half-15,top+18],[x+half,top],[x+half,415],[x+half-15,415]],'#45504e');
  rect(x-half,top,3,height,'#c3c2af');rect(x+half-3,top,3,height,'#7d8679');
  rect(x-half-9,top-9,width+18,5,'#f0e4c8');
  rect(x-half-3,413,width+6,6,'#cdbb98');
  polygon([[x-half+3,420],[x+half-3,420],[x+half+20,449],[x-half-20,449]],'#d5b78a66');
  rect(x-half-5,419,width+10,3,'#5b5d4c');
}
function galleryOpening(x){
  // The visitor plan shows a continuous fifth-floor gallery with offset partitions; exact opening widths are unknown.
  const exits=sideExitDirections(),span=navigationSceneWidth();
  if((x<=90&&exits.left)||(x>=span-90&&exits.right))return;
  if(player.zone==='groundAisle'&&window.ORSAY_PUBLIC_AREAS_ART){window.ORSAY_PUBLIC_AREAS_ART.drawNaveDoor(x);return}
  if(window.ORSAY_GROUND_GALLERY_ART?.drawDoor(player.zone,x,'opening'))return;
  doorwayWash(x);
  rect(x-47,133,94,282,'#394247');rect(x-32,147,64,268,'#8e9693');
  rect(x-32,338,64,4,'#62665d');rect(x-32,342,64,73,'#9b8b73');
  polygon([[x-47,133],[x-32,147],[x-32,415],[x-47,415]],'#69736f');
  polygon([[x+32,147],[x+47,133],[x+47,415],[x+32,415]],'#4a5353');
  polygon([[x-12,342],[x-11,342],[x-24,415],[x-25,415]],'#766e5b55');
  polygon([[x+11,342],[x+12,342],[x+25,415],[x+24,415]],'#766e5b55');
  rect(x-57,122,114,11,'#c8c1af');rect(x-57,122,114,4,'#e5ddca');
  rect(x-57,133,10,282,'#b1aa99');rect(x-54,133,3,282,'#dad0ba');
  rect(x+47,133,10,282,'#8c8779');rect(x+47,133,3,282,'#c0b7a3');
  polygon([[x-47,417],[x+47,417],[x+68,463],[x-68,463]],'#aa987c');
  rect(x-47,415,94,3,'#d8c9ab');
}
function navigationSceneWidth(){
  if(['wing','westMiddleWing','middleSouthWing','terrace1870'].includes(player.zone))return WING_W;
  if(player.zone==='middleWing'||player.zone==='terrace1880')return MIDDLE_W;
  if(['main','groundAisle','lille1','lille2','seine1','seine2','tempI'].includes(player.zone))return W;
  if(player.zone==='rodin')return RODIN_W;
  return westZones.includes(player.zone)?westWidth():SIDE_W;
}
function sideExitDirections(){
  const zone=player.zone,number=room();
  const left=['main','west28','core2','coreC2','coreC5','groundAisle','groundEntrance','lille1','lille2','pav3','pav4','rodin','terrace1870','westMiddleWing','middleSouthWing','room67','middleWing','terrace1880','museumRestaurant','room40','room69b'].includes(zone)||westZones.includes(zone)&&zone!=='west28'||!!(cachinBayPrev[number]||middleEastPrev[number]||middleSouthInnerPrev[number]||middleSouthOuterPrev[number]||lilleInnerBayPrev[number]||groundRealismPrev[number]||groundClassicPrev[number]||westMiddleInnerPrev[number]||westMiddleOuterPrev[number]);
  const right=['wing','core0','core2','core3','core4','core5','coreC0','coreC2','coreD2','groundAisle','groundEntrance','lille1','rodin','terrace1870','westMiddleWing','middleSouthWing','feteHall','medalBridge','room67','middleWing','terrace1880','room39','room69a'].includes(zone)||westZones.includes(zone)||!!(cachinBayNext[number]||middleEastNext[number]||middleSouthInnerNext[number]||middleSouthOuterNext[number]||lilleInnerBayNext[number]||groundRealismNext[number]||groundClassicNext[number]||westMiddleInnerNext[number]||westMiddleOuterNext[number]);
  return {left,right};
}
// Painted directions sit on the foreground threshold, below the avatar's
// lowest walk-cycle pixel. Their anchors never jump when the visitor approaches.
function exitArrowPoints(direction,cx,cy=594){
  const points=[[-3,-9],[3,-9],[3,0],[10,0],[0,10],[-10,0],[-3,0]];
  return points.map(([x,y])=>direction==='up'?[cx+x,cy-y]:direction==='left'?[cx-y,cy+x]:direction==='right'?[cx+y,cy-x]:[cx+x,cy+y]);
}
function drawExitArrow(direction,x,highlight=false){
  const route=activeWalkExit();
  if(route){
    if(route.direction===direction&&Math.abs(x-route.x)<=52)return;
    highlight=false;
  }
  const points=exitArrowPoints(direction,x);
  ctx.save();
  polygon(points.map(([ax,ay])=>[ax,ay+1]),'#242b2b40');
  polygon(points,highlight?'#f3e5c4':'#d8c9a8');
  ctx.strokeStyle=highlight?'#847552':'#777361';ctx.lineWidth=1;ctx.stroke();
  ctx.restore();
}
function activeWalkExit(){
  if(!walkTargetId||mapInTransit()||window.ORSAY_CONTINUOUS_ROOMS?.capturing)return null;
  const path=currentWalkPath(currentAtlasZoneId());
  return path?.length>1?walkStepPortal(path[0],path[1],avoidDemoStairs):null;
}
function drawWalkExit(){
  const portal=activeWalkExit();
  if(!portal)return;
  const path=currentWalkPath(currentAtlasZoneId());
  const compass=`${walkStepCue(path[0],path[1],avoidDemoStairs,portal)} · ${mapPlaceName(walkTargetId)}`;
  if($('walkCompassText').textContent!==compass)$('walkCompassText').textContent=compass;
  const {direction,x}=portal,y=direction==='up'?449:594;
  // One accent belongs to the next threshold. The small outline still reads on pale flooring.
  ctx.save();
  polygon([[x,y-16],[x+16,y],[x,y+16],[x-16,y]],'#374a40');
  ctx.strokeStyle='#cfa458';ctx.lineWidth=1.5;ctx.stroke();
  polygon(exitArrowPoints(direction,x,y),'#f5d697');
  ctx.restore();
}
function sidePassage(side,span){
  if(player.zone.startsWith('room')&&window.ORSAY_CONTINUOUS_ROOMS?.seam(side))return;
  // The Lille labels divide one continuous gallery; do not invent a doorway at its seam.
  if(player.zone==='lille1'&&side==='right'||player.zone==='lille2'&&side==='left'){drawExitArrow(side,side==='left'?40:span-40,side==='left'?player.x<160:player.x>span-160);return}
  const stairMouth=player.zone==='rodin'&&side==='left'||['core2','coreC0'].includes(player.zone)&&side==='right';
  const besideCafeStair=player.zone==='groundAisle'&&side==='right';
  if(window.ORSAY_RECAST?.side(side,span,stairMouth)){
    drawExitArrow(side,side==='left'?40:span-40,side==='left'?player.x<160:player.x>span-160);return;
  }
  if(!stairMouth&&!besideCafeStair){
    const left=side==='left',near=left?player.x<160:player.x>span-160;
    const refined=window.ORSAY_GROUND_GALLERY_ART?.drawSidePassage?.(player.zone,side,span)
      ||window.ORSAY_MIDDLE_GALLERY_ART?.drawDoor?.(player.zone,left?0:span,'side-'+side,span)
      ||window.ORSAY_UPPER_GALLERY_ART?.drawSideJamb?.(player.zone,side,span,near);
    if(refined){drawExitArrow(side,left?40:span-40,near);return}
    // A lateral wall reveal meets uninterrupted flooring. The former short
    // black box read as furniture; a narrow full-height jamb reads as an exit.
    const jamb=left?48:span-62;
    rect(left?0:span-48,190,48,225,'#66706d');
    rect(left?0:span-34,201,34,214,'#7e8881');
    rect(left?0:span-34,385,34,30,'#938773');
    polygon(left?[[34,201],[48,190],[48,415],[34,415]]:[[span-48,190],[span-34,201],[span-34,415],[span-48,415]],'#aaa99b');
    rect(jamb,185,14,230,'#d4cbb6');rect(jamb,185,3,230,'#e6ddc7');
    rect(jamb+11,189,3,226,'#928d7f');rect(jamb-3,183,20,6,'#dfd6c1');
    rect(left?0:span-48,415,48,3,'#c9baa0');
    polygon(left?[[0,418],[48,418],[70,453],[0,453]]:[[span-48,418],[span,418],[span,453],[span-70,453]],'#7168531a');
    if(near)rect(jamb+(left?9:2),211,2,189,'#ead8b2');
    drawExitArrow(side,left?40:span-40,near);return;
  }
  if(player.zone==='groundAisle'&&side==='right'){
    // The entrance-side passage stays beside the cafe stair, not over its last treads.
    rect(span-60,370,60,82,'#30443f');rect(span-55,378,55,64,'#233a38');
    rect(span-64,365,8,89,'#dbcbae');rect(span-61,372,3,76,'#a79476');
    polygon([[span-56,440],[span,440],[span,530],[span-62,530]],'#9c825f');
    rect(span-60,440,60,4,'#ddcca8');
    drawExitArrow('right',span-28,player.x>span-160);return;
  }
  const x=side==='left'?0:span-84;
  rect(x,370,84,82,'#30443f');rect(x+(side==='left'?0:14),378,70,64,'#233a38');
  rect(x+(side==='left'?68:0),365,16,89,'#dbcbae');
  rect(x+(side==='left'?73:5),372,5,76,'#a79476');
  polygon(side==='left'?[[0,440],[80,440],[130,530],[0,530]]:[[span-80,440],[span,440],[span,530],[span-130,530]],'#9c825f');
  const levelLandmark=!(player.zone==='rodin'&&side==='left'||['core2','coreC0'].includes(player.zone)&&side==='right');
  if(levelLandmark){
    // Continuous planks distinguish same-floor passages from the Rodin stair.
    for(let y=460;y<530;y+=30){
      rect(side==='left'?0:span-105,y,105,1,'#cdb18a77');
      rect(side==='left'?42:span-64,y+3,2,23,'#755e452e');
    }
  }else for(let y=451;y<530;y+=12)rect(side==='left'?0:span-105,y,105,2,'#d1ad79');
  rect(side==='left'?0:span-91,439,91,5,'#ddcca8');
  drawExitArrow(side,side==='left'?40:span-40);
}
function closedGalleryEnd(side,span,at){
  const x=side==='left'?at-21:at;
  rect(x,145,21,300,'#e4d7bb');rect(x+4,145,6,280,'#b9ab90');
  rect(side==='left'?0:at+21,415,side==='left'?x:span-at-21,13,'#9c8a70');
  rect(side==='left'?0:at+21,428,side==='left'?x:span-at-21,7,'#665948');
}
function floorPassage(x,kind='walk'){
  if(kind==='walk'){
    if(window.ORSAY_THRESHOLDS?.runner(ctx,x,88))return;
    if(window.ORSAY_GROUND_GALLERY_ART?.drawFloorPassage?.(player.zone,x)
      ||window.ORSAY_MIDDLE_GALLERY_ART?.drawDoor?.(player.zone,x,'floor')
      ||window.ORSAY_UPPER_GALLERY_ART?.drawFloorJamb?.(player.zone,x,86,514))return;
    // A cutaway opening toward the viewer: continuous floor, never a stair or a back-wall door.
    polygon([[x-43,514],[x+43,514],[x+72,620],[x-72,620]],'#ead3aa22');
    polygon([[x-51,514],[x-44,514],[x-66,620],[x-74,620]],'#c7b18a');
    polygon([[x+44,514],[x+51,514],[x+74,620],[x+66,620]],'#c7b18a');
    rect(x-70,608,140,4,'#544d3b66');return;
  }
  if(kind==='stair'&&window.ORSAY_RECAST?.foreStair(x)){
    drawExitArrow('down',x,Math.abs(player.x-x)<65);return;
  }
  const end=kind==='stair'?542:483;
  polygon([[x-55,419],[x+55,419],[x+83,end],[x-83,end]],'#354941');
  polygon([[x-43,427],[x+43,427],[x+65,end-8],[x-65,end-8]],'#917d62');
  rect(x-56,419,112,5,'#eadbb9');rect(x-78,end-6,156,5,'#5b5a4c');
  if(kind==='stair'){
    for(let n=0;n<6;n++){const spread=45+n*6,y=430+n*17;rect(x-spread,y,spread*2,8,n%2?'#d8c39d':'#bda984');rect(x-spread,y+8,spread*2,4,'#5b6258')}
    polygon([[x-61,426],[x-55,426],[x-78,539],[x-84,539]],'#b8a078');
    polygon([[x+55,426],[x+61,426],[x+84,539],[x+78,539]],'#b8a078');
    drawExitArrow('down',x);
  }else for(let n=0;n<3;n++)rect(x-39-n*7,440+n*12,78+n*14,2,'#d4b78b');
}
function temporaryDoor(x){
  if(window.ORSAY_RECAST?.portal(ctx,x,110,145))return;
  if(window.ORSAY_GROUND_GALLERY_ART?.drawDoor(player.zone,x,'temporary'))return;
  doorwayWash(x);rect(x-55,122,110,293,'#453e44');rect(x-47,133,94,282,'#64565d');
  rect(x-36,146,72,267,'#293d3c');rect(x-47,133,14,280,'#aa8298');rect(x+33,133,14,280,'#aa8298');
  rect(x-55,413,110,8,'#dfcfb0');polygon([[x-40,421],[x+40,421],[x+65,474],[x-65,474]],'#8d7867');
  polygon([[x,230],[x+6,238],[x,246],[x-6,238]],'#d9b878');
}
function liftDetails(x,y,w,h,level){
  rect(x-7,y-8,w+14,6,'#eadfc5');rect(x-7,y-2,6,h+6,'#ae9774');rect(x+w+1,y-2,6,h+6,'#ae9774');
  rect(x+w/2-2,y+8,4,h-25,'#263d3b');rect(x+8,y+h-11,w-16,5,'#c3b18f');
  rect(x+w+9,y+Math.round(h*.54),15,26,'#d9c9a9');rect(x+w+13,y+Math.round(h*.54)+6,7,7,'#526861');
  rect(x+w/2-18,y-34,36,22,'#344941');rect(x+w/2-15,y-31,30,16,'#e8dbc0');
  ctx.fillStyle='#3e544a';ctx.font='12px Georgia,serif';ctx.fillText(level,x+w/2-7,y-18);
}
function stairEntrance(x,y,w,h){
  rect(x-7,y-8,w+14,h+15,'#d8c7a7');rect(x,y,w,h,'#344640');
  polygon([[x+12,y+h-9],[x+w-12,y+h-9],[x+w-31,y+30],[x+31,y+30]],'#273a38');
  for(let n=0;n<6;n++){const inset=14+n*4,stepY=y+h-20-n*23;rect(x+inset,stepY,w-inset*2,7,'#d2bc97');rect(x+inset,stepY+7,w-inset*2,4,'#617169')}
  polygon([[x+9,y+h-13],[x+15,y+h-13],[x+35,y+35],[x+30,y+35]],'#d4b985');
  polygon([[x+w-15,y+h-13],[x+w-9,y+h-13],[x+w-30,y+35],[x+w-35,y+35]],'#d4b985');
  rect(x-7,y+h+7,w+14,5,'#6e624f');
}
function schematicStairEntrance(x,y,w,h,direction){
  // C/T use neutral illustrative finishes; only the route direction is established.
  // The same footprint is retained. Tread count, landing shape and rails are not measured.
  const base=y+h,down=direction==='down';
  rect(x-7,y-8,w+14,h+15,'#7d827e');rect(x-4,y-5,w+8,h+9,'#c7c9c1');
  rect(x,y,w,h,'#343e40');rect(x+11,y+11,w-22,h-31,'#68706e');
  polygon([[x+11,y+11],[x+w-13,y+11],[x+w-25,y+25],[x+25,y+25]],'#505a59');
  rect(x+25,y+25,w-50,down?h-105:62,'#566160');
  rect(x+w-25,y+22,12,down?h-64:70,'#414d4d');
  if(down){
    // Treads disappear below the threshold; no ascending ladder against the back wall.
    polygon([[x+13,base-22],[x+w-14,base-22],[x+w-29,base-79],[x+29,base-79]],'#253839');
    const colors=['#b3b6aa','#9ba69d','#87978d','#70857b','#5e786d'];
    for(let n=4;n>=0;n--){
      const left=x+16+n*3,right=x+w-17-n*3,front=base-25-n*9;
      polygon([[left,front],[right,front],[right-3,front-7],[left+3,front-7]],colors[n]);
      rect(left+3,front-8,right-left-6,2,'#344b44');rect(left,front,right-left,1,'#c4ccba66');
    }
    for(let n=0;n<3;n++){const px=x+w-17-n*6,foot=base-22-n*18;rect(px,foot-31,3,31,'#455b53');rect(px,foot-31,1,29,'#b8c1b2')}
    polygon([[x+w-18,base-53],[x+w-31,base-89],[x+w-28,base-91],[x+w-15,base-54]],'#bdc5b5');
  }else{
    // The raised flight ends on a partially occluded landing, rather than on a blank wall.
    polygon([[x+29,y+76],[x+w-15,y+76],[x+w-15,y+61],[x+38,y+61]],'#979f94');
    rect(x+w-23,y+25,10,42,'#4c5858');rect(x+w-23,y+65,10,3,'#b3b9ab');
    polygon([[x+15,base-25],[x+w-15,base-25],[x+w-26,y+77],[x+30,y+77]],'#505e5b');
    for(let n=4;n>=0;n--){
      const left=x+17+n*3,right=x+w-16-n*2,front=base-33-n*17;
      polygon([[left,front],[right,front],[right-2,front-8],[left+3,front-8]],n%2?'#b0b5a8':'#c0c3b6');
      rect(left,front,right-left,7,'#808b83');rect(left,front,right-left,2,'#d1d4c4');rect(left,front+6,right-left,2,'#58665f');
    }
    for(let n=0;n<3;n++){const px=x+w-17-n*4,foot=base-25-n*34;rect(px,foot-34,3,34,'#465c54');rect(px,foot-34,1,32,'#b9c2b2')}
    polygon([[x+w-18,base-58],[x+w-26,base-126],[x+w-23,base-128],[x+w-15,base-59]],'#bbc4b3');
  }
  const landing=down?22:25;
  polygon([[x+11,base-landing],[x+w-13,base-landing],[x+w,base],[x,base]],'#a5ad9f');
  polygon([[x,y],[x+11,y+11],[x+11,base-landing],[x,base]],'#afb5ac');
  polygon([[x+w,y],[x+w-13,y+11],[x+w-13,base-landing],[x+w,base]],'#74817a');
  rect(x+9,y+13,2,h-landing-13,'#d2d6c9');rect(x+w-13,y+13,2,h-landing-13,'#53685c');
  rect(x-4,y-5,w+8,3,'#e0e1d6');rect(x-4,y-2,3,h+6,'#bfc6b8');
  rect(x-4,base,w+8,4,'#c2c7b7');rect(x-4,base+4,w+8,3,'#667368');
  polygon([[x-4,base+7],[x+w+4,base+7],[x+w+13,base+14],[x+5,base+14]],'#36444920');
}
function drawSideAffordances(){
  const {left,right}=sideExitDirections(),span=navigationSceneWidth();
  if(left)sidePassage('left',span);
  if(right)sidePassage('right',span);
  const stairSide=player.zone==='rodin'?'left':['core2','coreC0'].includes(player.zone)?'right':null;
  if(stairSide&&!window.ORSAY_THRESHOLDS){
    const edge=stairSide==='left'?0:span-84;
    for(let n=0;n<4;n++)rect(edge+(stairSide==='left'?0:8),385+n*15,76,5,n%2?'#cfb68d':'#e2cba2');
    rect(edge+(stairSide==='left'?72:7),350,5,98,'#c6ad80');
  }
}
function downwardExitPositions(){
  if(stairWalk||cachinBendWalk)return [];
  const zone=player.zone,number=room();
  if(zone==='groundEntrance')return [700];
  if(zone==='seine1')return [180];
  if(zone==='seine2')return seinePortals.map(portal=>portal.x);
  if(zone==='lille1')return lillePortals.map(portal=>portal.x);
  if(zone==='lille2')return lille2Portals.filter(portal=>portal.side==='down').map(portal=>portal.x);
  if(zone==='groundAisle')return [...groundLillePortals,...groundPortals].map(portal=>portal.x).concat(GROUND_CAFE_PORTAL_X);
  if(zone==='wing')return wingPortals.filter(portal=>portal.side==='down').map(portal=>portal.x).concat(player.x>CACHIN_BEND_X?[CACHIN_BEND_X+45]:[]);
  if(zone==='middleWing'||zone==='terrace1880')return middlePortals.map(portal=>portal.x);
  if(zone==='middleSouthWing')return middleSouthPortals.map(portal=>portal.x);
  if(zone==='main'&&number==='cafe')return [CAFE_CACHIN_PORTAL_X];
  if(zone==='tempI')return [180,TEMP_I_ROOM7_DOOR_X];
  if(zone==='tempII'||zone==='coreD2'||zone==='coreD5'||zone==='medalBridge'||zone==='tower5'||zone==='tower2')return [180];
  if(zone==='terrace5')return [810];
  if(zone==='cafeWest')return [260];
  if(zone==='rodin')return [1250];
  if(zone==='paris')return [PARIS_SCENE_SEAM_X];
  if(zone==='core2')return [250];
  const wingRoom=wingPortals.find(portal=>portal.number===number);
  if(wingRoom?.side==='up')return [180];
  if(westMiddlePortals.some(portal=>portal.number===number&&portal.side==='up'))return [180];
  if(westMiddleInner[number])return [780];
  if(groundOppositePortals.some(portal=>portal.number===number))return [180];
  if(groundSeinePortals.some(portal=>portal.number===number))return [700];
  if(middleSouthOuter[number])return [700];
  return [];
}
function drawDownExitCues(){
  for(const x of downwardExitPositions()){
    if(player.zone==='groundAisle'&&x===GROUND_CAFE_PORTAL_X)continue; // The stair has its own arrow below the last tread.
    if((player.zone==='main'||player.zone==='terrace5'||player.zone==='cafeWest'||player.zone==='paris')&&window.ORSAY_THRESHOLDS)window.ORSAY_THRESHOLDS.runner(ctx,x,90);
    // Center on the same opening and stay within even the narrowest trigger.
    // At walk y<=455 the avatar ends above y=562; this cue begins at y=582.
    drawExitArrow('down',x,Math.abs(player.x-x)<65);
  }
}
function room37Walls(){
  polygon([[ROOM_END+14,106],[ROOM_END+75,145],[ROOM_END+75,415],[ROOM_END+14,445]],pigmentShade(galleryPigments.vanGogh,-.2));
  rect(ROOM_END+75,594,ROOM37_END-ROOM_END-150,26,pigmentShade(galleryPigments.vanGogh,-.1));
  rect(ROOM_END+75,594,ROOM37_END-ROOM_END-150,5,'#788b99');
  label('馆方作品图像 · 数字台非现场设施',ROOM_END+150,83,10,'#f0e3cc','sans-serif');
  label('37 · 主题版本冲突 / 墙位待核',ROOM_END+150,252,14,'#f0e3cc');
  rect(ROOM_END+82,305,150,39,'#dce9e4');rect(ROOM_END+85,308,144,33,'#203f54');
  label('德加 · 数字导览',ROOM_END+91,329,10,'#f1e6cc','sans-serif');
  rect(ROOM_END+318,305,162,39,'#dce9e4');rect(ROOM_END+321,308,156,33,'#203f54');
  label('莫里索 · 数字导览',ROOM_END+327,329,10,'#f1e6cc','sans-serif');
  rect(ROOM_END+211,365,136,39,'#dce9e4');rect(ROOM_END+214,368,130,33,'#203f54');
  label('雷诺阿 · 数字导览',ROOM_END+219,389,10,'#f1e6cc','sans-serif');
  drawScenicObjectImage(room37Note,ROOM_END+100,94,108,132);
  drawScenicObjectImage(room37RenoirNote,ROOM_END+232,94,100,132);
  drawScenicObjectImage(room37MorisotNote,ROOM_END+355,94,108,132);
}
const parisClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
let clockMinute=-1,clockAngles;
function clockWindow(cx,cy,r){
  ctx.save();
  ctx.strokeStyle='#52493830';ctx.lineWidth=13;ctx.beginPath();ctx.arc(cx+4,cy+6,r,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#dfe5d8';ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,r*.62,0,Math.PI*2);ctx.clip();
  rect(cx-r,cy-r,r*2,r*2,'#d3dfd5');rect(cx-r,cy+r*.22,r*2,r,'#bdcec7');
  ctx.strokeStyle='#7b91876b';ctx.lineWidth=3;
  for(const a of [0,Math.PI/2]){ctx.beginPath();ctx.moveTo(cx-Math.cos(a)*r,cy-Math.sin(a)*r);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke()}
  ctx.restore();
  ctx.strokeStyle='#35423b';ctx.lineWidth=11;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#b8a575';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,r-8,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#778b7f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r*.63,0,Math.PI*2);ctx.stroke();
  const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  ctx.fillStyle='#35443c';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${Math.round(r*.15)}px Georgia`;
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6;
    ctx.fillText(numerals[i],Math.round(cx+Math.sin(angle)*r*.79),Math.round(cy-Math.cos(angle)*r*.79));
  }
  const minute=Math.floor(Date.now()/60000);
  if(clockMinute!==minute){
    const [h,m]=parisClock.format(minute*60000).split(':').map(Number);
    clockMinute=minute;clockAngles=[(h+m/60)*Math.PI/6,m*Math.PI/30];
  }
  ctx.strokeStyle='#293c35';ctx.lineCap='square';
  for(const [i,angle] of clockAngles.entries()){
    const length=r*(i ? .59 : .41);
    ctx.lineWidth=i?4:7;ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.lineTo(cx+Math.sin(angle)*length,cy-Math.cos(angle)*length);ctx.stroke();
  }
  ctx.fillStyle='#293c35';ctx.beginPath();ctx.arc(cx,cy,7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#b69d69';ctx.beginPath();ctx.arc(cx,cy,3,0,Math.PI*2);ctx.fill();ctx.restore();
}
function campanaPixelDisk(cx,cy,r,color){
  ctx.fillStyle=color;ctx.beginPath();
  for(let y=-r;y<r;y+=4){
    const half=Math.floor(Math.sqrt(Math.max(0,r*r-(y+2)*(y+2)))/4)*4;
    if(half)ctx.rect(Math.round(cx-half),Math.round(cy+y),half*2,4);
  }
  ctx.fill();
}
function campanaPixelLine(points,color,width=2){
  // Batch each stepped stroke rather than fill and reassign colour per pixel.
  ctx.fillStyle=color;ctx.beginPath();
  for(let p=1;p<points.length;p++){
    const [ax,ay]=points[p-1],[bx,by]=points[p],steps=Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))/2);
    for(let n=0;n<=steps;n++){const t=steps?n/steps:0;ctx.rect(Math.round(Math.round((ax+(bx-ax)*t)/2)*2-width/2),Math.round(Math.round((ay+(by-ay)*t)/2)*2-width/2),width,width)}
  }
  ctx.fill();
}
function campanaClock(cx,cy,r){
  // Stepped metal rings and small glass panes keep the clock in the scene's pixel scale.
  campanaPixelDisk(cx+6,cy+8,r+8,'#333c4138');
  campanaPixelDisk(cx,cy,r+5,'#343b40');campanaPixelDisk(cx-2,cy-2,r-1,'#818a8d');
  campanaPixelDisk(cx,cy,r-6,'#454c50');campanaPixelDisk(cx,cy,r-11,'#dce5e8');
  campanaPixelDisk(cx,cy,r-17,'#a0aaad');campanaPixelDisk(cx,cy,r-20,'#e4ebed');
  campanaPixelDisk(cx,cy,Math.round(r*.67),'#4b555a');
  campanaPixelDisk(cx,cy,Math.round(r*.64),'#d3e0e7');
  ctx.save();ctx.beginPath();
  const glassR=Math.round(r*.64);
  for(let y=-glassR;y<glassR;y+=4){const half=Math.floor(Math.sqrt(Math.max(0,glassR*glassR-(y+2)*(y+2)))/4)*4;if(half)ctx.rect(cx-half,cy+y,half*2,4)}
  ctx.clip();
  rect(cx-glassR,cy+28,glassR*2,glassR,'#c6d5de');rect(cx-glassR,cy+57,glassR*2,glassR,'#b8c9d3');
  for(const [dx,dy,w] of [[-100,77,32],[-72,71,25],[-46,76,28],[-18,70,29],[12,74,31],[43,69,18],[64,76,38]]){
    rect(cx+dx,cy+dy,w,30,'#879ba7');rect(cx+dx+4,cy+dy-3,w-8,3,'#94a7b1');
  }
  rect(cx+47,cy+61,10,8,'#91a5af');rect(cx+50,cy+57,4,4,'#91a5af');
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    campanaPixelLine([[cx,cy],[cx+Math.sin(a)*glassR,cy-Math.cos(a)*glassR]],'#7c909c66',2);
  }
  rect(cx-60,cy-90,7,160,'#f2f7f52b');rect(cx-49,cy-90,3,160,'#f2f7f51c');ctx.restore();
  const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  const glyphs={I:['111','010','010','010','010','010','111'],V:['10001','10001','10001','10001','01010','01010','00100'],X:['10001','10001','01010','00100','01010','10001','10001']};
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,word=numerals[i],cell=3,total=[...word].reduce((sum,c)=>sum+glyphs[c][0].length*cell+2,0)-2;
    let gx=Math.round(cx+Math.sin(a)*r*.8-total/2);const gy=Math.round(cy-Math.cos(a)*r*.8-10);
    for(const c of word){glyphs[c].forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]==='1')rect(gx+x*cell,gy+y*cell,cell,cell,'#343c40')});gx+=glyphs[c][0].length*cell+2}
  }
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30,rr=r-14,size=i%5?2:4;
    rect(Math.round((cx+Math.sin(a)*rr)/2)*2-size/2,Math.round((cy-Math.cos(a)*rr)/2)*2-size/2,size,size,'#5a6469');
  }
  for(const a of [Math.PI/4,Math.PI*3/4]){
    const dx=Math.cos(a)*r*.94,dy=Math.sin(a)*r*.94;
    campanaPixelLine([[cx-dx,cy-dy],[cx+dx,cy+dy]],'#58636a',4);
    campanaPixelLine([[cx-dx-2,cy-dy],[cx+dx-2,cy+dy]],'#79888e',2);
  }
  campanaPixelLine([[cx+3,cy+3],[cx-r*.33+3,cy-r*.36+3]],'#5e707a44',8);
  campanaPixelLine([[cx,cy],[cx-r*.33,cy-r*.36]],'#252e34',8);
  campanaPixelLine([[cx,cy],[cx+r*.54,cy-r*.15]],'#252e34',4);
  campanaPixelDisk(cx,cy,10,'#263139');campanaPixelDisk(cx-1,cy-1,5,'#a8b5b9');rect(cx-2,cy-2,4,4,'#d5dfe0');
}
function campanaCoral(){
  // The Campana decoration is a continuous open mesh, not separate coral trees.
  const rows=[
    [[0,13],[15,4],[36,10],[55,0],[78,8],[97,3],[122,11],[141,2],[161,9],[184,1],[211,8]],
    [[3,29],[21,24],[43,31],[64,20],[83,29],[104,23],[125,31],[149,24],[170,30],[190,21],[214,29]],
    [[0,47],[17,43],[37,49],[59,39],[79,48],[101,42],[122,50],[144,41],[166,47],[187,39],[213,48]],
    [[4,64],[24,59],[45,66],[65,57],[88,65],[108,58],[130,65],[151,59],[175,66],[196,57],[214,64]],
    [[0,78],[19,76],[40,78],[61,75],[82,78],[103,76],[125,78],[147,76],[169,78],[191,75],[216,78]]
  ].map(row=>row.map(([x,y])=>[2648+x,336+y]));
  rect(2646,418,222,5,'#3d302a2e');
  for(let row=0;row<rows.length;row++)for(let i=0;i<rows[row].length;i++){
    const p=rows[row][i],paths=[];
    if(i<rows[row].length-1)paths.push([p,[(p[0]+rows[row][i+1][0])/2,p[1]+(i%2?4:-3)],rows[row][i+1]]);
    if(row<rows.length-1){paths.push([p,rows[row+1][i]]);if((i+row)%3!==1&&i<rows[row].length-1)paths.push([p,rows[row+1][i+1]])}
    for(const path of paths){campanaPixelLine(path.map(([x,y])=>[x+1,y+2]),'#93452f',2);campanaPixelLine(path,(i+row)%3?'#e56c38':'#f58b48',2)}
    if((i+row)%3===0)rect(p[0]-1,p[1]-1,3,3,'#ffa25c');
  }
  for(const [x,y] of [[2663,340],[2703,336],[2745,339],[2789,338],[2832,337]])campanaPixelLine([[x,y+9],[x-4,y-4],[x-1,y-8]],'#ef7c41',2);
  rect(2648,414,216,5,'#9a4c36');rect(2650,414,212,2,'#d97849');
}
function cafeLamp(x){
  rect(x-1,57,2,48,'#555e60');rect(x-6,57,12,4,'#393d3e');rect(x-5,101,10,5,'#736044');
  polygon([[x-10,103],[x+11,103],[x+16,108],[x+19,119],[x+24,131],[x+30,139],[x+32,145],[x+20,149],[x+10,147],[x,150],[x-11,147],[x-23,149],[x-33,145],[x-27,134],[x-23,122],[x-18,110]],'#806322');
  const bands=[{y:106,half:13,h:10},{y:116,half:17,h:11},{y:127,half:22,h:11},{y:138,half:28,h:9}];
  bands.forEach(({y,half,h},row)=>{
    for(let col=0;col<4;col++){
      const left=x-half+col*half/2,right=x-half+(col+1)*half/2-1,shine=(col+row)%3;
      polygon([[left+2,y],[right-1,y-1],[right+2,y+h-3],[right-1,y+h],[left,y+h-1],[left-2,y+h-4]],shine===0?'#cda548':shine===1?'#b5882c':'#e0bb5a');
      rect(Math.round(left+2),y+2,2,h-5,col===1?'#f7dc86':'#ebc765');rect(Math.round(left),y+h-2,Math.max(2,Math.round(right-left)),2,'#8d6b27');
    }
  });
  polygon([[x-31,145],[x-22,147],[x-12,145],[x-1,148],[x+10,145],[x+20,147],[x+31,144],[x+29,148],[x+19,151],[x+9,149],[x-1,152],[x-12,149],[x-23,151],[x-31,148]],'#f6d879');
  polygon([[x-23,152],[x+23,152],[x+54,218],[x-54,218]],'#ffdc820a');
}
function cafeSeat(x,back=false){
  const y=back?450:532;
  polygon([[x-60,y+48],[x+63,y+48],[x+74,y+57],[x-46,y+57]],'#292b3022');
  for(const dx of [-57,36]){
    const seat=(x+dx)%2?['#75644d','#af9874','#927d5d','#c9b28a']:['#426c72','#8bb6b9','#6c999f','#afd1d1'];
    const sx=x+dx;
    rect(sx+3,y+47,9,4,'#282b303b');rect(sx+19,y+48,9,4,'#282b303b');
    polygon([[sx+5,y+4],[sx+8,y+4],[sx+7,y+49],[sx+4,y+49]],'#8c784b');
    polygon([[sx+21,y+4],[sx+23,y+4],[sx+26,y+50],[sx+23,y+50]],'#9f8953');
    rect(sx+5,y+24,19,2,'#b7a16a');rect(sx+4,y+24,2,25,'#ccb77e');
    // Paired rounded petals echo the photographed chair backs within the old footprint.
    for(const px of [0,13]){
      polygon([[sx+px+3,y-22],[sx+px+10,y-22],[sx+px+13,y-19],[sx+px+14,y-10],[sx+px+11,y-4],[sx+px+4,y-1],[sx+px,y-5],[sx+px-1,y-15],[sx+px+1,y-20]],seat[0]);
      polygon([[sx+px+3,y-20],[sx+px+10,y-20],[sx+px+12,y-17],[sx+px+12,y-10],[sx+px+9,y-5],[sx+px+4,y-3],[sx+px+1,y-7],[sx+px+1,y-15]],seat[1]);
      rect(sx+px+3,y-20,6,2,seat[3]);
    }
    rect(sx+11,y-4,4,15,seat[0]);
    polygon([[sx+1,y+11],[sx+23,y+11],[sx+28,y+15],[sx+27,y+20],[sx-2,y+20],[sx-3,y+16]],seat[0]);
    polygon([[sx+2,y+11],[sx+23,y+11],[sx+26,y+15],[sx+22,y+17],[sx+1,y+17],[sx-1,y+15]],seat[2]);
    rect(sx+2,y+12,20,2,seat[3]);rect(sx+1,y+20,3,29,'#bca569');rect(sx+24,y+20,3,30,'#b19a60');
  }
  rect(x-22,y+48,47,5,'#24272a42');rect(x-4,y+8,8,40,'#5d503d');rect(x-4,y+8,2,38,'#887456');
  polygon([[x-6,y+43],[x+5,y+43],[x+23,y+48],[x+23,y+51],[x-21,y+51],[x-21,y+48]],'#49483f');rect(x-19,y+47,38,2,'#746b54');
  polygon([[x-32,y-6],[x+32,y-6],[x+41,y],[x+41,y+8],[x-41,y+8],[x-41,y]],'#503b2c');
  polygon([[x-31,y-6],[x+31,y-6],[x+40,y],[x+33,y+4],[x-34,y+4],[x-40,y]],'#886443');
  rect(x-31,y-5,62,2,'#a68358');rect(x-39,y+4,78,2,'#a07c51');rect(x-32,y+9,64,3,'#44372b');
  rect(x-24,y-1,24,1,'#b3905b55');rect(x+11,y+1,18,1,'#4f3c2c55');
  rect(x-12,y-3,20,2,'#332d2940');rect(x-10,y-5,18,2,'#c6cecf');rect(x-8,y-12,11,7,'#e6ecec');rect(x-7,y-12,9,2,'#f7faf6');rect(x+3,y-10,4,4,'#c4cfd2');rect(x+4,y-9,1,2,'#7d6d56');
}
function cafeAndCorner(){
  if(window.ORSAY_CAMPANA?.drawRoom())return;
  quietWoodFloor(ROOM37_END,W-ROOM37_END,true);
  rect(ROOM37_END,0,W-ROOM37_END,415,'#a8afb3');
  rect(ROOM37_END,0,W-ROOM37_END,66,'#353c42');
  for(let x=ROOM37_END+14;x<W;x+=94){rect(x,8,79,40,'#85969f');rect(x+5,13,69,29,'#ced9df');rect(x+38,8,5,40,'#53636d')}
  rect(ROOM37_END,62,W-ROOM37_END,8,'#65727b');rect(ROOM37_END,70,W-ROOM37_END,9,'#d0d5d7');
  for(let y=102;y<390;y+=37)rect(ROOM37_END+14,y,W-ROOM37_END-28,2,'#e1e8ec2e');
  for(let x=ROOM37_END+20;x<W;x+=92){rect(x,83,2,306,'#5d6b762e');rect(x+9,94,69,2,'#e6ecf055')}
  rect(ROOM37_END,389,W-ROOM37_END,11,'#78868e');rect(ROOM37_END,400,W-ROOM37_END,7,'#cad3d7');rect(ROOM37_END,407,W-ROOM37_END,8,'#555f67');
  campanaClock(2944,226,151);
  polygon([[2832,416],[3041,416],[3134,605],[2728,605]],'#d8eaf416');
  campanaCoral();
  for(const x of [2478,2675])cafeLamp(x);
  for(const x of [2476,2704,2921])cafeSeat(x,true);
  for(const x of [2740,2903])cafeSeat(x);
  ctx.save();ctx.fillStyle='#303d47';ctx.font='18px Georgia,serif';ctx.fillText('CAFÉ CAMPANA',2470,186);ctx.restore();
  landmarkDoor(2580,86,226);label('↑ 室外露台 · 季节开放，门位示意',2452,297,10,'#f2f5f7','sans-serif');
  rect(CAFE_CACHIN_PORTAL_X-54,536,108,84,'#52627144');
  rect(CAFE_CACHIN_PORTAL_X-57,537,3,75,'#b9ccd977');rect(CAFE_CACHIN_PORTAL_X+54,537,3,75,'#b9ccd977');
  label('↓ 卡尚画廊入口短段 · 接点示意',CAFE_CACHIN_PORTAL_X-287,515,11,'#f2f5f7','sans-serif');
}
function casework(){rect(1130,394,140,8,'#9aaba8');rect(1140,402,120,26,'#6b9b9e88');rect(1134,428,132,7,'#6b6e66');rect(1145,435,8,19,'#4b4947');rect(1248,435,8,19,'#4b4947');rect(1460,407,42,9,'#d15b50');rect(1455,416,52,27,'#a63637');rect(1459,443,7,14,'#3d3436');rect(1496,443,7,14,'#3d3436')}
function pixelVisitor(x,y,facing,step,coat,scale=studyScale,role='visitor',appearance='player',paint=rect){
  if(window.ORSAY_PEOPLE)return window.ORSAY_PEOPLE.draw({x,y,facing,step,coat,scale,role,appearance},paint,pigmentShade);
  const p=(dx,dy,w,h,color)=>paint(x+dx*scale,y+dy*scale,w*scale,h*scale,color);
  const side=facing==='left'||facing==='right',right=facing==='right',skin=role==='guest'?'#b98768':'#c99b79';
  const dark=pigmentShade(coat,-.24),light=pigmentShade(coat,.18),stride=step?2:0;
  // Small stepped silhouettes, not blurred blobs; all characters use the same
  // pixel grid and lighting. A three-quarter sleeve gives the side pose depth.
  p(-10,14,20,3,'#252a2a24');p(-7,15,14,2,'#252a2a32');
  if(side){
    p(-4-stride,4,4,11,'#505a56');p(1+stride,4,4,11,'#3f4a47');
    p(-5-stride,14,7,2,'#252f30');p(1+stride,14,7,2,'#252f30');
    p(-4-stride,14,4,1,'#737970');p(2+stride,14,4,1,'#606b64');
    p(-6,-10,12,16,dark);p(-5,-10,9,15,coat);p(-5,-9,2,12,light);
    p(right?-4:1,-8,4,10,pigmentShade(coat,-.12));p(right?-3:2,1,3,5,skin);
    p(right?4:-7,-7,2,7,light);p(right?4:-7,0,2,3,skin);
    p(-5,-23,10,12,skin);p(right?5:-7,-18,2,3,skin);
    p(-6,-25,12,5,'#353b37');p(right?-6:2,-21,4,7,'#353b37');
    p(-4,-25,7,1,'#66665a');p(right?-5:3,-22,2,5,'#4b5047');
    p(right?3:-4,-19,1,2,'#343732');p(right?3:-5,-14,2,1,'#e1b390');
    p(-2,-11,5,2,'#d9ae88');p(-2,-9,4,1,light);
    if(role==='visitor'){p(right?-6:3,-5,3,10,'#aa9878');p(right?-6:4,-4,2,7,'#c5b293')}
  }else{
    p(-6,4,5,10+stride,'#4d5b56');p(1,4,5,12-stride,'#414d48');
    p(-7,13+stride,7,3,'#273130');p(1,15-stride,7,3,'#273130');
    p(-6,13+stride,4,1,'#758077');p(2,15-stride,4,1,'#65746a');
    p(-6,-11,12,2,light);p(-8,-9,16,14,coat);p(-6,5,12,2,dark);
    p(-8,-8,2,12,light);p(6,-8,2,12,dark);
    p(-10,-7,3,10-stride,coat);p(7,-7+stride,3,10-stride,dark);
    p(-10,2-stride,3,4,skin);p(7,2,3,4,skin);
    p(-6,-23,12,12,skin);p(-7,-25,14,5,'#343b36');
    p(-5,-25,8,1,'#66665a');p(-7,-23,2,5,'#4b5146');
    if(facing==='up'){
      p(-6,-21,12,8,'#343b36');p(-5,-22,2,6,'#4a5046');p(-4,-13,8,2,'#a47e61');
      p(-4,-9,8,2,dark);
      if(role==='visitor'||role==='guest'){
        p(-5,-5,10,10,'#9b9075');p(-4,-4,8,7,'#b8aa8a');p(-3,-5,6,1,'#d0c1a0');p(-3,3,6,1,'#83795f');
        p(-6,-8,1,10,'#d0bea0');p(5,-8,1,10,'#d0bea0');
      }
    }else{
      p(-7,-20,2,4,'#3e453c');p(5,-20,2,3,'#3e453c');
      p(-4,-18,1,2,'#303830');p(3,-18,1,2,'#303830');p(-2,-13,4,1,'#ac7b5e');
      p(-2,-11,4,2,'#dbae87');p(-5,-10,4,2,light);p(1,-10,4,2,light);
      p(0,-7,1,11,dark);p(2,-6,3,1,light);
    }
  }
  if(role==='staff'||role==='host'){
    if(role==='host'){
      if(facing==='up'){p(-6,-2,12,1,'#d9cfb7');p(-1,-2,2,6,'#d9cfb7')}
      else{p(-4,-3,8,8,'#d9cfb7');p(-3,-2,6,1,'#ede3ce');p(-1,-9,2,6,'#d9cfb7')}
    }
    if(facing!=='up')p(side?(right?2:-4):3,-7,2,2,'#ecd6a0');
  }
}
function visitor(x,y,coat,facing='down',role='visitor',appearance='player'){
  pixelVisitor(Math.round(x),Math.round(415+(y-281)*205/339),facing,0,coat,studyScale,role,appearance);
}
// Artwork photos and labels are DOM layers above the room canvas. Keep the
// traveller in the same world coordinates, outside the room's photo stack.
const visitorLayer=$('visitorLayer');
function drawGalleryVisitor(x,y,facing,step,coat){
  const weight=window.ORSAY_GALLERY_DISPLAY?.frontWeight||0;
  const floorOffset=Math.round(Math.max(0,y-448)*.90*weight);
  const scale=scene.clientHeight/H,left=x-36,top=y-80;
  const brush=visitorLayer.getContext('2d');
  brush.clearRect(0,0,72,128);
  pixelVisitor(x,y,facing,step,coat,studyScale,'visitor','player',(px,py,w,h,color)=>{
    brush.fillStyle=color;
    brush.fillRect(Math.round(px)-left,Math.round(py)-top,Math.round(w),Math.round(h));
  });
  visitorLayer.style.left=canvas.style.left;
  visitorLayer.style.clipPath=window.ORSAY_CONTINUOUS_ROOMS?.playerClip?.(left,72)||'none';
  visitorLayer.style.transform=`scale(${scale}) translate(${left}px,${top-floorOffset}px)`;
  visitorLayer.hidden=false;
}
// Keep the same gait across a seamless room join. A blocked key cannot animate the feet.
let lastFootfall;
function walkingPose(t,x,y){
  const gx=x+(window.ORSAY_CONTINUOUS_ROOMS?.offset()||0);
  const previous=lastFootfall;
  const delta=previous?Math.hypot(gx-previous.x,y-previous.y):0;
  const moved=delta>0&&delta<36;
  const phase=moved?(previous.phase+delta)%36:previous?.phase||0;
  const seen=moved?t:previous?.seen??-100;
  lastFootfall={x:gx,y,phase,seen};
  return delta<36&&t>=seen&&t-seen<64?{phase:phase/36}:0;
}
function sprite(t){
  if(!stairWalk&&!cachinBendWalk){drawSideAffordances();drawDownExitCues()}
  const x=Math.round(player.x),y=Math.round(stairWalk||cachinBendWalk?player.y:415+(player.y-281)*205/339),step=window.ORSAY_CONTINUOUS_ROOMS?.capturing?0:walkingPose(t,x,y);
  if(!window.ORSAY_CONTINUOUS_ROOMS?.capturing){
    if(!stairWalk&&!cachinBendWalk)window.ORSAY_PEOPLE?.audience?.(player.zone,t,ctx);
    if(liftRide){if(!liftRide.inside||!window.ORSAY_PUBLIC_AREAS_ART)drawLiftVisitor();return}
    const coat='#466861';
    const layered=visitorLayer?.getContext&&!stairWalk&&!cachinBendWalk;
    const drawPlayer=()=>layered?drawGalleryVisitor(x,y,player.facing,step,coat):pixelVisitor(x,y,player.facing,step,coat);
    if(player.zone!=='main'||stairWalk||cachinBendWalk||!window.ORSAY_CAMPANA?.drawForeground(t,y,drawPlayer))drawPlayer();
    window.ORSAY_CONTINUOUS_ROOMS?.drawPlayerFragment(x,y,player.facing,step,coat);
  }
}
// Circulation furniture is anchored to the same 415 px floor line as the galleries.
// These details express use and depth, not measured door positions.
function trafficLift(center,width=126,top=173,kind='f-core'){
  const x=center-width/2,height=415-top,gap=liftRide?.kind===kind?width*.32*liftRide.opening:0;
  if(['f-core','e-core','c-core','d-core'].includes(kind)){
    if(window.ORSAY_PUBLIC_AREAS_ART){
      window.ORSAY_PUBLIC_AREAS_ART.drawLift(center,width,top,kind,gap,liftRide?.kind===kind);
      return;
    }
    // Existing circulation lift triggers are unchanged; recesses and metal finish remain schematic.
    rect(x-12,top-12,width+24,height+20,'#676e6c');rect(x-8,top-9,width+16,height+13,'#d1d2cb');
    rect(x-4,top-4,width+8,height+5,'#8c9391');rect(x,top,width,height,'#303a3d');
    rect(x+13,top+13,width-26,height-24,'#626c6c');rect(x+18,top+19,width-36,height-41,'#7b8482');
    rect(x+18,top+Math.round(height*.58),width-36,4,'#b5bdb8');
    polygon([[x+13,395],[x+width-13,395],[x+width-3,415],[x+3,415]],'#959b93');
    polygon([[x,top],[x+10,top+11],[x+10,407],[x,415]],'#565f60');
    polygon([[x+width,top],[x+width-10,top+11],[x+width-10,407],[x+width,415]],'#a3aaa7');
    polygon([[x,top],[x+width,top],[x+width-10,top+11],[x+10,top+11]],'#485355');
    const leafWidth=width/2-10-gap;
    for(const [left,color] of [[x+8,'#909a9b'],[center+2+gap,'#818d90']]){
      rect(left,top+11,leafWidth,height-18,color);
      rect(left+2,top+14,2,height-25,'#c4cecc');
      rect(left+leafWidth-3,top+12,3,height-19,'#5b666a');
      rect(left+Math.round(leafWidth*.38),top+17,Math.max(2,Math.round(leafWidth*.23)),height-44,'#aeb9b630');
      rect(left+2,387,Math.max(1,leafWidth-5),2,'#6d797b');
      rect(left+2,390,Math.max(1,leafWidth-5),12,'#a5afaa44');
    }
    rect(x-8,top-9,width+16,4,'#e2e3dc');rect(x-8,top-5,4,height+9,'#c4c9c2');
    rect(x-5,410,width+10,5,'#c2c8c1');rect(x-8,415,width+16,4,'#969e97');
    rect(x-8,419,width+16,3,'#565f5d');rect(x+6,412,width-12,1,'#586265');
    rect(center-16,top-33,32,22,'#757c78');rect(center-13,top-30,26,16,'#24363a');
    ctx.fillStyle='#e0e2cf';ctx.font='12px Georgia,serif';ctx.fillText(floorNumber(player.zone),center-4,top-18);
    const buttonY=top+Math.round(height*.58);
    rect(x+width+13,buttonY,15,30,'#828c89');rect(x+width+15,buttonY+2,11,26,'#c4cac2');
    rect(x+width+18,buttonY+8,5,5,liftRide?.kind===kind?'#d7b978':'#657977');
    rect(x+width+18,buttonY+18,5,3,'#6f7874');
    polygon([[x-8,423],[x+width+8,423],[x+width+19,431],[x+3,431]],'#36444918');return;
  }
  rect(x-12,top-12,width+24,height+18,'#9b8e77');rect(x-8,top-8,width+16,height+12,'#e1d5b9');
  rect(x,top,width,height,'#293e3b');
  rect(x+5,top+7,width/2-7-gap,height-12,'#809388');
  rect(center+2+gap,top+7,width/2-7-gap,height-12,'#70877e');
  rect(x+12,top+15,3,height-35,'#a8b7a333');rect(x+width-17,top+15,3,height-35,'#b9c5b244');
  liftDetails(x,top,width,height,floorNumber(player.zone));
  rect(x-9,415,width+18,5,'#b4a382');rect(x-9,420,width+18,2,'#625b4a');
}
function fCoreStairEntrance(x,y,w,h){
  // Existing F stair entrance only: surveyed tread counts, turns and door dimensions remain unknown.
  const base=y+h;
  if(player.zone==='core5'){
    // The highest served floor has only a descending route. Keep its flight low in a recessed well.
    rect(x-9,y-11,w+18,h+18,'#818781');rect(x-6,y-8,w+12,h+12,'#d3d2c8');
    rect(x,y,w,h,'#354143');rect(x+13,y+13,w-26,h-43,'#626d6a');
    polygon([[x+13,y+13],[x+w-16,y+13],[x+w-29,y+30],[x+27,y+30]],'#505c5a');
    rect(x+27,y+30,w-56,h-117,'#56635f');rect(x+w-29,y+26,13,h-75,'#404e4b');
    polygon([[x+14,base-25],[x+w-16,base-25],[x+w-30,base-83],[x+31,base-83]],'#263a37');
    // Only tread tops and their far-edge shadows are visible below the arrival landing.
    for(let n=4;n>=0;n--){
      const left=x+18+n*4,right=x+w-20-n*3,front=base-27-n*9;
      const tones=['#b2b7a9','#9ea99b','#88978a','#75887c','#637d71'];
      polygon([[left,front],[right,front],[right-3,front-8],[left+4,front-8]],tones[n]);
      rect(left+4,front-9,Math.max(1,right-left-7),2,'#314a41');
      rect(left,front,right-left,2,'#b7bfae66');
    }
    polygon([[x+13,base-24],[x+w-16,base-24],[x+w,base],[x,base]],'#a4aa9b');
    polygon([[x,y],[x+13,y+13],[x+13,base-24],[x,base]],'#abb1a6');
    polygon([[x+w,y],[x+w-16,y+13],[x+w-16,base-24],[x+w,base]],'#707d76');
    rect(x+11,y+16,3,h-44,'#d1d2c1');rect(x+w-16,y+15,3,h-40,'#4d5f58');
    for(let n=0;n<3;n++){const postX=x+w-20-n*7,foot=base-25-n*20;rect(postX,foot-32,3,32,'#41594e');rect(postX,foot-32,1,30,'#a9b7a4')}
    polygon([[x+w-21,base-58],[x+w-35,base-98],[x+w-32,base-100],[x+w-18,base-59]],'#b5c1ad');
    rect(x-6,y-8,w+12,4,'#e1e0d5');rect(x-6,y-4,4,h+8,'#c3c7ba');
    rect(x-5,base,w+10,4,'#c4c6b6');rect(x-5,base+4,w+10,3,'#68766b');
    polygon([[x-5,base+7],[x+w+5,base+7],[x+w+16,base+15],[x+6,base+15]],'#36444920');return;
  }
  rect(x-9,y-11,w+18,h+18,'#818781');rect(x-6,y-8,w+12,h+12,'#d3d2c8');
  rect(x,y,w,h,'#3c4748');rect(x+13,y+13,w-26,h-31,'#727c79');
  polygon([[x+13,y+13],[x+w-16,y+13],[x+w-30,y+31],[x+27,y+31]],'#515d5b');
  rect(x+27,y+31,w-57,68,'#626e6b');rect(x+w-30,y+25,14,79,'#454f50');
  // The upper landing disappears behind the return wall, rather than ending as a ladder on the wall.
  polygon([[x+33,y+79],[x+w-17,y+79],[x+w-17,y+62],[x+43,y+62]],'#929b93');
  rect(x+w-25,y+30,9,48,'#555f5e');rect(x+w-25,y+76,9,4,'#afb4a8');
  polygon([[x+19,base-31],[x+w-18,base-31],[x+w-29,y+79],[x+34,y+79]],'#505e5b');
  for(let n=4;n>=0;n--){
    const left=x+20+n*3,right=x+w-18-n*2,front=base-39-n*17;
    polygon([[left,front],[right,front],[right-2,front-8],[left+3,front-8]],n%2?'#b1b5a8':'#bec0b3');
    rect(left,front,right-left,7,'#7d8780');rect(left,front,right-left,2,'#d0d0c0');
    rect(left,front+6,right-left,2,'#58655f');
  }
  polygon([[x+13,base-32],[x+w-16,base-32],[x+w,base],[x,base]],'#a4aa9b');
  polygon([[x+13,base-32],[x+w-16,base-32],[x+w-13,base-25],[x+10,base-25]],'#929b90');
  polygon([[x,y],[x+13,y+13],[x+13,base-32],[x,base]],'#abb1a6');
  polygon([[x+w,y],[x+w-16,y+13],[x+w-16,base-32],[x+w,base]],'#707d76');
  rect(x+11,y+16,3,h-52,'#d1d2c1');rect(x+w-16,y+15,3,h-48,'#4d5f58');
  // A single slender metal rail and its posts leave the treads readable.
  for(let n=0;n<3;n++){const postX=x+w-20-n*5,foot=base-32-n*35;rect(postX,foot-37,3,37,'#485c57');rect(postX,foot-37,1,34,'#bbc2b3')}
  polygon([[x+w-21,base-69],[x+w-31,base-139],[x+w-28,base-141],[x+w-18,base-70]],'#c0c5b6');
  rect(x-6,y-8,w+12,4,'#e1e0d5');rect(x-6,y-4,4,h+8,'#c3c7ba');
  rect(x-5,base,w+10,4,'#c4c6b6');rect(x-5,base+4,w+10,3,'#68766b');
  polygon([[x-5,base+7],[x+w+5,base+7],[x+w+16,base+15],[x+6,base+15]],'#36444920');
}
function trafficFloorExit(x,width=124){
  if(window.ORSAY_THRESHOLDS?.runner(ctx,x,width))return;
  // A low cutaway toward the viewer, distinct from a back-wall door or a stair.
  if(window.ORSAY_UPPER_GALLERY_ART?.drawFloorJamb?.(player.zone,x,width,532))return;
  const half=width/2;
  polygon([[x-half,532],[x+half,532],[x+half+26,620],[x-half-26,620]],'#ead3aa22');
  polygon([[x-half-5,532],[x-half,532],[x-half-21,620],[x-half-27,620]],'#c7b18a');
  polygon([[x+half,532],[x+half+5,532],[x+half+27,620],[x+half+21,620]],'#c7b18a');
  rect(x-half-20,608,width+40,3,'#544d3b55');
}
function trafficBalcony(width){
  ceiling(0,width);rect(0,100,width,315,'#b6b7b2');
  for(let x=36;x<width;x+=220){
    rect(x,124,164,213,'#717b7e');rect(x+9,132,146,194,'#c9cecb');
    rect(x+17,142,130,176,'#e0e4e2');rect(x+78,132,7,194,'#8b9598');
    rect(x+9,229,146,7,'#9da9ac');rect(x+23,278,118,40,'#c1c6c4');
    rect(x+17,304,130,14,'#9ba5a5');
  }
  rect(0,336,width,11,'#ded9cb');rect(0,347,width,5,'#80847f');
  for(let x=27;x<width;x+=62){rect(x,352,7,61,'#737d7d');rect(x+2,355,2,55,'#c3c9c3')}
  rect(0,408,width,7,'#6f7673');rect(0,415,width,7,'#cfc7b6');
}
function drawWing(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_UPPER_GALLERY_ART?.drawWingShell({width:WING_W,height:H,bend:CACHIN_BEND_X,portals:wingPortals})){
    rect(0,0,WING_W,282,'#5a6972');floor();wall(35,WING_W-35,galleryPigments.neutral);
  }
  label('通往 Galerie Françoise Cachin · 连接关系据馆方图',95,255,16,'#f2e4ca');if(scene.clientWidth>620)label('GALERIE FRANÇOISE CACHIN',1250,205,16,'#f2e4ca');
  rect(510,184,180,40,'#dce9e4');rect(515,189,170,30,'#203f54');label('两侧展厅 · 观察 ↑',527,210,11,'#f1e6cc','sans-serif');
  galleryDoor(80);label('↑ 返回 Café Campana · 接点示意',45,314,11,'#f5e5c5','sans-serif');
  rect(1150,184,154,40,'#dce9e4');rect(1155,189,144,30,'#203f54');label('平面折角 · 观察 ↑',1162,210,11,'#f1e6cc','sans-serif');
  if(player.x<=CACHIN_BEND_X){landmarkDoor(CACHIN_BEND_X,124,204);wayfindingSign('CACHIN',CACHIN_BEND_X-39,158,110);label('↑ 折入 42–47 厅长廊 · 示意',CACHIN_BEND_X-146,335,11,'#f5e5c5','sans-serif')}
  else{trafficFloorExit(CACHIN_BEND_X+45);label('↓ 返回 38–41 厅入口段 · 示意',CACHIN_BEND_X-160,443,11,'#f5e5c5','sans-serif')}
  label('沿画廊行走；38–41 厅位于入口两侧，42–47 厅沿长廊同侧，尺寸待核',97,350,12,'#efe2cc','sans-serif');
  rect(35,610,WING_W-70,10,'#716249');rect(35,607,WING_W-70,3,'#c4ae87');
  for(const {x,number,name,side} of wingPortals){
    const signName=number==='41'?zoneDatePhase(room41Note)==='upcoming'?'德尼待展':exhibitionExpired(room41Note)?'德尼历史专题':'德尼专题':name;
    if(side==='up'&&cachinOpenBays.includes(number)){landmarkDoor(x,174,204);label(`↑ ${number} · ${signName} · 敞开展段示意`,x-108,314,13,'#f5e5c5')}
    else if(side==='up'){galleryDoor(x);label(`↑ ${number} · ${signName}`,x-61,314,15,'#f5e5c5')}
    else if(side==='down'&&cachinOpenBays.includes(number)){trafficFloorExit(x,174);label(`↓ ${number} · ${signName} · 敞开展段示意`,x-108,443,13,'#f5e5c5')}
    else{trafficFloorExit(x);label(`↓ ${number} · ${signName}`,x-61,443,15,'#f5e5c5')}
    roomPlaque(number,side==='up'?x+79:x-22,side==='up'?181:552);
  }
  label('→ 47 厅外侧 C 交通点 · 接口示意',WING_W-390,326,12,'#f5e5c5','sans-serif');
  landmarkDoor(1050,100,204);wayfindingSign('D',1026,158,48);label('D 电梯 · ↑ 入口示意',973,309,12,'#f5e5c5','sans-serif');
  sprite(t);
}
function drawCachinBend(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_UPPER_GALLERY_ART?.drawBendShell({width:SIDE_W,height:H})){
  rect(0,0,SIDE_W,H,'#34483e');ceiling(0,SIDE_W);
  rect(188,100,524,520,'#ad9370');
  for(let y=110;y<620;y+=30){rect(188,y,524,1,'#d5b489');for(let x=202+(y/30|0)%2*29;x<706;x+=65){rect(x,y+3,2,24,'#7c6548');rect(x+5,y+5,53,1,'#bb9b73')}}
  polygon([[0,100],[176,135],[176,620],[0,620]],'#d2c3a4');polygon([[724,135],[900,100],[900,620],[724,620]],'#baad92');
  for(let y=150;y<620;y+=39){rect(0,y,171,2,'#e9dcc0');rect(729,y,171,2,'#d9c9a9')}
  rect(174,137,8,483,'#eee0be');rect(718,137,8,483,'#8f8066');
  rect(186,136,4,484,'#655e4888');rect(710,136,4,484,'#5f5d4b88');
  }
  if(window.ORSAY_RECAST?.bend()){
    for(const [dir,y] of [['up',336],['down',570]])polygon(exitArrowPoints(dir,450,y),'#ffedbb');
  }else{
  polygon([[450,267],[430,290],[441,290],[441,312],[459,312],[459,290],[470,290]],'#e5cca1');
  polygon([[450,546],[430,523],[441,523],[441,501],[459,501],[459,523],[470,523]],'#e5cca1');
  }
  label('↑ 42–47 厅 · 卡尚长画廊',252,250,15,'#f4e5c7');
  label('↓ 38–41 厅 · 入口短段',252,531,15,'#f4e5c7');
  label('馆方图确认转折；通道长度与宽度为游戏示意',211,75,11,'#f4e5c7','sans-serif');
  sprite(t);
}
function drawSideRoom(t){
  const number=player.zone.slice(4);
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_UPPER_GALLERY_ART?.drawWingRoomShell({number,width:SIDE_W,height:H})){
  rect(0,0,SIDE_W,282,'#5c6c74');floor();
  if(number==='43'||number==='45'){
    rect(0,415,SIDE_W,205,number==='43'?'#aa967b':'#92745b');
    for(let y=425;y<620;y+=29)rect(0,y,SIDE_W,2,number==='43'?'#725f4c66':'#604b3c77');
    rect(0,415,SIDE_W,7,'#3c3b36');rect(0,608,SIDE_W,12,'#273137');
  }
  if(number==='47'){rect(0,415,SIDE_W,205,'#4a514b');for(let y=431;y<620;y+=30)rect(0,y,SIDE_W,1,'#81907b44')}
  // 43/45 retain the dated 2019 photograph palette; other Cachin wall colours
  // remain provisional rather than inheriting the Impressionists' slate paint.
  wall(35,SIDE_W-35,number==='43'?'#b7aa92':number==='45'?'#a9957e':galleryPigments.neutral);
  }
  const side=wingPortals.find(p=>p.number===player.zone.slice(4)).side;
  if(side==='down'&&cachinOpenBays.includes(number)){landmarkDoor(180,112,226);label('↑ 返回画廊 · 敞开边界示意',300,325,11,'#f0e3cc','sans-serif')}
  else if(side==='up'&&cachinOpenBays.includes(number)){floorPassage(180);label('↓ 返回画廊 · 敞开边界示意',300,411,11,'#f0e3cc','sans-serif')}
  else if(side==='up'){floorPassage(180);label(scene.clientWidth<620?'↓ 返回连接带':'↓ 回到连接带 · 门位示意',270,411,11,'#f0e3cc','sans-serif')}else{galleryDoor(180);label('↑ 回到连接带 · 门位示意',74,325,11,'#f0e3cc','sans-serif')}
  if(number==='39')label('40 厅 → 图示连通；现时开口待核',570,411,10,'#f0e3cc','sans-serif');
  if(number==='40')label('← 39 厅 图示连通；现时开口待核',85,411,10,'#f0e3cc','sans-serif');
  if(cachinBayPrev[number])label(`← ${cachinBayPrev[number]} 厅 · 内侧通行带示意`,85,340,10,'#f0e3cc','sans-serif');
  if(cachinBayNext[number])label(`${cachinBayNext[number]} 厅 → · 内侧通行带示意`,570,340,10,'#f0e3cc','sans-serif');
  const theme={'38':'新印象派','39':'新印象派','40':'新印象派','41':zoneDatePhase(room41Note)==='upcoming'?'德尼专题尚未开展，现况待核':exhibitionExpired(room41Note)?'德尼历史陈列，现况待核':'德尼纸本陈列','42':'主题待核','43':'阿旺桥派','44':'高更在塔希提','45':'雷东与纳比派','46':'黑猫歌舞厅','47':'早期电影'}[number];
  if(number==='43'||number==='45')label('墙地色参考 2019 年展厅照片 · 当前陈设待核',390,79,11,'#f4dfc0','sans-serif');
  if(number==='46'){
    drawScenicObjectImage(room46ZolaNote,252,98,90,125);
    archiveReadingStand(505);archiveReadingStand(735);
  }
  if(number==='47'){
    // These are archive reproductions, not invented film frames or a current screening programme.
    drawScenicObjectImage(room47Note,406,104,190,126);drawScenicObjectImage(room47SecondNote,670,104,125,126);
  }
  const sceneWork={'38':room38Note,'39':room39Note,'40':room40Note}[number];
  if(sceneWork){
    label('数字图像台 · 厅号已核，原作墙位待核',390,77,11,'#f4e3c7','sans-serif');
    drawScenicReproduction(sceneWork,number==='40'?405:430,100,number==='40'?190:145,132);
  }
  if(number==='39')drawScenicReproduction(room39SecondNote,210,100,165,132);
  if(number==='40')drawScenicReproduction(room40SecondNote,638,100,165,132);
  if(number==='40'){
    label('侧向数字图像台 · 非现场墙位',641,363,10,'#f4e3c7','sans-serif');
    rect(748,581,103,5,'#413d3029');rect(761,558,5,25,'#636951');rect(833,558,5,25,'#636951');
    drawScenicObjectImage(room40ThirdNote,752,427,95,105);
    label('E. M. 先生肖像',741,538,10,'#334047','sans-serif');
  }
  if(number==='38'){
    label('第三处数字图像 · 墙位待核',112,92,10,'#f4e3c7','sans-serif');
    drawScenicObjectImage(room38ThirdNote,265,104,90,125);
    label('侧向数字图像站 · 非现场墙位',620,92,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(room38SecondNote,685,103,110,112);
  }
  if(number==='42'){
    archiveReadingStand(505);
    label('当季陈列待核',665,114,15,'#f4e3c7','sans-serif');
    label('未展出纸本仅在 E 中阅读',665,159,11,'#f4e3c7','sans-serif');
  }
  if(number==='41'){
    label(exhibitionExpired(room41Note)?'历史专题在线图像 · 现况待核；数字台非现场设施':'当季专题在线图像 · 数字台非现场设施',390,79,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(room41Note,430,91,155,109);
    drawScenicObjectImage(room41SecondNote,660,91,130,109);
    label('同组第二张在线图稿 · 展柜位置待核',632,225,10,'#f4e3c7','sans-serif');
  }
  if(number==='43'||number==='44'||number==='45'){
    const work={'43':room43Note,'44':room44Note,'45':room45Note}[number];
    label('卡尚画廊范围作品 · 数字资料台非现场设施',390,number==='44'?79:96,11,'#f4e3c7','sans-serif');
    if(number==='45'){
      const image=scenicImage(work,{x:440,width:130}),height=160,width=image.complete&&image.naturalWidth&&image.naturalHeight?Math.max(30,Math.min(130,Math.round(height*image.naturalWidth/image.naturalHeight))):55;
      drawScenicObjectImage(work,505-width/2,95,width,height);
    }
    else drawScenicObjectImage(work,420,number==='43'?108:91,170,number==='43'?88:109);
  }
  label(`${number} · ${theme} / ${number==='42'?'陈列待核':number==='46'?'单件展位待核':'墙位待核'}`,['38','39','40'].includes(number)?55:390,255,18,'#f2e4ca');
  if(number==='47')label('三屏取材馆方 2019 年记述 · 本厅与当季片目待核',390,282,11,'#f4dfc0','sans-serif');
  if(number==='42'){rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label('档案学习站 · 非现场设施',430,329,11,'#f1e6cc','sans-serif')}
  else {rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label('数字导览 · 非现场设施',430,329,11,'#f1e6cc','sans-serif')}
  if(number==='46'){rect(182,305,176,39,'#dce9e4');rect(185,308,170,33,'#203f54');label('左拉剪影 · 数字档案',193,329,11,'#f1e6cc','sans-serif')}
  if(number==='40'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('静物画 · 数字导览',659,329,11,'#f1e6cc','sans-serif')}
  if(number==='38'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('《马戏团》· 数字导览',659,329,11,'#f1e6cc','sans-serif')}
  if(number==='39'){rect(208,305,176,39,'#dce9e4');rect(211,308,170,33,'#203f54');label('劳动图像 · 数字导览',219,329,11,'#f1e6cc','sans-serif')}
  if(number==='41'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('第二张图稿 · 数字导览',659,329,11,'#f1e6cc','sans-serif')}
  if(number==='46'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('萨利斯剪影 · 两厅资料',658,329,11,'#f1e6cc','sans-serif')}
  if(number==='47'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('骑马剪影 · 数字档案',659,329,11,'#f1e6cc','sans-serif')}
  sprite(t);
}
// Light falls on the floor before furniture, art and wayfinding are painted.
function windowLight(t,width,pitch){
  const offset=window.ORSAY_CONTINUOUS_ROOMS?.offset()||0;
  const phase=reduceAmbientMotion?.matches?0:t/8200;
  const drift=Math.round(13*Math.sin(phase));
  ctx.save();ctx.beginPath();ctx.rect(0,416,width,204);ctx.clip();
  for(let x=44-offset%pitch;x<width+100;x+=pitch){
    const strength=.55+.29*Math.sin(phase+(x+offset)/570);
    ctx.globalAlpha=strength;
    for(let pane=0;pane<3;pane++){
      const a=x+drift+pane*41,b=a-69;
      polygon([[a,416],[a+37,416],[b+44,609],[b,609]],'#ffe4a322');
      polygon([[a-22,478],[a+18,478],[a+17,481],[a-23,481]],'#61493321');
    }
  }
  ctx.restore();
}
function drawWestRoom(t){
  const number=room(),isTemporary=number==='33',width=westWidth(),noteX=westNoteX();
  ctx.clearRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(0,0,width,H);ctx.clip();
  if(!window.ORSAY_IMPRESSIONIST_ART?.drawShell({zone:player.zone,width,height:H,pigment:galleryPigments.slate,offset:window.ORSAY_CONTINUOUS_ROOMS?.offset()||0})){
    rect(0,0,width,282,number==='28'?'#373b3a':'#697a7e');floor();
    if(number!=='28'&&number!=='33')ceiling();
    wall(35,width-35,number==='28'?'#424442':isTemporary?'#34383b':galleryPigments.slate);
  }
  if(number!=='28')windowLight(t,width,302);
  if(window.ORSAY_CONTINUOUS_ROOMS?.active()){
    // A narrow roof-edge joint separates the documented clock-room palette
    // from the gallery's glazing without putting a new door in its walk plane.
    if(number==='28'){rect(width-62,0,6,100,'#545955');rect(width-58,0,2,100,'#404747')}
    if(number==='29'){rect(54,0,5,100,'#404747');rect(59,0,2,100,'#545955')}
  }
  const sceneWorks={'29':room29Note,'30':room30Note,'31':room31Note,'32':room32Note,'34':room34Note,'35':room35Note};
  if(sceneWorks[number]){
    const imageWidth=number==='35'?195:number==='29'?150:165,imageX=number==='34'?300:Math.round((width-imageWidth)/2);
    drawScenicReproduction(sceneWorks[number],imageX,91,imageWidth,116);
    if(number!=='29')label('数字图像台 · 厅号已核，原作墙位待核',number==='30'?330:imageX+(number==='32'?15:-35),79,11,'#f3e4ca','sans-serif');
  }
  if(isTemporary){
    const work=activeRoom33Note();
    label(exhibitionExpired(work)?'历史专题图像 · 数字台非现场设施；现况待核':'当季专题图像 · 数字台非现场设施；墙位待核',142,79,11,'#f3e4ca','sans-serif');
    drawScenicObjectImage(work,317,101,122,105);
    if(zoneDatePhase(room33Note)==='current'){
      drawScenicObjectImage(room33FelixNote,79,106,94,94);
      rect(20,305,140,39,'#dce9e4');rect(23,308,134,33,'#203f54');
      label('汤盆设计图 · 数字档案',29,329,10,'#f1e6cc','sans-serif');
    }
  }
  if(number==='29'){
    label('侧向数字图像台 · 非原作墙位',205,83,10,'#f3e4ca','sans-serif');
    drawScenicObjectImage(room29GardenNote,64,103,118,104);
    rect(70,305,152,39,'#dce9e4');rect(73,308,146,33,'#203f54');label('《花园中的女人们》',80,329,11,'#f1e6cc','sans-serif');
    // Leave room for frame, caption and reveal before the 29→30 cutaway.
    drawScenicReproduction(room29SecondNote,397,91,127,116);
    rect(401,305,129,39,'#dce9e4');rect(404,308,123,33,'#203f54');label('《喜鹊》· 研究导览',412,329,11,'#f1e6cc','sans-serif');
  }
  if(number==='30'){
    drawScenicReproduction(room30RegattaNote,452,99,150,106);
  }
  if(number==='31'){
    drawScenicReproduction(room31BoatNote,65,92,118,117);
    rect(51,305,156,39,'#dce9e4');rect(54,308,150,33,'#203f54');
    label('《划船》· 数字导览',66,329,11,'#f1e6cc','sans-serif');
    drawScenicReproduction(room31DanceNote,437,92,118,117);
    rect(430,305,150,39,'#dce9e4');rect(433,308,144,33,'#203f54');
    label('《舞蹈课》· 数字导览',441,329,11,'#f1e6cc','sans-serif');
  }
  if(number==='32'){
    drawScenicReproduction(room32SecondNote,254,91,165,116);
    label('第三处数字图像台 · 原作墙位待核',682,76,10,'#f3e4ca','sans-serif');
    drawScenicObjectImage(room32ThirdNote,680,91,110,118);
    rect(243,305,174,39,'#dce9e4');rect(246,308,168,33,'#203f54');label('吉约曼 · 数字导览',258,329,11,'#f1e6cc','sans-serif');
    rect(648,305,174,39,'#dce9e4');rect(651,308,168,33,'#203f54');label('卡米耶 · 肖像史',659,329,11,'#f1e6cc','sans-serif');
  }
  if(number==='34'){
    drawScenicReproduction(room34RightUmbrellaNote,127,91,140,116);
    rect(116,305,174,39,'#dce9e4');rect(119,308,168,33,'#203f54');
    label('莫奈 · 右转人物',131,329,11,'#f1e6cc','sans-serif');
  }
  if(number==='28'){
    if(!window.ORSAY_RECAST?.loaded("passage"))clockWindow(252,224,111);
    landmarkDoor(500,70,226);label('T 路线示意 · 门位待核 ↑',422,301,11,'#f2e4ca','sans-serif');
    label('钟窗 · 走近后面向上方观察',53,299,11,'#f2e4ca','sans-serif');
    window.ORSAY_FURNITURE.clockRoomCabinet();
    label('五层纪念品柜台 · 入口区域示意',574,262,10,'#f2e4ca','sans-serif');
    window.ORSAY_FURNITURE.bench(170,465,149);
    label('钟厅长凳旁充电点 · 座椅位置示意',119,530,10,'#f2e4ca','sans-serif');
  }
  if(number!=='28')galleryOpening(isTemporary?70:90);
  if(number!=='28')galleryOpening(width-(isTemporary?70:90));label(`${number} · ${number==='28'?'钟厅／建筑':isTemporary?room33Label().slice(5):'印象派'} / 墙位待核`,number==='28'?320:noteX-130,number==='28'?106:255,18,'#f2e4ca');
  rect(noteX-87,305,174,39,'#dce9e4');rect(noteX-84,308,168,33,'#203f54');
  label('数字导览 · 非现场设施',noteX-74,329,11,'#f1e6cc','sans-serif');
  label(`${Number(number)+1} 厅 →`,isTemporary?335:width-175,number==='29'||isTemporary?359:325,11,'#f0e3cc','sans-serif');
  label(number==='28'?'← F 交通核 · 入口示意':`← ${Number(number)-1} 厅 · 通行开口示意`,isTemporary?100:56,number==='29'||isTemporary?359:325,11,'#f0e3cc','sans-serif');
  sprite(t);
  ctx.restore();
}
function terraceSkyline(){
  // Layered, unmeasured scenery: no named Paris landmark or sightline is inferred.
  rect(0,0,SIDE_W,415,'#c2d2d0');rect(0,0,SIDE_W,84,'#aabfc1');rect(0,84,SIDE_W,76,'#b4c8c8');
  rect(0,160,SIDE_W,58,'#c6d3cd');rect(0,218,SIDE_W,36,'#d5d9ca');
  for(const [x,y,w] of [[78,80,143],[139,74,76],[522,116,207],[566,109,103],[745,55,96]]){
    rect(x,y,w,5,'#e9e9d755');rect(x+18,y+5,w-33,3,'#eceddf44');
  }
  for(let x=-16,i=0;x<SIDE_W;x+=52,i++){
    const top=216+[7,0,13,4,9][i%5],width=46+(i%3)*5;
    rect(x,top,width,64,'#b8c3b9');polygon([[x-3,top],[x+8,top-10],[x+width-8,top-10],[x+width+3,top]],'#a6b6b0');
    rect(x+12,top-15,4,8,'#a7b8b0');
    for(let n=0;n<3;n++)rect(x+9+n*13,top+12,4,6,'#d5dbcc');
  }
  for(let x=-28,i=0;x<SIDE_W;x+=89,i++){
    const top=251+[0,8,-8,4][i%4],width=78;
    rect(x,top,width,54,i%2?'#b6b9a6':'#c4c2ad');
    polygon([[x-5,top],[x+10,top-15],[x+width-13,top-15],[x+width+3,top]],'#829796');
    rect(x+13,top-12,4,8,'#c5c3b1');rect(x+55,top-18,5,12,'#9eaaa1');
    for(let row=0;row<2;row++)for(let n=0;n<4;n++){
      rect(x+10+n*16,top+9+row*17,5,8,'#8e9d96');rect(x+11+n*16,top+9+row*17,2,6,'#d9d6be');
    }
    rect(x,top+47,width,3,'#a3ab99');
  }
  rect(0,297,SIDE_W,32,'#667f6c');
  for(let x=-18,i=0;x<SIDE_W;x+=52,i++){
    const top=285+(i%3)*5;
    rect(x+8,top,29,32,'#82977b');rect(x,top+9,46,25,'#748b73');
    rect(x+5,top+5,33,12,'#91a184');rect(x+26,top+17,20,16,'#5e7a67');
  }
  rect(0,329,SIDE_W,7,'#b5b79f');rect(0,336,SIDE_W,79,'#8eaaa8');
  for(let row=0;row<5;row++)for(let x=19+(row%2)*37;x<SIDE_W;x+=103){
    rect(x,345+row*13,46+(x%3)*9,2,row%2?'#c5d0bb66':'#d7ddc877');
    rect(x+22,349+row*13,21,2,'#6d929455');
  }
}
function terracePaving(){
  rect(0,415,SIDE_W,205,'#c8bca0');rect(0,415,SIDE_W,7,'#f0e1bd');
  for(let row=0;row<6;row++){
    const y=424+row*34;
    for(let x=(row%2?-42:0);x<SIDE_W;x+=87){
      rect(x+2,y,83,31,(row+(x+42)/87|0)%3?'#d4c7aa':'#cfc1a3');
      rect(x+3,y,81,2,'#eadcbd');rect(x+84,y+2,2,28,'#b1a589');
      rect(x+8,y+7,30,1,'#e1d3b744');rect(x+46,y+23,24,1,'#a99d8344');
    }
    rect(0,y+31,SIDE_W,2,'#a99e86');
  }
  polygon([[0,422],[SIDE_W,422],[SIDE_W,433],[0,433]],'#546c5a22');
  // The railing casts small, repeated shadows onto the paving, not broad dark panels.
  for(let x=30;x<SIDE_W;x+=108){
    polygon([[x,423],[x+5,423],[x+42,481],[x+37,481]],'#596b5833');
    polygon([[x,447],[x+100,447],[x+104,452],[x+4,452]],'#596b5822');
  }
  rect(0,607,SIDE_W,13,'#9a8b7044');
}
function terraceRailing(){
  rect(0,352,SIDE_W,5,'#3d5851');rect(0,352,SIDE_W,2,'#9da78d');
  rect(0,393,SIDE_W,3,'#4f675b');rect(0,413,SIDE_W,4,'#344d45');
  for(let x=30;x<SIDE_W;x+=108){
    rect(x-3,349,11,7,'#536d5e');rect(x,354,5,66,'#40594f');rect(x,355,2,59,'#9ba68a');
    for(let n=1;n<4;n++)rect(x+n*25,359,2,54,'#596f5f');
    polygon([[x+48,370],[x+55,378],[x+48,386],[x+41,378]],'#82917a');
    polygon([[x+48,373],[x+52,378],[x+48,383],[x+44,378]],'#a7b7a0');
  }
  rect(0,419,SIDE_W,4,'#8b8f75');
}
function terraceTable(x,y){
  // Foot positions share the visitor's floor plane; all furniture remains schematic.
  polygon([[x-20,y+51],[x+79,y+51],[x+104,y+67],[x+4,y+67]],'#4c57482c');
  for(const side of [-1,1]){
    const cx=x+(side<0?-22:65);
    rect(cx,y+8,27,30,'#4f7168');rect(cx+3,y+11,21,21,'#8da795');
    for(let n=0;n<3;n++)rect(cx+6+n*6,y+12,2,19,'#c0c5a3');
    rect(cx-2,y+34,31,7,'#3a5d54');rect(cx+2,y+41,4,20,'#3d5449');rect(cx+23,y+41,4,20,'#3d5449');
  }
  polygon([[x-1,y+4],[x+63,y+4],[x+73,y+14],[x-11,y+14]],'#e5dac2');
  rect(x-11,y+14,84,5,'#8b8d75');rect(x+26,y+19,8,35,'#53665b');
  rect(x+11,y+54,38,4,'#46584d');rect(x+27,y+25,2,27,'#9caa8e');
  rect(x+14,y+5,11,7,'#f5eddb');rect(x+16,y+4,7,2,'#6f5a45');rect(x+25,y+6,3,4,'#e6d7b8');
  rect(x+42,y+7,13,2,'#b9a480');
}
function terraceCupSign(x,y){
  rect(x-17,y,36,29,'#20332c30');rect(x-18,y-2,36,29,'#b69b6f');
  rect(x-17,y-1,34,27,'#33463d');rect(x-16,y,32,1,'#617063');
  rect(x-8,y+7,14,7,'#f3ecd9');rect(x-6,y+14,10,2,'#f3ecd9');
  rect(x+6,y+7,4,2,'#f3ecd9');rect(x+9,y+9,2,3,'#f3ecd9');rect(x+6,y+12,4,2,'#f3ecd9');
  rect(x-10,y+19,22,1,'#d2c09b');rect(x-8,y+20,18,1,'#b4a17e');
  rect(x-5,y+3,1,2,'#b4bea9');rect(x+1,y+2,1,3,'#b4bea9');
}
function drawWestCafe(t){
  ctx.clearRect(0,0,W,H);terraceSkyline();terracePaving();terraceRailing();
  // Refine the existing distant stone silhouette without inventing a named sculpture.
  rect(697,319,112,95,'#b8b099');rect(704,322,98,84,'#d7ccb2');rect(794,325,8,81,'#aea58d');
  rect(688,309,130,12,'#e6d9bc');rect(707,282,93,27,'#d9ceb5');rect(717,268,73,14,'#e9dfc4');
  rect(731,258,44,10,'#c6bea6');rect(690,412,128,11,'#a99d82');rect(685,423,139,5,'#ebe0c2');
  polygon([[688,428],[815,428],[847,457],[720,457]],'#6d705936');
  terraceTable(399,431);terraceTable(710,477);
  // A small serving ledge replaces the former floating, blank text rectangle.
  rect(91,383,102,7,'#efe2c1');rect(98,390,88,34,'#557365');
  for(let x=106;x<184;x+=14){rect(x,393,2,28,'#9ba787');rect(x+3,393,6,2,'#bec5a3')}
  rect(95,424,94,5,'#354e44');terraceCupSign(140,345);
  rect(192,609,136,5,'#f0e0bb');rect(192,615,136,5,'#8f866e');
  label('↓ 返回露台 · 分段示意',118,301,12,'#263b40','sans-serif');
  label('CAFÉ · 馆方图示；柜台位置未知',99,248,13,'#263b40','sans-serif');label('露台西端 · 家具与石雕的具体站位未核',289,455,14,'#263b40');sprite(t);
}
function drawTerrace5(t,now=new Date()){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawTerrace('terrace5',SIDE_W,H)){terraceSkyline();terracePaving();terraceRailing()}
  // The museum's 2025 terrace release describes Guimard entrance elements at the bar;
  // their current arrangement and exact position are not documented.
  const barX=348;
  polygon([[barX-11,431],[barX+201,431],[barX+236,460],[barX+24,460]],'#4c615032');
  rect(barX-12,278,6,151,'#375d4d');rect(barX+194,278,6,151,'#375d4d');
  polygon([[barX-15,280],[barX-15,271],[barX+13,271],[barX+13,263],[barX+52,263],[barX+52,257],[barX+139,257],[barX+139,263],[barX+177,263],[barX+177,271],[barX+202,271],[barX+202,280]],'#496e58');
  rect(barX+18,272,158,3,'#acb48c');rect(barX-9,282,3,87,'#97ab87');rect(barX+195,282,2,87,'#97ab87');
  for(const x of [barX-12,barX+194]){rect(x-5,292,16,5,'#698267');rect(x-3,302,12,4,'#698267')}
  window.ORSAY_FURNITURE.terraceBarCounter(barX);
  // A turn along the paving leads to the west cafe; the river balustrade stays closed.
  polygon([[0,430],[201,430],[201,483],[158,483],[158,458],[0,458]],'#ece0bd55');
  rect(0,429,202,2,'#f1e2bb');rect(0,458,156,2,'#a29473');rect(201,431,2,52,'#ac9f7c');
  terraceCupSign(62,391);
  rect(105,442,77,2,'#b7ab88');rect(180,442,2,19,'#b7ab88');
  drawExitArrow('up',180,Math.abs(player.x-180)<65);
  rect(744,609,132,5,'#f0e0bb');rect(744,615,132,5,'#8f866e');
  label('2025 · 吉马尔元素吧台意象',352,320,10,'#28483f','sans-serif');
  label('咖啡点 ↑',126,307,13,'#f2eadb','sans-serif');label('Campana ↓',733,307,13,'#f2eadb','sans-serif');
  if(scene.clientWidth<620){label('露台 · 沿外侧步行',489,225,15,'#263f50');label(terraceSeasonCue(now).includes('仅供数字漫游')?'馆方仅称夏季 · 数字预览':'夏季开放日与天气待核',489,246,11,'#263f50','sans-serif')}
  else{label(terraceSeasonCue(now).includes('仅供数字漫游')?'露台 · 当前为数字漫游；馆方只公布夏季开放':'露台 · 沿印象派翼外侧步行；开放日与天气待核',89,110,16,'#263f50');label('河面、栏杆与树影参考馆方照片；2025 吧台元素、视线及入口均为示意',82,405,12,'#334950','sans-serif')}
  label('↑ 西端咖啡点',95,416,12,'#334950','sans-serif');label('↓ Café Campana · 门位未核',657,416,12,'#334950','sans-serif');sprite(t);
}
function drawCore(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell(player.zone,SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#4e5961');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
  }
  if(eLiftFloors.includes(player.zone)){trafficLift(185,110,197,'e-core');if(!window.ORSAY_THRESHOLDS)wayfindingSign('E',126,152,48)}
  else{rect(55,135,26,25,'#9f3d32');ctx.fillStyle='#fff0d8';ctx.font='16px Georgia,serif';ctx.fillText('F',63,153);wayfindingSign('0 · 2 · 3 · 4 · 5',87,135,188)}
  label('F 核含楼梯与电梯；E 电梯另据 2026 导览图',330,91,12,'#f2e5cd','sans-serif');
  label('门位、距离与其余外观为示意',330,108,11,'#d9d9cf','sans-serif');
  trafficLift(430,142,173,'f-core');if(!window.ORSAY_THRESHOLDS)wayfindingSign('F',350,125,48);
  if(!window.ORSAY_THRESHOLDS)roomPlaque(floorNumber(player.zone),561,190);
  fCoreStairEntrance(659,216,112,199);wayfindingSign(`F ${player.zone==='core5'?'↓':'↑'} ${floorNumber(defaultStairDestination())}`,690,175,50);
  drawExitArrow('up',715,nearStair());
  label('ESCALIER',680,162,12,'#f2e5cd','sans-serif');
  label(`F／E 交通区 · ${floorNumber(player.zone)} 层 / 门位示意`,88,258,17,'#f2e5cd');
  label(eLiftFloors.includes(player.zone)?'左侧 E 无障碍电梯；中间 F 电梯；右侧 F 楼梯':'中间 F 电梯；右侧 F 楼梯；五层图未标 E',92,325,12,'#f2e5cd','sans-serif');
  label('五层服务据 2011 年建成资料；当日运行待核',92,347,10,'#d9d9cf','sans-serif');
  galleryDoor(SIDE_W-90);if(player.zone==='core2'){galleryDoor(90);floorPassage(250);label('↓ Pavillon Amont 中层 · 入口示意',150,483,11,'#f2e5cd','sans-serif')}
  label(player.zone==='core5'?'向右回 28 厅 →':player.zone==='core2'?'向右走楼梯连桥到罗丹平台 →':player.zone==='core0'?'向右走向中央雕塑通道 →':scene.clientWidth<620?'新艺术展区 →':'向右走向 Pavillon Amont →',scene.clientWidth<620&&['core3','core4'].includes(player.zone)?SIDE_W-330:SIDE_W-300,330,11,'#f2e5cd','sans-serif');if(player.zone==='core2')label('← 61–66 区',54,330,11,'#f2e5cd','sans-serif');
  sprite(t);
}
function drawCCore(t){
  const ground=player.zone==='coreC0',fifth=player.zone==='coreC5';
  const compactFifth=fifth&&scene.clientWidth<620;
  const compactMiddle=player.zone==='coreC2'&&scene.clientWidth<620;
  const compactGround=ground&&scene.clientWidth<620;
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell(player.zone,SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#657078');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
  }
  label(compactFifth?'C / 5F':compactMiddle?'C / 2F':compactGround?'C / 0F':fifth?'C / CIRCULATION':'C / ESCALIER',compactFifth?405:compactMiddle||compactGround?380:fifth?553:569,263,18,'#f3e8ce');
  if(!fifth){if(!ground)trafficLift(300,96,208,'c-core');label(compactMiddle||compactGround?'C 电梯仅通 0／2 层':'C 电梯 · 图上仅核 0／2 层',compactMiddle||compactGround?190:208,300,11,'#f3e8ce','sans-serif')}
  else{
    // The fifth-floor C connection is unverified: a solid resting wall, never a fake lift.
    rect(428,472,163,5,'#353b3826');rect(438,475,143,3,'#353b3826');
    rect(420,365,176,61,'#7f7b6b');rect(426,371,164,50,'#b7b09b');
    rect(427,371,162,2,'#d1cab5');rect(428,376,158,1,'#928d7a');rect(428,398,158,1,'#928d7a55');
    rect(433,438,8,36,'#535c51');rect(575,438,8,36,'#535c51');
    rect(433,439,2,32,'#8b9480');rect(575,439,2,32,'#8b9480');
    rect(413,426,190,12,'#5f5c4d');rect(417,421,182,7,'#a69c80');rect(419,421,178,2,'#cbc0a2');
  }
  if(compactFifth)label('C 交通点 · 五层尽头',390,95,12,'#f3e8ce','sans-serif');
  else if(compactMiddle)label('C 交通点 · 中层',190,95,12,'#f3e8ce','sans-serif');
  else if(compactGround)label('C 交通点 · 底层',190,95,12,'#f3e8ce','sans-serif');
  else label(`C 交通点 · ${floorNumber(player.zone)} 层`,91,252,22,'#f3e8ce');
  label(compactFifth?'← 卡尚画廊 · 跨层待核':compactMiddle?'← 50 连桥；→ 72 厅':compactGround?'入口 ← · C 楼梯/电梯到中层':ground?'从入口服务区进入；向右走楼梯或乘电梯到中层':fifth?'← 卡尚画廊；跨层路线与当前开放状态待核':'← 50 号连桥　上方入口：下楼至底层　→ 72 厅一侧',compactFifth?390:compactMiddle||compactGround?190:87,328,12,'#f3e8ce','sans-serif');
  label(compactFifth?'与中层 C 电梯关系待核':compactMiddle?'门洞与踏步为示意':compactGround?'C 据馆方图；门位与尺度示意':fifth?'五层 C 据馆方图；与中层 C 是否为同一电梯待核':'底层与中层 C 据馆方图；门洞、踏步和尺度示意',compactFifth?390:compactMiddle||compactGround?190:91,compactFifth||compactMiddle||compactGround?352:396,11,'#f3e8ce','sans-serif');
  if(ground){galleryDoor(180);trafficLift(300,96,208,'c-core');label(compactGround?'↑ 入口':'↑ 返回底层入口服务区',compactGround?190:74,420,11,'#f3e8ce','sans-serif')}
  else if(fifth){galleryDoor(90);label(compactFifth?'← 返回 47 厅':'← 返回 47 厅一侧 · 接口示意',75,303,11,'#f3e8ce','sans-serif')}
  else{galleryDoor(90);galleryDoor(SIDE_W-90);schematicStairEntrance(450,216,100,199,'down');wayfindingSign('C ↓ 0',475,175,50);label(compactMiddle?'0 层楼梯':'C 楼梯 · 下至 0 层',compactMiddle?440:419,300,11,'#f3e8ce','sans-serif')}
  sprite(t);
}
function drawDCore(t){
  const fifth=player.zone==='coreD5';
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell(player.zone,SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#596c70');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
  }
  trafficLift(500,128,179,'d-core');
  const compact=scene.clientWidth<620;
  label(fifth?'D · 五层交通区':'D · 中层交通区',compact?390:85,compact?108:248,compact?17:22,'#f1e7d2');
  label(compact?fifth?'邻近 38 厅 · 前室与门位待核':'邻近 51 厅 · 前室与门位待核':fifth?'馆方图标在 38 厅与 Café Campana 邻近；前室与门位待核':'馆方图标在 51 厅与餐厅旁；真实门位、前室与尺度待核',compact?390:85,299,12,'#f1e7d2','sans-serif');
  label(compact?`面向电梯选 ${fifth?'2':'5'} 层`:`走近电梯、面向上方，再选择 ${fifth?'2':'5'} 层`,compact?390:85,328,13,'#f1e7d2','sans-serif');
  if(!fifth){galleryDoor(SIDE_W-90);label(compact?'餐厅方向 → · 入口待核':'餐厅方向 → · D 前室是否直通待核',566,337,11,'#f1e7d2','sans-serif')}
  floorPassage(180);label(fifth?'↓ 返回 38 厅旁连接带 · 示意接口':'↓ 返回 51 厅 · 示意接口',74,408,12,'#f1e7d2','sans-serif');
  sprite(t);
}
function drawStairInfo(source){
  const x=camera+18,width=Math.min(340,sceneViewportWorldWidth()-36);
  rect(x,122,width,110,'#17262de8');rect(x,122,4,110,'#cda981');
  label(stairWalk.kind==='bridge'?'中层 · 楼梯连桥':`${floorNumber(stairWalk.from)} 层 ${Number(floorNumber(stairWalk.to))>Number(floorNumber(stairWalk.from))?'上行':'下行'} → ${floorNumber(stairWalk.to)} 层`,x+15,148,19,'#f3e8d3');
  label(source,x+15,170,11,'#f3e8d3','sans-serif');
  label('路线进度',x+15,194,11,'#f3e8d3','sans-serif');
  rect(x+93,185,width-108,10,'#53636a');rect(x+93,185,(width-108)*stairWalk.progress,10,'#cda981');
  label(stairWalk.kind==='bridge'&&stairWalk.from==='rodin'?'← 继续　→ 退回罗丹平台':'→ 继续　← 退回本层',x+15,216,11,'#f3e8d3','sans-serif');
}
function drawStair(t){
  const kind=stairWalk.kind||'f-core',red=kind==='f-core',bridge=kind==='bridge';
  // Reuse the same schematic bridge profile on return; its slope is not a measured section.
  const up=!bridge&&Number(floorNumber(stairWalk.to))>Number(floorNumber(stairWalk.from));
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawStairShell(kind,SIDE_W,H)){
  rect(0,0,SIDE_W,H,'#34453e');ceiling(0,SIDE_W);
  rect(45,98,810,464,red?'#975a49':'#c1b598');rect(59,108,782,444,red?'#a76a56':'#d5c8ac');
  if(red){
    // Only F uses the architect-photographed red wall; other cores remain schematic.
    for(let x=74;x<835;x+=26)rect(x,109,2,438,'#593e3433');
    for(let y=128;y<548;y+=28)rect(61,y,778,2,'#d18b6a55');
  }else{
    for(let y=132;y<548;y+=34)rect(61,y,778,2,'#ece0c2');
    for(let x=75;x<830;x+=145)rect(x,110,2,437,'#aa9f8455');
  }
  for(const x of [53,280,620,837]){rect(x,98,10,457,red?'#4f5144':'#9c997e');rect(x+2,102,3,449,red?'#918670':'#e6d8b7')}
  if(bridge){
    for(let x=82;x<800;x+=120){
      rect(x,120,95,137,'#60796f');rect(x+6,126,83,123,'#a5b7a5');rect(x+12,133,71,109,'#ccd5bf');
      rect(x+45,126,4,123,'#71887a');rect(x+6,190,83,4,'#92a490');
    }
  }
  }
  const startY=up?432:240,endY=up?267:405;
  // Keep the tread line aligned to the existing animated foot positions.
  polygon([[79,startY+17],[79,startY+40],[762,endY+40],[762,endY+17]],'#263a33');
  // Continuous landings and a visible underside give both flights a readable height.
  const slope=(endY-startY)/605;
  const beam=(y,h,color)=>polygon([[95,startY+y],[95,startY+y+h],[755,endY+y+h],[755,endY+y]],color);
  beam(27,21,'#18292e');beam(29,3,'#677473');beam(44,2,'#a8afab');
  for(const [x,surface,len] of [[0,startY,101],[750,endY,150]]){
    rect(x,surface,len,42,'#263234');rect(x,surface,len,5,'#ddc8a3');
    rect(x,surface+11,len,3,'#767f78');rect(x,surface+35,len,2,'#909b92');

  }
  for(let n=0;n<12;n++){
    const x=105+n*55,y=startY+slope*n*55;
    rect(x,y-72,4,75,'#273637');rect(x+1,y-72,1,71,'#81908c');
  }
  for(const off of [27,47])polygon([[105,startY-off],[105,startY-off+3],[710,endY-off+3],[710,endY-off]],'#344443');
  for(let n=0;n<12;n++){
    const x=95+n*55,y=up?432-n*15:240+n*15;
    rect(x,y,59,8,red?'#4d5144':'#a09072');rect(x+3,y+8,53,7,red?'#303b33':'#5c6654');
    rect(x+5,y,49,3,red?'#baad8a':'#e3d2ab');
    rect(x+5,y+7,48,1,red?'#81775f':'#8a785c');
  }
  rect(56,startY-1,46,10,'#c5b38e');rect(751,endY-1,66,10,'#c5b38e');
  rect(56,startY+9,46,10,'#65634e');rect(751,endY+9,66,10,'#65634e');
  polygon([[99,startY-73],[99,startY-78],[704,endY-78],[704,endY-73]],'#c3baa0');
  polygon([[99,startY-73],[99,startY-70],[704,endY-70],[704,endY-73]],'#293638');
  for(const [x,y,w] of [[0,startY,102],[704,endY,196]]){
    rect(x,y-78,w,5,'#c3baa0');rect(x,y-73,w,3,'#293638');
    for(const off of [27,47])rect(x,y-off,w,3,'#344443');
    for(let u=x+6;u<x+w;u+=46)rect(u,y-70,4,70,'#273637');
  }
  const source=kind==='bridge'?'2011 建成的楼梯连桥；踏步数、坡向与端口示意':kind==='c-core'?'C 两端据馆方图；踏步、门位待核':kind==='cafe'?'咖啡厅楼层有依据；楼梯形态示意':kind==='tower'?'T 两端据馆方图和历史路线；门位待核':'红墙与开放踏步参照 2012 年建筑师照片；出口待核';
  if(sceneDebugLabels)drawStairInfo(source);
  wayfindingSign(bridge?'2 · PASSERELLE':`${floorNumber(stairWalk.from)} → ${floorNumber(stairWalk.to)}`,62,102,178);
  // A small progress inset replaces the old large empty opaque panel.
  rect(348,572,208,5,'#233c32');rect(348,572,208*stairWalk.progress,5,'#d7bc8b');
  if(sceneDebugLabels&&(stairWalk.from==='core0'||stairWalk.to==='core0'))label('1 层过渡示意 · 不设展厅入口',353,260,14,'#f2e6cc','sans-serif');
  sprite(t);
}
function drawPavilion(t){
  const level=floorNumber(player.zone);
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:player.zone,width:SIDE_W,height:H})){
  floor();
  rect(0,0,SIDE_W,415,level==='3'?'#51434c':'#5c4953');
  rect(0,0,SIDE_W,38,'#2c3030');rect(0,38,SIDE_W,5,'#887a70');
  // The documented red wall and glass balustrades form a lightwell, not a doorway.
  rect(24,0,264,415,'#283534');rect(37,0,211,405,'#7f9490');
  polygon([[37,0],[248,0],[222,78],[61,78]],'#d5dfd2');
  for(let x=50;x<249;x+=39){rect(x,0,4,48,'#708b85');polygon([[x,48],[x+4,48],[x-10,78],[x-14,78]],'#84958a')}
  rect(61,80,162,323,'#b4beb0');rect(62,81,160,3,'#e5e7d8');
  for(const y of [126,262]){
    rect(41,y,204,11,'#2d4541');rect(45,y+11,196,7,'#e1d7be');
    rect(49,y+18,188,63,'#8eaaa17a');
    for(let x=49;x<239;x+=47){rect(x,y+18,3,64,'#c5d4c8');rect(x+5,y+24,36,2,'#e4e9d982')}
    rect(42,y+80,203,7,'#4c6259');rect(42,y+87,203,5,'#d7ceba');
    polygon([[47,y+21],[93,y+21],[130,y+76],[84,y+76]],'#f2ebcb24');
  }
  rect(248,0,39,415,'#954b4a');rect(248,0,6,415,'#c16b60');rect(280,0,8,415,'#643d3e');
  for(let y=73;y<405;y+=53)rect(254,y,24,2,'#bd686122');
  rect(288,43,SIDE_W-288,10,'#342f34');rect(288,393,SIDE_W-288,16,'#3b3339');
  rect(288,409,SIDE_W-288,6,'#b29c7d');
  for(const x of [350,532,714]){
    rect(x,42,3,25,'#b8aa8d');rect(x-9,66,22,8,'#4c4541');rect(x-5,74,14,4,'#ecd5a3');
    polygon([[x-5,79],[x+9,79],[x+54,192],[x-50,192]],'#f6dbac08');
  }
  polygon([[52,416],[228,416],[344,568],[144,568]],'#e5d6a91b');
  }
  const sourceX=scene.clientWidth<620?550:430;label(scene.clientWidth<620?'楼层已核 · 展位待核':'数字图像 · 楼层已核，展位待核',sourceX+8,102,10,'#fff1d8','sans-serif');
  if(level==='3')drawScenicObjectImage(pavilionNotes['3c'],300,111,90,111);
  drawScenicObjectImage(pavilionNotes[level],level==='3'?425:341,111,120,111);
  drawScenicObjectImage(pavilionNotes[`${level}b`],615,111,120,111);
  label('贯通采光井 · 视角示意',45,243,10,'#fff1d8','sans-serif');
  label('采光井 · 转向观察',181,329,11,'#fff1d8','sans-serif');
  if(level==='3'){rect(327,305,89,39,'#dce9e4');rect(330,308,83,33,'#203f54');label('女先知 · 导览',334,329,9,'#f1e6cc','sans-serif')}
  label(`PAVILLON AMONT · ${level} 层新艺术运动`,305,256,16,'#fff1d8');
  label('← 返回 F 交通核 · 连接门位示意',52,325,11,'#fff1d8','sans-serif');
  rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label('数字导览 · 非现场设施',430,329,11,'#f1e6cc','sans-serif');
  rect(675,305,164,39,'#dce9e4');rect(678,308,158,33,'#203f54');label(level==='3'?'《狂猎》· 数字导览':'另一把椅子 · 导览',687,329,11,'#f1e6cc','sans-serif');
  label(scene.clientWidth<620?'建筑师照片：红墙、栏板 · 方位示意':'建筑师竣工照：整高红墙与玻璃栏板 · 朝向和色值示意',scene.clientWidth<620?550:438,280,10,'#fff1d8','sans-serif');
  sprite(t);
}
function middleStudyImage(work,x,y,w,h){
  // Fit the frame to the source photograph, keeping its visual bottom aligned.
  // Different aspect ratios should not become a row of identical padded boxes.
  const image=scenicImage(work,{x,width:w});
  if(image.complete&&image.naturalWidth>0&&image.naturalHeight>0){
    const scale=Math.min(w/image.naturalWidth,h/image.naturalHeight);
    const width=Math.round(image.naturalWidth*scale),height=Math.round(image.naturalHeight*scale);
    drawScenicObjectImage(work,x+(w-width)/2,y+h-height,width,height);
  }else drawScenicObjectImage(work,x,y,w,h);
}
function middleSideStudyImage(work,side='right'){
  // These guides explicitly require turning sideways. A low study stand stays
  // on that side of the observation point instead of masquerading as a back-wall work.
  const left=side==='left',x=left?265:710,center=x+45,top=left?427:295,foot=left?594:452;
  rect(center-46,foot,92,6,'#544b3a30');
  rect(center-24,top+107,5,foot-top-107,'#665c46');rect(center+19,top+107,5,foot-top-107,'#665c46');
  rect(center-27,foot-6,11,6,'#928062');rect(center+16,foot-6,11,6,'#928062');
  middleStudyImage(work,x,top,90,105);
}
function drawPavilionMiddle(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'pav2',width:SIDE_W,height:H})){
  rect(0,0,SIDE_W,415,'#68515c');floor();wall(35,SIDE_W-35,'#66565f');
  // The annual report supports the red/purple pavilion character, not furniture coordinates.
  rect(35,100,830,307,'#68515c');rect(35,100,198,307,'#955949');
  rect(35,100,830,8,'#b99b88');rect(35,108,830,3,'#403d3d');
  for(let x=286;x<844;x+=137){rect(x,114,2,284,'#cbb0a01f');rect(x+3,114,1,284,'#392d3722')}
  rect(35,395,830,12,'#59443f');rect(35,407,830,8,'#baa78b');
  rect(42,415,816,5,'#dfd0b4');rect(45,420,810,5,'#66534c');
  }
  galleryDoor(180);
  middleStudyImage(pavilionNotes['2b'],282,106,150,161);
  middleStudyImage(pavilionMiddleGuide,555,106,152,161);
  middleStudyImage(pavilionNotes['2c'],757,106,84,161);
  label('PAVILLON AMONT · 中层',305,257,19,'#f4e8d2');
  label('2011 年报红紫墙与家具平台意象；现况、墙位、门位待核',303,278,10,'#f4e8d2','sans-serif');
  rect(260,305,190,39,'#dce9e4');rect(263,308,184,33,'#203f54');label('维亚尔 · 数字导览',272,329,11,'#f1e6cc','sans-serif');
  rect(534,305,190,39,'#dce9e4');rect(537,308,184,33,'#203f54');label('卢梭 · 数字导览',546,329,11,'#f1e6cc','sans-serif');
  rect(730,305,150,39,'#dce9e4');rect(733,308,144,33,'#203f54');label('德尼 · 屏风右板',741,329,11,'#f1e6cc','sans-serif');
  label('↑ 沿示意入口回 F 核；61–66 厅由 F 核另一侧进入',54,483,11,'#f4e8d2','sans-serif');
  sprite(t);
}
function drawPavilionSeineBridge(){
  // Receding vault and glass bridge retain the documented view into the nave.
  // The stair run is at the left circulation edge, not a second gate across the floor.
  rect(28,77,403,338,'#6e827b');rect(37,86,384,316,'#bec8b9');
  polygon([[45,183],[75,133],[131,103],[332,103],[386,133],[414,183],[414,307],[45,307]],'#dce0cc');
  for(let i=0;i<4;i++){
    const inset=i*28;
    const arch=[[48+inset,286],[48+inset,180],[78+inset,139],[131+inset*.65,110+i*18],[330-inset*.65,110+i*18],[385-inset,139],[412-inset,180],[412-inset,286]];
    ctx.strokeStyle=i%2?'#98a599':'#788d81';ctx.lineWidth=i?3:5;ctx.beginPath();ctx.moveTo(...arch[0]);for(const point of arch.slice(1))ctx.lineTo(...point);ctx.stroke();
  }
  rect(166,218,125,73,'#a8b4a2');
  for(let x=66;x<414;x+=57){rect(x,258,9,52,'#a2a78e');rect(x+9,263,38,37,'#e2dfc9');rect(x,306,47,5,'#838b77')}
  polygon([[44,312],[412,312],[412,408],[44,408]],'#7f9388');
  for(let y=321;y<407;y+=26)rect(44,y,368,2,'#c3cbb8');
  rect(32,321,394,8,'#425e53');rect(32,317,394,4,'#dedfc9');
  for(let x=39;x<422;x+=63){rect(x,330,4,78,'#d4ded1');rect(x+6,337,50,61,'#bdd2c033');rect(x+10,341,43,2,'#eef0d973')}
  rect(29,407,400,8,'#3c554a');
  for(let n=0;n<5;n++){rect(12,418+n*13,118-n*10,8,'#929d89');rect(12,426+n*13,118-n*10,3,'#5a6f60')}
  label('2011 年建成的楼梯连桥 · 拱顶与中轴大厅',77,247,11,'#283c45','sans-serif');
  label('桥端门位与当季通行待核；形状和尺度示意',74,390,11,'#f5eee0','sans-serif');
}
function drawRodinTerrace(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'rodin',width:RODIN_W,height:H})){
  rect(0,0,RODIN_W,H,'#4d5b57');floor();wall(35,RODIN_W-35,'#a69378');
  // A cutaway balcony looks into the nave; artwork photos remain digital study points.
  terraceNaveView(590,940,112);
  rect(588,108,944,5,'#e0d7c2');
  for(const x of [582,1516]){rect(x,105,22,310,'#b2aa94');rect(x+4,109,9,297,'#e4dac1');rect(x+16,109,2,297,'#8f8b7b')}
  }
  drawPavilionSeineBridge();
  landmarkDoor(500,72,229);label('T 路线示意 · 门位待核 ↑',422,301,11,'#fff1d5','sans-serif');
  // The shared object renderer supplies grounded stone plinths.
  drawScenicObjectImage(rodinTerraceNote,908,63,125,187);
  drawScenicObjectImage(rodinMinotaurNote,1191,102,104,106);
  rect(649,445,163,8,'#b7a27e');rect(649,453,163,7,'#6f6651');
  for(const x of [661,790]){rect(x,460,9,32,'#48594a');rect(x-3,491,16,4,'#354737')}
  rect(656,446,149,2,'#e2cba0');rect(650,496,168,6,'#36413422');
  label('TERRASSE RODIN · 中层',620,218,18,'#fff1d5');
  label('隔着平台回望中央大厅 · 建筑关系据馆方图',485,255,13,'#fff1d5','sans-serif');
  rect(880,293,185,37,'#dce9e4');rect(883,296,179,31,'#203f54');
  label('《地狱之门》数字导览',894,317,11,'#f1e6cc','sans-serif');
  rect(1152,293,167,37,'#dce9e4');rect(1155,296,161,31,'#203f54');
  label('《米诺陶》数字导览',1163,317,11,'#f1e6cc','sans-serif');
  label('← 楼梯连桥返回 F · 接口示意',65,327,11,'#fff1d5','sans-serif');
  floorPassage(1250);label('↓ 塞纳侧雕塑平台 · 接口示意',1080,411,11,'#fff1d5','sans-serif');
  galleryDoor(RODIN_W-90);label('67 厅 →',RODIN_W-200,326,12,'#fff1d5','sans-serif');
  label('2022 年沿中轴转向；此数字图像台与准确站位示意',1080,244,10,'#fff1d5','sans-serif');
  sprite(t);
}
function drawTower(t){
  const upper=player.zone==='tower5';ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell(player.zone,SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#697273');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
  }
  label('1986 年历史照片 · 非当季塔楼内景',390,77,10,'#f1e6d4','sans-serif');
  label('T 楼层据游客图；门位与展柜待核',390,92,10,'#f1e6d4','sans-serif');
  drawScenicObjectImage(towerNotes[player.zone],350,100,250,156);
  label(`T · 塔楼建筑展区 / ${upper?'五层':'中层'}`,scene.clientWidth<620?390:160,255,20,'#f1e6d4');
  rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label('建筑史数字导览',444,329,11,'#f1e6cc','sans-serif');
  const stairSignX=scene.clientWidth<620?610:655;label(upper?'T 楼梯 ↓':'T 楼梯 ↑',stairSignX+19,329,11,'#f1e6cc','sans-serif');
  schematicStairEntrance(656,215,108,200,upper?'down':'up');wayfindingSign(upper?'T ↓ 2':'T ↑ 5',685,175,50);
  trafficFloorExit(180);label(`↓ 原路返回${upper?'28 厅':'罗丹平台'}`,80,326,11,'#f1e6d4','sans-serif');sprite(t);
}
function drawRoom67(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'room67',width:SIDE_W,height:H})){
    rect(0,0,SIDE_W,415,'#6b7b70');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
  }
  galleryDoor(90);galleryDoor(SIDE_W-90);
  label(scene.clientWidth<620?'五件作品选读 · 原作墙位待核':'五件作品选读 · 馆方厅号已核，数字图像台位置与原作墙位待核',scene.clientWidth<620?540:210,76,11,'#f4e3c7','sans-serif');
  for(const [index,{x,label:caption}] of room67Stops.entries()){
    middleStudyImage(room67Notes[index],x-47,104,94,155);
    rect(x-57,305,114,39,'#dce9e4');rect(x-54,308,108,33,'#203f54');label(caption,x-49,329,10,'#f1e6cc','sans-serif');
  }
  label('67 · 捐赠收藏',55,255,16,'#f2e5cd');label('图像次序与墙位示意',58,276,11,'#f2e5cd','sans-serif');
  label('← 罗丹平台 · 门位示意',60,380,11,'#f2e5cd','sans-serif');label('中层东翼连接带 →',SIDE_W-230,scene.clientWidth<620?485:380,11,'#f2e5cd','sans-serif');
  sprite(t);
}
function terraceNaveView(x,span,top=94){
  // A layered architectural study based on the existing nave scan and 2011
  // terrace material references: distant windows, lower nave, near parapet.
  // Bay spacing and projection remain schematic, never survey measurements.
  ctx.save();ctx.beginPath();ctx.rect(x,top,span,415-top);ctx.clip();
  rect(x,top,span,415-top,'#c9c4b7');
  rect(x,top,span,8,'#e0d9c7');rect(x,top+8,span,4,'#aaa592');
  for(let left=x-23;left<x+span;left+=266){
    const apex=top+28,spring=top+75,base=top+173;
    const opening=[[left+20,base],[left+20,spring],[left+31,spring-20],[left+55,apex+8],[left+78,apex],[left+188,apex],[left+211,apex+8],[left+235,spring-20],[left+246,spring],[left+246,base]];
    polygon(opening,'#a59b80');
    ctx.save();ctx.beginPath();ctx.moveTo(left+29,base);ctx.lineTo(left+29,spring+2);ctx.lineTo(left+41,spring-19);ctx.lineTo(left+64,apex+14);ctx.lineTo(left+84,apex+8);ctx.lineTo(left+181,apex+8);ctx.lineTo(left+203,apex+14);ctx.lineTo(left+225,spring-19);ctx.lineTo(left+237,spring+2);ctx.lineTo(left+237,base);ctx.closePath();ctx.clip();
    rect(left+29,apex+8,208,base-apex,'#cbd1cc');
    rect(left+31,apex+8,204,36,'#e2e4d9');rect(left+31,apex+44,204,53,'#d5dcd5');
    for(let gx=left+38;gx<left+236;gx+=24){rect(gx,apex,2,base-apex,'#8d9893');rect(gx+2,apex,1,base-apex,'#eef0e2')}
    for(let gy=apex+23;gy<base;gy+=22){rect(left+29,gy,208,2,'#a2aaa0');rect(left+29,gy+2,208,1,'#edf0e2')}
    rect(left+131,apex,4,base-apex,'#747f79');ctx.restore();
    rect(left+9,top+18,11,211,'#aea58f');rect(left+9,top+18,3,211,'#e4dbc4');
    rect(left+246,top+18,11,211,'#b5ab95');rect(left+246,top+18,3,211,'#e3d9bf');
    rect(left+6,top+16,17,6,'#e3d9c2');rect(left+243,top+16,17,6,'#e3d9c2');
    rect(left+23,base,220,5,'#a69c85');rect(left+20,base+5,226,5,'#e0d5be');
    rect(left+23,base+10,220,9,'#b9af98');
    for(let bx=left+31;bx<left+238;bx+=52){
      rect(bx,base+20,35,45,'#8b8a7c');rect(bx+5,base+24,26,37,'#aaa997');
      rect(bx+5,base+24,26,2,'#d5cbb2');rect(bx,base+65,35,3,'#d8cdb3');
    }
  }
  // The lower floor lies beyond the near parapet, visibly below this walkway.
  rect(x,top+243,span,78,'#ada38b');
  for(let gx=x;gx<x+span;gx+=126){
    polygon([[gx,top+243],[gx+70,top+243],[gx+109,411],[gx-42,411]],'#c4b79b');
    rect(gx,top+264,span>1000?67:43,1,'#e2d2ad55');
  }
  rect(x,331,span,6,'#e7dcc1');rect(x,337,span,7,'#9d927a');
  rect(x,344,span,3,'#65675d');
  for(let px=x+16;px<x+span;px+=67){
    rect(px,347,4,57,'#616a63');rect(px+1,347,1,57,'#b9beac');
    rect(px+5,359,61,2,'#8c958766');
  }
  rect(x,402,span,5,'#ded2b7');rect(x,407,span,8,'#9d937d');
  for(let px=x+1;px<x+span;px+=266){
    rect(px,335,14,72,'#bcb097');rect(px+2,337,4,67,'#dcd0b3');
    rect(px-3,330,20,5,'#f0e2c3');rect(px-2,403,18,7,'#cbbda0');
  }
  ctx.restore();
}
function drawMiddleWing(t){
  ctx.clearRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(0,0,MIDDLE_W,H);ctx.clip();
  if(!window.ORSAY_SCULPTURE_TERRACE_ART?.drawShell({width:MIDDLE_W,height:H})){
    floor();rect(0,0,MIDDLE_W,415,'#c7c3b6');ceiling(0,MIDDLE_W);
    terraceNaveView(0,MIDDLE_W);
  }
  galleryDoor(90);label('← 67 厅',58,328,12,'#f4e8d2','sans-serif');
  for(const portal of middlePortals){trafficFloorExit(portal.x);roomPlaque(portal.number,portal.x-20,552);label(`${portal.number} · ${portal.number==='69b'&&programPhase(evidence.programs.bartholdiRoom69)==='ended'?'旧展资料':portal.name} ↓`,portal.x-74,406,12,'#f4e8d2','sans-serif')}
  middleStudyImage(middleWingNotes.terrace1880,1302,281,196,78);
  label('TERRASSE LILLE · 1880–1914',604,153,14,'#36473f');
  label('中殿在栏杆另一侧 · 栏位与距离为示意',970,153,11,'#36473f','sans-serif');
  for(const x of [490,1730])window.ORSAY_FURNITURE.bench(x,394,154);
  galleryDoor(MIDDLE_W-90);label('→ C 交通区；50 连桥须经 C',MIDDLE_W-330,328,11,'#f4e8d2','sans-serif');
  label(programPhase(evidence.programs.bartholdiRoom69)==='ended'?'69 区 · 巴托尔迪历史展期；当季陈列待核':'69 区 · 巴托尔迪展；a／b 展区分配与门位待核',830,396,11,'#f4e8d2','sans-serif');
  sprite(t);ctx.restore();
}
function drawWestMiddleWing(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'westMiddleWing',width:WING_W,height:H})){
    rect(0,0,WING_W,282,'#6c7770');floor();wall(35,WING_W-35,galleryPigments.neutral);
  }
  label(scene.clientWidth<620?'← 沿平台去 55–60':'← 沿连续雕塑平台步行至 55–60 厅 · 分段示意',scene.clientWidth<620?60:104,326,11,'#f4e8d2','sans-serif');
  galleryDoor(WING_W-90);label('F 交通核 →',WING_W-235,326,12,'#f4e8d2','sans-serif');
  for(const portal of westMiddlePortals.filter(p=>p.side==='up')){galleryDoor(portal.x);roomPlaque(portal.number,portal.x+73,223);label(`${portal.number} → ${westMiddleOuter[portal.number]} · 新艺术 ↑`,portal.x-72,322,12,'#f4e8d2','sans-serif')}
  label('↕',943,326,19,'#f1e6cc');label('内外两排 · 站位示意',976,326,11,'#f4e8d2','sans-serif');
  for(const x of [1080,1800])window.ORSAY_FURNITURE.bench(x,391,150);
  label(scene.clientWidth<620?'中层西翼 · 新艺术':'中层西翼 · 新艺术展区 / 入口与距离为示意',scene.clientWidth<620?60:260,255,18,'#f4e8d2');
  sprite(t);
}
function drawMiddleSouthWing(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'middleSouthWing',width:WING_W,height:H})){
    floor();trafficBalcony(WING_W);
  }
  galleryDoor(90);label('← 51 厅 · 原酒店节庆大厅 / 接口示意',168,326,11,'#f4e8d2','sans-serif');
  label('塞纳侧雕塑平台 → · 连续通行',WING_W-330,326,12,'#f4e8d2','sans-serif');
  for(const portal of middleSouthPortals){trafficFloorExit(portal.x);roomPlaque(portal.number,portal.x-20,552);label(`${portal.number} · ${portal.number==='55'?room55DisplayLabel():portal.name} ↓`,portal.x-76,406,12,'#f4e8d2','sans-serif')}
  rect(1934,305,184,39,'#dce9e4');rect(1937,308,178,33,'#203f54');label('中殿俯瞰 · 建筑导览',1945,329,11,'#f1e6cc','sans-serif');
  label('沿栏边向中轴大厅望去 · 栏位示意',1380,301,11,'#f4e8d2','sans-serif');
  label('55／58／59 沿平台；56／57／60 经厅内',370,250,16,'#f4e8d2');
  sprite(t);
}
function drawSalleFetesArchitecture(){
  // The dated photographs establish the ornament, not the measured bay or door positions.
  rect(0,0,SIDE_W,415,'#e4d7bc');
  rect(0,0,SIDE_W,126,'#b7a080');rect(8,8,SIDE_W-16,104,'#efe1c5');
  polygon([[112,10],[788,10],[728,107],[172,107]],'#9f825b');
  polygon([[124,14],[776,14],[722,101],[178,101]],'#dfc89e');
  polygon([[146,22],[754,22],[711,91],[189,91]],'#b69178');
  polygon([[151,25],[749,25],[708,86],[192,86]],'#c6a88e');
  for(const x of [214,588]){rect(x,37,99,36,'#cbb29a');rect(x+7,43,85,2,'#e3cbb0');rect(x+7,68,85,2,'#ab8b6e')}
  for(const x of [34,800]){rect(x,23,64,65,'#d7c09b');rect(x+5,28,54,55,'#e8d6b7');rect(x+14,37,36,37,'#c9ac87')}
  ctx.fillStyle='#786046';ctx.beginPath();ctx.arc(450,58,49,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#d4b57b';ctx.beginPath();ctx.arc(450,58,46,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f1e1bd';ctx.beginPath();ctx.arc(450,58,41,0,Math.PI*2);ctx.fill();
  const tondo=scenicImage(room51CeilingNote,{x:413,width:74});
  if(tondo.complete&&tondo.naturalWidth>0&&tondo.naturalHeight>0){ctx.save();ctx.beginPath();ctx.arc(450,58,37,0,Math.PI*2);ctx.clip();const scale=Math.max(74/tondo.naturalWidth,74/tondo.naturalHeight),w=tondo.naturalWidth*scale,h=tondo.naturalHeight*scale;ctx.drawImage(tondo,450-w/2,58-h/2,w,h);ctx.restore()}
  label(scene.clientWidth<620?'《阿波罗》天顶图像 · 位置示意':'《阿波罗的战车》图像 · 天顶位置示意',scene.clientWidth<620?390:324,59,10,'#4c382e','sans-serif');
  rect(0,112,SIDE_W,5,'#f6eace');rect(0,117,SIDE_W,7,'#aa8c58');rect(0,124,SIDE_W,8,'#e8d4a8');rect(0,132,SIDE_W,5,'#b59b76');
  for(let x=18;x<SIDE_W;x+=24){rect(x,118,10,5,'#d7b77e');rect(x+3,126,4,6,'#f2e0b7')}
  for(const [x,w,bottom] of [[84,156,373],[320,156,373],[630,156,235]]){
    polygon([[x-8,190],[x-8,174],[x+8,174],[x+8,160],[x+27,160],[x+27,150],[x+w-27,150],[x+w-27,160],[x+w-8,160],[x+w-8,174],[x+w+8,174],[x+w+8,190]],'#aa8c57');
    polygon([[x,190],[x,179],[x+16,179],[x+16,165],[x+34,165],[x+34,157],[x+w-34,157],[x+w-34,165],[x+w-16,165],[x+w-16,179],[x+w,179],[x+w,190]],'#efe3c4');
    rect(x,188,w,bottom-188,'#b89965');rect(x+6,192,w-12,bottom-198,'#f3e7ca');
    rect(x+13,198,w-26,bottom-211,'#7b9390');rect(x+18,203,w-36,bottom-221,'#b9cdc2');
    rect(x+18,203,Math.floor((w-36)/2),bottom-221,'#cfdac8');
    rect(x+w/2-3,198,6,bottom-211,'#e7dfc6');rect(x+13,260,w-26,bottom>260?5:0,'#d8d5bf');
    rect(x+18,203,3,bottom-221,'#eef0d7');rect(x-5,bottom, w+10,6,'#a28c68');rect(x-8,bottom-4,w+16,5,'#f1e2c1');
  }
  for(const x of [39,270,804]){
    rect(x,142,25,257,'#b39a74');rect(x+4,148,17,242,'#e9d8b5');rect(x+8,155,4,229,'#f4e7c8');
    rect(x-5,141,35,8,'#d7b982');rect(x-8,149,41,6,'#edddb9');rect(x-5,392,35,11,'#b59c72');rect(x-9,403,43,7,'#eedcba');
  }
  rect(0,394,SIDE_W,7,'#baa785');rect(0,401,SIDE_W,8,'#f0e2c4');rect(0,409,SIDE_W,6,'#756950');
  for(const x of [174,408,708]){
    rect(x-1,120,3,60,'#8a7658');rect(x-5,176,11,8,'#d2b479');rect(x-3,184,7,31,'#b7985f');
    for(const dx of [-32,-18,18,32]){rect(x+dx,199,3,16,'#bc9b65');rect(x+Math.min(dx,0),213,Math.abs(dx),3,'#b99b68');rect(x+dx-3,195,9,6,'#f6edcf');rect(x+dx,189,3,7,'#fff3d0')}
    polygon([[x-30,218],[x+30,218],[x+21,233],[x-21,233]],'#d0c7a5');rect(x-21,230,42,4,'#f0e4c2');
    for(let i=-3;i<=3;i++){const y=235+(3-Math.abs(i))*3;rect(x+i*7,233,2,y-230,'#edf0de');polygon([[x+i*7-2,y],[x+i*7+3,y],[x+i*7+1,y+6]],'#f9f4db')}
    rect(x-2,244,5,6,'#ceb582');
  }
  rect(0,415,SIDE_W,205,'#a0825f');rect(0,415,SIDE_W,7,'#77644d');
  for(let y=424;y<620;y+=24)for(let x=-24;x<SIDE_W;x+=48){
    polygon([[x,y+12],[x+24,y],[x+48,y+12],[x+24,y+24]],'#7f674e');
    polygon([[x+2,y+12],[x+24,y+2],[x+46,y+12],[x+24,y+22]],'#b7966b');
    polygon([[x+4,y+12],[x+24,y+4],[x+24,y+20]],'#c3a579');
    rect(x+21,y+6,2,12,'#ddc29533');
  }
  polygon([[102,422],[240,422],[294,578],[131,578]],'#fff0cb13');polygon([[337,422],[474,422],[524,578],[364,578]],'#fff0cb11');
  rect(0,602,SIDE_W,18,'#63503f28');
}
function drawMiddleEnd(t){
  const hall=player.zone==='feteHall';ctx.clearRect(0,0,W,H);floor();
  if(hall){
    if(!window.ORSAY_FETE_HALL_ART?.drawHall()){
      drawSalleFetesArchitecture();
      landmarkDoor(FETE_BRIDGE_PORTAL_X,76,255);landmarkDoor(550,76,255);
    }
    roomPlaque('50',FETE_BRIDGE_PORTAL_X+44,284);wayfindingSign('D',594,284,48);
    label(scene.clientWidth<620?'↑ 50 奖章画廊':'50 · 奖章画廊 ↑ / 门位示意',550,360,11,'#fff0d8','sans-serif');label(scene.clientWidth<620?'D 电梯 ↑ · 通往餐厅':'D 交通区 ↑ · 经此去餐厅；门位示意',454,scene.clientWidth<620?292:315,11,'#fff0d8','sans-serif');label(scene.clientWidth<620?'51 · 节庆大厅 / 装饰据馆方照片':'51 · SALLE DES FÊTES / 装饰特征据馆方照片',scene.clientWidth<620?390:138,270,16,'#584f48');label(feteActivityPhase()==='upcoming'?'DEMO 导览 · 假期活动 10 月 17 日开始':feteActivityPhase()==='ended'?'DEMO 导览 · 假期活动已结束，厅内现况待核':'DEMO 导览 · 假期游戏、阅读、创作至 11 月 1 日',365,490,12,'#fff0d8','sans-serif');
  }
  else{
    if(!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'medalBridge',width:SIDE_W,height:H})){
    rect(0,0,SIDE_W,415,'#989e9e');
    rect(0,0,SIDE_W,46,'#3d484d');rect(0,46,SIDE_W,8,'#b9bcb5');rect(0,54,SIDE_W,11,'#e7e3d6');
    for(let x=24;x<SIDE_W;x+=174){
      rect(x,76,154,266,'#606e72');rect(x+7,82,140,250,'#c0ced0');
      rect(x+13,89,128,237,'#dee4e2');rect(x+13,195,128,131,'#b0bfc1');
      for(let column=x+23;column<x+130;column+=36){rect(column,163,8,150,'#c5cfcc');rect(column+2,166,3,145,'#e7ebe4')}
      rect(x+13,210,128,5,'#8d9ea0');rect(x+13,292,128,10,'#88989a');
      polygon([[x+13,139],[x+77,110],[x+141,139],[x+141,146],[x+77,117],[x+13,146]],'#afbcba');
      rect(x+13,154,128,5,'#bcc6c2');
      rect(x+73,83,7,248,'#73878c');rect(x+13,180,128,5,'#81959a');
      rect(x+17,93,4,226,'#edf0eb33');rect(x+81,93,4,226,'#edf0eb33');
      rect(x-3,337,160,7,'#dedbd0');rect(x,344,154,5,'#6b7b7d');
    }
    rect(0,353,SIDE_W,62,'#b9bdb5');rect(0,353,SIDE_W,9,'#e1ddd2');rect(0,362,SIDE_W,5,'#768280');
    for(let x=35;x<SIDE_W;x+=84){rect(x,367,7,39,'#637778');rect(x+7,367,3,39,'#d8dbd0')}
    rect(0,405,SIDE_W,10,'#717d79');
    // Cases meet the floor; glass, medals and narrow legs read as one object.
    for(const x of [294,586]){
      rect(x-8,466,202,9,'#4c49352b');rect(x+12,421,8,48,'#52645a');rect(x+154,421,8,48,'#52645a');
      rect(x+16,424,3,41,'#b1ae8a');rect(x+157,424,3,41,'#b1ae8a');rect(x+10,462,14,6,'#4b5145');rect(x+152,462,14,6,'#4b5145');
      rect(x-5,340,187,84,'#4d6258');rect(x,345,177,68,'#b6c6b2');rect(x+5,350,167,56,'#2f4942');
      rect(x+9,354,159,47,'#e1d5b3');rect(x+13,358,151,39,'#b8aa85');
      for(let n=0;n<3;n++){
        const mx=x+34+n*52;
        rect(mx-15,363,31,27,'#435b50');polygon([[mx-7,367],[mx+7,367],[mx+11,372],[mx+11,382],[mx+7,387],[mx-7,387],[mx-11,382],[mx-11,372]],'#ad8c53');
        rect(mx-4,371,9,12,'#d7bb79');rect(mx-8,392,17,2,'#f3e6c2');
      }
      polygon([[x+7,350],[x+35,350],[x+90,406],[x+62,406]],'#f2f1d821');
      rect(x-5,413,187,7,'#d7c7a1');rect(x-5,420,187,6,'#5c6554');
    }
    }
    floorPassage(180);galleryDoor(SIDE_W-90);label('← C 楼梯 · 门位示意',54,300,11,'#fff0d8','sans-serif');label(scene.clientWidth<620?'50 · 奖章画廊 / 展柜示意':'50 · GALERIE DES MÉDAILLES / 连桥展柜示意',scene.clientWidth<620?280:125,260,17,'#fff0d8');label('↓ 51 厅 · 接口示意',55,325,11,'#fff0d8','sans-serif');label('C 交通区 → · 接口示意',SIDE_W-220,325,11,'#fff0d8','sans-serif');label('桥跨与展柜有馆方依据；透视、护栏和站位未测',285,470,11,'#fff0d8','sans-serif');
  }
  if(player.zone==='medalBridge'){
    for(const [x,name] of [[274,'1889 · 世博会'],[604,'1900 · 紫罗兰']])label(name+' · 数字导览',x+10,329,11,'#f1e6cc','sans-serif');
  }else if(middleWingNotes[room()]){label('《诗歌》· 墙面导览',430,329,11,'#f1e6cc','sans-serif');label('《阿波罗》· 抬头看',658,329,11,'#f1e6cc','sans-serif')}
  sprite(t);
}
function drawSculptureTerrace(t){
  const seine=player.zone==='terrace1870',span=seine?WING_W:SIDE_W;ctx.clearRect(0,0,W,H);
  // An open view into the nave makes the terrace legible as a balcony. The repeat
  // rhythm is a spatial study, not a counted inventory of museum bays or sculptures.
  if(!seine||!window.ORSAY_MIDDLE_GALLERY_ART?.drawShell({id:'terrace1870',width:span,height:H})){
    floor();rect(0,0,span,415,'#c7c3b6');ceiling(0,span);
    terraceNaveView(0,span);
  }
  if(!seine){
    // Shallow enclosed wall cases, documented in the 2011 report, are unfilled
    // architectural studies; the only represented object is the sourced image.
    for(const x of [55,655]){
      rect(x,270,190,143,'#b6aa8d');rect(x+6,276,178,128,'#d4c8ac');
      rect(x+15,288,160,88,'#697e73');rect(x+22,295,146,74,'#a8bcb0');
      rect(x+27,300,136,63,'#96aa9e');rect(x+36,300,4,60,'#ecede055');
      rect(x+22,337,146,3,'#d4ddcc');rect(x+93,295,3,74,'#708e7e');
      rect(x+19,377,152,6,'#dbcfb1');rect(x+11,397,168,12,'#7d7d67');
    }
  }
  if(seine){label('← 罗丹平台 · 连续通行',54,325,11,'#fff1da','sans-serif');galleryDoor(SEINE_TERRACE_WEST_JUNCTION_X);label('↑ 沿平台至 61–66 厅 · 分段示意',SEINE_TERRACE_WEST_JUNCTION_X-155,300,11,'#fff1da','sans-serif');label('55–60 厅 · 连续平台 →',span-270,325,11,'#fff1da','sans-serif')}
  else{floorPassage(180);label('↓ 原路返回展厅一侧 · 开口示意',50,325,11,'#fff1da','sans-serif')}
  const imageX=seine?SEINE_TERRACE_GUIDE_X:505,imageWidth=seine?132:236,imageHeight=seine?170:140;
  middleStudyImage(middleWingNotes[player.zone],imageX-imageWidth/2,seine?100:130,imageWidth,imageHeight);
  const guideX=seine?SEINE_TERRACE_GUIDE_X:505;rect(guideX-87,305,176,39,'#dce9e4');rect(guideX-84,308,170,33,'#203f54');label('数字导览 · 非现场设施',guideX-75,329,11,'#f1e6cc','sans-serif');
  label(seine?'TERRASSE SEINE · 1870–1914':scene.clientWidth<620?'里尔侧雕塑平台 · 1880–1914':'TERRASSE LILLE · 1880–1914',seine?170:scene.clientWidth<620?430:170,255,18,!seine&&scene.clientWidth<620?'#203f54':'#fff1da');
  if(seine){label('沿平台继续步行 · 中轴大厅在栏杆另一侧',1230,255,16,'#fff1da');label('55–60 厅端 · 位置示意',span-480,255,16,'#fff1da')}
  if(!seine&&scene.clientWidth<620)rect(425,268,260,24,'#203f54');
  label(seine?'55–60 厅方向据馆方图；平台长度与栏位示意':scene.clientWidth<620?'展柜依据 2011 年报道 · 站位示意':'拱顶与护墙展柜据 2011 年报；数量与站位示意',seine?160:scene.clientWidth<620?430:167,!seine&&scene.clientWidth<620?285:350,11,'#fff1da','sans-serif');sprite(t);
}
const parisModelCue=(now=new Date())=>zoneDatePhase(groundNotes.paris,now)==='ended'?'历史数字档案':zoneDatePhase(groundNotes.paris,now)==='upcoming'?'展前数字预览':'数字导览';
function groundStoneFloor(span){
  rect(0,415,span,205,'#b5b0a3');rect(0,415,span,6,'#858277');
  for(let y=432;y<620;y+=43){
    rect(0,y,span,2,'#d7d2c5');
    for(let x=(Math.floor(y/43)%2)*74-148;x<span;x+=148){rect(x,y+2,2,40,'#959183');rect(x+6,y+6,134,1,'#c8c3b444')}
  }
  rect(0,592,span,28,'#64625922');
}
function groundStudyDesk(x,title){
  // A book is an explicit digital reading point, never a missing painting or a VR device.
  rect(x-57,475,120,8,'#514d3b33');rect(x-46,428,9,47,'#514b3b');rect(x+37,428,9,47,'#514b3b');
  polygon([[x-55,413],[x+55,413],[x+65,432],[x-65,432]],'#8b7857');rect(x-65,432,130,6,'#584c38');
  polygon([[x-41,408],[x-2,412],[x,427],[x-47,421]],'#eee2c3');polygon([[x+2,412],[x+41,408],[x+47,421],[x,427]],'#d7c8a7');
  rect(x-1,413,2,14,'#9b8967');for(const dx of [-32,9])for(let y=414;y<422;y+=3)rect(x+dx,y,22,1,'#a696733f');
  if(player.zone==='groundAisle'&&window.ORSAY_PUBLIC_AREAS_ART){
    rect(x-31,438,62,4,'#c8b38a');rect(x-25,438,50,1,'#e1c99a');
  }else captionPlate(title,x-68,445,136,'数字阅读点 · 位置示意');
}
function drawParisRoom(t,now=new Date()){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell('paris',SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#666f70');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
    groundStoneFloor(SIDE_W);
  }
  const parisShowPhase=zoneDatePhase(groundNotes.paris,now);
  label(parisShowPhase==='current'?'当季展览 ·《Vertige》理查德·佩杜齐':parisShowPhase==='upcoming'?'展览预告 ·《Vertige》理查德·佩杜齐':'《Vertige》历史展期 · 当前陈列待核',130,89,13,'#fff0d8','sans-serif');
  drawScenicReproduction(window.ORSAY_NAVLET_PARIS_NOTE,130,157,153,60);
  // Both models and the elevated view are documented; pixel coordinates are schematic.
  rect(304,438,280,9,'#514b3d33');rect(314,357,250,82,'#8c8068');rect(321,365,236,65,'#c8b99b');
  rect(289,223,294,137,'#6d6c5c');rect(296,230,280,123,'#e0d7c0');rect(304,238,264,107,'#c9c3ad');
  for(let x=313;x<555;x+=34){rect(x,245,7,87,'#66675b');rect(x+11,251,16,75,'#9c886c');rect(x+11,251,16,4,'#dfc9a4')}
  rect(300,334,273,10,'#6e6856');rect(436,240,42,91,'#504d42');rect(442,247,30,79,'#92624e');
  rect(296,232,280,2,'#f4ead1');rect(300,236,2,112,'#f4ead188');
  captionPlate('歌剧院 · 纵剖模型',368,369,145,'数字模型 · 位置示意');
  label('歌剧院 · 纵剖模型示意',327,115,11,'#f7e7c7','sans-serif');
  polygon([[602,463],[818,463],[850,530],[570,530]],'#716b58');polygon([[609,470],[811,470],[838,521],[582,521]],'#bdd0c4');
  for(let row=0;row<3;row++)for(let col=0;col<6;col++){
    const x=614+col*31-row*7,y=476+row*14;rect(x,y,21,7,'#8c9b8b');rect(x+2,y-5,17,6,'#d9cbae');rect(x+2,y-5,17,2,'#ece1c6');
  }
  for(let i=0;i<5;i++)polygon([[630+i*38,470],[632+i*38,470],[624+i*43,521],[622+i*43,521]],'#e2e9d666');
  rect(589,522,242,3,'#e8efdc');captionPlate('Paris · 1914',647,543,142,'街区模型 · 位置示意');
  label('脚下 · 1914 街区模型示意',610,353,11,'#fff0d8','sans-serif');
  label('OPÉRA · PARIS',130,128,18,'#fff0d8');label('↓ 沿中轴返回 · 连续空间',56,357,11,'#fff0d8','sans-serif');
  rect(130,305,176,39,'#dce9e4');rect(133,308,170,33,'#203f54');label('巴黎全景 · 墙位未知',142,329,11,'#f1e6cc','sans-serif');
  rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label(`纵剖模型 · ${parisModelCue(now)}`,430,329,11,'#f1e6cc','sans-serif');
  rect(633,305,176,39,'#dce9e4');rect(636,308,170,33,'#203f54');label(`街区模型 · ${parisModelCue(now)}`,646,329,11,'#f1e6cc','sans-serif');
  label('馆方确认全景在歌剧院区；画作墙位、模型展柜与房间尺寸待核',132,283,11,'#fff0d8','sans-serif');sprite(t);
}
function drawGroundAisle(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell('nave',W,H)){
  rect(0,0,W,282,'#9b8877');floor();
  wall(35,W-35,galleryPigments.stone);
  groundStoneFloor(W);
  // A continuous high nave, with a daylight vault and an upper gallery above the walk.
  // The rhythm is a drawing convention; none of these bays is an inferred room entrance.
  // Neutral glazing and stone follow the existing nave material evidence;
  // the repeated bays remain a schematic rhythm, not a measured elevation.
  rect(0,0,W,104,'#c7ccc9');rect(0,0,W,9,'#424a4c');
  for(let x=30;x<W;x+=246){
    polygon([[x,0],[x+216,0],[x+193,70],[x+23,70]],'#e5e9e7');
    polygon([[x+6,0],[x+210,0],[x+193,54],[x+23,54]],'#f0f1eb');
    for(let rib=0;rib<5;rib++)polygon([[x+rib*54,0],[x+rib*54+4,0],[x+23+rib*42+3,72],[x+23+rib*42,72]],'#727d80');
    rect(x+21,34,175,3,'#a4afad');rect(x+22,69,174,5,'#576164');
    rect(x+3,81,210,7,'#ddd8ca');rect(x+3,81,210,2,'#f0ebde');
    rect(x+9,89,198,13,'#a7a297');rect(x+9,100,198,3,'#716f6955');
  }
  for(let x=88;x<W-160;x+=395){
    rect(x,112,316,102,'#b7b0a1');rect(x+12,120,292,86,'#565f60');rect(x+19,126,278,73,'#a5afad');
    rect(x+19,126,278,4,'#7c8989');rect(x+19,130,278,2,'#939f9d');
    for(let mullion=x+57;mullion<x+297;mullion+=48){rect(mullion,120,4,86,'#697475');rect(mullion,120,1,80,'#8d9897')}
    rect(x+12,156,292,4,'#d4d4ca');rect(x+12,200,292,6,'#818983');
    rect(x-10,103,336,7,'#e6e0d2');rect(x-10,103,336,2,'#f0ece2');
    rect(x-4,214,325,9,'#8d877a');rect(x-4,223,325,7,'#ded5c2');rect(x-4,230,325,4,'#4b4c4222');
  }
  }
  windowLight(t,W,380);
  galleryDoor(90);galleryDoor(W-90);
  // The Paris model area continues along the axis; this gap is walkable at the existing seam.
  if(!window.ORSAY_RECAST?.portal(ctx,PARIS_AISLE_SEAM_X,119,155)){
  rect(149,242,132,173,'#7f8f7c');rect(159,252,112,163,'#a5b29a');rect(168,267,94,148,'#c0c8ae');
  rect(149,405,132,10,'#b9ad90');rect(141,236,148,6,'#eadfc5');
  polygon([[169,423],[261,423],[276,450],[154,450]],'#e0c79b66');
  }
  label('PARIS · 中轴连续 ↑',138,300,11,'#fff3d9','sans-serif');
  for(const portal of groundSeinePortals){galleryDoor(portal.x);label(`${portal.number} · ${portal.number==='18'?'六十年代':portal.name} ↑`,portal.x-55,318,11,'#fff3d9','sans-serif')}
  // The high arch is a window. Keep it in the clerestory clear of the sculpture.
  for(const portal of groundOppositePortals){galleryOpening(portal.x);label(`${portal.number} · ${portal.name} ↑`,portal.x-82,301,11,'#fff3d9','sans-serif')}
  for(const portal of [...groundLillePortals,...groundPortals]){floorPassage(portal.x);label(`${portal.number} · ${portal.name} ↓`,portal.x-100,407,11,'#fff3d9','sans-serif')}
  floorPassage(GROUND_CAFE_PORTAL_X,'stair');label('↓ Café de la Gare · -1 层方向（入口示意）',GROUND_CAFE_PORTAL_X-175,407,11,'#fff3d9','sans-serif');
  rect(980,305,176,39,'#dce9e4');rect(983,308,170,33,'#203f54');label('数字导览 · 非现场设施',992,329,11,'#f1e6cc','sans-serif');
  rect(1392,305,176,39,'#dce9e4');rect(1395,308,170,33,'#203f54');label('《自由》数字导览',1414,329,11,'#f1e6cc','sans-serif');
  rect(1858,305,184,39,'#dce9e4');rect(1861,308,178,33,'#203f54');label(exhibitionExpired(holzerGoTogetherNote)?'GO TOGETHER · 历史索引':'GO TOGETHER · 手册索引',1867,329,11,'#f1e6cc','sans-serif');
  rect(2174,305,172,39,'#dce9e4');rect(2177,308,166,33,'#203f54');label('《罗马人的衰落》导览',2182,329,11,'#f1e6cc','sans-serif');
  rect(2612,305,176,39,'#dce9e4');rect(2615,308,170,33,'#203f54');label('中殿建筑 · 数字导览',2624,329,11,'#f1e6cc','sans-serif');
  label('ALLÉE CENTRALE DES SCULPTURES · 中央雕塑通道',1200,254,18,'#fff3d9');
  label('← F 交通核',58,327,12,'#fff3d9','sans-serif');label('入口与服务信息 →',W-255,327,12,'#fff3d9','sans-serif');
  label('F 端 · 中轴起点',324,410,11,'#fff3d9','sans-serif');label('中央段 · 两侧展厅',1530,410,11,'#fff3d9','sans-serif');label('入口端 · 回望中殿',2690,410,11,'#fff3d9','sans-serif');
  label('7 厅拱窗与台阶参照馆方工程照 · 7／59 拱口当季遮挡状态待核',325,352,11,'#fff3d9','sans-serif');
  label('中轴柱列与作品位置仅为气氛示意；两侧厅号据馆方图',750,395,11,'#fff3d9','sans-serif');
  // The nave guides are reading objects, set beside (never across) its real passage cues.
  groundStudyDesk(990,'Sculptures · 1850–1880');groundStudyDesk(1575,'Bartholdi · Liberté');
  groundStudyDesk(1950,'GO TOGETHER');groundStudyDesk(2260,'Thomas Couture');groundStudyDesk(2700,'La nef · Architecture');
  sprite(t);
}
function waitingRope(x,y,length){
  // A short queue beside the reception furniture, outside the walking mouths.
  for(const px of [x,x+length]){
    rect(px-9,y+36,21,3,'#303a3432');rect(px-6,y+33,15,3,'#6a685b');
    rect(px-2,y,4,34,'#a0906a');rect(px-2,y,1,33,'#d7c7a0');
    rect(px-4,y-3,8,5,'#b9a575');rect(px-3,y-3,5,1,'#e2cea0');
  }
  polygon([[x+2,y+4],[x+length/2,y+12],[x+length-2,y+4],[x+length-2,y+7],[x+length/2,y+15],[x+2,y+7]],'#576c61');
  polygon([[x+2,y+4],[x+length/2,y+12],[x+length-2,y+4],[x+length-2,y+5],[x+length/2,y+13],[x+2,y+5]],'#87998a');
}
function drawGroundEntrance(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_PUBLIC_AREAS_ART?.drawShell('entrance',SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#786e69');floor();wall(35,SIDE_W-35,galleryPigments.stone);
  }
  galleryDoor(90);
  galleryDoor(SIDE_W-90);
  // A small information lectern reads as furniture, not another dark doorway.
  const greeting=!reduceAmbientMotion?.matches&&t%9200>6200;
  visitor(300,300,'#45555a',greeting?'left':'down','staff','reception');
  if(window.ORSAY_PUBLIC_AREAS_ART)window.ORSAY_PUBLIC_AREAS_ART.drawReceptionDesk(300);
  else groundStudyDesk(300,'Musée d’Orsay');
  const queue=reduceAmbientMotion?.matches?0:t%15500;
  const approach=Math.min(1,queue/850,(15500-queue)/850);
  const walking=approach<1&&!reduceAmbientMotion?.matches;
  pixelVisitor(222+Math.round(35*approach),512-Math.round(16*approach),walking?(queue<2400?'right':'left'):'up',walking?'walk':0,'#a0806b',studyScale,'guest','entranceWoman');
  visitor(296,509,'#787d8a',greeting?'left':'up','guest','entranceMan');
  waitingRope(175,524,62);
  floorPassage(700); // This enters the C lobby on level 0; the climb starts inside that lobby.
  label('↓ C 楼梯 · 示意门位',628,350,11,'#fff0d8','sans-serif');galleryDoor(500);
  label('馆内塞纳画廊 ↑',430,301,11,'#fff0d8','sans-serif');label('← 中央通道',55,326,11,'#fff0d8','sans-serif');label('里尔画廊 1 →',SIDE_W-235,326,11,'#fff0d8','sans-serif');sprite(t);
}
function drawCafeDeLaGare(t){
  ctx.clearRect(0,0,W,H);rect(0,0,SIDE_W,415,'#ded4bf');floor();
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
  rect(271,440,305,8,'#6f644938');rect(278,344,291,78,'#a38c67');rect(284,349,279,65,'#d4bd97');
  for(let x=292;x<558;x+=21){rect(x,355,2,52,'#b39e79');rect(x+3,355,2,49,'#e2cba5')}
  rect(276,414,295,13,'#607762');rect(281,414,285,4,'#899a7d');rect(285,427,276,11,'#4c6254');
  for(const x of [288,548])rect(x,438,9,9,'#625b46');
  rect(602,441,226,7,'#6b624938');rect(608,377,214,63,'#597064');rect(614,384,202,49,'#718474');
  for(let x=627;x<808;x+=30){rect(x,390,2,35,'#4c6357');rect(x+3,390,1,35,'#8d9b83')}
  rect(603,370,224,10,'#8b7d62');rect(608,370,214,4,'#e3d4b5');
  rect(623,325,184,45,'#55675c');rect(629,331,172,31,'#acbeb0');rect(633,334,164,4,'#e0e5d0');rect(708,331,4,33,'#6b8170');
  for(const x of [646,673,738,765]){rect(x,350,18,8,'#b7a16e');rect(x+3,347,12,4,'#e1c992')}
  rect(616,440,7,7,'#525b49');rect(807,440,7,7,'#525b49');
  for(const x of [346,503]){
    rect(x-47,510,101,7,'#62564030');rect(x-4,461,8,44,'#4b5649');rect(x-22,504,44,5,'#465144');
    rect(x-32,449,64,5,'#ddd0b1');rect(x-41,454,82,8,'#c3b18e');rect(x-32,462,64,4,'#928265');
    rect(x-10,441,13,8,'#efe7d0');rect(x+3,444,4,3,'#ddd4b9');
    rect(x+29,476,30,27,'#36564b');rect(x+32,479,24,18,'#638174');rect(x+27,501,34,8,'#79917b');
    rect(x+32,509,4,21,'#4b5a49');rect(x+53,509,4,21,'#4b5a49');
  }
  label('CAFÉ DE LA GARE',85,116,21,'#344a4b');label(scene.clientWidth<620?'运营方室内照：梁、卡座、柜台':'运营方室内照参考：浅色钢梁、米色卡座、深绿椅与柜台',scene.clientWidth<620?425:245,260,11,'#304347','sans-serif');
  stairEntrance(130,219,100,184);label('↑ 经示意楼梯返回 0 层中央通道',76,324,12,'#f7e8d0','sans-serif');label(scene.clientWidth<620?'照片未定年 · 布局与入口待核':'照片拍摄日未知；家具数量、布局、入口和楼梯位置均未核',scene.clientWidth<620?540:420,278,11,'#304347','sans-serif');
  visitor(725,305,'#4c5e56','down','host','cafeHostWoman');
  visitor(260,370,'#475b51','down','host','cafeHostMan');
  visitor(237,468,'#9a7264','up','guest','cafeGuestWoman');visitor(198,520,'#697887','up','guest','cafeGuestOlder');
  waitingRope(185,526,96);
  sprite(t);
}
function drawMuseumRestaurant(t){
  ctx.clearRect(0,0,W,H);floor();rect(0,0,SIDE_W,415,'#e5d8bd');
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
  // Seat backs, tables and legs share a floor plane instead of floating at window height.
  for(const x of [176,362,548,734]){
    rect(x-70,474,140,9,'#4a42352b');
    for(const dx of [-53,36]){
      const cx=x+dx;
      polygon([[cx,394],[cx+7,387],[cx+24,387],[cx+31,394],[cx+29,437],[cx+2,437]],'#bb996783');
      polygon([[cx+5,397],[cx+10,392],[cx+22,392],[cx+26,397],[cx+24,430],[cx+7,430]],'#dec59a99');
      rect(cx+7,395,3,28,'#f1dbab99');rect(cx+2,434,28,6,'#b08b57');rect(cx+5,440,4,35,'#8c734e');rect(cx+23,440,4,35,'#8c734e');
      rect(cx+7,441,2,30,'#c4aa79');rect(cx+25,441,2,30,'#c4aa79');
    }
    rect(x-37,438,6,35,'#716751');rect(x+32,438,6,35,'#716751');
    polygon([[x-53,414],[x+53,414],[x+62,425],[x-62,425]],'#f4ebd5');
    polygon([[x-62,425],[x+62,425],[x+56,449],[x-56,449]],'#e7dcc1');
    rect(x-58,426,116,4,'#fff3db');rect(x-50,432,2,15,'#d1c4a7');rect(x+47,432,2,15,'#c9ba9a');rect(x-17,433,3,14,'#f6ecd5');
    for(const px of [-26,26]){rect(x+px-8,418,16,5,'#fff6e3');rect(x+px-5,419,10,2,'#d6d3bd');rect(x+px+11,416,2,9,'#adac96')}
    rect(x-3,405,6,12,'#819a87');rect(x-8,403,16,4,'#a1b29a');rect(x-5,400,11,4,'#d4cb9e');
  }
  polygon([[144,484],[219,484],[267,594],[160,594]],'#f4e9c91a');polygon([[516,484],[591,484],[639,594],[532,594]],'#f4e9c916');
  label(scene.clientWidth<620?'奥赛餐厅':'RESTAURANT DU MUSÉE D’ORSAY',scene.clientWidth<620?400:181,151,19,scene.clientWidth<620?'#263b40':'#fff2d9');label(scene.clientWidth<620?'旧酒店餐厅 · 壁画与座椅据馆方介绍':'旧酒店餐厅 · 天顶壁画与当代座椅据馆方介绍',scene.clientWidth<620?390:165,182,12,scene.clientWidth<620?'#263b40':'#fff2d9','sans-serif');
  galleryDoor(90);label('← D 交通区方向 · 真实公众入口待核',64,324,12,'#fff2d9','sans-serif');
  label('↑ 抬头读建筑',441,324,12,'#fff2d9','sans-serif');
  label('壁画图案、桌椅数目及具体方位为示意',491,276,11,'#fff2d9','sans-serif');sprite(t);
}
function drawSeineGallery(t){
  const first=player.zone==='seine1';ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell(player.zone,W,H)){
    rect(0,0,W,282,first?'#666f72':'#72787a');floor();wall(35,W-35,galleryPigments.neutral);
  }
  if(first)floorPassage(180);else closedGalleryEnd('left',W,180);
  if(first){closedGalleryEnd('right',W,W-180);groundStudyDesk(2100,'Galerie de Seine');label('内侧墙 · 路线观察 ↑',2082,267,12,'#f1e6cc','sans-serif');label('↓ 从示意门返回入口一侧',65,325,11,'#fff0d8','sans-serif');label('画廊 2 直通未核 · 从入口与中殿绕行',W-460,326,11,'#fff0d8','sans-serif')}
  else{closedGalleryEnd('right',W,W-56);for(const portal of seinePortals){floorPassage(portal.x);label(`${portal.number} · ${portal.name} ↓`,portal.x-80,407,12,'#fff0d8','sans-serif')}if(scene.clientWidth>620)label('GALERIE SEINE 2 · 十九世纪六十年代肖像',500,255,19,'#fff0d8');label('画廊 1 直通未核 · 经 14 厅与中殿绕行',175,326,11,'#fff0d8','sans-serif')}
  const temp=temporaryPortals[player.zone];temporaryDoor(temp.x);label(`临展 ${first?'I':'II'} ↑`,temp.x-44,301,12,'#fff0d8','sans-serif');
  drawScenicObjectImage(groundNotes[player.zone],423,91,165,132);
  if(first)for(const [work,x,y,w,h] of window.ORSAY_SEINE_WALL_STUDIES)drawScenicObjectImage(work,x,y,w,h);
  label('画廊题材与相对位置据馆方图；入口、门位和跨度仍是示意',830,390,11,'#fff0d8','sans-serif');sprite(t);
}
function drawTemporaryGallery(t){
  const isCassatt=player.zone==='tempI';
  if(isCassatt){
    ctx.clearRect(0,0,W,H);
    const art=window.ORSAY_GROUND_GALLERY_ART?.drawShell('tempI',W,H,cassattPlanSections);
    if(!art){rect(0,0,W,415,'#737b78');groundStoneFloor(W)}
    cassattPlanSections.forEach(({title,color},i)=>{
      const x=35+i*385;
      if(!art){
        rect(x,60,385,355,color);rect(x+12,65,361,2,'#ddd3bd66');rect(x+12,398,361,7,'#514b4d');
        rect(x+1,70,3,325,'#e5d8bf33');rect(x+375,70,3,325,'#3c423b22');
      }
      wayfindingSign(`${i===0?'INTRODUCTION':String(i).padStart(2,'0')}`,x+28,105,120);
      label(title,x+24,213,15,'#fff3e7','sans-serif');
    });
    if(!art){
      ceiling(0,W);rect(0,79,W,7,'#e5dbc6');
      for(let x=227;x<W;x+=385){rect(x,86,2,34,'#777877');rect(x-12,118,27,6,'#b6a381');rect(x-8,124,19,4,'#f7edcf');polygon([[x-8,129],[x+11,129],[x+52,379],[x-47,379]],'#fae2ae0b')}
    }
    label('卡萨特展 · 临展 I 候选',78,82,27,'#fff2df');
    label('馆方称肖沙尔画廊；2025 草图的主题顺序、当季隔墙与墙位未核',79,111,14,'#fff2df','sans-serif');
    label('浅石地与灯轨取自 2026 现场照；各段位置仍是示意',79,132,12,'#fff2df','sans-serif');
    label('↓ 示意入口 · 塞纳画廊 1',82,415,12,'#293940','sans-serif');
    floorPassage(180);
    floorPassage(TEMP_I_ROOM7_DOOR_X);label('↓ 7 厅 · 门位示意',TEMP_I_ROOM7_DOOR_X-57,420,12,'#293940','sans-serif');
    for(const [x,title] of [[1980,'班卓琴 · 馆方档案'],[2760,'母与子 · 馆方档案']]){groundStudyDesk(x,title);label(title,x-87,329,12,'#f6e7dc','sans-serif');}
    label('图中资料台是阅读点，不是原作挂位；两件作品仅核到临展下游区',1720,397,12,'#293940','sans-serif');
    sprite(t);return;
  }
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell('tempII',SIDE_W,H)){
    rect(0,0,SIDE_W,282,'#657783');floor();wall(35,SIDE_W-35,galleryPigments.neutral);
    rect(35,100,SIDE_W-70,307,'#776e79');rect(35,398,SIDE_W-70,9,'#594f59');
  }
  if(scene.clientWidth<620){
    label('临展 II · 位置推定',390,245,12,'#f6e7dc','sans-serif');label('资料台非现场站位',390,263,11,'#f6e7dc','sans-serif');
  }else{
    label('EXPOSITION II',180,211,25,'#f6e7dc');
    label('巴托尔迪 VR · 上游区推定；内部布局未核',132,245,13,'#f6e7dc','sans-serif');
    label('数字资料台不代表原作、设备或实际站位',132,263,12,'#f6e7dc','sans-serif');
  }
  drawScenicObjectImage(window.ORSAY_BARTHOLDI_VR_GUIDE,450,85,110,172);
  label('VR 背景',453,151,17,'#f6e7dc');
  floorPassage(180);label('↓ 返回塞纳画廊',110,368,12,'#f6e7dc','sans-serif');
  label('VR 背景 · 非现场设备',421,329,11,'#f6e7dc','sans-serif');
  sprite(t);
}
function drawLilleGallery(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell('lille1',W,H)){
    rect(0,0,W,282,'#687b78');floor();wall(35,W-35,galleryPigments.neutral);
  }
  galleryDoor(90);
  for(const portal of lillePortals){floorPassage(portal.x);label(`${portal.number} · ${portal.number==='8c'?room8cLabel():portal.name} ↓`,portal.x-77,407,12,'#f8eedc','sans-serif')}
  drawScenicObjectImage(groundNotes.lille1,300,91,170,128);
  drawScenicObjectImage(lille1SecondNote,765,91,170,128);
  drawScenicReproduction(lille1CarpeauxNote,1090,92,75,114);
  groundStudyDesk(1800,'Galerie de Lille');
  if(scene.clientWidth>620)label('GALERIE LILLE 1 · 艺术家的旅行',500,255,19,'#f8eedc');
  label('中殿侧背墙 · 转身观察',1570,252,13,'#f8eedc','sans-serif');
  label('← 入口信息',58,326,12,'#f8eedc','sans-serif');label('沿画廊继续向右 → 画廊 2',W-470,326,12,'#f8eedc','sans-serif');
  label('8a–8c 在外侧；画廊分段边界、门位与作品墙位未实测',1030,390,11,'#f8eedc','sans-serif');sprite(t);
}
function drawLille2(t){
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell('lille2',W,H)){
    rect(0,0,W,282,'#687b78');floor();wall(35,W-35,galleryPigments.neutral);
  }
  closedGalleryEnd('right',W,W-56);
  for(const portal of lille2Portals){floorPassage(portal.x);label(`${portal.number} · ${portal.name} ↓`,portal.x-70,407,12,'#fff0d8','sans-serif')}
  if(scene.clientWidth>620)label('GALERIE LILLE 2',620,255,19,'#fff0d8');label('← 沿同一画廊返回画廊 1',175,326,11,'#fff0d8','sans-serif');
  drawScenicObjectImage(groundNotes.lille2,245,91,165,132);
  label('9、10a、10b 朝画廊开口；11–13 背墙在内侧，请从中央中殿进入',990,390,11,'#fff0d8','sans-serif');sprite(t);
}
function drawGroundRoomReproductions(number){
  if(number==='8c'){
    label(room8cImageLabel(),208,76,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(lille8cHarrisonNote,252,98,120,120);
    drawScenicObjectImage(groundNotes['8c'],423,98,156,120);
    drawScenicObjectImage(active8cSecondNote(),645,98,145,120);
    return;
  }
  if(number==='9bis'){
    label('雕塑数字图像台 · 厅号已核，原作展位待核',260,76,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(groundNotes['9bis'],447,96,132,132);
    drawScenicObjectImage(room9bisAnnaMaskNote,704,95,120,132);
    return;
  }
  if(number==='9'){
    label('9 厅作品选读 · 数字图像台，原作展位待核',230,76,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(room9LoynesNote,252,95,70,132);
    drawScenicObjectImage(room9PailleronNote,355,95,89,132);
    drawScenicReproduction(groundNotes['9'],471,72,103,167);
    drawScenicObjectImage(room9AnnaBustNote,704,95,120,132);
    return;
  }
  if(number==='10a'){
    label('数字图像台 · 仅核到底层 10 厅，10a／10b 归属待核',225,76,11,'#f4e3c7','sans-serif');
    drawScenicObjectImage(groundNotes['10a'],409,100,185,124);
    return;
  }
  const works={
    '1':[[groundNotes['1'],369,78,76,155],[room1Venus,630,82,115,151]],
    '2':[[groundNotes['2'],300,103,238,132],[room2Tissot,590,103,220,132]],
    '3':[[{...groundNotes['3'],title:'卡巴内尔·维纳斯'},285,105,273,126],[{...room3BouguereauVenus,title:'布格罗·维纳斯'},667,79,107,155]],
    '4':[[groundNotes['4'],335,94,110,136],[room4Laundress,632,93,110,140]],
    '5':[[room5Angelus,132,105,151,126],[groundNotes['5'],323,100,181,132],[room5Breton,574,104,228,129]],
    '6':[[groundNotes['6'],300,99,208,132],[room6Source,648,81,114,153]],
    '7':[[groundNotes['7'],389,99,194,117],[room7Burial,612,106,220,104]],
    '8a':[[groundNotes['8a'],401,108,204,127],[lille8aSecondNote,672,104,102,132]],
    '8b':[[groundNotes['8b'],459,96,158,139]],
    '9':[[groundNotes['9'],471,72,103,167]],
    '11':[[groundNotes['11'],369,100,224,137],[room11RouvelNote,665,98,146,138]],
    '12':[[groundNotes['12'],461,91,160,147],[room12TissotNote,665,98,146,138]],
    '13':[[groundNotes['13'],385,97,216,139],[room13ValernesNote,665,98,146,138]],
    '14':[[groundNotes['14'],324,100,165,132],[room14Olympia,609,104,225,124]],
    '18':[[room18Dejeuner,255,105,160,126],[groundNotes['18'],438,104,190,130],[room18ManetMorisot,683,91,99,143]]
  }[number];
  if(!works)return;
  label(number==='8a'?'历史数字图像 · 弗罗芒坦待核／贝阿托未展出':number==='8b'?'历史数字图像 · 法文标 8b、英意文标未展出':number==='7'?'库尔贝作品数字图像台 · 厅号已核，原作墙位待核':number==='5'?'数字图像 · 《拾穗者》待核／布勒东未展出':'数字图像台 · 厅号已核，原作墙位待核',number==='7'?382:number==='14'||number==='18'?330:300,number==='7'||number==='8a'?88:number==='14'||number==='18'?77:275,11,'#f4e3c7','sans-serif');
  for(const [work,x,y,w,h] of works)drawScenicReproduction(work,x,y,w,h);
  if(number==='5'){
    label('原作位置待核',336,94,10,'#fff1d8','sans-serif');
    label('馆藏档案 · 原作未展出',585,98,10,'#f4eee0','sans-serif');
  }
  if(number==='8a'){
    label('馆藏档案 · 未展出',671,98,10,'#f4eee0','sans-serif');
  }
  if(number==='4'){
    label('彩绘泥塑 · 数字图像，展柜待核',106,76,10,'#f4e3c7','sans-serif');
    drawScenicObjectImage(room4Baillot,169,99,103,128);
  }
}
function drawMiddleRoomReproduction(number){
  const work={68:middleWingNotes['68'],70:middleWingNotes['70'],71:middleWingNotes['71'],72:middleWingNotes['72']}[number];
  if(!work)return;
  label(scene.clientWidth<620?'数字图像台 · 原作墙位待核':'数字图像台 · 厅号已核，原作墙位待核',scene.clientWidth<620?550:270,76,11,'#f4e3c7','sans-serif');
  middleStudyImage(work,420,92,170,167);
}
function drawScenicObjectImage(work,x,y,w,h){
  const wallMounted=y<281;
  if(wallMounted)y+=110;
  if(wallMounted)artworkLight(x+w/2,y);
  const {image}=framedArtwork(work,x,y,w,h);
  const plateWidth=Math.max(104,w+12);
  const scopeCaption={sharedRooms:'两厅档案 · 非现场陈列',exhibitionRoute:'数字导览 · 展位见讲解',programContext:'展览资料 · 非本厅实景',collection:'馆藏资料 · 展位未核'}[work.locationScope]||'数字图像 · 墙位示意';
  captionPlate(`${work.title} · 数字图像`,x+(w-plateWidth)/2,y+h+16,plateWidth,image.failed?'数字图像 · 暂不可用':image.complete&&image.naturalWidth?scopeCaption:'数字图像 · 加载中');
}
function archiveReadingStand(x){
  // A digital reading point for a room whose current hanging is unverified.
  // Its open-book shape avoids suggesting an empty artwork or an entrance.
  rect(x-42,483,84,6,'#413d3029');rect(x-5,423,10,59,'#616b58');rect(x-25,479,50,5,'#4b5546');
  polygon([[x-42,415],[x+34,415],[x+44,433],[x-34,433]],'#5a6858');
  polygon([[x-33,415],[x-2,418],[x+31,415],[x+35,427],[x+1,430],[x-29,427]],'#efe1c2');
  rect(x,418,2,11,'#ad9a76');
  for(let n=0;n<3;n++){rect(x-24+n,420+n*3,17,1,'#ab9f83');rect(x+8,420+n*3,17,1,'#ab9f83')}
}
function drawMiddleObjectImages(number){
  const works={
    '56':[[room56ForgeronNote,260,92,110,167],[middleWingNotes['56'],429,92,152,167],[room56SecondNote,635,92,110,167]],
    '59':[[middleWingNotes['59'],429,92,152,167]],
    '61':[[middleWingNotes['61'],436,92,138,167]],
    '62':[[middleWingNotes['62'],417,92,176,167],[room62SecondNote,625,92,130,167]],
    '63':[[middleWingNotes['63'],434,92,142,167],[room63DragonflyNote,636,92,108,167]],
    '64':[[middleWingNotes['64'],434,92,142,167],[room64StainedGlassNote,620,92,88,167]],
    '65':[[room65DrageoirNote,266,92,104,167],[middleWingNotes['65'],438,92,134,167]],
    '66':[[middleWingNotes['66'],433,103,144,146],[room66SecondNote,626,103,128,146]]
  }[number];
  if(!works)return;
  const compactImageSource=scene.clientWidth<620&&['56','59','62','63','64','65','66'].includes(number);
  if(number!=='61')label(compactImageSource?'数字图像台 · 原作展位待核':'作品照片导览 · 非现场设施；厅号已核，原作展位待核',compactImageSource?550:310,76,11,'#f4e3c7','sans-serif');
  for(const [work,x,y,w,h] of works)middleStudyImage(work,x,y,w,h);
}
function drawArtNouveauDisplayStudy(){
  // Keep the documented warm display palette without inventing cabinet or podium positions.
  rect(35,100,830,307,galleryPigments.artNouveau);rect(35,100,830,5,'#e6e4dc');
  rect(35,105,830,3,'#aaa9a1');
  for(const x of [242,406,604,776]){rect(x,120,2,272,'#91918c30');rect(x+3,120,1,272,'#f5f3e935')}
  rect(35,388,830,4,'#b6b4aa');rect(35,392,830,15,'#a4a39a');
  rect(35,407,830,8,'#74756d');rect(35,406,830,2,'#dedbd0');
}
function drawBartholdiRoomCue(number){
  if(number!=='69a'&&number!=='69b')return;
  // The dated video confirms the exhibition context, not these display coordinates.
  if(number==='69a'){
    middleStudyImage(room69MarvilleNote,268,103,102,146);
    middleStudyImage(middleWingNotes['69a'],457,92,96,167);
    middleStudyImage(room69AssemblyNote,622,103,136,146);
  }else{
    middleStudyImage(room69SoitouxNote,268,103,102,146);
    middleStudyImage(middleWingNotes['69b'],425,103,160,146);
    middleStudyImage(room69SecondNote,638,103,104,146);
  }
}
function drawGroundRoom(t){
  const number=room(),portal=[...allGroundPortals,...groundLillePortals,...lillePortals,...lille2Portals,...seinePortals].find(p=>p.number===number),opposite=['7','11','12','13'].includes(number)||groundOppositePortals.includes(portal)||portal?.side==='up';
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_GROUND_GALLERY_ART?.drawShell(player.zone,SIDE_W,H)){
    rect(0,0,SIDE_W,282,number==='10b'?'#382436':'#76736f');floor();
    wall(35,SIDE_W-35,number==='10b'?'#796776':galleryPigments.neutral);
    if(number==='10b'){rect(35,100,SIDE_W-70,307,'#796776');rect(35,398,SIDE_W-70,9,'#5e505b')}
  }
  if(['1','2','3','4','5','6'].includes(number))windowLight(t,SIDE_W,347);
  if(opposite){if(number==='7'){
    // This is a closed high window: continuous masonry underneath, no walkable stair cue.
    rect(105,263,140,130,'#b4aa92');rect(119,245,112,149,'#dfd6bd');rect(138,235,74,159,'#e8dfc5');
    rect(125,271,100,109,'#a6bbb0');for(let mullion=143;mullion<220;mullion+=18)rect(mullion,271,3,109,'#516e64');
    for(const y of [296,321,346,374])rect(125,y,100,3,'#708b7e');
    rect(104,387,142,8,'#ecdfc2');rect(112,395,126,20,'#b8a98a');
    label('7 厅高拱窗与宽阶 · 非中央中殿入口，朝向示意',52,392,10,'#f1dfbe','sans-serif');
  }else if(!['11','12','13'].includes(number))floorPassage(180)}else (groundPortals.includes(portal)?galleryOpening:galleryDoor)(180);
  if(number==='9bis'){
    // The neighbouring stair is outside this room, not an opening above its real door.
    label('相邻楼梯在墙外 · 体量示意',91,228,10,'#f1dfbe','sans-serif');
  }
  if(number==='7'){temporaryDoor(ROOM7_TEMP_I_DOOR_X);label('临展 I ↑ · 门位示意',205,225,11,'#fff0d8','sans-serif')}
  if(['11','12','13'].includes(number)){galleryDoor(300);label('↑ 中央中殿 · 图示开口，门位待核',205,265,10,'#f1dfbe','sans-serif')}
  if(lilleInnerBayPrev[number])label(`← ${lilleInnerBayPrev[number]} · 开放隔断`,56,410,10,'#fff0d8','sans-serif');
  if(lilleInnerBayNext[number])label(`${lilleInnerBayNext[number]} →`,SIDE_W-116,410,10,'#fff0d8','sans-serif');
  if(groundRealismPrev[number])label(`← ${groundRealismPrev[number]} 厅 · 连续展区示意`,55,410,10,'#fff0d8','sans-serif');
  if(groundRealismNext[number])label(`${groundRealismNext[number]} 厅 →`,SIDE_W-118,410,10,'#fff0d8','sans-serif');
  if(groundClassicPrev[number])label(`← ${groundClassicPrev[number]} 厅 · 连续展区示意`,55,410,10,'#fff0d8','sans-serif');
  if(groundClassicNext[number])label(`${groundClassicNext[number]} 厅 →`,SIDE_W-118,410,10,'#fff0d8','sans-serif');
  if(number==='14'||number==='18'){floorPassage(700);label('↓ 中央中殿 · 图示开口，门位待核',580,407,10,'#f1dfbe','sans-serif')}
  drawGroundRoomReproductions(number);
  if(number==='10b'){
    label('馆方五月专题列 13 件（12 画＋1 雕）· 本 Demo 选 6 件，十月挂位未核',260,76,11,'#f4e3c7','sans-serif');
    // Keep the left study beside the return opening instead of covering its door leaf.
    drawScenicObjectImage(room10bStevensNote,42,120,76,112);
    // Keep the portrait and its label above the foreground sculpture display.
    drawScenicObjectImage(groundNotes['10b'],449,65,84,90);
    drawScenicObjectImage(room10bHistoryNote,684,103,105,112);
    rect(519,480,112,8,'#443c3026');rect(526,482,98,4,'#443c3033');
    rect(526,416,98,66,'#b4a58d');rect(526,421,7,57,'#c9bba2');rect(612,421,12,61,'#8f816c');
    rect(533,422,79,54,'#d4c6ac');rect(533,422,79,3,'#a59881');rect(533,475,79,3,'#e2d5ba');
    rect(519,413,112,8,'#776b55');rect(519,413,112,2,'#d1c0a1');
    drawScenicObjectImage(room10bRodinNote,534,331,78,65);
    label('罗丹 · 数字雕塑台',637,415,10,'#f4e3c7','sans-serif');
    rect(685,491,117,7,'#443c3026');rect(692,492,97,3,'#443c3033');
    rect(692,453,7,39,'#695f4d');rect(782,453,7,39,'#695f4d');
    rect(692,459,2,30,'#9c8e73');rect(782,459,2,30,'#9c8e73');
    drawScenicObjectImage(room10bMountainNote,684,395,112,65);
    label('匿名《山景》· 数字图像台',659,502,10,'#f4e3c7','sans-serif');
    // The two suspension rods are evidenced; attachment details are pixel simplifications.
    for(const rodX of [282,376]){
      rect(rodX-2,87,6,4,'#73736b');rect(rodX-1,88,4,1,'#ddd8c8');
      rect(rodX,91,2,291,'#b9b9ac');rect(rodX+2,91,1,291,'#40413d20');
      rect(rodX-3,382,8,4,'#d3c7aa');rect(rodX-3,385,8,1,'#746954');
    }
    rect(267,488,132,3,'#322f2922');rect(265,385,132,102,'#3e342c');
    rect(268,388,126,96,'#aa8961');rect(268,388,126,2,'#ceb18b');rect(268,390,2,92,'#c7a67d');
    rect(392,390,2,94,'#705a43');rect(270,482,122,2,'#705a43');
    rect(272,392,118,88,'#6f5740');rect(276,396,110,80,'#ad9472');rect(277,397,108,78,'#dfc8a8');
    const standBack=player.y>=433,standImage=scenicImage(standBack?room10bCenterNotes.back:room10bCenterNotes.front,{x:279,width:102});
    if(standImage.complete&&standImage.naturalWidth>0&&standImage.naturalHeight>0){const scale=Math.min(102/standImage.naturalWidth,72/standImage.naturalHeight),w=Math.round(standImage.naturalWidth*scale),h=Math.round(standImage.naturalHeight*scale);ctx.drawImage(standImage,330-Math.round(w/2),436-Math.round(h/2),w,h)}
    else label(standImage.failed?'图像暂缺':'画作加载中',300,391,9,'#3d4a4a','sans-serif');
    label(standBack?'画背标签细节':'画面正面',390,410,10,'#f4e3c7','sans-serif');
    label('中央吊架见馆方 2026 年 5 月照片 · 坐标示意',205,338,10,'#f4e3c7','sans-serif');
    label('紫墙与吊杆据馆方 2026 年 5 月照片；十月陈列待核',510,355,10,'#f4e3c7','sans-serif');
  }
  label(['11','12','13'].includes(number)?'↑ 返回中央中殿；左右连相邻厅 · 图示开口':groundClassicNext[number]||groundClassicPrev[number]||groundRealismNext[number]||groundRealismPrev[number]?`${opposite?'↓':'↑'} 返回中央通道；侧向可到相邻厅 · 开口示意`:`${opposite?'↓':'↑'} 沿原门返回${seinePortals.includes(portal)?'塞纳画廊 2':lille2Portals.includes(portal)?'里尔画廊 2':lillePortals.includes(portal)?'里尔画廊 1':'中央通道'} · 门位示意`,62,325,11,'#fff0d8','sans-serif');
  const roomTitle=number==='8c'?room8cLabel():portal.name;
  if(number==='18')label(`${number} · ${roomTitle} / 墙位待核`,55,277,15,'#fff0d8');
  else{label(`${number} · ${roomTitle}`,55,245,17,'#fff0d8');label(number==='8b'?'代表作品当季位置待核':number==='5'?'《拾穗者》当季陈列待核':'作品墙位待核',58,267,11,'#fff0d8','sans-serif')}
  if(groundNotes[number]){const guideX=number==='18'?430:418;rect(guideX,305,176,39,'#dce9e4');rect(guideX+3,308,170,33,'#203f54');label(number==='8b'?'历史数字档案 · 非现场设施':'数字导览 · 非现场设施',guideX+12,329,11,'#f1e6cc','sans-serif')}
  if(number==='8c'){rect(205,305,176,39,'#dce9e4');rect(208,308,170,33,'#203f54');label('《孤独》· 数字导览',218,329,11,'#f1e6cc','sans-serif')}
  if(number==='9bis'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('安娜的面具 · 数字导览',651,329,11,'#f1e6cc','sans-serif')}
  if(number==='9'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('安娜胸像 · 数字导览',651,329,11,'#f1e6cc','sans-serif')}
  if(number==='9'){rect(104,305,176,39,'#dce9e4');rect(107,308,170,33,'#203f54');label('德·洛因夫人 · 数字导览',115,329,10,'#f1e6cc','sans-serif')}
  if(number==='8a'||number==='8c'||number==='10a'||number==='10b'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label(number==='8a'?'贝阿托 · 未展出档案':number==='10a'?'《摇篮》· 范围导览':number==='10b'?'《历史》· 来源研究':active8cSecondNote().archiveOnly?'勒格雷 · 未展出档案':'另一件作品 · 数字导览',651,329,11,'#f1e6cc','sans-serif')}
  if(number==='10b'){rect(95,305,176,39,'#dce9e4');rect(98,308,170,33,'#203f54');label('兄妹与来路 · 数字导览',104,329,11,'#f1e6cc','sans-serif')}
  else if(number==='11'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('老人头像 · 来源研究',650,329,11,'#f1e6cc','sans-serif')}
  else if(number==='13'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('瓦莱尔纳 · 来源研究',650,329,11,'#f1e6cc','sans-serif')}
  else if(number==='14'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《奥林匹亚》· 数字导览',648,329,11,'#f1e6cc','sans-serif')}
  else if(number==='1'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《帕福斯的维纳斯》· 导览',647,329,11,'#f1e6cc','sans-serif')}
  else if(number==='4'){rect(106,305,176,39,'#dce9e4');rect(109,308,170,33,'#203f54');label('彩绘胸像 · 数字导览',119,329,11,'#f1e6cc','sans-serif');rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《洗衣妇》· 数字导览',650,329,11,'#f1e6cc')}
  else if(number==='5'){rect(106,305,176,39,'#dce9e4');rect(109,308,170,33,'#203f54');label('《晚祷》· 数字导览',119,329,11,'#f1e6cc','sans-serif');rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('布勒东 · 未展出档案',649,329,10,'#f1e6cc','sans-serif')}
  else if(number==='2'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《浮士德与玛格丽特》· 导览',646,329,11,'#f1e6cc','sans-serif')}
  else if(number==='3'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('布格罗《维纳斯》· 导览',648,329,11,'#f1e6cc','sans-serif')}
  else if(number==='6'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('库尔贝《泉》· 数字导览',648,329,11,'#f1e6cc','sans-serif')}
  else if(number==='18'){rect(242,305,176,39,'#dce9e4');rect(245,308,170,33,'#203f54');label('《草地上的午餐》· 导览',251,329,11,'#f1e6cc','sans-serif');rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《持扇的莫里索》· 导览',650,329,11,'#f1e6cc','sans-serif')}
  else if(number==='7'){rect(640,305,176,39,'#dce9e4');rect(643,308,170,33,'#203f54');label('《奥尔南的葬礼》· 导览',648,329,11,'#f1e6cc','sans-serif')}
  else if(!groundNotes[number])label('当季代表作品尚未核实',340,330,12,'#fff0d8','sans-serif');
  if(number==='5'){
    const x=554,y=411,w=134,h=76;
    rect(x-1,580,w+10,7,'#443c3033');rect(x+5,480,7,100,'#695d48');rect(x+w-12,480,7,100,'#695d48');
    drawScenicObjectImage(room5Shepherdess,x,y,w,h);
    label('《牧羊女与羊群》· 数字图像台',x-28,516,11,'#f4e3c7','sans-serif');
    label('↓ 转身读画 · 实际墙位待核',x-23,530,10,'#f4e3c7','sans-serif');
  }
  sprite(t);
}
function drawRoom58Dome(){
  // A shallow, stepped profile keeps the dome cue architectural rather than a
  // rectangle over the skylights. Its proportions remain a documented-type study.
  polygon([[153,116],[188,73],[253,31],[327,7],[573,7],[647,31],[712,73],[747,116]],'#b2a58a');
  polygon([[175,109],[205,75],[269,38],[335,17],[565,17],[631,38],[695,75],[725,109]],'#e1d1b0');
  polygon([[211,100],[239,70],[291,44],[342,28],[558,28],[609,44],[661,70],[689,100]],'#cdbda1');
  polygon([[233,95],[259,70],[308,49],[350,39],[550,39],[592,49],[641,70],[667,95]],'#e7dac0');
  for(const x of [318,382,514,578])polygon([[x,44],[x+4,44],[450+(x-450)*1.48,100],[445+(x-450)*1.48,100]],'#c6b799');
  rect(448,33,5,67,'#b6a585');rect(214,101,472,5,'#ad9a78');
  rect(171,109,558,6,'#f2e4c7');rect(153,116,594,5,'#9b8d71');
}
function drawRoom57Vault(){
  // A simple arch makes the dated, conflicting engineering clue legible without reconstructing its window grid.
  polygon([[77,160],[125,104],[215,78],[685,78],[775,104],[823,160]],'#b3a68d');
  polygon([[104,156],[143,117],[225,94],[675,94],[757,117],[796,156]],'#e7d9bc');
  polygon([[143,152],[174,127],[244,108],[656,108],[726,127],[757,152]],'#cad0bc');
  rect(143,152,614,8,'#acb19b');rect(115,160,670,5,'#eee1c6');
  rect(77,165,18,242,'#b5a68a');rect(82,167,6,230,'#e4d7b9');
  rect(805,165,18,242,'#b5a68a');rect(810,167,6,230,'#e4d7b9');
  rect(77,398,18,9,'#8e8069');rect(805,398,18,9,'#8e8069');
}
function drawRoom57MetalLeafStudy(){
  // The dated inventory remains in the guide; individual painting positions are unverified.
}
function drawRoom66Woodwork(){
  rect(145,100,610,307,'#77513f');
  rect(145,101,610,10,'#bd9870');rect(145,111,610,5,'#513a2f');
  for(const x of [163,345,527,736]){
    rect(x,119,10,269,'#533e31');rect(x+2,120,3,267,'#ab805b');
    rect(x-4,118,18,7,'#c19a6d');rect(x-3,383,17,9,'#a47952');
  }
  for(const x of [183,365,547]){
    rect(x,132,141,3,'#a77c57');rect(x,139,141,2,'#8e6448');
    rect(x,358,141,3,'#553b2e');rect(x,365,141,3,'#a87d56');
    rect(x+8,379,125,2,'#b68c64');
  }
  rect(145,393,610,7,'#b78e63');rect(145,400,610,7,'#4d382f');
  rect(145,407,610,8,'#8c7052');
}
function drawRoom65Fireplace(){
  // Keep the hearth left of the actual 780 doorway and near its existing
  // 690 observation point. A raised hearth and grate distinguish it from a door.
  rect(632,201,87,204,'#b49b7d');rect(638,208,75,197,'#d4bda0');
  rect(642,214,67,85,'#9a8067');rect(647,219,57,75,'#c2a687');
  rect(653,228,45,3,'#e0c8a2');rect(653,282,45,3,'#887059');
  rect(626,297,99,9,'#e2ccaa');rect(630,306,91,6,'#8e765c');
  rect(641,315,69,83,'#5d5043');rect(649,323,53,69,'#3d4038');
  for(const x of [655,668,681,694])rect(x,366,3,26,'#9c9175');
  rect(651,373,48,3,'#b6a687');rect(625,398,101,7,'#e5d1b0');
  rect(622,405,107,10,'#a99173');rect(620,415,111,4,'#d1b996');
}
function drawRoom61Woodwork(){
  rect(613,119,113,288,'#795840');rect(619,125,101,276,'#a47e58');
  rect(624,133,91,261,'#c09b6f');
  for(const x of [635,663,691]){
    rect(x,144,14,236,'#936b4c');rect(x+3,149,8,227,'#b28c64');
    polygon([[x-2,164],[x+1,151],[x+9,141],[x+15,140],[x+15,145],[x+10,147],[x+6,155],[x+3,166]],'#71513b');
  }
  rect(613,119,113,6,'#dec09a');rect(611,395,117,9,'#72523c');
  rect(608,404,123,11,'#a2815f');
}
function drawMiddleRoom(t){
  const number=room(),note=middleWingNotes[number],portal=[...middlePortals,...westMiddlePortals,...middleSouthPortals].find(p=>p.number===number)||({56:{name:'劳动者形象'},57:{name:'《J’AI VU》展场（画位待核）'},60:{name:'《普鲁斯特肖像》· 展览范围待核'}})[number];
  const id='room'+number,art=window.ORSAY_MIDDLE_GALLERY_ART;
  ctx.clearRect(0,0,W,H);
  if(!art?.drawShell({id,width:SIDE_W,height:H})){
    rect(0,0,SIDE_W,282,'#687b7a');floor();
    const artNouveau=['61','62','63','64','65','66'].includes(number);
    wall(35,SIDE_W-35,artNouveau?galleryPigments.artNouveau:galleryPigments.neutral);
    if(artNouveau)drawArtNouveauDisplayStudy();
  }
  if(!art?.drawDetail({id})){
    if(number==='57')drawRoom57Vault();
    if(number==='58')drawRoom58Dome();
    if(number==='61')drawRoom61Woodwork();
    if(number==='65')drawRoom65Fireplace();
    if(number==='66')drawRoom66Woodwork();
  }
  if(number==='57')drawRoom57MetalLeafStudy();
  const westPortal=westMiddlePortals.find(p=>p.number===number);if(westPortal?.side==='up'){floorPassage(180);label('↓ 沿原门返回雕塑平台 · 门位示意',300,411,11,'#f2e5cd','sans-serif');galleryDoor(780);label(`↑ 经示意开口到 ${westMiddleOuter[number]} 厅`,500,325,11,'#f2e5cd','sans-serif')}else if(westPortal?.side==='outer'){floorPassage(780);label(`↓ 返回 ${westMiddleInner[number]} 厅 · 门位示意`,430,411,11,'#f2e5cd','sans-serif')}else{galleryDoor(180);label(middleSouthInner[number]?`↑ 返回 ${middleSouthInner[number]} 厅 · 门位示意`:'↑ 沿原门返回连接带 · 门位示意',68,325,11,'#f2e5cd','sans-serif')}
  drawMiddleRoomReproduction(number);drawMiddleObjectImages(number);if(number==='69a'||number==='69b')drawBartholdiRoomCue(number);
  if(number==='61'){
    label(scene.clientWidth<620?'馆方标 61 厅 · 图像台非原位':'馆方现行档案标 61 厅 · 数字图像台非真实墙位',scene.clientWidth<620?550:320,77,10,'#f4e3c7','sans-serif');
    middleStudyImage(room61AquarellesNote,255,100,126,159);
  }
  if(number==='55'){
    label(scene.clientWidth<620?'数字导览 ·《该隐》墙位待核':'数字导览 ·《该隐》11/05 馆方标 55 厅；墙位与图像台位置示意',scene.clientWidth<620?550:160,79,11,'#f4e3c7','sans-serif');
    middleStudyImage(room55DalouNote,291,100,98,159);
    middleStudyImage(middleWingNotes['55'],434,100,142,159);
    middleStudyImage(room55HolzerNote,636,100,108,159);
    middleStudyImage(room55CabetNote,790,56,54,144);
  }
  if(number==='58'){
    const sourceX=scene.clientWidth<620?550:438;label('数字台 · 58 厅现况待核',sourceX+8,77,10,'#f4e3c7','sans-serif');
    middleStudyImage(middleWingNotes['58'],618,92,144,167);
  }
  if(number==='59'){
    label(scene.clientWidth<620?'莫罗现行页标 59 厅 · 墙位待核':'莫罗法文页 10/21 标 59 厅 · 数字图像台非原作墙位',scene.clientWidth<620?550:334,77,10,'#f4e3c7','sans-serif');
    middleSideStudyImage(room59JasonNote);
  }
  if(number==='57'){
    label(scene.clientWidth<620?'《冲锋》未展出 · 档案图像':'馆藏档案图像 · 《冲锋》原作未展出；图像台非现场设施',scene.clientWidth<620?550:530,77,10,'#f4e3c7','sans-serif');
    middleSideStudyImage(room57MeetingNote,'left');
    middleStudyImage({...note,title:'J’AI VU · 馆方展讯图'},447,103,116,146);
    middleSideStudyImage(room57ArchiveNote);
  }
  if(number==='60'){
    label(scene.clientWidth<620?'普鲁斯特现标 60 厅 · 展讯图非实景':'《普鲁斯特肖像》现标 60 厅；展讯图非 60 厅实景，两处数字台非真实墙位',scene.clientWidth<620?550:259,77,11,'#f4e3c7','sans-serif');
    middleStudyImage(room60ProustNote,271,92,128,167);
    middleStudyImage({...note,title:'J’AI VU · 馆方展讯图'},605,103,160,146);
  }
  if(number==='68'){
    label('《简·阿夫里尔》数字图像 · 墙位待核',130,116,10,'#f4e3c7','sans-serif');
    middleStudyImage(room68JaneNote,246,103,82,156);
    label('侧向数字图像台 · 方位示意',630,116,10,'#f4e3c7','sans-serif');
    middleSideStudyImage(room68SecondNote);
  }
  if(number==='70'){label('侧向数字图像台 · 方位示意',632,116,10,'#f4e3c7','sans-serif');middleSideStudyImage(room70SecondNote)}
  if(number==='71'){label('侧向数字图像台 · 方位示意',630,116,10,'#f4e3c7','sans-serif');middleSideStudyImage(room71SecondNote)}
  if(number==='72'){label('侧向数字图像台 · 方位示意',630,116,10,'#f4e3c7','sans-serif');middleSideStudyImage(room72SecondNote)}
  if(middleSouthOuter[number]){floorPassage(700);label(`↓ ${middleSouthOuter[number]} 厅 · 图示开口，门位待核`,620,scene.clientWidth<620?495:411,11,'#f2e5cd','sans-serif')}
  // Shared sidePassage draws these verified Demo exits; omit the obsolete blue backing blocks.
  if(middleSouthOuterPrev[number]){label(`← ${middleSouthOuterPrev[number]} 厅`,84,407,11,'#f2e5cd','sans-serif')}
  if(middleSouthOuterNext[number]){label(`${middleSouthOuterNext[number]} 厅 →`,SIDE_W-185,407,11,'#f2e5cd','sans-serif')}
  if(middleSouthInnerPrev[number]){label(`← ${middleSouthInnerPrev[number]} 厅 · 图示通行带`,84,407,10,'#f2e5cd','sans-serif')}
  if(middleSouthInnerNext[number]){label(`${middleSouthInnerNext[number]} 厅 → 图示通行带`,SIDE_W-190,407,10,'#f2e5cd','sans-serif')}
  const westPrev=westMiddleInnerPrev[number]||westMiddleOuterPrev[number],westNext=westMiddleInnerNext[number]||westMiddleOuterNext[number];
  if(westPrev){label(`← ${westPrev} 厅 · 图示缺口`,84,407,10,'#f2e5cd','sans-serif')}
  if(westNext){label(`${westNext} 厅 → 图示缺口`,SIDE_W-190,407,10,'#f2e5cd','sans-serif')}
  if(middleEastPrev[number]){label(`← ${middleEastPrev[number]} 厅 · 图示通行带`,84,407,10,'#f2e5cd','sans-serif')}
  if(middleEastNext[number]){label(`${middleEastNext[number]} 厅 → 图示通行带`,SIDE_W-190,407,10,'#f2e5cd','sans-serif')}
  if(number==='69a'){label('69b → 图示连续空间；秋季隔断待核',564,411,10,'#f2e5cd','sans-serif')}
  if(number==='69b'){label('← 69a 图示连续空间；秋季隔断待核',85,411,10,'#f2e5cd','sans-serif')}
  label(`${number} · ${['57','60'].includes(number)&&programPhase(holzerProgram)==='ended'?'《J’AI VU》历史专题':number==='69b'&&programPhase(evidence.programs.bartholdiRoom69)==='ended'?'巴托尔迪历史专题':number==='55'?room55DisplayLabel():portal.name}`,55,255,16,'#f2e5cd');
  if(!['55','56','57','58','59','60'].includes(number))label('陈列位置待核',58,276,11,'#f2e5cd','sans-serif');
  if(number==='57')label(scene.clientWidth<620?'馆方资料包：2 大画＋34 小画':'馆方资料包：2 大画＋34 小画；实际墙位待核',scene.clientWidth<620?550:560,279,11,'#f2e5cd','sans-serif');
  if(number==='58')label(scene.clientWidth<620?'J’AI VU · 英法均列，布展待核':'J’AI VU · 英法均列；装置待核',scene.clientWidth<620?550:600,279,11,'#f2e5cd','sans-serif');
  if(number==='60')label(scene.clientWidth<620?'J’AI VU · 英文列，布展待核':'J’AI VU · 仅英文列；装置待核',scene.clientWidth<620?550:600,279,11,'#f2e5cd','sans-serif');
  if(number==='55')label(scene.clientWidth<620?'J’AI VU · 55 厅 8 幅大画；墙位待核':`J’AI VU · ${room55ThemeLabel()}`,scene.clientWidth<620?550:370,279,11,'#f2e5cd','sans-serif');
  if(['56','59'].includes(number))label(scene.clientWidth<620?'J’AI VU · 法文列，布展待核':'J’AI VU · 仅法文列；装置待核',scene.clientWidth<620?550:600,279,11,'#f2e5cd','sans-serif');
  if(number==='58'){rect(226,305,151,38,'#dce9e4');rect(229,308,145,32,'#203f54');label('抬头观察穹顶 ↑',240,329,11,'#f1e6cc','sans-serif')}
  if(note){rect(418,305,176,39,'#dce9e4');rect(421,308,170,33,'#203f54');label(note.locationScope==='collection'?'馆藏档案 · 原作未展出':note.locationScope==='programContext'?'整展学习入口 · 非现场设施':'数字导览 · 非现场设施',430,329,11,'#f1e6cc','sans-serif')}
  if(number==='55'){rect(259,305,158,39,'#dce9e4');rect(262,308,152,33,'#203f54');label('达卢 · 数字档案',271,329,10,'#f1e6cc','sans-serif');rect(648,305,113,39,'#dce9e4');rect(651,308,107,33,'#203f54');label('J’AI VU · 资料',658,329,10,'#f1e6cc','sans-serif');rect(773,305,95,39,'#dce9e4');rect(776,308,89,33,'#203f54');label('卡贝 · 档案',781,329,10,'#f1e6cc','sans-serif')}
  else if(number==='57'){rect(196,305,150,39,'#dce9e4');rect(199,308,144,33,'#203f54');label('《一个集会》· 数字档案',205,329,10,'#f1e6cc','sans-serif');rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('《冲锋》· 馆藏档案',658,329,11,'#f1e6cc','sans-serif')}
  else if(number==='58'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('自然主义 · 馆藏档案',658,329,11,'#f1e6cc')}
  else if(number==='59'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('《伊阿宋》· 数字导览',658,329,11,'#f1e6cc','sans-serif')}
  else if(number==='56'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('达卢浮雕 · 数字导览',658,329,11,'#f1e6cc','sans-serif')}
  else if(number==='63'||number==='64'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label(number==='63'?'蜻蜓柜 · 数字导览':'彩绘玻璃 · 数字导览',658,329,11,'#f1e6cc','sans-serif')}
  else if(number==='70'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label('《白猫》· 数字导览',658,329,11,'#f1e6cc','sans-serif')}
  else if(number==='61'||number==='65'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label(number==='61'?'木饰面 · 空间资料':'壁炉资料 · 方位示意',659,329,11,'#f1e6cc','sans-serif')}
  else if(!note&&!['62','66','69a','69b'].includes(number))label('当季作品与装置位置待核',350,330,12,'#f2e5cd','sans-serif');
  if(number==='62'||number==='66'||number==='69a'||number==='69b'){rect(648,305,176,39,'#dce9e4');rect(651,308,170,33,'#203f54');label(number==='62'?'《鸭》· 数字导览':number==='66'?'木饰面 · 数字导览':number==='69a'?'1884 工坊照 · 整展资料':'《共和国》· 数字导览',658,329,11,'#f1e6cc','sans-serif')}
  if(number==='61'){rect(249,305,138,39,'#dce9e4');rect(252,308,132,33,'#203f54');label('《水彩画》· 图像',258,329,11,'#f1e6cc','sans-serif')}
  if(number==='65'){rect(249,305,138,39,'#dce9e4');rect(252,308,132,33,'#203f54');label('糖果盅 · 数字图像',258,329,11,'#f1e6cc','sans-serif')}
  if(number==='69a'){rect(249,305,138,39,'#dce9e4');rect(252,308,132,33,'#203f54');label('1865 沙龙照片',258,329,11,'#f1e6cc','sans-serif')}
  if(number==='69b'){rect(249,305,138,39,'#dce9e4');rect(252,308,132,33,'#203f54');label('索伊图 · 资料',258,329,11,'#f1e6cc','sans-serif')}
  sprite(t);
}
function drawBase(t){
  if(stairWalk){drawStair(t);return}
  if(cachinBendWalk){drawCachinBend(t);return}
  if(player.zone==='tempI'||player.zone==='tempII'){drawTemporaryGallery(t);return}
  if(player.zone==='terrace5'){drawTerrace5(t);return}
  if(player.zone==='cafeWest'){drawWestCafe(t);return}
  if(westZones.includes(player.zone)){drawWestRoom(t);return}
  if(liftFloors.includes(player.zone)){drawCore(t);return}
  if(player.zone==='coreC0'||player.zone==='coreC2'||player.zone==='coreC5'){drawCCore(t);return}
  if(player.zone==='coreD2'||player.zone==='coreD5'){drawDCore(t);return}
  if(player.zone==='pav2'){drawPavilionMiddle(t);return}
  if(player.zone==='pav3'||player.zone==='pav4'){drawPavilion(t);return}
  if(player.zone==='groundAisle'){drawGroundAisle(t);return}
  if(player.zone==='groundEntrance'){drawGroundEntrance(t);return}
  if(player.zone==='groundCafe'){drawCafeDeLaGare(t);return}
  if(player.zone==='paris'){drawParisRoom(t);return}
  if(player.zone==='lille1'){drawLilleGallery(t);return}
  if(player.zone==='lille2'){drawLille2(t);return}
  if(player.zone==='seine1'||player.zone==='seine2'){drawSeineGallery(t);return}
  if([...allGroundPortals,...lillePortals,...lille2Portals,...seinePortals].some(({number})=>player.zone===`room${number}`)){drawGroundRoom(t);return}
  if(player.zone==='rodin'){drawRodinTerrace(t);return}
  if(player.zone==='tower5'||player.zone==='tower2'){drawTower(t);return}
  if(player.zone==='room67'){drawRoom67(t);return}
  if(player.zone==='middleWing'||player.zone==='terrace1880'){drawMiddleWing(t);return}
  if(player.zone==='westMiddleWing'){drawWestMiddleWing(t);return}
  if(player.zone==='middleSouthWing'){drawMiddleSouthWing(t);return}
  if(player.zone==='feteHall'||player.zone==='medalBridge'){drawMiddleEnd(t);return}
  if(player.zone==='museumRestaurant'){drawMuseumRestaurant(t);return}
  if(player.zone==='terrace1870'){drawSculptureTerrace(t);return}
  if([...middlePortals,...westMiddlePortals,...middleSouthPortals].some(({number})=>player.zone===`room${number}`)||middleSouthInner[room()]){drawMiddleRoom(t);return}
  if(player.zone==='wing'){drawWing(t);return}
  if(wingPortals.some(({number})=>player.zone===`room${number}`)){drawSideRoom(t);return}
  ctx.clearRect(0,0,W,H);
  if(!window.ORSAY_IMPRESSIONIST_ART?.drawMainShell({width:W,height:H,roomStart:ROOM_START,roomEnd:ROOM_END,campanaStart:ROOM37_END,pigment:galleryPigments.slate,blue:galleryPigments.vanGogh,offset:window.ORSAY_CONTINUOUS_ROOMS?.offset()||0})){
    ceiling();floor();
    wall(35,ROOM_START,galleryPigments.slate);wall(ROOM_START,ROOM_END,galleryPigments.vanGogh);wall(ROOM_END,ROOM37_END,galleryPigments.vanGogh);
  }
  windowLight(t,ROOM37_END,302);
  window.ORSAY_CAMPANA?.drawGalleryFloor();
  label('SALLE 35',127,262,12,'#f2e3c5');
  label('35 厅作品 · 数字图像台；原作墙位待核',245,85,10,'#f2e3c5','sans-serif');
  drawScenicReproduction(room35Note,250,103,150,138);
  drawScenicReproduction(room35MonetNote,91,103,137,138);
  drawScenicObjectImage(room35CathedralNote,430,103,70,138);
  label('门廊 · 数字图像',420,400,10,'#f2e3c5','sans-serif');
  rect(248,308,150,36,'#dce9e4');rect(251,311,144,30,'#203f54');
  label('数字导览 · 非现场设施',258,330,10,'#f1e6cc','sans-serif');
  sideWalls();casework();frontWall();room37Walls();cafeAndCorner();
  label('36 · 四向数字导览点；原作墙位未知',ROOM_START+160,262,12,'#e8d4aa');
  for(const work of catalog)frame(work);
  galleryOpening(90);
  for(const edge of [ROOM_START,ROOM_END]){
    if(window.ORSAY_IMPRESSIONIST_ART?.drawMainPier?.(edge))continue;
    rect(edge-7,100,14,315,'#626666');rect(edge-4,105,7,303,'#a6aaa7');
    rect(edge-12,98,24,7,'#c2c4bd');rect(edge-12,407,24,8,'#4b5152');
    rect(edge-10,435,20,94,'#dee4e333');
  }
  // The cafe continues sideways from room 37: a pier, not a false forward door.
  if(!window.ORSAY_CAMPANA?.drawPier()){
    rect(ROOM37_END-8,78,16,337,'#626666');rect(ROOM37_END-5,83,8,321,'#a6aaa7');
    rect(ROOM37_END-13,77,26,7,'#c2c4bd');rect(ROOM37_END-13,407,26,8,'#4b5152');
  }
  sprite(t);
}
const passageSigns={wing:['SALLES 38–47',480],middleWing:['SALLES 68–72',400],terrace1880:['SALLES 68–72',400],westMiddleWing:['SALLES 61–66',340],middleSouthWing:['SALLES 55–60',340],groundAisle:['SALLES 1–7 · 11–14',320],lille1:['GALERIE DE LILLE',320],lille2:['SALLES 9 · 10a · 10b',320],seine1:['GALERIE DE SEINE',320],seine2:['GALERIE DE SEINE',320]};
function drawSceneBoundary(){
  if(window.ORSAY_CONTINUOUS_ROOMS?.active()){$('sceneBoundary').hidden=true;return}
  // The viewport outside a short scene is a solid cutaway, not extra museum
  // floor or a doorway. The neutral stone-colored edge is presentation chrome, not museum
  // paint. Keep the actual world, artwork scale and camera intact.
  const surface=$('sceneBoundary'),width=sceneViewportWorldWidth(),span=stairWalk||cachinBendWalk?SIDE_W:navigationSceneWidth();
  const margin=(width-span)/2;
  surface.hidden=margin<=1;
  if(surface.hidden)return;
  const pixels=Math.ceil(width);
  if(surface.width!==pixels)surface.width=pixels;
  const edge=surface.getContext('2d');edge.clearRect(0,0,pixels,H);
  const block=(x,y,w,h,color)=>{edge.fillStyle=color;edge.fillRect(x,y,w,h)};
  for(const left of [true,false]){
    const start=left?0:margin+span,end=left?margin:width;
    edge.save();edge.beginPath();edge.rect(start,0,end-start,H);edge.clip();
    if(window.ORSAY_RECAST){
      // Cut section through the iron uprights, outside the walkable area.
      const band=(i,w,c,y=0,h=H)=>block(left?end-i-w:start+i,y,w,h,c);
      band(0,margin,'#1d2628');
      for(let i=32;i<margin;i+=23){
        band(i,10,'#263234');band(i+1,2,'#38413e');band(i+10,3,'#161d22');
      }
      for(const [i,w,color] of [[0,4,'#171f1f'],[4,2,'#bd9d65'],[6,18,'#39423c'],[7,2,'#67664e'],[14,5,'#202d2b'],[23,2,'#a18458'],[25,5,'#12191c']])band(i,w,color);
      for(const y of [65,408,583]){
        band(0,margin,'#111b20',y,16);band(0,margin,'#77664f',y,2);band(0,34,'#544936',y+3,10);
        for(let i=4;i<margin;i+=21)band(i,4,'#a18b60',y+6,4);
      }
      edge.restore();continue;
    }
    block(start,0,end-start,H,'#a3a39d');
    // A continuous capped wall section reads as closed structure; avoid the
    // black recess used by real passages and do not extend flooring into it.
    const face=left?end-30:start,outer=left?start:start+30;
    block(outer,0,Math.max(0,end-start-30),H,'#41474a');
    const pier=(x,y,w,h,c)=>block(left?end-x-w:start+x,y,w,h,c);
    for(let i=36;i<margin;i+=13){
      pier(i,0,5,H,'#333a3e');pier(i+5,0,2,H,'#646963');
    }
    for(const y of [61,67,82,394,402,415,588]){
      pier(28,y,margin,5,'#252d31');pier(28,y+5,margin,2,'#8c8777');
    }
    block(face,0,30,H,'#94968f');
    block(left?end-7:start,0,7,H,'#cbc9bd');
    block(left?end-3:start,0,3,H,'#e1decf');
    block(start,0,end-start,7,'#d7d4c8');
    block(start,7,end-start,4,'#a8aaa0');
    block(start,H-12,end-start,12,'#74776f');
    block(face,H-12,30,5,'#9b9d92');
    pier(4,0,4,H,'#655f53');pier(9,0,3,H,'#d7c6a6');pier(18,0,8,H,'#777569');
    for(const y of [78,389,580]){
      pier(0,y,35,15,'#57564e');pier(0,y,35,3,'#d4c19b');pier(1,y+4,33,6,'#a39982');
    }
    edge.restore();
  }
}
const reduceAmbientMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function draw(t){
  if(!window.ORSAY_CONTINUOUS_ROOMS?.capturing)window.ORSAY_CONTINUOUS_ROOMS?.beforeDraw(t);
  window.ORSAY_SCENE_TYPE?.begin();
  if(visitorLayer&&!window.ORSAY_CONTINUOUS_ROOMS?.capturing)visitorLayer.hidden=true;
  visibleSceneImages.clear();
  drawBase(t);
  if(!reduceAmbientMotion?.matches&&!stairWalk&&!liftRide&&!cachinBendWalk&&
    (player.zone==='groundAisle'||/^west\d+$/.test(player.zone)||player.zone==='main')){
    // Sparse, low-contrast glints move in the clerestory light, above the frames.
    const span=navigationSceneWidth();
    for(let i=0;i<span/75;i++){
      const phase=(t/11000+i*.618)%1;
      const x=Math.round(45+i*75+Math.sin(phase*6.28+i)*13);
      const y=Math.round(78+phase*97);
      if(phase>.08&&phase<.92)rect(x,y,i%3?1:2,2,phase>.28&&phase<.72?'#ffeab980':'#ffeab938');
    }
  }
  if(!window.ORSAY_CONTINUOUS_ROOMS?.capturing){
    window.ORSAY_AMBIENCE?.illuminate?.(t);
    window.ORSAY_LIFE?.paint(t);
  }
  syncSceneImages();
  drawSceneBoundary();
  if(stairWalk||cachinBendWalk){window.ORSAY_SCENE_TYPE?.sync();return}
  if(/^room\d+[a-z]*$/.test(player.zone)||/^west\d+$/.test(player.zone)||player.zone==='west'){
    const continuous=window.ORSAY_CONTINUOUS_ROOMS?.active();
    roomPlaque(room(),continuous?64:12,continuous?112:188);
  }
  if(player.zone==='main')for(const [number,x] of [['35',22],['36',ROOM_START+24],['37',ROOM_END+24]]){
    const seam=number==='35'&&window.ORSAY_CONTINUOUS_ROOMS?.active();
    roomPlaque(number,seam?64:x,seam?112:188);
  }
  const passage=passageSigns[player.zone];if(passage)wayfindingSign(passage[0],passage[1],101,220);
  if(player.zone==='coreC0'||player.zone==='coreC2'||player.zone==='coreC5')wayfindingSign(`C · ${floorNumber(player.zone)} ÉTAGE`,390,101,184);
  if(player.zone==='coreD2'||player.zone==='coreD5')wayfindingSign(`D · ${floorNumber(player.zone)} ÉTAGE`,390,101,184);
  if(player.zone==='groundEntrance')wayfindingSign('ENTRÉE · 0',560,91,210);
  if(player.zone==='groundCafe')wayfindingSign('CAFÉ DE LA GARE',300,118,214);
  if(player.zone==='museumRestaurant')wayfindingSign('RESTAURANT',310,118,190);
  drawWalkExit();
  window.ORSAY_SCENE_TYPE?.sync();
  if(!window.ORSAY_CONTINUOUS_ROOMS?.capturing)window.ORSAY_CONTINUOUS_ROOMS?.afterDraw(t);
}
function room(){return cachinBendWalk?(cachinBendWalk.progress>=1?'cachin':'passage'):stairWalk?.kind==='bridge'?stairWalk.from:stairWalk?.kind==='c-core'?stairWalk.from:stairWalk?.kind==='cafe'?(stairWalk.from==='groundAisle'?'sculptureAisle':'groundCafe'):westZones.includes(player.zone)?(player.zone==='west'?'34':player.zone.slice(4)):player.zone==='groundAisle'&&player.x>=600?'sculptureAisle':[...liftFloors,'pav3','pav4','rodin','tower5','tower2','groundAisle','groundEntrance','groundCafe','coreC0','coreC2','coreC5','coreD2','coreD5','museumRestaurant','pav2','lille1','lille2','seine1','seine2','tempI','tempII','terrace1870','terrace1880','paris','cafeWest','terrace5'].includes(player.zone)?player.zone:player.zone==='feteHall'?'51':player.zone==='medalBridge'?'50':player.zone==='middleSouthWing'?'middleSouthPassage':player.zone==='westMiddleWing'?'middleWestPassage':player.zone==='middleWing'?'middlePassage':player.zone==='wing'?(player.x>CACHIN_BEND_X?'cachin':'passage'):player.zone.startsWith('room')?player.zone.slice(4):player.x<ROOM_START?'35':player.x<ROOM_END?'36':player.x<ROOM37_END?'37':'cafe'}
const mapTrace=[{at:54,x:42,y:20},{at:ROOM_START,x:67,y:34},{at:ROOM_END,x:106,y:88},{at:ROOM37_END,x:128,y:105},{at:W-56,x:148,y:123}];
function updateMapPlayer(){
  if(cachinBendWalk){for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx','184');$(id).setAttribute('cy',(96-10*cachinBendWalk.progress).toFixed(1))}return}
  if(player.zone==='coreC5'){for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx','275');$(id).setAttribute('cy','65')}return}
  if(player.zone==='coreD5'){for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx','161');$(id).setAttribute('cy','79')}return}
  if(player.zone==='seine1'||player.zone==='seine2'||player.zone==='tempI'||player.zone==='tempII'||seinePortals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='seine1'?43+(player.x-54)/(W-110)*81:player.zone==='seine2'?136+(player.x-54)/(W-110)*114:player.zone==='tempI'?44+(player.x-54)/(W-110)*43:player.zone==='tempII'?197:room()==='14'?169:209;
    for(const id of ['mapPlayerSeine','mapPlayerSeineHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone.startsWith('room')?'108':player.zone.startsWith('temp')?'42':'75')}
    return;
  }
  if(player.zone==='lille2'||lille2Portals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='lille2'?37+(player.x-54)/(W-110)*213:({"9":72,"10a":110,"10b":138})[room()];
    for(const id of ['mapPlayerLille2','mapPlayerLille2Halo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone.startsWith('room')?'108':'75')}
    return;
  }
  if(player.zone==='lille1'||lillePortals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='lille1'?35+(player.x-54)/(W-110)*188:({"8a":70,"8b":119,"8c":168})[room()];
    for(const id of ['mapPlayerLille','mapPlayerLilleHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone.startsWith('room')?'108':'75')}
    return;
  }
  if(['core3','core4','pav3','pav4'].includes(player.zone)){
    const x=player.zone.startsWith('core')?22+(player.x-54)/(SIDE_W-110)*34:76+(player.x-54)/(SIDE_W-110)*163;
    for(const id of ['mapPlayerPavilion','mapPlayerPavilionHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy','72')}
    return;
  }
  if(player.zone==='core0'||player.zone==='groundAisle'||player.zone==='groundEntrance'||player.zone==='groundCafe'||player.zone==='coreC0'||player.zone==='paris'||player.zone==='room9bis'||allGroundPortals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='core0'?19+(player.x-54)/(SIDE_W-110)*27:player.zone==='groundAisle'?55+(player.x-54)/(W-110)*170:player.zone==='groundEntrance'?240:player.zone==='coreC0'?241:player.zone==='groundCafe'?212:player.zone==='paris'?61:({1:213,2:189,3:165,'9bis':146,11:129,12:104.5,13:80.5,4:155,5:132,6:109,7:86})[room()];
    for(const id of ['mapPlayerGround','mapPlayerGroundHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone==='groundCafe'?131:player.zone==='coreC0'?112:player.zone==='room7'?14:groundOppositePortals.some(({number})=>player.zone===`room${number}`)?44:groundPortals.some(({number})=>player.zone===`room${number}`)||groundLillePortals.some(({number})=>player.zone===`room${number}`)?108:75)}
    return;
  }
  if(player.zone==='middleSouthWing'||player.zone==='feteHall'||player.zone==='museumRestaurant'||player.zone==='coreD2'||player.zone==='medalBridge'||player.zone==='coreC2'||player.zone==='terrace1870'||middleSouthPortals.some(({number})=>player.zone===`room${number}`)||middleSouthInner[room()]){
    const x=player.zone==='middleSouthWing'?20+(player.x-54)/(WING_W-110)*185:player.zone==='feteHall'?17:player.zone==='museumRestaurant'?34:player.zone==='coreD2'?9:player.zone==='coreC2'?94:player.zone==='medalBridge'?20+(player.x-54)/(SIDE_W-110)*60:player.zone==='terrace1870'?229:({55:38,56:38,58:105,57:105,59:173,60:173})[room()];
    for(const id of ['mapPlayerMiddleSouth','mapPlayerMiddleSouthHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone==='coreC2'?130:player.zone==='coreD2'||player.zone==='museumRestaurant'?35:player.zone==='medalBridge'?130:player.zone==='middleSouthWing'||player.zone==='feteHall'?70:player.zone==='terrace1870'?(30+(player.x-54)/(WING_W-110)*45).toFixed(1):middleSouthInner[room()]?114:101)}
    return;
  }
  if(player.zone==='westMiddleWing'||westMiddlePortals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='westMiddleWing'?20+(player.x-54)/(WING_W-110)*185:({61:47,62:47,63:112,64:112,65:177,66:177})[room()];
    for(const id of ['mapPlayerMiddleWest','mapPlayerMiddleWestHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone==='westMiddleWing'?36:westMiddlePortals.find(p=>p.number===room()).side==='up'?68:97)}
    return;
  }
  if(player.zone==='core2'||player.zone==='pav2'||player.zone==='rodin'||player.zone==='tower2'||player.zone==='room67'||player.zone==='middleWing'||player.zone==='terrace1880'||middlePortals.some(({number})=>player.zone===`room${number}`)){
    const x=player.zone==='core2'?30+(player.x-54)/(SIDE_W-110)*35:player.zone==='pav2'?30+(player.x-54)/(SIDE_W-110)*35:player.zone==='rodin'?73+(player.x-54)/(RODIN_W-110)*153:player.zone==='tower2'?136:player.zone==='room67'?236+(player.x-54)/(SIDE_W-110)*18:player.zone==='middleWing'||player.zone==='terrace1880'?262+(player.x-54)/(MIDDLE_W-110)*157:({68:280,'69a':304,'69b':319,70:340,71:370,72:405})[room()];
    for(const id of ['mapPlayerMiddle','mapPlayerMiddleHalo']){$(id).setAttribute('cx',x.toFixed(1));$(id).setAttribute('cy',player.zone==='tower2'?24:player.zone==='pav2'?114:player.zone==='middleWing'||player.zone==='terrace1880'?(player.y<350?45+(player.y-285)/65*17:62+(player.y-350)/105*31).toFixed(1):player.zone.startsWith('room')&&player.zone!=='room67'?110:75)}
    return;
  }
  if(player.zone==='core5'){
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',-142);$(id).setAttribute('cy',15)}
    return;
  }
  if(player.zone==='tower5'){
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',-119);$(id).setAttribute('cy',40)}
    return;
  }
  if(player.zone==='cafeWest'){
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',18);$(id).setAttribute('cy',43)}
    return;
  }
  if(player.zone==='terrace5'){
    const t=Math.max(0,Math.min(1,(player.x-54)/(SIDE_W-110)));
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',(43+53*t).toFixed(1));$(id).setAttribute('cy',(44+61*t).toFixed(1))}
    return;
  }
  if(westZones.includes(player.zone)){
    const t=Math.max(0,Math.min(1,(player.x-54)/(westWidth()-110))),position={'28':[-133,22],'29':[-106,20],'30':[-80,21],'31':[-55,22],'32':[-27,35],'33':[8,16],'34':[27,14]}[room()],x=(position[0]+position[1]*t).toFixed(1),y=(19+t).toFixed(1);
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)}
    return;
  }
  if(wingPortals.some(({number})=>player.zone===`room${number}`)){
    const [x,y]=({'38':[191,104],'39':[144,104],'40':[144,123],'41':[191,123],'42':[205,115],'43':[219,115],'44':[233,115],'45':[247,115],'46':[260,115],'47':[273,115]})[room()];
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)}
    return;
  }
  if(player.zone==='wing'){
    const entry=Math.max(0,Math.min(1,(player.x-54)/(1100-54))),gallery=Math.max(0,Math.min(1,(player.x-1100)/(WING_W-110-1100))),x=(player.x<=1100?166+18*entry:184+92*gallery).toFixed(1),y=(player.x<=1100?128-42*entry:86).toFixed(1);
    for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)}
    return;
  }
  const next=mapTrace.findIndex(point=>player.x<point.at),i=next<0?mapTrace.length-2:Math.max(0,next-1);
  const start=mapTrace[i],end=mapTrace[Math.min(i+1,mapTrace.length-1)];
  const t=start===end?0:Math.max(0,Math.min(1,(player.x-start.at)/(end.at-start.at)));
  const x=(start.x+(end.x-start.x)*t).toFixed(1),y=(start.y+(end.y-start.y)*t).toFixed(1);
  for(const id of ['mapPlayer','mapPlayerHalo']){$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)}
}
function canMove(x,y){
  const bottom=Math.min(455,H-47);
  if(liftFloors.includes(player.zone)||player.zone==='pav2'||player.zone==='pav3'||player.zone==='pav4'||player.zone==='tower5'||player.zone==='tower2'||player.zone==='groundEntrance'||player.zone==='groundCafe'||player.zone==='coreC0'||player.zone==='coreC2'||player.zone==='coreC5'||player.zone==='coreD2'||player.zone==='coreD5'||player.zone==='museumRestaurant'||player.zone==='paris'||player.zone==='tempII'||player.zone==='cafeWest'||player.zone==='terrace5')return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(player.zone==='seine1')return x>=54&&x<=W-180&&y>=350&&y<=bottom;
  if(player.zone==='seine2')return x>=180&&x<=W-56&&y>=350&&y<=bottom;
  if(player.zone==='lille1')return x>=54&&x<=W-56&&y>=350&&y<=bottom;
  if(player.zone==='lille2')return x>=54&&x<=W-56&&y>=350&&y<=bottom;
  if(player.zone==='groundAisle'||player.zone==='tempI')return x>=54&&x<=W-56&&y>=350&&y<=bottom;
  if(player.zone==='room10b'&&x>276&&x<384&&y>376&&y<433)return false;
  if(player.zone==='room10b'&&x>515&&x<631&&y>385&&y<431)return false;
  if([...allGroundPortals,...lillePortals,...lille2Portals,...seinePortals].some(({number})=>player.zone===`room${number}`))return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(player.zone==='rodin')return x>=54&&x<=RODIN_W-56&&y>=350&&y<=bottom;
  if(player.zone==='room67')return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(player.zone==='middleWing')return x>=54&&x<=MIDDLE_W-56&&y>=350&&y<=bottom;
  if(player.zone==='terrace1880')return x>=54&&x<=MIDDLE_W-56&&y>=285&&y<=350;
  if(player.zone==='terrace1870')return x>=54&&x<=WING_W-56&&y>=350&&y<=bottom;
  if(player.zone==='feteHall'||player.zone==='medalBridge')return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(player.zone==='middleSouthWing'||middleSouthPortals.some(({number})=>player.zone===`room${number}`)||middleSouthInner[room()])return x>=54&&x<=(player.zone==='middleSouthWing'?WING_W:SIDE_W)-56&&y>=350&&y<=bottom;
  if(player.zone==='westMiddleWing')return x>=54&&x<=WING_W-56&&y>=350&&y<=bottom;
  if(westMiddlePortals.some(({number})=>player.zone===`room${number}`))return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(middlePortals.some(({number})=>player.zone===`room${number}`))return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(westZones.includes(player.zone))return x>=54&&x<=westWidth()-56&&y>=350&&y<=bottom;
  if(player.zone==='wing')return x>=54&&x<=WING_W-56&&y>=350&&y<=bottom;
  if(wingPortals.some(({number})=>player.zone===`room${number}`))return x>=54&&x<=SIDE_W-56&&y>=350&&y<=bottom;
  if(x<54||x>W-56)return false;
  if(y<350||y>bottom)return false;
  for(const edge of [ROOM_START,ROOM_END])if(Math.abs(x-edge)<22&&(y<380||y>450))return false;
  if(x>ROOM_START&&x<ROOM_START+120&&(y<380||y>450))return false;
  if(x>ROOM_END-120&&x<ROOM_END&&(y<380||y>450))return false;
  if(x>1120&&x<1280&&y>390)return false;
  if(x>1440&&x<1520&&y>405)return false;
  if(((x>2480&&x<2580)||(x>2710&&x<2810)||(x>2870&&x<2970))&&y>408)return false;
  return true;
}
const wallFacing={back:'up',front:'down',left:'left',right:'right'};
function closestWork(facingOnly=false){
  const currentRoom=room();if(!['36','37'].includes(currentRoom))return null;
  let best=null,dist=Infinity;
  for(const work of catalog){
    if((work.room||'36')!==currentRoom)continue;
    const p=work.place;
    if(facingOnly&&player.facing!==wallFacing[p.wall])continue;
    const next=Math.hypot(player.x-p.lookX,(player.y-p.lookY)*1.25);
    if(next<dist){best=work;dist=next}
  }
  return dist<77?best:null;
}
function nearWork(){return closestWork(true)}
function nearClock(){return room()==='cafe'&&Math.abs(player.x-2965)<95&&player.y<415}
function nearWestNote(number){return room()===number&&Math.abs(player.x-westNoteX())<85&&player.y<440}
function nearRoom28Note(){return nearWestNote('28')}
function nearRoom28Clock(){return room()==='28'&&Math.abs(player.x-175)<78&&player.y<390}
function nearRoom28Shop(){return room()==='28'&&Math.abs(player.x-410)<42&&player.y<360}
function nearRoom28Bench(){return room()==='28'&&Math.abs(player.x-210)<45&&player.y>=390}
function nearRoom29Note(){return nearWestNote('29')}
function nearRoom29SecondNote(){return room()==='29'&&Math.abs(player.x-490)<75&&player.y<440}
function nearRoom29GardenNote(){return room()==='29'&&Math.abs(player.x-150)<65&&player.y<440}
function nearRoom30RegattaNote(){return room()==='30'&&Math.abs(player.x-535)<65&&player.y<440}
function nearRoom30Note(){return nearWestNote('30')}
function nearRoom31Note(){return nearWestNote('31')}
function nearRoom31DanceNote(){return room()==='31'&&Math.abs(player.x-496)<65&&player.y<440}
function nearRoom31BoatNote(){return room()==='31'&&Math.abs(player.x-125)<60&&player.y<440}
function nearRoom32Note(){return room()==='32'&&Math.abs(player.x-westNoteX())<85&&player.y<440}
function nearRoom32SecondNote(){return room()==='32'&&Math.abs(player.x-330)<85&&player.y<440}
function nearRoom32ThirdNote(){return room()==='32'&&Math.abs(player.x-735)<55&&player.y<440}
function nearRoom33Note(){return room()==='33'&&Math.abs(player.x-westNoteX())<85&&player.y<440}
function nearRoom33FelixNote(){return room()==='33'&&zoneDatePhase(room33Note)==='current'&&Math.abs(player.x-90)<65&&player.y<440}
function nearRoom34Note(){return room()==='34'&&Math.abs(player.x-westNoteX())<85&&player.y<440}
function nearRoom34RightUmbrellaNote(){return room()==='34'&&Math.abs(player.x-200)<65&&player.y<440}
function nearRoom35Note(){return room()==='35'&&Math.abs(player.x-320)<85&&player.y<440}
function nearRoom35MonetNote(){return room()==='35'&&Math.abs(player.x-160)<65&&player.y<440}
function nearRoom35CathedralNote(){return room()==='35'&&Math.abs(player.x-465)<42&&player.y<440}
function nearRoom37Note(){return room()==='37'&&Math.abs(player.x-(ROOM_END+157))<75&&player.y<440}
function nearRoom37MorisotNote(){return room()==='37'&&Math.abs(player.x-(ROOM_END+399))<80&&player.y<440}
function nearRoom37RenoirNote(){return room()==='37'&&Math.abs(player.x-(ROOM_END+279))<55&&player.y<440}
function nearRoom38Note(){return room()==='38'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom38SecondNote(){return room()==='38'&&Math.abs(player.x-725)<85&&player.y<440}
function nearRoom38ThirdNote(){return room()==='38'&&Math.abs(player.x-270)<70&&player.y<440}
function nearRoom39Note(){return room()==='39'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom39SecondNote(){return room()==='39'&&Math.abs(player.x-295)<85&&player.y<440}
function nearRoom40Note(){return room()==='40'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom40SecondNote(){return room()==='40'&&Math.abs(player.x-735)<85&&player.y<440}
function nearRoom40ThirdNote(){return room()==='40'&&player.x>650&&player.x<730&&player.y>=440}
function nearRoom41Note(){return room()==='41'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom41SecondNote(){return room()==='41'&&Math.abs(player.x-725)<75&&player.y<440}
function nearRoom42Note(){return room()==='42'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom43Note(){return room()==='43'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom44Note(){return room()==='44'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom45Note(){return room()==='45'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom46Note(){return room()==='46'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom46SecondNote(){return room()==='46'&&Math.abs(player.x-690)<85&&player.y<440}
function nearRoom46ZolaNote(){return room()==='46'&&Math.abs(player.x-270)<75&&player.y<440}
function nearRoom47Note(){return room()==='47'&&Math.abs(player.x-505)<85&&player.y<440}
function nearRoom47SecondNote(){return room()==='47'&&Math.abs(player.x-735)<85&&player.y<440}
function nearRodinNote(){return room()==='rodin'&&Math.abs(player.x-970)<90&&player.y<440}
function nearRodinMinotaurNote(){return room()==='rodin'&&Math.abs(player.x-1235)<75&&player.y<440}
function nearEntranceAxis(){return room()==='groundEntrance'&&Math.abs(player.x-305)<75&&player.y<440}
function nearRestaurantArchitecture(){return room()==='museumRestaurant'&&Math.abs(player.x-505)<85&&player.y<440}
function nearTowerNote(){return (room()==='tower5'||room()==='tower2')&&Math.abs(player.x-505)<90&&player.y<440?towerNotes[room()]:null}
function nearRoom67Note(){return room()==='67'&&player.y<440?room67Notes[room67Stops.findIndex(({x})=>Math.abs(player.x-x)<52)]||null:null}
function nearRoom69MarvilleNote(){return room()==='69a'&&Math.abs(player.x-318)<68&&player.y<440}
function nearRoom69SoitouxNote(){return room()==='69b'&&Math.abs(player.x-318)<68&&player.y<440}
function nearMiddleNote(){if(player.zone==='terrace1880')return Math.abs(player.x-1400)<85&&player.y<=335?middleWingNotes.terrace1880:null;if(room()==='60'&&Math.abs(player.x-335)<65&&player.y<440)return room60ProustNote;if(room()==='68'&&Math.abs(player.x-270)<65&&player.y<440)return room68JaneNote;if(room()==='55'&&Math.abs(player.x-340)<65&&player.y<440)return room55DalouNote;if(room()==='61'&&Math.abs(player.x-318)<68&&player.y<440)return room61AquarellesNote;if(room()==='terrace1870')return Math.abs(player.x-SEINE_TERRACE_GUIDE_X)<85&&player.y<440?middleWingNotes.terrace1870:null;if(room()==='50'&&player.y<440)return Math.abs(player.x-690)<85?room50SecondNote:Math.abs(player.x-365)<85?middleWingNotes['50']:null;if(room()==='51'&&Math.abs(player.x-690)<85&&player.y<440)return room51CeilingNote;if(room()==='55'&&Math.abs(player.x-690)<85&&player.y<440)return room55HolzerNote;if(room()==='55'&&Math.abs(player.x-820)<55&&player.y<440)return room55CabetNote;if(room()==='56'&&Math.abs(player.x-315)<65&&player.y<440)return room56ForgeronNote;if(room()==='56'&&Math.abs(player.x-690)<85&&player.y<440)return room56SecondNote;if(room()==='57'&&Math.abs(player.x-370)<45&&player.y<440)return room57MeetingNote;if(room()==='57'&&Math.abs(player.x-690)<85&&player.y<440)return room57ArchiveNote;if(room()==='58'&&Math.abs(player.x-690)<85&&player.y<440)return room58NaturalismNote;if(room()==='59'&&Math.abs(player.x-690)<85&&player.y<440)return room59JasonNote;if(room()==='60'&&Math.abs(player.x-685)<85&&player.y<440)return middleWingNotes['60'];if(room()==='61'&&Math.abs(player.x-690)<85&&player.y<440)return room61AubecqNote;if(room()==='62'&&Math.abs(player.x-690)<85&&player.y<440)return room62SecondNote;if(room()==='63'&&Math.abs(player.x-690)<85&&player.y<440)return room63DragonflyNote;if(room()==='64'&&Math.abs(player.x-690)<85&&player.y<440)return room64StainedGlassNote;if(room()==='65'&&Math.abs(player.x-318)<68&&player.y<440)return room65DrageoirNote;if(room()==='65'&&Math.abs(player.x-690)<85&&player.y<440)return room65FireplaceNote;if(room()==='66'&&Math.abs(player.x-690)<85&&player.y<440)return room66SecondNote;if(room()==='69a'&&Math.abs(player.x-690)<85&&player.y<440)return room69AssemblyNote;if(room()==='69b'&&Math.abs(player.x-690)<85&&player.y<440)return room69SecondNote;if(room()==='68'&&Math.abs(player.x-690)<85&&player.y<440)return room68SecondNote;if(room()==='70'&&Math.abs(player.x-690)<85&&player.y<440)return room70SecondNote;if(room()==='71'&&Math.abs(player.x-690)<85&&player.y<440)return room71SecondNote;if(room()==='72'&&Math.abs(player.x-690)<85&&player.y<440)return room72SecondNote;return room()!=='60'&&middleWingNotes[room()]&&Math.abs(player.x-505)<85&&player.y<440?middleWingNotes[room()]:null}
function nearPavilionMiddleGuide(){if(room()!=='pav2'||player.y>=440)return null;return Math.abs(player.x-355)<75?pavilionNotes['2b']:Math.abs(player.x-630)<75?pavilionMiddleGuide:Math.abs(player.x-800)<60?pavilionNotes['2c']:null}
function nearMiddleTerraceView(){return room()==='middleSouthPassage'&&Math.abs(player.x-2025)<85&&player.y<440?window.ORSAY_MIDDLE_SOUTH_VIEW_NOTE:null}
function nearRoom58Dome(){return room()==='58'&&Math.abs(player.x-300)<75&&player.y<440}
function nearRoom57Vault(){return room()==='57'&&Math.abs(player.x-245)<75&&player.y<440}
function nearLilleInnerWall(){return room()==='lille1'&&Math.abs(player.x-1800)<90&&player.y<440}
function nearSeineInnerWall(){return room()==='seine1'&&Math.abs(player.x-2100)<90&&player.y<440}
function cassattPlanSection(){return Math.min(7,Math.max(0,Math.floor((player.x-35)/385)))}
function nearCachinCrossView(){return player.zone==='wing'&&Math.abs(player.x-600)<75&&player.y<440}
function nearCachinTurn(){return player.zone==='wing'&&Math.abs(player.x-1225)<70&&player.y<440}
function nearWestMiddleCrossView(){return player.zone==='westMiddleWing'&&Math.abs(player.x-950)<75&&player.y<440}
function nearMnrCenterNote(){if(room()!=='10b'||Math.abs(player.x-330)>68)return null;return player.y<=376?room10bCenterNotes.front:player.y>=433?room10bCenterNotes.back:null}
function groundNoteFacing(note){return note===room10bHistoryNote||note===room10bRodinNote?'right':note===room10bStevensNote?'left':note===room10bCenterNotes.front||note===room10bMountainNote||note===room5Shepherdess?'down':'up'}
function nearSeineStudy(){
  if(room()!=='seine1'||player.y>=440)return null;
  const point=window.ORSAY_SEINE_WALL_STUDIES.find(([,x,,w])=>Math.abs(player.x-(x+w/2))<85);
  return point?.[0]||null;
}
function nearGroundNote(){const seineStudy=nearSeineStudy();if(seineStudy)return seineStudy;const center=nearMnrCenterNote();if(center)return center;if(room()==='5'&&Math.abs(player.x-621)<65&&player.y>=330&&player.y<390)return room5Shepherdess;if(room()==='9bis'&&Math.abs(player.x-725)<85&&player.y<440)return room9bisAnnaMaskNote;if(room()==='9'&&Math.abs(player.x-725)<85&&player.y<440)return room9AnnaBustNote;if(room()==='9'&&Math.abs(player.x-205)<65&&player.y<440)return room9LoynesNote;if(room()==='9'&&Math.abs(player.x-385)<43&&player.y<440)return room9PailleronNote;if(room()==='paris'&&Math.abs(player.x-205)<65&&player.y<440)return window.ORSAY_NAVLET_PARIS_NOTE;if(room()==='paris'&&Math.abs(player.x-720)<80&&player.y<440)return window.ORSAY_OPERA_QUARTER_NOTE;if(room()==='lille1'&&Math.abs(player.x-850)<85&&player.y<440)return lille1SecondNote;if(room()==='lille1'&&Math.abs(player.x-1125)<75&&player.y<440)return lille1CarpeauxNote;if(room()==='8a'&&Math.abs(player.x-725)<85&&player.y<440)return lille8aSecondNote;if(room()==='8c'&&Math.abs(player.x-290)<75&&player.y<440)return lille8cHarrisonNote;if(room()==='8c'&&Math.abs(player.x-725)<85&&player.y<440)return active8cSecondNote();if(room()==='10a'&&Math.abs(player.x-725)<85&&player.y<440)return room10SecondNote;if(room()==='10b'&&player.y>=440&&Math.abs(player.x-740)<70)return room10bMountainNote;if(room()==='10b'&&player.y>=390&&Math.abs(player.x-470)<55)return room10bRodinNote;if(room()==='10b'&&Math.abs(player.x-82)<45&&player.y<440)return room10bStevensNote;if(room()==='10b'&&Math.abs(player.x-725)<85&&player.y<440)return room10bHistoryNote;if(room()==='11'&&Math.abs(player.x-725)<85&&player.y<440)return room11RouvelNote;if(room()==='12'&&Math.abs(player.x-725)<85&&player.y<440)return room12TissotNote;if(room()==='13'&&Math.abs(player.x-725)<85&&player.y<440)return room13ValernesNote;if(room()==='7'&&Math.abs(player.x-725)<85&&player.y<440)return room7Burial;if(room()==='5'&&Math.abs(player.x-205)<85&&player.y<440)return room5Angelus;if(room()==='14'&&Math.abs(player.x-725)<85&&player.y<440)return room14Olympia;if(room()==='5'&&Math.abs(player.x-725)<85&&player.y<440)return room5Breton;if(room()==='1'&&Math.abs(player.x-725)<85&&player.y<440)return room1Venus;if(room()==='4'&&Math.abs(player.x-205)<85&&player.y<440)return room4Baillot;if(room()==='4'&&Math.abs(player.x-725)<85&&player.y<440)return room4Laundress;if(room()==='2'&&Math.abs(player.x-725)<85&&player.y<440)return room2Tissot;if(room()==='3'&&Math.abs(player.x-725)<85&&player.y<440)return room3BouguereauVenus;if(room()==='6'&&Math.abs(player.x-725)<85&&player.y<440)return room6Source;if(room()==='18'&&Math.abs(player.x-300)<85&&player.y<440)return room18Dejeuner;if(room()==='18'&&Math.abs(player.x-725)<85&&player.y<440)return room18ManetMorisot;if(room()==='sculptureAisle'&&Math.abs(player.x-1480)<85&&player.y<440)return groundLibertyNote;if(room()==='sculptureAisle'&&Math.abs(player.x-1950)<85&&player.y<440)return holzerGoTogetherNote;if(room()==='sculptureAisle'&&Math.abs(player.x-2260)<85&&player.y<440)return coutureRomansNote;if(room()==='sculptureAisle'&&Math.abs(player.x-2700)<85&&player.y<440)return window.ORSAY_NAVE_ARCHITECTURE_NOTE;return groundNotes[room()]&&Math.abs(player.x-(room()==='lille1'?385:room()==='lille2'?325:room()==='sculptureAisle'?1065:505))<85&&player.y<440?groundNotes[room()]:null}
function nearTemporaryGuide(){if(room()!=='tempI'&&room()!=='tempII'||player.y>=440)return null;if(room()==='tempII')return Math.abs(player.x-505)<85?window.ORSAY_BARTHOLDI_VR_GUIDE:null;return Math.abs(player.x-1980)<85?window.ORSAY_CASSATT_BANJO_GUIDE:Math.abs(player.x-2760)<85?cassattExhibitionGuide:null}
function nearLift(){return liftFloors.includes(room())&&Math.abs(player.x-430)<90&&player.y<440}
function nearELift(){return eLiftFloors.includes(room())&&Math.abs(player.x-185)<55&&player.y<440}
function nearCLift(){return (room()==='coreC0'||room()==='coreC2')&&Math.abs(player.x-300)<65&&player.y<440}
function nearDLift(){return (player.zone==='coreD2'||player.zone==='coreD5')&&Math.abs(player.x-500)<65&&player.y<440}
function nearStair(){return liftFloors.includes(room())&&Math.abs(player.x-715)<75&&player.y<440}
function nearPavilionNote(){if(!player.zone.startsWith('pav')||player.y>=440)return null;const floor=floorNumber(player.zone);return floor==='3'&&Math.abs(player.x-360)<50?pavilionNotes['3c']:Math.abs(player.x-505)<85?pavilionNotes[floor]:Math.abs(player.x-755)<85?pavilionNotes[`${floor}b`]:null}
function nearPavilionLightwell(){return (player.zone==='pav3'||player.zone==='pav4')&&Math.abs(player.x-245)<65&&player.y<440}
const portraits={self1887:'自画像：巴黎',self1889:'自画像：圣雷米'};
let firstPortrait=null,portraitCompared=false;
const holzerRoomsSeen=new Set();
const room50NotesSeen=new Set();
const room62NotesSeen=new Set();
const room66NotesSeen=new Set();
const room69NotesSeen=new Set();
let room58DomeSeen=false;
let room57VaultSeen=false;
let entranceAxisSeen=false;
let lilleInnerWallSeen=false;
let seineInnerWallSeen=false;
let cachinCrossViewSeen=false;
let cachinTurnSeen=false;
let cachinBendWalk=null;
let westMiddleCrossViewSeen=false;
let westSouthTerraceStage=0,westSouthTerraceWalked=false;
const cachinBayCrossings=new Set();
function recordCachinBayCrossing(from,to){cachinBayCrossings.add([from,to].sort((a,b)=>Number(a)-Number(b)).join('|'));renderJournal()}
const groundRealismBayCrossings=new Set();
function recordGroundRealismBayCrossing(from,to){groundRealismBayCrossings.add([from,to].sort((a,b)=>Number(a)-Number(b)).join('|'));renderJournal()}
const groundClassicBayCrossings=new Set();
function recordGroundClassicBayCrossing(from,to){groundClassicBayCrossings.add([from,to].sort((a,b)=>Number(a)-Number(b)).join('|'));renderJournal()}
function syncTransportControls(r){
  const available=!liftRide&&!stairWalk&&!cachinBendWalk;
  const controls=[['liftStops',nearLift()],['eLiftStops',nearELift()],['cLiftStops',nearCLift()],['dLiftStops',nearDLift()],['stairStops',nearStair()]];
  for(const [id,near] of controls)$(id).hidden=!available||!near;
  $('sceneActions').dataset.transport=String(available&&controls.some(([,near])=>near));
  document.querySelectorAll('#liftStops button').forEach(n=>{n.disabled=n.dataset.lift===r;n.textContent=`${floorNumber(n.dataset.lift)} 层`});
  document.querySelectorAll('#eLiftStops button').forEach(n=>{n.disabled=n.dataset.eLift===r;n.textContent=`${floorNumber(n.dataset.eLift)} 层`});
  $('cLiftGo').textContent=r==='coreC0'?'↑ 2 层':'↓ 0 层';
  $('dLiftGo').textContent=player.zone==='coreD2'?'↑ 5 层':'↓ 2 层';
  document.querySelectorAll('#stairStops button').forEach(n=>{const i=liftFloors.indexOf(r),j=liftFloors.indexOf(n.dataset.stair);n.hidden=Math.abs(i-j)!==1;n.textContent=`${j<i?'↓':'↑'} ${floorNumber(n.dataset.stair)} 层`});
}
function defaultStairDestination(){const i=liftFloors.indexOf(player.zone);return i<0?null:liftFloors[i+1]||liftFloors[i-1]}
function setRoomUI(){
  const r=room();
  syncTransportControls(r);
  $('route').classList.toggle('cafe-view',r==='cafe');
  const holzerCue=holzerRouteCue(r);$('holzerRoute').hidden=!holzerCue;$('holzerRouteMobile').hidden=!holzerCue;if(holzerCue){$('holzerRouteText').textContent=holzerCue;$('holzerRouteMobileText').textContent=holzerCue}
  if(cachinBendWalk){$('liftStops').hidden=true;$('eLiftStops').hidden=true;$('cLiftStops').hidden=true;$('dLiftStops').hidden=true;$('stairStops').hidden=true;$('roomName').textContent='卡尚画廊 · 平面折角步行段';$('floorName').textContent='ORSAY / LEVEL 5';$('nearby').innerHTML=`<small>卡尚画廊 · ${Math.round(cachinBendWalk.progress*100)}%</small><strong>向上走到 42–47 厅长廊；向下返回 38–41 厅入口短段</strong>`;return}
  if(stairWalk?.kind==='bridge'){$('liftStops').hidden=true;$('eLiftStops').hidden=true;$('cLiftStops').hidden=true;$('dLiftStops').hidden=true;$('stairStops').hidden=true;$('roomName').textContent='中层 · 楼梯连桥';$('floorName').textContent='ORSAY / LEVEL 2';$('nearby').innerHTML=`<small>楼梯连桥 · ${Math.round(stairWalk.progress*100)}%</small><strong>${stairWalk.from==='core2'?'向右走到罗丹平台；向左退回 F':'向左走到 F；向右退回罗丹平台'}</strong>`;return}
  if(stairWalk){
    for(const id of ['liftStops','eLiftStops','cLiftStops','dLiftStops','stairStops'])$(id).hidden=true;
    const name=stairWalk.kind==='cafe'?'Café de la Gare 楼梯':stairWalk.kind==='c-core'?'C 楼梯':stairWalk.kind==='tower'?'T 塔楼楼梯':'F 楼梯';
    const floors=`${floorNumber(stairWalk.from)} → ${floorNumber(stairWalk.to)}`;
    const [forward,back]=stairWalk.enteredDown?['↓','↑']:['↑','↓'];
    $('roomName').textContent=`${name} · ${floors} 层`;
    $('floorName').textContent=`ORSAY / LEVEL ${floors}`;
    $('nearby').innerHTML=`<small>楼梯 · ${Math.round(stairWalk.progress*100)}%</small><strong>${forward} 或 → 继续前行 · ${back} 或 ← 退回本层</strong>`;
    return;
  }
  const names={'cafeWest':'室外露台西端咖啡点','terrace5':'五层室外露台 · 季节性','core5':'F 交通核 · 五层','core2':'F 交通核 · 中层','core0':'F 交通核 · 底层','coreC0':'C 交通点 · 底层','coreC2':'C 交通点 · 中层','coreC5':'C 交通点 · 五层卡尚画廊尽头','core3':'F 交通核 · 三层','core4':'F 交通核 · 四层','pav2':'Pavillon Amont · 中层','pav3':'Pavillon Amont · 三层','pav4':'Pavillon Amont · 四层','groundAisle':'中央通道入口','sculptureAisle':'中央雕塑通道','paris':'巴黎：现代国家的首都','groundEntrance':'入口与服务信息','groundCafe':'Café de la Gare · 中央大厅下方','museumRestaurant':'奥赛餐厅 · 原酒店餐厅','coreD2':'D 电梯交通区 · 中层','coreD5':'D 电梯交通区 · 五层','lille1':'里尔画廊 1 · 艺术家的旅行','lille2':'里尔画廊 2 · 9–10b 厅连接带','10a':'10a · 历史画','10b':'10b · 作品归属','11':'11 · 塞尚的起点','12':'12 · 现代生活','13':'13 · 德加','seine1':'塞纳画廊 1 · 肖沙尔收藏','seine2':'塞纳画廊 2 · 六十年代肖像','tempI':'临时展区 I · 卡萨特下游区推定','tempII':'临时展区 II · 巴托尔迪 VR 上游区推定','14':'14 · 马奈','18':'18 · 巴齐耶、莫奈与雷诺阿','8a':'8a · 当季主题待核','8b':'8b · 东方主义线索（陈列待核）','8c':'8c · 青年视角专题','9':'9 · 肖像传统','9bis':'9bis · 卡尔波','1':'1 · 安格尔与德拉克洛瓦','2':'2 · 新希腊派','3':'3 · 学院派裸体','4':'4 · 1848 与现实主义','5':'5 · 米勒','6':'6 · 库尔贝','7':'7 · 西尔万·阿米克厅 / 库尔贝','rodin':'罗丹平台 · 中层','tower2':'T 塔楼 · 中层建筑展区','tower5':'T 塔楼 · 五层建筑展区','67':'67 · 捐赠收藏','middlePassage':'里尔侧雕塑平台 · 近展厅一侧','middleWestPassage':'中层西翼新艺术连接带','middleSouthPassage':'塞纳侧雕塑平台 · 55–60 厅通行段','51':'51 · 节庆大厅','50':'50 · 奖章画廊','terrace1870':'塞纳侧雕塑平台 · 观景学习段','terrace1880':'里尔侧雕塑平台 · 临中殿栏边','55':'55 · 战争主题（画位待核）','56':'56 · 劳动者形象','57':'57 · J’AI VU 展场（画位待核）','58':'58 · 自然主义','59':'59 · 象征主义','60':'60 · 普鲁斯特肖像 / J’AI VU 学习点','61':'61 · 新艺术','62':'62 · 新艺术','63':'63 · 新艺术','64':'64 · 新艺术','65':'65 · 新艺术','66':'66 · 新艺术','68':'68 · 洛特雷克','69a':'69a · 巴托尔迪展区候选','69b':'69b · 巴托尔迪展区候选','70':'70 · 纳比派','71':'71 · 马尔西耶－里维耶收藏','72':'72 · 博纳尔','28':'28 · 钟厅与建筑','29':'29 · 印象派','30':'30 · 印象派','31':'31 · 印象派','32':'32 · 印象派','33':'33 · 当季陈列','34':'34 · 印象派','35':'35 · 印象派','36':'36 · 梵高在法国','37':'37 · 主题版本冲突','cafe':'Café Campana · 两翼交点','passage':'卡尚画廊连接带','cachin':'弗朗索瓦丝·卡尚画廊','39':'39 · 西涅克与吕斯','40':'40 · 克罗斯','41':'41 · 当季纸本陈列','42':'42 · 展品待核','43':'43 · 阿旺桥派','44':'44 · 高更在塔希提','45':'45 · 雷东与纳比派','46':'46 · 黑猫歌舞厅','47':'47 · 早期电影','38':'38 · 修拉'};
  if(r!==lastRoom){$('roomName').textContent=r==='8c'?`8c · ${room8cLabel()}`:r==='55'?`55 · ${room55DisplayLabel()}`:r==='33'?room33Label():r==='41'?room41Label():['57','60'].includes(r)?holzerRoomLabel(r):r==='69b'&&programPhase(evidence.programs.bartholdiRoom69)==='ended'?'69b · 巴托尔迪历史专题候选，现况待核':r==='69a'&&programPhase(evidence.programs.bartholdiRoom69)==='ended'?'69a · 巴托尔迪历史专题候选，现况待核':names[r];document.querySelectorAll('.route-map .map-room').forEach(n=>n.classList.toggle('active',n.dataset.room===r));const pavilion=['core3','core4','pav3','pav4'].includes(r),lille2=r==='lille2'||lille2Portals.some(({number})=>r===number),seine=r==='seine1'||r==='seine2'||r==='tempI'||r==='tempII'||seinePortals.some(({number})=>r===number),lille=r==='lille1'||lillePortals.some(({number})=>r===number),ground=r==='core0'||r==='coreC0'||r==='groundAisle'||r==='sculptureAisle'||r==='paris'||r==='groundEntrance'||r==='groundCafe'||allGroundPortals.some(({number})=>r===number),westMiddle=r==='middleWestPassage'||westMiddlePortals.some(({number})=>r===number),southMiddle=r==='coreC2'||r==='middleSouthPassage'||r==='51'||r==='50'||r==='museumRestaurant'||r==='coreD2'||r==='terrace1870'||(middleSouthPortals.some(({number})=>r===number)||!!middleSouthInner[r]),middle=westMiddle||southMiddle||r==='pav2'||r==='tower2'||r==='terrace1880'||r==='core2'||r==='rodin'||r==='67'||r==='middlePassage'||middlePortals.some(({number})=>r===number);const activeMapId=pavilion?'pavilionMap':ground?'groundMap':lille?'lilleMap':lille2?'lille2Map':seine?'seineMap':westMiddle?'middleWestMap':southMiddle?'middleSouthMap':middle?'middleMap':'routeMap';currentLocalMapId=activeMapId;for(const id of ['routeMap','middleMap','middleWestMap','middleSouthMap','groundMap','lilleMap','lille2Map','seineMap','pavilionMap'])$(id).toggleAttribute('hidden',id!==activeMapId);setPavilionMapLevel(floorNumber(player.zone));if(pavilion)$('pavilionMapLevel').textContent=`新艺术运动 · ${floorNumber(player.zone)} 层`;$('routeTitle').textContent=r==='pav2'?'馆方图中的 Pavillon Amont 中层独立展区':pavilion?'馆方图中的 Pavillon Amont 新艺术展区':ground?'底层中殿 1–6、11–14、18 厅；7 厅经临展 I':lille?'馆方图中的里尔画廊 1、8a–8c':lille2?'馆方图中的里尔画廊 2 与 9、10a、10b 厅':seine?'馆方图中的塞纳画廊与临展 I、II':westMiddle?'馆方图中的中层西翼新艺术展区':southMiddle?(r==='coreC2'||r==='50'?'馆方图中的 51 厅、50 连桥与 C 交通区':'馆方图中的中层西翼 55–60 厅'):middle?'馆方图中的中层 F、罗丹平台与东翼展厅':'馆方图中的五层两翼关系';$('floorName').textContent=pavilion?`ORSAY / LEVEL ${floorNumber(player.zone)}`:ground||lille||lille2||seine?'ORSAY / LEVEL 0':middle?'ORSAY / LEVEL 2':'ORSAY / LEVEL 5';(pavilion?$('pavilionMap'):ground?$('groundMap'):lille?$('lilleMap'):lille2?$('lille2Map'):seine?$('seineMap'):westMiddle?$('middleWestMap'):southMiddle?$('middleSouthMap'):middle?$('middleMap'):$('routeMap')).setAttribute('aria-label',`${pavilion?`${floorNumber(player.zone)} 层`:ground||lille||lille2||seine?'底层':middle?'中层':'五层'}位置关系示意。红点代表小人，当前在${r==='55'?`55 · ${room55DisplayLabel()}`:names[r]}。比例与门位未实测。`);lastRoom=r}
  if(r==='groundCafe'){$('roomName').textContent='Café de la Gare · -1 层';$('floorName').textContent='ORSAY / LEVEL -1';$('routeTitle').textContent='中央大厅下层 · 入口与室内路线示意';$('groundMap').setAttribute('aria-label','0 层中轴与 -1 层 Café de la Gare 的示意关系；楼梯入口、形态及比例未实测。');}
  const near=nearWork(),other=closestWork(),atExit=r==='37'&&player.x>ROOM37_END-145,atClock=nearClock(),atRoom28Note=nearRoom28Note(),atRoom28Bench=nearRoom28Bench(),atRoom29Note=nearRoom29Note(),atRoom30Note=nearRoom30Note(),atRoom31Note=nearRoom31Note(),atRoom31DanceNote=nearRoom31DanceNote(),atRoom31BoatNote=nearRoom31BoatNote(),atRoom32Note=nearRoom32Note(),atRoom33Note=nearRoom33Note(),atRoom34Note=nearRoom34Note(),atRoom35Note=nearRoom35Note(),atRoom38Note=nearRoom38Note(),atRoom38SecondNote=nearRoom38SecondNote(),atRoom38ThirdNote=nearRoom38ThirdNote(),atRoom39Note=nearRoom39Note(),atRoom40Note=nearRoom40Note(),atRoom41Note=nearRoom41Note(),atRoom42Note=nearRoom42Note(),atRoom43Note=nearRoom43Note(),atRoom44Note=nearRoom44Note(),atRoom45Note=nearRoom45Note(),atRoom46Note=nearRoom46Note(),atRoom47Note=nearRoom47Note(),atWingDoor=player.zone==='wing'&&wingPortals.some(p=>Math.abs(player.x-p.x)<wingPortalRadius(p)),atMiddleDoor=r==='middlePassage'&&middlePortals.some(({x})=>Math.abs(player.x-x)<65),atWestMiddleDoor=r==='middleWestPassage'&&westMiddlePortals.some(({x})=>Math.abs(player.x-x)<65),atGroundDoor=player.zone==='groundAisle'&&[...groundLillePortals,...groundPortals].some(({x})=>Math.abs(player.x-x)<65),atOppositeGroundDoor=player.zone==='groundAisle'&&[...groundSeinePortals,...groundOppositePortals].some(({x})=>Math.abs(player.x-x)<65),atSeineDoor=r==='groundEntrance'&&Math.abs(player.x-500)<65,atGroundCafeDoor=player.zone==='groundAisle'&&Math.abs(player.x-GROUND_CAFE_PORTAL_X)<65,atSeineRoomDoor=r==='seine2'&&seinePortals.some(({x})=>Math.abs(player.x-x)<65),atTempDoor=!!temporaryPortals[r]&&Math.abs(player.x-temporaryPortals[r].x)<65,key=`${near?.id||other?.id||nearRoom67Note()?.id||nearTowerNote()?.id||nearMiddleNote()?.id||nearGroundNote()?.id||nearPavilionMiddleGuide()?.id||nearPavilionNote()?.id||r}:${player.facing}:${atExit}:${atClock}:${atRoom28Note}:${nearRoom28Clock()}:${atRoom28Bench}:${atRoom29Note}:${nearRoom29SecondNote()}:${nearRoom29GardenNote()}:${atRoom30Note}:${nearRoom30RegattaNote()}:${atRoom31Note}:${atRoom31DanceNote}:${atRoom31BoatNote}:${atRoom32Note}:${nearRoom32SecondNote()}:${nearRoom32ThirdNote()}:${r==='cafe'&&Math.abs(player.x-2580)<65}:${r==='cafe'&&Math.abs(player.x-CAFE_CACHIN_PORTAL_X)<70}:${r==='terrace5'&&Math.abs(player.x-180)<65}:${atRoom33Note}:${atRoom34Note}:${!!nearRoom34RightUmbrellaNote()}:${atRoom35Note}:${!!nearRoom35MonetNote()}:${!!nearRoom37Note()}:${!!nearRoom37MorisotNote()}:${!!nearRoom37RenoirNote()}:${atRoom38Note}:${atRoom38SecondNote}:${atRoom38ThirdNote}:${atRoom39Note}:${nearRoom39SecondNote()}:${atRoom40Note}:${atRoom41Note}:${nearRoom41SecondNote()}:${atRoom42Note}:${atRoom43Note}:${atRoom44Note}:${atRoom45Note}:${atRoom46Note}:${nearRoom46SecondNote()}:${atRoom47Note}:${nearRoom47SecondNote()}:${atWingDoor}:${atMiddleDoor}:${atWestMiddleDoor}:${atGroundDoor}:${atOppositeGroundDoor}:${atSeineDoor}:${nearEntranceAxis()}:${atGroundCafeDoor}:${atSeineRoomDoor}:${atTempDoor}:${!!nearTemporaryGuide()}:${nearLift()}:${nearStair()}:${nearRodinNote()}:${nearRodinMinotaurNote()}:${!!liftRide}:${firstPortrait}:${portraitCompared}:${r==='33'?exhibitionExpired(room33Note):r==='41'?exhibitionExpired(room41Note):''}`;
  const nearbyKey=`${key}:${nearRoom28Shop()}:${nearRoom35CathedralNote()}:${nearRoom33FelixNote()}:${nearRestaurantArchitecture()}:${nearRoom46ZolaNote()}:${nearPavilionLightwell()}:${nearRoom40SecondNote()}:${nearRoom40ThirdNote()}:${r==='tempI'?cassattPlanSection():''}:${r==='tempI'&&player.x<260}:${r==='sculptureAisle'?(player.x<1100?'f':player.x<2400?'middle':'entrance'):''}:${nearRoom69SoitouxNote()}:${nearRoom57Vault()}:${nearRoom58Dome()}:${nearLilleInnerWall()}:${nearSeineInnerWall()}:${nearCachinCrossView()}:${nearCachinTurn()}:${nearWestMiddleCrossView()}:${!!nearMiddleTerraceView()}:${r==='middleSouthPassage'&&player.x<160}:${r==='51'&&Math.abs(player.x-FETE_BRIDGE_PORTAL_X)<65}:${nearCLift()}:${nearDLift()}:${r==='lille1'&&lillePortals.some(({x})=>Math.abs(player.x-x)<65)||r==='lille2'&&lille2Portals.some(({x})=>Math.abs(player.x-x)<65)}:${player.zone==='wing'&&player.x<125}:${player.zone==='wing'&&player.x>WING_W-105}:${player.zone==='wing'&&Math.abs(player.x-1050)<65}:${(r==='7'||r==='tempI')&&Math.abs(player.x-(r==='tempI'?TEMP_I_ROOM7_DOOR_X:ROOM7_TEMP_I_DOOR_X))<65}:${r==='39'&&player.x>770}:${r==='40'&&player.x<110}:${['11','12','13'].includes(r)&&Math.abs(player.x-180)<65&&player.y>420}:${['11','12','13'].includes(r)&&Math.abs(player.x-300)<65&&player.y<385}:${['14','18'].includes(r)&&Math.abs(player.x-700)<65&&player.y>420}:${!!lilleInnerBayNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450}:${!!lilleInnerBayPrev[r]&&player.x<120&&player.y>=380&&player.y<=450}:${!!groundRealismNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450}:${!!groundRealismPrev[r]&&player.x<120&&player.y>=380&&player.y<=450}:${!!groundClassicNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450}:${!!groundClassicPrev[r]&&player.x<120&&player.y>=380&&player.y<=450}:${!!middleEastNext[r]&&player.x>770}:${!!middleEastPrev[r]&&player.x<110}:${!!middleSouthInnerNext[r]&&player.x>770&&player.facing==='right'}:${!!middleSouthInnerPrev[r]&&player.x<110&&player.facing==='left'}:${nearELift()}:${nearLift()}:${nearStair()}`;
  if(nearbyKey===lastNearby)return;lastNearby=nearbyKey;
  if(liftRide)$('nearby').innerHTML=`<small>${liftRide.kind[0].toUpperCase()} 电梯 · ${floorNumber(liftRide.from)} 层 → ${floorNumber(liftRide.to)} 层</small><strong>${liftRide.phase||'进入电梯'}</strong>`;
  else if(near)$('nearby').innerHTML=near.locationScope==='collection'?`<small>36 厅主题馆藏档案 · 原作当前未展出</small><strong>按 E 阅读《${near.title}》</strong>`:`<small>面向数字导览点 · 按 E 观赏</small><strong>${near.title}</strong>`;
  else if(nearELift())$('nearby').innerHTML=player.facing==='up'?`<small>E 无障碍电梯 · ${floorNumber(player.zone)} 层</small><strong>选择要去的楼层</strong>`:'<small>E 无障碍电梯</small><strong>点击楼层，转身进入电梯</strong>';
  else if(nearLift())$('nearby').innerHTML=player.facing==='up'?`<small>F 电梯 · ${floorNumber(player.zone)} 层</small><strong>选择楼层，抵达后继续步行</strong>`:'<small>F 电梯</small><strong>点击楼层，转身进入电梯</strong>';
  else if(nearDLift())$('nearby').innerHTML=player.facing==='up'?`<small>D 电梯 · ${floorNumber(player.zone)} 层</small><strong>前往 ${player.zone==='coreD2'?'5':'2'} 层</strong>`:'<small>D 电梯</small><strong>点击楼层，转身进入电梯</strong>';
  else if(nearCLift())$('nearby').innerHTML=player.facing==='up'?`<small>C 电梯 · ${floorNumber(player.zone)} 层</small><strong>前往 ${r==='coreC0'?'2':'0'} 层</strong>`:'<small>C 无障碍电梯</small><strong>点击楼层，转身进入电梯</strong>';
  else if(nearStair())$('nearby').innerHTML=`<small>F 楼梯 · ${floorNumber(player.zone)} 层</small><strong>向上走入楼梯，${r==='core5'?'下行':'上行'}至 ${floorNumber(defaultStairDestination())} 层${r!=='core0'&&r!=='core5'?'；也可选择下楼':''}</strong>`;
  else if(liftFloors.includes(r))$('nearby').innerHTML=`<small>F 交通核 · ${floorNumber(player.zone)} 层</small><strong>${r==='core2'?'左侧通往 61–66 区，右侧须走完楼梯连桥到罗丹平台；下方入口通往 Pavillon Amont 中层':r==='core0'?'向右走进中央雕塑通道':r==='core3'||r==='core4'?'向右走进 Pavillon Amont 新艺术展区':'向右回到 28 厅'}</strong>`;
  else if(atOppositeGroundDoor){const number=[...groundSeinePortals,...groundOppositePortals].find(({x})=>Math.abs(player.x-x)<65)?.number;$('nearby').innerHTML=`<small>底层中央通道 · ${number} 厅图示开口，准确位置待核</small><strong>向上穿过开口，进入对侧展厅</strong>`}
  else if(atGroundCafeDoor)$('nearby').innerHTML=`<small>Café de la Gare · -1 层；<a href="${evidence.sources['orsay-accessibility']}" target="_blank" rel="noopener noreferrer">馆方称服务空间可经电梯或坡道 ↗</a>，具体入口未配准</small><strong>向下进入 Demo 示意楼梯；这不是唯一真实通路</strong>`;
  else if(atGroundDoor){const portal=[...groundLillePortals,...groundPortals].find(({x})=>Math.abs(player.x-x)<65);$('nearby').innerHTML=groundPortals.includes(portal)?`<small>底层中央通道 · ${portal.number} 厅图示开口，准确位置待核</small><strong>向下穿过开口，进入展厅</strong>`:`<small>底层中央通道 · ${portal.number} 厅入口，位置示意</small><strong>向下走过门槛，进入展厅</strong>`}
  else if(r==='sculptureAisle'&&nearGroundNote())$('nearby').innerHTML=player.facing==='up'?`<small>中央通道 · ${nearGroundNote().id==='holzerGoTogether2026'&&exhibitionExpired(holzerGoTogetherNote)?'展期已结束的手册档案':'数字导览'}，标记位置为示意</small><strong>按 E 阅读《${nearGroundNote().title}》</strong>`:`<small>中央通道 · ${nearGroundNote().id==='holzerGoTogether2026'&&exhibitionExpired(holzerGoTogetherNote)?'历史':'数字'}导览</small><strong>向上转身，按 E 阅读《${nearGroundNote().title}》</strong>`;
  else if(r==='sculptureAisle')$('nearby').innerHTML=player.x<1100?'<small>中央通道 · F 端</small><strong>沿旧车站长轴向右行走；两侧可进展厅</strong>':player.x<2400?'<small>中央通道 · 中段</small><strong>观察两侧展厅入口与上方挑高；继续向右可回望中殿</strong>':'<small>中央通道 · 入口端</small><strong>走近建筑数字导览，回头望向 F 端；向右通往入口信息</strong>';
  else if(r==='paris'&&nearGroundNote())$('nearby').innerHTML=player.facing==='up'?`<small>歌剧院区域 · ${nearGroundNote().id==='navletParis1855'?'巴黎全景数字复制，原作墙位未知':`${nearGroundNote().id==='munierOperaQuarter1914'?'街区模型':'纵剖模型'}${parisModelCue()}，当前展位待核`}</small><strong>按 E 阅读《${nearGroundNote().title}》</strong>`:'<small>歌剧院区域 · 数字观察点</small><strong>向上转身，按 E 阅读</strong>';
  else if(r==='paris')$('nearby').innerHTML=zoneDatePhase(groundNotes.paris)==='ended'?'<small>歌剧院区域 ·《Vertige》展期已结束</small><strong>画作和模型保留为数字资料；现场陈列须重新核对</strong>':zoneDatePhase(groundNotes.paris)==='upcoming'?'<small>歌剧院区域 ·《Vertige》尚未开幕</small><strong>模型只作展前数字预览；当季陈列待核</strong>':'<small>歌剧院区域 · 一幅画与两件模型</small><strong>走到不同数字点，比较 1855 年全景、歌剧院剖面和 1914 年街区；实际展位待核</strong>';
  else if(r==='groundAisle'&&Math.abs(player.x-250)<65)$('nearby').innerHTML='<small>巴黎展区 · 入口示意</small><strong>向上进入 Espace Paris</strong>';
  else if(r==='groundAisle')$('nearby').innerHTML='<small>底层 · F 端中轴入口</small><strong>向右沿旧车站大厅行走；两侧可进展厅，向左返回 F</strong>';
  else if(atSeineDoor)$('nearby').innerHTML='<small>入口信息 · 四个方向均可通行，门位示意</small><strong>↑ 塞纳画廊 1　← 中央通道　→ 里尔画廊 1；向右几步再 ↓ 到 C 楼梯／电梯</strong>';
  else if(r==='groundCafe')$('nearby').innerHTML=`<small>Café de la Gare · 按馆方 -1 层资料示意；<a href="${evidence.sources['musiam-cafe-access-map']}" target="_blank" rel="noopener noreferrer">运营方入口图 ↗</a></small><strong>运营方在 0 层图标出入口方向，不能据此判定咖啡厅地坪；向上返回中殿，电梯或坡道入口尚未配准</strong>`;
  else if(r==='coreD5')$('nearby').innerHTML='<small>D 电梯交通区 · 五层</small><strong>走近电梯向上转身；向下原路回 38 厅旁连接带。真实前室与门位待核</strong>';
  else if(r==='coreD2')$('nearby').innerHTML='<small>D 电梯旁交通区 · 中层</small><strong>向右走向餐厅，向下回 51 厅；公共通路与门位待核</strong>';
  else if(r==='museumRestaurant')$('nearby').innerHTML=nearRestaurantArchitecture()?(player.facing==='up'?'<small>奥赛餐厅 · 建筑观察点，站位示意</small><strong>按 E 抬头读壁画，再看当代座椅</strong>':'<small>奥赛餐厅 · 建筑观察点</small><strong>向上转身，按 E 阅读；站位示意</strong>'):'<small>奥赛餐厅 · 旧酒店餐厅</small><strong>走近上方建筑观察点；向左返回 D 交通区。入口与家具站位待核</strong>';
  else if(r==='coreC0')$('nearby').innerHTML='<small>C 交通点 · 底层</small><strong>向右走示意楼梯，或走近电梯到中层；靠左向上返回入口服务区。门位待核</strong>';
  else if(r==='coreC2')$('nearby').innerHTML='<small>C 交通点 · 中层</small><strong>向左进入 50 号连桥；靠中向上走示意楼梯，或乘电梯回底层；向右到 72 厅一侧。门位待核</strong>';
  else if(r==='coreC5')$('nearby').innerHTML='<small>C 交通点 · 五层尽头</small><strong>向左返回卡尚画廊；中层 C 是否直达此处待核</strong>';
  else if(nearEntranceAxis())$('nearby').innerHTML=player.facing==='up'?'<small>入口 · 轴线远望是方位示意，非门洞或实测视角</small><strong>按 E 观察《地狱之门》的远端位置，再亲自走到罗丹平台</strong>':'<small>入口 · 中央大厅轴线</small><strong>向上转身，按 E 观察远端线索</strong>';
  else if(r==='groundEntrance')$('nearby').innerHTML='<small>底层 · 施工期间入口信息</small><strong class="entry-directions"><span><i>←</i>中央通道</span><span><i>↑</i>塞纳画廊 1</span><span><i>→</i>里尔画廊 1</span><span><i>↓</i>右侧 C 楼梯／电梯</span></strong>';
  else if(atSeineRoomDoor)$('nearby').innerHTML=`<small>塞纳画廊 2 · ${seinePortals.find(({x})=>Math.abs(player.x-x)<65)?.number} 厅入口，位置示意</small><strong>向下走过门槛</strong>`;
  else if(atTempDoor)$('nearby').innerHTML=`<small>临时展区 ${r==='seine1'?'I':'II'} · 馆方图标出入口方向</small><strong>向上走过门槛；门位待核。${r==='seine1'?'卡萨特下游区推定在 I':'巴托尔迪 VR 上游区推定在 II，需另购票'}</strong>`;
  else if(r==='7'&&Math.abs(player.x-ROOM7_TEMP_I_DOOR_X)<65)$('nearby').innerHTML='<small>7 厅 · 馆方图标出通往临展 I 的入口</small><strong>向上走过示意门；实际门位待核</strong>';
  else if((r==='14'||r==='18')&&Math.abs(player.x-700)<65&&player.y>420)$('nearby').innerHTML=`<small>${r} 厅 · 馆方图示中央中殿一侧另有开口</small><strong>向下走过示意门；门位坐标待核</strong>`;
  else if(['11','12','13'].includes(r)&&Math.abs(player.x-300)<65&&player.y<385)$('nearby').innerHTML=`<small>${r} 厅 · 馆方图示中央中殿一侧另有开口</small><strong>向上走过示意门；门位坐标待核</strong>`;
  else if(['11','12','13'].includes(r)&&Math.abs(player.x-180)<65&&player.y>420)$('nearby').innerHTML=`<small>${r} 厅 · 里尔画廊 2 一侧</small><strong>向下经示意开口返回画廊；门位坐标待核</strong>`;
  else if(r==='tempI'&&Math.abs(player.x-TEMP_I_ROOM7_DOOR_X)<65)$('nearby').innerHTML='<small>临时展区 I 远端 · 通往 7 厅</small><strong>向下走过示意门；实际门位待核</strong>';
  else if(nearTemporaryGuide())$('nearby').innerHTML=player.facing==='up'?`<small>${r==='tempI'?'卡萨特整展':'巴托尔迪 VR 背景'} · 数字资料台，位置示意</small><strong>按 E 读《${nearTemporaryGuide().title}》；${r==='tempI'?'原作墙位':'VR 设备站位'}未核</strong>`:`<small>${r==='tempI'?'卡萨特整展':'巴托尔迪 VR 背景'} · 数字资料台</small><strong>向上转身，按 E 阅读；不代表现场陈列</strong>`;
  else if(r==='tempI')$('nearby').innerHTML=`<small>卡萨特展 · 2025 方案${cassattPlanSections[cassattPlanSection()].title}</small><strong>${player.x<260?'沿地面箭头向下返回塞纳画廊 1。':cassattPlanSections[cassattPlanSection()].question} 主题段与隔墙开幕后待核，下游区配准为 I 属跨来源推定。</strong>`;
  else if(r==='tempII')$('nearby').innerHTML='<small>临时展区 II</small><strong>入口附近沿地面箭头向下返回塞纳画廊 2；上游区配准为 II 属互补推定，VR 需另购票，现场动线未核。</strong>';
  else if((r==='seine1'||r==='seine2')&&nearGroundNote())$('nearby').innerHTML=player.facing==='up'?`<small>塞纳画廊整体范围 · 分段位置未核</small><strong>按 E 阅读《${nearGroundNote().title}》数字导览</strong>`:'<small>塞纳画廊 · 数字导览</small><strong>向上转身，按 E 阅读；不代表原作就在此段</strong>';
  else if(nearSeineInnerWall())$('nearby').innerHTML=player.facing==='up'?'<small>塞纳画廊 1 · 中殿侧边界示意</small><strong>按 E 观察 4–6 厅的入口关系</strong>':'<small>塞纳画廊 1 · 路线观察</small><strong>向上转身，观察中殿侧边界</strong>';
  else if(r==='seine1')$('nearby').innerHTML=player.x<260?'<small>塞纳画廊 1 · 原入口</small><strong>沿地面箭头向下走，回到入口信息区；画廊 2 不从此处直通</strong>':'<small>塞纳画廊 1 · 与画廊 2 的直通未核</small><strong>前往画廊 2 请回到左端入口，经中央中殿和 14 厅绕行</strong>';
  else if(r==='seine2')$('nearby').innerHTML='<small>塞纳画廊 2</small><strong>沿廊寻找画廊范围数字导览及 14、18 厅；分段画位待核</strong>';
  else if(r==='lille2'&&lille2Portals.some(({x})=>Math.abs(player.x-x)<65)){const near=lille2Portals.filter(({x})=>Math.abs(player.x-x)<65);$('nearby').innerHTML=`<small>里尔画廊 2 · ${near.map(p=>p.number).join('／')} 厅附近，位置示意</small><strong>向${near[0].side==='up'?'上':'下'}走过门槛</strong>`}
  else if(r==='lille1'&&lillePortals.some(({x})=>Math.abs(player.x-x)<65))$('nearby').innerHTML=`<small>里尔画廊 1 · ${lillePortals.find(({x})=>Math.abs(player.x-x)<65).number} 厅入口，位置示意</small><strong>向下走过门槛</strong>`;
  else if(nearLilleInnerWall())$('nearby').innerHTML=player.facing==='up'?'<small>里尔画廊 1 · 中殿侧背墙</small><strong>按 E 观察对面 1–3 厅的入口关系</strong>':'<small>里尔画廊 1 · 两侧并不对称</small><strong>向上转身，观察中殿侧背墙</strong>';
  else if(r==='lille2'&&!nearGroundNote())$('nearby').innerHTML='<small>底层 · 里尔画廊 2</small><strong>外侧可进 9、10a、10b；沿同一画廊向左返回画廊 1。9bis 与 11–13 请从中殿进入</strong>';
  else if(r==='lille1'&&!nearGroundNote())$('nearby').innerHTML='<small>底层 · 里尔画廊 1</small><strong>外侧可进 8a–8c；沿同一画廊向右继续到画廊 2，向左回入口</strong>';
  else if(nearPavilionLightwell())$('nearby').innerHTML=player.facing==='left'?`<small>Pavillon Amont · ${floorNumber(player.zone)} 层采光井</small><strong>按 E 观察竖向空间；再换一层比较</strong>`:'<small>Pavillon Amont · 采光井观察点</small><strong>向左转身，面对红墙与玻璃栏板</strong>';
  else if(nearPavilionNote())$('nearby').innerHTML=player.facing==='up'?`<small>Pavillon Amont · ${floorNumber(player.zone)} 层，陈列位置待核</small><strong>按 E 阅读《${nearPavilionNote().title}》</strong>`:`<small>Pavillon Amont · 数字导览</small><strong>向上转身，按 E 阅读</strong>`;
  else if(r==='pav2')$('nearby').innerHTML='<small>Pavillon Amont · 中层展区；门位与画位示意</small><strong>走近两处数字导览；从示意入口原路返回 F 交通核</strong>';
  else if(r==='pav3'||r==='pav4')$('nearby').innerHTML='<small>新艺术展区 · 房间形状示意</small><strong>走近数字导览；向左返回 F 交通核</strong>';
  else if(r==='10a'&&nearGroundNote())$('nearby').innerHTML=player.facing==='up'?`<small>10 厅范围数字导览 · a／b 未核</small><strong>按 E 阅读《${nearGroundNote().title}》</strong>`:'<small>10 厅范围数字导览</small><strong>向上转身，按 E 阅读；不代表原作在 10a</strong>';
  else if(r==='8c'&&nearGroundNote()&&exhibitionExpired(evidence.programs.echosInvisible8c))$('nearby').innerHTML=player.facing==='up'?`<small>8c 厅 · ${nearGroundNote().archiveOnly?'未展出馆藏档案':'《Échos de l’Invisible》历史数字导览'}</small><strong>按 E 阅读《${nearGroundNote().title}》；不代表原作在本厅</strong>`:'<small>8c 厅 · 数字档案导览</small><strong>向上转身，按 E 阅读</strong>';
  else if(nearGroundNote())$('nearby').innerHTML=player.facing===(groundNoteFacing(nearGroundNote()))?`<small>${r==='sculptureAisle'?'中央雕塑通道':`${r} 厅`} · ${nearGroundNote().id==='beatoCamels1880'?'馆藏数字档案，较新快照标未展出':'数字导览，陈列位置待核'}</small><strong>按 E 阅读《${nearGroundNote().title}》</strong>`:`<small>${r==='sculptureAisle'?'中央雕塑通道':`${r} 厅`} · ${nearGroundNote().id==='beatoCamels1880'?'馆藏数字档案':'数字导览'}</small><strong>向${({left:'左',right:'右',down:'下',up:'上'})[groundNoteFacing(nearGroundNote())]}转身，按 E 阅读</strong>`;
  else if(r==='10a')$('nearby').innerHTML='<small>10a 厅 · 作品分段待核</small><strong>走近 10 厅范围数字导览；沿原门返回</strong>';
  else if(['11','12','13'].includes(r))$('nearby').innerHTML=`<small>${r} 厅 · 中殿侧图示开口</small><strong>向上返回中央中殿；${lilleInnerBayPrev[r]?`向左到 ${lilleInnerBayPrev[r]} 厅；`:""}${lilleInnerBayNext[r]?`向右到 ${lilleInnerBayNext[r]} 厅；`:""}背墙不设画廊入口，开口坐标待核</strong>`;
  else if(r==='9bis')$('nearby').innerHTML='<small>9bis 厅 · 楼梯旁的中殿侧小展区</small><strong>沿原门返回中央中殿；里尔画廊 2 无直达门</strong>';
  else if(groundRealismNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} → ${groundRealismNext[r]} 厅 · 夏季图示连续展区</small><strong>向右步行；秋季隔断与边界待核</strong>`;
  else if(groundRealismPrev[r]&&player.x<120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} → ${groundRealismPrev[r]} 厅 · 夏季图示连续展区</small><strong>向左步行；秋季隔断与边界待核</strong>`;
  else if(groundClassicNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} → ${groundClassicNext[r]} 厅 · 夏季图示连续展区</small><strong>向右步行；秋季隔断与边界待核</strong>`;
  else if(groundClassicPrev[r]&&player.x<120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} → ${groundClassicPrev[r]} 厅 · 夏季图示连续展区</small><strong>向左步行；秋季隔断与边界待核</strong>`;
  else if(groundNotes[r])$('nearby').innerHTML=`<small>${r} · 作品所在展区经馆方确认</small><strong>走近数字导览；沿原门返回${r==='6'||r==='7'?'。霍尔泽展讯还提及下层库尔贝厅，6／7 厅与装置位置待核':''}</strong>`;
  else if(lilleInnerBayNext[r]&&player.x>SIDE_W-120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} 厅 · 图示未封闭隔断，开口坐标待核</small><strong>向右步行进入 ${lilleInnerBayNext[r]} 厅</strong>`;
  else if(lilleInnerBayPrev[r]&&player.x<120&&player.y>=380&&player.y<=450)$('nearby').innerHTML=`<small>${r} 厅 · 图示未封闭隔断，开口坐标待核</small><strong>向左步行进入 ${lilleInnerBayPrev[r]} 厅</strong>`;
  else if([...lillePortals,...lille2Portals].some(({number})=>number===r))$('nearby').innerHTML=`<small>${r} 厅 · 馆方图确认编号</small><strong>沿图示开口继续步行，具体位置待核</strong>`;
  else if((r==='tower5'||r==='tower2')&&Math.abs(player.x-710)<75&&player.y<425)$('nearby').innerHTML=`<small>T · ${r==='tower5'?'五层':'中层'}楼梯入口示意</small><strong>向上经过门槛，步行${r==='tower5'?'下到中层':'上到五层'}；真实门位和当日通行待核</strong>`;
  else if(nearTowerNote())$('nearby').innerHTML=player.facing==='up'?`<small>T · ${room()==='tower5'?'五层':'中层'}建筑史数字导览</small><strong>按 E 阅读《${nearTowerNote().title}》</strong>`:'<small>T · 塔楼建筑展区</small><strong>向上转身，按 E 阅读</strong>';
  else if(r==='tower5'||r==='tower2')$('nearby').innerHTML=`<small>T · ${r==='tower5'?'五层':'中层'}建筑展区</small><strong>向下可原路返回；向上走近楼梯。门位与踏步均为示意</strong>`;
  else if(nearRodinNote())$('nearby').innerHTML=player.facing==='up'?'<small>中层 · 罗丹平台</small><strong>按 E 看《地狱之门》怎样改变观看的距离</strong>':'<small>罗丹平台 · 数字导览</small><strong>向上转身，按 E 阅读</strong>';
  else if(nearRodinMinotaurNote())$('nearby').innerHTML=player.facing==='up'?'<small>中层 · 罗丹平台，数字图像点位置示意</small><strong>按 E 观察《米诺陶》的小型青铜组像</strong>':'<small>罗丹平台 · 第二处数字导览</small><strong>向上转身，按 E 阅读《米诺陶》</strong>';
  else if(r==='rodin'&&player.x<430)$('nearby').innerHTML='<small>中层 · Pavillon Amont 至塞纳平台的楼梯连桥</small><strong>向右进入罗丹平台；向左走完楼梯连桥返回 F，踏步与端口示意</strong>';
  else if(r==='rodin')$('nearby').innerHTML='<small>中层 · 罗丹平台</small><strong>向下可沿塞纳侧雕塑平台前往 55–60 厅；向右通往 67 厅，向左经楼梯连桥返回 F</strong>';
  else if(nearRoom67Note())$('nearby').innerHTML=player.facing==='up'?`<small>67 厅 · 数字导览，墙位待核</small><strong>按 E 阅读《${nearRoom67Note().title}》</strong>`:'<small>67 厅 · 五件作品选读，墙位待核</small><strong>向上转身，按 E 阅读数字导览</strong>';
  else if(r==='67')$('nearby').innerHTML='<small>67 厅 · 捐赠收藏</small><strong>走近五处数字导览；向右进入中层东翼连接带</strong>';
  else if(atMiddleDoor)$('nearby').innerHTML=`<small>中层连接带 · ${middlePortals.find(({x})=>Math.abs(player.x-x)<65)?.number} 厅入口，位置示意</small><strong>向下走过门槛，进入展厅</strong>`;
  else if(r==='middlePassage'&&player.x>MIDDLE_W-250)$('nearby').innerHTML='<small>72 厅一侧 · C 交通点接口示意</small><strong>向右先到 C，再向左走上 50 奖章连桥前往 51 厅</strong>';
  else if(r==='middlePassage')$('nearby').innerHTML='<small>里尔侧雕塑平台 · 连续空间，尺寸示意</small><strong>向上走近栏杆看中殿；68–72 厅入口在下侧</strong>';
  else if(nearMiddleTerraceView())$('nearby').innerHTML=player.facing==='up'?'<small>中层塞纳侧平台 · 俯瞰中殿，观察点示意</small><strong>按 E 比较中层平台与底层中轴</strong>':'<small>中层塞纳侧平台 · 栏边观察</small><strong>向画面上方转身，再按 E 阅读建筑导览</strong>';
  else if(r==='middleSouthPassage'&&middleSouthPortals.some(({x})=>Math.abs(player.x-x)<65))$('nearby').innerHTML=`<small>中层西翼 · ${middleSouthPortals.find(({x})=>Math.abs(player.x-x)<65)?.number} 厅入口，门位示意</small><strong>向下走过门槛进入展厅</strong>`;
  else if(r==='middleSouthPassage'&&player.x<160)$('nearby').innerHTML='<small>塞纳侧雕塑平台通行段 · 51 厅入口示意</small><strong>向左走进原酒店节庆大厅；门位待核</strong>';
  else if(r==='51'&&nearMiddleNote())$('nearby').innerHTML=player.facing==='up'?`<small>51 厅 · 馆方确认的${nearMiddleNote().id==='fritelApollo1900'?'天顶圆画':'墙面装饰'}</small><strong>按 E 阅读《${nearMiddleNote().title}》</strong>`:'<small>51 厅 · 数字导览</small><strong>向上转身，按 E 阅读</strong>';
  else if(r==='51'&&(Math.abs(player.x-FETE_BRIDGE_PORTAL_X)<65||player.x>760))$('nearby').innerHTML=`<small>51 厅 · 馆方图确认大厅</small><strong>${player.x>760?'先向左走到门口，再':'在门口'}向上穿过示意门可达 50 奖章画廊</strong>`;
  else if(r==='51')$('nearby').innerHTML=room51ActivityHint();
  else if(r==='terrace1870'||r==='terrace1880')$('nearby').innerHTML=nearMiddleNote()?(player.facing==='up'?`<small>雕塑平台 · 数字导览</small><strong>按 E 阅读《${nearMiddleNote().title}》</strong>`:'<small>雕塑平台 · 数字导览</small><strong>向上转身，按 E 阅读</strong>'):r==='terrace1870'&&Math.abs(player.x-SEINE_TERRACE_WEST_JUNCTION_X)<65?'<small>塞纳侧雕塑平台 · 连续空间分段示意</small><strong>向上沿平台去 61–66 厅；分段位置未经测绘</strong>':r==='terrace1870'?'<small>塞纳侧雕塑平台 · 连续空间示意</small><strong>向左回罗丹平台，向右走向 55–60 厅；中途可转往 61–66 厅</strong>':'<small>里尔侧雕塑平台 · 与展厅前方是同一空间</small><strong>沿栏杆左右漫步；向下回到展厅入口一侧</strong>';
  else if(r==='50')$('nearby').innerHTML=nearMiddleNote()?(player.facing==='up'?`<small>50 · 连桥奖章数字导览</small><strong>按 E 阅读《${nearMiddleNote().title}》</strong>`:'<small>50 · 连桥奖章数字导览</small><strong>向上转身，按 E 阅读</strong>'):'<small>50 · 奖章连桥</small><strong>沿桥寻找 1889 与 1900 两处数字导览；两端接口位置示意</strong>';
  else if(r==='middleSouthPassage')$('nearby').innerHTML='<small>塞纳侧雕塑平台通行段 · 栏边与长度示意</small><strong>沿平台寻找 55–60 厅；尽头折返后向左经雕塑平台回罗丹平台与 F</strong>';
  else if(nearPavilionMiddleGuide())$('nearby').innerHTML=player.facing==='up'?`<small>Pavillon Amont 中层范围导览 · 具体厅号未核</small><strong>按 E 阅读《${nearPavilionMiddleGuide().title}》</strong>`:'<small>展区范围数字导览 · 非现场设施</small><strong>向上转身，按 E 阅读</strong>';
  else if(nearWestMiddleCrossView())$('nearby').innerHTML=player.facing==='up'?'<small>中层西翼 · 内外两排观察点（站位示意）</small><strong>按 E 辨认平台旁 65／64／61 与其背后的 66／63／62</strong>':'<small>中层西翼 · 路线观察</small><strong>向上转身，辨认内外两排</strong>';
  else if(atWestMiddleDoor){const portal=westMiddlePortals.find(p=>p.side==='up'&&Math.abs(player.x-p.x)<65);$('nearby').innerHTML=`<small>中层西翼 · ${portal.number} 厅图示开口，门位示意</small><strong>↑ 进入 ${portal.number} 厅；${westMiddleOuter[portal.number]} 厅须经厅内开口</strong>`}
  else if(r==='middleWestPassage')$('nearby').innerHTML='<small>中层西翼 · 门位示意</small><strong>沿通道寻找 61–66 区；从 F 经雕塑平台前往 55–60 厅</strong>';
  else if(nearRoom57Vault())$('nearby').innerHTML=player.facing==='up'?'<small>57 厅 · 2026 年工程图的高拱线索，页脚厅号冲突</small><strong>按 E 观察拱形端墙，再去 58 厅比较穹顶</strong>':'<small>57 厅 · 空间观察点</small><strong>向上转身，看简化的拱形轮廓</strong>';
  else if(nearRoom58Dome())$('nearby').innerHTML=player.facing==='up'?'<small>58 厅 · 馆方确认的穹顶</small><strong>按 E 抬头观察；穹顶轮廓与尺度仍是像素示意</strong>':'<small>58 厅 · 空间观察</small><strong>向上转身，看看穹顶怎样改变这间厅的感觉</strong>';
  else if(r==='68'&&nearMiddleNote()===room68SecondNote)$('nearby').innerHTML=player.facing==='right'?'<small>68 厅 · 《床》侧向数字图像台</small><strong>按 E 阅读；原作墙位未核</strong>':'<small>68 厅 · 《床》数字导览</small><strong>向右转身，按 E 阅读；图像台不是原作展位</strong>';
  else if(r==='71'&&nearMiddleNote()===room71SecondNote)$('nearby').innerHTML=player.facing==='right'?'<small>71 厅 · 《克利希广场》侧向数字图像台</small><strong>按 E 阅读；原作墙位未核</strong>':'<small>71 厅 · 城市画数字导览</small><strong>向右转身，按 E 阅读；图像台不是原作展位</strong>';
  else if(r==='72'&&nearMiddleNote()===room72SecondNote)$('nearby').innerHTML=player.facing==='right'?'<small>72 厅 · 《花园里的女人》侧向数字图像台</small><strong>按 E 阅读；原作墙位未核</strong>':'<small>72 厅 · 画板数字导览</small><strong>向右转身，按 E 阅读；图像台不是原作展位</strong>';
  else if(r==='70'&&nearMiddleNote()===room70SecondNote)$('nearby').innerHTML=player.facing==='right'?'<small>70 厅 · 《白猫》侧向数字图像台，方位示意</small><strong>按 E 阅读；原作墙位未核</strong>':'<small>70 厅 · 《白猫》数字导览</small><strong>向右转身，按 E 阅读；图像台不是原作展位</strong>';
  else if(r==='59'&&nearMiddleNote()===room59JasonNote)$('nearby').innerHTML=player.facing==='right'?'<small>59 厅 · 《伊阿宋》馆方新厅号，原作墙位待核</small><strong>按 E 阅读；再到本厅另一数字点比较</strong>':'<small>59 厅 · 《伊阿宋》数字图像台</small><strong>向右转身，按 E 阅读；图像台不是原作位置</strong>';
  else if(r==='57'&&nearMiddleNote()===room57MeetingNote)$('nearby').innerHTML=player.facing==='left'?'<small>57 厅 · 《一个集会》展前厅号记录</small><strong>按 E 读画；当季实物挂位待核</strong>':'<small>57 厅 · 绘画数字档案</small><strong>向左转身，再按 E 阅读</strong>';
  else if(r==='57'&&nearMiddleNote()===room57ArchiveNote)$('nearby').innerHTML=player.facing==='right'?'<small>57 厅 · 《冲锋》馆藏档案，原作未展出</small><strong>按 E 阅读；图像台不是现场展位</strong>':'<small>57 厅 · 馆藏档案数字图像台</small><strong>向右转身，再按 E 阅读</strong>';
  else if(r==='65'&&nearMiddleNote()===room65DrageoirNote)$('nearby').innerHTML=player.facing==='up'?'<small>65 厅 · 布加迪《糖果盅》，厅号见馆方现行页</small><strong>按 E 读器物与铸造；展柜位置待核</strong>':'<small>65 厅 · 第三处数字学习点</small><strong>向上转身，按 E 阅读银器</strong>';
  else if(r==='65'&&nearMiddleNote()===room65FireplaceNote)$('nearby').innerHTML=player.facing==='right'?'<small>65 厅 · 原私宅室内装饰，像素方位示意</small><strong>按 E 阅读壁炉资料；墙位未核</strong>':'<small>65 厅 · 理想骑士厅壁炉</small><strong>向右转身，按 E 阅读；像素轮廓不是现场测绘</strong>';
  else if(r==='61'&&nearMiddleNote()===room61AubecqNote)$('nearby').innerHTML=player.facing==='right'?'<small>61 厅 · 奥贝克旅馆成套陈设，像素方位示意</small><strong>按 E 阅读木饰面资料；墙位未核</strong>':'<small>61 厅 · 奥贝克旅馆木饰面</small><strong>向右转身，按 E 阅读；像素轮廓不是现场测绘</strong>';
  else if(westMiddleOuter[r]&&player.x>730&&player.y<385)$('nearby').innerHTML=`<small>${r} → ${westMiddleOuter[r]} 厅 · 夏季图示内外排开口</small><strong>向上走过示意缺口；秋季通行与门位待核</strong>`;
  else if(westMiddleInner[r]&&player.x>730&&player.y>420)$('nearby').innerHTML=`<small>${r} → ${westMiddleInner[r]} 厅 · 夏季图示内外排开口</small><strong>向下走过示意缺口；秋季通行与门位待核</strong>`;
  else if((westMiddleInnerNext[r]||westMiddleOuterNext[r])&&player.x>770&&player.facing==='right')$('nearby').innerHTML=`<small>${r} → ${westMiddleInnerNext[r]||westMiddleOuterNext[r]} 厅 · 夏季图示隔墙缺口</small><strong>向右步行；秋季通行与门位待核</strong>`;
  else if((westMiddleInnerPrev[r]||westMiddleOuterPrev[r])&&player.x<110&&player.facing==='left')$('nearby').innerHTML=`<small>${r} → ${westMiddleInnerPrev[r]||westMiddleOuterPrev[r]} 厅 · 夏季图示隔墙缺口</small><strong>向左步行；秋季通行与门位待核</strong>`;
  else if(nearRoom69MarvilleNote())$('nearby').innerHTML=player.facing==='up'?'<small>69 展区 · 馆方已核作品，a／b 分配待核</small><strong>按 E 看马维尔的 1865 年沙龙照片；数字点非原作展位</strong>':'<small>69 展区 · 第三处数字学习点</small><strong>向上转身，按 E 阅读；原作展位未知</strong>';
  else if(nearRoom69SoitouxNote())$('nearby').innerHTML=player.facing==='up'?'<small>69 展区 · 索伊图《共和国》，a／b 分配待核</small><strong>按 E 看馆方图像；数字点非原作展位</strong>':'<small>69 展区 · 1848 年政治形象线索</small><strong>向上转身，按 E 阅读；展柜位置未知</strong>';
  else if(r==='69a'&&player.x>770)$('nearby').innerHTML='<small>69a → 69b · 夏季导览图画为连续空间</small><strong>向右步行；秋季展览是否设隔断待核</strong>';
  else if(r==='69b'&&player.x<110)$('nearby').innerHTML='<small>69b → 69a · 夏季导览图画为连续空间</small><strong>向左步行；秋季展览是否设隔断待核</strong>';
  else if(middleEastNext[r]&&player.x>770)$('nearby').innerHTML=`<small>${r} → ${middleEastNext[r]} 厅 · 导览图有绕过局部隔墙的通行带</small><strong>向右步行；${r==='68'?'秋季展览开口与坐标待核':'开口坐标与当日通行待核'}</strong>`;
  else if(middleEastPrev[r]&&player.x<110)$('nearby').innerHTML=`<small>${r} → ${middleEastPrev[r]} 厅 · 导览图有绕过局部隔墙的通行带</small><strong>向左步行；${r==='69a'?'秋季展览开口与坐标待核':'开口坐标与当日通行待核'}</strong>`;
  else if(middleSouthInnerNext[r]&&player.x>770&&player.facing==='right')$('nearby').innerHTML=`<small>${r} → ${middleSouthInnerNext[r]} 厅 · 夏季导览图中的隔墙缺口</small><strong>向右步行；秋季布展后的通行与坐标待核</strong>`;
  else if(middleSouthInnerPrev[r]&&player.x<110&&player.facing==='left')$('nearby').innerHTML=`<small>${r} → ${middleSouthInnerPrev[r]} 厅 · 夏季导览图中的隔墙缺口</small><strong>向左步行；秋季布展后的通行与坐标待核</strong>`;
  else if(nearMiddleNote())$('nearby').innerHTML=player.facing==='up'?`<small>${r} 厅 · ${nearMiddleNote().id==='cormonCain1880'?'馆方 11/05 标 55 厅，墙位待核':nearMiddleNote().locationScope==='collection'?'历史馆藏，原作未展出':nearMiddleNote().locationScope==='programContext'?'整展学习入口，非本厅实物位置':'数字导览，陈列位置待核'}</small><strong>按 E 阅读《${nearMiddleNote().title}》</strong>`:`<small>${r} 厅 · ${nearMiddleNote().locationScope==='programContext'?'整展学习入口':nearMiddleNote().locationScope==='collection'?'历史馆藏导览':'数字导览'}</small><strong>向上转身，按 E 阅读</strong>`;
  else if(middleSouthInner[r])$('nearby').innerHTML=`<small>${r} 厅 · 外侧展厅，开口位置示意</small><strong>↑ 返回 ${middleSouthInner[r]} 厅${middleSouthOuterPrev[r]?`；← ${middleSouthOuterPrev[r]} 厅`:''}${middleSouthOuterNext[r]?`；→ ${middleSouthOuterNext[r]} 厅`:''}</strong>`;
  else if((middleSouthPortals.some(({number})=>number===r)||middleSouthInner[r])&&!middleWingNotes[r])$('nearby').innerHTML=`<small>${r} 厅 · 当季代表作品待复核</small><strong>可原路返回；不要把旧陈列当作现场</strong>`;
  else if(r==='69a')$('nearby').innerHTML=nearMiddleNote()?(player.facing==='up'?`<small>69a · ${programPhase(evidence.programs.bartholdiRoom69)==='ended'?'历史专题':'展期内'}路线学习点，非现场设施</small><strong>按 E 获取寻找底层《自由》的线索</strong>`:'<small>69a · 69 厅分界待核</small><strong>向上转身，按 E 阅读路线线索</strong>'):'<small>69a · 69 厅分界与陈列待核</small><strong>走近路线学习点；沿原门返回连接带</strong>';
  else if(['62','63','64','66'].includes(r))$('nearby').innerHTML=`<small>${r} 区 · 馆方图标注新艺术主题</small><strong>当季作品未核实；沿原门返回连接带</strong>`;
  else if(middleWingNotes[r])$('nearby').innerHTML=`<small>${r} 厅 · ${r==='55'?'《该隐》馆方 11/05 标 55 厅，墙位待核':middleWingNotes[r].locationScope==='collection'?'历史馆藏主题，原作未展出':middleWingNotes[r].locationScope==='programContext'?'《J’AI VU》整展学习入口；具体装置待核':'作品厅号经馆方确认'}</small><strong>走近数字导览；沿原门返回连接带</strong>`;
  else if(other)$('nearby').innerHTML=`<small>再转向这处数字导览点</small><strong>${other.title}</strong>`;
  else if(r==='36'&&firstPortrait&&!portraitCompared)$('nearby').innerHTML=`<small>同一画家，相隔两年</small><strong>在厅内寻找《${portraits[firstPortrait==='self1887'?'self1889':'self1887']}》数字导览点，走近后转向它</strong>`;
  else if(atExit)$('nearby').innerHTML='<small>五层尽头 · 转角关系据馆方图</small><strong>继续向右进入 Café Campana 一带</strong>';
  else if(r==='36')$('nearby').innerHTML=`<small>36 厅 · ${catalog.length} 处数字导览点；《星夜》《午休》原作未展出</small><strong>走近导览点，面向它再按 E</strong>`;
  else if(nearRoom37RenoirNote())$('nearby').innerHTML=player.facing==='up'?'<small>37 厅 · 雷诺阿法文页列本厅；墙位待核</small><strong>按 E 阅读《手持玫瑰的加布里埃尔》</strong>':'<small>37 厅 · 数字导览，非现场设施</small><strong>向上转身，按 E 阅读雷诺阿</strong>';
  else if(nearRoom37MorisotNote())$('nearby').innerHTML=player.facing==='up'?'<small>37 厅 · 馆方作品页列莫里索；墙位待核</small><strong>按 E 阅读《绣球花》，再与德加比较</strong>':'<small>37 厅 · 数字导览，非现场设施</small><strong>向上转身，按 E 阅读莫里索</strong>';
  else if(nearRoom37Note())$('nearby').innerHTML=player.facing==='up'?'<small>37 厅 · 馆方作品页列德加；夏季图将本区归为新印象派</small><strong>按 E 阅读《蓝衣舞者》数字导览，墙位未知</strong>':'<small>37 厅 · 馆方资料主题冲突</small><strong>向上转身，按 E 阅读数字导览</strong>';
  else if(r==='37')$('nearby').innerHTML='<small>37 厅 · 夏季图与现行作品页主题冲突</small><strong>走近三处数字导览；当季整体陈列与墙位待核</strong>';
  else if(atClock)$('nearby').innerHTML=player.facing==='up'?'<small>Café Campana · 面向钟窗</small><strong>按 E 阅读钟窗与车站建筑</strong>':'<small>Café Campana · 钟窗就在眼前</small><strong>向上转身，再按 E 阅读</strong>';
  else if(r==='cafe'&&Math.abs(player.x-2580)<65)$('nearby').innerHTML='<small>Café Campana 旁 · 室外露台入口示意</small><strong>向上进入露台；只在夏季及天气允许时现实开放，门位待核</strong>';
  else if(r==='cafe'&&Math.abs(player.x-CAFE_CACHIN_PORTAL_X)<70)$('nearby').innerHTML='<small>Café Campana · 通往卡尚画廊的入口短段</small><strong>向下走过示意接点；真实门位待核</strong>';
  else if(r==='cafe')$('nearby').innerHTML='<small>五层 · Café Campana 一带</small><strong>向右走到钟窗旁的连接口，再向下进入卡尚画廊；露台在外侧</strong>';
  else if(player.zone==='wing'&&player.x<125)$('nearby').innerHTML='<small>卡尚画廊入口短段 · 咖啡厅在上方</small><strong>向上沿原路返回 Café Campana；接点坐标示意</strong>';
  else if(player.zone==='wing'&&player.x>WING_W-105)$('nearby').innerHTML='<small>五层卡尚画廊尽头 · 馆方图将 C 标在 47 厅外侧</small><strong>向右走到 C；游戏接点和跨层通路待核</strong>';
  else if(player.zone==='wing'&&Math.abs(player.x-1050)<65)$('nearby').innerHTML='<small>D 电梯交通区 · 五层入口示意</small><strong>朝上走进交通区，再走近电梯；真实门位待核</strong>';
  else if(nearCachinCrossView())$('nearby').innerHTML=player.facing==='up'?'<small>卡尚画廊 · 两侧厅序观察点（站位示意）</small><strong>按 E 观察相对的 39／38、40／41 厅</strong>':'<small>卡尚画廊 · 路线观察</small><strong>向上转身，再看两侧展厅</strong>';
  else if(nearCachinTurn())$('nearby').innerHTML=player.x>CACHIN_BEND_X?'<small>卡尚画廊 · 平面折角</small><strong>向下沿折角步行段返回 38–41 厅；接点坐标示意</strong>':player.facing==='up'?'<small>卡尚画廊 · 平面折角观察点</small><strong>按 E 对照馆方图，再继续向上走入 42–47 厅长廊</strong>':'<small>卡尚画廊 · 像素平视展开</small><strong>向上转身，查看导览图并沿折角前进</strong>';
  else if(atWingDoor){const portals=wingPortals.filter(p=>Math.abs(player.x-p.x)<wingPortalRadius(p));$('nearby').innerHTML=`<small>卡尚画廊 · ${portals.map(p=>p.number).join('／')} 厅${portals.some(p=>cachinOpenBays.includes(p.number))?'敞开展段':'入口'}，位置示意</small><strong>${portals.map(p=>`${p.side==='up'?'↑':'↓'} ${p.number} 厅`).join('；')}</strong>`}
  else if(r==='39'&&player.x>770)$('nearby').innerHTML='<small>39 → 40 厅 · 夏季图示连通</small><strong>向右步行；现时开口与通行状态待核</strong>';
  else if(r==='40'&&player.x<110)$('nearby').innerHTML='<small>40 → 39 厅 · 夏季图示连通</small><strong>向左步行；现时开口与通行状态待核</strong>';
  else if(nearRoom39SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>39 厅 · 第二处数字导览，非现场设施</small><strong>按 E 看吕斯如何让集体劳动成为画面主角</strong>':'<small>39 厅 · 墙位未核</small><strong>向上转身，按 E 阅读劳动图像</strong>';
  else if(atRoom39Note)$('nearby').innerHTML=player.facing==='up'?'<small>39 厅 · 数字导览，非现场设施</small><strong>按 E 看西涅克如何把肖像变为色彩设计</strong>':'<small>39 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(nearRoom40SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>40 厅 · 第二处数字导览，非现场设施</small><strong>按 E 看塞尔默斯海姆－德格朗日如何用色点画静物</strong>':'<small>40 厅 · 墙位未核</small><strong>向上转身，按 E 打开静物画导览</strong>';
  else if(nearRoom40ThirdNote())$('nearby').innerHTML=player.facing==='right'?'<small>40 厅 · 第三处侧向数字图像台，非现场设施</small><strong>按 E 看《E. M. 先生肖像》</strong>':'<small>40 厅 · 肖像原作墙位未核</small><strong>向右转身，按 E 打开肖像导览</strong>';
  else if(atRoom40Note)$('nearby').innerHTML=player.facing==='up'?'<small>40 厅 · 数字导览，非现场设施</small><strong>按 E 看克罗斯如何把风景化为颜色节奏</strong>':'<small>40 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(nearRoom41SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>41 厅 · 第二张在线图稿，非现场设施</small><strong>按 E 比较文字与明暗；展柜位置待核</strong>':'<small>41 厅 · 同组图稿</small><strong>向上转身，按 E 阅读第二张图稿</strong>';
  else if(atRoom41Note)$('nearby').innerHTML=player.facing==='up'?`<small>41 厅 · ${exhibitionExpired(room41Note)?'历史陈列导览':'2026–27 当季陈列'}</small><strong>按 E 看德尼怎样把图稿变成书页</strong>`:'<small>41 厅 · 纸本作品墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='41')$('nearby').innerHTML=exhibitionExpired(room41Note)?'<small>41 厅 · 陈列资料已过期</small><strong>本厅当前内容待重新核对；可阅读历史导览</strong>':'<small>41 厅 · 陈列至 2027-01-10</small><strong>走近数字导览；沿示意门洞返回连接带</strong>';
  else if(nearRoom42Note())$('nearby').innerHTML=player.facing==='up'?'<small>42 厅 · 档案学习站，原作未展出</small><strong>按 E 看西涅克纸本；本厅陈列仍待核</strong>':'<small>42 厅 · 非现场设施</small><strong>向上转身，按 E 阅读馆藏档案</strong>';
  else if(r==='42')$('nearby').innerHTML='<small>42 厅 · 当季展品与门位待核</small><strong>走近档案学习站；沿示意门洞返回连接带</strong>';
  else if(atRoom43Note)$('nearby').innerHTML=player.facing==='up'?'<small>43 厅 · 阿旺桥派主题导览</small><strong>按 E 看塞吕西耶如何用颜色改变风景</strong>':'<small>43 厅 · 作品厅号未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='43')$('nearby').innerHTML='<small>43 厅 · 阿旺桥派</small><strong>数字导览作品只确认在卡尚画廊；墙位待核</strong>';
  else if(atRoom44Note)$('nearby').innerHTML=player.facing==='up'?'<small>44 厅 · 塔希提主题导览</small><strong>按 E 看高更《白马》的颜色与想象</strong>':'<small>44 厅 · 作品当季厅号未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='44')$('nearby').innerHTML='<small>44 厅 · 高更在塔希提</small><strong>数字导览作品只确认在卡尚画廊；墙位待核</strong>';
  else if(atRoom45Note)$('nearby').innerHTML=player.facing==='up'?'<small>45 厅 · 雷东主题导览</small><strong>按 E 看花卉饰带怎样占据一面墙</strong>':'<small>45 厅 · 作品厅号未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='45')$('nearby').innerHTML='<small>45 厅 · 雷东与纳比派</small><strong>数字导览作品只确认在卡尚画廊；墙位待核</strong>';
  else if(nearRoom46ZolaNote())$('nearby').innerHTML=player.facing==='up'?'<small>46 厅 · 左拉剪影数字档案</small><strong>按 E 比较两种左拉肖像；原作只标 46／47 厅范围</strong>':'<small>46 厅 · 非现场图像台</small><strong>向上转身，按 E 看左拉剪影</strong>';
  else if(nearRoom46SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>46 厅 · 黑猫剪影数字导览</small><strong>按 E 看萨利斯；原作仅标 46／47 厅范围</strong>':'<small>46 厅 · 两厅范围作品</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(atRoom46Note)$('nearby').innerHTML=player.facing==='up'?'<small>46 厅 · 黑猫历史主题</small><strong>按 E 看一张不在展厅的历史照片</strong>':'<small>46 厅 · 照片当前未展出</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(nearRoom47SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>47 厅 · 第二处数字档案</small><strong>按 E 看骑马剪影，再回望鼓手阵列；展柜待核</strong>':'<small>47 厅 · 46／47 两厅范围作品</small><strong>向上转身，按 E 阅读骑马剪影</strong>';
  else if(atRoom47Note)$('nearby').innerHTML=player.facing==='up'?'<small>47 厅 · 电影与影像的前史</small><strong>按 E 阅读两厅范围的锌制剪影</strong>':'<small>47 厅 · 数字导览</small><strong>向上转身，按 E 阅读</strong>';
  else if(r==='47')$('nearby').innerHTML='<small>47 厅 · 电影（1895–1914）</small><strong>走近两处数字导览；作品只标 46／47 厅范围，展柜待核</strong>';
  else if(r==='46')$('nearby').innerHTML='<small>46 厅 · 黑猫歌舞厅</small><strong>走到三处数字导览：照片原作未展出，剪影只确认 46／47 厅范围</strong>';
  else if(r==='40')$('nearby').innerHTML='<small>40 厅 · 新印象派</small><strong>走近数字导览；沿示意门洞返回连接带</strong>';
  else if(r==='39')$('nearby').innerHTML='<small>39 厅 · 新印象派</small><strong>走近数字导览；向下经示意门洞返回连接带</strong>';
  else if(atRoom38ThirdNote)$('nearby').innerHTML=player.facing==='left'?'<small>38 厅 · 《克罗斯夫人肖像》数字图像</small><strong>按 E 阅读；原作墙位未核</strong>':'<small>38 厅 · 全身肖像数字导览</small><strong>向左转身，按 E 阅读</strong>';
  else if(atRoom38SecondNote)$('nearby').innerHTML=player.facing==='right'?'<small>38 厅 · 侧向数字图像站，非现场墙位</small><strong>按 E 看《马戏团》的舞台与看台</strong>':'<small>38 厅 · 两幅修拉作品</small><strong>向右转身，按 E 打开《马戏团》</strong>';
  else if(atRoom38Note)$('nearby').innerHTML=player.facing==='up'?'<small>38 厅 · 数字导览，非现场设施</small><strong>按 E 看修拉如何用色点塑造人物</strong>':'<small>38 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='38')$('nearby').innerHTML='<small>38 厅 · 新印象派</small><strong>走到三处数字图像点；作品厅号已核，相对挂位待核</strong>';
  else if(r==='passage'||r==='cachin')$('nearby').innerHTML='<small>两翼连接带 · 门位示意</small><strong>沿通道寻找 38–47 厅</strong>';
  else if(nearRoom28Clock())$('nearby').innerHTML=player.facing==='up'?'<small>28 厅 · 车站钟窗建筑导览</small><strong>按 E 读懂旧车站的钟与今天的展厅</strong>':'<small>28 厅 · 钟窗观察点，站位示意</small><strong>向上转身，按 E 读建筑故事</strong>';
  else if(nearRoom28Shop())$('nearby').innerHTML='<small>28 厅入口一带 · 五层纪念品柜台</small><strong>馆方确认柜台面对塞纳侧大钟；眼前位置与外观是示意。向右继续走进印象派展厅。</strong>';
  else if(nearRoom28Bench())$('nearby').innerHTML=player.facing==='down'?'<small>28 厅 · 馆方确认的钟厅充电服务</small><strong>按 E 了解长凳旁插座；眼前座椅位置为示意</strong>':'<small>28 厅 · 休息与充电</small><strong>向下转身，按 E 了解馆方服务</strong>';
  else if(atRoom28Note)$('nearby').innerHTML=player.facing==='up'?'<small>28 厅 · 钟厅数字导览</small><strong>按 E 看一幅关于艺术评审的画</strong>':'<small>28 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='28')$('nearby').innerHTML='<small>28 厅 · 钟厅</small><strong>观察钟窗与休息区，再向右走到 29 厅</strong>';
  else if(atRoom29Note)$('nearby').innerHTML=player.facing==='up'?'<small>29 厅 · 数字导览，非现场设施</small><strong>按 E 看莫奈如何让罂粟花带你走进画面</strong>':'<small>29 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(nearRoom29SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>29 厅 ·《喜鹊》，厅号见馆方现行档案</small><strong>按 E 看雪景下被修改的构图</strong>':'<small>29 厅 · 第二处数字导览</small><strong>向上转身，按 E 阅读；图像挂位为示意</strong>';
  else if(nearRoom29GardenNote())$('nearby').innerHTML=player.facing==='left'?'<small>29 厅 ·《花园中的女人们》数字图像台</small><strong>按 E 看莫奈怎样画户外的大画幅</strong>':'<small>29 厅 · 左侧数字图像台，非真实墙位</small><strong>向左转身，按 E 阅读</strong>';
  else if(r==='29')$('nearby').innerHTML='<small>29 厅 · 莫奈专题路线范围</small><strong>向右步行至 35 厅，寻找不同的笔触问题；当季专题未公布逐件画位</strong>';
  else if(nearRoom30RegattaNote())$('nearby').innerHTML=player.facing==='up'?'<small>30 厅 ·《阿让特伊的帆船比赛》数字图像台</small><strong>按 E 比较同厅两种河景</strong>':'<small>30 厅 · 第二处数字导览，非真实墙位</small><strong>向上转身，按 E 阅读</strong>';
  else if(atRoom30Note)$('nearby').innerHTML=player.facing==='up'?'<small>30 厅 · 数字导览，非现场设施</small><strong>按 E 看莫奈如何安排河湾与桥梁</strong>':'<small>30 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='30')$('nearby').innerHTML='<small>30 厅 · 印象派</small><strong>走近两处莫奈导览，比较桥和帆船；左右两边继续找相邻展厅</strong>';
  else if(nearRoom31BoatNote())$('nearby').innerHTML=player.facing==='up'?'<small>31 厅 · 卡耶博特《划船》数字图像台</small><strong>按 E 看取景怎样让你坐进船中</strong>':'<small>31 厅 · 第三处数字导览，原作墙位待核</small><strong>向上转身，按 E 阅读</strong>';
  else if(nearRoom31DanceNote())$('nearby').innerHTML=player.facing==='up'?'<small>31 厅 ·《舞蹈课》数字图像台</small><strong>按 E 看舞者的训练与等待</strong>':'<small>31 厅 · 第二处数字导览，原作墙位待核</small><strong>向上转身，按 E 阅读</strong>';
  else if(atRoom31Note)$('nearby').innerHTML=player.facing==='up'?'<small>31 厅 ·《咖啡馆里》数字图像台</small><strong>按 E 看德加怎样安排现代城市的孤独</strong>':'<small>31 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='31')$('nearby').innerHTML='<small>31 厅 · 印象派</small><strong>步行看三处数字导览，比较同船、邻桌与舞蹈教室；向右继续到 32 厅</strong>';
  else if(atRoom32Note)$('nearby').innerHTML=player.facing==='up'?'<small>32 厅 · 数字导览，非现场设施</small><strong>按 E 看莫奈如何画桥与倒影</strong>':'<small>32 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(nearRoom32SecondNote())$('nearby').innerHTML=player.facing==='up'?'<small>32 厅 · 吉约曼，厅号见馆方现行档案</small><strong>按 E 看雪中的城市；2025 年旧路线图曾标 42 厅</strong>':'<small>32 厅 · 第二处数字导览</small><strong>向上转身，按 E 阅读；图像挂位为示意</strong>';
  else if(nearRoom32ThirdNote())$('nearby').innerHTML=player.facing==='up'?'<small>32 厅 · 莫奈《卡米耶临终》，馆方 10/21 厅号</small><strong>按 E 看这幅画与死亡肖像传统</strong>':'<small>32 厅 · 第三处数字图像台，原作墙位待核</small><strong>向上转身，按 E 阅读</strong>';
  else if(r==='32')$('nearby').innerHTML='<small>32 厅 · 印象派</small><strong>走近数字导览；向右继续到 33 厅，露台不从本厅直达</strong>';
  else if(r==='cafeWest')$('nearby').innerHTML=`<small>露台西端咖啡点 · 陈设示意</small><strong>沿地面下箭头返回室外露台；${terraceSeasonCue()}</strong>`;
  else if(r==='terrace5')$('nearby').innerHTML=`<small>五层室外露台 · 季节性数字场景</small><strong>沿外侧向左找咖啡点，向右返回 Café Campana；${terraceSeasonCue()}</strong>`;
  else if(nearRoom33FelixNote())$('nearby').innerHTML=player.facing==='up'?'<small>33 厅 · 馆方位置字段曾变化，数字学习点</small><strong>按 E 看汤盆设计图，再步行到玛丽的习作</strong>':'<small>33 厅 · 汤盆设计图数字档案</small><strong>向上转身，按 E 阅读；现场展位待核</strong>';
  else if(atRoom33Note){const note=activeRoom33Note();$('nearby').innerHTML=player.facing==='up'?`<small>33 厅 · ${zoneDatePhase(note)==='upcoming'?'尚未开展的数字预览':exhibitionExpired(note)?'历史数字导览':note===room33NextNote?'馆方公布的维亚尔展期':'2026 当季陈列'}</small><strong>按 E 看${note.artist}《${note.title}》</strong>`:'<small>33 厅 · 作品墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>'}
  else if(r==='33')$('nearby').innerHTML=activeRoom33Note()===room33NextNote?`<small>33 厅 · ${exhibitionExpired(room33NextNote)?'维亚尔展期已结束':'馆方公布的维亚尔展期中'}</small><strong>作品墙位与现场陈列待核；向上靠近数字导览，或向右继续到 34 厅</strong>`:zoneDatePhase(room33Note)==='upcoming'?'<small>33 厅 · 布拉克蒙专题尚未开展</small><strong>当前陈列待核；数字图像只是展讯预览</strong>':exhibitionExpired(room33Note)?'<small>33 厅 · 12 月 7–14 日厅况待核</small><strong>布拉克蒙资料仅供历史阅读；下一档维亚尔尚未开始</strong>':'<small>33 厅 · 布拉克蒙陈列至 2026-12-06</small><strong>莫奈专题范围跨 29–35 厅，不代表本厅的画是莫奈；向右继续走到 34 厅</strong>';
  else if(nearRoom34RightUmbrellaNote())$('nearby').innerHTML=player.facing==='up'?'<small>34 厅 · 莫奈右转人物，数字图像</small><strong>按 E 阅读，再走向另一幅撑伞人物</strong>':'<small>34 厅 · 原作墙位未知</small><strong>向上转身，按 E 观察绿色伞面与蓝色围巾</strong>';
  else if(atRoom34Note)$('nearby').innerHTML=player.facing==='up'?'<small>34 厅 · 莫奈左转人物，数字图像</small><strong>按 E 看莫奈如何把人物放进风和光里</strong>':'<small>34 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else if(r==='34')$('nearby').innerHTML='<small>34 厅 · 印象派</small><strong>走近两处撑伞人物数字导览；向右是 35 厅</strong>';
  else if(nearRoom35MonetNote())$('nearby').innerHTML=player.facing==='up'?'<small>35 厅 · 莫奈《迪耶普悬崖》数字图像</small><strong>按 E 阅读；馆方确认厅号，原作墙位未知</strong>':'<small>35 厅 · 莫奈数字图像点</small><strong>向上转身，按 E 看悬崖与海面的边缘</strong>';
  else if(nearRoom35CathedralNote())$('nearby').innerHTML=player.facing==='up'?'<small>35 厅 · 莫奈《鲁昂大教堂》数字图像</small><strong>按 E 阅读，再步行比较同厅的海岸画</strong>':'<small>35 厅 · 数字图像台，原作墙位未知</small><strong>向上转身，按 E 看石面上的光</strong>';
  else if(atRoom35Note)$('nearby').innerHTML=player.facing==='up'?'<small>35 厅 · 雷诺阿数字导览，非现场设施</small><strong>按 E 阅读一件馆方标注本厅的作品</strong>':'<small>35 厅 · 墙位未核</small><strong>向上转身，按 E 打开数字导览</strong>';
  else $('nearby').innerHTML='<small>沿门洞继续向右</small><strong>先读 35 厅数字导览，再走进梵高的 36 厅</strong>';
}
function sceneViewportWorldWidth(){return scene.clientWidth/Math.max(.01,scene.clientHeight/H)}
function positionWorld(worldWidth){
  const continuous=window.ORSAY_CONTINUOUS_ROOMS?.preparePosition(worldWidth);
  if(continuous)return continuous;
  const scale=Math.max(.01,scene.clientHeight/H),viewport=scene.clientWidth/scale;
  camera=Math.max(0,Math.min(worldWidth-viewport,player.x-viewport*.43));
  const center=Math.max(0,(viewport-worldWidth)/2);
  canvas.style.transform=`scale(${scale})`;
  canvas.style.left=`${(center-camera)*scale}px`;
  canvas.style.clipPath=`inset(0 ${W-worldWidth}px 0 0)`;
  return {center,scale};
}
const walkOverlays=['viewerShade','journalShade','atlasShade','mapShade','collectionShade'];
function tick(t){
  let dt=Math.min((t-last)/1000||0,.05);last=t;
  if(window.ORSAY_TIME?.paused()||window.ORSAY_ALBUM?.paused()||window.ORSAY_AMBIENCE?.paused()){keys.clear();requestAnimationFrame(tick);return}
  window.ORSAY_AMBIENCE?.tick(t);
  if(pendingVisitResume){keys.clear();positionWorld(navigationSceneWidth());document.querySelectorAll('.hotspot').forEach(n=>n.hidden=true);draw(t);requestAnimationFrame(tick);return}
  if(walkOverlays.some(id=>$(id).classList.contains('open'))){
    keys.clear();requestAnimationFrame(tick);return;
  }
  const motion=walkPad.motion(keys,235*walkSpeed*dt);
  let step=motion.step;
  if(stairWalk){
    const horizontal=motion.x,vertical=-motion.y;
    const reverseBridge=stairWalk.kind==='bridge'&&stairWalk.from==='rodin';
    // The vertical input that crossed the threshold keeps advancing on this flight.
    const direction=window.ORSAY_GUIDE?.moving?1:(reverseBridge?-horizontal:horizontal)||(stairWalk.enteredDown?-vertical:vertical);
    if(direction){stairWalk.progress=Math.max(0,Math.min(1,stairWalk.progress+direction*step/(stairWalk.kind==='tower'?1320:stairWalk.kind==='bridge'?900:660)));player.facing=(reverseBridge?-direction:direction)>0?'right':'left'}
    const up=stairWalk.kind==='bridge'?stairWalk.from==='rodin':Number(floorNumber(stairWalk.to))>Number(floorNumber(stairWalk.from));
    const bridgePosition=reverseBridge?1-stairWalk.progress:stairWalk.progress;
    player.x=120+bridgePosition*620;player.y=stairWalk.kind==='bridge'?204+165*bridgePosition:(up?392:204)+(up?-165:165)*stairWalk.progress;
    if(stairWalk.progress>=1||stairWalk.progress===0&&direction<0){const arrived=stairWalk.progress>=1,cafe=stairWalk.kind==='cafe',cCore=stairWalk.kind==='c-core',tower=stairWalk.kind==='tower',bridge=stairWalk.kind==='bridge';player.zone=arrived?stairWalk.to:stairWalk.from;player.x=bridge?(player.zone==='rodin'?54:SIDE_W-56):cafe?(player.zone==='groundAisle'?GROUND_CAFE_PORTAL_X:180):cCore?(player.zone==='coreC0'?SIDE_W-56:500):tower?710:715;player.y=390;stairWalk=null;keys.clear();lastRoom='';lastNearby='';updateMapPlayer();notify(arrived?bridge?'已走过楼梯连桥。':`已步行抵达 ${cafe?'Café de la Gare':cCore?'C 交通点':tower?'T 塔楼':'F 交通核'} ${floorNumber(player.zone)} 层。`:'已返回原处。')}
    positionWorld(SIDE_W);
    draw(t);setRoomUI();recordWalkedZone();requestAnimationFrame(tick);return;
  }
  if(cachinBendWalk){
    const direction=window.ORSAY_GUIDE?.moving?window.ORSAY_GUIDE.bendDirection:-motion.y;
    if(direction){cachinBendWalk.progress=Math.max(0,Math.min(1,cachinBendWalk.progress+direction*step/470));player.facing=direction>0?'up':'down'}
    player.x=450;player.y=440-85*cachinBendWalk.progress;
    if(cachinBendWalk.progress===1&&direction>0||cachinBendWalk.progress===0&&direction<0){const reachedLong=cachinBendWalk.progress===1;cachinBendWalk=null;player.x=reachedLong?CACHIN_BEND_X+55:CACHIN_BEND_X-55;player.y=390;keys.clear();lastRoom='';lastNearby=''}
    updateMapPlayer();const bendWidth=cachinBendWalk?SIDE_W:WING_W;positionWorld(bendWidth);
    draw(t);setRoomUI();recordWalkedZone();requestAnimationFrame(tick);return;
  }
  const wasRiding=!!liftRide;
  if(liftRide)advanceLift(dt);
  let vx=wasRiding?0:motion.x,vy=wasRiding?0:motion.y;
  if(!wasRiding&&window.ORSAY_GUIDE?.moving){
    const motion=window.ORSAY_GUIDE.advance(dt);
    if(motion){vx=motion.vx;vy=motion.vy;step=Math.min(step,motion.remaining)}
  }
  if(vx&&vy){vx*=.707;vy*=.707}
  if(vy)player.facing=vy<0?'up':'down';else if(vx)player.facing=vx<0?'left':'right';
  const nx=player.x+vx*step;
  if(player.zone==='main'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='west';player.x=westWidth()-56+(nx-54);lastRoom='';lastNearby=''}
  else if(player.zone==='west28'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='core5';player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(player.zone==='core5'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='west28';player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(player.zone==='core2'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){stairWalk={from:'core2',to:'rodin',progress:0,kind:'bridge'};player.x=120;player.y=204;lastRoom='';lastNearby=''}
  else if((player.zone==='core3'||player.zone==='core4')&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=player.zone==='core3'?'pav3':'pav4';player.x=54;lastRoom='';lastNearby=''}
  else if((player.zone==='pav3'||player.zone==='pav4')&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=player.zone==='pav3'?'core3':'core4';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='rodin'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){stairWalk={from:'rodin',to:'core2',progress:0,kind:'bridge'};player.x=740;player.y=369;lastRoom='';lastNearby=''}
  else if(player.zone==='terrace1870'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='rodin';player.x=1250;westSouthTerraceStage=0;lastRoom='';lastNearby=''}
  else if(player.zone==='terrace1870'&&vx>0&&nx>WING_W-56&&player.y>=350&&player.y<=455){player.zone='middleSouthWing';player.x=WING_W-56;if(westSouthTerraceStage===1){westSouthTerraceWalked=true;renderJournal()}westSouthTerraceStage=0;keys.clear();lastRoom='';lastNearby=''}
  else if(player.zone==='rodin'&&vx>0&&nx>RODIN_W-56&&player.y>=350&&player.y<=455){player.zone='room67';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='room67'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='rodin';player.x=RODIN_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='core2'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='westMiddleWing';player.x=WING_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='core0'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='groundAisle';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='groundAisle'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='core0';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='groundAisle'&&vx>0&&nx>W-56&&player.y>=350&&player.y<=455){player.zone='groundEntrance';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='coreC0'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){stairWalk={from:'coreC0',to:'coreC2',progress:0,kind:'c-core'};player.x=120;player.y=392;lastRoom='';lastNearby=''}
  else if(player.zone==='coreC2'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='medalBridge';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='coreC2'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='middleWing';player.x=MIDDLE_W-56;keys.clear();player.facing='left';lastRoom='';lastNearby=''}
  else if(player.zone==='groundEntrance'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='groundAisle';player.x=W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='groundEntrance'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='lille1';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='lille1'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='groundEntrance';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='lille1'&&vx>0&&nx>W-56&&player.y>=350&&player.y<=455){player.zone='lille2';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='lille2'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='lille1';player.x=W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='middleSouthWing'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='feteHall';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='feteHall'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='middleSouthWing';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='middleSouthWing'&&vx>0&&nx>WING_W-56&&player.y>=350&&player.y<=455){player.zone='terrace1870';player.x=WING_W-56;keys.clear();lastRoom='';lastNearby=''}
  else if(player.zone==='westMiddleWing'&&vx>0&&nx>WING_W-56&&player.y>=350&&player.y<=455){player.zone='core2';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='westMiddleWing'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='terrace1870';player.x=SEINE_TERRACE_WEST_JUNCTION_X;player.y=390;westSouthTerraceStage=1;lastRoom='';lastNearby=''}
  else if(player.zone==='room67'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='middleWing';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='middleWing'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='room67';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='middleWing'&&vx>0&&nx>MIDDLE_W-56&&player.y>=350&&player.y<=455){player.zone='coreC2';player.x=SIDE_W-56;keys.clear();player.facing='left';lastRoom='';lastNearby=''}
  else if(player.zone==='medalBridge'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='coreC2';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='coreD2'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='museumRestaurant';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='museumRestaurant'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='coreD2';player.x=SIDE_W-56;lastRoom='';lastNearby=''}
  else if(player.zone==='room39'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='room40';player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(player.zone==='room40'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='room39';player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(cachinBayNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){const from=room(),to=cachinBayNext[from];player.zone=`room${to}`;player.x=54+(nx-(SIDE_W-56));recordCachinBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(cachinBayPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){const from=room(),to=cachinBayPrev[from];player.zone=`room${to}`;player.x=SIDE_W-56+(nx-54);recordCachinBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(player.zone==='room69a'&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone='room69b';player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(player.zone==='room69b'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='room69a';player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(middleEastNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=`room${middleEastNext[room()]}`;player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(middleEastPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=`room${middleEastPrev[room()]}`;player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(middleSouthInnerNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=`room${middleSouthInnerNext[room()]}`;player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(middleSouthInnerPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=`room${middleSouthInnerPrev[room()]}`;player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(lilleInnerBayNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=`room${lilleInnerBayNext[room()]}`;player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(lilleInnerBayPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=`room${lilleInnerBayPrev[room()]}`;player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(groundRealismNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){const from=room(),to=groundRealismNext[from];player.zone=`room${to}`;player.x=54+(nx-(SIDE_W-56));recordGroundRealismBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(groundRealismPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){const from=room(),to=groundRealismPrev[from];player.zone=`room${to}`;player.x=SIDE_W-56+(nx-54);recordGroundRealismBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(groundClassicNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){const from=room(),to=groundClassicNext[from];player.zone=`room${to}`;player.x=54+(nx-(SIDE_W-56));recordGroundClassicBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(groundClassicPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){const from=room(),to=groundClassicPrev[from];player.zone=`room${to}`;player.x=SIDE_W-56+(nx-54);recordGroundClassicBayCrossing(from,to);lastRoom='';lastNearby=''}
  else if(middleSouthOuterNext[room()]&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=`room${middleSouthOuterNext[room()]}`;player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if(middleSouthOuterPrev[room()]&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=`room${middleSouthOuterPrev[room()]}`;player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if((westMiddleInnerNext[room()]||westMiddleOuterNext[room()])&&vx>0&&nx>SIDE_W-56&&player.y>=350&&player.y<=455){player.zone=`room${westMiddleInnerNext[room()]||westMiddleOuterNext[room()]}`;player.x=54+(nx-(SIDE_W-56));lastRoom='';lastNearby=''}
  else if((westMiddleInnerPrev[room()]||westMiddleOuterPrev[room()])&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone=`room${westMiddleInnerPrev[room()]||westMiddleOuterPrev[room()]}`;player.x=SIDE_W-56+(nx-54);lastRoom='';lastNearby=''}
  else if(westZones.includes(player.zone)&&vx<0&&nx<54&&player.y>=350&&player.y<=455&&room()!=='28'){player.zone=westZoneFor(String(Number(room())-1));player.x=westWidth()-56+(nx-54);lastRoom='';lastNearby=''}
  else if(westZones.includes(player.zone)&&vx>0&&nx>westWidth()-56&&player.y>=350&&player.y<=455){const next=Number(room())+1,overflow=nx-(westWidth()-56);player.zone=next===35?'main':westZoneFor(String(next));player.x=54+overflow;lastRoom='';lastNearby=''}
  else if(player.zone==='wing'&&vx>0&&player.x<=CACHIN_BEND_X&&nx>CACHIN_BEND_X){player.x=CACHIN_BEND_X}
  else if(player.zone==='wing'&&vx<0&&player.x>CACHIN_BEND_X&&nx<=CACHIN_BEND_X){}
  else if(player.zone==='wing'&&vx>0&&nx>WING_W-56&&player.y>=350&&player.y<=455){player.zone='coreC5';player.x=54;lastRoom='';lastNearby=''}
  else if(player.zone==='coreC5'&&vx<0&&nx<54&&player.y>=350&&player.y<=455){player.zone='wing';player.x=WING_W-56;lastRoom='';lastNearby=''}
  else if(vx&&canMove(nx,player.y))player.x=nx;
  if(vy){
    const ny=player.y+vy*step;
    const portal=player.zone==='wing'&&vy>0&&ny>455?wingPortals.find(p=>p.side==='down'&&Math.abs(player.x-p.x)<wingPortalRadius(p)):player.zone==='middleWing'&&vy>0&&ny>455?middlePortals.find(({x})=>Math.abs(player.x-x)<65):player.zone==='middleSouthWing'&&vy>0&&ny>455?middleSouthPortals.find(({x})=>Math.abs(player.x-x)<65):player.zone==='seine2'&&vy>0&&ny>455?seinePortals.find(({x})=>Math.abs(player.x-x)<65):player.zone==='lille2'&&vy>0&&ny>455?lille2Portals.find(p=>p.side==='down'&&Math.abs(player.x-p.x)<65):player.zone==='lille1'&&vy>0&&ny>455?lillePortals.find(p=>p.side==='down'&&Math.abs(player.x-p.x)<65):player.zone==='groundAisle'&&vy>0&&ny>455?[...groundLillePortals,...groundPortals].find(({x})=>Math.abs(player.x-x)<65):player.zone==='groundAisle'&&vy<0&&ny<350?[...groundSeinePortals,...groundOppositePortals].find(({x})=>Math.abs(player.x-x)<65):null;
    const upperWingPortal=player.zone==='wing'&&vy<0&&ny<350?wingPortals.find(p=>p.side==='up'&&Math.abs(player.x-p.x)<wingPortalRadius(p)):null;
    const upperWestPortal=player.zone==='westMiddleWing'&&vy<0&&ny<350?westMiddlePortals.find(p=>p.side==='up'&&Math.abs(player.x-p.x)<65):null;
    if(liftFloors.includes(player.zone)&&vy<0&&ny<350&&Math.abs(player.x-715)<56){enterStair(defaultStairDestination(),true)}
    else if(portal){player.zone=`room${portal.number}`;player.x=portal.naveRoomX??(portal.naveSide?700:180);player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='wing'&&vy<0&&ny<350&&player.x>=CACHIN_BEND_X-65&&player.x<=CACHIN_BEND_X){cachinBendWalk={progress:0};player.x=450;player.y=440;lastRoom='';lastNearby=''}
    else if(player.zone==='wing'&&vy>0&&ny>455&&player.x>CACHIN_BEND_X&&player.x<CACHIN_BEND_X+85){cachinBendWalk={progress:1};player.x=450;player.y=355;lastRoom='';lastNearby=''}
    else if(player.zone==='main'&&room()==='cafe'&&vy>0&&ny>455&&Math.abs(player.x-CAFE_CACHIN_PORTAL_X)<70){player.zone='wing';player.x=70;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='wing'&&vy<0&&ny<350&&player.x<125){player.zone='main';player.x=CAFE_CACHIN_PORTAL_X;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='terrace1870'&&vy<0&&ny<350&&Math.abs(player.x-SEINE_TERRACE_WEST_JUNCTION_X)<65){player.zone='westMiddleWing';player.x=54;player.y=390;westSouthTerraceStage=0;lastRoom='';lastNearby=''}
    else if(upperWingPortal){player.zone=`room${upperWingPortal.number}`;player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(upperWestPortal){player.zone=`room${upperWestPortal.number}`;player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='core2'&&vy>0&&ny>455&&Math.abs(player.x-250)<65){player.zone='pav2';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='pav2'&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.zone='core2';player.x=250;player.y=390;lastRoom='';lastNearby=''}
    else if(temporaryPortals[player.zone]&&vy<0&&ny<350&&Math.abs(player.x-temporaryPortals[player.zone].x)<65){player.zone=temporaryPortals[player.zone].zone;player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if((player.zone==='tempI'||player.zone==='tempII')&&vy>0&&ny>455&&Math.abs(player.x-180)<65){const from=player.zone==='tempI'?'seine1':'seine2';player.zone=from;player.x=temporaryPortals[from].x;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='room7'&&vy<0&&ny<350&&Math.abs(player.x-ROOM7_TEMP_I_DOOR_X)<65){player.zone='tempI';player.x=TEMP_I_ROOM7_DOOR_X;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='tempI'&&vy>0&&ny>455&&Math.abs(player.x-TEMP_I_ROOM7_DOOR_X)<65){player.zone='room7';player.x=ROOM7_TEMP_I_DOOR_X;player.y=365;lastRoom='';lastNearby=''}
    else if(wingPortals.some(p=>p.side==='down'&&player.zone===`room${p.number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<(cachinOpenBays.includes(room())?112:65)){player.x=wingPortals.find(({number})=>player.zone===`room${number}`).x;player.zone='wing';player.y=440;lastRoom='';lastNearby=''}
    else if(wingPortals.some(p=>p.side==='up'&&player.zone===`room${p.number}`)&&vy>0&&ny>455&&Math.abs(player.x-180)<(cachinOpenBays.includes(room())?112:65)){player.x=wingPortals.find(({number})=>player.zone===`room${number}`).x;player.zone='wing';player.y=365;lastRoom='';lastNearby=''}
    else if(middlePortals.some(({number})=>player.zone===`room${number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=middlePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='middleWing';player.y=440;lastRoom='';lastNearby=''}
    else if(middleSouthPortals.some(({number})=>player.zone===`room${number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=middleSouthPortals.find(({number})=>player.zone===`room${number}`).x;player.zone='middleSouthWing';player.y=440;lastRoom='';lastNearby=''}
    else if(westMiddleOuter[room()]&&vy<0&&ny<350&&Math.abs(player.x-780)<65){player.zone=`room${westMiddleOuter[room()]}`;player.x=780;player.y=390;lastRoom='';lastNearby=''}
    else if(westMiddleInner[room()]&&vy>0&&ny>455&&Math.abs(player.x-780)<65){player.zone=`room${westMiddleInner[room()]}`;player.x=780;player.y=390;lastRoom='';lastNearby=''}
    else if(westMiddlePortals.some(p=>p.side==='up'&&player.zone===`room${p.number}`)&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.x=westMiddlePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='westMiddleWing';player.y=365;lastRoom='';lastNearby=''}
    else if(groundSeinePortals.some(({number})=>player.zone===`room${number}`)&&vy>0&&ny>455&&Math.abs(player.x-700)<65){player.x=groundSeinePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='groundAisle';player.y=365;lastRoom='';lastNearby=''}
    else if(groundOppositePortals.some(({number})=>player.zone===`room${number}`)&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.x=groundOppositePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='groundAisle';player.y=365;lastRoom='';lastNearby=''}
    else if(groundLillePortals.some(({number,naveRoomX})=>player.zone===`room${number}`&&Math.abs(player.x-naveRoomX)<65)&&vy<0&&ny<350){player.x=groundLillePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='groundAisle';player.y=440;lastRoom='';lastNearby=''}
    else if(groundPortals.some(({number})=>player.zone===`room${number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=groundPortals.find(({number})=>player.zone===`room${number}`).x;player.zone='groundAisle';player.y=440;lastRoom='';lastNearby=''}
    else if(lillePortals.some(p=>p.side==='down'&&player.zone===`room${p.number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=lillePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='lille1';player.y=440;lastRoom='';lastNearby=''}
    else if(lille2Portals.some(p=>p.side==='down'&&player.zone===`room${p.number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=lille2Portals.find(({number})=>player.zone===`room${number}`).x;player.zone='lille2';player.y=440;lastRoom='';lastNearby=''}
    else if(seinePortals.some(({number})=>player.zone===`room${number}`)&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.x=seinePortals.find(({number})=>player.zone===`room${number}`).x;player.zone='seine2';player.y=440;lastRoom='';lastNearby=''}
  else if(middleSouthOuter[room()]&&vy>0&&ny>455&&Math.abs(player.x-700)<65){player.zone=`room${middleSouthOuter[room()]}`;player.x=180;player.y=390;lastRoom='';lastNearby=''}
  else if(middleSouthInner[room()]&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.zone=`room${middleSouthInner[room()]}`;player.x=700;player.y=440;lastRoom='';lastNearby=''}
  else if(player.zone==='rodin'&&vy>0&&ny>455&&Math.abs(player.x-1250)<65){player.zone='terrace1870';player.x=54;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='middleWing'&&vy<0&&ny<350){player.zone='terrace1880';player.y=Math.max(285,ny);lastRoom='';lastNearby=''}
    else if(player.zone==='terrace1880'&&vy>0&&ny>=350){player.zone='middleWing';player.y=ny;lastRoom='';lastNearby=''}
    else if(player.zone==='groundAisle'&&vy<0&&ny<350&&Math.abs(player.x-PARIS_AISLE_SEAM_X)<PARIS_SEAM_HALF_WIDTH){player.zone='paris';player.x+=PARIS_SCENE_SEAM_X-PARIS_AISLE_SEAM_X;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='main'&&room()==='cafe'&&vy<0&&ny<350&&Math.abs(player.x-2580)<65){player.zone='terrace5';player.x=810;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='terrace5'&&vy>0&&ny>455&&Math.abs(player.x-810)<65){player.zone='main';player.x=2580;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='terrace5'&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.zone='cafeWest';player.x=260;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='cafeWest'&&vy>0&&ny>455&&Math.abs(player.x-260)<65){player.zone='terrace5';player.x=180;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='west28'&&vy<0&&ny<350&&Math.abs(player.x-500)<65){player.zone='tower5';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='tower5'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='west28';player.x=500;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='tower5'&&vy<0&&ny<350&&Math.abs(player.x-710)<65){stairWalk={from:'tower5',to:'tower2',progress:0,kind:'tower'};player.x=120;player.y=204;lastRoom='';lastNearby=''}
    else if(player.zone==='rodin'&&vy<0&&ny<350&&Math.abs(player.x-500)<65){player.zone='tower2';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='tower2'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='rodin';player.x=500;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='tower2'&&vy<0&&ny<350&&Math.abs(player.x-710)<65){stairWalk={from:'tower2',to:'tower5',progress:0,kind:'tower'};player.x=120;player.y=392;lastRoom='';lastNearby=''}
    else if(player.zone==='paris'&&vy>0&&ny>455&&Math.abs(player.x-PARIS_SCENE_SEAM_X)<PARIS_SEAM_HALF_WIDTH){player.zone='groundAisle';player.x+=PARIS_AISLE_SEAM_X-PARIS_SCENE_SEAM_X;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='feteHall'&&vy<0&&ny<350&&Math.abs(player.x-FETE_BRIDGE_PORTAL_X)<65){player.zone='medalBridge';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='feteHall'&&vy<0&&ny<350&&Math.abs(player.x-550)<65){player.zone='coreD2';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='coreD2'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='feteHall';player.x=550;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='wing'&&vy<0&&ny<350&&Math.abs(player.x-1050)<65){player.zone='coreD5';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='coreD5'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='wing';player.x=1050;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='medalBridge'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='feteHall';player.x=FETE_BRIDGE_PORTAL_X;player.y=365;lastRoom='';lastNearby=''}
    else if(player.zone==='groundAisle'&&vy>0&&ny>455&&Math.abs(player.x-GROUND_CAFE_PORTAL_X)<65){stairWalk={from:'groundAisle',to:'groundCafe',progress:0,kind:'cafe',enteredDown:true};player.x=120;player.y=204;lastRoom='';lastNearby=''}
    else if(player.zone==='groundCafe'&&vy<0&&ny<350&&Math.abs(player.x-180)<65){stairWalk={from:'groundCafe',to:'groundAisle',progress:0,kind:'cafe'};player.x=120;player.y=392;lastRoom='';lastNearby=''}
    else if(player.zone==='groundEntrance'&&vy>0&&ny>455&&Math.abs(player.x-700)<65){player.zone='coreC0';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='coreC0'&&vy<0&&ny<350&&Math.abs(player.x-180)<65){player.zone='groundEntrance';player.x=700;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='coreC2'&&vy<0&&ny<350&&Math.abs(player.x-500)<65){stairWalk={from:'coreC2',to:'coreC0',progress:0,kind:'c-core'};player.x=120;player.y=204;lastRoom='';lastNearby=''}
    else if(player.zone==='groundEntrance'&&vy<0&&ny<350&&Math.abs(player.x-500)<65){player.zone='seine1';player.x=180;player.y=390;lastRoom='';lastNearby=''}
    else if(player.zone==='seine1'&&vy>0&&ny>455&&Math.abs(player.x-180)<65){player.zone='groundEntrance';player.x=500;player.y=365;lastRoom='';lastNearby=''}
    else if(canMove(player.x,ny))player.y=ny;
  }
  updateMapPlayer();
  const worldWidth=player.zone==='wing'||player.zone==='westMiddleWing'||player.zone==='middleSouthWing'||player.zone==='terrace1870'?WING_W:player.zone==='middleWing'||player.zone==='terrace1880'?MIDDLE_W:player.zone==='main'||player.zone==='groundAisle'||player.zone==='lille1'||player.zone==='lille2'||player.zone==='seine1'||player.zone==='seine2'||player.zone==='tempI'?W:player.zone==='rodin'?RODIN_W:westZones.includes(player.zone)?westWidth():SIDE_W;
  const {center,scale}=positionWorld(worldWidth);
  document.querySelectorAll('.hotspot').forEach(n=>{
    n.hidden=player.zone!=='main';if(n.hidden)return;
    const item=catalog.find(work=>work.id===n.dataset.id),p=item.place;
    n.style.left=`${(center+p.x-camera)*scale}px`;n.style.top=`${(p.y+(p.wall==='front'?0:110)-12)*scale}px`;
    n.style.width=`${(p.wall==='back'?142:p.wall==='front'?112:96)*scale}px`;
    n.style.height=`${(p.wall==='front'?93:110)*scale}px`;
  });
  draw(t);setRoomUI();recordWalkedZone();requestAnimationFrame(tick);
}
function notify(message){const n=$('toast');n.textContent=message;n.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.hidden=true,3300)}
// Walk coordinates stop at the wall. Continue in canvas space to cross the sill.
const liftCenters={'c-core':300,'d-core':500,'e-core':185,'f-core':430};
function startLift(kind,to){
  const center=liftCenters[kind];
  liftRide={kind,to,center,from:player.zone,startX:player.x,startY:415+(player.y-281)*205/339,
    elapsed:0,opening:0,inside:false,align:Math.max(.38,Math.abs(center-player.x)/170)};
  keys.clear();lastNearby='';$('toast').hidden=true;setRoomUI();return true;
}
function advanceLift(dt){
  const ride=liftRide;
  ride.elapsed+=dt;
  const t=ride.elapsed-ride.align;
  const ease=value=>{const u=Math.max(0,Math.min(1,value));return u*u*(3-2*u)};
  const align=ease(ride.elapsed/ride.align);
  player.x=ride.startX+(ride.center-ride.startX)*align;
  // The two stops use the same centre and the same door cycle. Change rooms only in the dark interval.
  ride.opening=ease(ride.elapsed/.38)-ease((t-.77)/.38)+ease((t-1.88)/.38)-ease((t-2.96)/.38);
  ride.inside=t>=.64&&t<2.26;
  if(t>=1.52&&player.zone!==ride.to){
    player.zone=ride.to;player.y=390;lastRoom='';lastNearby='';
  }
  player.facing=t<0&&Math.abs(player.x-ride.center)>3?(ride.startX<ride.center?'right':'left'):
    t<.64?'up':t<.76?'right':'down';
  const phase=t<.77?'进入电梯':t<1.88?(Number(floorNumber(ride.to))>Number(floorNumber(ride.from))?'上行':'下行'):'到站 · 走出电梯';
  if(ride.phase!==phase){ride.phase=phase;lastNearby=''}
  if(t>=3.34){liftRide=null;lastNearby=''}
}
function drawLiftVisitor(){
  const {elapsed,align,startY,center}=liftRide,t=elapsed-align;
  const progress=Math.min(1,Math.max(0,t/.64)),exit=Math.min(1,Math.max(0,(t-2.26)/.67));
  const y=startY+(356-startY)*progress+(415+(390-281)*205/339-356)*exit;
  const stepping=(t>=0&&t<.64)||(t>2.26&&t<2.93);
  const step=t<0&&Math.abs(player.x-center)>3?'walk':stepping?{phase:(Math.abs(y-startY)/36)%1}:0;
  pixelVisitor(Math.round(player.x),Math.round(y)-Number(step===1),player.facing,step,'#466861',studyScale*(1-.09*(progress-exit)));
}
function rideLift(to){
  if(!nearLift()||player.facing!=='up'||liftRide||stairWalk||!liftFloors.includes(to)||to===player.zone)return false;
  return startLift('f-core',to);
}
function rideELift(to){
  if(!nearELift()||player.facing!=='up'||liftRide||stairWalk||!eLiftFloors.includes(to)||to===player.zone)return false;
  return startLift('e-core',to);
}
function rideCLift(){
  if(!nearCLift()||player.facing!=='up'||liftRide||stairWalk)return false;
  const to=player.zone==='coreC0'?'coreC2':'coreC0';
  return startLift('c-core',to);
}
function rideDLift(){
  if(!nearDLift()||player.facing!=='up'||liftRide||stairWalk)return false;
  const to=player.zone==='coreD2'?'coreD5':'coreD2';
  return startLift('d-core',to);
}
function enterStair(to,walkIn=false){
  if(!nearStair()||player.facing!=='up'||liftRide||stairWalk||Math.abs(liftFloors.indexOf(to)-liftFloors.indexOf(player.zone))!==1)return false;
  const up=Number(floorNumber(to))>Number(floorNumber(player.zone));
  stairWalk={from:player.zone,to,progress:0};player.x=120;player.y=up?392:204;if(!walkIn)keys.clear();lastNearby='';notify(`F 楼梯：沿楼梯步行至 ${floorNumber(to)} 层。`);setRoomUI();return true;
}
// Resolve without side effects so prompts and controls use the same priority.
function resolveInteraction(){
  if(liftRide||stairWalk||cachinBendWalk)return null;
  const item=nearWork();
  if(item)return {work:item};
  if(nearELift()&&player.facing==='up')return {run:()=>rideELift(room()==='core0'?'core2':'core0')};
  if(nearLift()&&player.facing==='up')return {run:()=>rideLift(room()==='core5'?'core2':room()==='core0'?'core2':room()==='core3'?'core4':room()==='core4'?'core3':player.x>455?'core0':'core5')};
  if(nearCLift()&&player.facing==='up')return {run:()=>rideCLift()};
  if(nearDLift()&&player.facing==='up')return {run:()=>rideDLift()};
  if(nearStair()&&player.facing==='up')return {run:()=>enterStair(defaultStairDestination())};
  if(nearRodinNote()&&player.facing==='up')return {work:rodinTerraceNote};
  if(nearRodinMinotaurNote()&&player.facing==='up')return {work:rodinMinotaurNote};
  if(nearEntranceAxis()&&player.facing==='up')return {run:()=>{entranceAxisSeen=true;renderJournal();notify('顺着中殿轴线望向远处，再沿馆内路线到中层罗丹平台近看《地狱之门》。比较远望与近看的感受；观察线索已记入行程单。')}};
  if(nearRestaurantArchitecture()&&player.facing==='up')return {work:restaurantArchitectureNote};
  if(nearTowerNote()&&player.facing==='up')return {work:nearTowerNote()};
  if(nearRoom67Note()&&player.facing==='up')return {work:nearRoom67Note()};
  if(nearRoom57Vault()&&player.facing==='up')return {run:()=>{room57VaultSeen=true;renderJournal();notify('看看上方的拱形怎样引导视线，再步行到 58 厅比较穹顶。观察线索和图纸疑问已记入行程单。')}};
  if(nearRoom58Dome()&&player.facing==='up')return {run:()=>{room58DomeSeen=true;renderJournal();notify('抬头看看穹顶，再走到 51 厅比较旧酒店节庆大厅的装饰。两处空间怎样改变你的观看姿态？线索已记入行程单。')}};
  if(nearLilleInnerWall()&&player.facing==='up')return {run:()=>{lilleInnerWallSeen=true;renderJournal();notify('导览图上 1–3 厅朝中殿有开口，里尔画廊这一侧未见可确认的门。请从中央中殿与外侧 8a–8c 厅分别走一遍。')}};
  if(nearSeineInnerWall()&&player.facing==='up')return {run:()=>{seineInnerWallSeen=true;renderJournal();notify('馆方导览图标出 4–6 厅朝中央中殿的开口；塞纳画廊 1 这一侧未见可确认的直达口。回到入口一侧，沿中殿进入其中一厅，再比较两段路线。')}};
  if(nearCachinCrossView()&&player.facing==='up')return {run:()=>{cachinCrossViewSeen=true;renderJournal();notify('从 Café Campana 一侧沿卡尚画廊前进，馆方图先将 39／38 厅、再将 40／41 厅画在相对两侧。请走进同一组的两间厅，再回想两次转身。')}};
  if(nearCachinTurn()&&player.facing==='up')return {run:()=>{cachinTurnSeen=true;renderJournal();notify('向上走过折角，继续前往 42–47 厅与 C 交通点。回头想想，刚才的转弯怎样改变了视线；观察已记入行程单。')}};
  if(nearWestMiddleCrossView()&&player.facing==='up')return {run:()=>{westMiddleCrossViewSeen=true;renderJournal();notify('从平台选一组相邻展厅：65 与 66、64 与 63，或 61 与 62。先走进内排，再穿过厅内开口到外排，留意两次转向；线索已记入行程单。')}};
  if(nearPavilionMiddleGuide()&&player.facing==='up')return {work:nearPavilionMiddleGuide()};
  if(nearRoom69MarvilleNote()&&player.facing==='up')return {work:room69MarvilleNote};
  if(nearRoom69SoitouxNote()&&player.facing==='up')return {work:room69SoitouxNote};
  if(nearMiddleTerraceView()&&player.facing==='up')return {work:nearMiddleTerraceView()};
  if(nearMiddleNote()&&player.facing===(nearMiddleNote()===room57MeetingNote?'left':[room57ArchiveNote,room59JasonNote,room68SecondNote,room70SecondNote,room71SecondNote,room72SecondNote,room65FireplaceNote,room61AubecqNote].includes(nearMiddleNote())?'right':'up'))return {work:nearMiddleNote()};
  if(nearGroundNote()&&player.facing===(groundNoteFacing(nearGroundNote())))return {work:nearGroundNote()};
  if(nearTemporaryGuide()&&player.facing==='up')return {work:nearTemporaryGuide()};
  if(nearPavilionLightwell()&&player.facing==='left')return {run:()=>{
    pavilionLightwellSeen.add(floorNumber(player.zone));renderJournal();
    notify(pavilionLightwellSeen.size===2?'你在 3、4 层各走到采光井边并转向观察。打开行程卡，比较红墙、透光栏板与楼层叠置。':'观察这一侧的整高红墙与玻璃栏板。沿原路回 F 交通核，换到另一层，再走近同一采光井观察。');
  }};
  if(nearPavilionNote()&&player.facing==='up')return {work:nearPavilionNote()};
  if(nearRoom28Bench()&&player.facing==='down')return {run:()=>notify('逛累了，可以在钟厅稍作休息。馆方介绍这里的长凳旁提供充电插座，需自带充电器；服务依据可在全馆索引查看。')};
  if(nearRoom28Clock()&&player.facing==='up')return {work:room28ClockNote};
  if(nearRoom28Note()&&player.facing==='up')return {work:room28Note};
  if(nearRoom29Note()&&player.facing==='up')return {work:room29Note};
  if(nearRoom29SecondNote()&&player.facing==='up')return {work:room29SecondNote};
  if(nearRoom29GardenNote()&&player.facing==='left')return {work:room29GardenNote};
  if(nearRoom30RegattaNote()&&player.facing==='up')return {work:room30RegattaNote};
  if(nearRoom30Note()&&player.facing==='up')return {work:room30Note};
  if(nearRoom31DanceNote()&&player.facing==='up')return {work:room31DanceNote};
  if(nearRoom31BoatNote()&&player.facing==='up')return {work:room31BoatNote};
  if(nearRoom31Note()&&player.facing==='up')return {work:room31Note};
  if(nearRoom32Note()&&player.facing==='up')return {work:room32Note};
  if(nearRoom32SecondNote()&&player.facing==='up')return {work:room32SecondNote};
  if(nearRoom32ThirdNote()&&player.facing==='up')return {work:room32ThirdNote};
  if(nearRoom33FelixNote()&&player.facing==='up')return {work:room33FelixNote};
  if(nearRoom33Note()&&player.facing==='up')return {work:activeRoom33Note()};
  if(nearRoom34RightUmbrellaNote()&&player.facing==='up')return {work:room34RightUmbrellaNote};
  if(nearRoom34Note()&&player.facing==='up')return {work:room34Note};
  if(nearRoom35MonetNote()&&player.facing==='up')return {work:room35MonetNote};
  if(nearRoom35CathedralNote()&&player.facing==='up')return {work:room35CathedralNote};
  if(nearRoom35Note()&&player.facing==='up')return {work:room35Note};
  if(nearRoom37Note()&&player.facing==='up')return {work:room37Note};
  if(nearRoom37MorisotNote()&&player.facing==='up')return {work:room37MorisotNote};
  if(nearRoom37RenoirNote()&&player.facing==='up')return {work:room37RenoirNote};
  if(nearRoom38Note()&&player.facing==='up')return {work:room38Note};
  if(nearRoom38SecondNote()&&player.facing==='right')return {work:room38SecondNote};
  if(nearRoom38ThirdNote()&&player.facing==='left')return {work:room38ThirdNote};
  if(nearRoom39Note()&&player.facing==='up')return {work:room39Note};
  if(nearRoom39SecondNote()&&player.facing==='up')return {work:room39SecondNote};
  if(nearRoom40SecondNote()&&player.facing==='up')return {work:room40SecondNote};
  if(nearRoom40ThirdNote()&&player.facing==='right')return {work:room40ThirdNote};
  if(nearRoom40Note()&&player.facing==='up')return {work:room40Note};
  if(nearRoom41Note()&&player.facing==='up')return {work:room41Note};
  if(nearRoom41SecondNote()&&player.facing==='up')return {work:room41SecondNote};
  if(nearRoom42Note()&&player.facing==='up')return {work:room42Note};
  if(nearRoom43Note()&&player.facing==='up')return {work:room43Note};
  if(nearRoom44Note()&&player.facing==='up')return {work:room44Note};
  if(nearRoom45Note()&&player.facing==='up')return {work:room45Note};
  if(nearRoom46ZolaNote()&&player.facing==='up')return {work:room46ZolaNote};
  if(nearRoom46SecondNote()&&player.facing==='up')return {work:room46SecondNote};
  if(nearRoom46Note()&&player.facing==='up')return {work:room46Note};
  if(nearRoom47SecondNote()&&player.facing==='up')return {work:room47SecondNote};
  if(nearRoom47Note()&&player.facing==='up')return {work:room47Note};
  if(nearClock()&&player.facing==='up')return {work:campanaClockNote};
  return null;
}
function interact(){
  window.ORSAY_GUIDE?.stop();
  if(liftRide||stairWalk||cachinBendWalk)return;
  const target=resolveInteraction();
  if(target?.work)return openViewer(target.work);
  if(target)return target.run();
  if(room()==='cafe')notify('上侧通向露台数字预览；钟窗旁向下进入卡尚画廊。现实露台开放受季节影响，可在地图中查看。');
  else if(['28','29','30','31','32','33','34','35','38','39','40','41','42','43','44','45','46','47'].includes(room()))notify('先走近本厅的数字导览标记，面向标记再按 E。');
  else if(room()==='passage'||room()==='cachin')notify('沿连接带寻找 38–47 厅的侧向入口，或向左返回 Café Campana。');
  else if(room()==='middlePassage')notify('沿连接带寻找 68、69a、70、71、72 厅的侧向入口；尽头可走上 50 奖章连桥，或向左返回 67 厅。');
  else if(room()==='middleWestPassage')notify('沿连接带寻找 61–66 区的侧向入口和展区范围数字导览，或向右返回 F 交通核。');
  else if(['62','63','64','66'].includes(room()))notify('沿原门返回，或打开地图选择下一站。这个区域的陈列资料可在全馆索引中查看。');
  else if(room()==='69a')notify('沿原门返回，或打开地图选择下一站。69 厅的专题与陈列资料可在全馆索引中查看。');
  else if(middleWingNotes[room()])notify('先走近本厅的数字导览标记，面向标记再按 E。');
  else if(groundNotes[room()])notify('先走近本厅的数字导览标记，面向标记再按 E。');
  else if(player.zone==='pav3'||player.zone==='pav4')notify('走近本层数字导览标记，面向它再按 E；向左沿原门返回 F 交通核。');
  else if(room()==='groundAisle')notify('沿中央雕塑通道寻找两侧 1–7 厅，或者返回 F 交通核。');
  else if(room()==='groundEntrance')notify('施工期间，定时票及预约时段的 Paris Museum Pass 走 Quai；无票、团体、优先访客及携带行李者走 Parvis。请按电子票确认入口；场景门洞只表示馆内通路。');
  else if(room()==='seine1'||room()==='seine2')notify('沿塞纳一侧慢慢走，也可以去 14、18 厅继续看画。靠近一件作品，面向它再按 E 观赏。');
  else notify(closestWork()?'先转向数字导览点，再按 E 观赏。':'再靠近数字导览点，按 E 观赏。');
}
function stopVoice(){if('speechSynthesis'in window)window.speechSynthesis.cancel();voiceOn=false;$('speak').textContent=$('deepGuide').open?'▶ 听这一段':'▶ 听简介'}
function renderChapter(){
  document.querySelectorAll('#chapterNav button').forEach(n=>{
    const active=Number(n.dataset.chapter)===chapter;
    n.classList.toggle('active',active);n.setAttribute('aria-pressed',String(active));
  });
  $('chapterTitle').textContent=current.chapters[chapter].title;
  $('chapterText').textContent=current.chapters[chapter].text;
  $('readingPrompt').textContent=current.locationScope==='restaurantArchitecture'?(chapter===0?current.focus.note:chapter===1?`回到场景里找一找：${current.focus.label}。`:'步行返回 D 一侧，再到 51 厅比较两处旧酒店空间。'):current.locationScope==='cafeArchitecture'?(chapter===0?current.focus.note:chapter===1?`回到场景里找一找：${current.focus.label}。`:'走向卡尚画廊，再回望钟窗，辨认这个转角。'):current.locationScope==='clockHallArchitecture'?(chapter===0?current.focus.note:chapter===1?'想一想：2024 年的临展为何会借这座钟谈时间？展览已结束，眼前不是那年的陈列。':'关上讲解，步行到厅内另一处数字导览点，再面向热尔韦的画。'):chapter===0?current.focus.note:chapter===1?`再回头找一找：${current.focus.label}。你能在${current.room==='9bis'||current.id==='carpeauxAnnaBust1860'?'雕塑':'画'}上指出上面所说的选择吗？`:'你可以去看旁边的作品，试着用同样的三个问题做一次比较。';
  const compare=portraitCompared&&current.id in portraits,cross=crossRoomCompared&&current.id==='self1887',wing=acrossWingCompared&&current.id==='seurat1887',neo=neoNotesSeen.size===2&&['signac1893','seurat1887'].includes(current.id),umbrella=monetSignacCompared&&['monet1886','signac1893'].includes(current.id),monet=monetMotifCompared&&['monet1874bridge','monet1886'].includes(current.id),river=riverCompared&&['monet1872basin','monet1874bridge'].includes(current.id),ground=groundNotesSeen.has('ingresSource')&&groundNotesSeen.has('cabanelVenus')&&['ingresSource','cabanelVenus'].includes(current.id),groundRealism=groundNotesSeen.has('milletGleaners')&&groundNotesSeen.has('courbetAtelier')&&['milletGleaners','courbetAtelier'].includes(current.id),courbetPair=groundNotesSeen.has('courbetAtelier')&&groundNotesSeen.has('courbetBurial1849')&&current.id==='courbetBurial1849',seinePair=groundNotesSeen.has('weigeleChauchard1903')&&groundNotesSeen.has('carolusGlove1869')&&current.id==='carolusGlove1869',salonMnrPair=groundNotesSeen.has('cabaillotSalon1874')&&groundNotesSeen.has('renoirJuliaDaudetMNR')&&current.id==='renoirJuliaDaudetMNR',lilleModern=groundNotesSeen.has('manetBalcony')&&groundNotesSeen.has('degasFamily')&&['manetBalcony','degasFamily'].includes(current.id),cassatt=groundNotesSeen.has('cassattMother1897')&&groundNotesSeen.has('degasFamily')&&['cassattMother1897','degasFamily'].includes(current.id),eightC=groundNotesSeen.has('vallottonDinner1899')&&groundNotesSeen.has('claudelImplorante1899')&&['vallottonDinner1899','claudelImplorante1899'].includes(current.id),pavilion=pavilionNotesSeen.size===2&&['kastnerChair1899','loosChair1898'].includes(current.id);
  const room12Pair=room()==='12'&&groundNotesSeen.has('manetBalcony')&&groundNotesSeen.has('tissotTwoSisters1863')&&['manetBalcony','tissotTwoSisters1863'].includes(current.id);
  const room28ClockPair=room()==='28'&&readGuides.has('room28ClockArchitecture')&&readGuides.has('gervex1885jury')&&['room28ClockArchitecture','gervex1885jury'].includes(current.id);
  const eightCTrio=['harrisonSolitude1893','vallottonDinner1899','claudelImplorante1899'].every(id=>groundNotesSeen.has(id))&&['harrisonSolitude1893','vallottonDinner1899','claudelImplorante1899'].includes(current.id);
  const egypt=groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('fromentinEzneh1876')&&['fromentinNile','fromentinEzneh1876'].includes(current.id);
  const leGraySky=groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('leGrayBrick1856Archive')&&['fromentinNile','leGrayBrick1856Archive'].includes(current.id);
  const eightAMedia=groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('beatoCamels1880')&&['fromentinNile','beatoCamels1880'].includes(current.id);
  const morisotCassatt=groundNotesSeen.has('morisotCradle1872')&&groundNotesSeen.has('cassattMother1897')&&['morisotCradle1872','cassattMother1897'].includes(current.id);
  const pavilionMiddlePair=readGuides.has('rousseauSnakeCharmer1907')&&readGuides.has('vuillardClaudeBernheim1906')&&['rousseauSnakeCharmer1907','vuillardClaudeBernheim1906'].includes(current.id);
  const rousseauDenis=readGuides.has('rousseauSnakeCharmer1907')&&readGuides.has('denisMuses')&&['rousseauSnakeCharmer1907','denisMuses'].includes(current.id);
  const room70Pair=room()==='70'&&readGuides.has('denisMuses')&&current.id==='bonnardWhiteCat1894';
  const room68Pair=room()==='68'&&readGuides.has('lautrecSeule')&&current.id==='lautrecLeLit1892';
  const room68Trio=room()==='68'&&['lautrecSeule','lautrecLeLit1892','lautrecJaneAvril1892'].every(id=>readGuides.has(id))&&current.id==='lautrecJaneAvril1892';
  const room71Pair=room()==='71'&&readGuides.has('bonnardAlley')&&current.id==='bonnardPlaceClichy1894';
  const room72Pair=room()==='72'&&readGuides.has('bonnardCrepuscule')&&current.id==='bonnardWomanCat1891';
  const cassattPair=groundNotesSeen.has('cassattMother1897')&&groundNotesSeen.has('cassattBanjo1894')&&['cassattMother1897','cassattBanjo1894'].includes(current.id);
  const holzerWar=holzerRoomsSeen.has('55')&&holzerRoomsSeen.has('57')&&['holzerWarHistory55','holzerArchiveVoices'].includes(current.id);
  const holzerPair=holzerRoomsSeen.has('57')&&holzerRoomsSeen.has('60')&&current.locationScope==='programContext';
  const holzerCourbet=holzerRoomsSeen.has('57')&&holzerRoomsSeen.has('60')&&room()==='7'&&current.id==='courbetAtelier';
  const holzerFourThemes=['holzerWarHistory55','lhermitteHarvestPay1882','bartholomeCryingGirl1894','courbetAtelier'].every(id=>readGuides.has(id))&&room()==='7'&&current.id==='courbetAtelier';
  const medal50=room50NotesSeen.size===2&&['danielDupuisExpo1889','yencesseViolet1900'].includes(current.id);
  const operaPair=readGuides.has('peduzziOperaModel')&&readGuides.has('munierOperaQuarter1914')&&['peduzziOperaModel','munierOperaQuarter1914'].includes(current.id);
  const manet14=room()==='14'&&readGuides.has('manetZola')&&readGuides.has('manetOlympia1863')&&['manetZola','manetOlympia1863'].includes(current.id);
  const manetAcrossRooms=room()==='18'&&readGuides.has('manetOlympia1863')&&readGuides.has('manetDejeuner1863')&&current.id==='manetDejeuner1863';
  const gleaners5=room()==='5'&&readGuides.has('milletGleaners')&&readGuides.has('bretonGleanersRecall1859')&&['milletGleaners','bretonGleanersRecall1859','milletAngelus1859'].includes(current.id);
  const shepherdess5=room()==='5'&&readGuides.has('milletShepherdess1863')&&readGuides.has('milletAngelus1859')&&['milletShepherdess1863','milletAngelus1859'].includes(current.id);
  const room18Pair=room()==='18'&&readGuides.has('morisotButterflies')&&readGuides.has('manetMorisotFan1872')&&['morisotButterflies','manetMorisotFan1872'].includes(current.id);
  const room18Trio=room()==='18'&&['morisotButterflies','manetMorisotFan1872','manetDejeuner1863'].every(id=>readGuides.has(id))&&['morisotButterflies','manetMorisotFan1872','manetDejeuner1863'].includes(current.id);
  const decor51=readGuides.has('fritelPoetry1900')&&readGuides.has('fritelApollo1900')&&['fritelPoetry1900','fritelApollo1900'].includes(current.id);
  const animal62=room62NotesSeen.size===2&&['bugattiWalkingPanther1904','pomponDuck1911'].includes(current.id);
  const interior66=room66NotesSeen.size===2&&['lachenalMistletoeSaucer','charpentierDiningRoom1901'].includes(current.id);
  const republic69=room69NotesSeen.size===2&&['flamantMonduitWorkshop1876','clesingerRepublic1878'].includes(current.id);
  const republicAcrossFloors=readGuides.has('daumierRepublic')&&readGuides.has('soitouxRepublic1850')&&['daumierRepublic','soitouxRepublic1850'].includes(current.id);
  const assembly69=readGuides.has('ferniqueAssembly1884')&&readGuides.has('flamantMonduitWorkshop1876')&&['ferniqueAssembly1884','flamantMonduitWorkshop1876'].includes(current.id);
  const bartholdiFloor=bartholdiRouteSeen.has('bartholdiLibertyRoute')&&current.id==='bartholdiLiberty1889';
  const bartholdiVrRoute=bartholdiVrRouteStage===3&&bartholdiFloor;
  const room37Pair=room37NotesSeen.size===2&&['degasBlue','morisotHydrangea'].includes(current.id);
  const room37Trio=['degasBlue','morisotHydrangea','renoirGabrielle'].every(id=>readGuides.has(id))&&room()==='37'&&['degasBlue','morisotHydrangea','renoirGabrielle'].includes(current.id);
  const laborAcross=readGuides.has('hoetgerHumanMachine1902')&&readGuides.has('lhermitteHarvestPay1882')&&['hoetgerHumanMachine1902','lhermitteHarvestPay1882'].includes(current.id);
  const lille1Pair=groundNotesSeen.has('delacroixMaroc')&&groundNotesSeen.has('hebertMalaria1849')&&['delacroixMaroc','hebertMalaria1849'].includes(current.id);
  const chatNoirWithin=readGuides.has('rivierechatnoir1887')&&current.id==='salisShadow1886'&&room()==='46';
  const chatNoirRoute=readGuides.has('rivierechatnoir1887')&&readGuides.has('salisShadow1886')&&current.id==='caranDrums'&&room()==='47';
  const signacArchive=readGuides.has('signac1893')&&readGuides.has('signac1892wellArchive')&&current.id==='signac1892wellArchive';
  const room40Pair=room()==='40'&&readGuides.has('cross1908cypresses')&&readGuides.has('selmersheimRascasse1914')&&['cross1908cypresses','selmersheimRascasse1914'].includes(current.id);
  const room40Trio=room()==='40'&&['cross1908cypresses','selmersheimRascasse1914','laRochefoucauldEm1900'].every(id=>readGuides.has(id))&&['cross1908cypresses','selmersheimRascasse1914','laRochefoucauldEm1900'].includes(current.id);
  const room32Pair=room()==='32'&&readGuides.has('monet1874bridge')&&readGuides.has('guillauminValhubert1880')&&['monet1874bridge','guillauminValhubert1880'].includes(current.id);
  const room30Pair=room()==='30'&&readGuides.has('monet1872basin')&&readGuides.has('monetArgenteuilRegatta1874')&&['monet1872basin','monetArgenteuilRegatta1874'].includes(current.id);
  const room31Pair=room()==='31'&&readGuides.has('degas1876cafe')&&readGuides.has('degasDanceClass1873')&&['degas1876cafe','degasDanceClass1873'].includes(current.id);
  const room31BoatPair=room()==='31'&&readGuides.has('degas1876cafe')&&readGuides.has('caillebotteBoat1877')&&['degas1876cafe','caillebotteBoat1877'].includes(current.id);
  const room35Pair=room()==='35'&&readGuides.has('renoir1907')&&readGuides.has('monetDieppe1897')&&['renoir1907','monetDieppe1897'].includes(current.id);
  const room34Pair=room()==='34'&&readGuides.has('monet1886')&&readGuides.has('monetUmbrellaRight1886')&&['monet1886','monetUmbrellaRight1886'].includes(current.id);
  const modernLifeRoute=modernLifeRouteStage===3&&room()==='32'&&current.id==='monet1874bridge';
  const room29Pair=room()==='29'&&readGuides.has('monet1873poppies')&&readGuides.has('monetMagpie1869')&&['monet1873poppies','monetMagpie1869'].includes(current.id);
  const room29Trio=room()==='29'&&['monet1873poppies','monetMagpie1869','monetGardenWomen1866'].every(id=>readGuides.has(id))&&['monet1873poppies','monetMagpie1869','monetGardenWomen1866'].includes(current.id);
  const seurat38Pair=room()==='38'&&readGuides.has('seurat1887')&&current.id==='seuratCircus1891';
  const seurat38Trio=room()==='38'&&['seurat1887','seuratCircus1891','crossIrmaClare1891'].every(id=>readGuides.has(id))&&current.id==='crossIrmaClare1891';
  const mnrProvenancePair=room()==='10b'&&readGuides.has('renoirJuliaDaudetMNR')&&current.id==='puvisHistory1866MNR';
  const mnrCenterPair=room()==='10b'&&readGuides.has('mnrSainteVictoireFront')&&readGuides.has('mnrSainteVictoireBack')&&['mnrSainteVictoireFront','mnrSainteVictoireBack'].includes(current.id);
  const room56Pair=room()==='56'&&readGuides.has('hoetgerHumanMachine1902')&&readGuides.has('dalouChatimentsRelief')&&['hoetgerHumanMachine1902','dalouChatimentsRelief'].includes(current.id);
  const room56Trio=room()==='56'&&['dalouForgeron1886','hoetgerHumanMachine1902','dalouChatimentsRelief'].every(id=>readGuides.has(id))&&['dalouForgeron1886','hoetgerHumanMachine1902','dalouChatimentsRelief'].includes(current.id);
  const dalouAcross=readGuides.has('dalouProneSketch1883')&&readGuides.has('dalouChatimentsRelief')&&['dalouProneSketch1883','dalouChatimentsRelief'].includes(current.id);
  const room65Pair=room()==='65'&&readGuides.has('carriesGrenouillard')&&current.id==='damptKnightFireplace1906';
  const room61Pair=room()==='61'&&readGuides.has('vanDeVeldeChair')&&current.id==='hortaAubecqEnsemble1904';
  const westSouthBody=westSouthTerraceWalked&&readGuides.has('vanDeVeldeChair')&&readGuides.has('bartholomeCryingGirl1894')&&['vanDeVeldeChair','bartholomeCryingGirl1894'].includes(current.id);
  const threeVenus=['ingresVenusPaphos1852','cabanelVenus','bouguereauVenus1879'].every(id=>readGuides.has(id))&&['ingresVenusPaphos1852','cabanelVenus','bouguereauVenus1879'].includes(current.id);
  const ingres1=room()==='1'&&readGuides.has('ingresSource')&&readGuides.has('ingresVenusPaphos1852')&&['ingresSource','ingresVenusPaphos1852'].includes(current.id)&&!threeVenus;
  const daumier4=room()==='4'&&readGuides.has('daumierRepublic')&&readGuides.has('daumierLaundress1863')&&['daumierRepublic','daumierLaundress1863','daumierBaillot1833'].includes(current.id);
  const imaginedPast2=room()==='2'&&readGuides.has('geromeCockfight')&&readGuides.has('tissotFaustMarguerite1860')&&['geromeCockfight','tissotFaustMarguerite1860'].includes(current.id);
  const venus3=room()==='3'&&readGuides.has('cabanelVenus')&&readGuides.has('bouguereauVenus1879')&&['cabanelVenus','bouguereauVenus1879'].includes(current.id);
  const twoSources=readGuides.has('ingresSource')&&readGuides.has('courbetSource1868')&&['ingresSource','courbetSource1868'].includes(current.id);
  const courbet6=room()==='6'&&readGuides.has('courbetWounded')&&readGuides.has('courbetSource1868')&&['courbetWounded','courbetSource1868'].includes(current.id);
  $('compareInsight').hidden=!(compare||cross||wing||neo||umbrella||monet||river||modernLifeRoute||ground||groundRealism||courbetPair||seinePair||salonMnrPair||mnrProvenancePair||mnrCenterPair||room56Pair||dalouAcross||room65Pair||room61Pair||westSouthBody||lilleModern||room12Pair||cassatt||cassattPair||morisotCassatt||pavilionMiddlePair||rousseauDenis||room68Pair||room70Pair||room71Pair||room72Pair||eightC||eightCTrio||egypt||eightAMedia||pavilion||holzerWar||holzerPair||holzerCourbet||holzerFourThemes||medal50||decor51||manet14||manetAcrossRooms||gleaners5||shepherdess5||room18Pair||room18Trio||operaPair||animal62||interior66||republic69||assembly69||bartholdiFloor||bartholdiVrRoute||room37Pair||room37Trio||laborAcross||lille1Pair||chatNoirWithin||chatNoirRoute||signacArchive||room40Pair||room40Trio||room32Pair||room31BoatPair||room31Pair||room30Pair||room35Pair||room34Pair||room29Pair||room29Trio||room28ClockPair||seurat38Pair||seurat38Trio||ingres1||daumier4||imaginedPast2||threeVenus||venus3||twoSources||courbet6);
  if(room28ClockPair)$('compareInsight').textContent='你已在 28 厅步行到钟窗与热尔韦《绘画评审会议》两处观察点。回望钟窗：1900 年车站的构件让旅客按时间抵达；再看评审画：沙龙制度决定哪些画有机会面对公众。请分别说出一个能从建筑史或画面直接核对的事实，再说出一个属于你的解释。馆方确认钟厅与热尔韦作品的厅级关系，但没有公开画的墙位；两处数字站点的方向与间距只是交互设计。';
  else if(compare)$('compareInsight').textContent='你已经在 36 厅走到另一处自画像数字导览点。回想刚才那张脸：两幅画里，哪一幅的背景更难与人物分开？分别找出笔触方向和颜色关系作为证据。两幅画的真实墙位未知，数字导览点仅为交互位置。';
  else if(cross)$('compareInsight').textContent='你刚从 35 厅来到 36 厅。回想雷诺阿《大裸女》的柔和边缘，再看这幅自画像中人物与背景的短笔触。这是一条跨厅比较线索；两件作品的实际墙位未知，不能据此推断它们在现场隔墙相对。';
  else if(umbrella)$('compareInsight').textContent='你已经亲自走过五层，从 34 厅的莫奈来到 39 厅的西涅克。奥赛在西涅克作品页直接提到莫奈的两幅户外人物习作。再比较伞与人物：莫奈让边缘融入流动的天气，西涅克强调平面轮廓与互补色。具体墙位仍未知。';
  else if(room30Pair)$('compareInsight').textContent='你已在 30 厅走过两幅阿让特伊河景的数字导览。《河湾》让你辨认桥和收费亭，再核对画家怎样改变了实地结构；《帆船比赛》让你追随水上的活动。比较两幅画中天空、水、桥和船各占多少空间。两幅原作均标 30 厅，数字点的间距与相对墙位是示意。';
  else if(room31BoatPair)$('compareInsight').textContent='你在 31 厅走过卡耶博特的船与德加的咖啡馆数字图像台。前者以船沿把你放进画面，后者以空桌给你留出邻桌座位。分别找出一处画面边缘，再问：身体似乎很近时，人物为何仍显得遥远？两作馆方页均标 31 厅；原作墙位与数字台距离均未核实。';
  else if(room31Pair)$('compareInsight').textContent='你在 31 厅走过两处德加数字图像台：一个用前景空桌把你放在邻桌，一个用地板斜线把你带进舞蹈教室。请指出两幅画里各一条引导视线的线，再比较人物是独处还是共同工作。馆方目前都标注为 31 厅，但数字站点间距与原作相对墙位尚未核实。';
  else if(room35Pair)$('compareInsight').textContent='你已在 35 厅走过雷诺阿与莫奈两处数字图像点。分别找一处清晰边缘和一处颜色交融的边缘：人体、软垫与崖壁、海面各怎样组织你的视线？馆方分别确认两作厅号；数字点的距离与原作墙位无关。';
  else if(room34Pair)$('compareInsight').textContent='你已在 34 厅两处数字图像点之间走过。同是苏珊娜·奥什代与伞，两幅画里围巾、伞沿和裙摆的方向怎样改变了风的感觉？请分别指出图上可见的证据。两作厅号有馆方依据，数字点与原作的相对位置无关。';
  else if(modernLifeRoute)$('compareInsight').textContent='你从 30 厅的河岸走进 31 厅的咖啡馆，再来到 32 厅的桥。先看三幅画把你放在哪里：河岸边、邻桌旁，还是面对桥与水面。德加用前景空桌和偏置人物制造城市里的疏离；莫奈用桥、船和倒影组织开放的郊外空间。请在画面上各指出一个构图证据，再想：同属现代生活，观看者的位置为何如此不同？三件作品的厅号有馆方作品页支持，数字站点和门位不代表现场墙位。';
  else if(river)$('compareInsight').textContent='你已亲自经过 30 至 32 厅，读过莫奈约 1872 年的河湾与 1874 年的桥。两幅画里都有桥、船和塞纳河，但画家让道路、天空与倒影占据的面积不同。找出一处相同的主题和一处构图上的改变；这不是两幅画在现场互相对望的证据。';
  else if(room32Pair)$('compareInsight').textContent='你在 32 厅两处数字导览点之间走过。莫奈让河面碎开的倒影呈现流动，吉约曼用雪重新组织城市道路与交通。找出两幅画各自最稳定和最易变化的部分；两个图像点的距离与朝向不是原作墙位。';
  else if(room29Trio)$('compareInsight').textContent='你步行看过 29 厅三件莫奈作品的数字导览：花田靠红点与行人引路，花园把人物放进树荫，雪景以喜鹊作焦点。指出哪些安排能在画面上直接观察，再区分 X 光和材料研究才能证实的修改。馆方确认三作的厅号，没有公开它们的相对墙位。';
  else if(room29Pair)$('compareInsight').textContent='你在 29 厅两处数字图像点之间走过。《罂粟花》用疏密不同的红色笔触和两组行人引导视线；《喜鹊》把小鸟留在大片雪景的一处焦点。馆方技术研究还证实莫奈曾遮盖原拟的房屋、改画栅栏。请分别找出画面上能直接看见的安排，与需要红外及材料检查才能知道的修改；数字点不代表两画真实的相对墙位。';
  else if(monet)$('compareInsight').textContent='你已走过 32、33、34 厅，读过莫奈 1874 年的桥与 1886 年的撑伞人物。找出桥墩和伞沿各自最清晰的边界，再看倒影与裙摆在哪里松动：画家怎样让坚固的东西与流动的光同在画面里？作品所在厅有馆方档案支持，墙位仍未知。';
  else if(seurat38Trio)$('compareInsight').textContent='你已在 38 厅走过小幅《背面模特》、大型《马戏团》和克罗斯的全身肖像。先说出你分别在多近的距离看肩背、舞台、伊尔玛的全身；再比较色点与斜线、横线怎样改变三种空间。馆方确认三作在 38 厅，数字站点的方位和间距不代表真实挂位。';
  else if(seurat38Pair)$('compareInsight').textContent='你已在 38 厅从小幅《背面模特》走到大幅《马戏团》。前者用色点塑造一个人的背部，后者让舞台曲线与看台直线形成两种节奏。指出每幅画里色点怎样服务于不同的空间；馆方确认厅号，实际相对墙位仍未知。';
  else if(mnrProvenancePair)$('compareInsight').textContent='你已在 10b 厅走过两处数字图像站。都德夫人肖像在 1941 年出售前的所有权尚未查清；《历史》所属组画的 1942 年交易链则由馆方判定为自由出售、未遭掠夺。两件都属 MNR，结论却不同。请把“已知的交易”“缺失的记录”和“研究结论”分开；图像站的方向与间距不是展厅实测。';
  else if(mnrCenterPair)$('compareInsight').textContent='你绕过 10b 厅中央的示意展架，看过画作正面与画背。正面能让你提出作者与风格的问题；画背的 1930 年展览标签则能证实一段展出和收藏时间线，却不能独自解决真伪。馆方只确认 2026 年 5 月这件作品在厅中央双面可看；10 月展位与绕行距离待核。';
  else if(dalouAcross)$('compareInsight').textContent='你已从 55 厅走到 56 厅，读过达卢的两件小型雕塑。陶土《俯卧的人》让你沿身体寻找支撑点；青铜《惩罚（三号）》把人物压进浅浮雕，并借雨果诗集的题目打开另一层意义。比较身体从背景中突出的程度，以及小稿和铸造模型各留下什么制作痕迹。两作的创作先后关系没有得到证实：前者的 55 厅记录早于《J’AI VU》开幕，后者馆方标 56 厅；两个数字点都不是已测绘的展柜。';
  else if(room56Trio)$('compareInsight').textContent='你已在 56 厅走过三处数字图像台。沿《铁匠》的脚、围裙和锤子看立体身体怎样蓄力；再看《人类机器》里矿工与木支架的挤压，以及《惩罚（三号）》的浅浮雕。请分别指出一处可见的身体线索，并区分石膏、青铜与标题给出的信息。馆方《铁匠》档案更新于秋季展览开幕前，三件原作的十月展位与相对顺序未核。';
  else if(room56Pair)$('compareInsight').textContent='你已在 56 厅走过两件浮雕的数字导览。赫特格让矿工身体与坑道支架互相挤压；达卢的小型青铜以雨果《惩罚集》为题，牵涉政治寓意和复制模型的制作。先比较人体怎样从浅浮雕里显现，再区分眼前可见的形式与馆方档案给出的题目、尺寸及铸造史。两件馆方作品页均标 56 厅，数字图像台的间距与原作展位未经确认。';
  else if(room65Pair)$('compareInsight').textContent='你已在 65 厅从卡里埃斯三十多厘米高的釉面炻器《蛙人》，走向达姆普约两米高的石质壁炉。前者邀请你靠近、绕看；后者原本属于整间私宅的室内装饰。比较表面材料、尺度与身体移动方式：美术馆为什么不能把这两件都当成平面的“画”？两件厅号有馆方依据，像素壁炉所在墙面和站点距离仍是示意。';
  else if(room61Pair)$('compareInsight').textContent='你已在 61 厅从范·德·维尔德的一把扶手椅，走向奥塔为奥贝克旅馆设计的木饰面与家具整体。比较单件家具的扶手、靠背与成套陈设中的门、墙面：曲线如何从身体尺度扩展为房间尺度？馆方将两件均标在 61 厅，但像素木面安装墙位与两处站点距离仍是示意。';
  else if(westSouthBody)$('compareInsight').textContent='你已从 61 厅一侧沿塞纳侧雕塑平台步行到 59 厅一侧，并读过两件十九世纪末作品。先看范·德·维尔德扶手椅的靠背、座面与扶手：它们预设一个将要坐下的身体；再看巴托洛梅《哭泣的小女孩》收拢的姿态：作品以身体让哀悼可见。请指出各自一处可见的形体证据，再问为什么一件需要观者想象使用，另一件邀请观者凝视。两者没有已证实的直接创作关系；夏季导览图支持平台连通，游戏中的接点、门位和作品墙位未经测绘。';
  else if(neo)$('compareInsight').textContent='你已从连接带分别走进 39 与 38 厅。比较西涅克《撑伞的女人》几乎平面的装饰曲线，与修拉《背面模特》肩背上的光和体积：同样研究并置色彩，画家却把它用在不同的视觉问题上。两厅的具体门位与作品墙位仍待核实。';
  else if(signacArchive)$('compareInsight').textContent='你已从 39 厅步行到 42 厅的档案学习站。比较西涅克油画《撑伞的女人》如何以相邻色块和曲线组织人物，与纸本《井边的女人》怎样用墨、水彩和铅笔安排人物、道路与井。两件不是已证实的草稿与成品关系：前者的馆方档案标 39 厅，后者当前未展出；42 厅站点不代表现场作品。';
  else if(room40Trio)$('compareInsight').textContent='你已在 40 厅走到三处导览，并为肖像转向。比较克罗斯的树、塞尔默斯海姆－德格朗日的桌面与拉罗什富科的脸：并置的颜色在风景里组织光，在静物里组织物件，在肖像里组织人物形体。三件作品的厅号均有馆方资料，游戏中三个站点的墙面、大小与间距仍是示意。';
  else if(room40Pair)$('compareInsight').textContent='你已在 40 厅走到两处导览。克罗斯用相邻色块组织树木和阳光，塞尔默斯海姆－德格朗日则用厚重的彩色笔触组织鱼、柠檬和桌面。找出每幅画的一组互补色，再想风景和静物为什么需要不同的空间安排。馆方确认两件作品的厅号，画面中的大小与相对墙位仍是示意。';
  else if(medal50)$('compareInsight').textContent='你沿 50 号连桥走过两处奖章数字导览。1889 年的双面世博会奖章以国家、城市和年份纪念公共事件；1900 年的单面《紫罗兰女子》则把侧影与花放进小小的浮雕。比较文字、人物和植物各占多少位置；馆方只确认两件在中层连桥，两个站点不是展柜位置。';
  else if(manet14)$('compareInsight').textContent='你已在 14 厅从《埃米尔·左拉》走到《奥林匹亚》。前者把书桌、蓝色小册子与支持马奈的文字呈现出来；后者让画中人物直接回望观众。比较“谁在看”和“谁在解释”：左拉的辩护属于作品进入公共争论的历史，不能替代你对《奥林匹亚》本身的观察。馆方确认两件作品均标 14 厅，但像素挂位和站点距离不是现场测绘。';
  else if(manetAcrossRooms)$('compareInsight').textContent='你从 14 厅《奥林匹亚》走到 18 厅《草地上的午餐》。两位前景女性都直视画外；比较花束与散落衣物、床沿与树林，以及人物和背景之间的亮暗交界。马奈在两幅画里都引用旧画，却拒绝用神话解释当代人物。馆方确认两作厅号；数字站点与过门距离未经现场测绘。';
  else if(shepherdess5)$('compareInsight').textContent='你已在 5 厅转身看过《牧羊女与羊群》，也读过《晚祷》。两幅画都有黄昏和安静的人物，却分别让编织与祈祷成为可见动作。馆方来源记录还写明《牧羊女与羊群》曾在收藏者之间与《晚祷》交换；这是画外的流转史，不是画中人物的关系。两件均标 5 厅，数字点不代表真实相对墙位。';
  else if(gleaners5)$('compareInsight').textContent=readGuides.has('milletAngelus1859')?'你已走过 5 厅三处数字点：米勒《拾穗者》让身体持续弯腰，布勒东《召回拾穗者》让队列归家，米勒《晚祷》让农活因钟声暂停。指出三幅画各自把时间放在哪里，再比较劳动者离远处丰收、家和钟楼的距离。《拾穗者》的馆方页面状态冲突，布勒东原作当前未展出；三站仅是数字观看顺序。':'你已在 5 厅从米勒《拾穗者》走到布勒东《召回拾穗者》。先比较动作：前者让三个身体反复弯向地面，后者把劳动者排成黄昏归途。再比较丰收与人的距离、光线怎样改变劳动的情绪。奥赛指出布勒东虽画出破衣与赤脚，仍把场景理想化；这两幅同题材的画不应被当成同一种农民生活记录。布勒东原作当前未展出；米勒《拾穗者》的馆方页面状态冲突，两个数字站点不代表现场原作。';
  else if(ingres1)$('compareInsight').textContent='你已在 1 厅分别读过安格尔《泉》与《帕福斯的维纳斯》。比较两幅竖幅裸体：前者用壁龛般的空间与水罐把身体固定在一条轴线上；后者用爱神、神庙和可辨认的模特面孔把肖像与神话叠合。找出每幅画最不符合自然身体的线条，再问“理想美”是否只有一种样子。馆方确认两作均标 1 厅；数字挂位和站点距离为示意。';
  else if(daumier4)$('compareInsight').textContent=readGuides.has('daumierBaillot1833')?'你已在 4 厅走到杜米埃的三处数字点。把《共和国》的政治寓意、《洗衣妇》的城市劳动场景和巴约胸像的政治讽刺并列：画布、木板油画与彩绘泥塑怎样改变人物被观看和传播的方式？馆方逐件页均标 4 厅，但三处数字点的顺序、间距及胸像展柜位置没有实测。':'你已在 4 厅读过杜米埃《共和国》和《洗衣妇》。比较两位母亲：前者以旗帜、帽子和读书的孩子让人理解一种政治理想；后者以衣物、台阶与伸出的手让人感到城市劳动的重量。两画都能承载社会意义，但一个是竞赛中的政治寓意草图，一个是具体生活场景。馆方确认两作标在 4 厅，数字挂位和站点距离不是现场测绘。';
  else if(imaginedPast2)$('compareInsight').textContent='你已在 2 厅从热罗姆《年轻的希腊人与斗鸡》走到提索《浮士德与玛格丽特相遇》。两人都用精细表面引导你相信画中的过去，但热罗姆布置古典场景中的青春与衰败，提索用仿古服装、建筑和文学故事重造另一种历史感。分别找一处最像“历史证据”的细节，再问它究竟证明了什么。馆方确认两作均标 2 厅；数字挂位与站点距离为示意。';
  else if(threeVenus)$('compareInsight').textContent='你已亲自走过 1 厅和 3 厅，看过安格尔《帕福斯的维纳斯》、卡巴内尔与布格罗两幅《维纳斯的诞生》。比较三种身体与空间：安格尔把有具体面孔的人变成女神；卡巴内尔让裸体沿海浪横向展开；布格罗让女神在竖幅中央接受周围人物和观众的目光。分别找出神话线索、身体朝向和画幅比例，再解释为什么同一题材没有固定画法。馆方作品页标明 1、3 厅，三处数字挂位不是现场测绘。';
  else if(venus3)$('compareInsight').textContent='你已在 3 厅走过两幅同名《维纳斯的诞生》。卡巴内尔 1863 年的横幅画让身体与海浪共同延伸；布格罗 1879 年的竖幅画把女神放在中央，让周围人物强化她的被观看位置。比较画幅形状、身体方向与神话配角：同题材为何能给观众如此不同的观看路线？馆方确认两件作品均标 3 厅；挂位和站点距离只是数字示意。';
  else if(twoSources)$('compareInsight').textContent='你已在底层 1 厅与 6 厅分别看过安格尔和库尔贝的《泉》。安格尔把身体安排在像壁龛的狭窄空间，库尔贝让身体接近水、岩石与家乡景观，并保留束身衣留下的痕迹。沿轮廓、皮肤和背景各找一处差别，再想“自然”在两幅画中分别是什么：理想化的寓意，还是带有个人经验的地方？两作厅号有馆方档案支持；数字墙位和过门位置仍是示意。';
  else if(courbet6)$('compareInsight').textContent='你已在 6 厅读过库尔贝《受伤的人》和《泉》。前者是画家修改多年的自我形象，用伤口与姿态制造戏剧；后者让裸体、束身衣痕迹与故乡景观同在。比较两画里身体与背景的距离：哪一幅邀请你读一个人物故事，哪一幅要求你同时看见身体和地方？馆方确认两作均标 6 厅，像素挂位与站点距离为示意。';
  else if(room18Trio)$('compareInsight').textContent='你已在 18 厅走过马奈《草地上的午餐》、莫里索《捉蝴蝶》与马奈《持扇的贝尔特·莫里索》。比较三件作品怎样处理人物与背景：一幅让古典群像在当代草地上失去稳定空间，一幅把动作融进光与空气，一幅把画家本人变成肖像中的人物。先分清画中人和作画者，再找眼神、边缘和色块作证。馆方确认厅号，三个数字站点与挂位均为示意。';
  else if(room18Pair)$('compareInsight').textContent='你已在 18 厅分别看过马奈画的莫里索肖像和莫里索自己画的《捉蝴蝶》。同一个人在一幅画里是被观看的人，在另一幅画里是组织画面的作者。比较扇子遮挡的面孔与户外人物模糊的边缘；两件作品厅号已核，数字挂位与步行距离未测绘。';
  else if(operaPair)$('compareInsight').textContent='你已在歌剧院区域从纵剖模型走到街区模型。前者把一座建筑的内部打开，后者把它放回道路和邻近建筑之间；同一个剧院，改变观察尺度就能提出不同问题。馆方确认两件模型与从上方看的展示关系，数字站点之间的距离及像素格线均未实测。';
  else if(decor51)$('compareInsight').textContent='你在 51 厅从墙面的《诗歌》走到天顶《阿波罗的战车》。先比较梯形与圆形怎样决定构图，再回头观察窗、柱和顶棚：这组画本来属于整间酒店大厅。馆方题名与建筑资料支持它们属于旧酒店大厅；《诗歌》目录的新旧展出状态冲突，当日可见性待核。游戏里的站点距离和天顶符号仅供学习。';
  else if(room68Trio)$('compareInsight').textContent='你已在 68 厅走过三处数字图像点：简·阿夫里尔在舞台上以斜线和留白表现运动；《床》用两张脸和被褥组织亲近的距离；《独自一人》把目光留在一个侧卧身体上。比较表演与私人空间里，谁能被认出姓名、谁控制观看位置。三作厅号有馆方档案支持，数字点不代表真实墙位。';
  else if(room68Pair)$('compareInsight').textContent='你已在 68 厅走到第二处数字图像台。比较《独自一人》的单个侧卧身体与《床》的两张相向面孔：床单在两幅画里怎样决定目光停留的位置？不要把两幅画读成同一人物的前后剧情。馆方现行页确认两作均在 68 厅，数字台的朝向与距离仍是示意。';
  else if(room71Pair)$('compareInsight').textContent='你已在 71 厅走到第二处数字图像台。把《林荫道》的道路与《克利希广场》的白马、花帽和暗色街景并置：一处把你沿路带进树间，一处让前景人物挡住远处。请指出每幅画中控制观看方向的形状。馆方现行页确认两件均标 71 厅；两个数字点不代表实际墙位。';
  else if(room72Pair)$('compareInsight').textContent='你已在 72 厅走到第二处数字图像台。请比较横向《暮色》中的槌球与圆舞、竖长画板中的女人与猫：画幅怎样决定你先看哪里、怎样移动视线？两件作品均由馆方现行页标为 72 厅；数字图像台的方向和距离不是实际挂位。';
  else if(room70Pair)$('compareInsight').textContent='你已在 70 厅走到第二处数字导览。德尼《缪斯们》用反复出现的树干、衣纹和人物建立节奏；博纳尔《白猫》把一个身体拉长、弓起，几乎压成装饰轮廓。分别指出一处重复和一处变形，再问它们怎样让普通自然形象离开写实比例。馆方现行作品页把两件都标为 70 厅，但两处数字点与图像挂位不是实际墙位。';
  else if(pavilionMiddlePair)$('compareInsight').textContent='你已经在 Pavillon Amont 中层展区走过两处数字导览。维亚尔在熟悉的家庭居室中描绘一个孩子，卢梭在巴黎构造出陌生的丛林；两幅画都让人物与周围环境一起成为观察对象。分别找一处人物轮廓与背景接合的边缘，再问：维亚尔的室内和卢梭的植物各怎样改变你辨认主体的速度？馆方只确认两作同属中层馆翼，不确认相邻墙面；数字点间距是交互示意。';
  else if(rousseauDenis)$('compareInsight').textContent='你已从中层 Pavillon Amont 展区范围学习点，经 F 交通核与罗丹平台走到 70 厅。卢梭利用巴黎植物园所见构筑想象中的丛林；德尼把树木和当代人物组织成神话般的装饰画面。比较两幅画的植物边缘、深度与人物尺度：哪一幅让你逐层寻找，哪一幅让你先看到平面节奏？卢梭作品只确认在中层 Pavillon Amont，未核到 61–66 的具体厅；两个数字点均非原作墙位。';
  else if(ground)$('compareInsight').textContent='你已在底层 1 厅与 3 厅分别看过安格尔和卡巴内尔。安格尔把身体安置在狭窄的竖向空间，卡巴内尔让维纳斯横卧在海浪上。比较两幅画怎样把裸体转成“理想美”：一幅依靠雕塑般的轮廓，一幅依靠神话舞台与平滑肌肤。馆方只证实厅号，具体墙位与过门位置仍是示意。';
  else if(laborAcross)$('compareInsight').textContent='你已从中层 58 厅自然主义馆藏档案走到 56 厅，读过莱尔米特《收割者的报酬》与赫特格《人类机器》。前者让收割者与支付者共处一幅大型画面，后者把矿工身体压在坑道支架之间。找出两件作品各自如何呈现劳动关系，再核对证据：赫特格作品页标 56 厅；莱尔米特原作现未展出，58 厅只是历史主题学习点，两处数字点不代表实物位置。';
  else if(holzerFourThemes)$('compareInsight').textContent='你已步行读过中层 55 厅的历史画主题、58 厅的自然主义馆藏档案、59 厅的象征主义作品，再来到底层 7 厅看库尔贝《画家的画室》。比较四处怎样选择人物、尺度与可见的社会关系：宏大事件、劳动、哀伤与画家的时代。馆方法文展页以这些主题描述《J’AI VU》的对话；已授标合同列 55、58、59、7 厅，但不证明最终灯光装置的站位或实际门位。58 厅莱尔米特原作当前未展出，数字点只是学习站。';
  else if(holzerCourbet)$('compareInsight').textContent='你已在中层 57、60 厅读过《J’AI VU》的档案文字线索，再经楼层通路来到底层 7 厅看库尔贝《画家的画室》。画家把不同社会角色聚在自己周围；霍尔泽则从许多作者的文字里提出“谁有机会留下记录”。试着分别找出画中的人物位置与文字的作者、日期，再问两种编排各留下了谁。馆方只说 LED 延伸至下层库尔贝厅，未确认它落在 6 或 7 厅；这里比较的是作品与史料，数字导览点不是装置位置。';
  else if(holzerWar)$('compareInsight').textContent='你已在 55 厅的战争主题学习点与 57 厅的文字学习点分别停留。回想历史画怎样用人物、光线与尺度把冲突组织成一个场面，再检查档案片段的作者、日期和出处。画面与文字会留下不同的证据，也各有取舍；两处数字点只安排学习顺序，不表示具体作品或装置就在这里。';
  else if(courbetPair)$('compareInsight').textContent='你已在底层 7 厅走到《画家的画室》和《奥尔南的葬礼》两个数字导览点。两幅巨画都让平常人物获得大画幅：一幅围绕正在作画的库尔贝安排社会角色，一幅把奥尔南村民放在墓穴周围。比较画面中心、人物尺度和你的观看位置；导览点不是两件作品的真实墙位。';
  else if(seinePair)$('compareInsight').textContent='你已沿塞纳画廊走过两处数字导览点：肖沙尔胸像用服饰与勋章塑造公共身份，《戴手套的女士》在正式肖像里放入短暂动作。比较两件作品如何引导目光，再问是谁决定这些肖像进入博物馆。馆方只标注“Galerie Seine”，没有证实它们分别位于 1／2 段或这两个导览点。';
  else if(salonMnrPair)$('compareInsight').textContent='你已经从 10a 走到 10b，读过《1874 年的沙龙》和都德夫人肖像。两厅虽相邻，馆方夏季图画出的共墙没有直接开口，行走需先回里尔画廊 2 再入隔壁；具体门位待核。前者把展览手册、挂画和观众编排成一幅可信却非实景测绘的画；后者要求我们看画背和交易记录，追问作品的归属。两次行走分别学习“怎样陈列”和“作品怎样来到这里”；《沙龙》只标底层 10 厅，a／b 的具体位置仍未知。';
  else if(groundRealism)$('compareInsight').textContent='你已从中央中殿的 5 厅走到塞纳侧的 7 厅。米勒把拾穗者放在近处，让远处的丰收成为社会对照；库尔贝把画家放在巨幅画的中心，让两侧的人群围绕他展开。两位画家都让普通人进入重要画面，却用不同的尺度和观看位置发问。库尔贝厅号经馆方核对；米勒《拾穗者》当季展出状态冲突，具体墙位与过门位置仍是示意。';
  else if(holzerPair)$('compareInsight').textContent='你已从 57 厅走到 60 厅的两个整展学习点。比较作者、日期与出处怎样帮助你读档案文字，再想同一段文字被刻在石上或流过 LED 时，身体停留多久。馆方英、法展页对中层厅号的列法不同，也未公布任何一句话或装置在 57／60 厅的具体站位；两处阅读点仅组织学习顺序。';
  else if(bartholdiVrRoute)$('compareInsight').textContent='你先走到临展 II 的 VR 背景资料台，再经中层 69 展区的制作史学习点，最后从 F 交通核抵达底层中央雕塑通道。三站给出三种证据：售票页说明 VR 项目的场地，展讯说明巨像如何由工坊制作，作品页确认眼前这尊青铜《自由》所在的通道。比较象征、制造与尺度；II／上游区仅为配准推定，数字点不代表 VR 设备、展品或雕塑的精确坐标。';
  else if(bartholdiFloor)$('compareInsight').textContent='你已从中层 69 展区的路线学习点，经 F 交通核走到底层中央雕塑通道。对照楼上的工坊照片和眼前这尊青铜《自由》：纪念碑的寓意与建造它的劳动分别由哪些证据说明？馆方确认的是中层展览地址与底层青铜像所在通道；两处数字导览点都不是实物坐标。';
  else if(room37Trio)$('compareInsight').textContent='你已走到 37 厅三处数字导览点。先回想《蓝衣舞者》的重复蓝色怎样连接身体，再看《绣球花》的花与人物如何共享边缘，最后沿《手持玫瑰的加布里埃尔》中花、手和面容的路径找观看中心。馆方三张现行法文作品页都标 37 厅；雷诺阿较早英文页曾标 35 厅，夏季导览图的主题分组也尚未对齐。网页厅号可能滞后于当日现场，数字点的顺序、距离和朝向均不是三件原作的挂位证据。';
  else if(room37Pair)$('compareInsight').textContent='你已在 37 厅走到德加与莫里索的两处数字学习点。比较《蓝衣舞者》怎样用重复的蓝色把几个身体连成动作，与《绣球花》怎样让人物、花和背景的边界保持松动。两件作品的馆方页面均标 37 厅，但夏季导览图把 37–40 厅概括为新印象派；此比较不推断两画同墙、相邻或当日仍在展。';
  else if(lille1Pair)$('compareInsight').textContent='你已沿里尔画廊 1 走过德拉克洛瓦《摩洛哥的渡河》和埃贝尔《疟疾》的两个数字导览点。两幅画都有水和移动的人群：一幅通过队伍的动作推进观看，另一幅把离开疫区的一家人聚在小船上。指出船、人、岸在两幅画中各占多少空间，再问旅行者的视角留下了哪些人的声音。馆方确认两作目前都标为里尔画廊 1，具体墙位和相互距离仍未知。';
  else if(chatNoirWithin)$('compareInsight').textContent='你已在 46 厅走过历史照片与萨利斯剪影的两处数字导览。照片记录一次社交聚会，锌制剪影则把创办人变成可用于表演的形象。观察两种媒介分别保留和舍弃了什么；照片原作当前未展出，剪影作品页只标 46／47 厅范围，两处数字点都不是现场位置。';
  else if(chatNoirRoute)$('compareInsight').textContent='你已沿 46 → 47 厅走过三处数字导览：聚会照片、萨利斯单人剪影和成排的鼓手剪影。先比较真实聚会与舞台人物，再看单人轮廓怎样变成群体节奏；这条路线把创作社群、影戏和后来的运动影像连起来。照片原作当前未展出，两件锌制剪影的馆方档案只标 46／47 厅范围，数字点均不是展柜位置。';
  else if(animal62)$('compareInsight').textContent='你已在 62 厅走过布加迪的石膏《行走的豹》与蓬蓬的青铜《鸭》两处数字导览。先比较轮廓如何提示动作，再看石膏与青铜各留下怎样的表面信息。试着只用姿态说出它们的差异，再说出一处被艺术家主动简化的形体；两件原作虽经馆方标注 62 厅，导览点并非真实展柜位置。';
  else if(interior66)$('compareInsight').textContent='你已在 66 厅走过一只茶碟与一整间餐厅的两处数字导览。对照小器物上的槲寄生与木饰面上的植物雕刻：图案怎样因尺寸、材料和用途改变？茶碟曾进入杂志赠品网络，餐厅则为私人别墅定制。馆方确认两件作品的厅号，Demo 的站点不代表真实展柜或木饰面的朝向。';
  else if(republic69)$('compareInsight').textContent='你已在 69 展区示意空间走到工坊照片与《共和国》的两个数字导览点。比较照片中可见的制作劳动，和镀金石膏小稿怎样把政治理想变成人形象征；再问两件作品各自没有告诉你什么。馆方作品页均标中层 69 厅，其中《共和国》还列入当季专题；两个学习点不是 69a／69b 的真实展柜位置。';
  else if(republicAcrossFloors)$('compareInsight').textContent='你已亲自从底层 4 厅与中层 69 展区之间行走，读过杜米埃和索伊图的两件《共和国》。先比较杜米埃画中哺育与读书的孩子、索伊图小像上的额带和铭文：前者偏重寓意动作，后者把政体和日期直接刻在物件上。两件作品来自不同的官方形象竞赛；馆方仅把索伊图原作标在合并的 69 厅并列入巴托尔迪展，69a／69b 分区及展柜位置未核。';
  else if(assembly69)$('compareInsight').textContent='你已走过中层 69a／69b 的两个数字学习点，读过 1876 年蒙迪工坊和 1884 年 Gaget, Gauthier & Cie 工坊的照片。比较前者记录的构件与后者的组装阶段：两张照片各能直接证明什么，还需要展讯解释什么？馆方把后一张列为整展资料，却没有给出它在 69a／69b 的展位；数字点不是现场照片位置。';
  else if(morisotCassatt)$('compareInsight').textContent='你已从底层 10 厅范围数字导览步行到塞纳侧卡萨特临展。莫里索《摇篮》中的埃德玛和布朗什确是母女；卡萨特策展解读提醒，她画中的“母亲”常是保姆，模特未必有血缘关系。比较两画的手臂、目光与观看距离，再问：亲密感来自真实身份，还是画面组织？《摇篮》仅核到 10 厅，临展作品仅核到下游区；数字点都不是墙位。';
  else if(cassattPair)$('compareInsight').textContent='你已在临展 I 的两个卡萨特数字导览点间步行。对照《绿背景上的母与子》的环抱与《弹班卓琴的少女》的演奏动作：同样使用粉彩，女性在两件作品中分别做什么？后一件还与已失落的《现代女性》大型壁画相连。馆方把两作都标在临展下游区；下游区配准为 I 是跨来源推定，资料台不代表作品墙位。';
  else if(cassatt)$('compareInsight').textContent='你已步行经过底层 13 厅与塞纳侧临展 I，并读过德加《家族肖像》和卡萨特《绿背景上的母与子》。德加用室内人物的间距制造紧张；卡萨特让环抱与粉彩触感组织亲近。馆方只把卡萨特粉彩标在“临展下游区”；将其配准为 I 属跨来源推定，数字点不是墙位。';
  else if(eightAMedia)$('compareInsight').textContent='你已在 8a 厅走到两处数字导览点，分别看过弗罗芒坦《尼罗河景》和贝阿托《一群骆驼》。油画与蛋白相纸都把埃及缩进一个画框：一件让天空占大部分画面，一件的馆方别题点出人、骆驼与神庙。指出两件作品各自留下和排除的信息；贝阿托照片较新馆方检索快照标为未展出，弗罗芒坦十月位置仍待核。这是数字比较，不表示原作同厅。';
  else if(egypt)$('compareInsight').textContent='你已沿里尔画廊从 8a 走到 8b，读过弗罗芒坦两幅埃及题材作品。《尼罗河景》让天空占据大部画面，《埃斯纳的回忆》用明暗分开河水与树荫下的人。馆方确认《埃斯纳》参加 1876 年沙龙；同场的另一幅尼罗河景尚不能与眼前 8a 这件等同。两件在此仅作画法比较：8a 作品页标本厅；《埃斯纳》法文页标 8b，英文与意大利文页却标未展出，当季位置仍待核。数字点与门位都是示意。';
  else if(leGraySky)$('compareInsight').textContent='你已走过 8a 与 8c 的两个数字导览点。弗罗芒坦用油画让天空占据大半画面；勒格雷用摄影的取景、负片和印相让天空成为主角。分别指出地平线怎样组织观看，再核对制作材料。勒格雷这张照片当前未展出，这条比较路线不是两件原作的现场相对位置。';
  else if(eightCTrio)$('compareInsight').textContent='你已在 8c 厅读过馆方专题列出的三件作品。沿《孤独》的船与空水面、《灯光下的晚餐》的背影与灯光、《恳求者》伸出的手臂，分别指出空间怎样让一个人的处境可被观看；再说出哪些情绪仍无法从图像确定。三处数字点不代表原作的相对站位。';
  else if(eightC)$('compareInsight').textContent='你已在 8c 厅走到两个数字导览点。瓦洛东用灯光和背影保留人物之间的距离；克洛岱尔让伸出的手臂把身体与周围空间连起来。各指出一处确实可见的证据，再说说为什么“孤独”或“恳求”不能只凭标题来判断。两个导览点是学习设施示意，不表示原作在这两处。';
  else if(room12Pair)$('compareInsight').textContent='你已在 12 厅走到马奈《阳台》和提索《两姐妹》的两处数字导览点。先分别指出人物的站位、衣饰与背景如何占据画面：提索用接近真人的全身尺幅与公园场景让观众观看两位当代女性，马奈则让绿色栏杆、暗门洞与分散的目光压过现成情节。两件作品都由馆方标在 12 厅；数字点之间的距离和两画墙位没有现场依据。';
  else if(lilleModern)$('compareInsight').textContent='你已经从中央中殿走进 12、13 厅。马奈把人物放在阳台和栏杆后，让他们同处一景却没有共同情节；德加把一家人放在室内，借门框、镜子和间距制造紧张。两幅画都让相近的人显得疏离，但证据分别来自公共空间的目光与家庭内部的构图。作品厅号经馆方作品页核对，具体墙位和两厅门洞仍是示意。';
  else if(pavilion)$('compareInsight').textContent='你已经在 Pavillon Amont 的三、四层各走进一处新艺术展区。卡斯特纳的椅子把人脸、花枝和承重结构结合，卢斯的咖啡馆椅子则简化成熟的弯木类型。两件家具所在楼层经馆方作品页核对，具体陈列位置与电梯门位仍为示意。';
  else if(wing)$('compareInsight').textContent='你已从 36 厅走过咖啡厅转角来到 38 厅。回想梵高《铜瓶中的皇冠贝母》的点状背景，再看修拉如何把小色点用到身体的光与体积上。两件作品的墙位都没有现场证据。';
  $('nextChapter').textContent=chapter===2?'重读第一节 ↺':'下一节　'+current.chapters[chapter+1].title+' →';
  $('deepGuideHint').textContent=$('compareInsight').hidden?'作品细节 · 艺术家的选择 · 放回美术史':'含你沿途发现的作品关联';
  stopVoice();
}
let zoomAnchor={x:50,y:50};
function fitViewerImage(){
  const stage=$('artStage'),image=$('viewerImage');
  if(!stage.clientWidth||!stage.clientHeight)return;
  const style=typeof getComputedStyle==='function'?getComputedStyle(stage):null;
  const horizontal=style?(parseFloat(style.paddingLeft)||0)+(parseFloat(style.paddingRight)||0):0;
  const vertical=style?(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0):0;
  image.style.maxWidth=`${Math.max(1,stage.clientWidth-horizontal)}px`;
  image.style.maxHeight=`${Math.max(1,stage.clientHeight-vertical)}px`;
  // Keep the main work legible beside the previous stop without stretching its aspect ratio.
  const guided=!$('tourLesson').hidden&&image.naturalWidth&&image.naturalHeight;
  image.style.width=guided?Math.max(1,Math.min(stage.clientWidth-horizontal,
    (stage.clientHeight-vertical)*image.naturalWidth/image.naturalHeight,image.naturalWidth*1.65))+'px':'auto';
}
// Alternate points are editorial observations on the image, independent of reading progress.
const otherDetails={
  monet1873poppies:{x:75,y:77,label:'坡下撑伞的人',note:'从伞边往左上方看，坡顶也有一大一小两个人。两组身影之间没有画出小路，你的视线却走过了这段坡。'},
  monetMagpie1869:{x:64,y:79,label:'雪地上偏蓝的阴影',note:'把阴影和旁边亮处的雪放在一起看。冷暖交界的地方，雪地仿佛有了起伏。'},
  monet1872basin:{x:25,y:55,label:'左岸树下的散步道',note:'顺着树影之间的亮处向远方看，再退回全图。河岸逐渐收窄，把目光引向了桥。'}
};
let viewingSecond=false;
function observation(){return viewingSecond?otherDetails[current.id]:current.focus}
function showObservation(){
  const point=observation(),multiple=!!otherDetails[current.id];
  $('detailProof').style.backgroundPosition=point.x+'% '+point.y+'%';
  $('detailStep').textContent=multiple?(viewingSecond?'观察 02 / 02':'观察 01 / 02'):'局部';
  $('switchDetail').hidden=!multiple;
  $('switchDetail').textContent=viewingSecond?'上一处':'下一处';
  $('observeDetailLabel').textContent=point.label;
  $('focusPin').style.left=point.x+'%';$('focusPin').style.top=point.y+'%';
}
function setArtOnly(active){
  if(active)window.ORSAY_STUDIO?.open(current);
  $('viewerShade').classList.toggle('art-only',active);
  $('artOnly').setAttribute('aria-pressed',String(active));
  $('artOnly').textContent=active?'返回讲解':'只看作品';
  fitViewerImage();
}
function detailIsFocused(){return !!current&&zoom>1&&zoomAnchor.x===observation().x&&zoomAnchor.y===observation().y}
function updateZoomControls(){
  const ready=$('artStage').dataset.imageState==='ready';
  const detail=ready&&detailIsFocused();
  $('focusPin').disabled=!ready;$('zoomIn').disabled=!ready||zoom>=2.5;
  $('zoomOut').disabled=!ready||zoom<=1;$('zoomReset').disabled=!ready||zoom===1;
  $('switchDetail').disabled=!ready;$('observeDetail').disabled=!ready;$('observeDetail').setAttribute('aria-pressed',String(detail));
  $('focusPin').setAttribute('aria-pressed',String(detail));
  $('observeDetail').textContent=detail?'回到全图':'放大观察';$('focusPin').textContent=detail?'−':'＋';
  if(current){
    $('focusPin').setAttribute('aria-label',detail?'回到完整画面':`放大观察：${observation().label}`);
    if(ready)$('focusNote').textContent=$('artFigure').classList.contains('studying')?'看画实验中 · 选择「恢复原图」结束对照。':detail?observation().note:`点画中标记，近看${observation().label}。`;
  }
}
function setZoom(value,x,y){
  if(value>1&&$('artStage').dataset.imageState!=='ready')return;
  zoom=Math.max(1,Math.min(2.5,value));
  if(zoom===1)zoomAnchor={x:50,y:50};else if(Number.isFinite(x)&&Number.isFinite(y))zoomAnchor={x,y};
  $('artFigure').style.transformOrigin=`${zoomAnchor.x}% ${zoomAnchor.y}%`;
  $('artFigure').style.transform=`scale(${zoom.toFixed(2)})`;updateZoomControls();
}
function observeDetail(){
  if(!current||$('artStage').dataset.imageState!=='ready')return;
  if(detailIsFocused())setZoom(1);else setZoom(1.7,observation().x,observation().y);
}
function openViewer(item){
  window.ORSAY_ALBUM?.begin(item);
  $('detailProof').style.backgroundImage='none';
  current=item;viewingSecond=false;setArtOnly(false);chapter=0;keys.clear();$('collectionReaderNav').hidden=true;
  $('deepGuide').open=false;$('workProvenance').open=false;$('readerPanel').scrollTop=0;
  $('viewerReturnContext').textContent=`停留在 ${$('roomName').textContent||'当前展厅'} · 位置保持不变`;
  $('artOnly').hidden=$('observationEntry').hidden=!remoteImageUrl(item);showObservation();
  $('viewerEyebrow').textContent=['architecture','middleArchitecture','cafeArchitecture','restaurantArchitecture','clockHallArchitecture'].includes(item.locationScope)?'READ THE BUILDING / 读懂一座建筑':item.locationScope==='programContext'?'READ THE EXHIBITION / 读懂一场展览':'LOOK CLOSER / 走近一件作品';
  readGuides.add(item.id);
  if(item.id==='restaurantArchitecture'&&room()==='museumRestaurant')restaurantReturnStage=1;
  if(item.id==='bartholdiVrContext2026')bartholdiVrRouteStage=1;
  else if(item.id==='bartholdiLibertyRoute'&&bartholdiVrRouteStage===1)bartholdiVrRouteStage=2;
  else if(item.id==='bartholdiLiberty1889'&&bartholdiVrRouteStage===2)bartholdiVrRouteStage=3;
  if(item.id==='monet1872basin'&&room()==='30'&&modernLifeRouteStage<3)modernLifeRouteStage=1;
  else if(item.id==='degas1876cafe'&&room()==='31'&&modernLifeRouteStage===1)modernLifeRouteStage=2;
  else if(item.id==='monet1874bridge'&&room()==='32'&&modernLifeRouteStage===2)modernLifeRouteStage=3;
  if(item.id==='monet1873poppies'&&room()==='29'&&emotionPaletteRouteStage===0)emotionPaletteRouteStage=1;
  else if(item.id==='degas1876cafe'&&room()==='31'&&emotionPaletteRouteStage===1)emotionPaletteRouteStage=2;
  else if(item.id==='monet1886'&&room()==='34'&&emotionPaletteRouteStage===2)emotionPaletteRouteStage=3;
  else if(item.id==='fritillaries'&&room()==='36'&&emotionPaletteRouteStage===3)emotionPaletteRouteStage=4;
  if(['danielDupuisExpo1889','yencesseViolet1900'].includes(item.id)&&room()==='50')room50NotesSeen.add(item.id);
  if(['degasBlue','morisotHydrangea'].includes(item.id)&&room()==='37')room37NotesSeen.add(item.id);
  if(item.id==='bartholdiLibertyRoute')bartholdiRouteSeen.add(item.id);
  if(item.locationScope==='programContext'&&['55','57','60'].includes(room()))holzerRoomsSeen.add(room());
  if(['bugattiWalkingPanther1904','pomponDuck1911'].includes(item.id)&&room()==='62')room62NotesSeen.add(item.id);
  if(['lachenalMistletoeSaucer','charpentierDiningRoom1901'].includes(item.id)&&room()==='66')room66NotesSeen.add(item.id);
  if(['flamantMonduitWorkshop1876','clesingerRepublic1878'].includes(item.id)&&room()==='69b')room69NotesSeen.add(item.id);
  if(item.locationScope==='groundRoom'||item.id==='bretonGleanersRecall1859')groundNotesSeen.add(item.id);
  if(item.locationScope==='groundRoom10Range'||item.locationScope==='groundMNR')groundNotesSeen.add(item.id);
  if(item.locationScope==='seineGallery')groundNotesSeen.add(item.id);
  if(item.locationScope==='temporaryExhibition')groundNotesSeen.add(item.id);
  if(item.locationScope==='pavilion'&&['kastnerChair1899','loosChair1898'].includes(item.id))pavilionNotesSeen.add(item.id);
  if(item.id==='monet1872basin'||item.id==='monet1874bridge'){riverNotesSeen.add(item.id);if(riverNotesSeen.size===2)riverCompared=true}
  if(item.id==='monet1874bridge'||item.id==='monet1886'){monetNotesSeen.add(item.id);if(monetNotesSeen.size===2)monetMotifCompared=true}
  if(item.id==='monet1886'||item.id==='signac1893'){umbrellaNotesSeen.add(item.id);if(umbrellaNotesSeen.size===2)monetSignacCompared=true}
  if(item.id==='renoir1907')room35Seen=true;
  if(item.id==='seurat1887'&&visited.has('fritillaries'))acrossWingCompared=true;
  if(item.id==='seurat1887'||item.id==='signac1893')neoNotesSeen.add(item.id);
  if(!item.readerOnly){visited.add(item.id);if(item.id in portraits){if(!firstPortrait)firstPortrait=item.id;else if(firstPortrait!==item.id)portraitCompared=true}}
  if(item.id==='self1887'&&room35Seen)crossRoomCompared=true;
  $('progress').textContent=`看过 ${readGuides.size} 处导览`;
  $('artStage').dataset.imageState='loading';$('artImageStatus').hidden=false;
  $('artImageStatusText').textContent='正在加载作品图像…';$('artImageSource').hidden=true;$('retryArtImage').hidden=true;
  $('artImageSource').href=imagePage(item);
  $('viewerImage').alt=`${item.artist||'文森特·梵高'}《${item.title}》`;
  if(remoteImageUrl(item)){$('viewerImage').hidden=false;$('viewerImage').src=imageUrl(item,1700)}else{$('viewerImage').hidden=true;$('viewerImage').removeAttribute?.('src');$('artStage').dataset.imageState='unavailable';$('artImageStatusText').textContent='这件作品的图像尚未补齐。可先阅读档案与讲解，或打开馆方页面查看。';$('artImageSource').hidden=false;}
  $('viewerTitle').textContent=item.title;$('viewerRoom').textContent=item.locationScope==='sharedRooms'?`奥赛 · 五层 46／47 厅范围的数字导览，具体展柜未知`:item.locationScope==='pavilion'?`奥赛 · Pavillon Amont ${item.floor} 层 · 数字导览，陈列位置未知`:item.locationScope==='groundExhibition'?`奥赛 · 底层 Espace Paris · ${exhibitionExpired(item)?'历史专题':'展期内'}数字导览`:item.locationScope==='groundSculpture'?`奥赛 · 底层中央雕塑通道 · 数字导览，底座位置未知`:item.locationScope==='architecture'?`奥赛 · 底层中央中殿 · 建筑导览点，站位示意`:item.locationScope==='sculptureTerrace'?`奥赛 · 中层雕塑平台 · 数字导览，站位未知`:item.locationScope==='groundRoom'?`奥赛 · 底层 ${item.room}${item.room.includes("画廊")?"":" 厅"} · 数字导览，墙位未知`:item.locationScope==='room69Exhibition'?`奥赛 · 中层 69 厅${exhibitionExpired(item)?'历史专题':'展期内专题'} · a／b 边界示意`:item.locationScope==='middleRoom'?`奥赛 · 中层 ${item.room} 厅 · 数字导览，陈列位置未知`:item.locationScope==='terrace'?`奥赛 · 中层 ${item.room} · 数字导览，具体站位示意`:item.locationScope==='collection'?`奥赛馆藏 · ${item.room} 厅历史主题导览，原件当前未展出`:item.locationScope==='gallery'?`奥赛 · 五层卡尚画廊 · ${item.room} 厅主题导览，作品厅号未核`:item.readerOnly?`奥赛 · 五层 ${item.room} 厅 · 数字导览，墙位未知`:`奥赛 · 五层 ${item.room||'36'} 展厅 · 数字导览点，真实墙位未知`;
  $('workMeta').textContent=`${item.artist||'文森特·梵高'} · ${item.year} · ${item.original}`;
  $('workQuestion').textContent=item.question;$('shortGuide').textContent=item.short;
  $('museumSource').href=item.locationEvidenceSource||item.source;$('letterSource').hidden=!(item.extraSource||item.exhibitionSource);
  $('letterSource').textContent=item.extraSource?item.extraSourceLabel||'延伸资料 ↗':item.validThrough&&exhibitionExpired(item)?'历史展讯 ↗':'当季陈列 ↗';
  if(item.locationScope==='scheduledExhibition')$('letterSource').textContent='馆方展讯 ↗';
  if(item.extraSource||item.exhibitionSource)$('letterSource').href=item.extraSource||item.exhibitionSource;
  $('exhibitionSource').hidden=!(item.extraSource&&item.exhibitionSource);$('exhibitionSource').textContent=item.exhibitionSourceLabel||(item.validThrough&&exhibitionExpired(item)?'历史展讯 ↗':'当季展览 ↗');if(item.extraSource&&item.exhibitionSource)$('exhibitionSource').href=item.exhibitionSource;
  $('restorationSource').hidden=!item.restorationSource;if(item.restorationSource)$('restorationSource').href=item.restorationSource;
  $('imageSource').href=imagePage(item);$('imageCredit').textContent=item.imageCredit?` ${item.imageCredit}`:'';
  $('artIndex').textContent=item.locationScope==='sharedRooms'?`五层 46／47 厅范围`:item.locationScope==='pavilion'?`Pavillon Amont · ${item.floor} 层`:item.locationScope==='groundExhibition'?`底层 Espace Paris`:item.locationScope==='groundSculpture'?`底层中央雕塑通道`:item.locationScope==='architecture'?`底层中央中殿 · 建筑导览`:item.locationScope==='sculptureTerrace'?`中层雕塑平台`:item.locationScope==='groundRoom'?`底层 ${item.room}${item.room.includes("画廊")?"":" 厅"}`:item.locationScope==='room69Exhibition'?`中层 69 厅${exhibitionExpired(item)?'历史专题':'展期内专题'}`:item.locationScope==='middleRoom'?`中层 ${item.room} 厅`:item.locationScope==='terrace'?`中层 · ${item.room}`:item.locationScope==='collection'?`${item.room} 厅 · 历史馆藏主题`:item.locationScope==='gallery'?`卡尚画廊 · ${item.room} 厅主题`:item.readerOnly?`${item.room} 厅 · 作品档案`:`${String(catalog.indexOf(item)+1).padStart(2,'0')} — ${catalog.length}`;
  if(item.locationScope==='clockHallArchitecture'){
    $('viewerRoom').textContent='奥赛 · 五层 28 厅钟窗 · 建筑导览，观察站位示意';
    $('artIndex').textContent='28 厅 · 建筑与作品比较';
  }
  $('viewerCredit').textContent=item.locationScope==='sharedRooms'?`${item.checkedAt} 核对的馆方作品页仅标注五层 46 与 47 厅范围，没有指出单件的具体展柜或当季陈列数量；本图为数字导览，不代表现场摆放。讲解为原创解读，图像来自奥赛馆方作品页。`:item.locationScope==='pavilion'?`${item.checkedAt} 核对的馆方作品页标注 Pavillon Amont ${item.floor} 层，但未提供具体展柜位置或墙位；${item.floor==='2'?'场景中的原作数字复制图是非现场设施，门位与图像台坐标仅为示意。':'本图只在数字导览中展示，不代表现场摆放。'}讲解为原创解读，图像来自${item.floor==='2'?'Wikimedia Commons 对应文件页':'奥赛馆方作品页'}。`:item.locationScope==='groundExhibition'?`${item.checkedAt} 核对的馆方展览页确认《Vertige》在底层 Espace Paris 展出，至 ${item.validThrough}。${exhibitionExpired(item)?'展期已结束，本页保留为历史导览；现况须重新核对。':'模型具体展柜位置未公开。'}图像来自馆方，讲解为原创解读。`:item.locationScope==='groundSculpture'?`${item.checkedAt} 核对的馆方作品页标注底层中央雕塑通道；当前底座与观看站位未公开。本图为数字导览，讲解为原创解读。`:item.locationScope==='architecture'?`${item.checkedAt} 核对的馆方建筑史文章记载中殿尺寸及改建后的路径组织。照片摄于 1986 年，不表示当前陈列；数字导览点、柱列和可走距离均未实测。讲解为原创解读。`:item.locationScope==='sculptureTerrace'?`${item.checkedAt} 核对的馆方作品页标注中层雕塑平台，具体底座、站位与场景开口未核实。本图为数字导览，讲解为原创解读。`:item.locationScope==='groundRoom'?`${item.checkedAt} 核对的馆方作品页标注底层 ${item.room} 厅，但未提供具体墙位；${/^(?:[1-7]|8a|8b|9|1[1-4]|18)$/.test(item.room)?'厅内设非现场数字图像台，图像台位置与缩放仅为演示；原作墙位待核。':'本图只在数字导览中展示，不代表现场所在墙面。'}讲解为原创解读，图像来自奥赛馆方作品页。`:item.locationScope==='room69Exhibition'?`${item.checkedAt} 核对的馆方作品页标注中层 69 厅，并列入巴托尔迪当季展；${exhibitionExpired(item)?`展期已于 ${item.validThrough} 结束，现况须复核。`:`展期至 ${item.validThrough}。`}69a／69b 的秋季分界、入口门位与作品展位均未核实，场景仅为示意；图像来自馆方，讲解为原创解读。`:item.locationScope==='middleRoom'?`${item.checkedAt} 核对的馆方作品页标注中层 ${item.room} 厅，但未提供具体陈列位置；56、60–66 厅场景显示对应作品的馆方图像缩影，67、68、70–72 厅显示对应绘画图像；画面站位与缩放仅为演示，不代表原作真实展柜或墙位。其他中层图像只在数字导览中展示。讲解为原创解读，图像来自${item.imageUrl?.includes("wikimedia.org")?"Wikimedia Commons 对应文件页":"奥赛馆方作品页"}。`:item.locationScope==='terrace'?`${item.checkedAt} 核对的馆方作品页确认本作位于中层罗丹平台，${item.id==='rodinGatesOfHell'?'馆方平台设计访谈解释其轴线与仰视关系；':''}本 Demo 的平台尺寸、站位与电梯门洞仍为示意。图像来自奥赛馆方作品页，讲解为原创解读。`:item.locationScope==='collection'?`${item.checkedAt} 核对的馆方档案明确标注此物当前未在展厅展出。本图仅作 ${item.room} 厅主题的历史数字导览，不代表现场陈列；画面分析为原创解读，图像来自奥赛馆方作品页。`:item.locationScope==='gallery'?`${item.checkedAt} 核对的馆方作品页只确认五层卡尚画廊，不确认 ${item.room} 厅或墙位。${item.room==='44'?'馆方 2026 年 12 月活动预告将《白马》列在 44 厅，不能证明 10 月已经在此。':''}本图仅作该厅主题的数字导览，不代表现场挂画；画面分析为原创解读，图像来自${item.imageUrl?'奥赛馆方作品页':' Wikimedia Commons 对应文件页'}。`:item.readerOnly?`${item.checkedAt} 核对的馆方${item.exhibitionOnly?'展览页确认此专题在':'作品页标注'}五层 ${item.room} 厅，但没有公开实际墙位；${/^(?:29|30|31|32|34|35|38|39|40)$/.test(item.room)?'厅内设非现场数字图像台，图像台位置与缩放仅为演示；原作墙位待核。':'本图仅在数字导览中展示，不代表现场所挂位置。'}${item.exhibitionOnly?'整组馆藏档案标为当前未在展厅展出；展览页仅确认选出的图稿参与陈列。':''}${item.validThrough?exhibitionExpired(item)?`该陈列于 ${item.validThrough} 结束；当前展厅内容尚未重新核对，本页保留为历史导览。`:`本厅当前陈列至 ${item.validThrough}，之后须重新核对。`:''}画面分析为原创解读；图像来自${item.imageUrl?'奥赛馆方展览或作品页':' Wikimedia Commons 对应文件页'}。`:`馆方作品页标注五层 36 厅；场景中的数字导览点并非作品真实挂位，当季墙位仍待核实。画面分析为原创导览解读。图像来自${item.imageUrl?'奥赛馆方作品页':'Wikimedia Commons 对应文件页'}。`;
  if(item.locationScope==='clockHallArchitecture')$('viewerCredit').textContent='2026-10-28 核对馆方建筑史及 2024 年钟厅展讯。馆方确认钟厅面对立面大钟，但没有公开本 Demo 的钟面比例、观看站位、门位或当季陈列照片。此图为原创示意，历史展讯不代表 2026 年展品。';
  if(item.locationScope==='middleRoom'&&item.file)$('viewerCredit').textContent=$('viewerCredit').textContent.replace('图像来自奥赛馆方作品页。','图像来自 Wikimedia Commons 对应作品文件。');
  if(item.id==='navletParis1855'){
    $('viewerRoom').textContent='奥赛 · 底层歌剧院区 · 数字复制，原作墙位未知';
    $('artIndex').textContent='底层歌剧院区 · 馆方区域级定位';
    $('viewerCredit').textContent='2026-10-27 核对的馆方法文逐件页（2026-10-04 修改）标注“底层，歌剧院区”，没有给出墙面、朝向或与模型的间距。场景中的画是非现场数字复制，不能据其坐标判断原作位置。整幅图像来自馆方逐件页，讲解为原创解读。';
  }
  if(item.id==='milletGleaners'){
    $('viewerRoom').textContent='奥赛馆藏 · 底层 5 厅主题数字导览，原作当季位置待核';
    $('artIndex').textContent='底层 5 厅主题 · 馆方状态冲突';
    $('viewerCredit').textContent='2026-10-28 核对馆方页面公开抓取：普通 URL 当日抓取版显示原作目前未展出；无缓存参数的上周抓取版显示底层 5 厅，两者均标 2026-10-19 修改。旧抓取不能证明今日陈列，原作当季位置仍待核；游戏图像台只供数字学习，不代表真实墙位。图像来自馆方，讲解为原创解读。';
  }
  if(item===room33Note&&zoneDatePhase(item)==='upcoming'){
    $('artIndex').textContent='33 厅 · 尚未开展的数字预览';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方展讯公布布拉克蒙专题于 ${item.validFrom} 至 ${item.validThrough} 在五层 33 厅展出。专题尚未开始，此前厅内陈列待核；图像只供数字预览，不代表当前墙位或展品。讲解为原创解读。`;
    $('letterSource').textContent='尚未开展的馆方展讯 ↗';
  }
  if(item.sourceCaveat)$('viewerCredit').textContent+=` ${item.sourceCaveat}`;
  if(item.id==='carpeauxSelf1859')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方法文作品页（2026-10-27 修改）标注底层里尔画廊 1；画廊内具体墙位未知。场景中的图像与观看点是非现场数字导览，缩放和位置均为示意。图像来自馆方作品页，讲解为原创解读。`;
  if(item.locationScope==='groundRoom'&&item.room==='9bis'){
    $('viewerRoom').textContent='奥赛 · 底层 9bis 厅 · 雕塑数字导览，陈列位置未知';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方逐件页标注底层 9bis 厅，但未公开展柜或底座位置。场景中的数字图像台不是原作展位；讲解为原创解读，图像来自奥赛馆方作品页。`;
  }
  if(item.id==='carpeauxAnnaBust1860'){
    $('viewerRoom').textContent='奥赛 · 底层 9 厅 · 青铜胸像数字导览，陈列位置未知';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方逐件页标注底层 9 厅，但未公开展柜或底座位置。场景中的数字图像台不是原作展位；讲解为原创解读，图像来自奥赛馆方作品页。`;
  }
  if(item.id==='daumierBaillot1833'){
    $('viewerRoom').textContent='奥赛 · 底层 4 厅 · 彩绘泥塑数字导览，展柜位置未知';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方逐件页标注底层 4 厅，但没有公开胸像展柜位置、朝向或与两幅画的真实间距。这里显示的是馆藏数字图像，场景中的图像台并非实物展柜；讲解为原创解读。`;
  }
  if(item.locationScope==='cafeArchitecture'){
    $('viewerRoom').textContent='奥赛 · 五层 Café Campana · 钟窗建筑观察点，站位示意';
    $('artIndex').textContent='五层 · 印象派画廊 → 钟窗 → 卡尚画廊';
    $('viewerCredit').textContent='馆方餐饮页确认咖啡厅位于印象派画廊出口、面向车站外立面大钟；馆方 2016 年报照片记录当时室内。照片并不证明当季桌椅或门洞位置，钟面大小与观看站位也未实测。此处图像为 2022 年第三方照片，讲解为原创解读。';
  }
  if(item.locationScope==='restaurantArchitecture'){
    $('viewerRoom').textContent='奥赛 · 中层餐厅 · 建筑观察点，站位示意';
    $('artIndex').textContent='中层 · 51 厅 → D 交通区 → 奥赛餐厅';
    $('viewerCredit').textContent='2026-10-27 核对的馆方餐饮页确认餐厅与小沙龙受历史古迹保护，天花壁画作者及当代座椅设计者。官方网页照片未标拍摄日期，不能证明当前家具布局；入口、观察点和像素壁画图案均未实测。讲解为原创解读。';
  }
  if(item.id==='dalouProneSketch1883'){
    $('viewerRoom').textContent='奥赛 · 中层 55 厅开幕前馆方记录 · 展期内位置待核';
    $('viewerCredit').textContent='馆方英文作品页于 2026-10-18 修改并标中层 55 厅；较早的法文作品页于 2026-06-18 修改，标为当前未展出。两页陈列状态冲突，且英文记录早于《J’AI VU》10 月 20 日开幕。原件此后是否仍在本厅及展柜位置都未核实。场景只展示数字图像，讲解为原创解读。';
  }
  if(item.id==='cabet1871'){
    $('viewerRoom').textContent='奥赛 · 中层 55 厅馆方目录 · 真实底座与朝向待核';
    $('viewerCredit').textContent='2026-11-11 复核馆方法英逐件页，两页均于 2026-11-02 修改并标注中层 55 厅，晚于《J’AI VU》10 月 20 日开幕。已取得开幕后馆方目录厅号；真实底座和朝向均未核，也不能保证当天在场。像素场景仅显示非现场数字图像台，讲解为原创解读。';
  }
  if(item.locationScope==='groundRoom'&&item.room==='8a'){
    $('viewerRoom').textContent='奥赛 · 底层 8a 厅历史数字导览，当季原作位置待核';
    $('artIndex').textContent='8a 厅主题 · 十月挂画待核';
    $('viewerCredit').textContent='《尼罗河景》馆方作品页标 8a 厅，但最后修改于 2026-06-04，且列入 9 月 13 日结束的 8c 厅专题；十月是否回到 8a 待核。图像台为非现场设施，不代表原作墙位。讲解为原创解读。';
  }
  if(item.id==='beatoCamels1880'){
    $('viewerRoom').textContent='奥赛馆藏 · 8a 厅历史主题数字档案，原作未展出';
    $('artIndex').textContent='8a 厅历史主题 · 贝阿托照片未展出';
    $('viewerCredit').textContent='馆方法文作品页 2026-09-13 修改的较新公开检索快照标为“当前未展出”，与 2026-05-28 曾标 8a 厅的旧快照不同。本轮直连馆方页受网站防护拦截，不能据此断定十月实时状态；这里保留数字馆藏档案，不模拟现场照片位置。讲解为原创解读。';
  }
  if(item.locationConflict){
    $('viewerRoom').textContent='奥赛馆藏 · 底层 8b 厅主题数字档案，原作当季位置有冲突';
    $('artIndex').textContent='8b 厅主题 · 当前挂位待核';
    $('viewerCredit').textContent=`${item.checkedAt} 核对：法文可读快照标底层 8b 厅；英文逐件页末次修改 2026-11-03，仍写当前未展出。法文页尾日期本次重取超时，不能当作同步更新。馆方说明位置更新可能滞后；当季位置仍有冲突。图像只作历史数字导览，不代表现场挂画、墙位或展台。`;
  }
  if(item.id==='orsayNaveArchitecture')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方馆藏页将这幅横剖面定为盖·奥朗蒂 1982 年的 1:100 设计图，原图当前未展出。它帮助辨认底层、中层与高处画廊的历史设计关系，不能证明 2026 年的门洞、栏杆、作品墙位或 Demo 的像素尺寸；图像仅在数字导览中呈现。讲解为原创解读。`;
  if(item.id==='holzerGoTogether2026'){
    $('viewerRoom').textContent=`奥赛 · 底层中央雕塑通道 · ${exhibitionExpired(item)?'历史展览手册':'展览手册'}数字索引，标牌站位示意`;
    $('artIndex').textContent='《J’AI VU》石作 7 · 底层';
    $('viewerCredit').textContent=`馆方展览手册把第 7 件石作列在底层，新闻图片与现场照片显示《GO TOGETHER》位于库图尔《罗马人的衰落》前；库图尔作品页标注中央雕塑通道。${exhibitionExpired(item)?`该展期于 ${item.validThrough} 结束，本页保留为历史资料，现况须重新核对。`:''}照片没有可换算为游戏坐标的门洞或比例尺。游戏中的标牌不是石座，确切纵向位置待现场测绘；讲解为原创解读。`;
  }
  if(item.id==='coutureRomans1847'){
    $('viewerRoom').textContent='奥赛 · 底层中央雕塑通道 · 作品数字导览，标牌站位示意';
    $('artIndex').textContent='底层中轴 · 历史绘画';
    $('viewerCredit').textContent='馆方现行作品页标注《罗马人的衰落》在底层中央雕塑通道；2026 年《J’AI VU》展览现场照片显示它与《GO TOGETHER》石座同框。画作的确切墙段、观看距离及本数字标牌坐标未实测。图像来自 Wikimedia Commons，讲解为原创解读。';
  }
  if(item.id==='orsayMiddleTerraceView'){
    $('viewerRoom').textContent='奥赛 · 中层塞纳侧平台 · 建筑观察点示意';
    $('artIndex').textContent='中层平台 → 底层中殿';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方建筑史明确记载中层露台俯瞰中央通道、底层展厅位于通道两侧。图片摄于 1986 年，不是当前栏边视角；观察点、栏杆、可见角度和游戏距离未测绘。讲解为原创解读。`;
  }
  if(item.locationScope==='scheduledExhibition'){
    $('viewerRoom').textContent=`奥赛 · 五层 ${item.room} 厅 · 馆方公布展期的数字导览，墙位未知`;
    $('artIndex').textContent=`${item.room} 厅 · ${exhibitionExpired(item)?'历史展讯':'公布展期'}作品`;
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品档案目前标注“未在展厅展出”；另据馆方展讯，本作拟参与 ${item.validFrom} 至 ${item.validThrough} 的 ${item.room} 厅陈列。${parisDay()<item.validFrom?'展期尚未开始。':exhibitionExpired(item)?'公布展期已结束，当前状态待核。':'展期内的实际展出、排列与墙位仍需现场复核。'}此图仅供数字导览；图像来自奥赛馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='caranDrums')$('viewerCredit').textContent+=' 馆方电影专题页的“当前节目”与已结束的 2025 年 47 厅放映展讯冲突；2026 年当季节目仍待核实。';
  if(item.id==='guillauminValhubert1880')$('viewerCredit').textContent+=' 馆方 2025 年气候专题路线图曾标 42 厅，现行逐件档案标 32 厅；本 Demo 采用较新的逐件位置。图像是 2022 年拍摄的原作照片，不能证明 2026 年具体墙位。';
  if(item.id==='cormonCain1880'){
    $('viewerRoom').textContent='奥赛 · 中层 55 厅作品数字导览，原作墙位待核';
    $('artIndex').textContent='55 厅 · 开幕后馆方目录，非现场墙位';
    $('viewerCredit').textContent=`${item.checkedAt} 复核馆方法英逐件页，均标中层 55 厅，最后修改于 2026-11-05，晚于《J’AI VU》10 月 20 日开幕。已取得开幕后目录厅号；馆方 2026 年 3 月访谈及 2026-10-19 记录保留为历史依据。本图像台是非现场设施，墙位与当天陈列待核；图像来自馆方，讲解为原创解读。`;
    $('viewerCredit').textContent+=` 《J’AI VU》法文展页把 55–59 厅列为场地，英文展页只列 57／58／60；${holzerStatus()}。本厅秋季陈列与真实站位须重新核实。`;
  }
  if(item.id==='bastienLepageHaymaking1877')$('viewerCredit').textContent=`${item.checkedAt} 打开的馆方作品页标注“中层 58 厅”，页面最后修改于 2026-10-19；本 Demo 的图像台是非现场设施，不能据此推断原作所在墙面、朝向或当天是否可见。图像来自馆方，讲解为原创解读。`;
  if(item.locationScope==='middleRoom'&&['56','59'].includes(item.room)){
    $('viewerCredit').textContent+=` 《J’AI VU》法文展页把 55–59 厅列为场地，英文展页只列 57／58／60；${holzerStatus()}。本厅秋季作品陈列、展览设备与真实站位须重新核实。`;
  }
  if(item.id==='damptKnightFireplace1906')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页明确把壁炉标在中层 65 厅，2024 年馆方重布展说明确认该区由整套室内装饰组织空间。游戏中的壁炉像素轮廓仅用于提示作品类型，不描绘原作细节，也不代表所在墙面、尺寸或朝向。图片来自馆方，讲解为原创解读。`;
  if(item.id==='hortaAubecqEnsemble1904')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方总档案将奥贝克旅馆木饰面与家具标在中层 61 厅；2024 年馆方重布展说明确认这套室内装饰参与组织展区。游戏中的木面轮廓是空间意象，不代表原宅原样、现时安装墙位或房间比例。图片来自馆方，讲解为原创解读。`;
  if(item.id==='danethanAquarelles1888')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方逐件档案将《水彩画》标在中层 61 厅，页面修改于 2026-08-25；2025 年馆方策展文章记载它当时在 69 厅。游戏中的图像台是非现场设施，不代表现在的墙位。图像来自馆方，讲解为原创解读。`;
  if(item.locationScope==='archiveContext'){
    $('viewerRoom').textContent='奥赛 · 五层 42 厅档案学习站 · 原作当前未展出';
    $('artIndex').textContent='42 厅 · 馆藏档案，非现场陈列';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页明确标注本作当前未在展厅展出。2026 夏季导览图有 42 厅编号，但没有单独的图例主题；当季作品及墙位尚未核实。此图只用于纸本作品学习，绝不代表原作挂在本厅。另有现行作品页写“41–42 厅”合并范围，同时注明纸本保存在卢浮宫纸本部门；不能据合并标签推断本厅挂画。图像经奥赛馆方作品页提供；卢浮宫纸本档案另记馆藏号 RF 37071 Recto。讲解为原创解读。`;
  }
  if(item.locationScope==='exhibitionRoute'){
    $('viewerRoom').textContent=`奥赛 · 中层 69 展区${exhibitionExpired(item)?'历史专题':'展期内'}路线学习点 · 69a／69b 分界待核`;
    $('artIndex').textContent='中层 69 → 底层中央雕塑通道';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方展讯只确认展览位于中层 69 厅，未区分 69a／69b；所示 1889 年青铜《自由》的馆方作品页标注底层中央雕塑通道。此处只是整展路线学习点，不表示雕像在 69a。照片摄于 2014 年，来自 Wikimedia Commons，不能证明当前底座或展览布置。${exhibitionExpired(item)?`展期已于 ${item.validThrough} 结束，69 厅现况须复核。`:`馆方公布展期至 ${item.validThrough}。`}讲解为原创解读。`;
  }
  if(item.locationScope==='exhibitionContext'){
    $('viewerRoom').textContent=`奥赛 · 中层 69 厅${exhibitionExpired(item)?'历史专题':'展期内'}整展资料 · 69a／69b 分区待核`;
    $('artIndex').textContent='中层 69 厅 · 工坊历史照片';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方巴托尔迪展讯列出费尔尼克 1884 年工坊照片，来源为 Musée Bartholdi；展览地点只写中层 69 厅，没有指出照片在 69a／69b 哪一区或是否在此数字点附近。${exhibitionExpired(item)?`展期已于 ${item.validThrough} 结束，现场现况须复核。`:`公布展期至 ${item.validThrough}。`}本图是整展学习资料，不代表现场摆位；讲解为原创解读。`;
  }
  if(item.id==='marvilleVercingetorix1865')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标中层 69 厅，并列入 2026–2027 年巴托尔迪展；未指明 69a／69b 分区及原作展位。这里的数字图像台和行走顺序均为示意。照片摄于 1865 年，拍摄者是马维尔；画中雕像由艾梅·米耶创作。图像来自馆方，讲解为原创解读。`;
  if(item.id==='soitouxRepublic1850')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标中层 69 厅，并列入 2026–2027 年巴托尔迪展；没有提供 69a／69b 分区或展柜位置。这里的数字图像台不是实物位置。馆方档案记载其材料为棕红色铜电铸，图像来自馆方，讲解为原创解读。`;
  if(item.id==='bartholdiLiberty1889')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注底层中央雕塑通道，未给出当前底座坐标。此处只是数字导览点；图像来自馆方档案，摄影署名见图像来源，不能当作当季陈列照；讲解为原创解读。`;
  if(item.locationScope==='seineGallery'){
    $('viewerRoom').textContent='奥赛 · 底层塞纳画廊范围数字导览 · 1／2 分段未核';
    $('artIndex').textContent='底层塞纳画廊 · 作品分段未知';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页仅标注底层“Galerie Seine”，未注明画廊 1／2、墙位或底座。此处数字导览点按画廊主题组织学习，不代表原作实际位于小人面前或本段；图像来自奥赛馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='courbetBurial1849')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注底层 7 厅；馆方 2026 年修复说明确认本作目前在更名为“西尔万·阿米克厅”的 7 厅展示。作品墙位与两处数字导览点的实际对应关系未核实；作品页图像不保证反映修复后的色彩。讲解为原创解读。`;
  if(item.locationScope==='groundRoom10Range'){
    $('viewerRoom').textContent='奥赛 · 底层 10 厅范围数字导览 · a／b 未对应';
    $('artIndex').textContent='底层 10 厅 · 具体分段待核';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注底层“Salle 10”，未区分 10a／10b，也没有公开墙位。此处数字导览点仅供学习该区主题，不代表原作挂在 10a 或小人面前；图像来自奥赛馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='morisotCradle1872')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页仅标底层“Salle 10”，未区分 10a／10b 或公开墙位；此数字导览点不代表原作位置。图像来自 Wikimedia Commons 对应作品文件（公有领域标记）；讲解为原创解读。`;
  if(item.locationScope==='pavilionMiddleRange'){
    $('viewerRoom').textContent='奥赛 · 中层 Pavillon Amont 范围 · 数字导览，具体厅号与墙位未知';
    $('artIndex').textContent='中层 Pavillon Amont · 展区范围';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页只标中层 Pavillon Amont，未指明 61–66 厅中的哪一厅或实际墙位；场景中的数字图像台是学习点，不代表原作挂位。图像来源请见下方署名与链接；讲解为原创解读。`;
  }
  if(item.id==='fritelPoetry1900')$('viewerCredit').textContent=`馆方历史题名给出旧酒店节庆大厅西北墙饰。2026-11-12 补核时，同一档案的旧抓取版标 51 厅，较新正文则写未展出（档案修改于 11-02）；当日可见性待核，不能据此推断固定壁画被拆移。游戏场景未与真实墙面方位配准。图像来自馆方，讲解为原创解读。${feteActivityPhase()==='upcoming'?' 馆方预告假期活动自 2026-10-17 开始；此前厅内用途待核。':feteActivityPhase()==='ended'?' 馆方此前在本厅举办的假期活动已于 2026-11-01 结束；当前厅内用途待复核。':' 馆方公布本厅假期活动安排至 2026-11-01；活动设施的具体位置没有核实，场景未复刻其布置。'}`;
  if(['fritelPoetry1900','fritelApollo1900'].includes(item.id)){
    $('viewerRoom').textContent=`奥赛 · 中层 51 厅 · 原建筑${item.id==='fritelApollo1900'?'天顶圆画':'西北侧墙面装饰'}`;
    $('artIndex').textContent=`51 厅 · ${item.id==='fritelApollo1900'?'天顶':'墙面'}装饰`;
  }
  if(item.id==='fritelApollo1900')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方档案明确标注本作是 51 厅天顶圆画，直径 120 厘米；画布贴附于灰泥。游戏中的圆形符号、观看点和建筑比例均为示意，没有配准真实位置与朝向。图像来自馆方，讲解为原创解读。`;
  if(item.locationScope==='groundMNR'){
    $('viewerRoom').textContent='奥赛 · 底层 10b 厅 · MNR 来源研究专题';
    $('artIndex').textContent='底层 10b 厅 · MNR';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方专题页将本作列入底层 10b 厅陈列，作品档案仅标${item.id==='puvisHistory1866MNR'?'底层里尔画廊 2':'底层 10 厅范围'}。展厅为轮换陈列，具体墙位和画背朝向未核实；图像来自馆方，讲解为原创解读。`;
  }
  if(item===room10bMountainNote)$('viewerCredit').textContent='馆方 2026 年 5 月开厅专题将 MNR 527 列入 10b 厅十三件作品；作品档案仅标底层 10 厅范围。十月是否仍在本厅及具体挂位未核实；此处为数字图像台。馆方画背研究记录旧署名和来源疑问，讲解为原创解读。';
  if(item===room10bCenterNotes.front||item===room10bCenterNotes.back){
    $('viewerCredit').textContent=`馆方 2026 年 5 月专题明确记录 MNR 528 当时置于 10b 厅中央、正反两面可看；现行作品页只标底层 10 厅，不能据此确认 10 月仍在同一展位。小人绕行路线、展架大小与朝向是示意。${item===room10bCenterNotes.back?'此图是馆方所摄画背细节，不是整幅背面的实景测绘。':'馆方现将作者列为匿名、曾归塞尚；真伪研究尚有讨论。'}讲解为原创解读。`;
  }
  if(item.locationScope==='middlePasserelle'){
    $('viewerRoom').textContent='奥赛 · 中层连桥 · 50 奖章画廊数字导览';
    $('artIndex').textContent='中层连桥 · 奖章画廊';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页仅将本作标在“中层连桥”；馆方导览图将奖章画廊标为 50。作品在 50 区哪一处展柜及朝向未核实，场景展柜是示意。图像来自奥赛馆方作品页，讲解为原创解读。`;
  }
  if(item.locationScope==='temporaryExhibition'){
    $('viewerRoom').textContent='奥赛 · 底层卡萨特整展数字导览 · 临展 I 推定';
    $('artIndex').textContent='底层临展 · 整展学习线索';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标“底层临展下游区”；${item.endOfExhibition?'馆方策展说明将本作放在展览尾声；':''}馆方游客图与施工期文件均显示 7 厅通往临展 I／下游区，据此跨来源推定 I 为下游区，尚非当季现场确认。墙位未公开。场景的八段步行顺序参考 2025 年 APS 初步设计，开幕后分隔与动线未实测。${exhibitionExpired(item)?`展期已于 ${item.validThrough} 结束，现况须重新核对。`:`展期至 ${item.validThrough}。`}资料台只在临展 I 提供整展档案，场景不显示原作复制图。图像来自馆方作品页，讲解为原创解读。`;
  }
  if(item.locationScope==='temporaryVrContext'){
    $('viewerRoom').textContent='奥赛 · 临展 II · 巴托尔迪 VR 背景导览（位置推定）';
    $('artIndex').textContent='底层临展 · 上游区候选';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方售票页确认 VR 在底层 Galerie Seine Amont、需另购票；II 为按下游区推定位置作出的互补推定，尚非馆方直接编号配准。此图是馆藏《自由》的资料图，不是 VR 画面；场景不模拟头显、设备、布展或真实站位。${exhibitionExpired(item)?`项目展期已于 ${item.validThrough} 结束，现况待核。`:`售票页所列项目至 ${item.validThrough}。`}`;
  }
  if(item.locationScope==='programContext'){
    $('viewerRoom').textContent=item.id==='holzerWarHistory55'?'奥赛 · 中层 55 厅 ·《J’AI VU》主题学习点，非现场展位':item.id==='holzerArchiveVoices'?'奥赛 · 中层 57 厅 · 遮盖画主题数字学习点':'奥赛 · 中层《J’AI VU》整展学习入口 · 57／58／60 厅';
    $('artIndex').textContent=item.id==='holzerWarHistory55'?`${exhibitionExpired(item)?'历史专题 · ':''}55 厅 · 历史画与战争主题`:item.id==='holzerArchiveVoices'?`${exhibitionExpired(item)?'历史专题 · ':''}57 厅 · 新闻资料包指明 2 大画＋34 小画`:exhibitionExpired(item)?'中层历史专题 · 57／58／60 厅范围':'中层展期内专题 · 57／58／60 厅范围';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方英文展页列 57、58、60 厅，法文展页的场地字段写 55–59 厅，还提到一间未给厅号的塞纳河侧独立展室；两页及手册另提及下层库尔贝厅，6／7 厅归属未指明。图像、文字、石凳和 LED 的具体位置待核。${holzerStatus()}；${exhibitionExpired(item)?`馆方展期已于 ${item.validThrough} 结束，现况待核。`:`馆方公布展期至 ${item.validThrough}。`}此处是整展学习入口，${item.id==='holzerWarHistory55'?'图像是卢梭《战争》的馆藏复制，并非 55 厅现场照片；馆方逐件页标未展出，10 月 20 日照片未标厅号，10 月 26 日独立作者指认 55 厅但照片未见厅牌。':item.id==='holzerStoneAndLight'?'图像是馆方 2026 年 10 月发布的展览现场照片，但页面没有标厅号，不能把图中的 LED 定位为 60 厅。':'图像是馆方 2026 年 10 月发布的展览现场照片，但页面没有标厅号，不能把图中的 LED 定位为 57 厅。馆方 10 月 19 日新闻资料包第 22–23 页直接指名 57 厅两幅大画与三十四幅小画；10 月 26 日独立现场报道亦指向本厅，但逐件题名、墙位和开幕后每天的状态待核。'}讲解为原创解读。`;
    if(item.id==='holzerWarHistory55')$('viewerCredit').textContent+=' 馆方 10 月 19 日新闻资料包第 22 页直接指名 55 厅安排八幅大幅遮盖画，确认战争主题厅号；资料包未给逐件画名、墙位或开幕后每天的在场状态。10 月 20 日现场照片拍到卢梭《战争》与 LED、遮盖绘画同处战争厅，却没有标厅号；10 月 26 日独立现场作者指认该战争厅为 55 厅，随文照片仍未见厅牌。馆方 10 月 16 日更新的《战争》逐件页仍写未展出。单一目击指认暂作候选，不能据此确认墙位。';
  }
  if(item.id==='devambezCharge1902Archive'){
    $('viewerRoom').textContent='奥赛 · 中层 57 厅 · 馆藏档案数字图像，原作未展出';
    $('artIndex').textContent='57 厅 · 历史馆藏学习点，非当季画位';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页（2026-09-29 更新）明确写原作目前未在展厅展出；馆方旧教学路线曾把它列在 57 厅，不能延用为 2026 年挂位。图像台的位置、朝向和与霍尔泽学习点的距离都是示意。图像来自馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='bashkirtseffMeeting1884'){
    $('viewerRoom').textContent='奥赛 · 中层 57 厅 ·《一个集会》数字档案，展后陈列待核';
    $('artIndex').textContent='57 厅 · 馆方展前厅号，非当季墙位';
    $('viewerCredit').textContent=`${item.checkedAt} 重开馆方法英作品页，两页均标中层 57 厅；作品档案末次修改 2026-10-19，早于《J’AI VU》10 月 20 日开幕。11 月 11 日补核英文正文仍标 57 厅，策展短文已于 11 月 4 日更新；档案末次修改字段与法文正文本次重取超时，前述 10 月 19 日为此前记录，不能把短文更新当作展后位置确认。数字图像台不代表原作当前在本厅、与霍尔泽装置相邻或挂在眼前墙上。图像来自馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='dalouForgeron1886'){
    $('viewerRoom').textContent='奥赛 · 中层 56 厅 ·《铁匠》数字档案，秋季实物位置待核';
    $('artIndex').textContent='56 厅 · 展前馆藏厅号，非当季展柜坐标';
    $('viewerCredit').textContent=`${item.checkedAt} 重开馆方逐件页，页首标中层 56 厅，但档案末次修改于 2026-06-18，早于《J’AI VU》10 月 20 日开幕；不能据此确认十月仍在该厅。图像来自馆方作品页，数字图像台和与另两件作品的距离均为学习示意，讲解为原创解读。`;
  }
  if(['bugattiWalkingPanther1904','pomponDuck1911'].includes(item.id)){
    $('viewerRoom').textContent='奥赛 · 中层 62 厅 · 数字导览，展柜位置未知';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注中层 62 厅，但未公布具体展柜、朝向或与另一件动物雕塑的实际相对位置。两个数字导览点仅供行走比较，不代表现场摆位；图像来自馆方作品页，讲解为原创解读。`;
  }
  if(item.id==='lhermitteHarvestPay1882')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页（2026-10-05 更新）明确标注原作当前未展出；馆方 2026 夏季导览图仍将 58 厅列为自然主义区域。《J’AI VU》秋季场地的英文、法文厅号口径互有冲突，本数字点只供馆藏与美术史学习，不代表原作在 58 厅。图像来自 Wikimedia Commons 对应作品文件，讲解为原创解读。`;
  if(item.id==='degasBlue')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注五层 37 厅；馆方 2026 夏季导览图却把 37–40 厅归入新印象派区域，主题版本尚未对齐。此处是数字导览点，不代表作品当前挂在小人面前或这面墙上；图像来自馆方，讲解为原创解读。`;
  if(item.id==='morisotHydrangea')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标注五层 37 厅，最后修改于 2026-10-19；馆方夏季导览图却把 37–40 厅归入新印象派区域，主题版本尚未对齐。此处是数字导览点，不表示原作在此墙、与德加相邻或当日仍在展。图像为 Wikimedia Commons 对应作品文件，讲解为原创解读。`;
  if(item.id==='renoirGabrielle')$('viewerCredit').textContent=`${item.checkedAt} 核对的馆方法文作品页（2026-09-29 修改）标五层 37 厅，较早的英文页（2026-08-31 修改）标 35 厅；馆方夏季导览图的主题分组也尚未对齐。此处是数字导览点，不表示原作在此墙、与另外两件作品相邻或当日仍在展。图像来自馆方作品页，讲解为原创解读。`;
  if(item.room==='8c'&&item.exhibitionOnly){
    const phase=programPhase(evidence.programs.echosInvisible8c);
    $('viewerRoom').textContent='奥赛 · 底层 8c 厅 ·《Échos de l’Invisible》专题数字导览';
    $('artIndex').textContent=`底层 8c 厅 · ${phase==='upcoming'?'未开展专题预览':phase==='ended'?'历史专题导览':'当季专题'}`;
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方展览页列本作于底层 8c 厅《Échos de l’Invisible》，作品页也标注 8c 厅。${phase==='upcoming'?`专题公布从 ${evidence.programs.echosInvisible8c.starts} 开始；此前厅况未核。`:phase==='ended'?`展期已于 ${item.validThrough} 结束；现况须重新核对。`:`展期至 ${item.validThrough}。`}具体墙位、视频设备与房间布局未获证实，本图仅供数字导览，不代表原作在眼前。图像来自馆方，讲解为原创解读。`;
  }
  if(item.id==='leGrayBrick1856Archive'){
    $('viewerRoom').textContent='奥赛 · 底层 8c 厅 · 勒格雷馆藏档案数字导览';
    $('artIndex').textContent='底层 8c 厅 · 馆藏档案，原作未展出';
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方作品页标这张 1979 年入藏的《双桅船》当前未在展厅展出；馆方仅把勒格雷专题的场地公布为 8c 厅，没有确认本照片进入该展。此数字点只为理解摄影史设置，不表示原作位置或展柜。图像来自馆方，讲解为原创解读。`;
  }
  if(item.locationScope==='tower'){
    $('viewerRoom').textContent=`奥赛 · ${item.floor} 层 T 建筑展区 · 历史数字导览`;
    $('artIndex').textContent=`${item.floor} 层 · T 塔楼`;
    $('viewerCredit').textContent=`${item.checkedAt} 核对的馆方导览图将 T 标为建筑展区，且在中层与五层都标有楼梯；2007 年访客研究记录了经塞纳侧塔楼从中层到五层的路线。画面为 1986 年馆方档案照片，并非塔楼内景或 2026 年现场。两端对应为跨来源推定；门位、踏步、展品位置和当日通行均未核实。`;
  }
  if(item.collectionSupplement||window.ORSAY_COLLECTION_UI?.additions.some(work=>work.id===item.id)){
    const zoneId=item.zoneId||item.zoneIds?.[0]||currentAtlasZoneId(),floor=String(zoneId||'').match(/^(-?\d+)-/)?.[1]||floorNumber(player.zone);
    const indexed=item.status==='index-location-unconfirmed'||item.evidenceMethod==='official-page-index';
    const conflict=item.status==='location-conflict';
    const scenePlacement=window.ORSAY_COLLECTION_UI?.hasScenePlacement(item,zoneId);
    $('viewerRoom').textContent=`奥赛 · ${floor} 层 · ${walkZoneLabel(zoneId)||item.room}`;
    $('artIndex').textContent='作品细看';
    $('viewerCredit').textContent=`${item.checkedAt} 查阅：${conflict?item.locationConflict:indexed?`馆方检索索引标注「${item.locationText||item.room}」，尚未由逐件页正文确认，不能据此认定当季在展。`:`馆方逐件页标注「${item.locationText||item.room}」。网页记录不等于当日现场核验。`}${item.locationEvidenceNote?`${item.locationEvidenceNote} `:''}${scenePlacement?'漫游中的图像为数字陈列':'本件收入数字作品册'}，尚未确认实际墙面、朝向或相邻作品。${item.inventoryNumber?`藏品编号：${item.inventoryNumber}。`:''}${item.imageCredit?`图像：${item.imageCredit}。`:''}讲解为原创阅读建议，事实以链接中的馆方档案为准。`;
  }
  $('focusPin').hidden=!remoteImageUrl(item);

  $('focusPin').setAttribute('aria-label',`放大观察：${item.focus.label}`);
  $('focusNote').textContent=remoteImageUrl(item)?`点击画面上的标记，观察「${item.focus.label}」。`:'图像尚未补齐；可先阅读作品档案与讲解。';
  $('addTrip').hidden=item.id!=='bedroom';$('addTrip').textContent=tripSaved?'✓ 已加入行程单':'＋ 加入跨馆行程';
  window.ORSAY_STUDIO?.open(item);
  window.ORSAY_GUIDE?.showLesson(item);
  setZoom(1);renderChapter();renderReadingProgress();renderJournal();$('viewerShade').classList.add('open');$('closeViewer').focus();window.ORSAY_ALBUM?.opened(item);requestVisitSave();
}
function closeViewer(){window.ORSAY_ALBUM?.leaving();window.ORSAY_STUDIO?.clear();stopVoice();$('viewerShade').classList.remove('open');$('artStage').dataset.imageState='idle';$('artImageStatus').hidden=true;$('viewerImage').src='';if(!window.ORSAY_COLLECTION_UI?.returnToShelf())focusWalkingSurface()}
function renderJournal(){
  renderReadingHistory();
  renderItinerary();
  const trips=tripSaved?'<div class="note-card"><small>PARIS → CHICAGO / 跨馆线索</small><h3>另一间阿尔勒的卧室</h3><p>芝加哥艺术博物馆藏 1889 年较大的《卧室》版本。将来走进那座馆时，再比较它与奥赛版本的颜色、墙上挂画与空间感。</p></div>':'<div class="note-card"><small>跨馆线索</small><h3>还没有记下下一座馆</h3><p>在奥赛 36 展厅靠近《阿尔勒的卧室》，阅读讲解时可以记下芝加哥的另一个版本。</p></div>';
  $('tripCards').innerHTML=trips;
  $('compareCard').innerHTML=portraitCompared?'<div class="note-card"><small>WALK & COMPARE / 走过一间展厅</small><h3>两幅自画像，相隔两年</h3><p>你走到另一幅画前并改变了面向。现在回想两张脸与背景：分别指出一处颜色关系和一组笔触，再说说它们怎样改变人物的形象。两幅作品的实际墙位仍待核实。</p></div>':firstPortrait?`<div class="note-card"><small>WALK & COMPARE / 继续寻找</small><h3>还有另一幅自画像</h3><p>你看过《${portraits[firstPortrait]}》。在 36 厅亲自寻找另一幅，走近并转向它，再比较两年的画法；墙位为本 Demo 的示意安排。</p></div>`:'';
  if(entranceAxisSeen){const reached=walkedZoneIds.has('2-terrace-rodin')&&readGuides.has('rodinGatesOfHell');$('compareCard').innerHTML+=`<div class="note-card"><small>入口 → 罗丹平台 / 同一条轴线</small><h3>${reached?'远望与近看，作品怎样改变？':'沿中轴寻找远端的巨门'}</h3><p>${reached?'你先在入口转身观察远端方位，又沿馆内路线走到罗丹平台，近读《地狱之门》。回想远处最先辨认到的整体轮廓，再回想平台上必须仰视的人物与底座；尺度与距离改变了你的观看顺序。':'你在入口观察了轴线示意。沿馆内可走路线前往中层罗丹平台，走近《地狱之门》的数字导览点并转身阅读，再比较远望和近看。'}<a href="${evidence.sources['rodin-gates-axis-2022']}" target="_blank" rel="noopener noreferrer">馆方 2022 年新陈列说明 ↗</a>确认作品转向中央大厅轴线并可从入口方向望见；这里的透视、观察点和 2026 年无遮挡状态没有现场测绘，游戏中的远景不是一处新增门洞。</p></div>`;}
  if(pavilionLightwellSeen.size){const both=pavilionLightwellSeen.size===2;$('compareCard').innerHTML+=`<div class="note-card"><small>PAVILLON AMONT / 3 ↔ 4 层</small><h3>${both?'同一采光井，两个高度':'换一层，再看同一处空间'}</h3><p>${both?'你分别走近 3、4 层采光井边缘并转向左侧。比较整高红墙怎样贯穿两个楼层，玻璃栏板怎样让视线越过本层：竖向联系需要实际换层才能辨认。':'你已在 '+[...pavilionLightwellSeen][0]+' 层观察。沿原路回 F 交通核，经楼梯或电梯到另一层，出门后再次走到采光井边转向观察。'}<a href="${evidence.sources['pavilion-architect-2012']}" target="_blank" rel="noopener noreferrer">建筑师竣工照与剖面 ↗</a>支持红墙、采光井和多层栏板；照片不能证明本游戏观察点坐标、每层视角或 2026 年现场色值。</p></div>`;}
  if(lilleInnerWallSeen){const naveSeen=['0-1','0-2','0-3'].some(id=>walkedZoneIds.has(id)),outerSeen=['0-8a','0-8b','0-8c'].some(id=>walkedZoneIds.has(id));$('compareCard').innerHTML+=`<div class="note-card"><small>底层 / 走过两面墙</small><h3>${naveSeen&&outerSeen?'相邻，不等于有门':'从另一侧再走一遍'}</h3><p>${naveSeen&&outerSeen?'你已从中殿进入 1–3 厅中的一间，又沿里尔画廊 1 进入 8a–8c 中的一间。回想在侧廊转身看到的内侧背墙：馆方夏季图画出了前者朝中殿、后者朝画廊的开口；1–3 厅靠画廊处未见可确认的侧门。':''}${!naveSeen?'先经入口走到中央中殿，进入 1–3 厅中的一间；':''}${!outerSeen?'再沿里尔画廊 1 走进 8a–8c 中的一间。':''}图示只支持行走方向和开口关系，真实门位与当季通行仍待核。<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a></p></div>`;}
  if(seineInnerWallSeen){const naveSeen=['0-4','0-5','0-6'].some(id=>walkedZoneIds.has(id));$('compareCard').innerHTML+=`<div class="note-card"><small>底层 / 塞纳侧绕行</small><h3>${naveSeen?'同一排展厅，两条不同的路':'回到中殿，看另一侧的入口'}</h3><p>${naveSeen?'你已站在塞纳画廊 1 的内侧边界观察，又从中央中殿走入 4–6 厅中的一间。比较刚才走过的距离与转弯：相邻空间未必能直接互通。':'沿塞纳画廊 1 返回入口一侧，再进入中央中殿，从中殿一侧走进 4–6 厅中的一间。'}馆方夏季图标出 4–6 厅朝中殿的开口，画廊侧未见可确认的直达口；观察点位置、真实门位与当季通行仍待核。<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a></p></div>`;}
  if(groundRealismBayCrossings.size){const complete=groundRealismBayCrossings.has('5|6')&&groundRealismBayCrossings.has('4|5'),artRead=['courbetWounded','milletGleaners','daumierRepublic'].every(id=>readGuides.has(id));$('compareCard').innerHTML+=`<div class="note-card"><small>底层 6 → 5 → 4 厅 / 连续展区</small><h3>${complete&&artRead?'三位画家，三种让普通人入画的方法':complete?'路已走通，再看三件作品':'沿同一排继续走'}</h3><p>${complete&&artRead?'你已不经中央通道，从库尔贝走到米勒，再走到杜米埃。回看《受伤的人》的自我扮演、《拾穗者》反复弯腰的劳动，以及《共和国》把政治理想画成母亲与孩子：三幅画并不共享一种“现实主义”公式。':complete?'你已穿过 6／5 与 5／4 两处示意边界；请分别打开库尔贝《受伤的人》、米勒《拾穗者》和杜米埃《共和国》的数字导览，再比较人物如何占据画面。':'夏季图将这三厅画成连续展区带。沿同一排继续步行，观察厅号变化与中央通道入口的关系。'}<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方夏季导览图 ↗</a>仅支持图示的连续关系；秋季隔断、边界坐标和作品墙位未核。</p></div>`;}
  if(groundClassicBayCrossings.size){const complete=groundClassicBayCrossings.has('2|3')&&groundClassicBayCrossings.has('1|2'),artRead=['cabanelVenus','geromeCockfight','ingresSource'].every(id=>readGuides.has(id));$('compareCard').innerHTML+=`<div class="note-card"><small>底层 3 → 2 → 1 厅 / 连续展区</small><h3>${complete&&artRead?'从神话身体走向古代场景，再回到《泉》':'沿里尔侧继续走'}</h3><p>${complete&&artRead?'你已不经中央通道走过三厅。卡巴内尔把维纳斯放在海浪和目光之间，热罗姆以人物动作搭出古代场景，安格尔则用近乎雕塑的轮廓凝住《泉》中的身体。试着比较：画家分别怎样借神话、历史想象或理想形安排观看？':complete?'你已穿过 3／2 与 2／1 两处示意边界；请分别打开卡巴内尔《维纳斯的诞生》、热罗姆《斗鸡》和安格尔《泉》的数字导览，再比较画中身体与场景。':'夏季图将三厅画成连续展区带。沿同一排继续步行，观察不经过中央通道时观看顺序怎样变化。'}<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方夏季导览图 ↗</a>仅支持图示的连续关系；秋季隔断、边界坐标和作品墙位未核。</p></div>`;}
  if(cachinCrossViewSeen){const firstPair=['5-39','5-38'].every(id=>walkedZoneIds.has(id)),secondPair=['5-40','5-41'].every(id=>walkedZoneIds.has(id));$('compareCard').innerHTML+=`<div class="note-card"><small>五层 / 卡尚画廊两侧</small><h3>${firstPair||secondPair?'从一侧到另一侧':'选一组相对的展厅'}</h3><p>${firstPair||secondPair?`你已走进${firstPair?' 39 与 38':' 40 与 41'} 厅，并在通道中转向观察。回想从同一廊段分别向上、向下进厅：这段路让“相对”成为身体方向，而不只是地图上的两个编号。`:'从观察点回走至 39／38 厅，或前行至 40／41 厅；请分别向上、向下走进同一组的两间厅，再打开行程卡。'}馆方夏季图支持两组相对的厅序和画廊侧开口；标牌站位、开口坐标、尺寸和当季通行仍待核。<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a></p></div>`;}
  if(cachinTurnSeen)$('compareCard').innerHTML+=`<div class="note-card"><small>五层 / 入口短段 → 卡尚画廊</small><h3>地图上的折角，脚下的转向</h3><p>回看你从 Café Campana 走来的路：馆方 2026 夏季图把 38／39、40／41 厅排在入口短段两侧，随后通道折入向 42–47 厅和 C 交通点延伸的长画廊。在 Demo 中，你须在咖啡厅向下进入短段，再在此处向上走完连接段，才能沿长画廊继续前进；返程也要按原路转向。折角牌与连接段是读图用的像素场景，不是现场标识或测绘；转角角度、行走距离、侧厅门位和秋季通行仍待核。<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">对照馆方导览图 ↗</a></p></div>`;
  if(westMiddleCrossViewSeen){const pair=[['65','66'],['64','63'],['61','62']].find(([a,b])=>walkedZoneIds.has(`2-${a}`)&&walkedZoneIds.has(`2-${b}`));$('compareCard').innerHTML+=`<div class="note-card"><small>中层西翼 / 61–66 厅内外两排</small><h3>${pair?'穿过一间厅，才抵达背后的一间':'选择一组内外相邻的厅'}</h3><p>${pair?`你已从雕塑平台一侧走进 ${pair[0]} 厅，再经过厅内示意开口抵达 ${pair[1]} 厅。回想进厅与穿过隔墙的两次方向变化：外排展厅不直接面向这段平台。`:'从观察点沿平台选择 65／66、64／63 或 61／62 中的一组，先进入内排，再步行穿过隔墙缺口到外排。'}<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方夏季导览图 ↗</a>支持内外两排及局部隔墙缺口；游戏中的门洞坐标与行走距离未经测绘，秋季开口状态仍需现场核实。</p></div>`;}
  if(westSouthTerraceWalked&&readGuides.has('vanDeVeldeChair')&&readGuides.has('bartholomeCryingGirl1894'))$('compareCard').innerHTML+=`<div class="note-card"><small>61 → 59 厅 / 走过平台再看身体</small><h3>一把椅子与一位哭泣的女孩</h3><p>你从新艺术展厅走过塞纳侧雕塑平台，来到象征主义展厅。回想扶手椅怎样预设坐姿，再看青铜小像怎样用收拢的身体表达哀悼：两件作品都借身体成立，却分别等待使用与观看。这是由两件作品引出的比较问题，并非馆方确认的直接创作关系。<a href="${evidence.sources['van-de-velde-chair-61']}" target="_blank" rel="noopener noreferrer">61 厅扶手椅 ↗</a> · <a href="${evidence.sources['bartholome-crying-girl-59']}" target="_blank" rel="noopener noreferrer">59 厅青铜像 ↗</a> · <a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">夏季导览图 ↗</a>。接点、墙位和秋季通行仍待现场核实。</p></div>`;
  if(readGuides.has('orsayNaveArchitecture')&&readGuides.has('orsayMiddleTerraceView'))$('compareCard').innerHTML+='<div class="note-card"><small>0 ↔ 2 层 / 图纸与实景</small><h3>从剖面里的上下，走到平台上的回望</h3><p>底层的 1982 年设计剖面帮助辨认三层空间如何叠置；走上中层后，1986 年历史照片呈现人在建筑中的视线。再沿中轴走一段：哪种关系只有换楼层才看得清，哪种关系要靠步行才能感到？两份史料都不能证明 2026 年门位或作品位置。</p></div>';
  if(readGuides.has('holzerGoTogether2026'))$('compareCard').innerHTML+=`<div class="note-card"><small>底层 → 五层 / 一句话的两种时间</small><h3>${readGuides.has('self1889')?'走过梵高的 1874 与 1889 年':'带着 1874 年的信上楼'}</h3><p>${readGuides.has('self1889')?'你从底层霍尔泽石座的数字索引，沿连通路线到了 36 厅，读过梵高 1889 年的自画像。先在现场照片中找石座与库图尔巨幅历史画的尺度关系，再在自画像里找背景笔触怎样包围人物。':'霍尔泽石座引用梵高 1874 年写给提奥的信。沿游戏内 F 交通核上到五层，走到 36 厅《自画像：圣雷米》的数字导览点，打开导览后再回看这张卡。'}1874 年文字、1847 年历史画和 1889 年自画像来自不同语境；这里比较的是观看与判断的方法，不能用一封早年信解释后来的画家心理。<a href="${evidence.sources['holzer-jai-vu-booklet-2026']}" target="_blank" rel="noopener noreferrer">馆方展览手册 ↗</a></p></div>`;
  if(readGuides.has('holzerGoTogether2026')&&readGuides.has('coutureRomans1847'))$('compareCard').innerHTML+='<div class="note-card"><small>底层中轴 / 先看画，再读石座</small><h3>谁有资格判断别人？</h3><p>你在同一条中轴走近两处数字导览。库图尔把谴责宴饮者的旁观者画进巨幅历史画；霍尔泽把年轻梵高讨论心灵与身体的句子刻在前方石座。比较两件作品如何安排你的身体与目光：站着远看一场“衰落”，坐下近读一句含有犹疑的文字。馆方照片支持同框关系，但游戏中两块标牌的间距不是实测石座与画墙的距离。</p></div>';
  if(readGuides.has('peduzziOperaModel')&&readGuides.has('munierOperaQuarter1914'))$('compareCard').innerHTML+='<div class="note-card"><small>底层歌剧院 / 建筑内外</small><h3>一座剧院，两种尺度</h3><p>你走过纵剖与脚下街区的两个观察点。前者打开歌剧院的内部，后者呈现截至 1914 年的街道与邻近建筑。馆方确认模型与俯瞰体验；像素玻璃的格线、两处数字点和距离并非现场测绘。</p></div>';
  if(readGuides.has('navletParis1855')&&readGuides.has('munierOperaQuarter1914'))$('compareCard').innerHTML+='<div class="note-card"><small>底层歌剧院区 / 两种俯瞰</small><h3>1855 年的画，1914 年的城市截面</h3><p>你先在纳夫莱的油画中看见道路如何走向地平线，再在街区模型里沿道路找歌剧院。前者作于 1855 年；后者制作于 1984–1986 年，表现截至 1914 年的街区。请比较两种俯视各自让哪些关系变得清楚。馆方确认全景属于底层歌剧院区，但画作墙位及其与模型的真实间距未公布；本路线的三个数字点都不是实测展位。</p></div>';
  if(readGuides.has('manetZola')&&readGuides.has('manetOlympia1863'))$('compareCard').innerHTML+='<div class="note-card"><small>14 厅 / 观看与辩护</small><h3>马奈的画如何进入公共争论</h3><p>你从左拉肖像走到《奥林匹亚》。前者画出支持者与他的文字，后者让人物直视画外的观众。先分别找出画面证据，再用馆方档案核对 1865 年沙龙的争论。两件作品均标在 14 厅；数字图像大小、挂位和步行距离仍是示意。</p></div>';
  if(readGuides.has('manetZola')&&readGuides.has('bonnatPasca'))$('compareCard').innerHTML+=`<div class="note-card"><small>14 ↔ 9 厅 / 评论家的眼光会改变</small><h3>从马奈的支持者，走到博纳的肖像</h3><p>你已沿底层路线分别看过 14 厅马奈 1868 年的《埃米尔·左拉》与 9 厅博纳 1874 年的《帕斯卡夫人》。先比较前者如何用书、画和小册子塑造一位辩护者，后者如何用接近真人大小的站姿与衣饰组织肖像。<a href="${evidence.sources['orsay-zola-painters-route']}" target="_blank" rel="noopener noreferrer">馆方“左拉与画家”专题 ↗</a>记述左拉从支持马奈和早期印象派，到约 1879 年后批评其技法并转向欣赏博纳等画家。两幅作品本身都早于这次转向；馆方把博纳此画作为专题路线实例，并没有证明左拉曾评论《帕斯卡夫人》。现实墙位和游戏两站距离仍待核。</p></div>`;
  if(readGuides.has('bonnatPasca')&&readGuides.has('geromeJerusalem'))$('compareCard').innerHTML+='<div class="note-card"><small>9 厅 ↔ 里尔画廊 2 / 画框内与画框外</small><h3>人物站在眼前，十字架留在画外</h3><p>你已实际走过两个数字图像台。博纳用高 222.5 厘米的立像让帕斯卡夫人几乎与你同处一个身体尺度；热罗姆在 1867 年《耶路撒冷》里把三座十字架及人物排在画框外，只给前景的影子。分别指出一处可见证据，再问画家的取舍怎样使“看不见”也成为内容。<a href="https://www.musee-orsay.fr/fr/oeuvres/madame-pasca-9168" target="_blank" rel="noopener noreferrer">博纳 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/jerusalem-25601" target="_blank" rel="noopener noreferrer">热罗姆 ↗</a>。馆方确认两件作品所在展区，但数字点方向、真实挂位与两处之间的距离未测绘。</p></div>';
  if(readGuides.has('manetZola')||readGuides.has('zolaShadow1886')){
    const both=readGuides.has('manetZola')&&readGuides.has('zolaShadow1886');
    $('compareCard').innerHTML+=`<div class="note-card"><small>底层 14 → 五层 46 厅 / 同一个左拉</small><h3>${both?'从书桌旁的作家，到舞台上的轮廓':'沿楼层寻找另一个左拉'}</h3><p>${both?'你已在 14 厅看过马奈 1868 年的油画，又走到 46 厅数字档案点看 1886–1896 年间的锌制剪影。前者用书桌、画与蓝色小册子交代作家和辩护者身份；后者靠外轮廓与少量色彩让影戏角色迅速可认。分别指出一处可见证据，再想想媒介和观看距离怎样改变肖像。没有资料表明剪影直接依据这幅油画。':readGuides.has('manetZola')?'从 14 厅回到入口交通核，实际换乘或登楼至五层，沿卡尚画廊走到 46 厅左侧的数字档案点。':'沿卡尚画廊步行返回 Café Campana，再穿过五层西翼走到 F 交通核，下到底层后经塞纳画廊 2 进入 14 厅寻找马奈的左拉肖像。门位仍为示意。'}<a href="${evidence.sources['manet-zola-14']}" target="_blank" rel="noopener noreferrer">馆方油画页 ↗</a> · <a href="${evidence.sources['riviere-zola-silhouette-46-47']}" target="_blank" rel="noopener noreferrer">馆方剪影页 ↗</a>；剪影来源只标 46／47 厅合并范围，46 厅图像台不是已证实的原件展位。</p></div>`;
  }
  if(readGuides.has('manetOlympia1863')&&readGuides.has('manetDejeuner1863'))$('compareCard').innerHTML+='<div class="note-card"><small>14 → 18 厅 / 马奈的两次回望</small><h3>沿塞纳侧比较两幅 1863 年的画</h3><p>在《奥林匹亚》里找床沿、花束与洛尔；在《草地上的午餐》里找散落衣物、男子与远处人物。两位前景女性都回望观众，但身边的人和空间安排不同。两幅画均引用传统题材，也都让当代人物无法躲进神话。馆方确认 14、18 厅号；游戏中的门位、站点间距与墙位未测绘。</p></div>';
  if(readGuides.has('carpeauxUgolin')&&readGuides.has('carpeauxAnnaMask1860'))$('compareCard').innerHTML+=`<div class="note-card"><small>9bis 厅 / 卡尔波的两种草稿</small><h3>一张脸与一群身体</h3><p>你走过两处数字雕塑图像点：先在安娜面具上找眼睛、牙齿和短促的脸部边缘，再回到《乌戈利诺》看父亲与四个孩子怎样挤在一起。前者来自一位真实熟人的肖像，后者组织文学悲剧；同一位雕塑家在两件小作里让观察与叙事承担不同任务。<a href="${evidence.sources['carpeaux-anna-mask-9bis']}" target="_blank" rel="noopener noreferrer">馆方安娜面具逐件页 ↗</a>确认 9bis 厅及人物背景，两件实物的展柜与相对距离仍待核。</p></div>`;
  if(readGuides.has('carpeauxSelf1859')&&readGuides.has('carpeauxUgolin')&&['0-lille-1','0-9bis'].every(id=>walkedZoneIds.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>里尔画廊 1 → 9bis 厅 / 步行比较</small><h3>一位雕塑家，两种靠近人物的方式</h3><p>你从卡尔波的小幅《自画像》走过入口与中央中殿，再进入 9bis 厅读《乌戈利诺和他的儿子们》。前者把脸放进 22.5 × 14.5 厘米的画面，后者把父亲与四个孩子挤成一组。回想自己看两张数字图像时的距离：是先认出一个人的脸，还是先追随多个身体的关系？<a href="${evidence.sources['carpeaux-self-lille1-20261027']}" target="_blank" rel="noopener noreferrer">馆方自画像档案 ↗</a> · <a href="${evidence.sources['carpeaux-ugolin-9bis']}" target="_blank" rel="noopener noreferrer">馆方群像档案 ↗</a>分别确认展区；墙位与画廊到 9bis 的实际门距未测绘。</p></div>`;
  if(readGuides.has('carpeauxAnnaMask1860')||readGuides.has('carpeauxAnnaBust1860')){
    const annaPair=['carpeauxAnnaMask1860','carpeauxAnnaBust1860'].every(id=>readGuides.has(id));
    $('compareCard').innerHTML+=`<div class="note-card"><small>9 ↔ 9bis 厅 / 同一个人的两种雕塑</small><h3>${annaPair?'绕过楼梯，再认出安娜':'绕过楼梯，找另一位安娜'}</h3><p>${annaPair?'你已分别从里尔画廊 2 进 9 厅、从中央中殿进 9bis 厅：回想青铜胸像的肩线与赤陶面具紧贴脸部的边缘。同一人物在两种材料和体量里呈现出不同的观看范围；两页都标 1860 年，但没有给出原稿与铸件的先后证据。':readGuides.has('carpeauxAnnaMask1860')?'从 9bis 回到中央中殿，再经入口走入里尔画廊 1，沿同一画廊继续到 2 段与 9 厅，找《安娜·富卡尔》青铜胸像。':'从 9 厅回到里尔画廊 2，向左沿画廊 1 返回入口，经中央中殿到楼梯旁的 9bis 厅看安娜面具。'}<a href="${evidence.sources['carpeaux-anna-bust-9']}" target="_blank" rel="noopener noreferrer">馆方胸像 ↗</a> · <a href="${evidence.sources['carpeaux-anna-mask-9bis']}" target="_blank" rel="noopener noreferrer">馆方面具 ↗</a>分别确认厅号；两件实物的展位和门距仍待核。</p></div>`;
  }
  if(readGuides.has('bonnatPasca')||readGuides.has('amauryDuvalLoynes1862')){
    const portraitPair=readGuides.has('bonnatPasca')&&readGuides.has('amauryDuvalLoynes1862');
    $('compareCard').innerHTML+=`<div class="note-card"><small>9 厅 / 两幅肖像的观看距离</small><h3>${portraitPair?'走过两处图像点，再看姿态与画幅':'在 9 厅寻找另一幅肖像'}</h3><p>${portraitPair?'你先后走近了阿莫里－迪瓦尔的坐姿肖像和博纳的站姿肖像。前者画布高 100 厘米，以深色衣料和亮黄靠垫托出脸；后者高 222.5 厘米，让身体、椅子与衣饰共同占据画面。画幅与姿态如何改变你接近画中人的方式？':'请在本厅走到另一处数字图像点：比较德·洛因夫人的坐姿、半身画幅，与帕斯卡夫人扶椅站立的全身画幅。'}<a href="${evidence.sources['amaury-duval-loynes-9']}" target="_blank" rel="noopener noreferrer">馆方德·洛因夫人档案 ↗</a> · <a href="${evidence.sources['bonnat-pasca-9']}" target="_blank" rel="noopener noreferrer">馆方帕斯卡夫人档案 ↗</a>确认两件作品的厅号和尺寸；数字点间距及真实墙位未知。这些数字点只是选读，<a href="${evidence.sources['room9-current-collection-list']}" target="_blank" rel="noopener noreferrer">查看馆方 9 厅作品清单 ↗</a>。</p></div>`;
  }
  if(readGuides.has('milletGleaners')&&readGuides.has('bretonGleanersRecall1859'))$('compareCard').innerHTML+='<div class="note-card"><small>5 厅 / 同一劳动，两种观看</small><h3>拾穗与归途</h3><p>米勒让人看见反复弯腰与远处丰收之间的距离；布勒东用黄昏、队列和挺直姿态呈现返家的拾穗者。找出两幅画各自最亮的地方与人物身体方向，再问它们分别把劳动表现成怎样的经验。布勒东原作当前未展出；米勒《拾穗者》的当季展出状态冲突。数字站位与距离未测绘。</p></div>';
  if(['milletGleaners','bretonGleanersRecall1859','milletAngelus1859'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>5 厅 / 走过三种劳动时间</small><h3>弯腰、归途与暂停</h3><p>再沿你走过的三站回想：米勒《拾穗者》强调反复劳动，布勒东画日暮归途，米勒《晚祷》画钟声使农活暂停。请分别指出一个工具、一个身体动作和一处光线，再问哪幅画把劳动显得最漫长。《晚祷》标 5 厅；布勒东原作未展出，《拾穗者》当前页面状态冲突。数字站点顺序不是真实挂画顺序。<a href="https://www.musee-orsay.fr/fr/oeuvres/langelus-345" target="_blank" rel="noopener noreferrer">《晚祷》馆方逐件页 ↗</a></p></div>';
  if(readGuides.has('milletShepherdess1863')&&readGuides.has('milletAngelus1859'))$('compareCard').innerHTML+='<div class="note-card"><small>5 厅 / 转身之后的收藏史</small><h3>牧羊女与《晚祷》</h3><p>比较编织与祈祷、羊群与农具、两种黄昏。馆方记录《牧羊女与羊群》曾在收藏者之间与《晚祷》交换；不要把画外交易误读成两幅画在创作时的配对，或推断它们现在相对而挂。<a href="https://www.musee-orsay.fr/fr/oeuvres/bergere-avec-son-troupeau-341" target="_blank" rel="noopener noreferrer">馆方作品与来源记录 ↗</a></p></div>';
  if(room67Notes.every(note=>readGuides.has(note.id)))$('compareCard').innerHTML+=`<div class="note-card"><small>67 厅 / 走完五件作品选读</small><h3>同一展厅里，眼睛怎样移动？</h3><p>从塞尚与毕沙罗的道路，到雷诺阿花茎的上升、维亚尔客厅的封闭，再到德兰桥上的速度，分别指出画中哪条线、哪块颜色引导你移动。馆方逐件页标出<a href="${evidence.sources['cezanne-67']}" target="_blank" rel="noopener noreferrer">塞尚</a>、<a href="${evidence.sources['pissarro-67']}" target="_blank" rel="noopener noreferrer">毕沙罗</a>、<a href="${evidence.sources['renoir-gladioli-67']}" target="_blank" rel="noopener noreferrer">雷诺阿</a>、<a href="${evidence.sources['vuillard-salon-67']}" target="_blank" rel="noopener noreferrer">维亚尔</a>和<a href="${evidence.sources['derain-bridge-67']}" target="_blank" rel="noopener noreferrer">德兰</a>在 67 厅；这里按观看问题组织步行，数字图像台不是原作的真实排列，也不代表本厅只有这些作品。</p></div>`;
  if(readGuides.has('ingresSource')&&readGuides.has('ingresVenusPaphos1852'))$('compareCard').innerHTML+='<div class="note-card"><small>1 厅 / 安格尔的两种理想形</small><h3>从《泉》到《帕福斯的维纳斯》</h3><p>沿轮廓、背景与面孔看两幅竖幅画：一幅让身体几乎成为雕塑，一幅把具体模特的脸放进神话。两件作品均由馆方标注在 1 厅；数字挂位与步行距离未测绘。也可到 3 厅比较卡巴内尔的维纳斯。</p></div>';
  if(readGuides.has('ingresSource')&&readGuides.has('cabanelVenus'))$('compareCard').innerHTML+='<div class="note-card"><small>1 ↔ 3 厅 / 两种理想美</small><h3>竖向身体与横卧海浪</h3><p>你已在两厅分别看过安格尔《泉》与卡巴内尔《维纳斯的诞生》。比较竖幅的雕塑般轮廓与横幅的神话舞台：两位画家如何安排观众观看身体？馆方只证实厅号，数字挂位和过门位置仍是示意。</p></div>';
  if(readGuides.has('daumierRepublic')&&readGuides.has('daumierLaundress1863'))$('compareCard').innerHTML+='<div class="note-card"><small>4 厅 / 杜米埃的两位母亲</small><h3>政治寓意与城市劳动</h3><p>从《共和国》的旗帜与孩子，走到《洗衣妇》的衣物与台阶。指出每幅画怎样让你理解人物与社会的关系，再到 5 厅比较乡间劳动。馆方确认两作均标 4 厅；这里的数字挂位和行走距离只是学习路径。</p></div>';
  if(['daumierRepublic','daumierLaundress1863','daumierBaillot1833'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>4 厅 / 亲自走过三种媒介</small><h3>一个人怎样成为公众形象？</h3><p>回想你从彩绘泥塑胸像走到《共和国》和《洗衣妇》的路径：巴约的头像借报刊传播讽刺，寓意画把母亲塑成国家形象，小木板画则让劳动者被认真观看。馆方现行逐件页确认三件均标 4 厅；三处数字点和相互距离不对应实物展柜与墙位。<a href="https://www.musee-orsay.fr/fr/oeuvres/les-celebrites-du-juste-milieu-200060" target="_blank" rel="noopener noreferrer">馆方组作档案 ↗</a></p></div>';
  if(readGuides.has('manetBalcony')&&readGuides.has('tissotTwoSisters1863'))$('compareCard').innerHTML+='<div class="note-card"><small>12 厅 / 两种现代人物画</small><h3>站到另一幅画前再比较</h3><p>从《阳台》的绿栏杆与暗门洞，走到《两姐妹》的全身尺幅与公园背景。各指出一处画中可见的证据，再说说为什么我们无法只凭标题推定人物正在经历什么。<a href="https://www.musee-orsay.fr/fr/oeuvres/le-balcon-707" target="_blank" rel="noopener noreferrer">马奈作品档案 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/les-deux-soeurs-975" target="_blank" rel="noopener noreferrer">提索作品档案 ↗</a>均标 12 厅；数字站位与真实墙位无关。</p></div>';
  if(readGuides.has('geromeCockfight')&&readGuides.has('tissotFaustMarguerite1860'))$('compareCard').innerHTML+='<div class="note-card"><small>2 厅 / 两种被构造的过去</small><h3>希腊场景与浮士德故事</h3><p>热罗姆借古典建筑与人物讲青春、危险和衰败；提索借文学、服装与仿古画法构筑相遇。两幅都细致，却都不能直接当作历史现场的记录。馆方确认厅号，数字挂位和行走距离仍是示意。</p></div>';
  if(readGuides.has('cabanelVenus')&&readGuides.has('bouguereauVenus1879'))$('compareCard').innerHTML+='<div class="note-card"><small>3 厅 / 同名的两幅维纳斯</small><h3>横向展开与竖向居中</h3><p>比较 1863 年卡巴内尔与 1879 年布格罗的画幅形状、身体朝向和神话配角。两幅均由馆方标注在 3 厅；数字挂位与步行距离未测绘。</p></div>';
  if(['ingresVenusPaphos1852','cabanelVenus','bouguereauVenus1879'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>1 ↔ 3 厅 / 三种维纳斯</small><h3>神话如何改变观看</h3><p>你已走访 1 厅与 3 厅，读过安格尔、卡巴内尔和布格罗。按面孔、姿势、画幅和周围神话线索比较：谁像一位具体人物，谁被放在舞台中央，谁沿海浪展开？这条学习路线只依据馆方厅号，不代表真实过门或画作墙位。</p></div>';
  if(readGuides.has('ingresSource')&&readGuides.has('courbetSource1868'))$('compareCard').innerHTML+='<div class="note-card"><small>1 ↔ 6 厅 / 两幅《泉》</small><h3>理想形与生活痕迹</h3><p>在安格尔画里找竖直轴线和雕塑般的轮廓，在库尔贝画里找身体、皮肤与家乡景观的关系。馆方确认两作分别标在 1、6 厅；数字挂位与步行距离未测绘。</p></div>';
  if(readGuides.has('courbetWounded')&&readGuides.has('courbetSource1868'))$('compareCard').innerHTML+='<div class="note-card"><small>6 厅 / 库尔贝与身体</small><h3>受伤的人，泉边的人</h3><p>从被多次修改的自画像走到《泉》，分别找伤口、皮肤痕迹与自然背景。两件作品均由馆方标在 6 厅；数字挂位和行走距离未测绘。</p></div>';
  if(readGuides.has('courbetWounded')&&readGuides.has('courbetAtelier')&&['0-6','0-7'].every(id=>walkedZoneIds.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>底层 6 ↔ 7 厅 / 库尔贝怎样把自己放进画里</small><h3>从受伤的个人，到画室中的画家</h3><p>你已沿底层路线分别读过《受伤的人》和《画家的画室》。前者经历过重画：女性被剑替代，心口增添血迹；后者让画家处在社会人物与支持者之间。两画的年代交叠，不能讲成“库尔贝从自我走向社会”的简单进步故事。比较观众在两画中先看见画家的身体，还是先看见他与他人的关系。<a href="${evidence.sources['courbet-wounded-6']}" target="_blank" rel="noopener noreferrer">馆方自画像档案 ↗</a> · <a href="${evidence.sources['courbet-studio-7']}" target="_blank" rel="noopener noreferrer">馆方画室档案 ↗</a>分别确认作品与厅号；两厅实际门位和墙面未知。</p></div>`;
  if(readGuides.has('morisotButterflies')&&readGuides.has('manetMorisotFan1872'))$('compareCard').innerHTML+='<div class="note-card"><small>18 厅 / 画家与模特</small><h3>走过两处图像台，再看谁安排画面</h3><p>在马奈 1872 年的肖像前，扇子挡住莫里索的一部分脸；走到莫里索 1874 年的《捉蝴蝶》，她让户外人物与花园的边缘互相渗透。请从两幅画各找一处可见线索，再说谁在决定观众能看见什么。<a href="https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/berthe-morisot-1841-1895" target="_blank" rel="noopener noreferrer">馆方莫里索专题 ↗</a>说明她在 1874 年主动参加印象派团体展，但不证明《捉蝴蝶》参加该展。两件作品厅号已核，数字站位和真实墙位未核。</p></div>';
  if(readGuides.has('roses')&&readGuides.has('morisotHydrangea'))$('compareCard').innerHTML+='<div class="note-card"><small>36 → 37 厅 / 花卉与人物</small><h3>花在两幅画里分别做什么？</h3><p>你从梵高《玫瑰与银莲花》的静物走到莫里索《绣球花》的人物画。先分别找出花和画面边缘、人物之间的关系，再问：一幅把花当主角，另一幅为何让花参与人物的形象？馆方现行逐件页分别标 36 与 37 厅；旧展厅文章不等于现在的挂画地图，两处数字卡片也不是实物墙位。</p></div>';
  if(readGuides.has('gachet')&&readGuides.has('roses'))$('compareCard').innerHTML+='<div class="note-card"><small>36 厅 / 走访两处数字点后解锁</small><h3>一位收藏者，两种花的作用</h3><p>在《加歇医生》中指出毛地黄怎样提示照护，再到《玫瑰与银莲花》看花怎样成为画面主体。馆方记录：肖像由加歇子女于 1949 年捐赠，静物由加歇之子于 1954 年捐赠；这不是同一束花，也不能据藏品流转推断静物是为医生而画。两件现行作品页均标 36 厅，数字点距离与原作墙位无关。<a href="https://www.musee-orsay.fr/fr/oeuvres/le-docteur-paul-gachet-751" target="_blank" rel="noopener noreferrer">肖像档案 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/roses-et-anemones-753" target="_blank" rel="noopener noreferrer">静物档案 ↗</a></p></div>';
  if(readGuides.has('fritillaries')&&readGuides.has('italian'))$('compareCard').innerHTML+='<div class="note-card"><small>36 厅 / 从花走到人物</small><h3>同一组互补色，怎样换了用途？</h3><p>在《铜瓶中的皇冠贝母》中找橙红花朵与蓝色背景，再在《意大利女人》中找脸部的红绿及衣饰的蓝橙。两幅都让并置的颜色互相加强；前者主要让花从背景中跳出来，后者用颜色塑造人物形象。馆方逐件页均标 36 厅，数字点的间距与真实墙位无关。<a href="https://www.musee-orsay.fr/fr/oeuvres/fritillaires-couronne-imperiale-dans-un-vase-de-cuivre-741" target="_blank" rel="noopener noreferrer">花卉档案 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/litalienne-742" target="_blank" rel="noopener noreferrer">肖像档案 ↗</a></p></div>';
  if(readGuides.has('eugene')&&readGuides.has('arlesienne'))$('compareCard').innerHTML+='<div class="note-card"><small>36 厅 / 两位阿尔勒人</small><h3>背景怎样替人物说话？</h3><p>先在《欧仁·博克》中找黄衣、深蓝与星点，再在《阿尔勒女人》中找浅黄背景、黑衣、绿桌和橙椅。两幅都作于 1888 年；一幅借夜空塑造“诗人”，一幅让经营咖啡馆的玛丽·吉努成为可辨的地方人物。画面能证明的是这些颜色、道具与姿态，不能替两位模特确定真实心情。馆方现行页都标 36 厅，数字站位不代表两件原作实际相邻。<a href="https://www.musee-orsay.fr/fr/oeuvres/eugene-boch-744" target="_blank" rel="noopener noreferrer">博克档案 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/larlesienne-14058" target="_blank" rel="noopener noreferrer">吉努档案 ↗</a></p></div>';
  if(readGuides.has('self1887')&&readGuides.has('self1889'))$('compareCard').innerHTML+='<div class="note-card"><small>36 厅 / 两次走近同一个人</small><h3>两年之间，脸与背景怎样重新相遇？</h3><p>你已在同厅走到两处《自画像》的数字点。回忆 1887 年较小画面里脸缘与短笔触的交接，再看 1889 年更大的胸像：冷色衣服与背景相连，橙色头发和胡须让脸跃出，弯曲线条又把视线带回眼睛。奥赛确认两件的年代与厅号，并对 1889 年作品说明了冷暖色和静动关系；1887 年的形式分析来自画面观察。比较绘画方法的变化，不把画面读作病历。数字点位不等于原作相邻墙位。<a href="https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-14057" target="_blank" rel="noopener noreferrer">1887 年档案 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-747" target="_blank" rel="noopener noreferrer">1889 年档案 ↗</a></p></div>';
  if(['morisotButterflies','manetMorisotFan1872','manetDejeuner1863'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>18 厅 / 三幅画，一个问题</small><h3>户外场景中的现代观看</h3><p>马奈《草地上的午餐》借旧画构图，却让人物与空间关系难以安定；莫里索《捉蝴蝶》让轮廓消进光里；马奈的莫里索肖像又把画家变成被看的人。用三幅画各找一处眼神、边缘或色块，再解释你的判断。作品厅号有馆方依据，相对墙位未核。</p></div>';
  if(crossRoomCompared)$('compareCard').innerHTML+='<div class="note-card"><small>ROOM TO ROOM / 跨展厅观察</small><h3>两种处理人物的方式</h3><p>你已从 35 厅走到 36 厅，读过雷诺阿《大裸女》与梵高《自画像：巴黎》。分别指出一处人物与背景相接的边缘，再比较颜色和笔触。两件作品的年份顺序与行走顺序不同，雷诺阿作品的墙位仍未知。</p></div>';
  if(readGuides.has('renoir1907')&&readGuides.has('monetDieppe1897'))$('compareCard').innerHTML+='<div class="note-card"><small>35 厅 / 两种观看位置</small><h3>身体与崖边</h3><p>你在 35 厅走过两处数字图像点：雷诺阿用人体占住画面，让边缘与软垫柔和相接；莫奈让崖缘挡住一部分海面，观看者要自己寻找立足处。两件作品均由馆方标注在 35 厅；数字点的距离与原作墙位无关。</p></div>';
  if(readGuides.has('monetDieppe1897')&&readGuides.has('monetRouenPortal1892'))$('compareCard').innerHTML+='<div class="note-card"><small>35 厅 / 沿海岸，再向上看门廊</small><h3>建筑与地形怎样被光改变？</h3><p>你已走到同厅两处莫奈数字图像点。回想《迪耶普悬崖》的海天交界与《鲁昂大教堂》的正面门廊：一处引导横向远望，一处让视线沿石雕上下移动。各找一段清晰边缘和一段被笔触融开的边缘，再比较稳定的对象为何在画里显得会变化。馆方现行作品页均标 35 厅；数字点的相对位置不对应原作墙位。</p></div>';
  if(readGuides.has('monet1886')&&readGuides.has('monetUmbrellaRight1886'))$('compareCard').innerHTML+='<div class="note-card"><small>34 厅 / 转身的两幅习作</small><h3>同一把伞，两个观看方向</h3><p>你走过莫奈两幅 1886 年的撑伞人物习作。先比较伞面遮住天空的面积，再看围巾、裙摆和草地怎样让人感觉到风。馆方分别确认两作在 34 厅；数字图像点的朝向、距离和原作墙位都未经现场核实。</p></div>';
  if(acrossWingCompared)$('compareCard').innerHTML+='<div class="note-card"><small>ACROSS THE CORNER / 走过两翼</small><h3>相似的点，不同的目的</h3><p>你从梵高 36 厅走过 Café Campana 的转角，到 38 厅读了修拉《背面模特》。对比花卉背景与人物上背的色点：它们分别怎样服务于颜色冲突和光照体积？两件作品的具体墙位未核实。</p></div>';
  if(readGuides.has('rousseauSnakeCharmer1907')&&readGuides.has('vuillardClaudeBernheim1906'))$('compareCard').innerHTML+='<div class="note-card"><small>PAVILLON AMONT · 中层</small><h3>在环境中寻找人</h3><p>你走过卢梭《弄蛇女》和维亚尔《克洛德·伯恩海姆·德·维莱尔》两处数字图像台。前者从巴黎的植物观察构造丛林，后者在模特父母家画肖像并在多年后修改；比较人物与环境的边缘、色彩和观看顺序。馆方只确认两作同属中层馆翼，数字点不是原作挂位。</p></div>';
  if(readGuides.has('rousseauSnakeCharmer1907')&&readGuides.has('denisMuses'))$('compareCard').innerHTML+='<div class="note-card"><small>PAVILLON AMONT → 70 厅</small><h3>两片由画家造出的树林</h3><p>你在 Pavillon Amont 中层读过卢梭《弄蛇女》，又步行到 70 厅读了德尼《缪斯们》。一幅让深色叶片藏住人物，另一幅用树干和人物形成装饰节奏。卢梭作品仅确认在中层 Pavillon Amont，具体厅号与墙位未核；本路线连接的是观看问题，不是两画在馆内的实际相对位置。</p></div>';
  if(readGuides.has('denisDoveScreenRight1896')&&readGuides.has('denisMuses'))$('compareCard').innerHTML+=`<div class="note-card"><small>PAVILLON AMONT → 70 厅 / 德尼的两种画幅</small><h3>窄屏风与横向树林</h3><p>你先在中层馆翼的数字图像台看了《鸽子屏风》右侧面板，再沿路线走到 70 厅看《缪斯们》。回到两张图：在窄面板上顺树干向下找到斜栅栏；在横向画幅里沿重复的树干、衣纹和人物移动目光。比较画幅怎样改变身体停步与眼睛移动的方式。<a href="${evidence.sources['denis-dove-screen-right-pavilion-middle']}" target="_blank" rel="noopener noreferrer">馆方屏风面板档案 ↗</a>只确认中层展区；<a href="${evidence.sources['denis-muses-70']}" target="_blank" rel="noopener noreferrer">《缪斯们》档案 ↗</a>确认 70 厅。面板不是完整屏风，两处数字点的真实相对位置与墙位未知。</p></div>`;
  if(readGuides.has('denisMuses')&&readGuides.has('bonnardWhiteCat1894'))$('compareCard').innerHTML+='<div class="note-card"><small>70 厅 / 两种纳比派画法</small><h3>重复的树林，变形的猫</h3><p>你在同一厅走过德尼《缪斯们》与博纳尔《白猫》的数字导览。比较树干和人物怎样重复，猫背与四肢怎样被拉成曲线。两件馆方作品页都标 70 厅；数字图像、站位和两者的相对距离均为示意。</p></div>';
  if(readGuides.has('lautrecSeule')&&readGuides.has('lautrecLeLit1892'))$('compareCard').innerHTML+=`<div class="note-card"><small>68 厅 / 一张床上的两种观看</small><h3>单人、双人，床单怎样改变视线？</h3><p>你在本厅走过《独自一人》和《床》两处数字图像台。前者让身体与画面边缘形成安静的停顿；后者以两张相向的脸和大片被褥组织目光。比较人物数量、视线方向和床单留白，不把画中人编成连续故事。<a href="${evidence.sources['lautrec-le-lit-68']}" target="_blank" rel="noopener noreferrer">馆方《床》逐件页 ↗</a>确认 68 厅；数字台与真实墙位无对应关系。</p></div>`;
  if(['lautrecSeule','lautrecLeLit1892','lautrecJaneAvril1892'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>68 厅 / 三次停步</small><h3>舞台与床边：谁在控制观看？</h3><p>请在三幅画中各找一处身体线条和一处留白：有姓名的简在舞台上移动；《床》让两人相向；《独自一人》让观众停在床边。公开表演与私密空间改变了观看的距离，但不能据此编造三个人物间的故事。<a href="${evidence.sources['lautrec-jane-avril-68']}" target="_blank" rel="noopener noreferrer">馆方《舞动的简·阿夫里尔》逐件页 ↗</a>确认 68 厅；三处数字点不是实际挂位。</p></div>`;
  if(readGuides.has('bonnardAlley')&&readGuides.has('bonnardPlaceClichy1894'))$('compareCard').innerHTML+=`<div class="note-card"><small>71 厅 / 同一画家的城市与道路</small><h3>视线在哪里被带走，又在哪里停住？</h3><p>你在本厅走过《林荫道》和《克利希广场》两处数字图像台。前者用树与道路暗示深入，后者让花帽、白马和暗色街景相互挤压。比较亮色分布与前景遮挡，再问同一位画家怎样改变观看节奏。<a href="${evidence.sources['bonnard-place-clichy-71']}" target="_blank" rel="noopener noreferrer">馆方《克利希广场》作品页 ↗</a>确认 71 厅；数字站点与原作挂位无对应关系。</p></div>`;
  if(readGuides.has('bonnardCrepuscule')&&readGuides.has('bonnardWomanCat1891'))$('compareCard').innerHTML+=`<div class="note-card"><small>72 厅 / 走到另一处数字图像台</small><h3>横向游戏，竖向花园</h3><p>博纳尔把《暮色》的槌球与圆舞放进横向花园，把坐着的女人、猫和植物安排在窄长画板上。两件作品相隔一年，画幅、材料与观看顺序都不同。回想你在厅内走向第二幅的过程：你如何从寻找人物，转而注意轮廓和纹样？<a href="${evidence.sources['bonnard-woman-cat-72']}" target="_blank" rel="noopener noreferrer">馆方画板作品页 ↗</a>确认 72 厅；两个数字站点的间距与真实墙位未核。</p></div>`;
  if(readGuides.has('denisMuses')&&readGuides.has('bonnardCrepuscule'))$('compareCard').innerHTML+=`<div class="note-card"><small>70 → 72 厅 / 走过同一画派的两幅画</small><h3>树干与方格衣纹，怎样把空间压平？</h3><p>你从 70 厅德尼《缪斯们》走到 72 厅博纳尔《暮色》的数字导览。回到两幅图像中各找一处：德尼让树干和人物反复交替，博纳尔让方格衣纹、树叶和大片绿色碰在一起。两位纳比派画家都没有放弃可辨认的人物，却让画面表面的节奏与故事争夺你的目光。<a href="${evidence.sources['bonnard-dusk-72']}" target="_blank" rel="noopener noreferrer">馆方《暮色》作品页 ↗</a>两件作品的厅号有馆方依据；数字图像位置与跨厅步行距离均为示意。</p></div>`;
  if(readGuides.has('carriesGrenouillard')&&readGuides.has('damptKnightFireplace1906'))$('compareCard').innerHTML+='<div class="note-card"><small>65 厅 / 器物与建筑装饰</small><h3>从小小的蛙人走向整间房</h3><p>卡里埃斯的釉面炻器要靠近观看，达姆普的壁炉原本要与私宅房间一起感受。比较材料、尺度与身体怎样绕看；馆方确认两件在 65 厅，但没有公开它们的准确相对位置，像素壁炉轮廓也只是结构示意。</p></div>';
  if(readGuides.has('vanDeVeldeChair')&&readGuides.has('hortaAubecqEnsemble1904'))$('compareCard').innerHTML+='<div class="note-card"><small>61 厅 / 从家具走向房间</small><h3>扶手的曲线延伸到哪里？</h3><p>比较范·德·维尔德扶手椅的身体尺度与奥塔奥贝克旅馆的成套设计：门、木饰面、家具怎样形成连续空间？馆方确认两者在 61 厅，像素木面和两处学习站的方向、距离未实测。</p></div>';
  if(readGuides.has('galleSuchANight')&&readGuides.has('galleDragonflyCabinet1904'))$('compareCard').innerHTML+=`<div class="note-card"><small>63 厅 / 小玻璃浅钵与大陈列柜</small><h3>从手掌走向整间房</h3><p>你走过同厅两处数字图像点：先比较约 13 厘米高的玻璃浅钵与 234 厘米高的陈列柜，再找透明材料怎样在浅钵里包住夜色、在家具里让视线穿向内部。<a href="${evidence.sources['galle-dragonfly-cabinet-63']}" target="_blank" rel="noopener noreferrer">馆方《蜻蜓陈列柜》逐件页 ↗</a>确认 63 厅与尺寸；两个数字点的距离和真实展柜位置仍未知。</p></div>`;
  if(readGuides.has('majorelleWaterlilyLamp')&&readGuides.has('guimardStainedGlass1897'))$('compareCard').innerHTML+=`<div class="note-card"><small>64 厅 / 两种让玻璃发光的方法</small><h3>电灯与窗外的光</h3><p>你在 64 厅走过灯和彩窗的数字图像点。先分别指出灯罩、彩色玻璃和透光边界，再问：室内电光与从建筑外侧进入的自然光如何改变使用者的位置？<a href="${evidence.sources['guimard-stained-glass-64']}" target="_blank" rel="noopener noreferrer">馆方《彩绘玻璃窗》逐件页 ↗</a>确认它来自一间台球室；现行逐件页只证明两作同厅，不证明它们相对陈列或彩窗的现时朝向。</p></div>`;
  if(['galleSuchANight','majorelleWaterlilyLamp','lachenalMistletoeSaucer'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>中层 63／64／66 厅 / 三种进入生活的设计</small><h3>光、工坊与订阅者</h3><p>你已经走到三件物品的数字图像台：加莱让光穿过三层玻璃浅钵来回应音乐；马若雷勒与多姆工坊用玻璃和青铜组织电灯；拉什纳尔与凯勒—盖兰工坊用模板印花制作订阅者的槲寄生餐具。请分别指出一处可见的材料或图案，再问三件东西各由谁制作、怎样被使用和传播。<a href="https://www.musee-orsay.fr/fr/oeuvres/par-une-telle-nuit-1735" target="_blank" rel="noopener noreferrer">63 厅 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/nenuphar-12088" target="_blank" rel="noopener noreferrer">64 厅 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/soucoupe-service-gui-121974" target="_blank" rel="noopener noreferrer">66 厅 ↗</a>。馆方作品页确认各自厅号；三处数字点、展柜位置及行走距离仍是示意。</p></div>';
  if(groundNotesSeen.has('morisotCradle1872')&&groundNotesSeen.has('cassattMother1897'))$('compareCard').innerHTML+='<div class="note-card"><small>10 厅范围 → 卡萨特临展</small><h3>亲密是怎样被画出来的？</h3><p>你从《摇篮》的范围级数字点走到卡萨特整展导览。沿两幅画的手臂、目光和画面边界比较：莫里索画中是真实的母女，卡萨特画中的人物关系却不能只凭标题判断。馆方未细分《摇篮》的 10a／10b，也未给卡萨特作品对应 I／II；这条学习路线不代表原作的现场位置。</p></div>';
  if(groundNotesSeen.has('cassattBanjo1894')&&groundNotesSeen.has('cassattMother1897'))$('compareCard').innerHTML+='<div class="note-card"><small>卡萨特临展 / 两处数字档案</small><h3>从演奏到拥抱</h3><p>你沿多段示意展线步行，先读《弹班卓琴的少女》，再读《绿背景上的母与子》。比较演奏的手与拥抱的手，以及粉彩如何让两种动作留下不同痕迹。两作都被馆方标为底层临展下游区；馆方未公开它们的实际相对位置。空间节奏参考 2025 年初步设计，不能当作开幕后挂画图。</p></div>';
  if(['harrisonSolitude1893','vallottonDinner1899','claudelImplorante1899'].every(id=>groundNotesSeen.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>8c 厅 / 2026 专题资料中的三件作品</small><h3>怎样画出人与世界的距离？</h3><p>你在同厅走过三处数字学习点：哈里森用小船与大片暗水面，瓦洛东用灯光与背影，克洛岱尔用身体向外伸展。请各找一个画面或雕塑中确实可见的空间线索，再区分自己的感受与作品能证明的事。馆方公布三件作品列入 8c 厅专题，实际相邻关系和墙位未公开；数字学习点不代表当日陈列。</p></div>';
  if(groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('beatoCamels1880'))$('compareCard').innerHTML+='<div class="note-card"><small>8a / 两种旅行图像</small><h3>埃及，两种画框</h3><p>你走到 8a 厅两处数字导览点，读过弗罗芒坦的油画与贝阿托的蛋白相纸照片。比较它们各自怎样选择可见的埃及，以及画框外留下什么未知。贝阿托照片较新的馆方检索快照标未展出，弗罗芒坦十月位置待核；两个数字点不是现场陈列坐标。</p></div>';
  if(groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('fromentinEzneh1876'))$('compareCard').innerHTML+=`<div class="note-card"><small>8a → 8b / 沿里尔画廊再看一幅</small><h3>同一条河，两种观看</h3><p>你从《尼罗河景》的大片灰色天空走到《埃斯纳的回忆》中明亮河水与树荫下的人群。先比较地平线、明暗与人物的尺度，再核对两幅图像的历史身份：馆方确认《埃斯纳》参加 1876 年沙龙，却没有证明 8a 的这幅《尼罗河景》就是同场另一件。<a href="${evidence.sources['fromentin-ezneh-8b-2026']}" target="_blank" rel="noopener noreferrer">法文馆藏页 ↗</a> · <a href="${evidence.sources['fromentin-ezneh-unexhibited-en-2026']}" target="_blank" rel="noopener noreferrer">英文馆藏页 ↗</a> 对《埃斯纳》当前是否展出还给出相反状态；本卡比较数字图像，不代表两件原作当日分别挂在相邻两厅。</p></div>`;
  if(groundNotesSeen.has('fromentinNile')&&groundNotesSeen.has('leGrayBrick1856Archive'))$('compareCard').innerHTML+='<div class="note-card"><small>8a → 8c / 看天空</small><h3>油画与摄影怎样安排地平线</h3><p>你从 8a 的弗罗芒坦《尼罗河景》走到 8c 的勒格雷馆藏档案。比较两件作品中地平线、天空和船的位置，再分别说出需要馆方资料才能得知的制作过程。勒格雷这张照片当前未展出；8c 站点只是数字导览。</p></div>';
  if(readGuides.has('renoirJuliaDaudetMNR')&&readGuides.has('puvisHistory1866MNR'))$('compareCard').innerHTML+='<div class="note-card"><small>10b 厅 / 两种来源结论</small><h3>MNR 不是同一个故事</h3><p>你走过都德夫人肖像与皮维·德·夏凡纳《历史》的数字图像站。前者在 1941 年出售前的归属仍未查清；后者所属组画的 1942 年出售被馆方认定为自愿交易。把已知、未知和研究结论分别记录，再想为什么作品进入同一保管体系，却不能共用同一归属判断。图像站不是实际挂位。</p></div>';
  if(readGuides.has('rodinEternalSpring1884MNR')&&readGuides.has('mnrSainteVictoireFront'))$('compareCard').innerHTML+='<div class="note-card"><small>10b 厅 / 绕过展台再看画作</small><h3>形象之外，还要查这一件</h3><p>你绕行数字雕塑台读过罗丹《永恒的春天》，也看过中央示意展架上的《圣维克多山》。前者要区分罗丹构思、巴尔贝迪耶铸造与 RFR 28 这件青铜像；后者要区分曾归塞尚的署名和画背所证的时间线。两件都有馆方 10b 厅专题依据，但十月展位与两件原作的相对距离未核。</p></div>';
  if(readGuides.has('stevensHonfleur1891MNR')&&readGuides.has('renoirJuliaDaudetMNR'))$('compareCard').innerHTML+='<div class="note-card"><small>10b 厅 / 走到另一幅肖像</small><h3>认得画中人，仍要追查持有人</h3><p>你在两处数字图像点分别认出史蒂文斯画中的兄妹和雷诺阿笔下的朱莉娅·都德。前者有 1939、1942 年拍卖及之后转售的记录，后者有 1941 年售往科隆的记录；馆方仍把两件各自的来源列为未查明。请把画中人物、已知交易和缺失的所有权证据分别写下。两处数字点的相对方向与距离不是五月照片的实测，更不能代表十月挂位。</p></div>';
  if(readGuides.has('degasValernesMNR')&&readGuides.has('renoirJuliaDaudetMNR'))$('compareCard').innerHTML+='<div class="note-card"><small>13 → 10b 厅 / 追索作品</small><h3>两幅肖像，两种来源结论</h3><p>你从 13 厅瓦莱尔纳的肖像走到 10b 厅都德夫人的肖像。两件作品都有馆方厅号记录，也都有 MNR 编号；馆方判定前者来源已查明、未遭掠夺，后者在 1941 年出售前的所有权仍未明。比较画中人物的姿态，再比较两份档案给出的不同结论。两处数字图像台都不是原作墙位。</p></div>';
  if(readGuides.has('cezanneKettle')&&readGuides.has('cezanneRouvelMNR'))$('compareCard').innerHTML+='<div class="note-card"><small>11 厅 / 同一画家</small><h3>从脸部走到水壶</h3><p>你在 11 厅走到两处塞尚数字图像点。比较老人脸部与静物的边缘、厚重笔触和不稳定的空间；再把《老人头像》未完成的画面，与其尚待查清的 MNR 来源分开。馆方确认两作在 11 厅，未公开彼此的实际墙位。</p></div>';
  if(readGuides.has('cezanneRouvelMNR')&&readGuides.has('renoirJuliaDaudetMNR'))$('compareCard').innerHTML+='<div class="note-card"><small>11 → 10b 厅 / MNR 路线</small><h3>两件作品，分别缺哪段证据？</h3><p>你从 11 厅塞尚《老人头像》走到 10b 厅雷诺阿《都德夫人》。馆方把两件作品的来源均列为未查明；前者的战时交易链涉及多位商人，后者在 1941 年售往科隆前的所有权未明。相同的研究状态并不代表同一段历史。数字图像点与两厅门位均为示意。</p></div>';
  if(readGuides.has('mnrSainteVictoireFront')&&readGuides.has('mnrSainteVictoireBack'))$('compareCard').innerHTML+='<div class="note-card"><small>10b 厅 / 绕过一件画</small><h3>正面提问，背面求证</h3><p>你亲自绕过同一件《圣维克多山》的示意展架。正面可以观察图像和风格；背面标签能核对 1930 年展览与曾经的鉴定意见。馆方现将作者列为匿名，来源链则已查明、未遭掠夺；这是两种不同问题。2026 年 5 月的中央双面陈列有馆方记录，10 月的准确展位待复核。</p></div>';
  if(readGuides.has('bracquemond1878')&&readGuides.has('bracquemondParabereTureen1892'))$('compareCard').innerHTML+='<div class="note-card"><small>33 厅 / 走向房间另一侧</small><h3>画框与餐桌之间</h3><p>你走到玛丽的《艺术缪斯》习作与费利克斯的汤盆设计图两处数字学习点。前者试验人物怎样进入更大的装饰方案，后者试验线条、浮雕感与实际器形怎样配合。两作年代和媒材不同；馆方近期的汤盆位置字段曾变化，因此这张卡比较的是数字图像，不代表两件原作当前同室或左右相邻。</p></div>';
  if(neoNotesSeen.size===2)$('compareCard').innerHTML+='<div class="note-card"><small>39 → 38 / 邻厅观察</small><h3>同样的色点，两种空间</h3><p>你从连接带分别进入 39、38 厅，读过西涅克《撑伞的女人》和修拉《背面模特》。回想前者几乎平面的轮廓，再看后者肩背的光照体积。两厅门位与作品墙位仍是示意。</p></div>';
  if(['seurat1887','signac1893','cross1908cypresses'].every(id=>readGuides.has(id))&&['5-38','5-39','5-40'].every(id=>walkedZoneIds.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>五层 38 → 39 → 40 厅 / 三次改变观看距离</small><h3>色点不是同一种答案</h3><p>你已走进三间厅并读过修拉的背影、西涅克的肖像与克罗斯的风景。回想每次靠近图像时看见的分色笔触，以及退开后分别出现的身体体积、装饰平面和南方景观。<a href="${evidence.sources['seurat-38']}" target="_blank" rel="noopener noreferrer">修拉档案 ↗</a> · <a href="${evidence.sources['signac-39']}" target="_blank" rel="noopener noreferrer">西涅克档案 ↗</a> · <a href="${evidence.sources['cross-40']}" target="_blank" rel="noopener noreferrer">克罗斯档案 ↗</a>确认各自厅号；<a href="${evidence.sources['orsay-neo-impressionism-exhibition-2005']}" target="_blank" rel="noopener noreferrer">馆方历史专题 ↗</a>提醒，点彩不能被缩成单一的视网膜混色公式。数字图像点与门距仍为示意，三作真实相对墙位待核。</p></div>`;
  if(readGuides.has('seurat1887')&&readGuides.has('seuratCircus1891'))$('compareCard').innerHTML+='<div class="note-card"><small>38 厅 / 两种观看距离</small><h3>从背影走向马戏团</h3><p>你在同厅走过修拉的小幅模特习作与大幅《马戏团》。比较人物肩背的色点与舞台、观众席的线条：同一种分色方法如何服务于身体体积和公共表演两种问题？馆方确认两作在 38 厅；数字图像的相对位置和步行距离不是现场测绘。</p></div>';
  if(['seurat1887','seuratCircus1891','crossIrmaClare1891'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>38 厅 / 走过三种尺度</small><h3>色点怎样改变你的站位？</h3><p>小幅《背面模特》让你靠近肩背；大幅《马戏团》让你退后看舞台与观众；克罗斯的全身肖像又把人物放进由地砖、扇柄和屏风组成的空间。每幅各找一处细小笔触、一条引导视线的线，再回想自己为何调整观看距离。<a href="${evidence.sources['cross-irma-clare-38']}" target="_blank" rel="noopener noreferrer">馆方肖像档案 ↗</a>确认 38 厅；三处数字点不是原作墙位。</p></div>`;
  if(readGuides.has('cross1908cypresses')&&readGuides.has('selmersheimRascasse1914'))$('compareCard').innerHTML+='<div class="note-card"><small>40 厅 / 两幅画</small><h3>色点从树影走到桌面</h3><p>你在 40 厅走到克罗斯的风景与塞尔默斯海姆－德格朗日的静物两处导览。各找一组相邻的互补色，比较它们怎样构成阳光与桌上物件。馆方确认两件在 40 厅，但 Demo 的两处图像与学习点不是现场相对位置。</p></div>';
  if(['cross1908cypresses','selmersheimRascasse1914','laRochefoucauldEm1900'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>40 厅 / 三幅画</small><h3>同一种技法，三种观看</h3><p>你走过风景与静物，又为肖像转身。比较色点怎样成为树影、鱼和一张脸；馆方确认三件作品的厅号，不确认游戏中图像台的墙面、顺序和距离。</p></div>';
  if(readGuides.has('signac1893')&&readGuides.has('signac1892wellArchive'))$('compareCard').innerHTML+='<div class="note-card"><small>39 → 42 / 油画与纸本档案</small><h3>同一画家，两种证据</h3><p>你在 39 厅读过《撑伞的女人》，又走到 42 厅的档案学习站。比较油画的色彩曲线与纸本中人物、井和道路的组织；再核对两张作品页的陈列状态。馆方把前者标在 39 厅，后者标为当前未展出。两件不是已证实的草稿与成品，42 厅数字点也不是现场展位。</p></div>';
  if(readGuides.has('denis1903imitation')||readGuides.has('signac1892wellArchive')){
    const both=readGuides.has('denis1903imitation')&&readGuides.has('signac1892wellArchive');
    $('compareCard').innerHTML+=`<div class="note-card"><small>41 → 42 厅 / 纸本与陈列证据</small><h3>${both?'同是纸本，能确认的却不同':'沿画廊找另一种纸本证据'}</h3><p>${both?'你从 41 厅的德尼图稿数字点沿卡尚画廊走过折角，又在 42 厅读了西涅克纸本档案。回想两张图的线条与留白：前者服务一本书的制作，后者试探人物、井和道路的构图。':'请沿卡尚画廊实际走到另一间厅的数字点，再比较德尼图稿与西涅克纸本的用途和画面安排。'}<a href="${evidence.sources['denis-41-exhibition']}" target="_blank" rel="noopener noreferrer">馆方 41 厅展讯 ↗</a>确认从德尼图稿组中选件陈列，却没有确认页面所示单张的展柜；<a href="${evidence.sources['signac-well-paper-42-archive']}" target="_blank" rel="noopener noreferrer">西涅克逐件页 ↗</a>明确写该纸本当前未展出。42 厅当季主题和实物清单仍待核，数字点不是真实墙位。${exhibitionExpired(room41Note)?'德尼专题展期已结束，现况须重查。':'德尼专题公布展期至 2027 年 1 月 10 日。'}</p></div>`;
  }
  if(['degasBlue','morisotHydrangea','renoirGabrielle'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>37 厅 / 三处数字导览</small><h3>画家怎样引导你的目光</h3><p>沿德加的蓝色动作、莫里索的人物与花、雷诺阿的玫瑰与面容，比较颜色和边缘怎样安排观看顺序。三件较新的法文逐件页均标 37 厅；雷诺阿较早英文页仍标 35 厅。数字点不是实际画位，也不能证明三画当日同厅或相邻。</p></div>';
  if(readGuides.has('ferniqueAssembly1884')&&readGuides.has('flamantMonduitWorkshop1876'))$('compareCard').innerHTML+='<div class="note-card"><small>69 展区 / 1876 → 1884</small><h3>巨像怎样从构件走向组装</h3><p>你走过两处工坊照片数字点。1876 年的蒙迪工坊照片让构件与制作空间可见；1884 年的费尔尼克照片记录另一工坊的组装阶段。比较两张照片的取景与各自缺失的信息，再用馆方展讯补上运输、基座与 1886 年揭幕。两图不是同一工坊的连续拍摄，也没有证据证明它们分别展在 69a、69b。</p></div>';
  if(readGuides.has('daumierRepublic')&&readGuides.has('soitouxRepublic1850'))$('compareCard').innerHTML+='<div class="note-card"><small>底层 4 厅 ↔ 中层 69 展区</small><h3>两件《共和国》，两种政治形象</h3><p>你从杜米埃画中的母亲与孩子走到索伊图的铜电铸小像，分别看寓意动作与物件铭文怎样说明共和国。两件并非同一场竞赛的作品；索伊图只核到合并的 69 厅及当季展览，a／b 分区和展柜位置未知。比较需要你实际换层行走，数字点不代表原作相对位置。</p></div>';
  if(['marvilleVercingetorix1865','ferniqueAssembly1884','flamantMonduitWorkshop1876'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>69 展区 / 三张照片</small><h3>纪念碑怎样被看见</h3><p>你在数字学习点之间走过 1865 年沙龙雕像、1876 年工坊构件与 1884 年自由女神像组装三种场景。分别找出观众、工匠和纪念碑在画面中的位置；再问照片各自没有拍到什么。馆方只将马维尔与弗拉芒照片定位到中层 69 厅，费尔尼克照片是展讯图像；三个学习点的顺序和 a／b 归属均为示意。</p></div>';
  if(readGuides.has('danethanAquarelles1888')&&readGuides.has('ferniqueAssembly1884'))$('compareCard').innerHTML+='<div class="note-card"><small>61 厅 → 69 展区 / 陈列也有时间</small><h3>同一间厅，为什么会讲不同故事？</h3><p>你在 61 厅读过达内唐《水彩画》，又走到现今 69 厅巴托尔迪展的资料点。馆方 2025 年文章曾把《水彩画》置于 69 厅，与德尼《向塞尚致敬》对照；现行作品页则标 61 厅。回想：把一幅女性艺术工作室的画与世纪之交的绘画放在一起，和把它放在装饰艺术家具附近，会引出哪些不同问题？这是两份有日期的馆方记录之间的策展比较，不表示《水彩画》今天仍在 69 厅，也不证明它现在与 61 厅家具相邻。69a／69b 分界及数字站位未核。</p></div>';
  if(monetSignacCompared)$('compareCard').innerHTML+='<div class="note-card"><small>34 → 39 / 跨翼观察</small><h3>同一把伞，两种画面</h3><p>你从 34 厅步行到 39 厅，看过莫奈与西涅克的撑伞女人。前者让人物参与风、云与光的变化；后者用线条和对比色压平空间。奥赛的西涅克作品页直接提到莫奈的两幅户外人物习作；两作的墙位仍未知。</p></div>';
  if(riverCompared)$('compareCard').innerHTML+='<div class="note-card"><small>30 ↔ 32 / 阿让特伊河岸</small><h3>同一座桥，两次取舍</h3><p>你走过 30、31、32 厅，读过莫奈两幅阿让特伊河景。比较桥、船、天空和水面分别占多少画幅；30 厅的《河湾》把现实七拱桥画为五拱，说明观察也包含构图选择。作品墙位仍未知。</p></div>';
  if(modernLifeRouteStage===3)$('compareCard').innerHTML+='<div class="note-card"><small>30 → 31 → 32 厅 / 现代生活三站</small><h3>画家把你放在哪里？</h3><p>你按顺序走过河岸、咖啡馆与桥的三个数字导览。比较画面给观众的站位：莫奈的河岸和桥让视线向水面与远方延伸；德加把邻桌的空白推到前景，让两个人相邻却不相望。每站先找一个可见的构图证据，再区分自己的情绪推断与馆方给出的制作背景。馆方作品页确认三件作品分别标在 30、31、32 厅；数字点、门洞和墙位没有逐一实测。</p></div>';
  if(readGuides.has('caillebotteBoat1877')&&readGuides.has('degas1876cafe'))$('compareCard').innerHTML+=`<div class="note-card"><small>31 厅 / 同船与邻桌</small><h3>画家给你留了哪个座位？</h3><p>你步行读过《划船》与《咖啡馆里》。前者让船沿指向观看者所在的位置，后者用前景空桌留出邻桌；两种取景都制造“身在现场”的感觉，却不保证你知道人物的内心。分别指出一条边缘和一道目光，再比较你感到的亲近或疏离。<a href="${evidence.sources['caillebotte-boat-room31-20261021']}" target="_blank" rel="noopener noreferrer">卡耶博特馆方逐件页 ↗</a>于 2026 年 10 月 21 日更新并标 31 厅；两件原作的实际墙位与相对距离未核。</p></div>`;
  if(emotionPaletteRouteStage){const next=['','31 厅的德加咖啡馆','34 厅的莫奈撑伞人物','36 厅的梵高花卉'][emotionPaletteRouteStage];$('compareCard').innerHTML+=`<div class="note-card"><small>五层 29 → 31 → 34 → 36 厅 / 情绪调色盘 ${emotionPaletteRouteStage}／4</small><h3>${emotionPaletteRouteStage===4?'把感受带回画面':'下一站：'+next}</h3><p>${emotionPaletteRouteStage===4?'你步行读过花田、咖啡馆、风中的人物与花卉四处数字导览。任选两幅，先说出你感到的情绪，再指向颜色、裁切、光线或笔触的可见证据；同一幅画让不同观众感到不同，也完全合理。':'请沿五层展厅实际走到下一处数字图像台，打开讲解，按自己的节奏比较第一印象和画面的可见细节。'}<a href="${evidence.sources['orsay-family-emotions-2026']}" target="_blank" rel="noopener noreferrer">馆方 2026 家庭导览 ↗</a>提出 29–30、30–32、34、36 厅的记忆、情绪、声音和颜色练习；这里的四件作品是 Demo 选用的观察对象，不是馆方指定路线或当季挂位。数字图像台与真实墙位尚未核对。</p></div>`;}
  if(Array.from({length:9},(_,i)=>`5-${i+29}`).every(id=>walkedZoneIds.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>五层 29 → 37 厅 / 长廊漫游</small><h3>一条视线，九个厅号</h3><p>你已亲自经过这九个编号空间。回头想想：途中每段短隔墙都留了通行缺口，画面和人却在不同段落间重新组合。<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图</a>画出错位的局部隔墙与连续通路；试着原路走回 29 厅，比较在 33 厅前后停步时能看见的数字资料。游戏中的开口宽度、隔墙位置和作品站位没有实测，不能当作现场测绘。</p></div>`;
  if(cachinBayCrossings.size){const complete=cachinBayCrossings.size===4;$('compareCard').innerHTML+=`<div class="note-card"><small>五层 43 → 47 厅 / 连续展段</small><h3>${complete?'沿内侧通行带走过五厅':'沿内侧通行带继续走'}</h3><p>${complete?'你已从相邻展段之间逐次穿过四处图示缺口。回头观察：小人不必每看完一厅都退回卡尚画廊，局部隔墙让同一条路连续，同时又把观看分成不同段落。再想想你读过的绘画、装饰、歌舞厅和电影导览，是怎样从静止图像走向表演与运动的。':'已跨过 '+cachinBayCrossings.size+'／4 处相邻展段；沿 43、44、45、46、47 厅继续步行，可比较隔墙与敞开通行带怎样同时组织观看。'}<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a>只支持这些展段的通行关系；游戏中的开口坐标、宽度及秋季布置未核。数字导览的作品不代表当季原作挂位。</p></div>`;}
  if(readGuides.has('monet1872basin')&&readGuides.has('monetArgenteuilRegatta1874'))$('compareCard').innerHTML+='<div class="note-card"><small>30 厅 / 两幅阿让特伊</small><h3>同一地点，不同的观察任务</h3><p>你在同厅走过《阿让特伊的河湾》和《阿让特伊的帆船比赛》两处数字导览。先比桥与船在画面中的位置，再想为什么后者的主题是河上比赛。馆方逐件页确认两作均标 30 厅，也记录了《帆船比赛》的卡蒙多收藏经历；数字站位不是两幅原作的相对墙位。</p></div>';
  if(readGuides.has('monet1874bridge')&&readGuides.has('guillauminValhubert1880'))$('compareCard').innerHTML+='<div class="note-card"><small>32 厅 / 桥、水与天气</small><h3>现代风景的两种时刻</h3><p>你在同厅两处资料点读过莫奈的河上晴光与吉约曼的城市雪景。比较交通设施怎样改变河景，以及画家如何分别用倒影和雪组织视觉。馆方现行作品页均标 32 厅；两幅图像的间距与墙面是游戏示意。吉约曼作品在 2025 年专题路线图上曾标 42 厅，以现行逐件档案为准。</p></div>';
  if(readGuides.has('carriesGrenouillard')&&readGuides.has('bugattiDrageoir1910'))$('compareCard').innerHTML+='<div class="note-card"><small>65 厅 / 陶土与金属</small><h3>动物形体怎样变成器物？</h3><p>你在两个数字点之间走过：卡里埃斯让釉面炻器的蛙形变得像人，布加迪让金工糖果盅长出象头。分别找出轮廓最像动物的地方，再观察釉面与金属表面怎样接光。两件的厅号都有馆方逐件页支持；它们的实际展柜、相对位置与观看距离未公布。</p></div>';
  if(readGuides.has('denis1903imitation')&&readGuides.has('denis1903imitationLight'))$('compareCard').innerHTML+='<div class="note-card"><small>41 厅 / 走过两张在线图稿</small><h3>明暗怎样替文字安排节奏？</h3><p>第一张让树影和地面的线条慢慢引你深入；第二张把手写行留在画框外，用放射线与密集暗部制造停顿。回想你先读文字还是先看图：装饰并非逐句翻译，它也在组织翻页的速度。两张图都来自馆方专题页的同组在线图像；馆方没有公布单张展柜或两张在 41 厅的相对位置，游戏中的步行距离仅是数字学习路线。</p></div>';
  if(readGuides.has('denis1903imitation')&&readGuides.has('redon1901frieze'))$('compareCard').innerHTML+=`<div class="note-card"><small>41 厅 → 卡尚画廊 / 书页与房间</small><h3>装饰怎样改变人的脚步？</h3><p>你已走到德尼图稿和雷东花卉饰带的两处数字点。想象读德尼图稿时把目光从图像移向文字、翻到下一页；再想雷东原为室内设计的横长饰带，要求视线沿墙移动。两种装饰都跟身体的时间有关，却服务不同的空间。<a href="${evidence.sources['denis-41-exhibition']}" target="_blank" rel="noopener noreferrer">德尼当季展讯</a>明确标 41 厅；<a href="${evidence.sources['redon-flower-frieze']}" target="_blank" rel="noopener noreferrer">雷东逐件页</a>只标卡尚画廊，不能证明原作就在 45 厅或两件作品有当季相对墙位。${exhibitionExpired(room41Note)?'德尼专题展期已结束，这条比较保留为历史阅读。':'德尼专题公布展期至 2027 年 1 月 10 日。'}</p></div>`;
  if(readGuides.has('serusier1888talisman')&&readGuides.has('redon1901frieze'))$('compareCard').innerHTML+='<div class="note-card"><small>卡尚画廊 / 两种画面尺度</small><h3>一块小木板，一段横长的墙</h3><p>你走到两处主题数字导览：塞吕西耶用 27×21.5 厘米的木板把风景压成颜色关系；雷东用 35×165.5 厘米的饰带让花卉沿水平方向展开。先分别按原比例想象观看距离，再回忆步行时目光是停在小画前，还是需要沿墙移动。<a href="https://www.musee-orsay.fr/fr/oeuvres/le-talisman-paysage-au-bois-damour-8028" target="_blank" rel="noopener noreferrer">塞吕西耶 ↗</a> · <a href="https://www.musee-orsay.fr/fr/oeuvres/frise-de-fleurs-marguerite-rose-25629" target="_blank" rel="noopener noreferrer">雷东 ↗</a>。馆方只确认两作在卡尚画廊范围；43／45 厅的数字站位不是当季原作墙位。</p></div>';
  if(readGuides.has('serusier1888talisman')&&walkedZoneIds.has('5-43')){const crossed=cachinBayCrossings.has('43|44'),complete=crossed&&readGuides.has('gauguin1898whitehorse')&&walkedZoneIds.has('5-44');$('compareCard').innerHTML+=`<div class="note-card"><small>43 → 44 厅 / 沿内侧通行带步行</small><h3>${complete?'颜色从所见走向想象':'沿展厅内侧，去找另一种颜色'}</h3><p>${complete?'你从 1888 年塞吕西耶在高更指导下画的《护身符》走到高更 1898 年的《白马》。前者还可辨树、河和小径，却用相邻色面改变自然的本色；后者让白马染上植被的绿色，且不画天空和地平线。各指出一处“颜色不照搬物体”的证据，再比较：一块户外小木板与一幅经过综合的塔希提景观，分别怎样让你相信它们仍是风景？':'先在 43 厅读《护身符》，从内侧通行带穿过两厅，再在 44 厅读《白马》；只回到主画廊再进入，不会完成这条空间观察。'}<a href="${evidence.sources['serusier-talisman']}" target="_blank" rel="noopener noreferrer">《护身符》馆方档案 ↗</a> · <a href="${evidence.sources['gauguin-white-horse']}" target="_blank" rel="noopener noreferrer">《白马》馆方档案 ↗</a>只确认两作在卡尚画廊范围；数字点不代表当季原作分别挂在 43／44 厅，内侧开口坐标与秋季通行状态仍待核。</p></div>`;}
  if(readGuides.has('monet1874bridge')&&readGuides.has('monetCamilleDeathbed1879'))$('compareCard').innerHTML+=`<div class="note-card"><small>32 厅 / 走过五年，换一个主题</small><h3>同一种笔触，会说同一种话吗？</h3><p>你从 1874 年《阿让特伊的桥》走到 1879 年《卡米耶临终》。先指出桥下碎开的倒影，再回想肖像中被蓝灰笔触围住的脸；比较画法，不能把两幅画的情绪或创作处境等同。<a href="${evidence.sources['monet-32']}" target="_blank" rel="noopener noreferrer">桥的馆方档案</a>与<a href="${evidence.sources['monet-camille-deathbed-32']}" target="_blank" rel="noopener noreferrer">肖像的馆方档案</a>均标 32 厅，但没有给出原作相对挂位；你走过的距离是数字学习路线。</p></div>`;
  if(readGuides.has('monet1873poppies')&&readGuides.has('monetMagpie1869'))$('compareCard').innerHTML+='<div class="note-card"><small>29 厅 / 两种户外时刻</small><h3>即兴感怎样被经营出来</h3><p>你步行看过莫奈《罂粟花》与《喜鹊》的数字导览。比较花点、行人、栅栏和小鸟怎样引导视线；《喜鹊》被遮盖的旧房屋须借馆方技术研究辨认，不能凭成画“看出来”。两作厅号经馆方现行档案确认，图像点距离与挂画墙位仅是示意。</p></div>';
  if(['monet1873poppies','monetMagpie1869','monetGardenWomen1866'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>29 厅 / 三幅莫奈</small><h3>一瞬间有多少次选择</h3><p>你在同厅走过花田、花园与雪地三处数字导览。比较花点、树荫与雪影怎样引导目光；《花园中的女人们》的改动与《喜鹊》被遮盖的房屋都有馆方技术研究支持。画面可见效果与制作证据不能混为一谈，三处图像台也不是原作的真实墙位。</p></div>';
  if(monetMotifCompared)$('compareCard').innerHTML+='<div class="note-card"><small>32 ↔ 34 / 经过当季陈列</small><h3>莫奈怎样画流动</h3><p>你走过 33 厅的轮换陈列，读过莫奈 1874 年的《阿让特伊的桥》和 1886 年的《撑伞的女人》。比较桥墩与伞沿的清晰边界，再比较水上倒影与裙摆边缘的松动。33 厅主题会变，别把它当作固定的历史过渡。</p></div>';
  if(readGuides.has('rivierechatnoir1887')&&readGuides.has('salisShadow1886')&&readGuides.has('caranDrums'))$('compareCard').innerHTML+='<div class="note-card"><small>46 → 47 / 黑猫到电影</small><h3>从聚会到投影</h3><p>你走过 46、47 厅的三个数字导览点。比较聚会照片、萨利斯的单人剪影和鼓手阵列，找出人物怎样从一次社交聚会变成可反复表演的角色，再变成群体节奏。照片原作当前未展出；两件剪影只确认在 46／47 厅范围，数字点不是展柜。</p></div>';
  if(readGuides.has('cormonCain1880')&&readGuides.has('hoetgerHumanMachine1902'))$('compareCard').innerHTML+=`<div class="note-card"><small>55 → 56 厅 / 身体与尺度</small><h3>一支队伍，一名矿工</h3><p>你沿可走路线读过《该隐》和《人类机器》两处数字导览。回想前者怎样用巨幅、横向队伍与荒原制造史诗，再看后者如何把身体挤进木支架。<a href="${evidence.sources['cormon-55-2026']}" target="_blank" rel="noopener noreferrer">馆方策展对谈</a>解释了《该隐》如何把圣经叙事与十九世纪的史前想象结合；馆方法英逐件页 11 月 5 日更新后均标 55 厅，具体墙位仍待核。这张卡记录观看问题，不表示两件原作此刻分别陈列在 55、56 厅。</p></div>`;
  if(readGuides.has('hoetgerHumanMachine1902')&&readGuides.has('dalouChatimentsRelief'))$('compareCard').innerHTML+='<div class="note-card"><small>56 厅 / 两种浮雕</small><h3>从矿井到文学寓意</h3><p>你在同厅走到赫特格《人类机器》和达卢《惩罚（三号）》两处数字点。比较身体、背景与材料表面如何让压力可见，再核对哪些理解来自作品标题和馆方档案。两件作品现行页标 56 厅，但两个数字点不是原作的相对位置。</p></div>';
  if(['dalouForgeron1886','hoetgerHumanMachine1902','dalouChatimentsRelief'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>56 厅 / 走过三种劳动与压力</small><h3>身体怎样与工具、背景相接？</h3><p>你已在 56 厅走过《铁匠》《人类机器》和《惩罚（三号）》的数字学习点。先比较铁匠的举锤姿势与矿工被木支架围住的身体，再看达卢的浅浮雕怎样借雨果《惩罚集》把题目带进图像。请各指出一处能直接看见的线索，再辨认哪些知识需要读馆方档案。<a href="${evidence.sources['dalou-forgeron-56']}" target="_blank" rel="noopener noreferrer">《铁匠》馆方档案 ↗</a>最后修改于 2026-06-18，早于秋季展览；三处数字台不证明十月原作展位或相邻关系。</p></div>`;
  if(readGuides.has('dalouProneSketch1883')&&readGuides.has('dalouChatimentsRelief'))$('compareCard').innerHTML+='<div class="note-card"><small>55 → 56 厅 / 同一雕塑家</small><h3>从陶土小稿走向青铜浮雕</h3><p>分别观察一个俯卧身体与浅浮雕中的人物怎样接触地面或背景，再核对材料、尺度和题目。两作的制作先后关系未证实；55 厅记录早于《J’AI VU》开幕，数字点不是已核实的展柜位置。</p></div>';
  if(readGuides.has('bartholomeCryingGirl1894')&&readGuides.has('moreauJason1865'))$('compareCard').innerHTML+='<div class="note-card"><small>59 厅 / 走到另一处数字点</small><h3>哀悼的身体与带文字的神话</h3><p>巴托洛梅用不足半米的青铜像凝住动作；莫罗在纵向画幅里同时安排人物与奥维德诗句。回看两件图像，比较身体姿态、材料和文字如何改变你理解故事的方式。馆方现行法文页把两件作品都标为 59 厅，具体墙位及彼此距离未公开；数字点不是现场展位。</p></div>';
  if(readGuides.has('hoetgerHumanMachine1902')&&readGuides.has('lhermitteHarvestPay1882'))$('compareCard').innerHTML+='<div class="note-card"><small>58 → 56 / 劳动的形象</small><h3>开阔画面与逼仄坑道</h3><p>你在 58 厅读过未展出的《收割者的报酬》档案，再走到 56 厅看《人类机器》的数字导览。比较付款关系与受压的劳动身体；馆方只确认赫特格作品在 56 厅，莱尔米特原作当前未展出。这是一条学习路线，两个数字点不是原作的现场站位。</p></div>';
  if(room55to58Crossed||room58to59Crossed)$('compareCard').innerHTML+=`<div class="note-card"><small>55 ↔ 58 ↔ 59 厅 / 隔墙中的通行带</small><h3>${room55to58Crossed&&room58to59Crossed?'连续走过三个展厅':'再走过另一处缺口'}</h3><p>${room55to58Crossed&&room58to59Crossed?'你已沿这排展厅走过两处缺口。回想从局部隔墙旁穿行时，视线怎样转入下一间厅；再比较历史画、自然主义与象征主义会让你提出哪些不同的观看问题。':'你已穿过一处相邻展厅的侧边缺口。沿内排继续寻找另一处，再比较行走怎样改变你看作品的顺序。'}<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方夏季导览图</a>画出 55／58／59 厅的局部隔墙与缺口；游戏中的宽度、坐标及秋季《J’AI VU》布展后的通行尚未核实。这不是灯光装置的实测动线。</p></div>`;
  if(['holzerWarHistory55','lhermitteHarvestPay1882','bartholomeCryingGirl1894','courbetAtelier'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+='<div class="note-card"><small>55 → 58 → 59 → 7 / 跨层阅读</small><h3>四种让时代可见的方法</h3><p>回看历史画、劳动、哀伤与库尔贝画室中的人物关系。馆方法文展页支持这四类主题；公开合同列出相应厅号作为施工范围，不能据此判定灯光装置的最终站位。58 厅的莱尔米特作品当前未展出，四处数字点均不是实物墙位。</p></div>';
  if(readGuides.has('holzerArchiveVoices')&&readGuides.has('devambezCharge1902Archive'))$('compareCard').innerHTML+='<div class="note-card"><small>57 厅 / 在同厅移动、换一种证据</small><h3>俯视人群，倾听文字</h3><p>你走过整展档案学习点，又转向《冲锋》的馆藏档案图像。先指出画中警察、人群与中央空处；再追问一段历史文字的作者、日期和出处。画面和档案各有选择与盲区。《冲锋》现行作品页明确写原作未展出；两处数字点不代表现场相邻陈列。</p></div>';
  if(readGuides.has('bashkirtseffMeeting1884')&&readGuides.has('holzerArchiveVoices'))$('compareCard').innerHTML+=`<div class="note-card"><small>57 厅 / 画中谁能发言</small><h3>从孩子的圆圈，到档案里的声音</h3><p>你走近两处数字点并转身阅读。回想《一个集会》里男孩们围着玩具的目光、画面边缘背身的女孩，再回到霍尔泽取自不同作者的文字：作品怎样选择谁能被看见、谁的声音会留下？<a href="${evidence.sources['bashkirtseff-meeting-room57-20261019']}" target="_blank" rel="noopener noreferrer">馆方作品页 ↗</a>与<a href="${evidence.sources['holzer-text-credits-2026']}" target="_blank" rel="noopener noreferrer">展览文字来源 ↗</a>分别支持画作与整展背景；作品页厅号早于开幕，比较卡不表示两件实物在 57 厅相邻。</p></div>`;
  if(readGuides.has('harrisonSolitude1893')&&readGuides.has('holzerArchiveVoices'))$('compareCard').innerHTML+=`<div class="note-card"><small>8c → 57 厅 / 同一作品，不同年份</small><h3>画作移动后，展厅的故事也会改变</h3><p>你在底层 8c 厅读过哈里森《孤独》，又走到中层 57 厅。<a href="${evidence.sources['harrison-solitude-room57-2025']}" target="_blank" rel="noopener noreferrer">馆方 2025 年活动</a>曾把《孤独》写在 57 厅；<a href="${evidence.sources['echos-invisible-8c-exhibition']}" target="_blank" rel="noopener noreferrer">2026 年 8c 厅专题展讯</a>则把它列入 8c 厅。两份资料记录的是不同时刻，不能把旧厅号变成今天的挂画地图。回想在两个楼层各自读到的主题：一幅画进入不同陈列，会向观众提出什么新问题？</p></div>`;
  if(readGuides.has('holzerArchiveVoices')&&readGuides.has('holzerStoneAndLight'))$('compareCard').innerHTML+=`<div class="note-card"><small>57 → 60 厅 / 走过两种阅读方式</small><h3>一句话在哪里变成另一件事？</h3><p>你已步行读过两处《J’AI VU》整展学习点。先问文字是谁写的、何时写的、经谁翻译或选择；再比较它刻在石上与流过 LED 时，观看者能停留、回读和共同阅读多久。<a href="${evidence.sources['holzer-text-credits-2026']}" target="_blank" rel="noopener noreferrer">馆方文字来源说明</a>与<a href="${evidence.sources['holzer-jai-vu-booklet-2026']}" target="_blank" rel="noopener noreferrer">展览手册</a>支持这两种媒介的比较，但没有把某句话或装置定位到 57、60 厅。两处数字点只是步行学习路线。</p></div>`;
  if(room56to57Crossed)$('compareCard').innerHTML+=`<div class="note-card"><small>56 → 57 厅 / 历史展线</small><h3>“两厅之间”也是一个展位</h3><p>你已从 56 厅走进 57 厅。<a href="${evidence.sources['orsay-climate-route-2025']}" target="_blank" rel="noopener noreferrer">馆方 2025 年《气候》路线图</a>曾把默尼耶《土地》标在“两厅之间”；<a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">2026 年夏季导览图</a>仍画出这两厅相通的缺口。试着回想跨过边界时，作品若位于过渡处，会同时属于哪一段观看路线？<a href="${evidence.sources['meunier-glebe-current-unexhibited']}" target="_blank" rel="noopener noreferrer">馆方现行作品页</a>明确标注《土地》目前未展出；这段旧路线不能证明作品现时位置，也不能确定门洞的实际坐标。</p></div>`;
  if(room57VaultSeen)$('compareCard').innerHTML+=`<div class="note-card"><small>57 厅 / 空间观察</small><h3>一座高拱，两个厅号</h3><p>你走近并面向拱形轮廓。<a href="${evidence.sources['holzer-fitout-dce-2026']}" target="_blank" rel="noopener noreferrer">2026 年布展工程图</a>画出高拱端墙，标题写 57／58 厅、图内写 57 厅、页脚又写 58 厅；它不是当季竣工或展品定位记录。${room58DomeSeen?'你也已走到 58 厅观察穹顶：比较两种拱形如何组织视线，同时保留图纸厅号未消解的疑问。':'请沿图上相通的展厅路线走到 58 厅，再观察馆方活动明确提到的穹顶。'}</p></div>`;
  if(room58DomeSeen)$('compareCard').innerHTML+=`<div class="note-card"><small>58 厅 / 空间观察</small><h3>抬头看穹顶</h3><p>你走到厅内并转身看向上方。<a href="${evidence.sources['room58-dome-2023']}" target="_blank" rel="noopener noreferrer">馆方活动记录</a>确认 58 厅有穹顶，也提到大幅绘画；这不能证明现在挂着哪些画。像素轮廓的弧度、颜色和尺寸仍是示意。${readGuides.has('fritelPoetry1900')?'你也读过 51 厅旧酒店节庆大厅的壁画导览：比较两处建筑怎样让观看从画面扩展到整间房。':'沿可返回的路线走到 51 厅，阅读旧酒店节庆大厅壁画的导览，再比较两处空间。'}</p></div>`;
  if(['0-sculpture','2-51'].every(id=>walkedZoneIds.has(id))&&readGuides.has('orsayNaveArchitecture')&&readGuides.has('fritelPoetry1900'))$('compareCard').innerHTML+=`<div class="note-card"><small>底层中殿 ↔ 中层 51 厅 / 旧车站与酒店</small><h3>同一建筑，两种迎接旅客的空间</h3><p>你已走过中殿，也到旧酒店节庆大厅看过《诗歌》。回想两处空间怎样安排身体：<a href="${evidence.sources['station-history']}" target="_blank" rel="noopener noreferrer">馆方建筑史</a>说明中殿从车站交通轴线变成美术馆的参观主轴；<a href="${evidence.sources['fritel-poesie-51']}" target="_blank" rel="noopener noreferrer">作品档案</a>确认《诗歌》属于 1900 年酒店大厅的固定墙饰。<a href="${evidence.historicalSpatialSources['govr-salle-fetes-scan'].publicPhotoUrl}" target="_blank" rel="noopener noreferrer">较早的大厅影像</a>可对照拱窗、吊灯与木地板，不能证明当季门位或陈列。沿已走过的路线返回另一处，再比较长轴引导你前进与大厅装饰让你停步的方式。游戏距离、门位和壁画屏幕方位仍是示意。</p></div>`;
  if(['2-terrace-1870','2-terrace-1880'].every(id=>walkedZoneIds.has(id))&&['barriasNature1899','pomponPolarBear'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>中层塞纳 ↔ 里尔雕塑平台 / 步行观察</small><h3>一边让材料说话，一边让轮廓说话</h3><p>你已亲自走到两侧平台，读过巴里亚斯《揭开面纱的自然》和蓬蓬《白熊》。先回想前者的面纱、身体与多色石材怎样把“自然”变成可揭示的寓言，再追踪后者的背线、腹线和四足：细节减少后，重量与步伐如何仍然成立？回程再看一次两件作品，试着只用材料或外轮廓描述各自的效果。<a href="${evidence.sources['barrias-terrace-seine']}" target="_blank" rel="noopener noreferrer">巴里亚斯馆方档案 ↗</a> · <a href="${evidence.sources['pompon-white-bear-terrace']}" target="_blank" rel="noopener noreferrer">蓬蓬馆方档案 ↗</a>确认作品身份与平台范围；两作没有据此建立直接影响关系。游戏中的数字站位、两平台间距离与原作精确展位均非现场测绘。</p></div>`;
  if(walkedZoneIds.has('2-terrace-rodin')&&['rodinGatesOfHell','rodinMinotaur1885'].every(id=>readGuides.has(id)))$('compareCard').innerHTML+=`<div class="note-card"><small>罗丹平台 / 走近，再退后</small><h3>三十厘米与六米之间</h3><p>你在同一平台走到《地狱之门》和《米诺陶》的两个数字图像点。先想想看巨门时怎样退后、仰视，再看小型青铜时怎样靠近辨认两个人物；尺度改变了你能同时看见整体和细部的距离。<a href="${evidence.sources['rodin-gates-of-hell']}" target="_blank" rel="noopener noreferrer">《地狱之门》馆方档案 ↗</a>与<a href="${evidence.sources['rodin-minotaur-terrace']}" target="_blank" rel="noopener noreferrer">《米诺陶》馆方档案 ↗</a>分别记录尺寸和平台范围；没有证据证明后者是巨门的组成部分。两处数字点的位置与相距步数不代表实物底座。</p></div>`;
  if(readGuides.has('restaurantArchitecture')){
    const returned=restaurantReturnStage===3,ceilingRead=readGuides.has('fritelApollo1900');
    $('compareCard').innerHTML+=`<div class="note-card"><small>中层 51 厅 ↔ 餐厅 / 旧酒店的两间公共空间</small><h3>${returned&&ceilingRead?'抬头以后，再看一间房怎样被使用':'沿原路返回，再比较天花'}</h3><p>${returned&&ceilingRead?'你读过 51 厅的天顶圆画，也在餐厅看过历史天花与当代座椅，之后经 D 交通区步行返回 51 厅。回想两次抬头：同属旧酒店空间，一处仍供人用餐，另一处让你在馆内停步观看；空间的用途会改变观看姿态。':returned?'你已经从餐厅经 D 返回 51 厅；再走近天顶圆画的数字导览点，向上转身阅读，然后比较两间房。':'从餐厅走回 D 交通区，再向下进入 51 厅。读过本厅天顶圆画后，这张卡才会展开；不能只凭两张照片完成路线。'}<a href="${evidence.sources['orsay-restauration']}" target="_blank" rel="noopener noreferrer">馆方餐厅资料 ↗</a> · <a href="${evidence.sources['fritel-apollo-51']}" target="_blank" rel="noopener noreferrer">馆方天顶圆画档案 ↗</a>分别支持装饰与作品身份；餐厅入口、两处观看站位及行走距离未经测绘。</p></div>`;
  }
  if(room50NotesSeen.size===2)$('compareCard').innerHTML+='<div class="note-card"><small>50 号连桥 / 两枚奖章</small><h3>公共纪念与个人侧影</h3><p>你沿桥走到两个数字导览点，看过 1889 年的双面世博会奖章与 1900 年的单面《紫罗兰女子》。指出一处文字、一处人物线条，再比较它们怎样利用很小的金属表面。馆方现行作品页只把两件标为中层连桥，数字点不代表实际展柜。</p></div>';
  if(readGuides.has('fritelPoetry1900')&&readGuides.has('fritelApollo1900'))$('compareCard').innerHTML+='<div class="note-card"><small>51 厅 / 墙面与天顶</small><h3>一间大厅本身就是作品</h3><p>你在同一间厅里走过《诗歌》的墙面学习点，又抬头看《阿波罗的战车》。比较梯形墙饰和圆形天顶画怎样适应建筑。馆方档案确认两件原作都属于旧酒店节庆大厅；数字点的相对位置、朝向及天顶圆形像素符号仍为示意。</p></div>';
  if(readGuides.has('kastnerChair1899')&&readGuides.has('stuckWildHunt1899'))$('compareCard').innerHTML+='<div class="note-card"><small>PAVILLON AMONT · 3 层</small><h3>同层的身体与形象</h3><p>你在三层走到椅子和《狂猎》的两处数字导览。比较椅背上的人脸与画面前景的戈尔贡：神话形象如何改变一幅画的气氛，装饰形象又如何与可使用的家具结构共存？馆方只确认两件作品所在楼层，数字点不是现场展位。</p></div>';
  if(readGuides.has('masekLibuse')&&readGuides.has('stuckWildHunt1899'))$('compareCard').innerHTML+=`<div class="note-card"><small>PAVILLON AMONT · 3 层 / 两种神话</small><h3>静止的预言者，奔跑的骑者</h3><p>你已走到两处画作的数字导览。《莉布舍女先知》让站立的人物、月相与椴树枝连接布拉格的起源传说；《狂猎》让骑者和白马斜向冲出暗处，约 1900 年补上的戈尔贡又改变前景。分别找一条静止的竖线与一条运动的斜线，再问两幅画怎样让神话服务不同的观看经验。<a href="${evidence.sources['masek-libuse-pavilion3']}" target="_blank" rel="noopener noreferrer">《莉布舍女先知》馆方档案 ↗</a> · <a href="${evidence.sources['stuck-wild-hunt-pavilion3']}" target="_blank" rel="noopener noreferrer">《狂猎》馆方档案 ↗</a>确认两作位于三层；数字点间距及现时墙位未核，比较不表示两位画家有直接关联。</p></div>`;
  if(readGuides.has('loosChair1898')&&readGuides.has('mackmurdoChair1886'))$('compareCard').innerHTML+='<div class="note-card"><small>PAVILLON AMONT · 4 层</small><h3>两把椅子的使用场景</h3><p>你在四层走到卢斯与麦克默多的两处数字导览。比较咖啡馆弯木椅与餐厅高背椅的材料、靠背和原有织物；再问两种公共或社交空间为何需要不同的座具。馆方只确认楼层，没有给出两件作品的真实间距。</p></div>';
  $('tripCount').textContent=String(itineraryZoneIds.size+(tripSaved?1:0));
}
function openJournal(){keys.clear();renderJournal();$('journalShade').classList.add('open');$('closeJournal').focus()}
function closeJournal(){$('journalShade').classList.remove('open');focusWalkingSurface()}
let atlasLevel='0';
const walkedZoneIds=new Set();
let lastWalkedZoneId=null,room56to57Crossed=false,room55to58Crossed=false,room58to59Crossed=false,restaurantReturnStage=0;
let walkTargetId=null,avoidDemoStairs=false;
const itineraryZoneIds=new Set(),itineraryWorks=new Set();
const walkZoneNames=new Map(atlas.floors.flatMap(floor=>floor.zones).map(zone=>[zone.id,zone.name]));
// Map browsing is separate from the visitor's location and the walking graph.
let currentLocalMapId='groundMap';
const museumMapAreas={
  ground:{map:'groundMap',level:'0',title:'底层中殿 · 入口与下层咖啡厅'},
  lille1:{map:'lilleMap',level:'0',title:'里尔画廊 1 · 8a–8c 厅'},
  lille2:{map:'lille2Map',level:'0',title:'里尔画廊 2 · 9–10b 厅'},
  seine:{map:'seineMap',level:'0',title:'塞纳画廊 · 临时展区'},
  middle:{map:'middleMap',level:'2',title:'中层东翼 · F 核与罗丹平台'},
  west:{map:'middleWestMap',level:'2',title:'中层西翼 · 61–66 厅'},
  south:{map:'middleSouthMap',level:'2',title:'中层西翼 · 节庆大厅与 55–60 厅'},
  pavilion3:{map:'pavilionMap',level:'3',title:'三层 · Pavillon Amont 新艺术展区'},
  pavilion4:{map:'pavilionMap',level:'4',title:'四层 · Pavillon Amont 新艺术展区'},
  fifth:{map:'routeMap',level:'5',title:'五层两翼 · 印象派与卡尚画廊'}
};
const mapHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mapInTransit(){return !!(stairWalk||cachinBendWalk||liftRide)}
function setPavilionMapLevel(level){
  document.querySelectorAll('#pavilionMap [data-room]').forEach(node=>node.toggleAttribute('hidden',!node.dataset.room.endsWith(String(level))));
}
function mapZoneForRoom(r,level){
  const aliases={groundEntrance:'entrance',groundAisle:'aisle',sculptureAisle:'sculpture',lille1:'lille-1',lille2:'lille-2',seine1:'seine-1',seine2:'seine-2',tempI:'temp-i',tempII:'temp-ii',museumRestaurant:'restaurant',rodin:'terrace-rodin',terrace1870:'terrace-1870',terrace1880:'terrace-1880',terrace5:'terrace',cafeWest:'cafe-west',pav2:'pavilion-amont',pav3:'art-nouveau',pav4:'art-nouveau',middlePassage:'sculpture-connector',middleWestPassage:'west-connector',middleSouthPassage:'west-south-connector'};
  if(r==='groundCafe')return '-1-cafe-gare';
  if(/^core[CD]/.test(r))return `${r.at(-1)}-core-${r[4].toLowerCase()}`;
  if(/^core\d/.test(r))return `${r.at(-1)}-core-f`;
  if(/^tower/.test(r))return `${r.at(-1)}-tower-t`;
  return `${level}-${aliases[r]||r}`;
}
function currentMuseumMapArea(){
  const level=String(evidence.zones[currentAtlasZoneId()]?.level??floorNumber(player.zone));
  return Object.values(museumMapAreas).find(area=>area.map===currentLocalMapId&&(area.map!=='pavilionMap'||area.level===level))||museumMapAreas.ground;
}
function renderMuseumMapView(){
  const currentArea=currentMuseumMapArea(),area=museumMapAreas[$('mapAreaSelect').value]||currentArea;
  const here=mapInTransit()?null:currentAtlasZoneId(),path=currentWalkPath(here);
  const atCurrent=area.map===currentArea.map&&area.level===currentArea.level;
  $('mapAreaTitle').textContent=area.title;
  const notes={lilleMap:'馆方图示里尔两段沿楼梯外侧连续；Demo 分段不设门，精确边界与当季通行待核。',lille2Map:'向左沿同一画廊返回 1 段；9bis 与 11–13 从中殿进入，背墙不设画廊入口。',seineMap:'塞纳两段画廊的直通尚未核实；请经入口与中殿绕行。',middleMap:'69a／69b 的分区与当季陈列范围待核。中层雕塑平台不是五层室外露台。',middleWestMap:'图上通行缺口仅示意已有连接，门位与尺寸未实测。',middleSouthMap:'餐厅公众入口、51 厅与 50 连桥的具体开口待核；雕塑平台为中层空间。',routeMap:'两翼经 Café Campana 与卡尚入口段衔接；室外露台开放具有季节性。',groundMap:'7 厅经临展 I 进入；9bis 从中殿进入。下层咖啡厅的无楼梯接点待核。',pavilionMap:'三、四层分别查阅；展区与 F 交通核相邻，具体开口待核。'};
  $('mapAreaNote').textContent=`${notes[area.map]} 展区关系示意，非等比例实测图；相邻色块不一定互通。`;
  $('mapViewStatus').textContent=mapInTransit()?'连接途中 · 暂不标注落点':atCurrent?'当前位置所在区域':'正在查图 · 小人仍留在原处';
  for(const id of new Set(Object.values(museumMapAreas).map(item=>item.map))){
    const svg=$(id);svg.toggleAttribute('hidden',id!==area.map);
    document.querySelectorAll(`#${id} [data-room]`).forEach(node=>{
      const zoneId=mapZoneForRoom(node.dataset.room,area.level);
      const clickable=id===area.map&&walkZoneNames.has(zoneId)&&!!evidence.zones[zoneId]&&zoneId!==here;
      if(clickable){
        node.dataset.mapTarget=zoneId;
        node.setAttribute('role','button');
        node.setAttribute('tabindex','0');
        node.setAttribute('aria-label',`设为下一站：${mapPlaceName(zoneId)}`);
        node.setAttribute('aria-pressed',String(zoneId===walkTargetId));
      }else{
        delete node.dataset.mapTarget;
        for(const attr of ['role','tabindex','aria-label','aria-pressed'])node.removeAttribute(attr);
      }
      node.classList.toggle('map-visited',walkedZoneIds.has(zoneId)&&zoneId!==here);
      node.classList.toggle('active',id===area.map&&zoneId===here);
      node.classList.toggle('map-next-stop',id===area.map&&zoneId===path?.[1]);
      node.classList.toggle('map-destination',clickable&&zoneId===walkTargetId);
    });
    document.querySelectorAll(`#${id} .map-player, #${id} .map-player-halo`).forEach(node=>node.toggleAttribute('hidden',!atCurrent||mapInTransit()));
    const marker=document.querySelector(`#${id} .map-player`),numberLabels=[...document.querySelectorAll(`#${id} [data-map-number]`)];
    for(const label of numberLabels){
      if(label.dataset.mapLabelX===undefined){label.dataset.mapLabelX=label.getAttribute('x');label.dataset.mapLabelY=label.getAttribute('y')}
      label.setAttribute('x',label.dataset.mapLabelX);label.setAttribute('y',label.dataset.mapLabelY);
    }
    const numberAtMarker=id===area.map&&atCurrent&&!mapInTransit()&&marker?numberLabels.find(label=>!label.getAttribute('transform')&&Math.abs(Number(label.getAttribute('x'))-Number(marker.getAttribute('cx')))<8&&Math.abs(Number(label.getAttribute('y'))-Number(marker.getAttribute('cy')))<6):null;
    if(numberAtMarker){numberAtMarker.setAttribute('x',marker.getAttribute('cx'));numberAtMarker.setAttribute('y',marker.getAttribute('cy'))}
    svg.classList.toggle('map-label-location',!!numberAtMarker);
  }
  setPavilionMapLevel(area.level);
  if(area.map==='pavilionMap')$('pavilionMapLevel').textContent=`新艺术运动 · ${area.level} 层`;
  $(area.map).setAttribute('role','group');
  $(area.map).setAttribute('aria-label',`${area.title}。${atCurrent&&!mapInTransit()?`红点是你，当前在${mapPlaceName(here)}。`:'此图未标注当前位置。'}可点选展区设为下一站，展区关系为示意。`);
}
function centerMuseumMapOnPlayer(){
  const currentArea=currentMuseumMapArea(),area=museumMapAreas[$('mapAreaSelect').value]||currentArea,viewport=$('mapViewport');
  if(mapInTransit()||area.map!==currentArea.map||area.level!==currentArea.level)return;
  const markerIds={groundMap:'mapPlayerGround',lilleMap:'mapPlayerLille',lille2Map:'mapPlayerLille2',seineMap:'mapPlayerSeine',middleMap:'mapPlayerMiddle',middleWestMap:'mapPlayerMiddleWest',middleSouthMap:'mapPlayerMiddleSouth',pavilionMap:'mapPlayerPavilion',routeMap:'mapPlayer'};
  const svg=$(area.map),box=svg.getAttribute('viewBox').split(/\s+/).map(Number),cx=Number($(markerIds[area.map]).getAttribute('cx'));
  const svgRect=svg.getBoundingClientRect(),viewportRect=viewport.getBoundingClientRect();
  if(!svgRect.width||!viewport.clientWidth)return;
  const desired=viewport.scrollLeft+svgRect.left-viewportRect.left+(cx-box[0])/box[2]*svgRect.width-viewport.clientWidth/2;
  viewport.scrollLeft=Math.max(0,Math.min(viewport.scrollWidth-viewport.clientWidth,desired));
}
function renderMapRoute(){
  const here=mapInTransit()?null:currentAtlasZoneId(),path=currentWalkPath(here);
  const title=walkTargetId?mapPlaceName(walkTargetId):'想从哪里继续？';
  let cue='点选图上的展厅，或从下方查找目的地。',meta='';
  if(walkTargetId){
    if(mapInTransit()){cue='你正在连接途中。收起地图，走完这一段后继续指路。';meta='尚未抵达下一处区域。'}
    else if(!path){cue=avoidDemoStairs?'这条路线需要经过楼梯。可以切换普通路线再查看。':'暂未找到可走的路线。';meta='小人位置没有改变。'}
    else if(path.length===1){cue='已经走到这里。可以收起地图，继续看展。';meta='目的地已抵达';}
    else{cue=walkStepCue(path[0],path[1],avoidDemoStairs)||`先前往${walkZoneLabel(path[1])}，靠近场景中的示意开口。`;meta=`下一处：${walkZoneLabel(path[1])} · 余 ${path.length-1} 段路`;}
    if(avoidDemoStairs)meta+=' · 避开示意楼梯不等于实馆无障碍认证';
    if(path?.some(id=>evidence.zones[id]?.publicAccess==='seasonal-check-quarterly'))meta+=` · ${terraceSeasonCue()}`;
  }
  const steps=path?.slice(0,4).map(walkZoneLabel)||[];
  $('mapSteps').hidden=steps.length<2;
  $('mapSteps').textContent=steps.join(' → ')+(path?.length>4?' → …':'');
  $('mapRouteTitle').textContent=title;$('mapRouteCue').textContent=cue;$('mapRouteMeta').textContent=meta;
  $('mapBeginWalk').hidden=!walkTargetId;$('mapBeginWalk').textContent=path?.length===1?'收起地图，继续看展':'收起地图，继续走';
  $('walkCompass').hidden=!walkTargetId;
  $('walkCompassText').textContent=walkTargetId?`${cue} · ${title}`:'';
  if($('mapShade').classList.contains('open'))renderMuseumMapView();
}
function renderMapNeighbors(){
  const here=mapInTransit()?null:currentAtlasZoneId();
  if(!here){$('mapNeighbors').innerHTML='<li class="map-empty">你还在连接途中。走完这一段后，再查看落点周围的连接。</li>';return}
  const neighbors=new Map();
  for(const link of evidence.walkLinks){
    const next=link.from===here?link.to:link.to===here?link.from:null;
    if(next&&itineraryZone(next)&&!neighbors.has(next))neighbors.set(next,link);
  }
  $('mapNeighbors').innerHTML=[...neighbors].map(([id,link])=>{
    const level=String(evidence.zones[id].level),mode=link.mode==='stairs'?'示意楼梯':link.mode==='lift'?'电梯示意':link.doorConfidence==='not-applicable'?'连续空间':'开口待核';
    const icon=link.mode==='lift'?'↕':link.mode==='stairs'?(Number(level)>Number(evidence.zones[here].level)?'↗':'↘'):'↔';
    return `<li><button type="button" data-map-target="${mapHtml(id)}" aria-label="设步行目的地：${mapHtml(walkZoneLabel(id))}"><span class="map-neighbor-icon" aria-hidden="true">${icon}</span><span><strong>${mapHtml(walkZoneLabel(id))}</strong><small>${mapHtml(level)} 层 · ${mode}${evidence.zones[id].publicAccess==='seasonal-check-quarterly'?' · 季节性区域':''}</small></span></button></li>`;
  }).join('')||'<li class="map-empty">暂无已建立的相邻连接，请查看全馆目录。</li>';
}
function renderMapSearch(){
  const normalized=value=>String(value).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,'');
  const query=normalized($('mapSearch').value||''),zones=atlas.floors.flatMap(floor=>floor.zones).filter(zone=>zone.playable&&evidence.zones[zone.id]);
  const suggestions=['5-29','5-36','5-cafe','2-51','2-restaurant','0-5','0-14','-1-cafe-gare'];
  const hits=query?zones.filter(zone=>/^\d+[a-z]*厅?$/.test(query)?zone.id.replace(/^-?\d+-/,'')===query.replace(/厅$/,''):normalized(`${zoneDisplayName(zone)} ${zone.id} ${zone.id==='5-29'?'莫奈 Monet 印象派':''} ${zone.id==='5-cafe'?'咖啡厅 钟 Campana':''} ${zone.id==='-1-cafe-gare'?'咖啡厅 Gare':''}`).includes(query)):suggestions.map(id=>zones.find(zone=>zone.id===id)).filter(Boolean);
  const visible=hits.slice(0,12),here=currentAtlasZoneId();
  $('mapSearchCount').textContent=query?(hits.length?`找到 ${hits.length} 处${hits.length>12?'，先显示 12 处；可继续输入缩小范围':''}`:'没有找到。试试厅号，或“咖啡厅”“新艺术”。'):'可以先从这些地方开始';
  window.ORSAY_GUIDE?.mapResults(query);
  $('mapSearchResults').innerHTML=visible.map(zone=>{
    const level=String(evidence.zones[zone.id].level),saved=itineraryZoneIds.has(zone.id);
    return `<li><strong>${mapHtml(mapPlaceName(zone.id))}</strong><small>${mapHtml(level)} 层${here===zone.id?' · 你在这里':walkedZoneIds.has(zone.id)?' · 曾经走到':''}</small><div class="map-search-actions"><button type="button" data-map-target="${mapHtml(zone.id)}" ${here===zone.id?'disabled':''}>${here===zone.id?'当前所在':walkTargetId===zone.id?'查看路线':'设为下一站'}</button><button type="button" data-map-add="${mapHtml(zone.id)}" ${saved?'disabled':''}>${saved?'已加入行程':'加入行程'}</button></div></li>`;
  }).join('');
}
function renderMuseumMap(){
  const transit=mapInTransit(),here=currentAtlasZoneId(),level=String(evidence.zones[here]?.level??floorNumber(player.zone));
  $('walkCount').textContent='已走过 '+walkedZoneIds.size+' 处';
  $('mapCurrentFloor').innerHTML=transit?'↔<small>途中</small>':`${mapHtml(level)}<small>层</small>`;
  $('mapCurrentName').textContent=transit?$('roomName').textContent:mapPlaceName(here)||$('roomName').textContent;
  $('mapCurrentStatus').textContent=transit?'尚在连接途中，未提前标为抵达。':'点选展厅规划步行路线。相邻展厅未必直接相通。';
  renderMuseumMapView();renderMapNeighbors();renderMapSearch();renderWalkTarget();
}
function openMuseumMap(){
  $('mapViewport').classList.remove('enlarged');$('mapScale').textContent='放大地图';$('mapScale').setAttribute('aria-pressed','false');
  keys.clear();setRoomUI();updateMapPlayer();$('mapAreaSelect').value='here';$('mapSearch').value='';$('mapActionStatus').textContent='';
  $('mapShade').classList.add('open');$('toggleMiniMap').setAttribute('aria-expanded','true');
  renderMuseumMap();$('closeMuseumMap').focus();requestAnimationFrame(centerMuseumMapOnPlayer);
}
function closeMuseumMap(){
  $('mapShade').classList.remove('open');$('toggleMiniMap').setAttribute('aria-expanded','false');$('mapAreaSelect').value='here';renderMuseumMapView();keys.clear();
  focusWalkingSurface();
}
function handleMapAction(e){
  const add=e.target.closest?.('[data-map-add]');
  if(add){if(addItineraryZone(add.dataset.mapAdd)){add.disabled=true;add.textContent='已加入行程';$('mapActionStatus').textContent=`已把${walkZoneLabel(add.dataset.mapAdd)}记入行程；当前目的地不变。`;}$('mapActionStatus').focus();return}
  const target=e.target.closest?.('[data-map-target]');if(!target||!itineraryZone(target.dataset.mapTarget))return;
  setWalkTarget(target.dataset.mapTarget);renderMuseumMap();$('mapActionStatus').textContent=`下一站：${mapPlaceName(target.dataset.mapTarget)}。`;$('mapBeginWalk').focus();
}

const mapPlainNames={
  '-1-cafe-gare':'Café de la Gare','0-temp-i':'塞纳侧临时展区 I','0-temp-ii':'塞纳侧临时展区 II',
  '2-57':'57 厅','2-west-south-connector':'塞纳侧雕塑平台 · 55–60 厅通行段',
  '2-west-connector':'中层西翼新艺术展区连接带','2-terrace-1870':'塞纳侧雕塑平台',
  '2-69a':'69a 厅','2-69b':'69b 厅','5-37':'37 厅'
};
function mapPlaceName(id){return mapPlainNames[id]||walkZoneNames.get(id)}
function walkZoneLabel(id){const number=id.match(/^-?\d+-(\d+[a-z]*)$/)?.[1];return number?`${number} 厅`:mapPlaceName(id)}
let walkPathCache;
function currentWalkPath(here){
  if(!here||!walkTargetId)return null;
  if(walkPathCache?.here===here&&walkPathCache.target===walkTargetId&&walkPathCache.avoid===avoidDemoStairs)return walkPathCache.path;
  const path=walkPath(here,walkTargetId,avoidDemoStairs);
  walkPathCache={here,target:walkTargetId,avoid:avoidDemoStairs,path};
  return path;
}
function walkPath(from,to,avoidStairs=false){
  if(!evidence.zones[from]||!evidence.zones[to])return null;
  const seasonalEndpoint=evidence.zones[from].publicAccess==='seasonal-check-quarterly'||evidence.zones[to].publicAccess==='seasonal-check-quarterly';
  const start={path:[from],cost:0,steps:0,unverified:0};
  const queue=[start],best=new Map([[from,start]]);
  const compare=(a,b)=>a.cost-b.cost||a.steps-b.steps||a.unverified-b.unverified;
  while(queue.length){
    queue.sort(compare);
    const current=queue.shift(),{path,cost}=current,here=path.at(-1);
    if(current!==best.get(here))continue;
    if(here===to)return path;
    for(const link of avoidStairs?[...evidence.eLiftConnections,...evidence.walkLinks]:evidence.walkLinks){
      if(avoidStairs&&link.mode==='stairs')continue;
      const next=link.from===here?link.to:link.to===here?link.from:null;
      if(next&&!seasonalEndpoint&&evidence.zones[next].publicAccess==='seasonal-check-quarterly')continue;
      if(!next)continue;
      const candidate={path:[...path,next],cost:cost+(link.layoutConfidence==='guide-zone-order-schematic-connection'?3:1),steps:current.steps+1,unverified:current.unverified+(link.doorConfidence==='unverified'?1:0)};
      if(!best.has(next)||compare(candidate,best.get(next))<0){best.set(next,candidate);queue.push(candidate)}
    }
  }
  return null;
}
function walkRouteLink(from,to,avoidStairs=false){
  const matches=link=>link.from===from&&link.to===to||link.from===to&&link.to===from;
  if(avoidStairs)return evidence.eLiftConnections.find(matches)||evidence.walkLinks.find(link=>link.mode!=='stairs'&&matches(link));
  return evidence.walkLinks.find(matches);
}
// Wayfinding uses the centers of the walking triggers, in scene coordinates.
const walkPassages={
  '0-entrance':{'0-sculpture':['left'],'0-lille-1':['right'],'0-seine-1':['up',500],'0-core-c':['down',700]},
  '0-sculpture':{'0-entrance':['right'],'0-aisle':['left',625],'-1-cafe-gare':['down',GROUND_CAFE_PORTAL_X]},
  '0-aisle':{'0-sculpture':['right',575],'0-core-f':['left'],'0-paris':['up',PARIS_AISLE_SEAM_X]},
  '0-paris':{'0-aisle':['down',PARIS_SCENE_SEAM_X]},
  '-1-cafe-gare':{'0-sculpture':['up',180]},
  '0-core-c':{'0-entrance':['up',180]},'0-core-f':{'0-aisle':['right']},
  '0-seine-1':{'0-entrance':['down',180],'0-temp-i':['up',temporaryPortals.seine1.x]},
  '0-seine-2':{'0-temp-ii':['up',temporaryPortals.seine2.x]},
  '0-temp-i':{'0-seine-1':['down',180],'0-7':['down',TEMP_I_ROOM7_DOOR_X]},
  '0-temp-ii':{'0-seine-2':['down',180]},'0-7':{'0-temp-i':['up',ROOM7_TEMP_I_DOOR_X]},
  '0-lille-1':{'0-entrance':['left'],'0-lille-2':['right']},'0-lille-2':{'0-lille-1':['left']},
  '2-core-f':{'2-terrace-rodin':['right'],'2-west-connector':['left'],'2-pavilion-amont':['down',250]},
  '2-terrace-rodin':{'2-core-f':['left'],'2-terrace-1870':['down',1250],'2-tower-t':['up',500],'2-67':['right']},
  '2-67':{'2-terrace-rodin':['left'],'2-sculpture-connector':['right']},
  '2-pavilion-amont':{'2-core-f':['up',180]},'2-tower-t':{'2-terrace-rodin':['down',180]},
  '2-sculpture-connector':{'2-67':['left'],'2-core-c':['right']},
  '2-core-c':{'2-50':['left'],'2-sculpture-connector':['right']},
  '2-west-connector':{'2-core-f':['right'],'2-terrace-1870':['left']},
  '2-terrace-1870':{'2-terrace-rodin':['left'],'2-west-connector':['up',SEINE_TERRACE_WEST_JUNCTION_X],'2-west-south-connector':['right']},
  '2-west-south-connector':{'2-51':['left'],'2-terrace-1870':['right']},
  '2-51':{'2-west-south-connector':['right'],'2-50':['up',FETE_BRIDGE_PORTAL_X],'2-core-d':['up',550]},
  '2-core-d':{'2-restaurant':['right'],'2-51':['down',180]},'2-restaurant':{'2-core-d':['left']},
  '2-50':{'2-51':['down',180],'2-core-c':['right']},
  '3-core-f':{'3-art-nouveau':['right']},'3-art-nouveau':{'3-core-f':['left']},
  '4-core-f':{'4-art-nouveau':['right']},'4-art-nouveau':{'4-core-f':['left']},
  '5-core-f':{'5-28':['right']},'5-28':{'5-core-f':['left'],'5-tower-t':['up',500]},'5-tower-t':{'5-28':['down',180]},
  '5-cafe':{'5-37':['left',ROOM37_END+22],'5-terrace':['up',2580],'5-cachin-entry':['down',CAFE_CACHIN_PORTAL_X]},
  '5-terrace':{'5-cafe':['down',810],'5-cafe-west':['up',180]},'5-cafe-west':{'5-terrace':['down',260]},
  '5-cachin-entry':{'5-cafe':['up',75],'5-cachin':['up',CACHIN_BEND_X-15],'5-core-d':['up',1050]},
  '5-cachin':{'5-cachin-entry':['down',CACHIN_BEND_X+45],'5-core-c':['right']},
  '5-core-d':{'5-cachin-entry':['down',180]},'5-core-c':{'5-cachin':['left']}
};
const walkFifthRoomChain=[...westRooms,'35','36','37','cafe'];
const walkRightRooms=[{39:'40','69a':'69b'},cachinBayNext,groundClassicNext,groundRealismNext,lilleInnerBayNext,middleEastNext,middleSouthInnerNext,middleSouthOuterNext,westMiddleInnerNext,westMiddleOuterNext];
const walkNumberedCorridors=[
  ['0-aisle',groundLillePortals,'down',p=>p.naveRoomX],['0-sculpture',groundLillePortals,'down',p=>p.naveRoomX],
  ['0-sculpture',groundPortals,'down',()=>180],['0-aisle',groundSeinePortals,'up',()=>700],['0-sculpture',groundOppositePortals,'up',()=>180],
  ['0-lille-1',lillePortals,'down',()=>180],['0-lille-2',lille2Portals.filter(p=>p.side==='down'),'down',()=>180],
  ['0-seine-2',seinePortals,'down',()=>180],['2-west-connector',westMiddlePortals.filter(p=>p.side==='up'),'up',()=>180],
  ['2-west-south-connector',middleSouthPortals,'down',()=>180],['2-sculpture-connector',middlePortals,'down',()=>180],
  ['5-cachin-entry',wingPortals.filter(p=>p.x<CACHIN_BEND_X),null,()=>180],
  ['5-cachin',wingPortals.filter(p=>p.x>CACHIN_BEND_X),null,()=>180]
];
function walkStepPortal(from,to,avoidStairs=false){
  const side=direction=>({direction,x:direction==='left'?74:navigationSceneWidth()-76});
  const opening=(direction,x)=>x===undefined?side(direction):{direction,x};
  const link=walkRouteLink(from,to,avoidStairs);
  if(!link)return null;
  const pair=walkPassages[from]?.[to];
  if(pair)return opening(...pair);
  if(link.mode==='lift'){
    const x=link.liftId==='E'?185:from.endsWith('core-c')?300:from.endsWith('core-d')?500:430;
    return {direction:'up',x,control:'lift'};
  }
  if(link.mode==='stairs'){
    if(from.endsWith('core-f'))return {direction:'up',x:715,control:'stairs'};
    if(from==='0-core-c')return side('right');
    if(from==='2-core-c')return opening('up',500);
    if(from.endsWith('tower-t'))return opening('up',710);
  }
  if(from==='2-sculpture-connector'&&to==='2-terrace-1880')return opening('up',player.x);
  if(from==='2-terrace-1880'&&to==='2-sculpture-connector')return opening('down',player.x);
  if(from.startsWith('5-')&&to.startsWith('5-')){
    const current=walkFifthRoomChain.indexOf(from.slice(2)),next=walkFifthRoomChain.indexOf(to.slice(2));
    if(current>=0&&next>=0&&Math.abs(next-current)===1){
      const direction=next>current?'right':'left';
      const boundary=direction==='right'?{'5-35':ROOM_START,'5-36':ROOM_END,'5-37':ROOM37_END}[from]:{'5-36':ROOM_START,'5-37':ROOM_END}[from];
      return boundary?opening(direction,boundary+(direction==='right'?-22:22)):side(direction);
    }
  }
  const fromRoom=from.match(/^-?\d+-(\d+[a-z]*)$/)?.[1],toRoom=to.match(/^-?\d+-(\d+[a-z]*)$/)?.[1];
  if(fromRoom&&toRoom){
    if(walkRightRooms.some(rooms=>rooms[fromRoom]===toRoom))return side('right');
    if(walkRightRooms.some(rooms=>rooms[toRoom]===fromRoom))return side('left');
    if(westMiddleOuter[fromRoom]===toRoom)return opening('up',780);
    if(westMiddleInner[fromRoom]===toRoom)return opening('down',780);
    if(middleSouthOuter[fromRoom]===toRoom)return opening('down',700);
    if(middleSouthInner[fromRoom]===toRoom)return opening('up',180);
  }
  for(const [corridor,portals,direction,returnX] of walkNumberedCorridors){
    if(from!==corridor&&to!==corridor)continue;
    const outward=from===corridor,other=outward?to:from;
    const portal=portals.find(p=>other===`${corridor[0]}-${p.number}`);
    if(portal)return outward?opening(direction||portal.side,portal.x):opening((direction||portal.side)==='up'?'down':'up',returnX(portal));
  }
  return null;
}
function walkStepCue(from,to,avoidStairs=false,portal=walkStepPortal(from,to,avoidStairs)){
  if(from==='0-lille-1'&&to==='0-lille-2')return '沿画廊向右继续步行，经过楼梯体量外侧；两段之间无需穿门';
  if(from==='0-lille-2'&&to==='0-lille-1')return '沿同一画廊向左返回 1 段；两段之间无需穿门';
  if(from==='2-sculpture-connector'&&to==='2-terrace-1880')return '从展厅前方向上走近栏杆；仍在同一平台，无需穿门';
  if(from==='2-terrace-1880'&&to==='2-sculpture-connector')return '向下回到靠展厅的一侧；仍在同一平台，无需找出口';
  if(from==='0-temp-i'&&to==='0-7')return '沿临展 I 向远端步行，再从下侧示意接点进入 7 厅；实际门位待核';
  if(from==='0-7'&&to==='0-temp-i')return '从 7 厅上侧示意门返回临展 I 远端；实际门位待核';
  if(from==='2-core-f'&&to==='2-terrace-rodin')return '在 F 交通核右侧进入楼梯连桥，沿右走完整段，再到罗丹平台；两端门位示意';
  if(from==='2-terrace-rodin'&&to==='2-core-f')return '从罗丹平台左端进入楼梯连桥，沿左走完整段返回 F；两端门位示意';
  if(from==='5-cafe'&&to==='5-cachin-entry')return '在 Café Campana 走到钟窗旁的示意接点，再向下进入入口短段';
  if(from==='5-cachin-entry'&&to==='5-cafe')return '沿入口短段向左回到示意接点，再向上进入 Café Campana';
  if(from==='5-cachin-entry'&&to==='5-cachin')return '沿入口短段到折角，向上走完示意连接段，再沿长画廊前进';
  if(from==='5-cachin'&&to==='5-cachin-entry')return '沿长画廊返回折角，向下走完示意连接段，再沿入口短段返回';
  if(from==='2-core-d'&&to==='2-restaurant')return '沿 D 交通区右侧示意方向找餐厅；两图未证实此处就是公众入口';
  if(from==='2-restaurant'&&to==='2-core-d')return '从示意入口原路返回 D 交通区；现场出口需核对';
  if(from==='2-core-f'&&to==='2-pavilion-amont')return '在 F 交通核走向下侧示意入口，进入独立的 Pavillon Amont 中层展区';
  if(from==='2-pavilion-amont'&&to==='2-core-f')return '沿上侧示意入口原路返回 F 交通核';
  const link=walkRouteLink(from,to,avoidStairs);
  const floor=to?.startsWith('-1-')?'-1':to?.split('-')[0];
  const target=walkZoneLabel(to);
  if(link?.liftId==='E')return `走近 E 无障碍电梯，面向门选择 ${floor} 层`;
  if(portal?.control==='lift')return `走到金色路标处，面向电梯选择 ${floor} 层`;
  if(portal?.control==='stairs')return `走到 F 楼梯口，选择 ${floor} 层`;
  if(!portal)return '';
  if(portal.direction==='left'||portal.direction==='right'){
    const direction=portal.direction==='left'?'左':'右';
    return link?.mode==='stairs'?`向${direction}走上楼梯，前往 ${floor} 层`:`沿通道向${direction}走，前往${target}`;
  }
  const direction=portal.direction==='up'?'上':'下';
  const along=Math.abs(player.x-portal.x)<57?'':`向${player.x<portal.x?'右':'左'}走到路标，再`;
  return link?.mode==='stairs'?`${along}向${direction}进入楼梯，前往 ${floor} 层`:`${along}向${direction}进入${target}`;
}
function walkLinkLimit(from,to,avoidStairs=false){
  const link=walkRouteLink(from,to,avoidStairs);
  if(link?.liftId==='E')return 'E 的四层标记来自馆方图；各层门位、井道连续性、实际停靠及运行待核。';
  if([from,to].sort().join('|')==='2-core-d|2-restaurant')return '馆方 2025 租赁图第 21 页与 2026 游客图仅支持餐厅邻近 D，未证实 D 前室直通餐厅或公众门位。';
  if(link?.doorConfidence==='not-applicable')return '这里是连续空间的 Demo 分段，没有单独门位。';
  if(/zone-order-schematic|adjacent-to|near-.*door-unverified/.test(link?.layoutConfidence||''))return '此段只据平面相邻关系推定，实际入口与当季通行待核。';
  return 'Demo 路线，真实门位待核。';
}
function renderWalkTarget(now=new Date()){
  const box=$('walkTarget');box.hidden=!walkTargetId;
  if(!walkTargetId){renderMapRoute();return;}
  const path=currentWalkPath(currentAtlasZoneId()),target=walkZoneLabel(walkTargetId);
  const routeLinks=path?.slice(1).map((id,index)=>walkRouteLink(path[index],id,avoidDemoStairs));
  const schematicCount=routeLinks?.filter(link=>link?.layoutConfidence==='guide-zone-order-schematic-connection').length||0;
  const unverifiedCount=routeLinks?.filter(link=>link?.doorConfidence==='unverified').length||0;
  const routeLimit=path?.length>2?`全程余下 ${routeLinks.length} 段中，${schematicCount} 段仅按区域顺序示意连接，${unverifiedCount} 段实体开口或交通接点待核。`:'';
  const seasonal=path?.some(id=>evidence.zones[id].publicAccess==='seasonal-check-quarterly');
  const routeNotice=(seasonal?terraceSeasonCue(now):'')+(walkTargetId==='-1-cafe-gare'?'Demo 目前只建了示意楼梯；馆方确认咖啡厅无障碍可达，但具体电梯或坡道接点待核，现实轮椅路线请依现场指引。':'');
  const routeIntro=seasonal&&terraceSeasonCue(now).includes('仅供数字漫游')?'数字漫游到':'到';
  const cue=path?.length>1?walkStepCue(path[0],path[1],avoidDemoStairs):'';
  $('toggleAvoidStairs').setAttribute('aria-pressed',String(avoidDemoStairs));
  $('toggleAvoidStairs').textContent=avoidDemoStairs?'使用普通路线':'避开示意楼梯';
  $('walkTargetText').textContent=(!path?`${routeIntro} ${target}：${avoidDemoStairs?'当前 Demo 路网没有避开示意楼梯的路线。':'暂无 Demo 路线。'}`:path.length===1?`${routeIntro==='到'?'已步行抵达':'已在数字场景中抵达'} ${target}。`:`${routeIntro} ${target} · 下一处 ${walkZoneLabel(path[1])}（余 ${path.length-1} 段）${cue?`；${cue}`:''}。${walkLinkLimit(path[0],path[1],avoidDemoStairs)}${routeLimit}`)+(avoidDemoStairs?'仅筛选 Demo 连线，不代表实馆无障碍认证。':'')+routeNotice;
  renderMapRoute();
}
function setWalkTarget(id){
  if(!walkZoneNames.has(id)||!evidence.zones[id])return false;
  walkTargetId=id;renderWalkTarget();renderItinerary();closeAtlas();
  if(typeof requestVisitSave==='function')requestVisitSave();return true;
}
function itineraryZone(id){return atlas.floors.flatMap(floor=>floor.zones).find(zone=>zone.id===id&&zone.playable&&evidence.zones[id])}
function renderItinerary(){
  const here=currentAtlasZoneId();
  $('itineraryList').innerHTML=[...itineraryZoneIds].map(id=>{
    const zone=itineraryZone(id);if(!zone)return '';
    const level=id.startsWith('-1-')?'-1':id.split('-')[0],status=here===id?'正在这里':walkedZoneIds.has(id)?'已经走到':'还想去看看';
    const titles=[...itineraryWorks].filter(key=>window.ORSAY_STOPS?.some(s=>s.id===key&&s.area===id))
      .map(key=>'《'+mapHtml(visitGuideIndex.get(key).title)+'》').join(' ');
    return `<li class="itinerary-stop ${walkTargetId===id?'is-target':''}"><div><strong>${walkZoneLabel(id)}</strong>${titles?'<small>'+titles+'</small>':''}<small>${level} 层 · ${status}${walkTargetId===id?' · 当前步行目标':''}</small></div><div class="itinerary-actions"><button type="button" data-itinerary-start="${id}" ${here===id?'disabled':''}>${here===id?'当前所在':walkTargetId===id?'继续前往':'沿路线前往'}</button><button type="button" data-itinerary-remove="${id}" aria-label="从行程移除${walkZoneLabel(id)}">移除</button></div></li>`;
  }).join('');
  $('itineraryStatus').textContent=itineraryZoneIds.size?`已记下 ${itineraryZoneIds.size} 处；走到后仍会留在清单里。`:'还没有馆内目的地。打开“添加展厅”，挑几处想继续看的地方。';
  $('tripCount').textContent=String(itineraryZoneIds.size+(tripSaved?1:0));
}
function addItineraryZone(id){
  if(!itineraryZone(id))return false;
  const added=!itineraryZoneIds.has(id);itineraryZoneIds.add(id);renderItinerary();
  if(added&&typeof requestVisitSave==='function')requestVisitSave();return added;
}
function removeItineraryZone(id){
  if(!itineraryZoneIds.delete(id))return false;
  for(const s of window.ORSAY_STOPS||[])if(s.area===id)itineraryWorks.delete(s.id);
  if(walkTargetId===id){walkTargetId=null;renderWalkTarget()}
  renderItinerary();if(typeof requestVisitSave==='function')requestVisitSave();return true;
}
function selectItineraryZone(id){
  if(!itineraryZoneIds.has(id)||!itineraryZone(id)||!setWalkTarget(id))return false;
  closeJournal();return true;
}
function currentAtlasZoneId(){
  const aliases={coreC0:'core-c',coreC2:'core-c',coreC5:'core-c',coreD2:'core-d',coreD5:'core-d',groundEntrance:'entrance',groundCafe:'cafe-gare',museumRestaurant:'restaurant',groundAisle:'aisle',sculptureAisle:'sculpture',lille1:'lille-1',lille2:'lille-2',seine1:'seine-1',seine2:'seine-2',tempI:'temp-i',tempII:'temp-ii',paris:'paris',cafeWest:'cafe-west',terrace5:'terrace',terrace1870:'terrace-1870',terrace1880:'terrace-1880',pav2:'pavilion-amont',pav3:'art-nouveau',pav4:'art-nouveau',rodin:'terrace-rodin',tower5:'tower-t',tower2:'tower-t',middlePassage:'sculpture-connector',middleWestPassage:'west-connector',middleSouthPassage:'west-south-connector',passage:'cachin-entry'};
  const r=room(),level=r==='groundCafe'?'-1':$('floorName').textContent.match(/LEVEL ([02345])/)?.[1]||atlasLevel;
  const suffix=aliases[r]||(r.startsWith('core')?'core-f':r);
  const id=`${level}-${suffix}`;
  return evidence.zones[id]?id:null;
}
function recordWalkedZone(){captureVisitCheckpoint();const id=currentAtlasZoneId();if(!id)return;window.ORSAY_ALBUM?.record(id);window.ORSAY_COLLECTION_UI?.sync(id);if(lastWalkedZoneId==='2-56'&&id==='2-57')room56to57Crossed=true;const firstGap=lastWalkedZoneId==='2-55'&&id==='2-58'||lastWalkedZoneId==='2-58'&&id==='2-55',secondGap=lastWalkedZoneId==='2-58'&&id==='2-59'||lastWalkedZoneId==='2-59'&&id==='2-58';if(firstGap)room55to58Crossed=true;if(secondGap)room58to59Crossed=true;let restaurantRouteChanged=false;if(lastWalkedZoneId!==id&&restaurantReturnStage===1&&lastWalkedZoneId==='2-restaurant'&&id==='2-core-d'){restaurantReturnStage=2;restaurantRouteChanged=true}else if(lastWalkedZoneId!==id&&restaurantReturnStage===2){restaurantReturnStage=lastWalkedZoneId==='2-core-d'&&id==='2-51'?3:0;restaurantRouteChanged=true}if(lastWalkedZoneId!==id&&walkTargetId)renderWalkTarget();lastWalkedZoneId=id;walkedZoneIds.add(id);if(firstGap||secondGap||restaurantRouteChanged)renderJournal()}
function renderAtlas(now=new Date()){
  const dailyClosure=museumClosure(now);
  $('atlasGuideCheckedAt').textContent=atlas.guideLinkCheckedAt;
  $('linkSummary').textContent=` Demo 记录 ${evidence.walkLinks.length} 条可走连接，其中 ${evidence.walkLinks.filter(link=>link.layoutConfidence==='guide-zone-order-schematic-connection').length} 条只以导览图展区顺序建立示意连线；${evidence.walkLinks.filter(link=>link.doorConfidence==='unverified').length} 条真实开口、门位或宽度待核；${evidence.walkLinks.filter(link=>link.doorConfidence==='not-applicable').length} 条为连续空间的虚拟分段。`;
  $('walkSummary').textContent=` 已在 Demo 中走到 ${walkedZoneIds.size}／${atlas.floors.flatMap(item=>item.zones).filter(zone=>zone.playable).length} 个可走区域；这不是现实场馆通行验证。`;
  const floor=atlas.floors.find(item=>item.level===atlasLevel);
  const guideRooms=atlas.guideNumberedRoomIds||[],namedAreas=atlas.guideNamedAreaGroups||[],indexedRooms=new Set(atlas.floors.flatMap(item=>item.zones).filter(zone=>zone.playable).map(zone=>zone.id)),floorGuideRooms=guideRooms.filter(id=>id.startsWith(`${atlasLevel}-`)),floorNamedAreas=namedAreas.filter(area=>area.level===atlasLevel),coreMarkers=atlas.guideCirculationMarkerIds||[],floorCoreMarkers=coreMarkers.filter(id=>id.startsWith(`${atlasLevel}-`));
  $('coverageSummary').textContent=` 夏季导览图编号展厅：本层 ${floorGuideRooms.filter(id=>indexedRooms.has(id)).length}／${floorGuideRooms.length}、全馆 ${guideRooms.filter(id=>indexedRooms.has(id)).length}／${guideRooms.length} 已建 Demo 路线；已登记的非编号画廊、临展区与雕塑平台：本层 ${floorNamedAreas.filter(area=>area.zoneIds.every(id=>indexedRooms.has(id))).length}／${floorNamedAreas.length}、全馆 ${namedAreas.filter(area=>area.zoneIds.every(id=>indexedRooms.has(id))).length}／${namedAreas.length} 已建区域；F／T／C／D 交通标记：本层 ${floorCoreMarkers.filter(id=>indexedRooms.has(id)).length}／${floorCoreMarkers.length}、全馆 ${coreMarkers.filter(id=>indexedRooms.has(id)).length}／${coreMarkers.length} 已建地标。覆盖不证明真实门位、跨层通路或当日开门。`;
  $('atlasFloors').innerHTML=atlas.floors.map(item=>`<button type="button" role="tab" data-floor="${item.level}" aria-selected="${item.level===atlasLevel}" class="${item.level===atlasLevel?'active':''}">${item.level} 层</button>`).join('');
  const currentZone=currentAtlasZoneId();
  $('atlasList').innerHTML=floor.zones.map(zone=>{
    const record=evidence.zones[zone.id],theme=zone.id==='0-8c'&&zoneDatePhase(zone)==='upcoming'?'专题待开展；此前陈列待核':zone.id==='0-8c'&&exhibitionExpired(zone)?programPhase(evidence.programs.leGray8c)==='announced-period'?'勒格雷公布展期；陈列待核':'两档专题已结束；现行陈列待复核':zone.id==='5-33'&&zoneDatePhase(zone)==='upcoming'?'布拉克蒙专题待开展；此前陈列待核':zone.id==='5-33'&&exhibitionExpired(zone)?programPhase(evidence.programs.vuillardRoom33)==='announced-period'?'馆方公布的维亚尔展期':'旧专题已结束；现行陈列待复核':zone.id==='2-55'?room55ThemeLabel():zone.id==='2-57'?'馆方新闻资料包指明 57 厅遮盖画组；墙位待核':record.themeConfidence?.includes('conflicts')?'主题版本冲突，待复核':record.themeConfidence==='summer-label-autumn-unverified'?'夏季图主题；秋季分区与陈列待核':record.themeConfidence==='current-exhibition-venue-room-theme-unverified'?'馆方确认展览场地；逐厅主题待核':record.themeConfidence==='unlisted'?'主题待核':record.themeConfidence==='group'?'分组主题':record.themeConfidence==='interpretive-label'?'交互连接带':record.themeConfidence==='current-exhibition'?'馆方当季专题':record.themeConfidence==='curator-article-2026'?'馆方策展访谈':'馆方图标注';
    const source=zone.id==='0-entrance'?'renovation':zone.id==='0-temp-i'?'cassatt-exhibition-2026':zone.id==='5-cafe'?'orsay-restauration':zone.id==='5-42'?'guide-2026-summer':['2-55','2-57'].includes(zone.id)?'holzer-press-kit-room55-57-20261019':zone.id==='2-60'?'holzer-jai-vu-2026':zone.id==='2-58'?'bastien-lepage-les-foins-room58-2026':zone.id==='0-6'?'courbet-wounded-6':zone.id==='0-7'?'courbet-burial-restored-2026':['2-55','2-56','2-59'].includes(zone.id)?record.sourceIds[0]:record.sourceIds.find(id=>id.endsWith('-exhibition')||id==='work-exhibition-69b'||id==='bartholdi-69-2026')||record.sourceIds.at(-1),sourceText=source==='guide-2026-summer'?'馆方导览图':source==='renovation'?'馆方施工提示':source==='works-faq'?'馆方藏品说明':source==='monet-2026-rehang'?'馆方换陈公告':source==='monet-route-2026'?'馆方跨厅专题':source==='orsay-cinema-permanent'?'馆方历史专题':source==='station-history'?'馆方建筑史':source==='rental-brochure-floorplan-2025'?'馆方场地平面':source==='orsay-restauration'?'馆方餐饮页':source==='govr-nave-scan'?'公开空间扫描':source==='salle-fetes-vacances-2026'?'馆方假期活动':source==='courbet-burial-restored-2026'?'馆方修复与展厅说明':source==='holzer-jai-vu-2026'?'馆方《J’AI VU》展讯':source==='holzer-press-kit-room55-57-20261019'?'馆方《J’AI VU》新闻资料包':source==='cormon-55-2026'||source==='orsay-orientalism-8b-2026'?'馆方策展访谈':source==='bartholdi-69-2026'||source==='cassatt-exhibition-2026'?'馆方展讯':source==='work-exhibition-69b'?'馆方已结束展览':source.endsWith('-exhibition')?'馆方展讯':'馆方作品页';
    const buildingSource=zone.id==='0-10b'?` · <a href="${evidence.sources['mnr-room-photo-2026']}" target="_blank" rel="noopener noreferrer">馆方 2026 年 5 月 10b 厅照片（只参考紫墙与吊杆；十月陈列和展架坐标待核）↗</a>`:zone.id==='5-33'?` · <a href="${evidence.sources['room33-acquisitions-press-photo-2026']}" target="_blank" rel="noopener noreferrer">馆方 2026 年 33 厅旧陈列照片（只参考深灰墙色，不代表本季挂画或开口方向）↗</a>`:zone.id==='5-cafe'?` · <a href="${evidence.sources['campana-clock-photo-2016']}" target="_blank" rel="noopener noreferrer">馆方 2016 年时钟与灯具照片（只参考建筑与装饰意象）↗</a>`:zone.id==='2-58'?` · <a href="${evidence.sources['room58-dome-2023']}" target="_blank" rel="noopener noreferrer">穹顶依据 ↗</a>`:zone.id==='5-43'||zone.id==='5-45'?` · <a href="${evidence.sources[zone.id==='5-43'?'pont-aven-2019-installation-photo':'redon-2019-installation-photo']}" target="_blank" rel="noopener noreferrer">2019 年展厅照片（仅参考墙地色）↗</a>`:zone.id==='5-46'?` · <a href="${evidence.sources['chat-noir-2019-installation-photo']}" target="_blank" rel="noopener noreferrer">2019 年背光陈列照片 ↗</a>`:zone.id==='5-47'?` · <a href="${evidence.sources['orsay-cinema-permanent']}" target="_blank" rel="noopener noreferrer">馆方称 2019 年起南侧展室三屏（本厅对应待核）↗</a>`:'';
    const pavilionArchitecture=['3-art-nouveau','4-art-nouveau'].includes(zone.id)?`<small>木地板、彩墙与自然采光依据馆方 2010 年改造资料；开口数量、色值、家具摆放待核 · <a href="${evidence.sources['pavilion-architecture-2010']}" target="_blank" rel="noopener noreferrer">馆方建筑资料 ↗</a></small>`:'';
    const shopReference=record.shopReference?`<small>服务地标：${record.shopReference} · <a href="${evidence.sources['orsay-bookshop-services-2026']}" target="_blank" rel="noopener noreferrer">馆方服务页 ↗</a></small>`:'';
    const amenityReference=record.amenityReference?`<small>服务依据：${record.amenityReference}${zone.id==='5-28'?` · <a href="${evidence.sources['orsay-clock-hall-charging']}" target="_blank" rel="noopener noreferrer">馆方充电服务说明 ↗</a>`:''}</small>`:'';
    const openBay=cachinOpenBays.some(number=>zone.id===`5-${number}`),spatialShape=record.spatialShapeNote?`<small>空间形态：${record.spatialShapeNote} · <a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a>${['5-cafe','5-terrace'].includes(zone.id)?` · <a href="${evidence.sources['rental-brochure-floorplan-2025']}" target="_blank" rel="noopener noreferrer">运营方 2025 年手册 ↗</a>`:''}</small>`:'';
    const access=zone.id==='5-cafe-west'?`${terraceSeasonCue(now)} 西端咖啡点当日营业待核`:record.publicAccess==='seasonal-check-quarterly'?terraceSeasonCue(now):record.publicAccess==='renovation-check-quarterly'?'施工期间入口按馆方当日指引':record.publicAccess==='guide-listed'?'夏季导览图列出；当日开放待核':record.publicAccess==='guide-listed-exhibition-subdivision-unverified'?'夏季导览图列出此分区；秋季展览占用与当日开放待核':record.publicAccess==='guide-listed-day-unverified'?'导览图标有咖啡点；当日营业待核':record.publicAccess==='official-dining-page-day-unverified'?'馆方餐饮页列出；当日营业与入口待核':record.publicAccess==='program-through-2026-11-01'?(feteActivityPhase(now)==='upcoming'?'假期活动 2026-10-17 才开始；此前用途待核':feteActivityPhase(now)==='ended'?'假期活动已结束；当前用途待复核':'假期活动公布至 2026-11-01；周二至周日 10–17 时，当日状态待核'):record.publicAccess==='guide-indicated-recheck-current'?'夏季导览图列出；当前状态待复核':record.publicAccess==='guide-entry-arrow-cassatt-aval-cross-source-inference'?'导览图标有临展 I 入口；卡萨特展对应 I 为跨来源推定，当日开放待核':record.publicAccess==='guide-entry-arrow-bartholdi-amont-complement-inference-ticketed'?'导览图标有临展 II 入口；VR 对应 II 为互补推定，馆方售票要求另购票，当日开放待核':record.publicAccess.startsWith('exhibition-through-')?(zoneDatePhase(zone)==='ended'?'公布展期已结束；当前陈列与开门待复核':zoneDatePhase(zone)==='upcoming'?`公布展期自 ${zone.validFrom} 开始；当前陈列待核`:`馆方公布展期至 ${zone.validThrough}；当日开门待核`):'馆方称馆藏与展览整体开放；本区当日未逐厅核实';
    const seasonName=zone.id==='0-8c'?'《Échos de l’Invisible》':zone.id==='5-33'?'布拉克蒙陈列':'陈列';
    const season=zone.validThrough?zoneDatePhase(zone)==='ended'?` · ${seasonName}已于 ${zone.validThrough} 结束，现行陈列待复核`:zoneDatePhase(zone)==='upcoming'?` · ${seasonName}公布于 ${zone.validFrom} 开始，当前陈列待核`:` · ${seasonName}至 ${zone.validThrough}`:'';
    const scope=record.artworkMode==='mixed-room-verified-status-conflicted-and-unexhibited-digital-reproductions'?' · 《拾穗者》馆方当前展出状态冲突，《召回拾穗者》当前未展出；图像仅供数字学习':record.artworkMode==='none-current-single-work-location-conflict-digital-archive'?' · 导览原作当前厅位有跨语言冲突；仅保留历史数字档案':record.artworkMode==='building-history-digital-only'?' · 建筑史导览，室内陈列待核':record.artworkMode==='gallery-level-digital-only'?' · 导览作品仅确认画廊范围':record.artworkMode==='pavilion-level-digital-only'?' · 导览作品仅确认中层 Pavillon Amont；61–66 厅未对应':record.artworkMode==='room-10-range-digital-only'?' · 导览作品仅确认 10 厅，a／b 未对应':record.artworkMode==='shared-rooms-46-47-digital-only'?' · 导览作品仅确认 46／47 厅范围':record.artworkMode==='room-69-digital-only-subdivision-unverified'?' · 导览作品仅确认 69 厅，a／b 未对应':record.artworkMode==='exhibition-area-inferred-digital-only'?' · 下游区配准推定，作品墙位未核':record.artworkMode==='ticketed-vr-context-digital-only'?' · VR 上游区配准推定，需另购票':record.artworkMode==='historical-collection-and-shared-rooms-digital-only'?' · 历史照片未展出；剪影只确认在 46／47 厅范围':record.artworkMode==='historical-collection-digital-only'?' · 历史馆藏导览，作品当前未展出':record.artworkMode==='terrace-level-digital-only'?' · 作品确认在平台，具体站位示意':record.artworkMode==='fixed-ceiling-work-image-position-schematic'?' · 天顶圆画位置已核，画面坐标与比例示意':record.artworkMode==='room-level-digital-only'?' · 作品确认厅号，墙位未知':record.artworkMode==='room-verified-object-photo-reproductions-display-schematic'?' · 厅号已核，实物照片与展位均为示意':record.artworkMode==='room-verified-plus-unexhibited-archive-digital-reproductions-wall-unverified'?' · 馆方标《星夜》《午休》当前未展出，保留馆藏档案数字点；其他原作墙位待核':record.artworkMode==='room-verified-digital-reproductions-wall-unverified'?' · 厅号已核；数字图像台的位置示意，原作墙位待核':record.artworkMode==='exhibition-room-digital-only-wall-unverified'?' · 专题确认厅号，作品墙位未知':record.artworkMode==='exhibition-room-and-unexhibited-archive-digital-only'?' · 旧专题作品确认厅号；勒格雷照片当前未展出':'';
    const holzerRoomPress=['2-55','2-57'].includes(zone.id)?`；馆方新闻资料包另直接指名本厅画组（展前安排；逐墙挂位与开幕后实际状态待核） · <a href="${evidence.sources['holzer-press-kit-room55-57-20261019']}" target="_blank" rel="noopener noreferrer">新闻资料包 ↗</a>`:'';
    const holzer=holzerProgram.venueZoneIds.includes(zone.id)?`<small>《J’AI VU》：${holzerStatus()}；英文展页列本厅，法文展页写 55–59 厅，并提及未给厅号的塞纳河侧独立展室${holzerRoomPress}；其余场地口径及装置位置待核 · <a href="${evidence.sources[holzerProgram.sourceId]}" target="_blank" rel="noopener noreferrer">英文展页 ↗</a> · <a href="${evidence.sources[holzerProgram.conflictingVenueSourceId]}" target="_blank" rel="noopener noreferrer">法文展页 ↗</a></small>`:holzerProgram.conflictingVenueZoneIds.includes(zone.id)?`<small>《J’AI VU》：${holzerStatus()}；法文展页把本厅纳入 55–59 场地，英文展页未列本厅${holzerRoomPress}；旧厅号资料与秋季陈列关系待核 · <a href="${evidence.sources[holzerProgram.conflictingVenueSourceId]}" target="_blank" rel="noopener noreferrer">法文展页 ↗</a> · <a href="${evidence.sources[holzerProgram.sourceId]}" target="_blank" rel="noopener noreferrer">英文展页 ↗</a></small>`:holzerProgram.candidateZoneIds.includes(zone.id)?`<small>《J’AI VU》：${holzerStatus()}；馆方称 LED 延伸至底层库尔贝厅，但未对应 6／7 厅及站位 · <a href="${evidence.sources['holzer-jai-vu-booklet-2026']}" target="_blank" rel="noopener noreferrer">馆方手册 ↗</a></small>`:'';
    const seineVenueCandidate=holzerProgram.unmappedVenueCandidates?.find(candidate=>candidate.candidateZoneIds.includes(zone.id));
    const seineCandidateRooms=seineVenueCandidate?.candidateZoneIds.map(id=>id.split('-')[1]).join('／');
    const holzerSeineCandidate=seineVenueCandidate?`<small>《J’AI VU》塞纳侧遮盖绘画：本区仅是跨来源空间候选；${seineCandidateRooms} 厅${seineVenueCandidate.includesUnnumberedSpace?'或未编号展室':''}都有可能，馆方尚未确认厅号、入口和作品站位 · <a href="${evidence.sources['holzer-jai-vu-fr-2026']}" target="_blank" rel="noopener noreferrer">法文展页 ↗</a> · <a href="${evidence.sources['holzer-jai-vu-booklet-2026']}" target="_blank" rel="noopener noreferrer">馆方折页 ↗</a></small>`:'';
    const ledStop=holzerProgram.ledThemeRoute.stops.find(stop=>stop.candidateZoneIds.includes(zone.id));
    const holzerLed=ledStop?`<small>LED 跨层学习线索 · ${ledStop.theme}：馆方手册确认四类展厅主题，本区对应依据夏季导览图；装置具体经过的厅号、门洞和吊点待核${['0-6','0-7'].includes(zone.id)?'，库尔贝展区 6／7 厅未区分':''} · <a href="${evidence.sources[holzerProgram.ledThemeRoute.sourceId]}" target="_blank" rel="noopener noreferrer">馆方手册 ↗</a></small>`:'';
    const holzerMap=(holzerProgram.venueZoneIds.includes(zone.id)||holzerProgram.conflictingVenueZoneIds.includes(zone.id)||holzerProgram.candidateZoneIds.includes(zone.id))?`<small>馆方《J’AI VU》手册第 2 页画出石作编号 1–10 在底层、11–19 在中层，并标出 LED 与遮盖绘画区域；${zone.id.startsWith('2-')&&/^2-5[5-9]$|^2-60$/.test(zone.id)?holzerProgram.exhibitionBooklet.crossMapReview.visitorNote:'这是楼层示意图，编号点不能配准到本厅或推定门位。'} · <a href="${evidence.sources[holzerProgram.exhibitionBooklet.sourceId]}" target="_blank" rel="noopener noreferrer">查看展陈示意图 ↗</a>${zone.id.startsWith('2-')&&/^2-5[5-9]$|^2-60$/.test(zone.id)?` · <a href="${evidence.sources[holzerProgram.exhibitionBooklet.crossMapReview.guideSourceId]}" target="_blank" rel="noopener noreferrer">对照厅号图 ↗</a>`:''}</small>`:'';
    const fitout=holzerProgram.installationDrawingInventory,fitoutRoom=fitout?.rooms.find(room=>room.zoneId===zone.id),fitoutWork=fitout?.workScope.find(work=>work.zoneId===zone.id);
    const holzerDrawing=fitoutRoom||fitoutWork?`<small>《J’AI VU》2026-434 采购图纸与技术文件：${fitoutRoom?.verifiedGeometry||''}${fitoutWork?` ${fitoutWork.description}`:''}设计与工期不证明十月完工摆位；作品、门位仍待现场核对 · <a href="${evidence.sources[fitout.sourceId]}" target="_blank" rel="noopener noreferrer">采购目录 ↗</a> · <a href="${evidence.sources[fitout.documentSourceId]}" target="_blank" rel="noopener noreferrer">文件包 ↗</a></small>`:'';
    const holzerContract=holzerProgram.installationContract.zoneIds.includes(zone.id)?`<small>《J’AI VU》悬挂灯光装置：已授标工程范围写本厅；最终安装位置与当日可走路径待实测 · <a href="${evidence.sources[holzerProgram.installationContract.sourceId]}" target="_blank" rel="noopener noreferrer">公开合同记录 ↗</a></small>`:'';
    const monetRoomWorks=monetProgram.documentedRoomWorks.filter(work=>work.zoneId===zone.id);
    const monetRoomEvidence=monetRoomWorks.length?`馆方逐件页另标本厅 ${monetRoomWorks.length} 件莫奈作品（${monetRoomWorks.map(work=>`<a href="${evidence.sources[work.sourceId]}" target="_blank" rel="noopener noreferrer">${work.title} ↗</a>`).join('、')}）；它们是否属于五件研究重点、具体墙位与当日陈列仍待核。`:'馆方专题页未逐件分配本厅作品，墙位待核。';
    const monet=monetProgram.candidateZoneIds.includes(zone.id)?`<small>莫奈《我以绘画为生》：${exhibitionExpired(monetProgram)?'展期已结束，现况待核':`路线公布至 ${monetProgram.validThrough}`}；馆方专题确认 29–35 厅路线范围与五件研究重点。${zone.id==='5-33'?(parisDay()<room33Note.validFrom?'本厅专题待核；':exhibitionExpired(room33Note)?'布拉克蒙专题已结束，维亚尔陈列另有展讯；':'本厅另有布拉克蒙当季专题；'):''}${monetRoomEvidence}数字导览点不代表当季画位 · <a href="${evidence.sources[monetProgram.sourceId]}" target="_blank" rel="noopener noreferrer">馆方专题 ↗</a> · <a href="${evidence.sources['monet-2026-rehang']}" target="_blank" rel="noopener noreferrer">新闻稿 ↗</a></small>`:'';
    const bartholdiProgram=evidence.programs.bartholdiRoom69;
    const bartholdi=bartholdiProgram.candidateZoneIds.includes(zone.id)?`<small>巴托尔迪专题：${exhibitionExpired(bartholdiProgram)?'公布展期已结束，现况待核':`馆方公布至 ${bartholdiProgram.validThrough}`}；馆方只确认中层 69 厅，导览图分别标 69a／69b，展讯未分配 a／b；画面墙位、逐件展位与门位待核 · <a href="${evidence.sources[bartholdiProgram.sourceId]}" target="_blank" rel="noopener noreferrer">馆方展讯 ↗</a></small>`:'';
    const cassattPhotos=evidence.programs.cassattIndependant.openingPhotoEvidence.photos;
    const cassattTemp=zone.id==='0-temp-i'?`<small>卡萨特展：馆方把参展作品标在临展下游区；游客图和施工期文件共同支持将下游区配准到 I，但这是跨来源推定。连续展线与色彩参考 2025 年初步设计；开幕后照片只支持浅石地、灯轨及两处局部墙色，不能配准具体展段、隔墙、入口或逐件墙位 · <a href="${evidence.sources['cassatt-current-temp-aval']}" target="_blank" rel="noopener noreferrer">作品位置 ↗</a> · <a href="${evidence.sources['cassatt-aps-2025']}" target="_blank" rel="noopener noreferrer">APS 草图 ↗</a> · <a href="${cassattPhotos[0].imageUrl}" target="_blank" rel="noopener noreferrer">彩色版画厅现场照 ↗</a> · <a href="${cassattPhotos[1].imageUrl}" target="_blank" rel="noopener noreferrer">Beaufresne 段现场照 ↗</a></small>`:'';
    const vr=zone.id==='0-temp-ii'?`<small>巴托尔迪 VR：馆方售票确认底层 Galerie Seine Amont，需另购票；II 是依据 I／下游区推定作出的互补候选，现场对应与设备位置待核。Demo 不模拟头显体验 · <a href="${evidence.sources['bartholdi-vr-ticket-2026']}" target="_blank" rel="noopener noreferrer">馆方场地 ↗</a></small>`:'';
    const themeCandidate=record.themeCandidate?`<small>主题候选：${record.themeCandidate.label}。${record.themeCandidate.note} · <a href="${evidence.sources[record.themeCandidate.sourceId]}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a></small>`:'';
    const historical=record.historicalTheme?`<small>${record.historicalTheme.period}曾标「${record.historicalTheme.label}」；不能据此认定当季仍按此陈列 · <a href="${evidence.sources[record.historicalTheme.sourceId]}" target="_blank" rel="noopener noreferrer">馆方历史资料 ↗</a></small>`:'';
    const historicalSpatial=record.sourceIds.filter(id=>evidence.historicalSpatialSources?.[id]).map(id=>{const reference=evidence.historicalSpatialSources[id];return `<small>空间影像参考：${reference.mappingNote} · <a href="${reference.referenceUrl||reference.metadataUrl}" target="_blank" rel="noopener noreferrer">${reference.referenceLabel||'模型元数据'} ↗</a></small>`}).join('');
    const mnrCenter=zone.id==='0-10b'?`<small>2026 年 5 月馆方记录：《圣维克多山》（MNR 528）位于厅中央，可看正反两面；作品现行档案只标底层 10 厅，10 月位置待核。Demo 的展架尺寸、朝向与绕行距离为示意 · <a href="${evidence.sources['mnr-sainte-victoire-reverse-2026']}" target="_blank" rel="noopener noreferrer">馆方画背文章 ↗</a> · <a href="${evidence.sources['mnr-sainte-victoire-work']}" target="_blank" rel="noopener noreferrer">作品档案 ↗</a></small>`:'';
    const decorativeOpening=zone.id==='2-51'?`<small>馆方较新专题新闻称装饰艺术新厅自 ${evidence.plannedOpenings.nicoleDassaultDecorativeArts.date} 起开放；旧周年日程写 ${evidence.plannedOpenings.nicoleDassaultDecorativeArts.earlierAnnouncement.date}，计划日期待临近复核；馆方采购范围写 ${evidence.plannedOpenings.nicoleDassaultDecorativeArts.plannedRoomNumbers.join('／')} 厅及画廊、节庆大厅流通空间。新厅入口与实际开放状态待核，Demo 尚无通往新厅的可走路线 · <a href="${evidence.sources[evidence.plannedOpenings.nicoleDassaultDecorativeArts.sourceId]}" target="_blank" rel="noopener noreferrer">馆方专题新闻 ↗</a> · <a href="${evidence.sources[evidence.plannedOpenings.nicoleDassaultDecorativeArts.earlierAnnouncement.sourceId]}" target="_blank" rel="noopener noreferrer">旧周年日程 ↗</a> · <a href="${evidence.sources[evidence.plannedOpenings.nicoleDassaultDecorativeArts.roomNumbersSourceId]}" target="_blank" rel="noopener noreferrer">公开采购范围 ↗</a></small>`:'';
    const adjacency=zone.id==='2-56'||zone.id==='2-57'?`<small>馆方 2025 年专题路线将一件作品标为“56 与 57 厅之间”，可支持两厅邻接；不能证明 2026 年门洞位置或开放状态 · <a href="${evidence.sources['orsay-climate-route-2025']}" target="_blank" rel="noopener noreferrer">馆方路线 ↗</a></small>`:'';
    const conflictSources=zone.id==='0-8a'?[['fromentin-nile-8a','《尼罗河景》旧 8a 厅号'],['beato-camels-8a','《骆驼一家》旧 8a 厅号'],['beato-camels-unexhibited-20260913','《一群骆驼》较新快照：未展出'],['youssef-nabil-8c-2026','已结束的 8c 专题'],['works-faq','馆方位置更新说明']]:zone.id==='2-55'?[['cormon-55-2026','《该隐》访谈'],['cormon-cain-room55-fr-20261105','《该隐》法文 11/05 页'],['cormon-cain-room55-en-20261105','《该隐》英文 11/05 页'],['cabet-1871-room55-fr-20261102','《一八七一年》法文 11/02 页'],['cabet-1871-room55-en-20261102','《一八七一年》英文 11/02 页'],['cormon-forge-room55-archive','《一座铁工厂》旧路线'],['cormon-forge-current-unexhibited','《一座铁工厂》现行页'],['bashkirtseff-meeting-room55-archive','《一个集会》旧路线'],['bashkirtseff-meeting-room57-20261019','《一个集会》10/19 标 57 厅'],['detaille-dream-room55-archive','《梦》旧路线'],['detaille-dream-current-unexhibited','《梦》现行页']]:zone.id==='5-42'?[['guillaumet-drawing-41-42-2026','吉约梅现行 41–42 合并标签'],['denis-green-trees-room41-42-stale-translation','《绿树风景》旧摘要'],['denis-green-trees-current-unexhibited','《绿树风景》现行页'],['signac-well-paper-42-archive','《井边的女人》现行页'],['guillaumin-2025-climate-room42','吉约曼 2025 年路线图'],['guillaumin-current-room32','吉约曼现行 32 厅'],['guillaumet-silene-current-unexhibited','《西勒诺斯的行进》现行未展出']]:zone.id==='2-57'?[['bashkirtseff-meeting-room57-20261019','《一个集会》展前 57 厅'],['homer-summer-night-room57-2025','2025 年厅号'],['homer-summer-night-current-unexhibited','《夏夜》现行页'],['moreau-jason-stale-room57-italian','《伊阿宋》旧厅号'],['moreau-jason-room59-2026','《伊阿宋》现行 59 厅']]:zone.id==='2-60'?[['blanche-proust-room60-20261021','《普鲁斯特肖像》10/21 现行 60 厅'],['orsay-climate-route-2025','《巴斯德》2025 年路线'],['edelfelt-pasteur-current-unexhibited','《巴斯德》现行页'],['courtois-gautreau-room60-2025','《戈特罗夫人》文章 · 2026-06-25 更新'],['courtois-gautreau-current-unexhibited','《戈特罗夫人》作品页 · 2026-07-23 更新']]:zone.id==='5-46'?[['matisse-luxe-room46-1991-route','马蒂斯旧教学资料'],['photography-books-room46-2021','《摄影与书》旧展：2021 年结束'],['riviere-salis-46-47','《黑猫》剪影：46／47 合并范围'],['grasset-chat-noir-facade-unexhibited','《黑猫》立面原稿：未展出']]:[['brate-art-friends-room58-event-2026','2026 年 2 月 58 厅活动'],['brate-art-friends-stale-room-article','旧购藏文章'],['brate-art-friends-current-unexhibited','较新作品档案'],['hawkins-orphans-current-unexhibited','《孤儿们》现行页'],['edelfelt-current-unexhibited','《海边礼拜》现行页'],['walden-cardiff-current-unexhibited','《加的夫码头》现行页']];
    const linkedConflictSources=zone.id==='0-entrance'?[['entrance-historic-stair-study','馆方历史建筑教育资料'],['renovation','2026 施工期入口规则']]:zone.id==='0-paris'?[['paris-capitale-2022','2022 年巴黎展区文章'],['orsay-climate-route-2025','2025 年气候路线'],['navlet-paris-opera-2026','纳夫莱现行歌剧院区'],['billotte-asnieres-current-unexhibited','比洛特现行未展出']]:zone.id==='0-8b'?[['room8b-current-collection-list','8b 同厅目录：11 件不等于现场陈列'],['moulignon-odalisque-current-unexhibited','《宫娥》：未展出'],['redon-winged-drawing-current-unexhibited','雷东素描：未展出'],['puvis-dream-current-unexhibited','《梦》：未展出'],['fromentin-ezneh-8b-2026','《埃斯纳》法文页：8b 厅'],['fromentin-ezneh-unexhibited-en-2026','《埃斯纳》英文页：未展出'],['mnr-gallery-10b','MNR 旧专题：塞尚自画像在 8b'],['cezanne-self-mnr228-current-unexhibited','塞尚自画像现行页：未展出'],['dinet-ramadan-current-unexhibited','《斋月次日》：未展出'],['redon-flight-egypt-current-unexhibited','《逃往埃及》：未展出'],['redon-buddha-current-unexhibited','《佛陀》：未展出'],['redon-winged-oldman-8b-fr-2026','《有翼的白须老人》法文页：8b'],['redon-winged-oldman-unexhibited-en-2025','同作旧英文页：未展出'],['redon-caliban-8b-fr-2026','《卡利班的睡眠》法文页：8b'],['redon-caliban-unexhibited-en-2026','同作较新英文页：未展出'],['youssef-nabil-8c-2026','相关已结束专题：8c'],['dinet-love-fr-lille1-2026','迪内作品法文页：里尔画廊 1'],['dinet-love-en-unexhibited-2026','迪内作品英文页：未展出'],['hebert-sleep-8b-deposit-2026','埃贝尔作品页：8b／藏地冲突']]:zone.id==='5-33'?[['bracquemond-poetry-33-current-unexhibited','《诗歌》习作现行页'],['bracquemond-soup-tureen-location-fluctuation-2026','汤盆预备图现行页']]:zone.id==='5-37'?[['van-gogh-2024-rooms-36-37','2024 年重布展文章'],['van-gogh-36-gachet','《加歇医生》现行 36 厅'],['van-gogh-36-roses','《玫瑰与银莲花》现行 36 厅'],['degas-blue-37','德加现行 37 厅']]:zone.id==='2-61'?[['danethan-aquarelles-room69-2025','2025 年 69 厅文章'],['danethan-aquarelles-current-61','现行 61 厅作品页']]:zone.id==='2-59'?[['delville-plato-current-unexhibited','《柏拉图的学校》现行页'],['bartholome-crying-girl-59','《哭泣的女孩》59 厅'],['moreau-jason-room59-2026','《伊阿宋》现行 59 厅'],['moreau-jason-stale-room57-italian','《伊阿宋》意语旧 57 厅']]:conflictSources;
    const extraConflictSources=zone.id==='5-36'?[['van-gogh-night-current-unexhibited','《星夜》现行作品页'],['van-gogh-siesta-current-unexhibited','《午休》现行作品页']]:zone.id==='2-55'?[['bashkirtseff-meeting-room58-event-2026','《一个集会》2026 年 2 月 58 厅活动']]:zone.id==='2-58'?[['bashkirtseff-meeting-room58-event-2026','《一个集会》2026 年 2 月活动'],['bashkirtseff-meeting-room57-20261019','《一个集会》10/19 标 57 厅']]:[];
    const sourceConflict=record.sourceConflictNote?`<small>${record.sourceConflictNote} · ${[...linkedConflictSources,...extraConflictSources].map(([id,label])=>`<a href="${evidence.sources[id]}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join(' · ')}</small>`:'';
    const postOpeningEyewitness=record.postOpeningEyewitnessNote?`<small>开幕后独立现场记录（${record.postOpeningEyewitnessNote.publishedAt}）：${record.postOpeningEyewitnessNote.text} · <a href="${evidence.sources[record.postOpeningEyewitnessNote.sourceId]}" target="_blank" rel="noopener noreferrer">作者报道与自摄照片 ↗</a></small>`:'';
    const pressKitRoom=record.pressKitRoomProgram?`<small>馆方新闻资料包（2026-10-19，第 ${record.pressKitRoomProgram.pdfPage||record.pressKitRoomProgram.pdfPages.join('–')} 页）：${record.pressKitRoomProgram.mappingNote} · <a href="${evidence.sources[record.pressKitRoomProgram.sourceId]}" target="_blank" rel="noopener noreferrer">查看新闻资料包 ↗</a></small>`:'';
    const hervierConflict=zone.id==='0-4'||zone.id==='2-55'?`<small>埃尔维耶《1848 年六月的街垒》：<a href="${evidence.sources['hervier-barricade-oil-current-unexhibited']}" target="_blank" rel="noopener noreferrer">油画现行页 · 未展出 ↗</a>${zone.id==='2-55'?` · <a href="${evidence.sources['holzer-press-go-together-2026']}" target="_blank" rel="noopener noreferrer">《J’AI VU》新闻配图 · 无厅号 ↗</a> · <a href="${evidence.sources['hervier-barricade-lithograph-current-unexhibited']}" target="_blank" rel="noopener noreferrer">同名石版画 · 未展出 ↗</a>`:''}</small>`:'';
    const roomCollection=zone.id==='0-9'?`<small>本厅场景只选读四件作品，未复原全部挂画；<a href="${evidence.sources['room9-current-collection-list']}" target="_blank" rel="noopener noreferrer">馆方 9 厅作品检索 ↗</a>随布展更新。</small>`:'';
    const mnrOpeningInventory=zone.id==='0-10b'&&record.may2026OpeningInventory?.length?`<details><summary>馆方 2026 年 5 月开厅清单：${record.may2026OpeningInventory.length} 件</summary><ol>${record.may2026OpeningInventory.map(title=>`<li>${title}</li>`).join('')}</ol><small>本 Demo 选读六件；展厅轮换陈列，这份开厅清单不代表十月挂画、顺序或墙位。<a href="${evidence.sources['mnr-gallery-10b']}" target="_blank" rel="noopener noreferrer">馆方专题 ↗</a></small></details>`:'';
    const levelConflict=record.levelConflictNote?`<small>${record.levelConflictNote} · <a href="${evidence.sources['guide-2025-winter-cafe-level']}" target="_blank" rel="noopener noreferrer">2025 冬季导览 ↗</a> · <a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">2026 夏季导览 ↗</a> · <a href="${evidence.sources['orsay-restauration']}" target="_blank" rel="noopener noreferrer">现行餐饮页 ↗</a></small>`:'';
    const activityLocation=record.activityWorkLocationNote?`<small>活动与作品位置：${record.activityWorkLocationNote.note} · <a href="${evidence.sources[record.activityWorkLocationNote.activitySourceId]}" target="_blank" rel="noopener noreferrer">活动安排 ↗</a> · <a href="${evidence.sources[record.activityWorkLocationNote.workSourceId]}" target="_blank" rel="noopener noreferrer">作品位置 ↗</a></small>`:'';
    const relatedArtworkSources=(record.artworkScopeNote?.relatedSources||[]).map(({sourceId,label})=>`<a href="${evidence.sources[sourceId]}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join(' · ');
    const artworkScope=record.artworkScopeNote?`<small>作品依据范围：${record.artworkScopeNote.text} · <a href="${evidence.sources[record.artworkScopeNote.sourceId]}" target="_blank" rel="noopener noreferrer">馆方依据 ↗</a>${relatedArtworkSources?`<br>46／47 厅合并范围逐件页（单厅位置未核）：${relatedArtworkSources}`:''}</small>`:'';
    const futureThemeRecheck=record.futureThemeRecheck?`<small>后续主题复核（${record.futureThemeRecheck.date}）：${record.futureThemeRecheck.note} · <a href="${evidence.sources[record.futureThemeRecheck.sourceId]}" target="_blank" rel="noopener noreferrer">馆方活动安排 ↗</a></small>`:'';
    const constructionPhasing=record.constructionPhasing?`<small>入口施工分期图（${record.constructionPhasing.documentDate}）：${record.constructionPhasing.note} · <a href="${evidence.sources[record.constructionPhasing.sourceId]}" target="_blank" rel="noopener noreferrer">采购图纸 ↗</a> · <a href="${evidence.sources[record.constructionPhasing.officialPolicySourceId]}" target="_blank" rel="noopener noreferrer">现行入口规则 ↗</a></small>`:'';
    const interiorPhoto=record.interiorPhotoEvidence?`<small>室内照片参照：${record.interiorPhotoEvidence.observed} · <a href="${evidence.sources[record.interiorPhotoEvidence.sourceId]}" target="_blank" rel="noopener noreferrer">${record.interiorPhotoEvidence.sourceId==='pavilion-architect-2012'?'建筑师说明':'运营方照片'} ↗</a>${record.interiorPhotoEvidence.photoUrl?` · <a href="${record.interiorPhotoEvidence.photoUrl}" target="_blank" rel="noopener noreferrer">照片与剖面原图 ↗</a>`:''}</small>`:'';
    const exteriorPhoto=record.exteriorPhotoEvidence?`<small>室外照片参照：${record.exteriorPhotoEvidence.observed} · <a href="${evidence.sources[record.exteriorPhotoEvidence.sourceId]}" target="_blank" rel="noopener noreferrer">馆方页面 ↗</a> · ${record.exteriorPhotoEvidence.photoUrls.map((url,index)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">实拍 ${index+1} ↗</a>`).join(' · ')}</small>`:'';
    const pendingOpeningWorks=(record.postOpeningArtworkRechecks||[]).filter(work=>!work.resolvedAt||parisDay(now)<work.resolvedAt);
    const resolvedOpeningWorks=(record.postOpeningArtworkRechecks||[]).filter(work=>work.resolvedAt&&parisDay(now)>=work.resolvedAt);
    const resolvedOpeningNote=resolvedOpeningWorks.length?`<small>开幕后馆方目录已复核：${resolvedOpeningWorks.map(work=>`${work.workTitle}（作品页 ${work.verifiedPageModifiedAt}；<a href="${evidence.sources[work.resolvedSourceId]}" target="_blank" rel="noopener noreferrer">馆方记录 ↗</a>）`).join('、')}。仅确认目录厅号；逐墙挂位、底座、完整画单与当天在场仍待核。</small>`:'';
    const postOpeningWorks=resolvedOpeningNote+(pendingOpeningWorks.length?`<small>展期开幕后逐件待复核：${pendingOpeningWorks.map(work=>`${work.workTitle}（作品页 ${work.pageModifiedAt}；<a href="${evidence.sources[work.workSourceId]}" target="_blank" rel="noopener noreferrer">馆方记录 ↗</a>）`).join('、')}。作品页时间早于展览开幕，不能据此认定原作仍在现场或推断展位。</small>`:'');
    const nextDisplay=nextDisplayFor(zone.id,now);
    const room33Phase=zone.id==='5-33'?programPhase(evidence.programs.vuillardRoom33):null;
    const room8cPhase=zone.id==='0-8c'?programPhase(evidence.programs.leGray8c):null;
    const primarySource=room8cPhase==='announced-period'&&exhibitionExpired(zone)||room8cPhase==='ended'?'le-gray-8c-exhibition':room33Phase==='announced-period'||room33Phase==='ended'?'vuillard-33-exhibition':zone.id==='5-43'?'serusier-talisman':zone.id==='5-45'?'redon-flower-frieze':zone.id==='5-46'?'riviere-salis-46-47':zone.id==='0-paris'?'peduzzi-paris-2026':source;
    const primaryLabel=room8cPhase==='announced-period'&&exhibitionExpired(zone)?'馆方勒格雷展讯':room8cPhase==='ended'?'馆方已结束展讯':room33Phase==='announced-period'?'馆方维亚尔展讯':room33Phase==='ended'?'馆方已结束展讯':zone.id==='5-33'&&exhibitionExpired(zone)?'馆方已结束展讯':zoneDatePhase(zone)==='ended'?'馆方已结束展讯':zone.id==='0-paris'?'馆方当季展讯':zone.id==='5-46'?'馆方剪影档案':sourceText;
    const accessStatus=room8cPhase==='announced-period'&&exhibitionExpired(zone)?`勒格雷公布展期至 ${evidence.programs.leGray8c.validThrough}；当日开门待核`:room8cPhase==='ended'?'两档专题公布展期已结束；本厅当前陈列和开门状态待核':room33Phase==='announced-period'?`馆方公布维亚尔陈列至 ${evidence.programs.vuillardRoom33.validThrough}；当日开门待核`:room33Phase==='ended'?'维亚尔公布展期已结束；本厅当前陈列和开门状态待核':zone.id==='5-33'&&exhibitionExpired(zone)?'布拉克蒙已结束；12 月 7–14 日本厅状态待核':access;
    const effectiveAccessStatus=dailyClosure?`馆方${dailyClosure.closureKind==='temporary'?'公告当日全馆临时':'公布全馆定期'}闭馆；平时资料：${accessStatus}`:accessStatus;
    const accessSourceId=room8cPhase==='announced-period'&&exhibitionExpired(zone)||room8cPhase==='ended'?'le-gray-8c-exhibition':room33Phase==='announced-period'||room33Phase==='ended'?'vuillard-33-exhibition':record.accessSourceId;
    const accessLinks=`${dailyClosure?`<a href="${evidence.sources[dailyClosure.sourceId]}" target="_blank" rel="noopener noreferrer">${dailyClosure.closureKind==='temporary'?'闭馆公告':'开放时间'} ↗</a> · `:''}<a href="${evidence.sources[accessSourceId]}" target="_blank" rel="noopener noreferrer">平时资料 ↗</a>`;
    const connections=zone.id===currentZone?evidence.walkLinks.filter(link=>link.from===zone.id||link.to===zone.id):[];
    const routeSources=[...new Set(connections.flatMap(link=>link.sourceIds))].filter(id=>id!=='guide-2026-summer');
    const candidateLinks=(atlas.candidateLinks||[]).filter(link=>link.from===zone.id||link.to===zone.id);
    const candidateSourceIds=[...new Set(candidateLinks.flatMap(link=>link.sourceIds))];
    const candidateEvidence=candidateLinks.length?`<small>待核交通候选：${candidateLinks.map(link=>link.from===zone.id?link.to:link.from).join('、')}；实际入口、沿途路线、停靠楼层与当日通行待核，Demo 未建立该连接 · ${candidateSourceIds.map((id,index)=>`<a href="${evidence.sources[id]}" target="_blank" rel="noopener noreferrer">证据 ${index+1} ↗</a>`).join(' · ')}</small>`:'';
    const routeEvidence=connections.length?`<small>从这里可走的 ${connections.length} 条 Demo 连接：${connections.filter(link=>link.layoutConfidence==='guide-zone-order-schematic-connection').length} 条只按馆方图区域顺序建模；${connections.filter(link=>link.layoutConfidence!=='guide-zone-order-schematic-connection'&&link.sourceIds.length===1).length} 条按图示空间或交通关系建模；${connections.filter(link=>link.sourceIds.length>1).length} 条另有建筑或路线资料。${connections.filter(link=>link.doorConfidence==='unverified').length} 条真实开口、门位或宽度待核${connections.some(link=>link.doorConfidence==='not-applicable')?`；${connections.filter(link=>link.doorConfidence==='not-applicable').length} 条只是连续空间的虚拟分段`:''} · <a href="${evidence.sources['guide-2026-summer']}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a>${routeSources.map((id,index)=>` · <a href="${evidence.sources[id]}" target="_blank" rel="noopener noreferrer">补充证据 ${index+1} ↗</a>`).join('')}</small>`:'';
    const eLiftRoutes=evidence.eLiftConnections.filter(link=>link.from===zone.id||link.to===zone.id);
    const eLiftEvidence=eLiftRoutes.length?`<small>E 无障碍电梯：馆方夏季图在 0／2／3／4 层标 E；从本层可选 ${eLiftRoutes.map(link=>(link.from===zone.id?link.to:link.from).split('-')[0]).join('／')} 层。六条跨层配对是 Demo 图示推定，井道、实际停靠、门位与当日运行待核；来源复核 ${eLiftRoutes[0].checkedAt} · <a href="${evidence.sources[eLiftRoutes[0].sourceIds[0]]}" target="_blank" rel="noopener noreferrer">馆方导览图 ↗</a></small>`:'';
    return `<div class="atlas-item ${zone.playable?'playable':''} ${zone.id===currentZone?'current':''}" data-zone="${zone.id}"><b>${zone.id.replace(/^-?\d+-/,'')}</b><span>${zoneDisplayName(zone)}${zone.playable?`<button type="button" data-walk-target="${zone.id}">${walkTargetId===zone.id?'当前步行目的地':'设为步行目的地'}</button><button type="button" data-itinerary-add="${zone.id}" ${itineraryZoneIds.has(zone.id)?'disabled':''}>${itineraryZoneIds.has(zone.id)?'✓ 已加入行程':'＋ 加入行程'}</button>`:''}${walkedZoneIds.has(zone.id)?'<small class="walked-status">曾在 Demo 中走到</small>':''}<small>${theme}${season}${scope} · ${openBay?'画廊敞开边界与宽度待核':'门位待核'} · 台账复核 ${record.checkedAt}（非现场核验） · <a href="${evidence.sources[primarySource]}" target="_blank" rel="noopener noreferrer">${primaryLabel} ↗</a>${buildingSource}</small>${routeEvidence}${eLiftEvidence}${spatialShape}${shopReference}${amenityReference}${candidateEvidence}${themeCandidate}${historical}${historicalSpatial}${mnrCenter}${decorativeOpening}${adjacency}${sourceConflict}${postOpeningEyewitness}${pressKitRoom}${hervierConflict}${roomCollection}${mnrOpeningInventory}${levelConflict}${activityLocation}${artworkScope}${futureThemeRecheck}${constructionPhasing}${interiorPhoto}${exteriorPhoto}${postOpeningWorks}${nextDisplay}${pavilionArchitecture}${holzer}${holzerSeineCandidate}${holzerLed}${holzerMap}${holzerContract}${holzerDrawing}${monet}${bartholdi}${cassattTemp}${vr}<small class="access-status">现实开放依据：${effectiveAccessStatus} · ${accessLinks}</small></span><em>${zone.playable?'Demo 可走':'资料索引'}</em></div>`;
  }).join('');
  const historicalCirculation=(evidence.historicalCirculationCandidates||[]).filter(route=>route.fromLevel===atlasLevel||route.toLevel===atlasLevel);
  $('atlasCirculation').hidden=!historicalCirculation.length;
  $('atlasCirculation').innerHTML=historicalCirculation.length?`<h3>其他上下楼路线 · 历史记录</h3><p>历史研究与馆方资料记载下列交通方式；2026 年入口、出口与运行状态尚未配准。它们不是本 Demo 的可走连接，请沿已建模的 F 交通核步行换层。</p><ul>${historicalCirculation.map(route=>`<li>${route.fromArea} → ${route.toArea}（${{stairs:'楼梯',escalator:'扶梯',lift:'电梯'}[route.mode]}）；当前入口待核 · <a href="${evidence.sources[route.sourceId]}" target="_blank" rel="noopener noreferrer">历史研究 ↗</a>${(route.corroboratingSourceIds||[]).map(id=>` · <a href="${evidence.sources[id]}" target="_blank" rel="noopener noreferrer">${id==='guide-2026-summer-chinese'?'馆方中文平面图':'馆方年报'} ↗</a>`).join('')}</li>`).join('')}</ul>`:'';
  $('atlasTitle').textContent=floor.label;
}
function openAtlas(){atlasLevel=evidence.zones[currentAtlasZoneId()]?.level||atlasLevel;$('atlasShade').classList.add('open');renderAtlas();document.querySelector?.(`.atlas-item.current`)?.scrollIntoView?.({block:'center'});keys.clear();$('closeAtlas').focus()}
function closeAtlas(){$('atlasShade').classList.remove('open');focusWalkingSurface()}
// Visit records remember exploration, never keys, open dialogs or a transit frame.
const VISIT_STORAGE_KEY=orsayStorageKey('orsay-visit-v1'),VISIT_LAYOUT_VERSION='2026-11-12-lille-terrace';
const visitGuideIndex=new Map(),visitGuideObjects=new Set();
function indexVisitGuides(value){
  if(!value||typeof value!=='object'||visitGuideObjects.has(value))return;
  visitGuideObjects.add(value);
  if(typeof value.id==='string'&&Array.isArray(value.chapters)){visitGuideIndex.set(value.id,value);return}
  for(const child of Object.values(value))indexVisitGuides(child);
}
for(const key of Object.keys(window).filter(key=>key.startsWith('ORSAY_')&&!['ORSAY_ATLAS','ORSAY_EVIDENCE','ORSAY_LOCAL_IMAGES'].includes(key)))indexVisitGuides(window[key]);
indexVisitGuides(catalog);indexVisitGuides(campanaClockNote);indexVisitGuides(restaurantArchitectureNote);
const visitZones=new Set(atlas.floors.flatMap(floor=>floor.zones).filter(zone=>zone.playable).map(zone=>zone.id));
const visitPlayerZones=new Set(['main','west','wing',...westZones,...liftFloors,'coreC0','coreC2','coreC5','coreD2','coreD5','groundEntrance','groundCafe','groundAisle','lille1','lille2','seine1','seine2','paris','tempI','tempII','museumRestaurant','cafeWest','terrace5','terrace1870','terrace1880','rodin','pav2','pav3','pav4','tower2','tower5','medalBridge','feteHall','middleWing','westMiddleWing','middleSouthWing','room67',...[...allGroundPortals,...lillePortals,...lille2Portals,...seinePortals,...wingPortals,...middlePortals,...westMiddlePortals,...middleSouthPortals].map(p=>`room${p.number}`),...Object.keys(middleSouthInner).map(n=>`room${n}`)]);
const visitSets={cachinBayCrossings,groundRealismBayCrossings,groundClassicBayCrossings,visited,readGuides,umbrellaNotesSeen,monetNotesSeen,riverNotesSeen,neoNotesSeen,groundNotesSeen,bartholdiRouteSeen,room37NotesSeen,pavilionNotesSeen,pavilionLightwellSeen,holzerRoomsSeen,room50NotesSeen,room62NotesSeen,room66NotesSeen,room69NotesSeen,walkedZoneIds,itineraryZoneIds,itineraryWorks};
let visitReady=false,visitStorageAvailable=true,visitSaveTimer=null,lastVisitCheckpoint=null,pendingVisitResume=null,visitWriteAt=0,lastVisitPayload='';
function validVisitCheckpoint(point){
  if(!point||!visitPlayerZones.has(point.zone)||!Number.isFinite(point.x)||!Number.isFinite(point.y)||!['up','down','left','right'].includes(point.facing))return false;
  const previous={...player};
  try{Object.assign(player,{zone:point.zone,x:point.x,y:point.y,facing:point.facing});return canMove(point.x,point.y)}finally{Object.assign(player,previous)}
}
function visitFlags(){return {room35Seen,crossRoomCompared,acrossWingCompared,monetSignacCompared,monetMotifCompared,riverCompared,portraitCompared,room58DomeSeen,room57VaultSeen,entranceAxisSeen,lilleInnerWallSeen,seineInnerWallSeen,cachinCrossViewSeen,cachinTurnSeen,westMiddleCrossViewSeen,westSouthTerraceWalked,room56to57Crossed,room55to58Crossed,room58to59Crossed,bartholdiVrRouteStage,modernLifeRouteStage,emotionPaletteRouteStage,westSouthTerraceStage,restaurantReturnStage,firstPortrait}}
function applyVisitFlags(flags={}){
  room35Seen=flags.room35Seen===true;
  crossRoomCompared=flags.crossRoomCompared===true;
  acrossWingCompared=flags.acrossWingCompared===true;
  monetSignacCompared=flags.monetSignacCompared===true;
  monetMotifCompared=flags.monetMotifCompared===true;
  riverCompared=flags.riverCompared===true;
  portraitCompared=flags.portraitCompared===true;
  room58DomeSeen=flags.room58DomeSeen===true;
  room57VaultSeen=flags.room57VaultSeen===true;
  entranceAxisSeen=flags.entranceAxisSeen===true;
  lilleInnerWallSeen=flags.lilleInnerWallSeen===true;
  seineInnerWallSeen=flags.seineInnerWallSeen===true;
  cachinCrossViewSeen=flags.cachinCrossViewSeen===true;
  cachinTurnSeen=flags.cachinTurnSeen===true;
  westMiddleCrossViewSeen=flags.westMiddleCrossViewSeen===true;
  westSouthTerraceWalked=flags.westSouthTerraceWalked===true;
  room56to57Crossed=flags.room56to57Crossed===true;
  room55to58Crossed=flags.room55to58Crossed===true;
  room58to59Crossed=flags.room58to59Crossed===true;
  bartholdiVrRouteStage=Number.isInteger(flags.bartholdiVrRouteStage)&&flags.bartholdiVrRouteStage>=0&&flags.bartholdiVrRouteStage<=3?flags.bartholdiVrRouteStage:0;
  modernLifeRouteStage=Number.isInteger(flags.modernLifeRouteStage)&&flags.modernLifeRouteStage>=0&&flags.modernLifeRouteStage<=3?flags.modernLifeRouteStage:0;
  emotionPaletteRouteStage=Number.isInteger(flags.emotionPaletteRouteStage)&&flags.emotionPaletteRouteStage>=0&&flags.emotionPaletteRouteStage<=4?flags.emotionPaletteRouteStage:0;
  westSouthTerraceStage=Number.isInteger(flags.westSouthTerraceStage)&&flags.westSouthTerraceStage>=0&&flags.westSouthTerraceStage<=2?flags.westSouthTerraceStage:0;
  restaurantReturnStage=Number.isInteger(flags.restaurantReturnStage)&&flags.restaurantReturnStage>=0&&flags.restaurantReturnStage<=3?flags.restaurantReturnStage:0;
  firstPortrait=Object.hasOwn(portraits,flags.firstPortrait)?flags.firstPortrait:null;
}
function allowedVisitSetValue(name,id){
  if(typeof id!=='string')return false;
  const crossings={cachinBayCrossings:cachinBayNext,groundRealismBayCrossings:groundRealismNext,groundClassicBayCrossings:groundClassicNext}[name];
  if(crossings)return Object.entries(crossings).some(([from,to])=>[from,to].sort((a,b)=>Number(a)-Number(b)).join('|')===id);
  if(name==='walkedZoneIds'||name==='itineraryZoneIds')return visitZones.has(id);
  if(name==='pavilionLightwellSeen')return ['3','4'].includes(id);
  if(name==='holzerRoomsSeen')return ['55','57','60'].includes(id);
  return visitGuideIndex.has(id);
}
function renderVisitStorageStatus(){
  $('visitStorageStatus').textContent=visitStorageAvailable?'行程和浏览记录自动保存在当前浏览器。清理浏览器数据会删除记录。':'当前浏览器无法保存：行程和浏览记录仅在本次打开期间有效。';
}
function renderReadingHistory(){
  $('progress').textContent=`看过 ${readGuides.size} 处导览`;
  const items=[...readGuides].map(id=>visitGuideIndex.get(id)).filter(Boolean);
  $('readingHistoryTitle').textContent=`看过的作品与导览 · ${items.length}`;
  $('readingHistoryList').innerHTML=items.length?items.reverse().map(work=>{
    const count=openedChapters.get(work.id)?.size||0;
    return `<li><span>${escapeVisitText(work.title)}</span><small>${count?`已展开 ${count}／${work.chapters.length} 节解读`:'只打开过简介'}</small></li>`;
  }).join(''):'<li>走近作品、转向观看后，记录会留在这里。</li>';
}
function escapeVisitText(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function renderReadingProgress(){
  const count=current?openedChapters.get(current.id)?.size||0:0;
  $('readingProgress').textContent=count?`已展开 ${count}／${current.chapters.length} 节`:'';
}
function recordOpenedChapter(){
  if(!current||!$('deepGuide').open||!$('viewerShade').classList.contains('open'))return;
  let opened=openedChapters.get(current.id);if(!opened)openedChapters.set(current.id,opened=new Set());
  opened.add(chapter);renderReadingProgress();renderReadingHistory();requestVisitSave();
}
function captureVisitCheckpoint(){
  if(!visitReady||pendingVisitResume||stairWalk||liftRide||cachinBendWalk)return;
  // Active scene widths and obstacles are checked using the actual movement rules.
  if(validVisitCheckpoint(player))lastVisitCheckpoint={zone:player.zone,x:player.x,y:player.y,facing:player.facing,atlasId:currentAtlasZoneId()};
  if(Date.now()-visitWriteAt>1500)requestVisitSave();
}
function visitSnapshot(){
  return {version:1,layoutVersion:VISIT_LAYOUT_VERSION,savedAt:new Date().toISOString(),checkpoint:lastVisitCheckpoint,
    sets:Object.fromEntries(Object.entries(visitSets).map(([name,set])=>[name,[...set]])),flags:visitFlags(),
    openedChapters:Object.fromEntries([...openedChapters].map(([id,chapters])=>[id,[...chapters]])),
    walkTargetId,avoidDemoStairs,walkSpeed,tripSaved,guide:window.ORSAY_GUIDE?.snapshot()};
}
function saveVisitProgress(){
  if(!visitReady||pendingVisitResume)return false;
  if(visitSaveTimer!==null){clearTimeout(visitSaveTimer);visitSaveTimer=null}
  const snapshot=visitSnapshot(),payload=JSON.stringify({...snapshot,savedAt:null});
  if(visitStorageAvailable&&payload===lastVisitPayload){visitWriteAt=Date.now();return true}
  try{localStorage.setItem(VISIT_STORAGE_KEY,JSON.stringify(snapshot));lastVisitPayload=payload;visitStorageAvailable=true;visitWriteAt=Date.now()}
  catch(_){visitStorageAvailable=false;visitWriteAt=Date.now()}
  renderVisitStorageStatus();return visitStorageAvailable;
}
function requestVisitSave(){
  if(!visitReady||pendingVisitResume||visitSaveTimer!==null)return;
  visitSaveTimer=setTimeout(()=>{visitSaveTimer=null;saveVisitProgress()},350);
}
function restoreVisitProgress(data){
  if(!data||data.version!==1||!data.sets||typeof data.sets!=='object')return false;
  for(const [name,set] of Object.entries(visitSets)){
    const values=Array.isArray(data.sets[name])?data.sets[name].slice(0,400):[];
    set.clear();for(const id of values)if(allowedVisitSetValue(name,id))set.add(id);
  }
  openedChapters.clear();
  if(data.openedChapters&&typeof data.openedChapters==='object')for(const [id,chapters] of Object.entries(data.openedChapters)){
    const work=visitGuideIndex.get(id);
    if(!work||!readGuides.has(id)||!Array.isArray(chapters))continue;
    openedChapters.set(id,new Set(chapters.filter(n=>Number.isInteger(n)&&n>=0&&n<work.chapters.length)));
  }
  applyVisitFlags(data.flags&&typeof data.flags==='object'?data.flags:{});
  walkTargetId=visitZones.has(data.walkTargetId)?data.walkTargetId:null;avoidDemoStairs=data.avoidDemoStairs===true;
  if([.65,1,1.5].includes(data.walkSpeed)){walkSpeed=data.walkSpeed;$('walkSpeed').value=String(walkSpeed)}
  if(typeof data.tripSaved==='boolean')tripSaved=data.tripSaved;
  const compatibleLayout=data.layoutVersion===VISIT_LAYOUT_VERSION||data.layoutVersion==='2026-11-12'&&data.checkpoint?.zone!=='terrace1880';
  const valid=compatibleLayout&&visitZones.has(data.checkpoint?.atlasId)&&validVisitCheckpoint(data.checkpoint);
  const point=valid?data.checkpoint:null;
  pendingVisitResume={checkpoint:point,guide:data.guide};lastVisitCheckpoint=point;
  $('resumeVisit').hidden=false;$('resumeWhere').textContent=point?`上次停在${walkZoneLabel(point.atlasId)||'馆内'}。看过的作品和行程已保留。`:'浏览记录已保留；旧停留点不可用，请从入口继续。';
  $('continueVisit').hidden=!point;renderVisitStorageStatus();return true;
}
function focusWalkingSurface(){
  if(pendingVisitResume)($('continueVisit').hidden?$('startAtEntrance'):$('continueVisit')).focus();else scene.focus();
}
function finishVisitResume(continueAtCheckpoint){
  if(!pendingVisitResume)return;
  const point=continueAtCheckpoint?pendingVisitResume.checkpoint:null;
  const resume=point&&validVisitCheckpoint(point);
  Object.assign(player,resume?{zone:point.zone,x:point.x,y:point.y,facing:point.facing}:{zone:'groundEntrance',x:180,y:390,facing:'right'});
  keys.clear();liftRide=null;stairWalk=null;cachinBendWalk=null;lastRoom='';lastNearby='';lastWalkedZoneId=null;
  if(!resume){
    window.ORSAY_GUIDE?.stop(true);
    restaurantReturnStage=restaurantReturnStage===3?3:0;modernLifeRouteStage=modernLifeRouteStage===3?3:0;
    emotionPaletteRouteStage=emotionPaletteRouteStage===4?4:0;bartholdiVrRouteStage=bartholdiVrRouteStage===3?3:0;
    westSouthTerraceStage=0;
  }
  pendingVisitResume=null;$('resumeVisit').hidden=true;
  setRoomUI();updateMapPlayer();recordWalkedZone();renderWalkTarget();renderJournal();captureVisitCheckpoint();saveVisitProgress();focusWalkingSurface();
}
function initVisitProgress(){
  let raw=null;
  try{raw=localStorage.getItem(VISIT_STORAGE_KEY)}catch(_){visitStorageAvailable=false}
  if(raw){try{if(raw.length>200000||!restoreVisitProgress(JSON.parse(raw)))throw new Error('Unsupported visit record')}
    catch(_){pendingVisitResume={checkpoint:null};$('resumeVisit').hidden=false;$('continueVisit').hidden=true;$('resumeWhere').textContent='旧浏览记录无法读取。选择从入口继续，开始保存新的记录。'}
  }
  visitReady=true;renderVisitStorageStatus();renderReadingHistory();
  if(!pendingVisitResume){captureVisitCheckpoint();saveVisitProgress()}
  else $('continueVisit').hidden?$('startAtEntrance').focus():$('continueVisit').focus();
}
$('continueVisit').addEventListener('click',()=>finishVisitResume(true));
$('startAtEntrance').addEventListener('click',()=>finishVisitResume(false));
window.addEventListener('pagehide',()=>{captureVisitCheckpoint();saveVisitProgress()});
window.addEventListener('blur',()=>{captureVisitCheckpoint();saveVisitProgress()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){captureVisitCheckpoint();saveVisitProgress()}});

const compactMeta=window.matchMedia?.('(max-width:620px)');
if(compactMeta){const placeMeta=()=>{const meta=document.querySelector('.gallery-meta');if(meta.closest?.('.room-rail'))return;if(compactMeta.matches)scene.parentNode.insertBefore(meta,scene);else if(meta.parentNode!==scene)scene.appendChild(meta)};placeMeta();compactMeta.addEventListener?.('change',placeMeta)}
showDailyAccessNotice();setInterval(showDailyAccessNotice,60000);setRoomUI();updateMapPlayer();initVisitProgress();if(!pendingVisitResume)recordWalkedZone();
requestAnimationFrame(tick);
renderJournal();
function handleOpenDialogKey(e){
  const id=walkOverlays.find(id=>$(id).classList.contains('open'));
  if(!id)return false;
  if(e.key==='Escape'&&id==='viewerShade'&&$('viewerShade').classList.contains('art-only')){
    e.preventDefault();setArtOnly(false);$('artOnly').focus();return true;
  }
  if(e.key==='Escape'){e.preventDefault();({viewerShade:closeViewer,journalShade:closeJournal,atlasShade:closeAtlas,mapShade:closeMuseumMap,collectionShade:()=>window.ORSAY_COLLECTION_UI?.close()})[id]();return true}
  if(e.key==='Tab'){
    const dialog=$(id),nodes=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),a[href],summary,[tabindex]:not([tabindex="-1"])')].filter(node=>node.getClientRects().length&&!node.closest('[hidden]'));
    const first=nodes[0],last=nodes[nodes.length-1],active=document.activeElement;
    if(!first){e.preventDefault();return true}
    if(!dialog.contains(active)||(e.shiftKey&&active===first)||(!e.shiftKey&&active===last)){e.preventDefault();(e.shiftKey?last:first).focus()}
  }
  return true;
}
document.addEventListener('keydown',e=>{
  if(handleOpenDialogKey(e)||nativeControlTarget(e.target)||pendingVisitResume)return;
  const direction=movementKeyMap[e.key];
  if(direction){if(!e.repeat)setMovementInput(`key:${e.code||e.key}`,direction,true);e.preventDefault()}
  if(e.key==='e'||e.key==='E'||e.key===' '){if(!e.repeat)interact();e.preventDefault()}
});
document.addEventListener('keyup',e=>setMovementInput(`key:${e.code||e.key}`,null,false));
document.addEventListener('focusin',e=>{if(nativeControlTarget(e.target))keys.clear()});
window.addEventListener('blur',()=>keys.clear());
document.addEventListener('visibilitychange',()=>{if(document.hidden)keys.clear()});
$('walkSpeed').addEventListener('change',e=>setWalkSpeed(e.target.value));
function chooseTransport(near,action){
  if(!near()||liftRide||stairWalk||cachinBendWalk)return false;
  player.facing='up';const started=action();if(started)focusWalkingSurface();return started;
}
document.querySelectorAll('#liftStops button').forEach(n=>n.addEventListener('click',()=>chooseTransport(nearLift,()=>rideLift(n.dataset.lift))));
document.querySelectorAll('#eLiftStops button').forEach(n=>n.addEventListener('click',()=>chooseTransport(nearELift,()=>rideELift(n.dataset.eLift))));
$('dLiftGo').addEventListener('click',()=>chooseTransport(nearDLift,rideDLift));
$('cLiftGo').addEventListener('click',()=>chooseTransport(nearCLift,rideCLift));
document.querySelectorAll('#stairStops button').forEach(n=>n.addEventListener('click',()=>chooseTransport(nearStair,()=>enterStair(n.dataset.stair))));
document.querySelectorAll('[data-move]').forEach(n=>{
  const direction=n.dataset.move;
  walkPad.bind(n,direction);
  n.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)setMovementInput(`control:${direction}:${e.key}`,direction,true)}});
  n.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();setMovementInput(`control:${direction}:${e.key}`,null,false)}});
});$('mobileInteract').addEventListener('click',interact);$('toggleMiniMap').addEventListener('click',openMuseumMap);
$('walkCompassMap').addEventListener('click',openMuseumMap);
$('closeMuseumMap').addEventListener('click',()=>closeMuseumMap());
$('mapShade').addEventListener('click',e=>{if(e.target===$('mapShade'))closeMuseumMap()});
$('mapBeginWalk').addEventListener('click',()=>closeMuseumMap());
$('switchDetail').addEventListener('click',()=>{
  if(!otherDetails[current?.id]||$('artStage').dataset.imageState!=='ready')return;
  viewingSecond=!viewingSecond;showObservation();setZoom(1.7,observation().x,observation().y);
});
$('artOnly').addEventListener('click',()=>setArtOnly(!$('viewerShade').classList.contains('art-only')));
$('mapScale').addEventListener('click',()=>{
  const expanded=$('mapViewport').classList.toggle('enlarged');
  $('mapScale').textContent=expanded?'查看全图':'放大地图';
  $('mapScale').setAttribute('aria-pressed',String(expanded));
  requestAnimationFrame(centerMuseumMapOnPlayer);
});
$('mapAreaSelect').addEventListener('change',()=>{renderMuseumMapView();$('mapViewport').scrollLeft=0;requestAnimationFrame(centerMuseumMapOnPlayer)});
$('mapLocate').addEventListener('click',()=>{$('mapAreaSelect').value='here';renderMuseumMapView();requestAnimationFrame(centerMuseumMapOnPlayer)});
$('mapSearch').addEventListener('input',renderMapSearch);
$('mapViewport').addEventListener('click',handleMapAction);
$('mapViewport').addEventListener('keydown',e=>{
  if(!e.target.closest?.('[data-map-target]')||!['Enter',' '].includes(e.key))return;
  e.preventDefault();if(!e.repeat)handleMapAction(e);
});
$('mapSearchResults').addEventListener('click',handleMapAction);
$('mapNeighbors').addEventListener('click',handleMapAction);
$('mapOpenItinerary').addEventListener('click',()=>{closeMuseumMap();openJournal()});
$('mapOpenAtlas').addEventListener('click',()=>{closeMuseumMap();openAtlas()});
$('hotspots').addEventListener('click',e=>{const button=e.target.closest('[data-id]');if(!button)return;const work=catalog.find(item=>item.id===button.dataset.id);if(nearWork()?.id===work.id)openViewer(work);else notify(`请先走近《${work.title}》，再按 E 观赏。`)});
$('viewerImage').addEventListener('load',()=>{if($('artStage').dataset.imageState!=='loading')return;$('artStage').dataset.imageState='ready';
  const image=$('viewerImage');
  $('detailProof').style.backgroundImage='url("'+image.src+'")';
  $('detailProof').style.backgroundSize=image.naturalWidth>image.naturalHeight?'auto 300%':'300% auto';
  $('artImageStatus').hidden=true;$('focusNote').textContent=`点击画面上的标记，观察「${current.focus.label}」。`;fitViewerImage();updateZoomControls()});
if(typeof ResizeObserver==='function'){const artworkResize=new ResizeObserver(fitViewerImage);artworkResize.observe($('artStage'))}
else window.addEventListener('resize',fitViewerImage);
$('viewerImage').addEventListener('error',()=>{if($('artStage').dataset.imageState!=='loading')return;const remote=remoteImageUrl(current,1700);if($('viewerImage').src!==remote){$('viewerImage').src=remote;return}$('artStage').dataset.imageState='error';$('artImageStatusText').textContent='图像服务暂时无法加载。讲解仍可阅读，也可以重试或打开原始图像页核对。';$('retryArtImage').hidden=false;$('artImageSource').hidden=false;$('focusNote').textContent='图像暂不可用；细节观察需待图像恢复。';setZoom(1)});
$('retryArtImage').addEventListener('click',()=>{if(!current||$('artStage').dataset.imageState!=='error')return;$('artStage').dataset.imageState='loading';$('artImageStatusText').textContent='正在重新加载作品图像…';$('retryArtImage').hidden=true;$('artImageSource').hidden=true;setZoom(1);$('viewerImage').src=imageUrl(current,1700)});
function selectReadingChapter(index){chapter=index;renderChapter();recordOpenedChapter();$('chapterTitle').scrollIntoView?.({block:'nearest'});$('chapterTitle').focus({preventScroll:true})}
$('deepGuide').addEventListener('toggle',()=>{
  stopVoice();recordOpenedChapter();
  if($('viewerShade').classList.contains('open')&&$('studioPanel').hidden)$('readerPanel').scrollTop=0;
});
document.querySelectorAll('#chapterNav button').forEach(n=>n.addEventListener('click',()=>selectReadingChapter(Number(n.dataset.chapter))));$('nextChapter').addEventListener('click',()=>selectReadingChapter((chapter+1)%3));$('focusPin').addEventListener('click',observeDetail);$('observeDetail').addEventListener('click',observeDetail);$('zoomOut').addEventListener('click',()=>setZoom(zoom-.25));$('zoomIn').addEventListener('click',()=>setZoom(zoom+.25));$('zoomReset').addEventListener('click',()=>setZoom(1));$('closeViewer').addEventListener('click',closeViewer);$('viewerShade').addEventListener('click',e=>{if(e.target===$('viewerShade'))closeViewer()});
$('speak').addEventListener('click',()=>{if(!('speechSynthesis'in window)){notify('当前浏览器不支持朗读；可以直接阅读文字。');return}if(voiceOn){stopVoice();return}const d=current.chapters[chapter],text=$('deepGuide').open?`${current.title}。${d.title}。${d.text}`:`${current.title}。${current.question}。${current.short}`,u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=.92;u.onend=stopVoice;u.onerror=stopVoice;window.speechSynthesis.speak(u);voiceOn=true;$('speak').textContent='■ 停止朗读'});
$('addTrip').addEventListener('click',()=>{tripSaved=!tripSaved;try{localStorage.setItem(orsayStorageKey('orsay-chicago-bedroom'),tripSaved?'1':'0')}catch(_){/* session-only fallback */}$('addTrip').textContent=tripSaved?'✓ 已加入行程单':'＋ 加入跨馆行程';renderJournal();if(typeof requestVisitSave==='function')requestVisitSave();notify(tripSaved?'芝加哥的《卧室》已加入行程单。':'已从行程单移除。')});$('openJournal').addEventListener('click',openJournal);$('closeJournal').addEventListener('click',closeJournal);$('journalShade').addEventListener('click',e=>{if(e.target===$('journalShade'))closeJournal()});
$('openAtlas').addEventListener('click',openAtlas);$('closeAtlas').addEventListener('click',closeAtlas);$('atlasShade').addEventListener('click',e=>{if(e.target===$('atlasShade'))closeAtlas()});$('atlasFloors').addEventListener('click',e=>{const tab=e.target.closest('[data-floor]');if(!tab)return;atlasLevel=tab.dataset.floor;renderAtlas()});
$('atlasList').addEventListener('click',e=>{
  const add=e.target.closest('[data-itinerary-add]');
  if(add){if(addItineraryZone(add.dataset.itineraryAdd)){add.textContent='✓ 已加入行程';add.disabled=true;notify(`${walkZoneLabel(add.dataset.itineraryAdd)}已加入行程单。`)}return}
  const button=e.target.closest('[data-walk-target]');if(button)setWalkTarget(button.dataset.walkTarget);
});
$('openItineraryAtlas').addEventListener('click',()=>{closeJournal();openAtlas()});
$('itineraryList').addEventListener('click',e=>{
  const start=e.target.closest('[data-itinerary-start]');if(start){selectItineraryZone(start.dataset.itineraryStart);return}
  const remove=e.target.closest('[data-itinerary-remove]');if(!remove)return;
  const ids=[...itineraryZoneIds],index=ids.indexOf(remove.dataset.itineraryRemove);
  if(removeItineraryZone(remove.dataset.itineraryRemove)){
    const next=[...itineraryZoneIds][Math.min(index,itineraryZoneIds.size-1)];
    (next?$('itineraryList').querySelector?.(`[data-itinerary-remove="${next}"]`):null)?.focus();
    if(!next)$('openItineraryAtlas').focus();
  }
});
$('toggleAvoidStairs').addEventListener('click',()=>{avoidDemoStairs=!avoidDemoStairs;renderWalkTarget();requestVisitSave()});
$('clearWalkTarget').addEventListener('click',()=>{walkTargetId=null;renderWalkTarget();renderItinerary();renderMapSearch();requestVisitSave();$('mapSearch').focus()});
