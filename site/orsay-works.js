// orsay-catalog.js
// Rechecked all 13 artwork pages on 2026-10-27: 11 list Salle 36; La Nuit étoilée and La Méridienne are currently unexhibited.
// Legacy x and the four-direction stations in orsay.html are interaction coordinates,
// not verified artwork positions. Public artwork pages do not publish wall coordinates.
window.ORSAY_CATALOG = [
  {
    id: 'fritillaries', x: 475, title: '铜瓶中的皇冠贝母', original: 'Fritillaires couronne impériale dans un vase de cuivre', year: '1887',
    file: 'Vincent van Gogh - Imperial Fritillaries in a Copper Vase - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/fritillaires-couronne-imperiale-dans-un-vase-de-cuivre-741',
    question: '为什么一束花，能讲出巴黎的新绘画？',
    short: '先看花的橙红，再看背景里细碎的蓝色笔触。',
    chapters: [
      {title:'让眼睛先做一次混色', text:'花朵不是孤零零的红色：橙、黄与一点绿在花瓣间跳动；背景却由短小的蓝色触点构成。退远一点，颜色在眼中互相加强。靠近看，你又能把一笔笔分开。画家在同一幅画里，让“看见一束花”和“看见颜料怎样工作”同时发生。'},
      {title:'他借来了方法，却没有服从方法', text:'1887 年的梵高住在巴黎，接触到西涅克和新印象派。奥赛指出，点状笔触主要用在这幅画的背景，蓝与橙的互补关系也很明显。但花与铜瓶并没有被统一拆成精确的色点。这不是一幅严格按规则操作的点彩画：他正在测试一种新的颜色语言，然后按自己的需要改写它。'},
      {title:'从印象派走向个人表达', text:'印象派关心光怎样改变眼前景物；新印象派进一步研究并置色彩的视觉效果。梵高在这里学习这些问题，却把颜色对比推向更强烈、更直接的感受。等你走到《意大利女人》，可以比较同样的互补色怎样从花瓶移到人的脸与服装上。'}
    ], focus:{x:53,y:28,label:'花与背景',note:'橙色花瓣和蓝色背景紧贴，颜色在边缘处最有力量。'}
  },
  {
    id: 'italian', x: 650, title: '意大利女人', original: "L'Italienne", year: '1887',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - The Italian Woman - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/litalienne-742',
    question: '不用传统明暗塑造体积，红与绿还能怎样画出一个人？',
    short: '先沿人物轮廓找不对称边框，再看脸上的红绿与衣饰上的蓝橙怎样相碰。',
    chapters: [
      {title:'把人物从背景里找出来', text:'先沿头巾、肩膀与画面边缘走一圈：装饰性边框并不左右对称，单色背景也没有把人物推入一个深远房间。再暂时遮住脸，只看红绿、蓝橙色块怎样划分她的身体；放开遮挡后再看脸部的红与绿怎样让视线停住。奥赛认为模特很可能是阿戈斯蒂娜·塞加托里，曾为多位画家作模特；“很可能”并非确定的身份鉴定。'},
      {title:'巴黎给了他两套工具', text:'馆方将这幅 1887 年肖像放在梵高 1886 年 3 月至 1888 年 2 月的巴黎经历中：他接触新印象派并置互补色的研究，也喜爱日本版画。画里确有版画式的平面背景与不对称边框，红与绿、蓝与橙相互加强；但人物并没有被修拉或西涅克那样规律的点彩分解。近看脸和衣饰，一段段交错的短线仍保持强烈、粗粝的手感。把两种借鉴同时指出来，比简单贴上“点彩”或“日本风”的标签更接近这张画。'},
      {title:'走到花前，比较同一方法的不同用途', text:'在同厅《铜瓶中的皇冠贝母》的数字点停下：那幅 1887 年静物以橙红花朵对蓝色短笔触背景，这张肖像则把互补色放到一张脸与衣饰上。分别指出“颜色在哪两处相碰”和“笔触是否一样规律”，再说它们各让你先注意什么。馆方两件现行逐件页都标 36 厅，却未公布这两幅画的准确墙位；你在 Demo 中走过的距离只是一条学习路径。若觉得人物显得紧张，那是从色彩和笔触作出的解释，不能反推模特的真实心情。'}
    ], focus:{x:47,y:37,label:'脸部色彩',note:'试着只看脸部的红与绿：它们在描述肤色，也在制造情绪。'}
  },
  {
    id: 'self1887', x: 825, title: '自画像：巴黎', original: "Portrait de l'artiste", year: '1887',
    imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/smj1butmf1d68g0.jpg',
    imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-14057',
    imageCredit: '© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-14057',
    question: '画家把自己当模特时，真正研究的是什么？',
    short: '先看脸和背景的笔触：它们都不是被抹平的颜色。',
    chapters: [
      {title:'先把“本人”当作画面', text:'从额头与眼睛向外看：脸不是一块平涂的肤色，短笔触在脸颊、衣领和身后的色面之间换着方向。试着用手指在图像上划出脸的外缘，再找一处它和背景最难分开的地方。这是可以观察的绘画选择；仅凭眼神去猜梵高当天的情绪，无法从画面得到证实。'},
      {title:'1887 年秋天的巴黎实验', text:'奥赛作品页把这幅油画定为 1887 年秋天，尺寸为 44 × 35.5 厘米，并标在 36 厅。页内没有给它附一套心理解释。看完这张脸，走到同厅《意大利女人》与《铜瓶中的皇冠贝母》的数字点：分别找短线怎样组织人物与花卉，颜色怎样使主体从背景中出现。它们并非同一技法的重复练习，而是同一年对笔触、轮廓和色彩关系的不同试验。'},
      {title:'走到两年后的自己', text:'继续在 36 厅步行到 1889 年《自画像》的数字点。先记下这幅较小画面里脸与背景相接的边缘，再看另一幅如何把胸像、蓝绿色与旋转的背景组织在一起。比较的对象是画面如何引导视线，而不是两年间画家心理的病历。馆方确认两件现行作品页均标 36 厅；游戏中两处点位与步行距离没有真实墙位依据。'}
    ], focus:{x:49,y:33,label:'脸与背景',note:'先沿脸的外缘看一圈，再找短笔触如何把人物接到背景。'}
  },
  {
    id: 'eugene', x: 1000, title: '欧仁·博克', original: 'Eugène Boch', year: '1888',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - Eugène Boch - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/eugene-boch-744',
    question: '梵高为什么把朋友从普通室内背景移到一片星空前？',
    short: '先找黄外套与深蓝背景的交界，再数一数人物周围可见的星点。',
    chapters: [
      {title:'先让背景和衣服分开说话', text:'把视线放在黄色短外套与深蓝背景相接的边缘：人物仿佛被这两大片颜色托出。再只看头后方，蓝色并不是普通室内墙面，星点把空间推向想象中的夜空。馆方收录梵高给提奥的信：他原想为一位怀抱理想的艺术家朋友作画，借浓蓝衬出浅色头部。这里可先指出颜色和星点，再说“诗意”是由哪些可见选择产生的。'},
      {title:'一张肖像如何成为“诗人”', text:'馆方记载梵高在 1888 年 6 月中旬认识比利时画家博克，8 月先写下作画设想，约两周后才由博克坐着供他画。梵高称此作《诗人》，还曾给这幅自己认为只是“习作”的画装框。它一度挂在阿尔勒黄房子的卧室里，并出现在梵高博物馆所藏第一版《卧室》的画中。若你去读奥赛同厅的《阿尔勒的卧室》，要记住奥赛藏的是后来较小的复作，不能把第一版画内挂画直接移植到它的墙上。'},
      {title:'走向另一位阿尔勒人', text:'在 36 厅继续寻找《阿尔勒女人》数字点。两幅同作于 1888 年的人物画，各选了怎样的背景来组织人物？博克身后的夜空帮助他成为画家笔下的“诗人”；玛丽·吉努身后的浅黄让黑衣、绿桌和橙色椅子彼此冲撞。博克这幅肖像由模特本人持有至 1941 年，随后通过遗赠进入国家收藏。这个流转记录能说明画与模特的关系，却不能证明他终生都按梵高赋予的“诗人”身份理解自己。馆方现行页标两作在 36 厅，数字点的相对位置不是原作墙位。'}
    ], focus:{x:55,y:24,label:'星空背景',note:'如果遮住星点，肖像的气氛会怎样变化？'}
  },
  {
    id: 'arlesienne', x: 1175, title: '阿尔勒女人', original: "L'Arlésienne", year: '1888',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - The Arlesienne - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/larlesienne-14058',
    question: '经营咖啡馆的玛丽·吉努，怎样同时成为一个具体的人和“阿尔勒女人”的形象？',
    short: '找浅黄背景、黑衣、绿桌和橙色木椅，再看她的脸与双手。',
    chapters: [
      {title:'按画家的颜色清单找她', text:'奥赛收录的梵高书信逐项描述这幅画：浅柠檬黄背景、灰调的脸、黑衣、绿桌和橙色木椅。现在在画里逐一找到它们，再看哪几处边缘最刺眼，哪几处被黑衣压住。她坐得安静，颜色却让形象紧紧占住画面。面对一位真实人物，先描述这些看得见的安排，比直接把姿态翻译成性格或心情更可靠。'},
      {title:'从咖啡馆走进肖像', text:'画中人是玛丽·吉努，经营阿尔勒的 Café de la Gare。馆方记载，梵高初到阿尔勒时曾住在她那里，她也与高更等艺术家接触；这幅画作于 1888 年 11 月初。馆方称梵高用约一小时完成这幅大画，快速的笔触与人物沉思般的坐姿形成张力。时间短不等于没有构思：黄背景、黑衣、绿桌、橙椅都经过强烈取舍；也不能仅凭这些颜色推断她当时的内心。'},
      {title:'从“阿尔勒女人”回到玛丽·吉努', text:'标题把她称为地方形象，馆方档案却给出姓名、职业及她与画家的实际往来。试着分别说出一处让你看见“类型”的线索，以及一处让你记住具体人物的线索；如果无法从画面证明她的性格，就把问题留着。再步行到同厅《欧仁·博克》数字点：那幅画把朋友放到星空前称为“诗人”，这幅画用地方服饰与强烈色块形成“阿尔勒女人”。两件现行作品页都标 36 厅，Demo 的左右数字点只是学习路线，不代表真实墙位或原作相邻。'}
    ], focus:{x:51,y:38,label:'脸和双手',note:'脸与手的亮部被深色衣服围住，视线会反复回到这里。'}
  },
  {
    id: 'night', x: 1350, title: '罗讷河上的星夜', original: 'La Nuit étoilée', year: '1888',
    room: '36', readerOnly: true, locationScope: 'collection', checkedAt: '2026-10-27',
    file: 'Starry Night Over the Rhone.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/la-nuit-etoilee-78696',
    question: '如果夜晚并非黑色，画家该怎样画它？',
    short: '先找岸上的灯，再沿着橙色倒影看进蓝色河水。',
    chapters: [
      {title:'从两种光开始', text:'画面上方，星星散在深蓝天空；靠近地平线的城市灯火则把暖橙色拉进河面。倒影不必像镜子一样复制岸上的灯，它们是把你的目光从远处带到前景的几道竖线。画面下方的两个人，让这片夜景仍有人的尺度。'},
      {title:'他在解决“彩色的夜”', text:'奥赛收录的书信和讲解显示，梵高在 1888 年反复想着夜景的颜色。他没有只用黑与白表示明暗，而是把普鲁士蓝、群青、钴蓝与橙色煤气灯并置。这里可以把画面看成一道绘画难题：既要让你相信这是黑夜，又要让你感到它颜色丰富。'},
      {title:'别和纽约的《星月夜》混为一谈', text:'奥赛这幅作于 1888 年的阿尔勒罗讷河畔；纽约现代艺术博物馆的《星月夜》作于 1889 年。两幅都画星空，却给你完全不同的观看位置与空间感。艺术史不只是“梵高爱画星星”：更重要的是，同一个题目能被重新组织成不同的画面。'}
    ], focus:{x:52,y:64,label:'水面倒影',note:'先沿灯光倒影往下看，再回头看真正的灯；两处形状并不相同。'}
  },
  {
    id: 'bedroom', x: 1525, title: '阿尔勒的卧室', original: 'La Chambre de Van Gogh à Arles', year: '1889',
    file: 'Van Gogh - Vincents Schlafzimmer in Arles2.jpeg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/la-chambre-de-van-gogh-arles-746',
    extraSource: 'https://www.vangoghmuseum.nl/assets/a41553fa-025e-4a8d-9e49-132f267652aa?c=fdacfed0591e798c2daa6b72e18b4abc00da7f192ad37b8aca211e2a0c6ace30',
    question: '透视明明不安稳，为什么梵高说它表达“休息”？',
    short: '看床、两把椅子和地板的斜线；再看这些线被怎样的色块稳住。',
    chapters: [
      {title:'先让不舒服的地方留在眼前', text:'床像向你倾过来，墙和地板也没有按单一消失点整齐后退。若只用“画错了”解释，便错过了画家真正强调的东西：一件件家具被简化为几块强烈而清楚的颜色，房间几乎没有多余物。'},
      {title:'书信与今天的颜色', text:'1888 年画第一版时，梵高写信说想用颜色表达休息与睡眠；奥赛这幅是 1889 年的复作。看床、墙和门窗怎样组成色块，再想紧张的透视为何仍能表达平静。梵高博物馆对第一版的研究发现，今天看似蓝色的墙和门原本偏紫，地面也曾更红。书信与褪色研究帮助我们理解他的意图，却不能直接当成奥赛这幅复作原始色彩的逐项记录。'},
      {title:'复制自己，也是一次重新创作', text:'1888 年阿尔勒的第一版在阿姆斯特丹梵高博物馆。1889 年他又画两版：芝加哥艺术博物馆藏一幅较大的，奥赛藏这幅较小、给家人的版本。把它们并排比较时，颜色和墙上挂画等差别，比“哪幅才是真的”更值得追问。另一版已可加入行程单。'}
    ], focus:{x:56,y:66,label:'床与地板',note:'床的轮廓似乎向前冲；试着看大块颜色怎样让房间重新安定。'}
  },
  {
    id: 'self1889', x: 1700, title: '自画像：圣雷米', original: "Portrait de l'artiste", year: '1889',
    file: 'Self-Portrait (Van Gogh September 1889).jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-747',
    question: '肖像的背景为什么像在和人物一起运动？',
    short: '先看脸与衣服的蓝绿，再看橙色头发和背景笔触。',
    chapters: [
      {title:'眼睛为什么留在画面中心？', text:'梵高把自己裁成胸像，穿外套而非画室工作服，身边没有说明身份的道具。先看脸部较安定的正面姿态，再顺着头发、胡须和背景里起伏的线条走一圈。奥赛特别指出这组静与动的关系：背景不是肖像的空白，而是不断把视线推回脸部的力量。'},
      {title:'互补色与“比照片更深”的肖像', text:'奥赛作品页把蓝绿与青绿色的画面主调，同橙色头发和胡须的互补关系连在一起；也引述梵高给亲友的信，说明他希望肖像触及比摄影式相似更深的东西。先在衣服和背景中找相近的冷色，再看暖色怎样把脸从中托出。“更深”是画家提出的绘画目标，不等于我们能从色彩诊断他作画时的精神状态。'},
      {title:'回望 1887 年：重复的是人，改变的是方法', text:'馆方将梵高十年间四十余幅自画像置于伦勃朗和戈雅的自我观看传统中。走回同厅 1887 年那幅较小的《自画像》数字点，比较两件的裁切、外套与脸部边缘：这幅 1889 年作品以更大的画幅让弯曲背景围住胸像，早作则可从短笔触与脸旁的颜色接合处读起。你能从形式谈变化，不能把两个画面当作两次病情记录；两处数字点不代表原作相邻墙位。'}
    ], focus:{x:66,y:24,label:'弯曲笔触',note:'顺着背景线条绕回脸部，看静止的胸像和运动的线条怎样相遇。'}
  },
  {
    id: 'siesta', x: 1875, title: '午休', original: 'La Méridienne', year: '1889–1890',
    room: '36', readerOnly: true, locationScope: 'collection', checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - The siesta (after Millet) - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/la-meridienne-750',
    question: '把别人的画重画一遍，还是自己的作品吗？',
    short: '两个人躺在麦垛旁；先看土地、麦秆与衣服的颜色和笔触。',
    chapters: [
      {title:'这是一个安静的劳动场面', text:'一男一女在收割间隙躺下，镰刀、鞋与麦束说明休息从劳动里长出来。构图很稳，人物几乎与土地连成一体，但表面并不平静：短笔触沿着麦秆、衣服和地面流动。'},
      {title:'梵高在“翻译”米勒', text:'奥赛的档案把图像链条写得更清楚：米勒为《一天四时》所画的图稿，经雅克-阿德里安·拉维耶的木刻转成黑白版画，梵高再依据版画作画。梵高在给弟弟提奥的信中，把自己的做法比作把黑白明暗翻译成颜色。先遮住画的题名，看蓝紫和金橙怎样把光从印刷的明暗关系中重新组织出来；这一步既保留构图，也创造了不同的观看经验。'},
      {title:'艺术史可以是一连串改写', text:'米勒的乡村劳动题材没有因新画法而消失。梵高保留了人物、麦垛与前景小物的关系，却用蓝紫对金橙的互补色和方向鲜明的笔触改变了画面温度。把两人并排看，别只问“谁更原创”，还可问：同样是劳动间歇，黑白版画的明暗与油画的颜色分别让你感到怎样的时间、重量和休息？这里的回答属于你的观察；“当年观众必然这样感受”则没有证据。'}
    ], focus:{x:56,y:55,label:'人物与麦垛',note:'麦秆与衣服的笔触朝不同方向运动，休息并不等于画面静止。'}
  },
  {
    id: 'church', x: 2050, title: '奥维尔教堂', original: "L'église d'Auvers-sur-Oise, vue du chevet", year: '1890',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - The Church in Auvers-sur-Oise, View from the Chevet - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/leglise-dauvers-sur-oise-vue-du-chevet-755',
    question: '一座石头教堂，为什么会像被两条道路向上推挤？',
    short: '从画面下方的两条路往上看，找墙面、屋顶与深蓝天空交接处的弯曲线。',
    chapters: [
      {title:'沿两条路进入画面', text:'先用手指从画面下沿分别追踪左右两条路。它们没有在教堂前合成一条直路，而是从两侧围住建筑，把视线往上挤。再看墙、窗、屋顶的轮廓：你仍能认出教堂，但石头的边缘不像建筑测绘那样稳定。奥赛说明这座十三世纪教堂有早期哥特式主体和两侧罗曼式礼拜堂；画家保留了可辨的对象，却让线条产生仿佛建筑被地面推动的感觉。'},
      {title:'真实地点与画面力量', text:'梵高在 1890 年 5 月来到奥维尔，馆方记载这幅画作于同年 6 月 4 至 8 日之间，是他唯一专画当地教堂的油画。现在比较三个位置：路的边缘、教堂的墙线，以及它与深蓝天空相接的外轮廓。哪里仍像你对石墙的预期，哪里明显被弯折或加重？“动荡”是由这些造型选择带出的阅读，并不能直接当作画家某一天心理状态的诊断。'},
      {title:'走到另一座结构前再比较', text:'馆方拿稍后莫奈的《鲁昂大教堂》系列作艺术史比较：莫奈反复观察光怎样落在建筑上，梵高在这里更强调对象被重新组织后的形状与力量。馆内这一版可做另一项亲自走到的比较：从 36 厅经 35、34、33 厅走到 32 厅，在莫奈《阿让特伊的桥》数字点找桥墩的直线与水面碎开的倒影，再回想这座教堂弯曲的外轮廓。桥与教堂不是同一题材，也没有证据表明两幅原作当前面对面悬挂；比较的是画家如何处理坚硬结构。后来的野兽派和表现主义可从梵高这些形式选择得到启发，但那是后人回望，不是把他归入尚未出现的流派。'}
    ], focus:{x:48,y:63,label:'两条路与教堂外轮廓',note:'分别追踪左右两条路，再看教堂边缘与深蓝天空怎样相接。'}
  },
  {
    id: 'gachet', x: 2225, title: '加歇医生', original: 'Le Docteur Paul Gachet', year: '1890',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - Dr Paul Gachet - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/le-docteur-paul-gachet-751',
    question: '画像里的毛地黄，怎样把一位医生、一位画家和一段馆藏历史连在一起？',
    short: '先看托着脸的姿态，再找桌上的毛地黄；读完后走到同厅《玫瑰与银莲花》数字点。',
    chapters: [
      {title:'先用身体读，再用花重读', text:'先遮住桌上的花，只看医生以手托颊、上身倚向桌面的姿态；再把花放回视线里。冷色和下沉的身体让画面显得沉郁，毛地黄却给这个姿态增加了另一种解释。奥赛将它的药用属性与抚慰联系起来：它不是“病人诊断”的证据，而是画家放进肖像的一处关于照护的线索。试着比较手、脸和花各占多少画面，你的目光先落在哪里？'},
      {title:'一位医生，也是一位艺术伙伴', text:'馆方记载，加歇是医生，也从事版画，与马奈、莫奈、雷诺阿和塞尚等艺术家交往。梵高从圣雷米来到奥维尔后，经弟弟提奥介绍与他相识。这样的关系不能简化成“医生治疗画家”：两人也通过作品与艺术兴趣相遇。画像中没有画出诊室器械，毛地黄因此承担了提示职业与照护关系的任务；这是一种图像安排，不是对真实相处过程的完整记录。'},
      {title:'走到另一幅画前，追踪作品怎样来到这里', text:'这幅肖像先由加歇本人收藏，后由他的子女保管，1949 年由保罗与玛格丽特·加歇赠给国家。现在从这处数字点步行到同厅《玫瑰与银莲花》：馆方档案记载，提奥把那幅静物赠给年轻的加歇之子，后者在 1954 年将它赠给国家。比较两幅画中的花各在做什么：肖像里的毛地黄是人物身份的线索，静物中的玫瑰与银莲花是画面主体；它们不是同一束花，也没有证据表明静物是为医生而画。两件作品的现行馆方页均标 36 厅，但这里的数字点间距和朝向不代表实物墙位。肖像的“忧郁”是视觉阅读，不能从画推断医生或画家的具体医学状态。'}
    ], focus:{x:72,y:76,label:'毛地黄',note:'这株小花把观看从人物表情引到医生的身份和照护关系。'}
  },
  {
    id: 'cottages', x: 2400, title: '奥维尔的茅草屋', original: 'Chaumes de Cordeville à Auvers-sur-Oise', year: '1890',
    checkedAt: '2026-10-27',
    file: 'Vincent van Gogh - Thatched Cottages at Cordeville - Google Art Project.jpg',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/chaumes-de-cordeville-auvers-sur-oise-754',
    question: '梵高怎样让茅草屋、树枝和云像受同一股力量推动？',
    short: '沿屋顶、树枝和云各画一条想象的曲线，再看厚涂颜料怎样接上这些方向。',
    chapters: [
      {title:'先追踪四种轮廓', text:'从左到右追踪屋顶的起伏，再分别找树枝的盘旋、云的弧线和地面边缘。它们原本属于不同物体，却被梵高画成彼此呼应的曲线。馆方指出，旧照片里的奥维尔屋舍比画面平静得多；可辨认的村屋仍在，但它们的形体已被重新组织。先把这种差异归到画面线条，别把作品当作一次真实地震的记录。'},
      {title:'油画的厚度也在改变风景', text:'1890 年 5 月梵高离开普罗旺斯到奥维尔，6 月 10 日给提奥的信中提到正在画“绿荫中的房屋”习作。馆方据此介绍这一创作阶段，却没有把信里两幅习作逐一等同于眼前这张。近看画面，颜料被厚厚堆起，又被笔触犁出沟槽；屋顶、枝叶与云不只靠轮廓相似，也靠颜料运动的方向连成一体。问自己：如果只留下题材名称“茅草屋”，会漏掉多少实际可见的绘画工作？'},
      {title:'再走到教堂，比较两种建筑', text:'从本数字点走到同厅《奥维尔教堂》前，先分别找两幅画中仍可辨认的建筑轮廓，再看屋顶与教堂外沿在哪些地方被弯曲线推动。茅草屋让树、云和房屋互相卷入；教堂则让两条道路与深蓝天空挤压石造结构。两件馆方逐件页都标 36 厅，具体墙位没有公开，数字点间距不代表真实陈列。馆方用“火山”“地震”描述茅草屋的视觉力量，那是比喻；画面无法证明画家作画当天的心理状态。'}
    ], focus:{x:54,y:39,label:'屋顶和云',note:'屋顶曲线与云层互相呼应，让静止建筑也像在运动。'}
  },
  {
    id: 'roses', x: 2575, title: '玫瑰与银莲花', original: 'Roses et anémones', year: '1890',
    imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hwb1buttzchs39c.jpg',
    imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/roses-et-anemones-753',
    imageCredit: '© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean',
    source: 'https://www.musee-orsay.fr/fr/oeuvres/roses-et-anemones-753',
    checkedAt: '2026-10-21',
    question: '为什么一幅花卉静物，也能告诉我们作品怎样进入博物馆？',
    short: '先观察花与画面边缘的关系，再读作品如何经加歇家族进入公共收藏。馆方现行作品页标 36 厅；图像卡的位置不是墙位。',
    chapters: [
      {title:'先把花看成一幅画', text:'这幅近方形的布面油画作于 1890 年奥维尔时期。先辨认玫瑰与银莲花，再观察花、叶和画面四边如何分配空间。花是题材，画面的取舍、笔触和色块才让这束花成为梵高自己的静物；没有现场测绘，就不要从数字卡片推断它挂在 36 厅哪面墙。'},
      {title:'一束花的另一条线索', text:'馆方逐件档案记载，作品先到梵高弟弟提奥手里；随后提奥把它赠给年轻的保罗·加歇，以感谢他在梵高受伤之夜守在画家身旁。1954 年，加歇之子把画赠给国家。这里讲的是馆方记录的流传链，不是说画中的花专为加歇而画。'},
      {title:'走到邻厅，再换一个问题', text:'奥赛当前逐件页将这幅画标在 36 厅，将莫里索《绣球花》标在 37 厅。走过去看另一位画家怎样处理花与人物，再比较静物和肖像各自让你先注意什么。2024 年馆方文章曾把 37 厅介绍为加歇收藏展室；两件现行作品页的厅号才是本次数字学习路线依据，具体墙位与相对距离仍未知。'}
    ], focus:{x:51,y:51,label:'花与画幅边缘',note:'先找玫瑰和银莲花，再看哪一部分把你的目光带到画面边缘。'}
  }
];
for (const note of window.ORSAY_CATALOG) note.checkedAt ||= '2026-10-19';

;
// orsay-room28.js
// The 2026 visitor guide names room 28 Salon de l'Horloge; the museum catalogue
// places this painting there. Its wall and the clock geometry are not surveyed.
window.ORSAY_ROOM28_NOTE = {
  id:'gervex1885jury',room:'28',readerOnly:true,checkedAt:'2026-10-21',
  artist:'亨利·热尔韦',title:'绘画评审会议',original:'Une séance du jury de peinture',year:'1885 年前',
  file:'Henri Gervex - A Session of the Painting Jury - Google Art Project.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/une-seance-du-jury-de-peinture-9137',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/coquelicots-1010',extraSourceLabel:'29 厅《罂粟花》档案 ↗',
  question:'从一场沙龙评审走到一场独立展览，美术史会怎样改变？',
  short:'先看画中的评审怎样围住作品；读完后走向 29 厅，再比较《罂粟花》曾在哪里面对公众。',
  chapters:[
    {title:'先退一步，看一幅画如何安排选择',text:'这幅油画高 3 米、宽约 4.2 米；手机里的复制图会把这种压迫性的尺度缩小。评审围在候选画前，背后还有一排排等待被看的作品。目光可以先落在人物聚集处，再移向那些尚无人注视的画：同处一室的作品，并没有得到同样的注意。作品表现的是十九世纪巴黎沙龙的评审场景，不是奥赛博物馆的工作现场。'},
    {title:'展览制度也是作品命运的一部分',text:'奥赛档案给出这幅画的另一标题，指向巴黎艺术家沙龙的评审会议；它自己后来也参加了 1885 年的沙龙。画家把“谁有资格被展出”画成了题材，让评审者也成为被观看的人。这里可以提出一个问题：观众以为自己只是在选择喜欢的画时，有多少作品其实已经被前一道展览程序筛选过？这是从画面提出的制度问题，不是说我们知道图中每幅待审作品的结局。'},
    {title:'走进 29 厅，换一条作品面对公众的路线',text:'馆方现行档案把这幅画标在五层钟厅；具体墙位没有公开。现在沿 Demo 通道走向 29 厅的莫奈《罂粟花》数字观看点。奥赛作品页记载，《罂粟花》在 1874 年的首届印象派展上展出，地点是摄影师纳达尔的旧工作室；热尔韦的《评审会议》则参加过 1885 年沙龙。比较的是两种让公众看到作品的展览路径，并非断言画中这组评审曾审过莫奈的画。走过一扇门，想一想改变绘画的不只有笔触，还有艺术家怎样找到观众。'}
  ],focus:{x:43,y:50,label:'画前聚集的评审',note:'先找谁正在看作品、谁在交谈，再留意后方还有多少等待审议的画。'}
};

// The museum confirms a facade clock in this named hall; the player's viewing
// coordinate and the illustration are interpretive, not a wall survey.
window.ORSAY_ROOM28_CLOCK_NOTE = {
  id:'room28ClockArchitecture',room:'28',readerOnly:true,locationScope:'clockHallArchitecture',checkedAt:'2026-10-28',
  artist:'奥赛博物馆 · 建筑导览',title:'钟厅的两种时间',original:'Salon de l’Horloge',year:'车站 1900 年启用；钟厅今在五层',
  imageUrl:'orsay-room28-clock.svg',imagePage:'orsay-room28-clock.svg',
  imageCredit:'原创空间关系示意图；不是 28 厅的实测立面或当季照片',
  source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/barbara-chase-riboud-quand-un-noeud-est-denoue-un-dieu-est-libere',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',extraSourceLabel:'馆方建筑史 ↗',
  question:'在这间厅里，一面旧车站的钟和一幅画各怎样组织人的观看？',
  short:'先面向钟窗，再走向热尔韦的评审画。钟把旧车站留在视线里；画让你追问谁决定作品能被看见。',
  chapters:[
    {title:'先找钟，再辨认它属于哪一层历史',text:'馆方把这里称作五层钟厅，并在 2024 年展讯中明确说，展厅面向博物馆立面两座大钟之一。奥赛的建筑最初是 1900 年启用的车站；今天你在馆内看钟，看到的是车站构件留在博物馆空间中的痕迹。请先站在像素钟窗前，再想象自己离开这一房间时还会如何辨认它。图中钟面、墙体、门洞和人的距离都是关系示意，不能当作现场测绘。'},
    {title:'时间也可以成为策展材料',text:'馆方 2024 年曾把芭芭拉·蔡斯－里布的五件雕塑安排在钟厅、面对立面大钟，并把“时间”作为解读线索。这只能证明那一年的展览如何利用这间房，不能推断 2026 年仍有这些雕塑。回到眼前的钟：它原本服务旅客看时间，现在还让参观者感到旧车站与美术馆重叠。这个从用途到观看方式的转变，是根据建筑史和展讯提出的解释。'},
    {title:'再走向那幅评审画',text:'热尔韦《绘画评审会议》的馆方现行作品页把它定位在钟厅，但没有公布墙位。沿场景走到另一处数字导览点，观察画里哪些人正决定画作被展示的机会。钟提示观众“何时来到”；评审场景追问“哪些作品有机会来到观众面前”。这是把建筑和画面并读的一种问题意识，不是说两者在现实中按本 Demo 的方向相对摆放。读完再沿示意通道走向 29 厅，比较莫奈当年的另一种展览路径。'}
  ],focus:{x:50,y:50,label:'钟与人的尺度',note:'先在像素场景里找钟窗，再看这张关系示意图。图形只帮助提出观察问题，不记录真实墙位。'}
};

;
// orsay-room29.js
// Museum room assignment checked 2026-10-27; the scene image and wall position are schematic.
window.ORSAY_ROOM29_NOTE = {
  id:'monet1873poppies',room:'29',readerOnly:true,checkedAt:'2026-10-27',
  artist:'克洛德·莫奈',title:'罂粟花',original:'Coquelicots',year:'1873',file:'Claude Monet 037.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/coquelicots-1010',
  question:'为什么红色花点和两组行人让目光沿山坡移动？',
  short:'沿红色花点从前景看到山坡深处，再找出两组走在花田里的人。',
  chapters:[
    {title:'沿一条斜线走进花田',text:'先把前景撑伞的女人和孩子连成一点，再把坡上另一组母子连进来：两组人物排出的斜线带着目光深入画面。接着只看红色花点，比较前景放大的色斑与坡上更细碎的点。奥赛认为人物也服务于这条构图斜线；你感到“正在散步”，同时也是莫奈让眼睛在平面上行走的结果。前景人物很可能是卡米耶和儿子让，但馆方保留了不确定语气。'},
    {title:'近看色斑，退后看草坡',text:'奥赛指出莫奈在这里弱化轮廓，让红色罂粟与蓝绿色草地形成两块不同的色域。试着靠近复制图只看几枚前景花：它们大得不像植物学图鉴中的花；再退后一步，看这些红斑如何一起唤起花田的视觉印象。画面给人的风动感可以由疏密、边缘和笔触来解释，却不能证明作画时真实的风速或某一瞬天气。'},
    {title:'这张花田怎样进入印象派的历史',text:'莫奈在 1871 年回到法国后住在阿让特伊，1873 年画出《罂粟花》，次年把它带到纳达尔旧摄影工作室举行的第一次印象派展览。馆方现行作品页把原作标在五层 29 厅；沿游戏中的厅口步行至 30 厅，再看《阿让特伊的河湾》，比较一条斜坡与一片水面怎样各自安排人、光和郊区活动。两个数字图像点的间距与原作墙位均为示意。'}
  ],focus:{x:35,y:65,label:'由近至远的红色花点',note:'比较前景与远处花点的大小、间距，再看两组人物如何连成斜线。'}
};
window.ORSAY_ROOM29_SECOND_NOTE = {
  id:'monetMagpie1869',room:'29',readerOnly:true,checkedAt:'2026-10-21',
  artist:'克洛德·莫奈',title:'喜鹊',original:'La Pie',year:'1868–1869',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lqz1cjx9kjx5ejk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-pie-715',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-pie-715',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-10-09/monet-ce-que-lon-ne-voit-pas',extraSourceLabel:'馆方技术研究 ↗',
  restorationSource:'https://www.musee-orsay.fr/fr/magazine/2026-09-25/secrets-dune-restauration-la-pie-chef-doeuvre-de-claude-monet',
  question:'一片看似瞬间捕捉的雪景，究竟经过了多少选择？',
  short:'馆方现行档案标五层 29 厅。先找栅栏上的小鸟，再看阳光和阴影怎样让“白雪”出现颜色；数字点并非真实墙位。',
  chapters:[
    {title:'先观察雪，不急着说它是白色',text:'小鸟站在栅栏上，周围大片积雪却有冷暖变化。先从阳光照到的地方看到阴影里，找出蓝、紫、黄等色调如何让雪有体积。奥赛说明这幅画于 1868–1869 年冬天在埃特勒塔附近完成；它在印象派首次展览前约五年便尝试用光与色表现短暂的天气。'},
    {title:'画面下面还有另一种安排',text:'奥赛与法国博物馆研究修复中心的技术研究发现：莫奈起初设想了一排房屋，后来遮掉左侧房屋，以栅栏与栅栏上的喜鹊取代。材料截面分析还显示，发亮的雪由多种有色颜料构成。2025 年的修复则清理了旧清漆、旧补绘和残留物，处理缺损并检查画布边缘。前者是画家成画时的选择，后者是后人保护原作的工作；都不能只凭屏幕复制图辨认。'},
    {title:'走到花田再比较',text:'在 29 厅另一处数字点看《罂粟花》：花点和行走的人似乎来得轻快，雪地也像一瞬间安静下来。比较两幅画如何用稀疏的小元素引导视线，再问哪些效果来自艺术家的安排。《喜鹊》的隐藏房屋有技术检查为证；不要由此推断《罂粟花》也有相同的底层修改。馆方只确认两作均在 29 厅，未公开它们在真实房间的相对墙位。'}
  ],focus:{x:51,y:44,label:'栅栏上的喜鹊与雪影',note:'先找到画面里很小的喜鹊，再沿栅栏比较日照处与阴影处的雪色。隐藏房屋须借技术图像核对。'}
};
window.ORSAY_ROOM29_GARDEN_NOTE = {
  id:'monetGardenWomen1866',room:'29',readerOnly:true,checkedAt:'2026-10-21',
  artist:'克洛德·莫奈',title:'花园中的女人们',original:'Femmes au jardin',year:'约 1866',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lbv1cguzv74kf8g.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-807',
  source:'https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-807',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-10-09/monet-ce-que-lon-ne-voit-pas',extraSourceLabel:'馆方技术研究 ↗',
  question:'一幅两米半高的户外画，怎样始终在同一个视点下完成？',
  short:'馆方现行档案标五层 29 厅。先沿树叶间的光斑寻找人物，再想画家为了保持视点怎样移动整张画布；左侧数字点不是原作展位。',
  chapters:[
    {title:'让光穿过人群',text:'画上四位女子各自处于不同的光照中，树叶把阳光切成一片片亮斑。先辨认坐着与站着的人，再看衣料上的亮暗怎样把她们放进同一片空气。馆方说明莫奈关心的是让人物融入风景，而不是把风景当成肖像背景。'},
    {title:'大画幅也要在户外画',text:'馆方记载画布高 255 厘米。为了在花园里始终能够处理上方，同时保持观察位置，莫奈在地里挖沟，借滑轮把画布上下移动。这与“随手记下一刻”的想象不同：作品尺寸、身体高度和工作方法共同决定了画面。Demo 中图像的大小完全不能反映原作尺度。'},
    {title:'技术图像揭出修改',text:'馆方公布的 X 光检查显示，坐着人物的脸部和伞经过位置调整；最左边穿条纹裙的人物则较晚加入。它们是成画背后的制作证据，不能仅凭眼前的彩色复制图看见。走回《喜鹊》数字点：两幅画都经历调整，但一幅解决人物与树荫，另一幅重组雪地中的房屋、栅栏与小鸟。两作虽同标 29 厅，真实相对墙位未经公布。'}
  ],focus:{x:45,y:45,label:'树荫里的人与光斑',note:'先看坐着的人和她身边的伞，再顺着亮斑找另外三人；X 光所见须用馆方研究核对。'}
};

;
// orsay-room30.js
// Museum room assignment checked 2026-10-20; the scene image and wall position are schematic.
window.ORSAY_ROOM30_NOTE = {
  id:'monet1872basin',room:'30',readerOnly:true,checkedAt:'2026-10-20',
  artist:'克洛德·莫奈',title:'阿让特伊的河湾',original:"Le Bassin d'Argenteuil",year:'约 1872',file:"Claude Monet - Bassin d'Argenteuil - Google Art Project.jpg",
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-bassin-dargenteuil-1092',
  question:'画家画风景时，能改变一座真实桥梁吗？',
  short:'先沿左岸树影走到远桥，再折回右侧浴场浮桥：这幅河景怎样让人相信自己到了阿让特伊？',
  chapters:[
    {title:'先走进画中的河岸',text:'把目光放在左边：树影一段一段落在散步道上，把视线领向远方公路桥与桥头收费亭。然后折回右前方，找浴场的浮桥和洗衣设施。散步、过桥、沐浴与洗衣共用一条河；这不是只有树木和天空的“纯自然”风景。试着指出画里哪种活动最容易被明亮水面和大片天空遮住。'},
    {title:'数桥拱，再追问“真实”',text:'先不看解说，数数远桥的桥拱，再想桥头小亭为何在画面中这么醒目。馆方据研究指出：真实公路桥有七拱，画中只有五拱；收费亭也被莫奈抬高。画面因此仍可指认阿让特伊，却不是现场测绘图。这里的关键问题是：画家保留了哪些地点线索，又为了观看节奏改动了哪些比例？这比简单说“印象派画得不准确”更接近这幅画的选择。'},
    {title:'让脚步成为比较的方法',text:'莫奈从 1871 年底至 1878 年住在阿让特伊，反复处理塞纳河与船只。先在本厅另一处数字点看约 1874 年的《帆船比赛》：当船成为主角，岸、天空与水还各占多少画幅？再走过 31 厅，到 32 厅看 1874 年《阿让特伊的桥》。馆方指出那里的船和桥轮廓较稳，近处水面流动，稍远倒影则被碎笔触打散。三幅画中的“同一地点”不是同一张照片；请带着桥、船和笔触这三条线索走完这段路。'}
  ],focus:{x:72,y:43,label:'远处的桥拱',note:'数一数画中的桥拱；馆方说明指出现实桥梁有七拱，画中只有五拱。'}
};

window.ORSAY_ROOM30_REGATTA_NOTE = {
  id:'monetArgenteuilRegatta1874',room:'30',readerOnly:true,checkedAt:'2026-10-23',
  artist:'克洛德·莫奈',title:'阿让特伊的帆船比赛',original:'Les Barques. Régates à Argenteuil',year:'约 1874',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nfd1butmzpysaow.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/les-barques-regates-argenteuil-1099',
  source:'https://www.musee-orsay.fr/fr/oeuvres/les-barques-regates-argenteuil-1099',
  question:'同一条塞纳河，为什么这次要看船，而不是看桥？',
  short:'馆方逐件页标五层 30 厅。先找帆船，再看船、水面和岸边怎样分占画幅；此处图像台不是原作墙位。',
  chapters:[
    {title:'先把视线交给船',text:'馆方将画中地点记为阿让特伊，主题索引列出帆船、河水、岸边与房屋。先找每条船的位置，再比较它们在画面里占据多少空间：画面让你注意的是一项河上活动，还是可以辨认的一段地形？这是观察问题，不需要把画当作比赛现场的摄影记录。'},
    {title:'同一地点，可以换一个问题',text:'这幅约 1874 年的油画横幅约 105 厘米宽。走到同厅《阿让特伊的河湾》数字点，那里要数远处的桥拱，并看莫奈如何调整桥与收费亭；在这里，把注意力移向帆船比赛、河面与岸边。两幅画同写阿让特伊，却没有义务交出同一张地形图。'},
    {title:'从休闲风景走进收藏史',text:'馆方档案记载，《帆船比赛》曾入伊萨克·德·卡蒙多收藏，1911 年作为遗赠进入国家馆藏。画里的现代休闲活动与作品后来进入公共博物馆，是两个不同的历史过程。回头比较同厅两幅河景：先说出自己在画面里确实看到了什么，再用作品档案核对年代、地点和收藏路径。两件作品都标 30 厅，馆方未公布它们的相对墙位。'}
  ],focus:{x:48,y:50,label:'帆船与河面',note:'先数可辨认的船，再沿水面和岸边看它们如何占据画幅；不要把画面读成地形测绘。'}
};

;
// orsay-room31.js
// Museum room assignments checked through 2026-10-28; scene image positions are schematic.
window.ORSAY_ROOM31_NOTE = {
  id:'degas1876cafe',room:'31',readerOnly:true,checkedAt:'2026-10-27',
  artist:'埃德加·德加',title:'咖啡馆里',original:'Dans un café (L’Absinthe)',year:'1875–1876',file:'Edgar Degas - Absinthe.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/dans-un-cafe-1147',
  question:'如果这不是现场抓拍，德加怎样让你相信自己坐在邻桌？',
  short:'从前景空桌、被截断的烟斗和手，一直看到两人背后的镜中影子。',
  chapters:[
    {title:'先占座，再看人',text:'先不要急着判断两人的心情。沿着画面下方一张张桌面的边缘，把视线送到偏右的两人身上：近处的空白使你像是坐在邻桌，而不是站在他们正前方。男人的烟斗和手被画框切断，画外仿佛还有未见的空间。再比较两人的目光方向：身体相邻却没有互看。“孤独”是我们由这些可见安排推得的感受，不是他们留下的自述。'},
    {title:'抓拍感怎样被制造',text:'馆方指出，画的是皮加勒广场的“新雅典”咖啡馆，但作品在画室完成，并非德加碰巧记录的一瞬。偏移中心、留下大块空位、截断烟斗和手，都与日本版画启发的取景方式有关。请再找背后大镜子里的两道剪影：它看似把空间向后打开，也让人物显得更难交流。试着遮住前景桌面或镜中影子再看一次，画面的失衡感是否改变？这里的“真实”来自组织观看的手法。'},
    {title:'一杯酒能说明什么',text:'馆方说这幅画可以被看作对苦艾酒危害的批评，也把它与后来左拉的《小酒店》相联系；“可以”并不等于画面证明了两位模特酗酒。女子是演员 Ellen Andrée，男子是画家兼版画家 Marcellin Desboutin。作品损及他们名誉后，德加还公开澄清两人并非酒徒。带着这个区别继续步行：在 30 厅莫奈的河岸与 32 厅的桥前，同样问“画家把我放在哪里”。莫奈把视线引向室外水面，德加把邻桌的空白推到你面前；这条比较来自你实际走过的三个数字导览点，不表示三幅原作的墙位已核实。'}
  ],focus:{x:33,y:73,label:'前景的空桌面',note:'先沿桌沿找你的“邻桌座位”，再追到偏右的人物、被截断的烟斗和镜中影子。'}
};

window.ORSAY_ROOM31_DANCE_NOTE = {
  id:'degasDanceClass1873',room:'31',readerOnly:true,checkedAt:'2026-10-27',
  artist:'埃德加·德加',title:'舞蹈课',original:'La Classe de danse',year:'1873–1876',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bro1butnusxkleo.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-classe-de-danse-1151',
  imageCredit:'© Musée d’Orsay, Dist. GrandPalaisRmn / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-classe-de-danse-1151',
  question:'课快结束时，为什么画面里没有一位舞者站在“完美姿势”里？',
  short:'从前景系绿腰带的女孩看起，顺着地板斜线找到拄杖的老师，再看身后各自休息的人。',
  chapters:[
    {title:'先看等待的身体',text:'前景的女孩背对你站着，脚尖朝外，绿腰带从白裙上垂下来；左边有人整理衣服，远处有人伸展或坐下。德加画的不是舞台谢幕，而是一堂课结束时各人暂时放松的片刻。先数一数有多少人的注意力真的落在老师身上：分散的视线与动作，让训练的日常比一场整齐的表演更可见。'},
    {title:'地板把你带进后台',text:'沿地板接缝向画面深处走，视线会经过朱尔·佩罗和他的手杖，进入门洞与更远的室内。略高、偏斜的观看角度让你像是在教室一角观察，而不是坐在剧院正中的观众席。馆方指出这里取材于旧勒佩勒蒂耶歌剧院，并提到地板洒水以减少滑倒；那是具体的训练环境，不能误认成今天的加尼叶歌剧院。画面中的动作看似偶然，空间透视却经过精心组织。'},
    {title:'现代生活里的“劳动”',text:'舞裙很轻，站立、重复动作与等待却是工作。德加常到歌剧院看演出，也进入后台观察；馆方把这类舞蹈课视为他长期研究的主题。请走到本厅《咖啡馆里》的数字图像台：那里也用偏斜取景让你成为近距离旁观者，但空桌把人与人隔开；这里的地板把你引向一群正在训练的人。两画都不能当作未经安排的照片，也不能由姿态直接断定人物内心。比较的是画家如何组织观看，而非两作真实挂位。'}
  ],focus:{x:51,y:62,label:'佩罗的手杖与地板斜线',note:'从前景绿腰带的女孩出发，沿地板线走向拄杖者；再回头看各人的姿势。'}
};

window.ORSAY_ROOM31_BOAT_NOTE = {
  id:'caillebotteBoat1877',room:'31',readerOnly:true,checkedAt:'2026-10-28',
  artist:'古斯塔夫·卡耶博特',title:'划船',original:'Partie de bateau',year:'约 1877–1878',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ypl1bw0iiu3dfq8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/partie-de-bateau-265643',
  imageCredit:'© RMN-Grand Palais (musée d’Orsay) / Franck Raux',
  source:'https://www.musee-orsay.fr/fr/oeuvres/partie-de-bateau-265643',
  question:'为什么你仿佛也坐在这条船上，却仍和划船者保持距离？',
  short:'先看船沿和划桨的身体，再追随他的目光：近在同一条船上，也不等于彼此相识。',
  chapters:[
    {title:'坐进画里',text:'先从画面下方的船沿看起，想象自己的身体要放在哪里，才会这样正面看见划船者。馆方把这种取景称为让观众仿佛进入船中的方式。男人面对我们，目光却偏向一边；请用船沿、双臂与视线三个可见细节，说出画面怎样同时制造接近与距离。不要把自己代入成确有其人的同船乘客：这是画家安排的观看位置。'},
    {title:'河上休闲，也是一个阶层的世界',text:'馆方确认地点是卡耶博特家族在巴黎东南郊的耶尔河畔。划船是当时城市中产阶层的新式休闲；这位男子的身份并不确定。蓝色调与较松的笔触让河面、空气和动作成为画面的一部分，但人物并未化成风景。再到同厅德加《咖啡馆里》的数字点：两幅都让你像在现场，前者仿佛同船，后者仿佛邻桌；各自用了什么画面边缘来给你留位置？'},
    {title:'“像照片”为什么会惹争议',text:'卡耶博特把这幅画送到 1879 年第四届印象派展。馆方记载，日常题材与大胆取景令一些评论者不安；左拉甚至用“现实的照片”批评它。这个说法是当时对绘画价值的争论，不等于作品是一张快照。再回到船沿和划船者的姿势：画家先决定你从哪里看，才让这一刻显得直接。作品 2022 年进入国家收藏，馆方 2026 年 10 月 21 日更新的页面标五层 31 厅；本数字图像台的位置与当日原作墙位仍待核实。'}
  ],focus:{x:48,y:66,label:'船沿与划船者的双臂',note:'从船沿推想观看者的站位，再比较人物的身体方向和目光方向。'}
};

;
// orsay-room32.js
// Checked on 2026-10-20: the current Musée d'Orsay page lists this work in room 32.
// The scene image is a reproduction; its wall position remains unverified.
window.ORSAY_ROOM32_NOTE = {
  id: 'monet1874bridge', room: '32', readerOnly: true, checkedAt: '2026-10-20',
  artist: '克洛德·莫奈', title: '阿让特伊的桥', original: "Le Pont d'Argenteuil", year: '1874',
  file: "Le Pont d'Argenteuil - Claude Monet.jpg",
  source: 'https://www.musee-orsay.fr/fr/oeuvres/le-pont-dargenteuil-1297',
  question: '一座桥为什么同时是坚固的结构和流动的光？',
  short: '先看桥墩、船桅，再看它们在河面上如何变成颤动的颜色。',
  chapters: [
    {title:'桥把画面分成几层', text:'桥梁横过河面，前景的帆船停在水上。桥墩、船身和桅杆有明确的结构，视线顺着它们走向对岸。再回到水面：同样的形状在倒影中不再那么稳定。'},
    {title:'坚硬与流动的笔触', text:'奥赛的作品说明把这幅画的做法分成几种：建筑和船的轮廓较坚定，前景水面较平顺，倒影则由碎开的笔触构成。橙色与蓝色的相邻也加强了亮度。莫奈没有简单地把整幅画涂得“模糊”；他根据所画对象的质地改变笔触。'},
    {title:'1874 年的现代景观', text:'1874 年是第一次印象派群展的年份。奥赛指出莫奈当年多次画阿让特伊的公路桥和铁路桥。河流、休闲帆船与工程建筑同时出现，现代生活成为值得反复观察的主题。离开 32 厅、走过当期陈列的 33 厅，再到 34 厅看 1886 年《撑伞的女人》：莫奈怎样从水上的反光，转而研究包围人物的风与光？'}
  ],
  focus:{x:51,y:64,label:'桥墩在水中的倒影',note:'比较桥墩的直线与水面碎开的色块；它们用了相同的边缘吗？'}
};

// The current artwork record says room 32; the museum's 2025 climate booklet used room 42.
// The 2022 Commons photograph is a digital reproduction, not evidence of a 2026 wall position.
window.ORSAY_ROOM32_SECOND_NOTE = {
  id: 'guillauminValhubert1880', room: '32', readerOnly: true, checkedAt: '2026-10-20',
  artist: '阿尔芒·吉约曼', title: '瓦尔于贝尔广场', original: 'La Place Valhubert', year: '约 1880',
  file: 'La Place Valhubert by Armand Guillaumin (52254980742).jpg',
  imageCredit: '作品照片：Wikimedia Commons / Chodhound，CC BY-SA 2.0；画作本身为公有领域。',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/la-place-valhubert-1304',
  extraSource: 'https://www.musee-orsay.fr/fr/magazine/2025-03-10/parcours-100-oeuvres-qui-racontent-le-climat',
  extraSourceLabel: '馆方 2025 年气候专题 ↗',
  question: '城市里的雪，为什么既是天气记录，也是绘画的选择？',
  short: '先找被雪改变的街道、桥与人，再看画家如何用色彩让寒冷可见。',
  chapters: [
    {title:'先分清城市与天气', text:'作品描绘巴黎的瓦尔于贝尔广场。馆方索引列出塞纳河、桥、驳船、行人、树木、雪和公共马车：这不是无人荒野，而是仍在运转的城市。看白雪如何遮住道路，又让桥和树的轮廓更容易被辨认。'},
    {title:'画家选择了一个严冬时刻', text:'馆方将作品定为约 1880 年，并在 2025 年气候专题中联系 1879—1880 年严寒多雪的冬天。画面能证明画家选择了雪景，却不能单凭一幅画测出当天温度。比较雪地、河面和天空：哪里仍有颜色变化，而不只是白色？'},
    {title:'与莫奈一起看现代风景', text:'同厅的莫奈《阿让特伊的桥》把桥、船与水面倒影放进一幅现代风景。走到另一处资料点，比较两位画家如何处理河流上的交通：莫奈追随反光，吉约曼把城市活动置于严寒之中。两作现在都被馆方标在 32 厅，但画位和相对方向尚未核实；2025 年专题路线把吉约曼作品列在 42 厅，不能沿用为本季位置。'}
  ],
  focus:{x:50,y:55,label:'雪地与桥的边界',note:'指认雪、道路与河面各自的边界；哪些轮廓最明确？'}
};

// The 2026-10-21 museum record places the work in room 32 and lists the current
// Monet exhibition. The digital stand is a learning cue, not its wall position.
window.ORSAY_ROOM32_THIRD_NOTE = {
  id:'monetCamilleDeathbed1879',room:'32',readerOnly:true,checkedAt:'2026-10-24',
  artist:'克洛德·莫奈',title:'《卡米耶临终》',original:'Camille sur son lit de mort',year:'1879',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fgw1butpltoxxq8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/camille-sur-son-lit-de-mort-1291',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt；馆方现行档案标五层 32 厅，画面站位为数字示意。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/camille-sur-son-lit-de-mort-1291',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/le-dernier-portrait',
  extraSourceLabel:'馆方《最后的肖像》专题 ↗',
  question:'当画家熟悉的光色笔触遇到亲人离世，我们该怎样看这幅画？',
  short:'从大片蓝灰色中找卡米耶的脸，再看被单、花束和身体如何逐渐浮现。这是莫奈 1879 年为妻子画的最后肖像；数字图像不代表实际挂位。',
  chapters:[
    {title:'先找脸，再辨认覆盖她的颜色',text:'卡米耶的面容在画面上方偏左，周围的蓝、灰、白色笔触覆盖被单与身体。先停在脸部，再沿斜向色带向右下看：花束与被褥从密集的颜色里慢慢显出。画面不是一张平均清晰的记录；越靠近，人、物与织物的边界越需要由观看者重新辨认。'},
    {title:'熟悉的笔触遇到不同的主题',text:'同厅《阿让特伊的桥》作于 1874 年，莫奈用碎开的色块处理水上倒影；在这件 1879 年的肖像中，松动的笔触围绕的是亲人的面容与覆盖身体的织物。比较两幅画，先描述色彩和边缘如何组织视线，再谈它带给你的感受。不要因为画法相近，就把水面与临终时刻讲成同一种情绪，也不要从笔触推断画家当时的确切心理。'},
    {title:'把私人告别放回肖像史',text:'奥赛 2002 年《最后的肖像》专题指出，在十九世纪，为逝者留下临终肖像曾是广泛的做法，常先留在亲友圈，有些后来进入公共观看。馆方逐件档案记载此画曾由莫奈之子米歇尔收藏，后来进入奥赛。今天它挂入公开博物馆，观众既会看见画家对光色的处理，也会面对一个具体的人。馆方 2026 年 10 月 21 日更新的记录标 32 厅并列出当季莫奈专题，但没有给墙位或本厅作品顺序。'}
  ],
  focus:{x:31,y:24,label:'蓝灰色包围的脸',note:'先辨认面容，再顺着蓝灰与淡白色带追寻被单和花束；此图不是 32 厅的现场照片。'}
};

;
// orsay-room33.js
// The 2026-09-22 to 2026-12-06 exhibition is listed by Musée d'Orsay in room 33.
// Its featured study is listed in room 33; the wall and complete hang remain unknown.
window.ORSAY_ROOM33_NOTE = {
  id: 'bracquemond1878', room: '33', readerOnly: true, checkedAt: '2026-10-19',
  artist: '玛丽·布拉克蒙', title: '《艺术缪斯》习作', original: 'Etude pour « Les muses des arts »', year: '1878',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/dot1cdddyu3yd6o.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/etude-pour-les-muses-des-arts-279524',
  imageCredit: '图像：© Musée d’Orsay, dist. GrandPalaisRmn；经馆方作品页在线展示。',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/etude-pour-les-muses-des-arts-279524',
  exhibitionSource: 'https://www.musee-orsay.fr/fr/programme/agenda/expositions/marie-et-felix-bracquemond-dessins-darts-decoratifs',
  validFrom: '2026-09-22', validThrough: '2026-12-06',
  question: '为什么一幅画的“习作”，值得放在这里看？',
  short: '先看形象如何被安排在有限的画幅里，再想它原本要进入怎样的装饰空间。',
  chapters: [
    {title:'从习作读到用途', text:'这件 1878 年油画被馆方定名为《艺术缪斯》习作。别只把“习作”理解为未完成：先观察人物、背景和画幅边缘的关系，再想象它怎样成为更大装饰方案的一部分。作品的最终安装位置不能从这张图直接推断。'},
    {title:'绘画走出画框', text:'奥赛对这次 33 厅陈列的介绍指出，Marie 与 Félix Bracquemond 的作品横跨绘画、版画、陶瓷等媒介。Marie 曾参与奥特伊陶器工坊的装饰制作；馆方也谈到她设计的《艺术缪斯》系列与 1878 年巴黎世界博览会的关系。这里值得看的不只是一个人物，而是绘画如何为建筑与工艺服务。'},
    {title:'经过一间会变化的厅', text:'33 厅在 2026 年为奥赛新入藏作品轮换展示。馆方公布的 Marie 与 Félix Bracquemond 陈列日期是 9 月 22 日至 12 月 6 日；之后内容会更换。你从 32 厅走到 34 厅时，经过这间会变化的厅，也能看见博物馆并非永久不变的画作清单。下一季度需要重新核对内容。'}
  ],
  focus:{x:50,y:45,label:'人物与画幅边缘',note:'留意人物如何占据画面；再把它当作装饰方案的一个组成部分来思考。'}
};

// The French object page showed room 33 on 2026-10-27, after showing “not on
// display” when checked on 2026-10-21. Treat the digital stand as a study aid.
window.ORSAY_ROOM33_FELIX_NOTE = {
  id: 'bracquemondParabereTureen1892', room: '33', readerOnly: true, checkedAt: '2026-10-27',
  artist: '费利克斯·布拉克蒙', title: '《帕拉贝尔餐具汤盆预备图》', original: 'Dessin préparatoire pour une soupière, service Parabère', year: '1892',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/oib1c2e5v8kuq9s.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/dessin-preparatoire-pour-une-soupiere-service-parabere-272533',
  imageCredit: '图像：© Musée d’Orsay, dist. GrandPalaisRmn / Laëtitia Striffling-Marcu；经馆方作品页在线展示。',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/dessin-preparatoire-pour-une-soupiere-service-parabere-272533',
  exhibitionSource: 'https://www.musee-orsay.fr/fr/programme/agenda/expositions/marie-et-felix-bracquemond-dessins-darts-decoratifs',
  validFrom: '2026-09-22', validThrough: '2026-12-06',
  sourceCaveat: '同一馆方作品页在 2026-10-21 核对时写“未展出”，2026-10-27 再查却标 33 厅；具体是否仍在现场及展柜位置需复核。场景中的图像台不是实物陈列。',
  question: '为什么一张汤盆设计图要画两种不同的形态？',
  short: '先分开看左侧带盖汤盆和右侧装饰构件，再问平面的笔触怎样变成可使用的立体器物。',
  chapters: [
    {title:'先看图纸中的两部分', text:'左边是一只有盖的汤盆，盖钮和盆身以不同深浅表现浮起的体积；右边另画一处像花朵或贝壳的装饰形。别急着把它们当成两件已经制成的陶器：这是一张准备图，画家在纸上试验轮廓、色调和装饰怎样配合。馆方记录的媒材是水彩、炭笔及白色水粉提亮。'},
    {title:'从纸面到餐桌', text:'画面右上角写有“Parabère mai 92”，背面还记着“1892 年 8 月 13 日交还”和执行者 Edouard Lindeneher。设计者、执行者与制造者之间有分工，纸上的好看必须转译成汤盆的曲面、盖子和使用方式。馆方展讯把布拉克蒙夫妇放在绘画、版画与陶瓷交会处；我们不能只用一张图就推定成品的精确外形。'},
    {title:'走到玛丽的《艺术缪斯》', text:'再走几步看玛丽·布拉克蒙 1878 年的《艺术缪斯》习作：那幅画在思考人物如何进入更大的装饰方案，这张图在思考纹样如何附着于可用的器物。两件相隔十四年，目的和媒材不同，却都提醒我们十九世纪艺术不只存在于独立画框中。数字图像台的左右距离为游戏设计，不能用来推断 33 厅真实展位。'}
  ],
  focus:{x:50,y:44,label:'盖钮、盆身与右侧装饰',note:'比较盆身的曲线和右侧构件，再问平面明暗怎样提示立体浮雕。'}
};

// The museum announces this work for its 2026-12-15 to 2027-03-07 room 33 display.
// Its catalogue currently says "not on display"; no wall position is established.
window.ORSAY_ROOM33_NEXT_NOTE = {
  id: 'vuillardPublicGardens1894', room: '33', readerOnly: true, locationScope: 'scheduledExhibition', checkedAt: '2026-10-19',
  artist: '爱德华·维亚尔', title: '《公共花园》门上装饰画 I', original: 'Les Jardins publics, dessus-de-porte I', year: '1894',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gwb1csa2fsoaydc.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/les-jardins-publics-dessus-de-porte-i-272823',
  imageCredit: '图像：© Musée d’Orsay, dist. GrandPalaisRmn / Laetitia Striffling-Marcu；经馆方作品页在线展示。',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/les-jardins-publics-dessus-de-porte-i-272823',
  exhibitionSource: 'https://www.musee-orsay.fr/fr/programme/agenda/expositions/edouard-vuillard',
  validFrom: '2026-12-15', validThrough: '2027-03-07',
  question: '这幅细长的画，为什么要放到一组作品与建筑空间里看？',
  short: '先注意它 149 × 40 厘米的竖长比例，再想门上位置会怎样改变观看。',
  chapters: [
    {title:'先读画幅', text:'馆方档案记录这件 1894 年作品是绘在画布上的胶彩，去框后高 149、宽 40 厘米。这个比例提醒我们：它不是为独立的宽大画框设计。观察时先从上到下看画面如何在狭窄的空间里组织，再问：若它位于门的上方，观看者会站在哪里、怎样仰视？实际安装高度和 33 厅墙位尚未核实。'},
    {title:'一幅画也是室内装饰', text:'馆方展讯把它列为《公共花园》组画的两件门上装饰画之一，原意是补全这套装饰；奥赛原已藏有其中五块画板。把单件放回组画看，问题就从“画了什么”延伸为：多个画面如何在房间里相互呼应，绘画如何参与塑造一个可行走的空间？展讯并没有公布本次陈列的精确排列。'},
    {title:'在轮换的 33 厅继续走', text:'33 厅先展出布拉克蒙夫妇的装饰艺术图稿，馆方随后预告 2026 年 12 月 15 日至 2027 年 3 月 7 日的维亚尔专题。两档陈列都让绘画与室内装饰发生关系，但各自的物件和设计语境不同。继续从 33 厅走到 34 厅时，可以留意作品作为独立画面和作为建筑一部分这两种观看方式。展期、开门情况及现场挂位须再核对。'}
  ],
  focus:{x:50,y:45,label:'细长画幅与观看方向',note:'先看画幅比例，再想象门上装饰画与观众视线、房间动线的关系；现场安装方式未核。'}
};

;
// orsay-room34.js
// Checked on 2026-10-20: Musée d'Orsay lists this work in upper-level room 34.
// The scene image is a reproduction; its wall position remains unverified.
window.ORSAY_ROOM34_NOTE = {
  id: 'monet1886', room: '34', readerOnly: true, checkedAt: '2026-10-21',
  artist: '克洛德·莫奈', title: '户外人物习作：面向左侧的撑伞女人',
  original: "Essai de figure en plein-air : Femme à l'ombrelle tournée vers la gauche", year: '1886',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/squ1buwr1mf8qo0.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-gauche-1182',
  imageCredit: '© RMN-Grand Palais (Musée d’Orsay) / Stéphane Maréchalle',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-gauche-1182',
  question: '这幅画的主角是撑伞的人，还是包围她的风和光？',
  short: '先从伞边和裙摆看风，再看天空、草地和衣服上的色块如何互相响应。',
  chapters: [
    {title:'从低处看向天空', text:'我们仿佛站在人物下方，身体与撑开的伞一同压向高处的天空。馆方档案将人物标为苏珊娜·奥什代；但这幅画没有把身份写在脸上。沿着伞沿、肩部、裙摆看一圈：边缘有些地方清晰，有些地方似乎被流动的空气松开。'},
    {title:'人物也在天气里', text:'这不是一张先画好人物、再填上风景的肖像。裙子上的亮色、草地的绿、天空的蓝和云影彼此牵连。低视点放大了天空，风吹起的布料又让你感到画面之外的时间。莫奈把户外瞬间的光和空气，带进了几乎与真人等大的单人形象。'},
    {title:'把一把伞带到另一翼', text:'读完后要亲自走过 35、36、37 厅和 Café Campana，再沿连接带去 39 厅看西涅克《撑伞的女人》。奥赛在西涅克的作品说明中，直接提到莫奈的两幅户外人物习作。比较同样的伞与人物：莫奈让人物浸在流动的天气里；西涅克怎样用轮廓和对比色，把她组织成近乎平面的装饰？这是作品关系，不是两厅墙位的推断。'}
  ],
  focus:{x:54,y:45,label:'伞沿与天空相接处',note:'放大伞沿，再沿人物的肩和裙摆追踪风的方向。'}
};

// The museum's 2026-10-21 record places this companion study in room 34.
// The demo's two image stands are a walking comparison, not a wall plan.
window.ORSAY_ROOM34_RIGHT_UMBRELLA_NOTE = {
  id: 'monetUmbrellaRight1886', room: '34', readerOnly: true, checkedAt: '2026-10-24',
  artist: '克洛德·莫奈', title: '户外人物习作：面向右侧的撑伞女人',
  original: "Essai de figure en plein-air : Femme à l'ombrelle tournée vers la droite", year: '1886',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mav1butnz1mg6f4.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-droite-1183',
  imageCredit: '© RMN-Grand Palais (Musée d’Orsay) / Stéphane Maréchalle',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-droite-1183',
  question: '同一位模特转过身，画里的风和观看位置也会改变吗？',
  short: '先看伞的绿色内侧、飘起的蓝色围巾与裙摆，再步行去另一处数字图像点比较。',
  chapters: [
    {title:'沿着风的方向看',text:'人物稍向右转，绿色伞面几乎围住头部。蓝色围巾向画面左边散开，裙摆与草丛用短而松动的笔触接在一起。先找伞沿、围巾和地面的三个边缘：哪一处给你最强的运动感？画中没有写出风速，却让布料和笔触替风留下痕迹。'},
    {title:'大幅户外人物实验',text:'馆方档案将模特辨认为苏珊娜·奥什代，记载此作绘于 1886 年，画幅约 130.5 × 89.3 厘米，1927 年由米歇尔·莫奈捐赠。同厅另一幅《面向左侧的撑伞女人》也画于 1886 年。尺寸接近真人，人物却没有被安排在室内肖像常见的固定背景前；天空、草地与身体一起参与构图。模特身份和收藏沿革来自档案，眼前能直接核对的是两幅画的形象差异。'},
    {title:'转身后再看另一幅',text:'走到本 Demo 里《面向左侧的撑伞女人》数字图像点，比较伞面遮住天空的面积、围巾向哪一侧飘、人物与地面怎样相接。两幅画不是简单的镜像：右转图里绿色伞内侧和前景草丛更显眼，左转图里裙身、云团与更高的草地构成另一种节奏。馆方逐件页都标 34 厅，却没有给出两幅原作的相对挂位；数字点的位置只是让你亲自走过去比较。'}
  ],
  focus:{x:55,y:29,label:'伞沿、围巾与天空',note:'放大绿色伞内侧和向左散开的蓝色围巾，再沿着裙摆向下看。'}
};

;
// orsay-room35.js
// Checked on 2026-10-20: Musée d'Orsay lists this work in upper-level room 35.
// The scene image is a reproduction; its wall position remains unverified.
window.ORSAY_ROOM35_NOTE = {
  id: 'renoir1907', room: '35', readerOnly: true, checkedAt: '2026-10-20',
  artist: '奥古斯特·雷诺阿', title: '大裸女', original: 'Grand nu', year: '1907',
  file: 'Auguste Renoir - Large Nude - Google Art Project.jpg',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/grand-nu-78695',
  question: '一位印象派画家，为什么把目光转回古典人体？',
  short: '先看横卧的人体与软垫，再看身体和背景被哪些颜色连接。',
  chapters: [
    {title:'从画面上能看见什么', text:'人物横卧在软垫上，身体占据画面很大的横向空间。温暖的肤色与周围较柔和的颜色相接，边缘并非处处一样清晰。先沿着肩、腰与腿的轮廓看一遍，再回头观察垫子怎样承托这条曲线。'},
    {title:'雷诺阿为何这样画', text:'奥赛的作品说明指出，雷诺阿在这件作品中收紧了鲜亮的用色，转向较和谐的色调，也把人物放进提香、鲁本斯与安格尔的人体传统里。这不是“印象派画家不再研究光”那么简单；他换了问题，追求身体的体量、柔和的光与画面的连续性。'},
    {title:'走到隔壁再比较', text:'这件画作于 1907 年，晚于隔壁梵高 1887 年的自画像。相邻展厅让两种选择可以被并置观看，却不代表一条从雷诺阿到梵高的时间线。读完后亲自走到 36 厅的《自画像：巴黎》前，比较人物与背景相接的方式：雷诺阿怎样让它们柔和地过渡，梵高又怎样让笔触持续可见？'}
  ],
  focus:{x:49,y:58,label:'人体与软垫相接处',note:'沿人物的外轮廓看一遍，再看暖色怎样与软垫的颜色相接。'}
};

// The museum's 2026-10-13 object record lists room 35 and the 2026–27 Monet route.
// The freestanding image in the demo does not reproduce its unknown wall position.
window.ORSAY_ROOM35_MONET_DIEPPE_NOTE = {
  id: 'monetDieppe1897', room: '35', readerOnly: true, checkedAt: '2026-10-24',
  artist: '克洛德·莫奈', title: '迪耶普悬崖', original: 'Sur la falaise de Dieppe', year: '1897',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jcp1butw8ryswn4.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/sur-la-falaise-de-dieppe-266458',
  imageCredit: '© Musée d’Orsay, dist. RMN-Grand Palais / Sophie Crépy',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/sur-la-falaise-de-dieppe-266458',
  question: '没有人物、也没有故事情节，悬崖怎样让人感到“正在观看”？',
  short: '先找海天交界，再沿右侧陆地回到近处的崖缘。馆方标注 35 厅，但没有公布这幅画的墙位。',
  chapters: [
    {title:'把目光放在边缘',text:'海平线在画面较高处，左边是宽阔的海和天空；右边的陆地斜向近处延伸，前景崖壁却截断了看向海面的路。画面没有安放一个替你观察的游客。试着先沿海平线水平看，再顺着右侧海岸往回走：视线在哪里被近处的悬崖挡住？这种被遮挡的感觉，是画面组织观看的方式。'},
    {title:'地点与画法是两类证据',text:'馆方档案记载此作绘于 1897 年，题为“在迪耶普悬崖上”，尺寸 65 × 92 厘米，并于 2023 年以抵税方式入藏。你能从图上看到冷暖色在崖壁、海与天之间交织，却不能只凭笔触精确确定画家站在哪一处崖边。地名来自馆方作品档案，具体观察点仍需要别的证据。'},
    {title:'在同厅换一个观看问题',text:'走到本 Demo 里另一处雷诺阿《大裸女》数字图像点。雷诺阿让身体轮廓与软垫柔和相接，莫奈则让海岸、海面与天空在色彩变化中相连；前者以人体占住画面，后者让观众在崖边寻找立足之处。比较两幅画最明确的一条边缘，再找一处边缘变得不稳定的地方。馆方分别标注两作在 35 厅，却未公布两幅画的相对墙位。'}
  ],
  focus:{x:66,y:48,label:'右侧陆地与近处崖缘',note:'沿右上方海岸向近处看，找到崖缘把海面遮住的位置；画中没有可据以定位的游客。'}
};

// The current museum record lists room 35 and the 2026–27 Monet route.
// This digital stand is a learning position, not a documented wall position.
window.ORSAY_ROOM35_MONET_CATHEDRAL_NOTE = {
  id:'monetRouenPortal1892',room:'35',readerOnly:true,checkedAt:'2026-10-27',
  artist:'克洛德·莫奈',title:'鲁昂大教堂：正面门廊',original:'La Cathédrale de Rouen. Le Portail vu de face',year:'1892',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/tva1butplbsoxr4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-cathedrale-de-rouen-le-portail-vu-de-face-1286',
  imageCredit:'© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-cathedrale-de-rouen-le-portail-vu-de-face-1286',
  question:'一座坚硬的石头建筑，为什么在画里像被光重新塑形？',
  short:'先找到正门的暗处，再沿门廊向上看：石雕的轮廓在哪些地方清楚，在哪些地方融进色层？',
  chapters:[
    {title:'先辨认建筑，再看它变得不稳定',text:'画面正对鲁昂大教堂的门廊。门洞深处较暗，周围石面被褐色、灰紫和暖光分成许多细碎的区域。试着沿门廊立柱向上追踪：你能一直画出一条完整的石头轮廓吗？题名中的“正面”说明取景方向，画面却没有把建筑处理成一张线条清楚的立面图。'},
    {title:'同一对象，可以成为不同的绘画问题',text:'奥赛把此作题为“正面门廊”，另题为“棕色和谐”，并记为 1892 年油画、107 × 74 厘米。这两个题名提示我们从两个层次观看：一个是可辨认的建筑，另一个是颜色在画面上形成的关系。不能单凭此画给出作画当天的钟点或天气；此处讨论的是可见的色层与明暗。'},
    {title:'在同厅换一个视线方向',text:'走到本 Demo 中莫奈《迪耶普悬崖》的另一处数字图像点，再比较观看位置。悬崖画让目光横向走向海天交界，门廊画让目光沿石雕上下移动；两幅都让稳定的地形或建筑在光与笔触中变得难以用单一轮廓概括。馆方现行逐件档案把两作都标在 35 厅，但没有公布它们的相对墙位；数字图像点只为步行比较而设。'}
  ],
  focus:{x:48,y:55,label:'暗门洞与受光石面',note:'先看门洞深处，再沿立柱向上追踪轮廓在哪里消散。'}
};

;
// orsay-room37.js
// Rechecked all three French work pages on 2026-10-27; each still lists Niveau supérieur, Salle 37.
// Their exact walls and order are not published; orsay.html assigns illustrative positions.
window.ORSAY_ROOM37 = [
  {
    id:'degasBlue', room:'37', artist:'埃德加·德加', title:'蓝衣舞者', original:'Danseuses bleues', year:'约 1890',
    file:'Edgar Germain Hilaire Degas 071.jpg',
    source:'https://www.musee-orsay.fr/fr/oeuvres/danseuses-bleues-1144',
    question:'为什么这幅舞者画，先让我们看见一片蓝？',
    short:'先把人物当作颜色和动作的组合看：蓝色衣裙把分散的姿态连在一起。',
    chapters:[
      {title:'先数身体，再看蓝色如何连成一片',text:'先不看标题，试着辨认有几处脸、手臂和裙摆。人物靠得很近，却没有排成正面舞台队形；蓝色衣裙在身体之间反复出现，让视线从一位舞者滑向下一位。再问自己：你先记住某张脸，还是一组交错的姿势？“蓝色像在流动”是从画面的边缘与重复色块得出的观看感受，不是她们动作顺序的记录。'},
      {title:'油画也能留下动作未定的边缘',text:'奥赛把这件约 1890 年作品登记为布面油画，高约 85 厘米。看裙摆接触地面、手臂靠近另一人时，哪些轮廓清楚，哪些地方被色块接走？德加没有逐人隔开并排成可数的肖像；让姿势互相遮挡，是把“看舞者”变为在画面中寻找身体关系的任务。馆方现行页确认 37 厅和媒材，没有发布这组舞者的具体排练地点或真实墙位。'},
      {title:'走回 36 厅，蓝色改变了用途',text:'从 37 厅原路走进 36 厅，到《罗讷河上的星夜》的非现场数字档案点。比较两幅图像里蓝色出现的位置：德加的蓝色围绕裙摆和身体聚拢，梵高的蓝色扩成河面与天空。你能从颜色如何组织注意力来谈差异，却不能因此认定两人画了同一种情绪。《星夜》原作目前未在展厅展出，两处数字点的相对方向也不是作品墙位。'}
    ],focus:{x:51,y:55,label:'衣裙交叠处',note:'顺着蓝色裙摆找人物边界：有些地方很清楚，有些地方几乎融在一起。'}
  },
  {
    id:'morisotHydrangea', room:'37', artist:'贝尔特·莫里索', title:'绣球花（两个姐妹）', original:"L'Hortensia", year:'1894',
    file:"Morisot - L'hortensia, 1894.jpg",
    source:'https://www.musee-orsay.fr/fr/oeuvres/lhortensia-303',
    question:'人物与花之间，哪里是这幅画的中心？',
    short:'花、衣裙和背景之间的边界都很轻；先看你的目光会停在哪里。',
    chapters:[
      {title:'“绣球花”与“两个姐妹”，两个标题的入口',text:'馆方编目同时记录《绣球花》和《两个姐妹》两个题名。先从花开始，看它与衣裙、背景之间哪里只有几笔轻轻分开；再从两个人物开始，看视线是否走出另一条路。标题会改变你最先寻找的东西，却没有替你决定画面唯一的中心。逐件页确认 1894 年、布面油画和 37 厅，没有给两位人物的身份说明。'},
      {title:'边界松动，构图仍有次序',text:'暂时遮住花，观察两个人物的朝向与衣裙浅深变化；再让花回到画面，问它是否把目光重新拉到人物之间。莫里索留下显露的笔触，并不等于放弃安排。浅色、深色和未被硬线封住的边缘，让你在“认出人”与“注意画面怎样成为人”之间来回切换。这里是对可见形式的阅读，不能由笔触速度推断她完成作品花了多久。'},
      {title:'走回 36 厅，把花从配角变主角',text:'沿原门返回 36 厅，到梵高《玫瑰与银莲花》的数字点。比较两幅画中花占据的空间：梵高让花束成为静物主体；莫里索的花和人物共享画面。试着分别指出一处花与背景相接的边缘，再问这处边缘让你先看哪里。馆方两张逐件页分别标 36 与 37 厅，未给两件原作的墙位、相对距离或当日现场照片。'}
    ],focus:{x:60,y:43,label:'花与人物之间',note:'看花的颜色怎样接近衣裙与背景，再找出画家让它们分开的少数几笔。'}
  },
  {
    id:'renoirGabrielle', room:'37', artist:'皮埃尔－奥古斯特·雷诺阿', title:'手持玫瑰的加布里埃尔', original:'Gabrielle à la rose', year:'1911',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lzi1bxpq1jkjo68.jpg',
    imagePage:'https://www.musee-orsay.fr/it/opere/gabrielle-la-rose-1170',
    imageCredit:'图像：奥赛博物馆馆藏页；© RMN-Grand Palais (musée d’Orsay) / Sylvie Chan-Liat。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/gabrielle-la-rose-1170',
    question:'一枝小玫瑰为什么能改变观看一幅肖像的方式？',
    short:'先找玫瑰，再看它怎样把视线带回人物的脸和身体。',
    chapters:[
      {title:'从一枝小花回到人物',text:'标题把玫瑰点出来，但画面里花并不占据最大面积。先找到它，再沿着手、肩和面容看回人物：这条视线会不会让你比直接看脸时多停留一会儿？试着只描述花、手与脸之间可见的距离和色彩，不替加布里埃尔编造手持玫瑰的心事。小物件在这里是观看路线的一部分，不必变成某种固定象征。'},
      {title:'同一张脸，哪些边缘被画得更软？',text:'奥赛将作品登记为 1911 年的布面油画，约 55 × 47 厘米。放大看花瓣、头发、肩部和背景：有些边缘容易辨认，有些暖色在交界处慢慢接上。退远一点，再看人物是否仍先于花被你认出。这里讨论的是形体、肤色与背景如何组织画面；馆方逐件页没有把玫瑰解释成心理暗号，也没有公开本画的确切墙面。'},
      {title:'在 37 厅走完三种观看',text:'走到《蓝衣舞者》和《绣球花》的另外两处数字点，再回想德加怎样用重复的蓝色连接身体、莫里索怎样让花参与人物的边缘、雷诺阿怎样用小玫瑰引导目光。三件作品的馆方法文页当前都标 37 厅，但雷诺阿较早英文页曾标 35 厅，网站位置也可能滞后于现场变动。数字点的顺序、朝向和距离都不代表真实挂位；把三幅画放在一起比较的是绘画问题，不是编造一条艺术史进步阶梯。'}
    ],focus:{x:62,y:39,label:'玫瑰与面容',note:'先找玫瑰，再沿附近的暖色回到人物的面容。'}
  }
];
for (const note of window.ORSAY_ROOM37) note.checkedAt = '2026-10-27';

;
// orsay-room38.js
// Checked on 2026-10-20: Musée d'Orsay lists this work in upper-level room 38.
// The scene image is a reproduction; its wall position remains unverified.
window.ORSAY_ROOM38_NOTE = {
  id: 'seurat1887', room: '38', readerOnly: true, checkedAt: '2026-10-27',
  artist: '乔治·修拉', title: '背面模特', original: 'Poseuse de dos', year: '1887',
  imageUrl: 'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zks1butreofnqg0.jpg',
  imagePage: 'https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-dos-537',
  imageCredit: '© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source: 'https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-dos-537',
  question: '小小一幅人体习作，为什么要用一个个色点慢慢建立？',
  short: '先找肩背上被照亮的区域，再退一步看相邻色点如何合成体积。',
  chapters: [
    {title:'一块很小的木板，如何容纳身体', text:'原作是高 24.3、宽 15.3 厘米的木板油画：模特背对观众坐在白布上，亮处落在后颈与上背。馆方指出，这个姿势和背部照明呼应安格尔《瓦尔平松的浴女》；这是一条美术史中的构图联系，不能把两幅画误认成同一位模特。靠近图像看白布、背部与背景的边界，再退开一步，看身体怎样从色点间浮现。'},
    {title:'习作与一幅大画的关系', text:'奥赛明确把《背面模特》列为《模特们》的准备研究；后者现藏巴恩斯基金会，画家在那幅大画的工作室墙上又画入《大碗岛的星期天下午》。因此这块小木板并非孤立的人体练习：修拉也在研究人、画室与自己的绘画方法怎样相遇。馆方指出上背和颈部由并列的纯色色点形成；在光照与阴影的交接处，颜色承担了传统明暗塑形的工作。'},
    {title:'点彩不是统一配方', text:'馆方 2005 年新印象主义专题提醒，所谓色点在不同画家手里并非相同大小的机械单位，也不能只归结为视网膜里的“自动混色”。从 38 厅走到连接带，再进 39 厅看西涅克《撑伞的女人》：修拉在小幅背影里建立体积，西涅克在肖像里有意压平空间。还可以原路走回 36 厅看梵高《铜瓶中的皇冠贝母》如何借点状笔触强化花与背景。三厅的数字图像点不是实物墙位。'}
  ],
  focus:{x:52,y:34,label:'颈部与上背的色点',note:'靠近观察不同颜色的点，再退远看上背怎样变亮。'}
};
window.ORSAY_ROOM38_SECOND_NOTE = {
  id:'seuratCircus1891',room:'38',readerOnly:true,locationScope:'upperRoom',checkedAt:'2026-10-20',
  artist:'乔治·修拉',title:'马戏团',original:'Le Cirque',year:'1891',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/uwg189jpuuo5j0g.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-cirque-542',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-cirque-542',
  question:'一幅看起来热闹的马戏团画，为什么把观众画得如此安静？',
  short:'先沿马匹与演员的曲线看舞台，再看观众席的横竖格线。馆方标明原作在 38 厅；数字图像的位置不是实际墙位。',
  chapters:[
    {title:'画面被分成两种速度',text:'修拉把奔跑的马、骑手和杂技演员放在充满曲线的表演区；看台却由横排座位和近乎直角的线条固定下来。先用手指在图上描一条表演者的弧线，再找观众席最平直的一条边：热闹与静止同时被构图制造出来。'},
    {title:'颜色也参与编排',text:'馆方指出白色主导光感，红、黄、蓝被分成细小的笔触；深色边框画在画布上，平直的蓝色外框也是作品的一部分。小笔触并非只用来模拟真实灯光，线条方向、色彩对比和画框一起控制观众的感受。作品在 1891 年独立艺术家沙龙展出时仍未完成。'},
    {title:'从模特习作走到公共表演',text:'同厅《背面模特》约二十四厘米高，目光靠近一个人的肩背；《马戏团》宽约一米半，面对的是演员、马、乐队和整排观众。两件作品都用细小色点，却让你的观看距离和身体动作不同。馆方作品页将两作标在 38 厅；Demo 的两处图像与步行距离只是比较路线，不代表它们在真实墙上相邻。'}
  ],
  focus:{x:58,y:52,label:'圆弧舞台与笔直看台',note:'先追马和演员的弧线，再移到看台的横竖线，问哪一边更像在运动。'}
};
window.ORSAY_ROOM38_THIRD_NOTE = {
  id:'crossIrmaClare1891',room:'38',readerOnly:true,locationScope:'upperRoom',checkedAt:'2026-10-27',
  artist:'亨利－埃德蒙·克罗斯',title:'克罗斯夫人肖像',original:'Portrait de Madame Henri-Edmond Cross',year:'1891',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/afa1butnql4utwg.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-madame-henri-edmond-cross-153',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski；图像不记录展厅墙位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-madame-henri-edmond-cross-153',
  question:'一幅比人还高的肖像，怎样同时让你看见人物和被精心安排的空间？',
  short:'先从伊尔玛·克莱尔的全身像退开一步，再沿地砖、折扇和屏风寻找画家安排的纵深。',
  chapters:[
    {title:'先看见一个有名字的人',text:'奥赛将画中人确认为伊尔玛·克莱尔。1891 年作画时，她尚与作家埃克托尔·弗朗斯有婚姻关系，后来才成为克罗斯的妻子；作品的通行题名是后来的称呼。她站在夜间露台上，身体几乎占据高 208.5 厘米画布的中央。先辨认她的目光、衣裙、手中收拢的长扇：这些可见线索比“夫人”这个题名更具体，也不能让我们替她推断性格。'},
    {title:'用斜线打开，用横线收住',text:'从前景菱形地砖沿椅子和折扇斜线向内走，再注意后方屏风、白色日本扇饰带和深蓝植物形成几道横层。馆方指出，前景杜鹃花借鉴了日本版画里的装饰植物，灯笼提示夏夜光线。人物既被放在可进入的露台里，也被平面纹样层层围住。请分别指出一条把眼睛引向深处的线和一条让目光停在画布表面的线。'},
    {title:'走回修拉，比较色点怎样服务于尺度',text:'克罗斯与西涅克、安格朗和修拉交流后，在这件全身肖像中使用分开的笔触，同时保留装饰性的几何安排。同厅修拉《背面模特》只有约 24 厘米高，《马戏团》高 186 厘米；这幅画高 208.5 厘米。分别站近看肩背、退远看舞台，再回到伊尔玛的全身：分色不是一种固定效果，它在小习作、公共表演和人物肖像中改变了你观看的距离。馆方逐件页确认三作都标 38 厅，但未公开它们的实际墙位。'}
  ],focus:{x:49,y:60,label:'地砖、折扇与屏风',note:'从地砖沿扇柄走向人物，再看背后的横向饰带怎样把视线收住。'}
};

;
// orsay-room39.js
// Checked on 2026-10-20: Musée d'Orsay lists this work in upper-level room 39.
// The scene image is a reproduction; its wall position remains unverified.
window.ORSAY_ROOM39_NOTE = {
  id: 'signac1893', room: '39', readerOnly: true, checkedAt: '2026-10-27',
  artist: '保罗·西涅克', title: '撑伞的女人', original: "Femme à l'ombrelle", year: '1893',
  file: "Paul Signac, 1893, Femme à l'ombrelle, oil on canvas, 81 x 65 cm, Musée d'Orsay.jpg",
  source: 'https://www.musee-orsay.fr/fr/oeuvres/femme-lombrelle-25640',
  question: '人物为什么既像一幅肖像，又像一块精心设计的彩色织物？',
  short: '先看伞、衣袖和身体边缘的弧线，再看红绿、黄紫怎样在平面上相遇。',
  chapters: [
    {title:'先辨认一位具体的人', text:'画中撑伞者是贝尔特·罗布莱斯。馆方记录，她与西涅克在十九世纪八十年代初相识，1892 年结婚，画作完成于次年。作品并不因曲线和色点而失去肖像身份：先找侧脸、伞柄和衣袖，再问画家给了脸多少立体感。奥赛指出，明暗塑形主要留在脸部，身体和伞更依靠颜色边界与连续曲线被认出。'},
    {title:'一张肖像也能是一块平面', text:'从伞顶沿袖口、衣褶的弧线向下看，再找绿色与红橙、黄色与紫色的相邻处。奥赛的作品释文明确说，画家有意把空间压到近乎二维，并用互补色的同时对比、花饰和滚边强化装饰效果。这里不必假定所有色点在眼中混成一种新颜色：你仍能看见相邻色块各自的强度。平面装饰与可辨人物同时成立，才是这幅肖像值得停步的地方。'},
    {title:'走到两幅不同的撑伞画前', text:'馆方作品页直接把这幅画与莫奈在奥赛的两幅户外人物习作联系起来。先在 39 厅看西涅克怎样用轮廓和对比色稳定人物，再沿游戏路线返回 34 厅，看莫奈怎样让风、云与衣裙的笔触一起变化。若继续到 38 厅看修拉《背面模特》，还可以比较色点如何压平画面、如何塑造背部体积。馆方确认三作各自厅号，但 Demo 的站位和门距不是实测。'}
  ],
  focus:{x:48,y:28,label:'伞面与衣袖的曲线',note:'沿伞的弧线看向衣袖，再找红绿和黄紫的相邻边界。'}
};

// The artwork page was updated in October 2026 and identifies room 39.
// The museum's 2002 teaching sheet informs the reading, not the current location.
window.ORSAY_ROOM39_SECOND_NOTE = {
  id:'lucePileDrivers1902',room:'39',readerOnly:true,checkedAt:'2026-10-26',
  artist:'马克西米连·吕斯',title:'打桩工人',original:'Les Batteurs de pieux',year:'1902–1903',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hpl1buzzlrk655s.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/les-batteurs-de-pieux-669',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  source:'https://www.musee-orsay.fr/fr/oeuvres/les-batteurs-de-pieux-669',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_monde_industriel.pdf',
  extraSourceLabel:'馆方历史教学资料 ↗',
  sourceCaveat:'2002 年教学资料所写 56 厅为历史位置；当前厅号以 2026 年更新的作品页所列 39 厅为准。',
  question:'为什么这群工人看起来既在施工，又像一幅历史画的主角？',
  short:'先看一起拉绳的身体，再看左下角休息的人和河对岸的烟囱。',
  chapters:[
    {title:'把动作读成节奏',text:'画面右侧几名工人同时拉紧绳索，斜线汇向高高的木桩。你的目光会跟着绳子从手臂走到桩顶，又落回用力的身体。左下角有人坐下休息，画中并非只有一个永不停歇的动作。'},
    {title:'劳动为何有了历史画的尺度',text:'这幅油画宽近两米。奥赛的教学资料指出，吕斯用惯于表现重大历史事件的大尺幅和集中的构图，让集体劳动成为画面中心；工人相近的姿态强调协作。裸露的上身带有英雄化处理，不能把这幅画当成未经选择的工地快照。'},
    {title:'再看他们身后的城市',text:'越过河面，远处的旧建筑、工厂烟囱与烟雾并列。馆方教学资料把它读作传统城市向工业城市的过渡，也提醒我们这种打桩方式当时已偏旧：画家选择它，是为了让人的力量可见。现在转身去看同厅西涅克《撑伞的女人》：相近时代的颜色研究，在肖像中强调装饰，在这里能否帮助你看见劳动现场的光与空气？'}
  ],
  focus:{x:68,y:48,label:'绳索与合力的身体',note:'顺着斜绳看集体动作，再把视线移向左下角休息的人。'}
};

;
// orsay-room40.js
// Current museum work page checked 2026-10-20 lists room 40.
// The scene image is a reproduction; wall and doorway positions remain unverified.
window.ORSAY_ROOM40_NOTE = {
  id:'cross1908cypresses',room:'40',readerOnly:true,checkedAt:'2026-10-27',
  artist:'亨利－埃德蒙·克罗斯',title:'卡涅的柏树',original:'Les Cyprès à Cagnes',year:'1908',
  file:"Henri-Edmond Cross, 1908, Les cyprès à Cagnes, oil on canvas, 81 x 100 cm, Musée d'Orsay, Paris.jpg",
  source:'https://www.musee-orsay.fr/fr/oeuvres/les-cypres-cagnes-150',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-neo-impressionnisme-de-seurat-paul-klee',
  extraSourceLabel:'馆方 2005 年历史专题 ↗',
  question:'树为什么既像真实景物，也像一组颜色的节奏？',
  short:'先辨认树干、树冠和后方的房屋，再留意不同色块怎样把它们连起来。',
  chapters:[
    {title:'先认出地点，再追随颜色',text:'馆方编目将这幅 1908 年油画定位在卡涅，宽一米、高八十一厘米；索引同时列出柏树、橄榄树、房屋与天空。先把这些对象各找一次，再看竖直树形怎样与较低的屋顶相接。作品标题给了地点，但不是地形测量图：画面让你辨认一处南方景观，也让色彩关系成为观看的主线。'},
    {title:'点变大时，观看发生什么',text:'靠近图像，观察枝叶边缘较自由、彼此分开的色块；退开一步，树与天空又连成整体。奥赛 2005 年专题指出，新印象主义并非始终使用同样大小的点；到十九世纪九十年代之后，地中海题材常伴随更宽松的笔触和更强的互补色对比。专题特别把克罗斯写成偏爱纯色诗意的画家。把这段历史当作读画线索，不把每一块颜色都称为物理光学的实验结果。'},
    {title:'从身体、肖像，走到风景',text:'你若从 38 厅修拉《背面模特》走来，会记得小幅木板上的背部光；39 厅西涅克《撑伞的女人》把肖像压成装饰平面；到 40 厅，克罗斯让树、屋与天空在色块间重新聚合。试着分别说出三画中你先认出的对象，以及退开后才感到的整体节奏。馆方逐件页确认三个厅号，2005 年专题解释方法的多样性；三幅原作的墙面、相互朝向与游戏距离均未核。'}
  ],focus:{x:50,y:48,label:'柏树枝叶边缘',note:'比较枝叶边缘的短色块与后方天空，观察颜色怎样同时区分和连接它们。'}
};

// Current work record and 2026 museum acquisition article place this painting in room 40.
// The scene reproduction and guide station are schematic, not measured wall positions.
window.ORSAY_ROOM40_SECOND_NOTE = {
  id:'selmersheimRascasse1914',room:'40',readerOnly:true,checkedAt:'2026-10-20',
  artist:'让娜·塞尔默斯海姆－德格朗日',title:'鲉鱼与柠檬',original:'Rascasse et citrons',year:'约 1911–1914',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/piy1cqccbgngiv4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/rascasse-et-citrons-279803',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Allison Bellido Espichan',
  source:'https://www.musee-orsay.fr/fr/oeuvres/rascasse-et-citrons-279803',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-06-17/rascasse-et-citrons-une-premiere-oeuvre-de-jeanne-selmersheim-desgrange-dans-les-collections-dorsay',
  extraSourceLabel:'馆方入藏与陈列说明 ↗',
  question:'新印象派的色点为什么也能画一条鱼和几颗柠檬？',
  short:'先找红色鲉鱼、黄色柠檬和紫色背景，再看相邻颜色怎样让桌面变得活跃。',
  chapters:[
    {title:'从桌上的物件看起',text:'画面把鲉鱼、柠檬、蔬菜与容器聚在一张桌上。鱼的红与植物的绿、柠檬的黄与周围的紫互相牵引。先沿这些颜色走一圈，再回头看：物件能认出来，但整个桌面也像一块由笔触拼成的织物。'},
    {title:'点彩不只属于风景',text:'馆方称画面以厚重、马赛克般的笔触和互补色对比组织静物，并指出新印象派很少处理这个题材。这里的色点没有把鱼、柠檬变成科学实验；它们让厨房与地中海生活的具体物件获得鲜明的画面节奏。比较本厅克罗斯《卡涅的柏树》：相近的并置颜色，怎样分别表现树影和桌面？'},
    {title:'一幅画进入博物馆，也改变叙述',text:'奥赛 2026 年的入藏文章说，这是塞尔默斯海姆－德格朗日进入国家收藏的第一件作品，6 月 15 日起在 40 厅展出。她曾学习装饰艺术并从事珠宝设计，后来与西涅克等新印象派画家往来。美术史的展厅不是固定的名人名单：新作品进入收藏，会让我们看到同一种技法怎样被更多人用于不同主题。'}
  ],
  focus:{x:50,y:52,label:'红鱼、柠檬与紫色背景',note:'先比较红与绿、黄与紫，再看厚重笔触怎样区分鱼、果实和桌面。'}
};

// The current artwork page and the museum's anniversary post identify room 40; the wall position is unknown.
window.ORSAY_ROOM40_THIRD_NOTE = {
  id:'laRochefoucauldEm1900',room:'40',readerOnly:true,checkedAt:'2026-10-21',
  artist:'安托万·德·拉罗什富科',title:'E. M. 先生肖像',original:'Portrait de Monsieur E. M.',year:'1900',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/out1by2eyf8chs0.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-monsieur-e-m-1900-271327',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Allison Bellido',
  source:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-monsieur-e-m-1900-271327',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2024-09-17/acquisition-portrait-de-monsieur-e-m-dantoine-de-la-rochefoucauld',
  extraSourceLabel:'馆方入藏解读 ↗',
  question:'当肖像人物的姓名只剩缩写，画家把什么留给我们认识他？',
  short:'先看正面的脸、深色外套与领口的小花，再比较画面里的色点怎样塑造人物，而不是树影或桌面。',
  chapters:[
    {title:'一位没有全名的模特',text:'这幅 1900 年的肖像在独立艺术家沙龙展出时便只称“E. M. 先生”；馆方研究至今没有确认人物身份。画家让他正面看向观者，深色外套与扣眼小花把注意力聚在脸与胸前。先辨认这些可见线索，再承认画面没有回答他的职业、性格或姓名。'},
    {title:'同一种颜色方法，不同的观看距离',text:'拉罗什富科与西涅克相熟，并在十九世纪九十年代尝试新印象派方法。走近看衣服、皮肤和背景的分色笔触，退远看它们怎样重新组成一个有体积的人。再回想本厅克罗斯的树与塞尔默斯海姆－德格朗日的鱼：三幅画都能用并置颜色，却分别要求观者识别风景、物件和一个人。'},
    {title:'画家也是收藏者与赞助者',text:'馆方入藏文章记载，拉罗什富科参与玫瑰十字沙龙、办刊物，也收藏许多前卫画家的作品。把这幅肖像放进新印象派展厅，可以问：一种技法靠哪些画家、画廊、收藏者和沙龙传播？这幅画 2024 年由奥赛购入；近期馆方帖文将它指在 40 厅，但具体墙位与与其他两幅画的排列尚未公开。'}
  ],focus:{x:52,y:52,label:'脸、外套与扣眼花',note:'在脸与深色衣服之间来回看，再找那朵小花怎样改变你的视线停留。'}
};

;
// orsay-room41.js
// The exhibition page confirms a selection of Denis drawings in room 41,
// 2026-10-08 through 2027-01-10. The collection record for all 246 sheets
// says "not on display"; do not claim that a particular sheet is installed.
window.ORSAY_ROOM41_NOTE = {
  id:'denis1903imitation',room:'41',readerOnly:true,exhibitionOnly:true,
  checkedAt:'2026-10-26',validFrom:'2026-10-08',validThrough:'2027-01-10',
  artist:'莫里斯·德尼',title:'从图稿到一本书',original:"Dessins préparatoires à L'Imitation de Jésus-Christ",year:'约 1903 年出版',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jcc1cz8ymiudyyo.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne',
  imageCredit:'图像：© Musée d’Orsay, dist. GrandPalaisRmn；馆方展览页在线展示。',
  source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-dessins-preparatoires-limitation-de-jesus-christ-272794',
  extraSourceLabel:'整组馆藏档案 ↗',
  question:'一张草图怎样经过画家、雕版者和读者的手，成为一本书？',
  short:'先看在线图像怎样安排人物与空白；再想它到了书页上，会跟文字怎样相遇。',
  chapters:[
    {title:'先辨认“还没定稿”的痕迹',text:'馆方说明，41 厅此次陈列从 2025 年购入的 246 张预备图稿中择取一部分。先在在线图像里辨人物轮廓、线条密度和留白：哪些位置似乎已经确定，哪些还像在试探？把它想成制作过程中的一个选择，而不是最终书页。馆方没有列出此图对应纸张的当季展柜或墙位；整组馆藏页虽写“当前未展出”，也不能据此否定展讯明确公布的选张陈列。'},
    {title:'图像不只是给文字配插图',text:'《效法基督》原为十五世纪初的宗教修行文本；德尼少年时读到它，花约十年寻找图像表达，最后由出版人安布鲁瓦兹·沃拉尔出版。馆方引德尼对插画的理解是“装饰而不受文字役使”：读者翻页时，图像可以安排停顿、节奏和情感，不必逐句把文字画成场景。试着想象这幅草图压缩成书页后，人物和空白如何与相邻的字行相处。'},
    {title:'从画室走进印刷与房间',text:'德尼以铅笔、墨水、淡彩和描图纸反复试验；1903 年成书时，近七十位雕版者根据他的图稿制作木版。馆方把图稿、最终书页、绘画和其他精神题材项目放在同一专题里，也陈列了一本未装订的原版书：创作、制作、购买和阅读由许多人接力。读完可沿卡尚画廊去看雷东《粉色雏菊》数字图像：前者要跟着翻页，后者原为房间饰带、要沿墙移动目光。雷东作品仅获馆方确认属于卡尚画廊范围，游戏中两点的距离和墙位都不是现场测绘。展期结束后须重新核对 41 厅。'}
  ],focus:{x:49,y:50,label:'图稿中的线条安排',note:'辨认线条是否在描形、试位置，还是强调明暗；这张在线图像不代表已确认现场所挂的单张。'}
};

// A second image on the museum's exhibition page belongs to the same acquired
// group. Its presence online does not identify the sheet's physical display.
window.ORSAY_ROOM41_SECOND_NOTE = {
  id:'denis1903imitationLight',room:'41',readerOnly:true,exhibitionOnly:true,
  checkedAt:'2026-10-28',validFrom:'2026-10-08',validThrough:'2027-01-10',
  artist:'莫里斯·德尼',title:'另一张图稿：文字与光线',original:"Dessins préparatoires à L'Imitation de Jésus-Christ",year:'约 1903 年出版',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fyx1cz8yqt66vc0.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne',
  imageCredit:'图像：© Musée d’Orsay, dist. GrandPalaisRmn；馆方展览页展示的同组另一张图稿，现场展柜位置未知。',
  source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-dessins-preparatoires-limitation-de-jesus-christ-272794',
  extraSourceLabel:'整组馆藏档案 ↗',
  question:'同一本书的两张图稿，怎样用不同的光与暗陪伴文字？',
  short:'沿 41 厅走到第二处数字图像台。先看上方的手写字，再看方形画框里的亮线与密集暗线；这张在线图像的实际展位未公布。',
  chapters:[
    {title:'先从书页的边界看起',text:'图像上方留有一行手写文字，下方的方形画框把人物、建筑与树丛收在一起。先遮住文字看画，再遮住画看文字：两部分分别怎样安排你阅读的顺序？这是一张预备图稿，不要把铅笔线、纸边和最后印成书的木版混作同一件成品。'},
    {title:'亮处为什么需要暗处',text:'画面左侧较亮，右侧密集的线条压出暗部，向外放射的细线又把视线拉回人物附近。和你在本厅另一数字点看到的林间图稿相比，这一页用更明显的明暗反差组织观看；这些效果可以从在线图像观察，图中人物身份与宗教情节则需要原书页、展签或馆方说明才能确认。'},
    {title:'把图稿放回协作过程',text:'馆方展页说明，德尼为《效法基督》反复试验铅笔、墨水、淡彩与描图纸；1903 年出版时，近七十位雕版者据图稿制作木版。两张在线图像让我们比较创作选择，却无法证明它们在 41 厅被并排陈列。展讯只确认从约 246 张新购图稿中择取部分展出，还配有书页和绘画；具体单张与展柜位置须以现场展签核对。'}
  ],focus:{x:53,y:48,label:'文字下方的明暗分界',note:'沿手写行、方框、亮线与密集暗线移动目光；图像来自馆方展页，现场位置未核。'}
};

;
// orsay-room42.js
// The work record currently says "not on display". This is a study stop in
// room 42's walkable shell, not an assertion about the room's current hanging.
window.ORSAY_ROOM42_NOTE = {
  id:'signac1892wellArchive',room:'42',readerOnly:true,locationScope:'archiveContext',
  checkedAt:'2026-10-24',artist:'保罗·西涅克',title:'《井边的女人》：一张未展出的纸本',
  original:'Femmes au puits',year:'1892',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vjv1buzw5z0dkn4.jpg',
  imagePage:'https://www.musee-orsay.fr/en/artworks/femmes-au-puits-218396',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Michèle Bellot；馆藏号 RF 37071 Recto。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/femmes-au-puits-218396',
  extraSource:'https://collections.louvre.fr/ark:/53355/cl020039064',
  extraSourceLabel:'卢浮宫纸本档案 ↗',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne',
  question:'看见一件作品的馆藏档案，就等于在展厅看见它吗？',
  short:'先看纸上的人物、井与道路，再读馆方的陈列状态：这张画目前未在展厅展出。',
  chapters:[
    {title:'先辨认媒介，再看画面',text:'馆方把这件 1892 年的作品记录为水彩、黑墨、石墨与钢笔画，尺寸只有 19.6 × 28.7 厘米。看人物、井和远处景色如何在小纸面里排开；纸上轻重不同的痕迹，和油画厚重的色点不是同一种制作过程。'},
    {title:'从构思到观看',text:'卢浮宫纸本档案称它是这幅构图的最初构思。画面中的井与人物让日常劳动成为可观察的主题。试着追随道路和人物的方向：你是先注意动作，还是先看远景？这里讨论的是纸本作品本身，并不声称它挂在 42 厅。'},
    {title:'目录不等于当季墙面',text:'奥赛作品页标明“当前未在展厅展出”；卢浮宫联合馆藏目录将它列在纸本艺术部管理的奥赛博物馆藏品中，并注明可预约在纸本阅览室查看。这些是馆藏与查阅信息，不是 42 厅的展出位置。2026 夏季导览图画出了 42 厅编号；馆方德尼专题展讯则明确把相邻的“版画与素描陈列室”定在 41 厅。馆方另一些现行作品页仍标“41–42 厅”合并范围，却同时写明纸本保存在卢浮宫纸本部门；这类标签无法确定单件今天挂在哪一间。真实漫游应把 42 厅当季陈列留为待核，等逐件单厅记录或可辨厅号的现场证据出现再补。'}
  ],focus:{x:50,y:50,label:'纸本中的人物与道路',note:'观察人物、井口和远景之间的视线关系；此图仅在数字导览中展示。'}
};

;
// orsay-room43.js
// The current collection record locates The Talisman in Galerie Françoise Cachin,
// not specifically room 43. This is a thematic digital guide, not a wall placement.
window.ORSAY_ROOM43_NOTE={
  id:'serusier1888talisman',room:'43',readerOnly:true,locationScope:'gallery',checkedAt:'2026-10-27',
  artist:'保罗·塞吕西耶',title:'护身符：爱之林中的阿旺河',original:'Le Talisman, Paysage au Bois d’Amour',year:'1888',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/piy1butm7po1740.jpg',
  imagePage:'https://www.musee-orsay.fr/en/artworks/le-talisman-paysage-au-bois-damour-8028',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-talisman-paysage-au-bois-damour-8028',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-talisman-de-serusier-une-prophetie-de-la-couleur',
  extraSourceLabel:'馆方 2019 年材质研究 ↗',
  question:'走进阿旺桥派区域前，一幅风景怎样变成一份绘画宣言？',
  short:'先找河流、树和小径，再看它们如何被一块块颜色重新组织。',
  chapters:[
    {title:'先把它当作一块小风景看',text:'这幅油画画在约 27×21.5 厘米的木板上。先找左上方树林、横穿的路径、河边山毛榉与右侧远处的磨坊；再找河面映出的蓝色树干。它仍有地点和景物，不是任意排列的抽象色块。馆方说，塞吕西耶在 1888 年 10 月的阿旺桥户外作画，背面也写有在高更指导下完成的记录。小画板首先是一次具体的绘画实验，后来才变成美术史里的“宣言”。'},
    {title:'颜色为何能离开物体的本色',text:'试把目光停在相邻的黄、蓝、红色面，再退远一步看它们怎样重新变成树与阴影。奥赛将这种方法解释为用“色彩的等值”表达所见和所感，而不逐一复制自然的本色。2018 年的馆方技术研究发现，颜料之间很少相互混合，也没有用于先勾构图的底稿。那不是“画家不会画准”的证据，而是他把色彩和形状直接放到木板上的选择；数字图像无法让你亲眼检验颜料层。'},
    {title:'再问谁把它变成“护身符”',text:'塞吕西耶回到巴黎后给年轻同伴看这块画板；他们后来成为纳比派，德尼也收藏过它并在 1903 年叙述那堂绘画课。奥赛提醒，这种起源故事影响了后人理解作品的方式。馆方技术研究还纠正了“画在雪茄盒盖上”的旧说：木板更可能是常见绘画用的杨木板，背面四边做了便于装框的斜边。边看画边问：我们是在看 1888 年的一次现场练习，还是后来不断被讲述的现代艺术开端？馆方现行页只标卡尚画廊，不能证明原作挂在 43 厅。'}
  ],focus:{x:46,y:42,label:'相邻色面',note:'找出黄色、蓝色与红色的接缝，再退远一步看景物怎样重新出现。'}
};

;
// orsay-room44.js
// The current collection record locates this work in Galerie Françoise Cachin.
// A December 2026 museum event names room 44; it does not prove the October wall.
window.ORSAY_ROOM44_NOTE={
  id:'gauguin1898whitehorse',room:'44',readerOnly:true,locationScope:'gallery',checkedAt:'2026-10-27',
  artist:'保罗·高更',title:'白马',original:'Le Cheval blanc',year:'1898',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/drb1buwocg1itgg.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-cheval-blanc-8004',
  imageCredit:'© GrandPalaisRmn (musée d’Orsay)；馆方图像不记录 2026 年的具体挂位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-cheval-blanc-8004',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-09-03/week-end-anniversaire',
  extraSourceLabel:'馆方活动 ↗',
  question:'白马为何看上去发绿？',
  short:'顺着溪流从前景向上看，再观察植物怎样围出一个没有地平线的空间。',
  chapters:[
    {title:'从水流进入画',text:'马站在贯穿画面的溪流中，树枝、花朵与两名远去的骑者围着它排列。馆方指出画里没有天空和地平线，纵向叠放的形象使深度变浅。先沿溪流看，再从树枝绕回来，会发现视线一直留在画面内。'},
    {title:'绿色不是失误',text:'白马的身体沾上周围植被的绿色。馆方记载，委托者据说因马“太绿”而拒收；但对高更来说，这种颜色恰好帮助他把动物、植物和水面编进同一装饰结构。蓝绿与橙粉相接，也让身体和树丛既可分辨又相互呼应。'},
    {title:'关于“塔希提”的边界',text:'作品来自高更第二次塔希提之行，但馆方明确说它不是某个真实场景的记录，而是想象、综合后的景观。关于白马的精神象征，馆方使用的是“可能”而非定论；不要把画家的想象直接当成当地文化的完整呈现。10 月 23 日更新的作品档案仍只写“卡尚画廊”；12 月活动预告将其列在 44 厅，不能反推 10 月的准确墙位。'}
  ],focus:{x:49,y:56,label:'马身的绿',note:'比较马背与树叶的绿色，再看橙粉色骑者如何拉开层次。'}
};

;
// orsay-room45.js
// The current museum record places this work in Galerie Françoise Cachin,
// not specifically room 45. The theme is from the 2026 summer guide.
window.ORSAY_ROOM45_NOTE={
  id:'redon1901frieze',room:'45',readerOnly:true,locationScope:'gallery',checkedAt:'2026-10-27',
  artist:'奥迪隆·雷东',title:'花卉饰带：粉色雏菊',original:'Frise de fleurs, marguerite rose',year:'1901',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ank1bviboo1ey8w.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/frise-de-fleurs-marguerite-rose-25629',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/frise-de-fleurs-marguerite-rose-25629',
  question:'一条花卉饰带为什么适合沿着房间的墙慢慢看？',
  short:'先注意这幅画的长宽，再追踪花与叶怎样沿水平方向展开。',
  chapters:[
    {title:'用身体读一幅横长的画',text:'馆方记录它高 35 厘米、宽 165.5 厘米。先在数字图像上选一朵粉色雏菊，再沿花叶向左右移动视线：这么长而低的画，原本不是要求观众一直站在一个“最佳正面”。它为多梅西城堡一间房的装饰而订制，1899 年受托、1901 年完成。如今在屏幕里放大成普通画幅，容易抹去它原先依赖墙面与身体移动的比例。'},
    {title:'四种媒材怎样留在同一画布',text:'馆方登记油彩、蛋彩、炭笔和粉彩共同用在这条饰带上。请分别找色面、细线与较松散的边缘；仅凭压缩图像不能可靠判定每一笔对应哪种材料，但能观察这些不同质感怎样让花与叶既可辨认，又不像植物图鉴。馆方目录在画框背面记录了“左侧窗边”位置字样，这是原委托室内的安装线索，不是奥赛今天展墙的方位。'},
    {title:'从一间房拆下来，信息还剩多少',text:'作品曾属于罗贝尔·德·多梅西男爵的收藏，1988 年以抵缴遗产税方式进入国家收藏。它的题名和背面标记保留了原室内的一角信息，却没有给我们完整的壁面顺序、家具或观看路线。沿卡尚画廊去看塞吕西耶的小画板：一个以有限面积把风景压成色块，一个把花卉拉长到需要视线沿墙移动。比较的是画面与身体的关系，并不证明两件原作在今天分挂 43／45 厅。'}
  ],focus:{x:53,y:52,label:'粉色雏菊与相邻花叶',note:'沿饰带横向移动视线，比较中心花朵与两边反复出现的色形。'}
};

;
// orsay-room46.js
// This Rivière photograph is explicitly not on display in the current museum record.
// It is a historical collection source for the guide's Chat Noir theme only.
window.ORSAY_ROOM46_NOTE={
  id:'rivierechatnoir1887',room:'46',readerOnly:true,locationScope:'collection',checkedAt:'2026-10-27',
  artist:'亨利·里维埃',title:'《黑猫》歌舞厅：围桌交谈',original:'Le Cabaret du "Chat Noir" – Conversant autour d’une table',year:'1887–1894',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gmn1bw0kvr09a74.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-cabaret-du-chat-noir-conversant-autour-dune-table-22118',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Alexis Brandt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-cabaret-du-chat-noir-conversant-autour-dune-table-22118',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/le-cabaret-du-chat-noir-1881-1897',
  extraSourceLabel:'馆方 1992 年历史专题 ↗',
  question:'从一张围桌照片，怎样看见歌舞厅里的艺术网络？',
  short:'原作未展出。先数桌边的人和目光，再看黑猫歌舞厅如何把交谈、刊物和影戏连接起来。',
  chapters:[
    {title:'先辨认照片能告诉你的事',text:'馆方把这张银盐照片定在 1887–1894 年间，背面题记提到阿尔封斯·阿莱等人。先绕着桌面数人，再看每个人的头部与身体朝向：谁面向邻座，谁像在看向画外？照片留下了一次聚会的可见姿态，却没有录下谈话内容，也不是舞台演出的现场记录。不要把你想象中的笑声或歌曲写成这张照片已经证明的事实。'},
    {title:'一间歌舞厅不只有舞台',text:'奥赛 1992 年的历史专题把《黑猫》放进蒙马特的咖啡馆、舞厅与马戏团环境：诗人、歌曲作者、作家和画家在这里相遇。它还把歌舞厅的《黑猫》刊物、歌曲和影戏分作三条线索；刊物从 1882 年办到 1895 年，借当时兴盛的图文印刷传播新作品。回看这张围桌照片：它能帮助你想象人如何结成社交网络，但无法单凭画面证明桌边每个人为哪一期刊物写过稿。'},
    {title:'步行到可以反复登场的形象',text:'同一历史专题记载，萨利斯和亨利·里维埃发展了彩色影戏，累计上演 45 部节目。现在走向本厅另一处萨利斯锌制剪影数字点：照片保存一次聚会的偶然姿态，剪影却把人物压缩成可在幕布前被反复辨认的轮廓。再步行到 47 厅的鼓手阵列，比较单人形象和群体节奏；这是媒介观察，不表示这几件原作在现场依次陈列。照片馆方页写当前未展出，剪影逐件页只标 46／47 厅合并范围；本数字点与真实展柜位置无关。'}
  ],focus:{x:51,y:55,label:'围桌的人群',note:'从桌面向四周看，数一数目光、手势和身体方向如何形成交流。'}
};
// The current museum record gives a shared 46/47 range, without assigning this silhouette to either room.
window.ORSAY_ROOM46_SECOND_NOTE={
  id:'salisShadow1886',room:'46',readerOnly:true,locationScope:'sharedRooms',checkedAt:'2026-10-20',
  artist:'亨利·里维埃等',title:'罗多尔夫·萨利斯：歌舞厅创办人',original:'Rodolphe Salis (1851-1897), fondateur et directeur du cabaret',year:'1886–1896',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/uel1bx9s0abfxz4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/rodolphe-salis-1851-1897-fondateur-et-directeur-du-cabaret-123418',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/rodolphe-salis-1851-1897-fondateur-et-directeur-du-cabaret-123418',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/2026-04/Fonds_Archives_MO_Presentation_20260403_0.pdf',extraSourceLabel:'馆方 2026 档案目录 ↗',
  question:'怎样把一个歌舞厅创办人变成观众一眼认出的舞台人物？',
  short:'馆方现行档案只标“五层 46 与 47 厅”，未标明这一剪影在哪个展柜；请在数字图像中观察，而不要把脚下的点当作原件位置。',
  chapters:[
    {title:'先看轮廓怎样识人',text:'作品页把它定为 1886–1896 年间剪裁并上色的锌制人影，高 47.5 厘米、宽 16.5 厘米，表现黑猫歌舞厅创办人罗多尔夫·萨利斯。先沿外轮廓辨认头部、服装与姿态，再找内部有哪些涂色细节；肖像能被辨认，不一定需要油画那样的明暗塑形。'},
    {title:'从社交人物到表演形象',text:'刚才的歌舞厅照片记录一群人围桌交谈；这件剪影则把其中一个有名字的人变成可被反复呈现的形象。馆方历史专题说，萨利斯与里维埃发展了彩色影戏。比较照片和剪影：前者让你看见一次聚会，后者为了登台必须舍弃多少偶然细节？这只是媒介比较，不表示照片与剪影在现场相邻。'},
    {title:'一件肖像，一组会登场的角色',text:'馆方档案目录记载：2003 年购入 42 件锌制剪影，2006 年又入藏 7 件，总计 49 件。这是馆藏数量，不等于当季展出数量。萨利斯是其中可识别的人物之一；单看一张物件照片，无法复原灯光、幕布和操作者如何让角色登场。2003 年这批剪影的作品页只给出 46／47 厅合并范围，未提供逐件展柜；后入藏的 7 件也不能据此定位。继续走到 47 厅比较鼓手阵列：单人形象怎样变成集体节奏？'}
  ],focus:{x:51,y:48,label:'萨利斯的剪影轮廓',note:'先只描出外缘，再找彩绘细节；区分“锌片本身”和它在影戏中的可能效果。'}
};

// The museum locates this shadow-theatre figure only within the combined 46/47 range.
window.ORSAY_ROOM46_ZOLA_NOTE={
  id:'zolaShadow1886',room:'46',readerOnly:true,locationScope:'sharedRooms',checkedAt:'2026-10-27',
  artist:'亨利·里维埃等',title:'同一个左拉：黑猫影戏剪影',original:'Émile Zola (1840–1902), romancier',year:'1886–1896',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/dls1bxa0suhwekg.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/emile-zola-1840-1902-romancier-123437',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆藏号 ODO 2003 1 1。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/emile-zola-1840-1902-romancier-123437',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/emile-zola-713',extraSourceLabel:'马奈《左拉》· 14 厅 ↗',
  question:'同一个作家，为什么在油画里坐在书桌旁，在影戏里只剩一条轮廓？',
  short:'先沿锌制人物的外缘看肖像如何被简化；再回想底层 14 厅马奈画中的书桌、蓝色小册子和人物姿态。',
  chapters:[
    {title:'先看一件能登场的物件',text:'馆方将这件左拉像记为 1886–1896 年间剪裁并上色的锌制剪影，高 51 厘米、宽 17.5 厘米。只看图像外缘：头部、衣着和站姿保留了哪些可辨认的特征？锌片的材料和窄长形状提醒我们，它不是一幅供人近看笔触的肖像画。'},
    {title:'回想十四厅的书桌',text:'马奈 1868 年的油画把左拉放在工作室般的环境：人物坐着，桌上有他为马奈辩护的蓝色小册子。这里的人物身份靠书、画和室内物件共同建立。影戏剪影则须在更远的观看距离里迅速让人认出角色；比较它删掉了哪些背景信息。这是两种媒介的观看练习，并不说明剪影直接依据马奈的画制作。'},
    {title:'一条真实可走的比较路线',text:'从底层 14 厅读完马奈《左拉》，沿可走路线到五层卡尚画廊，再进入 46 厅数字学习站。馆方仅将这件剪影定位在 46／47 厅合并范围，没有指定它在 46 厅，也没有公开十月的展柜位置。游戏中的图像台是非现场设施；你走过的跨层路线是真正触发比较的条件，不能换算成两件原作的实际距离。'}
  ],focus:{x:50,y:45,label:'左拉的轮廓',note:'先描外缘，再找内侧涂色；把能辨认的形态与尚需文字说明的身份分开。'}
};

;
// orsay-room47.js
// The museum record gives a shared 46/47 location; the current case or screen is unknown.
window.ORSAY_ROOM47_NOTE={
  id:'caranDrums',room:'47',readerOnly:true,locationScope:'sharedRooms',checkedAt:'2026-10-19',
  artist:'卡朗·达什',title:'冲锋的鼓手',original:"Tambours montant à l'assaut",year:'1886—1896 年间',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ufw1bxco1cs62jk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/tambours-montant-lassaut-123577',
  extraSource:'https://www.musee-orsay.fr/fr/collections/le-cinema-dans-le-parcours-permanent',extraSourceLabel:'电影与奥赛 ↗',
  question:'在电影出现前，怎样让静止的剪影给人运动的感觉？',short:'顺着一排鼓手看过去：身体姿态为什么像被分成了连续的节拍？',
  chapters:[
    {title:'一排剪影就是一种节奏',text:'这是剪裁并上色的锌制人影，不是一张电影胶片。鼓手沿横向排开，姿势、鼓和兵器把目光推向同一方向。我们看到的是静止的物件，却会在脑中接续它们的动作。先想想：如果改变排列顺序，冲锋还成立吗？'},
    {title:'从表演到放映',text:'奥赛的电影专题把黑猫歌舞厅的锌制剪影、光学玩具、灯光放映与早期电影放在一条叙事中。它们技术不同，却都需要时间和观众的眼睛参与。这里的剪影更靠近现场表演；电影把影像记录与投射结合，观看关系随之变化。'},
    {title:'电影展区不能只理解为一面墙',text:'馆方 2026 导览图将 47 厅标为 1895—1914 年电影；馆方文章指出电影是物件、放映装置、集体观看和空间的组合，很难像画那样直接挂在墙上。这件剪影的作品页只标“46 与 47 厅”，所以在本 Demo 中它是两厅范围的数字线索，不宣称它就在你面前的某个展柜。文章仍称“露西·德雷福斯”为当前节目，但馆方另一展讯将该节目列为 2025 年 3 月 25 日至 10 月 5 日的 47 厅放映；2026 年具体节目尚未核实。'}
  ],focus:{x:50,y:55,label:'鼓手阵列的方向',note:'从左到右追踪鼓、身体和步伐的重复：哪里出现了节奏变化？'}
};
window.ORSAY_ROOM47_NOTE.imagePage=window.ORSAY_ROOM47_NOTE.source;

// The museum assigns this zinc silhouette to the combined 46/47 range only.
// The second learning point is digital and does not locate a current case.
window.ORSAY_ROOM47_SECOND_NOTE={
  id:'caranHorseMurat',room:'47',readerOnly:true,locationScope:'sharedRooms',checkedAt:'2026-10-27',
  artist:'卡朗·达什',title:'骑马人物：真的是缪拉吗？',original:'Figure à cheval (Murat ?)',year:'1886—1896 年间',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/why1bxal04oike8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/figure-cheval-murat-123478',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆方藏品号 ODO 2003 1 34。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/figure-cheval-murat-123478',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/tambours-montant-lassaut-123577',extraSourceLabel:'同组鼓手剪影 ↗',
  question:'一名骑者与一排鼓手，分别怎样让静止的锌片显得在运动？',
  short:'先看骑者和马的外轮廓，再步行回看鼓手阵列。馆方题名的“缪拉？”带着问号，身份尚未确定。',
  chapters:[
    {title:'把名字的问号留在画面旁',text:'馆方把这件高 53.5、宽 49 厘米的物件登记为剪裁并上色的锌制剪影，题名写“骑马人物（缪拉？）”。先遮住题名，只沿外缘辨认马、骑者和向前的姿态；仅凭轮廓你能认出“骑马”，却未必能认出具体历史人物。题名中的问号是馆方保留的不确定性，不应在讲解里删掉。'},
    {title:'一件物件要经过谁的手',text:'作品页除了卡朗·达什，还列出巴拉工坊与勒巴伊夫公司为执行者。先把它看作有实体厚度的锌片，再想一想剪裁、上色、操作和投光分别会怎样影响观众最终看见的影子。逐件档案只证明材质、尺寸与参与制作的人；没有交代此件某次演出的实际灯光、幕布或出场顺序，因此数字画面不能复原演出。'},
    {title:'走回鼓手阵列，比较两种动作',text:'在本厅另一处《冲锋的鼓手》数字点，重复寻找外轮廓：鼓手靠一组人物的横向排列形成节拍；这一骑者用马和人合成一个更宽的动作单位。两件档案都只标五层 46／47 厅合并范围，不能断言原件同在 47 厅或实物彼此相邻。你在 Demo 中走的几步，只是让“单个形象与重复队列”成为可亲自比较的问题。'}
  ],focus:{x:53,y:52,label:'马与骑者的连接轮廓',note:'先遮住题名找动作，再读“缪拉？”这个尚未确认的身份。'}
};

;
// orsay-rodin-terrace.js
// The museum's current record places this work on the middle-level Rodin terrace.
// The scene and viewing position are schematic; the sculpture is opened as a digital guide.
window.ORSAY_RODIN_TERRACE_NOTE={
  id:'rodinGatesOfHell',room:'罗丹平台',readerOnly:true,locationScope:'terrace',checkedAt:'2026-10-19',
  artist:'奥古斯特·罗丹',title:'地狱之门',original:'La Porte de l’Enfer',year:'1880–1917',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hcv1bxdoed74hmo.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/porte-de-lenfer-15645',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  source:'https://www.musee-orsay.fr/fr/oeuvres/porte-de-lenfer-15645',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/2024-04/La%20porte%20de%20l%27Enfer_Ch%201_Le%20projet%20mus%C3%A9ographique.pdf',
  extraSourceLabel:'馆方平台设计访谈 ↗',
  question:'为什么一件雕塑需要你退后、抬头，甚至回望整座车站？',
  short:'先把它当成一扇约六米高的门，再留意门上的人物怎样各自挣扎。',
  chapters:[
    {title:'先量出身体与作品的距离',text:'馆方档案记录这件石膏高浮雕总高 635 厘米、宽 400 厘米。它不像一幅可在眼前看完的画：从平台上走近时，要先看整体轮廓，再抬头寻找最上方的人物。数字图像把它缩进屏幕，现场尺度仍要靠身体感受。'},
    {title:'一扇没有成为入口的门',text:'国家在 1880 年向罗丹订制此门，原拟用于一座未建成的装饰艺术博物馆。题材与但丁《神曲》有关；他不断改动众多人物，门逐渐成为可以反复生成独立雕塑的工作场。观察人物时，可以想想“门”作为建筑构件与作为想象空间之间的张力。'},
    {title:'位置也在讲艺术史',text:'馆方平台设计访谈说，作品曾背靠大厅尽头一座塔，观众在转弯时突然发现它。2022 年重新开放的平台将《地狱之门》转向中央大厅轴线，让入馆的人能从远处望见，并以底座抬高，让人从下方向上观看。先从入口想象远望，再走到平台回头看中轴：这件作品的意义也来自你刚走过的路线。眼前数字图像台的位置不是雕塑的实测站位。'}
  ],focus:{x:51,y:22,label:'门顶的人物与下方群像',note:'先看门顶，再把视线慢慢移向下方；比较人物怎样形成不同方向的运动。'}
};
window.ORSAY_RODIN_MINOTAUR_NOTE={
  id:'rodinMinotaur1885',room:'罗丹平台',readerOnly:true,locationScope:'terrace',checkedAt:'2026-10-27',
  artist:'奥古斯特·罗丹',title:'米诺陶',original:'Minotaure',year:'约 1885',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/kba1butsduwyurk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/minotaure-15630',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean',
  source:'https://www.musee-orsay.fr/fr/oeuvres/minotaure-15630',
  question:'同在罗丹平台，一件三十多厘米的青铜为何要你换一种观看距离？',
  short:'先靠近看身体的缠绕，再退开想想六米高的《地狱之门》怎样组织人物。',
  chapters:[
    {title:'把尺度放回身体旁边',text:'馆方记录这组青铜高 32.6 厘米、宽 30.3 厘米；《地狱之门》则高约 6.35 米。先靠近看两个人物与岩石怎样挤在小小的体积里，再回想站在巨门前不得不抬头、退后的感觉。两个数字图像点的距离不是原作实测展位。'},
    {title:'神话名称不是唯一读法',text:'馆方编目除《米诺陶》还列出“牧神与宁芙”“牧神与女子”等旧名。先观察头部、身体接触与姿态，再看标题怎样引导你把形象读成不同的神话角色；不要把其中一个名称当成作品一开始就固定的完整故事。馆方记载此件为砂型铸造的青铜。'},
    {title:'同一平台上的两种作品生命',text:'《地狱之门》始于 1880 年委托，成为罗丹长期改动人物的巨大工作场；《米诺陶》是约 1885 年的小型青铜组像，馆方档案记录国家于 1910 年购入。把两件并看，可以问人物如何在不同尺度与媒材中组织身体，但现有资料并未证明这件《米诺陶》是巨门的组成部分或从巨门直接发展而来。馆方只确认两者同属罗丹平台范围，准确底座与相对距离待核。'}
  ],focus:{x:51,y:55,label:'人物交缠与岩石接触处',note:'看两个人物各自如何把重量交给岩石，再退开看整体外轮廓。'}
};

;
// orsay-room67.js
// These Musée d'Orsay artwork pages showed "Niveau médian, Salle 67" on 2026-10-15.
// The wall positions in orsay.html are illustrative, not a record of the current hanging.
window.ORSAY_ROOM67 = [
  {
    id:'cezanneAuvers', room:'67', artist:'保罗·塞尚', title:'奥维尔乡村路', original:'Route de village, Auvers', year:'1872—1873',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/qng1butmazoikao.jpg',
    imagePage:'https://www.musee-orsay.fr/fr/oeuvres/route-de-village-auvers-8046',
    imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
    source:'https://www.musee-orsay.fr/fr/oeuvres/route-de-village-auvers-8046',
    question:'同样画乡间道路，塞尚为什么让路看起来走不出去？',
    short:'先沿着路向画里走，再看房屋和墙如何截住视线。',
    chapters:[
      {title:'道路把目光带进去，又拦下来',text:'路是这幅风景的入口，但它向远处收紧后，很快被墙和房屋挡住。画面里没有来往行人，也看不见炊烟。你可以先顺着道路读画，再回头看两旁沉重的房屋：这条路提供方向，却没有给出开阔的出口。'},
      {title:'跟毕沙罗一起画，却有自己的结构',text:'馆方指出，塞尚在 1872 至 1874 年间到蓬图瓦兹与毕沙罗一起作画，逐渐接近印象派的户外风景题材。这幅画的笔触厚、颜色仍偏沉，房屋与道路像互相挤压的形体。和毕沙罗相比，他更在意画面的构造，而不只是某一刻的光。'},
      {title:'同一条“道路”，两种观看方法',text:'走到本厅毕沙罗的《恩纳里路》再比较。两幅画都以道路组织空间，但毕沙罗把人物、土地和天空留在同一个开阔世界里；塞尚让建筑封住视线。所谓风格变化，可以从这些可指认的安排开始理解，而不只靠“印象派”“后印象派”的标签。'}
    ],focus:{x:54,y:57,label:'道路消失处',note:'顺着路的边线向里看，指出视线被哪一片墙或房屋截住。'}
  },
  {
    id:'pissarroEnnery', room:'67', artist:'卡米耶·毕沙罗', title:'恩纳里路', original:"Route d'Ennery", year:'1874', checkedAt:'2026-10-26',
    file:"Camille Pissarro, Route d'Ennery, 1874, RF 1973 19, Musée d'Orsay.jpg",
    imageCredit:'图像：Wikimedia Commons 对应作品文件；馆方逐件页确认本作在 67 厅。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/route-dennery-370',
    question:'这幅看起来安静的乡村风景，为什么画进一条刚修好的路？',
    short:'先找画面中央的车和行人，再沿抬高的道路走到右边的小桥。',
    chapters:[
      {title:'在慢慢经过的车旁停下',text:'这张横幅画把灰蓝的天空压成一条宽带，让草地与道路向两边展开。沿画面中部找马车，再看即将与它擦身而过的行人：人物很小，脚步与车速却让你感觉到时间。退后一步，横向构图又让这些动作显得缓慢。馆方正是从车与行人的交错，解释画面为何同时有运动和稳定。'},
      {title:'田园里也有刚建成的设施',text:'馆方指出，这条路连接毕沙罗一家住过的蓬图瓦兹埃尔米塔日街与恩纳里方向；画面右侧的小桥和抬高的道路当时刚修过。请走到画面右边，找找桥与路的接缝：你最初把它们看成“自然风景”的一部分了吗？毕沙罗面向邻近村镇，保留乡间的安静，也让现代道路融进其中。读这幅画时，不必把乡村与现代生活简单分成两个世界。'},
      {title:'同一条路，可以写出两种历史',text:'馆方将路上的农人联系到库尔贝、米勒关注的乡村人物；1878 年的评论也强调毕沙罗风景中持久的空间感。现在走到本厅塞尚《奥维尔乡村路》的数字点：那里道路很快被房屋截住，几乎不见行人。两幅画都来自十九世纪的郊乡经验，却让你以不同速度、从不同方向进入画面。先指出路、建筑和人的位置，再决定“印象派风景”这个标签能解释多少。'}
    ],focus:{x:52,y:64,label:'马车、行人与抬高的道路',note:'从马车移向右侧小桥，找出刚修过的路怎样融入乡间。'}
  },
  {
    id:'renoirGladioli', room:'67', artist:'皮埃尔－奥古斯特·雷诺阿', title:'唐菖蒲', original:'Glaïeuls', year:'约 1885', checkedAt:'2026-10-27',
    file:'Pierre-Auguste Renoir - Glaïeuls.jpg',
    imageCredit:'图像：Wikimedia Commons 对应作品文件；馆方逐件页确认本作在 67 厅。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/glaieuls-8055',
    question:'花卉静物里，什么让一束花看起来正在生长？',
    short:'沿着花茎往上看，再注意花朵与背景交接的边缘。',
    chapters:[
      {title:'先跟花茎向上走',text:'馆方登记画心约 75×54.5 厘米，竖幅让唐菖蒲的长茎成为观看路线。先从花瓶和茎部往上追，到每一朵花开放的方向再停一下；回看背景时，花束有没有把整张画分成不同的空间？静物没有人物行动，画家仍能用植物的上升、倾斜与疏密让眼睛移动。不要从标题推断这是哪一天采下的花，作品档案只给“约 1885 年”。'},
      {title:'让边缘忽清忽柔',text:'近看一朵花与背景相接处，再看另一片叶子的边缘：哪些能一眼辨出形状，哪些像被颜色轻轻吞没？雷诺阿没有把每片花瓣都画成同样坚硬的轮廓。柔和并非缺少结构，色块和重复的花茎仍在组织竖向节奏。数字图像的放大倍率可能改变你对笔触尺寸的感受；退回整体比例再看一次，确认第一眼看到的究竟是花的名字、颜色，还是方向。'},
      {title:'一束花后来怎样进入收藏',text:'馆方记录画布左下有雷诺阿写给拉蒂医生的友情题字，并记载画家在 1885 年以此画支付儿子皮埃尔出生时的医疗费用。这个流转故事解释它为何曾属于医生，却不能从画面的花朵“读出”生产现场或父亲的情绪。1973 年，卡加诺维奇夫妇将它捐给国家收藏。继续走到本厅另外四件数字图像台，比较道路、室内、桥与花束各自怎样带动目光；若再去五层看梵高花卉，需按展厅路线换层步行，不能从本画直接跳转。'}
    ],focus:{x:54,y:35,label:'花与背景的边缘',note:'比较两朵相邻花的边缘：哪里清晰，哪里几乎融进背景？'}
  },
  {
    id:'vuillardSalon', room:'67', artist:'爱德华·维亚尔', title:'三盏灯下的客厅', original:'Le Salon aux trois lampes, rue Saint-Florentin', year:'1899', checkedAt:'2026-10-26',
    file:'Édouard vuillard, il salotto con tre lampade, rue saint-florentin, 1899.JPG',
    imageCredit:'图像：Sailko / CC BY 3.0；授权条款与原图见「图像来源」。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/le-salon-aux-trois-lampes-rue-saint-florentin-109909',
    question:'三盏灯照着三个人，为什么他们看起来仍各在自己的世界？',
    short:'先找米西亚、她的丈夫和摇椅上的朋友，再找钢琴与三处光源。',
    chapters:[
      {title:'先认人，再找他们各自的事',text:'左边翻画册的是米西亚·纳坦松，右边读书的是她的丈夫塔代；摇椅上的罗曼·库吕斯是《白色评论》的剧作家合作者。馆方说，维亚尔从 1893 年起与这对夫妇往来密切，熟悉圣弗洛朗坦街的公寓。三人同处客厅，却没有一个共同动作。先逐个找他们的手与目光，再问：画家给了我们社交场景，为什么没有给出热闹的交谈？'},
      {title:'钢琴、灯和墙纸也占据画面',text:'右侧是米西亚的三角钢琴，上面盖着彩色披巾；黄灯罩的煤油灯在钢琴上，另两盏灯分布室内。馆方认为漫射光让装饰物获得不亚于人物的存在感。沿墙纸的几何边框看一圈，再看地毯与帘幕的闪烁颜色怎样贴近人物轮廓。灯照亮了人，却没有把人从房间里清楚地“剪”出来；物和人的主次需要你自己寻找。'},
      {title:'走出客厅，才看清另一种空间',text:'馆方把这幅画的密集装饰、熟人姿态与舞台般的暧昧空间联系到纳比派的室内美学。作品以胶彩画在纸上再裱到画布；这些材料信息来自馆方目录，不能单独解释画面的心理气氛。读完后走到本厅毕沙罗《恩纳里路》的数字点：那条横向展开的道路让车和行人从你眼前经过，维亚尔却让视线在墙纸、灯与三个人之间来回兜转。两幅作品都在安排你怎样“走进”画面。'}
    ],focus:{x:52,y:46,label:'人物与墙纸相接处',note:'找一处人物轮廓与图案接近的地方，看画家如何让它们既分开又相连。'}
  },
  {
    id:'derainBridge', room:'67', artist:'安德烈·德兰', title:'查令十字桥', original:'Pont de Charing Cross', year:'约 1906', checkedAt:'2026-10-26',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/qkz1butv7jkijds.jpg',
    imagePage:'https://www.musee-orsay.fr/fr/oeuvres/pont-de-charing-cross-10872',
    imageCredit:'图像：奥赛博物馆馆藏页；© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/pont-de-charing-cross-10872',
    extraSource:'https://www.musee-orsay.fr/fr/articles/les-mondes-numeriques-dorsay-303',extraSourceLabel:'馆方「London Calling」研究 ↗',
    question:'一座伦敦的桥，怎样同时变成速度、色彩实验和艺术市场的题材？',
    short:'先找弯曲的河岸与变形的车辆，再比较建筑大色块和水面碎笔触。',
    chapters:[
      {title:'在画面里找到城市的速度',text:'先沿维多利亚河堤的弧线找车辆：奥赛指出，德兰把车身拉得贴合弯曲的河岸，让静止画面产生速度感。道路与建筑是宽阔、平坦的色块；转向天空和泰晤士河，笔触却变得细碎。两种画法在一张画里相遇。你可以用手遮住水面，再遮住道路，比较哪一部分让城市显得稳固，哪一部分让它震动。'},
      {title:'为什么画商让他去伦敦',text:'馆方研究文章记载：莫奈的伦敦系列在 1904 年由画商杜朗－吕厄尔售出后，另一位画商沃拉尔资助德兰赴伦敦作画。1906 年德兰两度前往，留下约三十幅伦敦画。眼前的桥因此不只是画家偶然发现的风景，也处在跨海旅行、画商竞争与城市题材受欢迎的网络中。知道委托背景并不能替你解释每一笔颜色；它让你继续问：画家如何把熟悉的名胜画成自己的东西？'},
      {title:'野兽派如何改变“像”的标准',text:'1905 年秋季沙龙上，德兰与马蒂斯等人的强烈色彩被评论者称作“野兽”；奥赛提醒，野兽派不是一套严密的共同规则，而是让纯色承担表达的相近选择。再看这幅画，桥、车与河岸仍能辨认，颜色却不必服从它们在日常光线下的模样。从 67 厅经 F 交通核回到五层印象派区域，比较那里的莫奈作品怎样用色；两人的伦敦题材则可在馆方延伸资料中数字对照，不能据此认定莫奈的伦敦画就在五层。'}
    ],focus:{x:54,y:58,label:'桥与水面的交界',note:'比较桥面的大片颜色与水面细碎的笔触；它们给画面不同的速度。'}
  }
];
for (const note of window.ORSAY_ROOM67) note.checkedAt ||= '2026-10-15';

;
// orsay-middle-wing-notes.js
// Room assignments come from the linked Musée d'Orsay artwork records. Wall positions remain unknown.
window.ORSAY_MIDDLE_WING_NOTES={
  '69a':{
    id:'bartholdiLibertyRoute',room:'69a',readerOnly:true,locationScope:'exhibitionRoute',checkedAt:'2026-10-19',validThrough:'2027-01-31',
    artist:'奥赛巴托尔迪专题',title:'从 69 展区去寻找《自由》',original:'Auguste Bartholdi · La Liberté éclairant le monde',year:'1889 年青铜版本',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ugo1bvidc1tsy5c.jpg',
    imagePage:'https://www.musee-orsay.fr/fr/oeuvres/liberte-4813',
    imageCredit:'作品图像：© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt；图像不记录 2026 年展厅站位。',
    source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
    extraSource:'https://www.musee-orsay.fr/fr/oeuvres/liberte-4813',extraSourceLabel:'《自由》当前馆方位置 ↗',
    question:'为什么看完中层的建造故事，还要走到底层去找一尊雕像？',
    short:'展览讲一座跨大西洋的巨像；馆方却把这里提到的 1889 年青铜《自由》定位在底层中央雕塑通道。',
    chapters:[
      {title:'先认出两种尺度',text:'展览谈的是高 46 米的纽约自由女神像；图中奥赛馆藏的 1889 年青铜《自由》连基座高约 2.87 米。仔细看火炬、冠冕、法版与断链：相同的象征在人的尺度上可以近看。馆方逐件图像不能说明它现在站在 69a。'},
      {title:'作品页与展讯回答不同问题',text:'馆方展讯把《自由》列作相关作品，展览地址只写“中层 69 厅”；当前单件作品页则把青铜像标在“底层中央雕塑通道”。这两种资料不矛盾：展览可以讨论一件位于另一层的作品。69a／69b 的秋季边界与入口仍未公开。'},
      {title:'路线就是理解的一部分',text:'从这里沿示意门回到中层连接带，向左穿过 67 厅和罗丹平台，走到 F 交通核，再下到底层中央雕塑通道。到达后，再比较小青铜像和中层工坊照片：一个让你看完成的象征，一个让你看制作它的人、材料和工程。不要用展厅菜单瞬间跳过去。'}
    ],focus:{x:50,y:42,label:'火炬与人体尺度',note:'记下火炬、冠冕、法版和断链；下楼后再观察原作。'}
  },
  '68':{
    id:'lautrecSeule',room:'68',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'亨利·德·图卢兹－洛特雷克',title:'独自一人',original:'Seule',year:'1896',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wyq1butvad7tydc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/seule-10906',
    question:'这幅看似私密的油画，怎样与一套公开发行的版画联系起来？',short:'先看床单和黑袜，再查它与《她们》版画集的关系。',
    chapters:[
      {title:'先看见，再避免替她编故事',text:'一个女人倒在凌乱的床上，黑色长袜与浅色床单的褶皱形成强烈对比。画家只用少量线条带出身体与寝具，让姿态比房间细节更先进入视线。请沿袜口、膝部和床单边缘寻找这些线条：它们足以描述身体如何被画出来，却不能告诉我们她的名字、感受或与画家的关系。'},
      {title:'从纸板油画到《她们》版画集',text:'奥赛将这件 31 × 39.6 厘米的纸板油画称为习作，指出它对应 1896 年版画集《她们》中题为《疲惫》的石版画。纸板上的稀薄油彩便于快速落笔，人物轮廓和床单都保留未画满的痕迹。现在问一个媒材问题：一幅似乎记录瞬间的习作，进入可复制、可流通的版画集后，观众对“私密场景”的观看会怎样改变？两件作品的关系来自馆方编目；这个问题是我们提出的解读。'},
      {title:'谁在观看，谁被观看',text:'馆方把《她们》与洛特雷克长期观察妓院里的女性联系起来，并指出他没有采用同时代自然主义作家的道德审判语气。但“不审判”不等于画中人能控制自己如何被看见。再回到画面：没有舞台、顾客或说明人物心情的表情特写，观众仍站在床边向内看。把可见的姿势、馆方确认的创作背景，以及我们对观看权力的追问分开；不要把她简化成某种巴黎夜生活的符号。'}
    ],focus:{x:55,y:58,label:'床单与身体的交界',note:'看浅色床单怎样托住身体；哪一处线条最让你感觉到重量？'}
  },
  '69b':{
    id:'flamantMonduitWorkshop1876',room:'69b',readerOnly:true,locationScope:'room69Exhibition',checkedAt:'2026-10-19',validThrough:'2027-01-31',
    artist:'路易－埃马纽埃尔·弗拉芒',title:'建造自由女神像时的蒙迪工坊',original:'Vue intérieure des ateliers Monduit lors de la réalisation de « La Liberté éclairant le monde »',year:'1876',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zzk1bxanezowrds.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/vue-interieure-des-ateliers-monduit-lors-de-la-realisation-de-la-liberte-eclairant-le-monde-112483',exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',extraSource:'https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-09/Exposition_Bartholdi_livret_gros_caract%C3%A8res.pdf',extraSourceLabel:'馆方展签全文 ↗',
    question:'自由女神像是谁、在怎样的空间里制造出来的？',short:'先看工坊里的人和构件，尝试用身体估计彼此的尺度。',
    chapters:[
      {title:'先把人放回画面',text:'这是一张 1876 年的工坊照片，而不是自由女神像的正面肖像。留意人与金属构件的相对大小：照片让纪念碑在完成、运走之前，先以可加工的部分出现在我们眼前。'},
      {title:'铜板与骨架怎样托起巨像',text:'相纸装裱上的文字印有蒙迪工坊及巴黎地址，并给出像身、手臂和基座的高度。馆方当季展签解释：46 米高的像无法按一般金属雕像整件铸成，工匠把约 2.5 毫米厚的铜板锤压成形，再装到内部金属结构上。结构设计先由维奥莱－勒－杜克承担，他去世后由埃菲尔接手。照片记录的是工程过程的一个时刻，并不能单独证明画面里的每块构件对应哪一步工序。'},
      {title:'从工坊回到奥赛车站',text:'漫游到中层 69 展区时，你也站在一座大型公共工程的内部：奥赛原本是车站。工坊照片和眼前的建筑都让“艺术”显出协作与建造的尺度。馆方作品页仅写中层 69 厅；此 Demo 的 69a／69b 分界、入口和照片展位仍为示意。'}
    ],focus:{x:53,y:53,label:'人与构件的尺度',note:'找出画面中最小的人，再用其身高估计旁边构件的大小。'}
  },
  '70':{
    id:'denisMuses',room:'70',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'莫里斯·德尼',title:'缪斯们',original:'Les Muses',year:'1893',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wxn1butnqyhnn1c.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/les-muses-160',
    question:'为什么一群穿当代衣服的女性，会让你想到古代缪斯和一座神圣树林？',short:'先找到前景穿红衣的玛尔特，再找背对你的另一位玛尔特，最后数树干和远处举手的人。',
    chapters:[
      {title:'先找两个玛尔特，再数出第十位',text:'奥赛指出，画中女性穿的是十九世纪末的衣服，缺少传统缪斯用来表明各自身份的器物。画家 1893 年结婚的妻子玛尔特出现两次：前景一位穿红衣、侧身而坐，另一位背对观众坐在椅上。先找到这两个姿态，再看远处举手的人：馆方称她是一位神秘的“第十位”，而古典神话通常只有九位缪斯。题材的名字给出线索，却没有把每个人的身份逐一钉死。'},
      {title:'用树干和衣纹画出另一种空间',text:'场景取自德尼长期居住的圣日耳曼昂莱露台。粗壮的栗树干把画面分成反复的竖线；树枝、落叶、裙子的花纹与褶皱则形成弯曲的线。请从一根树干往下看，再沿一条衣褶回到人物：两条线怎样让树林与身体连成装饰节奏？馆方强调秋色以大块平涂和轮廓线处理，远景没有把你引进深处；这里的“树林”首先是一张被精心组织的画面。'},
      {title:'从现实公园走向“神圣树林”',text:'画中地点可指认，人物也有真实原型，但德尼让现代公园获得神话的气氛。奥赛把几乎没有纵深的空间称作“神圣树林”，并把远处第十位缪斯的手势与某种启示联系起来；具体启示是什么，画面没有交代。现在沿展厅、雕塑平台与 F 交通核走到 Pavillon Amont 中层，比较卢梭《弄蛇女》的植物如何遮蔽人物。两幅画都用树叶改造观看顺序，但一幅从熟悉的公园生成神话，一幅从巴黎的植物观察构造陌生丛林。卢梭只确认在中层馆翼，数字点间距不是原作距离。'}
    ],focus:{x:48,y:40,label:'树干与人物之间',note:'数一数树干，看看它们如何分隔人物，又怎样把整幅画连成一个图案。'}
  },
  '71':{
    id:'bonnardAlley',room:'71',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'皮埃尔·博纳尔',title:'林荫道',original:'L’Allée d’arbres',year:'1918',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/cvz1bx5u7u69hz4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/lallee-darbres-174095',
    question:'博纳尔怎样让一条路同时通向深处，又留在画布表面？',short:'先顺路走进画面，再沿树影与色块横向回来；同厅还有另一条城市道路可以比较。',
    chapters:[
      {title:'在纵深与表面之间来回走',text:'作品是 1918 年的布面油画，画幅约 71×59 厘米。先从画面下缘顺着道路向内看：两旁的树怎样提示你这是一条可以走的路？然后让目光横向越过道路，看枝叶、地面与光色有没有把视线拦住。此处的“走”是画面给眼睛的方向，不是画中道路的实测地图；馆方逐件页确认题名、年代、媒材和 71 厅，却没有给出真实地点或画家作画时的站位。'},
      {title:'不替画家发明一段回忆',text:'同一条路可以被读成通向远方的空间，也可以被读成颜色与形状在画布上的相邻关系。试着暂时遮住标题，只看树干之间的空隙：你如何判断“路”仍在那里？这是一种从画面出发的形式分析，不等于馆方已经证实博纳尔想画某段私人记忆。作品来源也提醒我们区分两个时间：2011 年国家接受附保留用益权的捐赠，2016 年该权利结束；这不是说画在 2011 年就挂到了今天的 71 厅。'},
      {title:'在同厅比较两条道路',text:'再走到 71 厅《克利希广场》的数字图像台，比较城市街景的车马、人群与这条林荫道怎样分别阻挡视线。前者拥挤、交叉，后者似乎给出向内的通道，但两处都要靠颜色和遮挡安排观看节奏。两件作品的馆方逐件页各自确认 71 厅；这条比较路线只要求你在游戏中走到两处并阅读，不声称原作面对面挂着、画中的道路在巴黎相连，或数字点复现了墙面距离。'}
    ],focus:{x:52,y:62,label:'道路与树影',note:'从画面下缘沿路向里看，记下颜色在哪些地方让你停下来。'}
  },
  '72':{
    id:'bonnardCrepuscule',room:'72',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
    artist:'皮埃尔·博纳尔',title:'暮色（槌球游戏）',original:'Crépuscule',year:'1892',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/pgp1buwoestrcjk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/crepuscule-8021',
    question:'为什么一次家中花园的游戏，看起来既有纵深又像一条装饰饰带？',short:'先找前景的槌球游戏，再看后方白衣人物的圆舞；两组人物的节奏并不一样。',
    chapters:[
      {title:'先走两条观看路线',text:'前景四人围着槌球游戏，横向排列得像一条饰带；后方五位白衣女性却在跳圆舞，动作更快。先沿前景从左向右看，再越过他们寻找后方的旋转。画面有远近，却没有让透视成为唯一的观看路线。馆方辨认这是博纳尔在伊泽尔省大朗普的家庭花园；人物身份来自档案，不必靠猜测表情来编故事。'},
      {title:'1892 年，一次家庭游戏怎样成为形式实验',text:'这幅画在 1892 年独立艺术家沙龙以《暮色》展出。馆方指出，槌球玩家的方格衣纹几乎没有体积，像剪贴到树叶前；大片相近的绿色又把不同深度编进同一张表面。题材仍是夏日乡间活动，处理方式却主动压平空间。请指出衣服与叶子相接的一处边缘：你看到的是身体向后退，还是纹样在前面相碰？'},
      {title:'从印象派题材走向纳比派的画面',text:'博纳尔参与创立纳比派。馆方把作品的平涂和装饰效果与日本版画联系起来，也指出夏日游戏承接了印象派常画的户外闲暇。两者不是互相排斥的标签：同一个题材可以换一种组织颜色、轮廓和空间的方法。走到 70 厅德尼《缪斯们》后，再比较博纳尔用方格衣纹和绿色压平花园、德尼用树干与人物重复构成节奏；两幅画的真实墙位和相对距离均未公开。'}
    ],focus:{x:55,y:53,label:'方格衣纹与后方白衣圆舞',note:'先沿前景方格衣服横向看，再越过人物找后方白衣圆舞；哪一处让远近变得不确定？'}
  }
};
for(const note of Object.values(window.ORSAY_MIDDLE_WING_NOTES))note.imagePage=note.source;
window.ORSAY_ROOM68_SECOND_NOTE={
  id:'lautrecLeLit1892',room:'68',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
  artist:'亨利·德·图卢兹－洛特雷克',title:'床',original:'Le Lit',year:'约 1892',
  imageUrl:'https://upload.wikimedia.org/wikipedia/commons/1/12/Lautrec_in_bed_1893.jpg',
  imagePage:'https://commons.wikimedia.org/wiki/File:Lautrec_in_bed_1893.jpg',
  imageCredit:'图像：Wikimedia Commons 公有领域翻拍；馆方 CDN 此件暂返回 500。作品年代采用馆方“约 1892”，不采用 Commons 文件名的 1893。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-lit-704',
  question:'两个人的面孔只露出一点，洛特雷克却怎样让她们成为画面中心？',
  short:'先找两张相向的脸，再沿枕头、白被和红毯看视线怎样收拢。',
  chapters:[
    {title:'先看见两张脸',text:'画面里两人同卧一床，脸朝向彼此，身体大部分藏在被褥里。枕头和白被占了很大面积，却把视线推回两张脸之间。先描述她们的距离、朝向与眼睛位置；我们不能仅凭图像确定她们此刻说了什么或以后怎样生活。'},
    {title:'床单为何不是空白背景',text:'馆方把作品记为约 1892 年，油画绘于纸板，再裱到木板上。白色枕被不是平均涂满：浅蓝、暖黄与快速线条让褶皱起伏；右下的红色把画面压住。比较两张脸之间的浅色空隙与红毯的面积：画家让床这个环境承担了人物关系的节奏。材料和尺寸来自馆方，色彩与构图是画面分析。'},
    {title:'再走到《独自一人》',text:'本厅另一处数字导览的《独自一人》作于 1896 年，画中只有一位侧卧者。走回去比较：在《床》里，两张脸使你在人物之间往返；在《独自一人》里，姿势、床单与画面边缘让你停在一个人的身体上。两画的场景都与洛特雷克观察的巴黎现代生活有关，但不能把画中人物认作同一人，也不能把一幅画当作另一幅的“前后剧情”。馆方现行页确认两作均在 68 厅，真实墙位未公开。'}
  ],focus:{x:53,y:46,label:'两张脸与枕头之间',note:'从左边的脸移到右边，再沿白色枕被绕一圈；哪一处让你的视线停住？'}
};
window.ORSAY_ROOM68_JANE_NOTE={
  id:'lautrecJaneAvril1892',room:'68',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
  artist:'亨利·德·图卢兹－洛特雷克',title:'舞动的简·阿夫里尔',original:'Jane Avril dansant',year:'约 1892',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/dna1bv02ycpqibk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/jane-avril-dansant-7998',
  imageCredit:'作品图像：© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；图像不记录 2026 年厅内挂位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/jane-avril-dansant-7998',
  question:'为什么画面只用少量笔触，你仍能感到舞者正在移动？',
  short:'先顺着身体与双腿的方向看，再找大块未画满的纸板和后方两个人。',
  chapters:[
    {title:'先让眼睛跟上舞步',text:'简·阿夫里尔的身体和双腿形成斜向的运动线。先沿头、躯干和双腿看一遍，再看舞台后方几乎空白的纸板：你会发现，画家没有把每个动作细节画满，仍让姿势显得轻快。馆方称她在舞台上以富于活力和优雅的独舞著称；画中保留的是被选择的一个瞬间。'},
    {title:'纸板与稀释油彩怎样留下速度',text:'馆方将此作记为约 1892 年的纸板油画，高 85.5、宽 45 厘米。洛特雷克用松节油稀释油彩，以省略而流动的笔触概括舞者和周围环境；后景的纸板几乎没有覆盖。找到腿部的一笔，再找背景的一处留白：这不是“没画完”的简单缺陷，而是让身体的运动比场景细节更先被看见的画法。'},
    {title:'从舞台走到同厅的床边',text:'馆方指出，后方两人中男子是经纪人 Warner，戴帽女子的身份未确认；简本人还出现在 1893 年 Divan Japonais、Jardin de Paris 的招贴中。现在亲自走到《床》和《独自一人》的数字点：这里有姓名、舞台与公开表演，那两幅则让身体处在床边的私人空间。比较身体朝向、背景留白和观众被安排的位置，不把三幅画中的人编成同一段传记。馆方现行页确认三作在 68 厅，实际挂位和相互距离未公开。'}
  ],focus:{x:51,y:56,label:'舞者的腿与留白',note:'沿双腿的笔触移动目光，再看后景两个人；留白让你先注意谁？'}
};
window.ORSAY_ROOM70_SECOND_NOTE={
  id:'bonnardWhiteCat1894',room:'70',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'皮埃尔·博纳尔',title:'白猫',original:'Le Chat blanc',year:'1894',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zas1bxpq1tcx068.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-chat-blanc-8019',
  question:'这只猫为什么被画得不像真实的身体比例，却仍让人一眼认出它？',
  short:'先沿拱起的背与伸长的腿看轮廓，再问：博纳尔在哪些地方主动改变了自然形状？',
  chapters:[
    {title:'先看姿态，再看变形',text:'猫弓起背，头缩进肩部，腿被拉得很长。它像是在防备什么，也像在表演一个滑稽动作；画面没有告诉我们它当时究竟看见了什么。先用眼睛追踪背部到四肢的线条，比替它编情节更能说明画家的选择。'},
    {title:'画家反复调整一只猫',text:'馆方记录，博纳尔在准备画稿中试过不同的腿部形状；对原作的 X 光检查也显示多次修改。这不是因为他无法画得准确：他借夸张的弧线制造幽默，让我们同时认出熟悉的宠物和一个几乎像图案的怪物。作品是 1894 年的纸板油画，高约 52 厘米。'},
    {title:'走到《缪斯们》再比较',text:'同厅的德尼《缪斯们》用树干、衣纹和人物排出装饰节奏；博纳尔则把一只猫的轮廓压向浅浅的画面。两件作品都属于纳比派语境，却没有使用同一套题材。你可以比较：哪一幅主要靠重复，哪一幅主要靠变形？奥赛现行作品页把两件都标在 70 厅，但没有给出它们的墙位、间距或面对方向。'}
  ],focus:{x:52,y:47,label:'弓背与细长的腿',note:'从猫背最高处沿曲线走到脚掌，找出最不像自然比例的一段。'}
};
window.ORSAY_ROOM70_SECOND_NOTE.imagePage=window.ORSAY_ROOM70_SECOND_NOTE.source;
window.ORSAY_ROOM71_SECOND_NOTE={
  id:'bonnardPlaceClichy1894',room:'71',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
  artist:'皮埃尔·博纳尔',title:'克利希广场',original:'Place Clichy',year:'约 1894–1895',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/thv1buzqchzacjk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/place-clichy-174032',
  imageCredit:'作品图像：© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；图像不记录奥赛 2026 年挂位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/place-clichy-174032',
  question:'为什么一幅巴黎广场画，前景的人物比广场本身更先抓住目光？',
  short:'从前景花帽、白马和建筑暗影之间寻找空间，再与本厅的林荫道比较。',
  chapters:[
    {title:'从人群走进广场',text:'先在前景找几顶饰花帽，再看画面中央的白马和后方深色建筑。题名指向巴黎克利希广场；馆方索引还列出“林中马匹与少女”这一旧题名。我们能从图像辨认人物、马和街景，却不能凭帽子猜出每个人的姓名或交谈内容。'},
    {title:'前后层次怎样被挤到一起',text:'画面上缘横向展开，前景人物却切断了通向远处的视线。白马的浅色身体夹在人物与暗色背景之间，像一道让眼睛停下的亮带。比较它与 1918 年《林荫道》：两件都有远近线索，但这幅城市画用密集的身体和帽子阻住视线，林荫道则让道路带你往里走。这里是对画面组织的分析，并非馆方对画家意图的直接陈述。'},
    {title:'十九世纪都市生活成为画面问题',text:'馆方把此作记为约 1894–1895 年，画幅约 47 × 56 厘米；《林荫道》则作于 1918 年。走回本厅另一处数字台，比较城市人群与树木道路：哪些形状承担节奏，哪些物体帮助你定位空间？同一画家不必只用一种观看方法。馆方现行页确认两件作品同在 71 厅，但真实挂位与距离未公布。'}
  ],focus:{x:56,y:56,label:'花帽、白马与暗色街景',note:'从最亮的白马移向前景帽子，再看暗色建筑；你的视线在哪一步停下来？'}
};
window.ORSAY_ROOM72_SECOND_NOTE={
  id:'bonnardWomanCat1891',room:'72',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
  artist:'皮埃尔·博纳尔',title:'花园里的女人：坐着的女人与猫',original:'Femmes au jardin : femme assise au chat',year:'1891',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gfp1buwoexiqoio.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-femme-assise-au-chat-8022',imageCredit:'作品图像：© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；图像不记录奥赛 2026 年挂位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-femme-assise-au-chat-8022',
  question:'为什么一位女人和一只猫被放进这么窄、这么高的画面？',
  short:'先看竖长画幅，再找人物、猫和植物怎样挤在同一片装饰表面。',
  chapters:[
    {title:'先看画幅决定了什么',text:'这件 1891 年作品是约 160 厘米高、不到 48 厘米宽的装饰画板。先沿竖向从植物看到坐着的人，再寻找猫。画幅像一条长长的带子，观看节奏与一幅横向展开的花园画不同。馆方把它归作《花园里的女人》的一部分；单凭图像不能推断它在今天墙上的相邻画板顺序。'},
    {title:'把人物和图案一起看',text:'博纳尔使用胶彩在画布上作画。人物仍能辨认，植物的形状和衣服的色块却让视线在表面来回移动。试着沿人物外轮廓看一圈：你在哪里最容易把身体与背景分开？哪里又几乎融成一片？这是画面分析，不是对人物身份或心情的猜测。'},
    {title:'走回《暮色》，比较两种花园',text:'同在 72 厅的《暮色》画于 1892 年，横向展开槌球玩家和后方圆舞；这件早一年的画板则把人、猫与植物压入窄长的装饰格式。先在这里记住竖向节奏，再亲自走回另一处数字图像台，比较两件作品怎样让花园既像一个场所，也像一块安排颜色与轮廓的平面。馆方确认两件作品的厅号，未公布真实挂位。'}
  ],focus:{x:50,y:60,label:'人物、猫与植物交界',note:'沿画板的长边上下看，再找猫与坐着的人；哪一处轮廓最难从背景里分开？'}
};
window.ORSAY_ROOM69_SECOND_NOTE={
  id:'clesingerRepublic1878',room:'69b',readerOnly:true,locationScope:'room69Exhibition',checkedAt:'2026-10-19',validThrough:'2027-01-31',
  artist:'奥古斯特·克莱辛格',title:'共和国',original:'La République',year:'约 1878',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/exf1bxinaxltri8.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-republique-5983',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
  question:'同样以女性代表政治理想，《共和国》与《自由》各让你看见什么？',
  short:'馆方现行作品页将这件约 40 厘米的镀金石膏小稿标在中层 69 厅，并列入巴托尔迪当季展；a／b 分区和展柜位置仍待核。',
  chapters:[
    {title:'先确认它是什么',text:'这不是完成的公共纪念碑，而是一件高约 40 厘米的镀金石膏小稿。先辨认人物、姿态、底座，再找出让你把她读成“共和国”的视觉线索。题名给出身份；画面还需要你指出证据。'},
    {title:'把象征和制作分开看',text:'作品页给出的材料是镀金石膏，不能把金色误认作整件青铜或纯金。与 69 展区蒙迪工坊的照片比较：一件把政治观念浓缩为人物形象，另一件把巨像拆回工匠、构件和空间。两件作品都与纪念碑文化有关，却回答不同的问题。'},
    {title:'小稿和巨像怎样进入同一展览',text:'馆方作品页既把《共和国》标为中层 69 厅，也列出 2026–2027 年巴托尔迪专题的展览记录。这能支持同一展区里的艺术史比较，却不足以推出它摆在工坊照片旁边或属于 69b。再去底层看巴托尔迪的青铜《自由》：同样的人形象征，尺度、材料和观看距离又改变了什么？'}
  ],focus:{x:50,y:45,label:'人物姿态与象征物',note:'放大找人物的手势和身旁物件；先描述所见，再解释象征含义。'}
};
window.ORSAY_ROOM69_SECOND_NOTE.imagePage=window.ORSAY_ROOM69_SECOND_NOTE.source;
window.ORSAY_ROOM69_SOITOUX_NOTE={
  id:'soitouxRepublic1850',room:'69',readerOnly:true,locationScope:'room69Exhibition',checkedAt:'2026-10-24',validThrough:'2027-01-31',
  artist:'让－弗朗索瓦·索伊图',title:'共和国',original:'La République',year:'约 1850',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zyb1b691p6hmbmo.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-republique-271246',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
  question:'1848 年的政治理想，为什么会变成一尊可复制的小雕像？',
  short:'馆方作品页标中层 69 厅，并列出当季巴托尔迪展；69a／69b 分区及原作展位未公布。此处只展示馆方数字图像。',
  chapters:[
    {title:'先读物件上的字',text:'这尊约 53 厘米高的女性像由铜电铸而成，表面呈棕红色。馆方记录，额带写着“民主共和国／1848 年 2 月 24 日”，座碑写有“自由、博爱、法国宪法”；底座还宣称它是共和国官方雕像竞赛的一等奖。先在图像中找人物、额带与底座，再分开辨认：哪些信息由身体姿态传达，哪些必须靠文字说明？'},
    {title:'政治形象也有材料和制作方法',text:'馆方将它记为约 1850 年的铜电铸雕塑，重约 9 千克。电铸不是巴托尔迪自由女神像的锤压铜板工艺；不能因为两者都含铜，就把两段制作史合为一种技术。比较小像的表面、铭文与 69 展区工坊照片里的巨大构件：政治寓意一旦要复制、运输或放大，材料会改变观众与它的距离。'},
    {title:'走回 1848 年，再看两种共和国',text:'沿原路下到底层 4 厅，找杜米埃 1848 年的《共和国》数字导览。杜米埃在绘画竞赛草图中用哺育孩子的母亲表达国家；索伊图在雕像上刻下政体、日期与竞赛名次。两件都参与了“共和国如何被看见”的问题，却不是同一场竞赛的同一件作品。馆方只把索伊图原作标在合并的 69 厅，并列入巴托尔迪展，没有公布它在 69a／69b 的展柜位置；这条跨层比较必须由你自己走完。'}
  ],focus:{x:49,y:51,label:'人物额带与座碑',note:'沿额带、座碑和底座逐处寻找铭文；再区分可见的文字与馆方档案提供的信息。'}
};
window.ORSAY_ROOM69_SOITOUX_NOTE.imagePage=window.ORSAY_ROOM69_SOITOUX_NOTE.source;
window.ORSAY_ROOM69_ASSEMBLY_NOTE={
  id:'ferniqueAssembly1884',room:'69a',readerOnly:true,locationScope:'exhibitionContext',checkedAt:'2026-10-20',validThrough:'2027-01-31',
  artist:'阿尔贝·费尔尼克',title:'自由女神像在工坊内组装',original:'La Statue de la Liberté montée dans les ateliers Gaget, Gauthier & Cie',year:'1884',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/irz1cxb4bqchh28.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
  imageCredit:'图像：奥赛展讯所引 Musée Bartholdi / C. Kempf，原件藏 Musée Bartholdi。',
  source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-09/Exposition_Bartholdi_livret_gros_caract%C3%A8res.pdf',extraSourceLabel:'馆方当季展签 ↗',
  question:'从 1876 年的零部件到 1884 年的组装，照片让我们知道了什么？',
  short:'馆方把这张 1884 年工坊照片列入当季展讯；它是整展学习资料，尚不能定位到 69a／69b 的具体展位。',
  chapters:[
    {title:'先看“完成”之前的巨像',text:'展讯把照片标为 1884 年，地点是 Gaget, Gauthier & Cie 工坊。先找照片里组装中的像体，再观察取景把多少工坊空间放进画面。照片记录一个阶段，不等于纽约最终落成时的样子。'},
    {title:'把两张工坊照放在时间线上',text:'沿中层连接带走到 69 展区另一处数字点，可看到馆方标为 1876 年的蒙迪工坊照片。那张强调可加工的构件；这一张让你看到组装后的尺度。馆方当季展签说明，承造铜像的 Monduit et Béchet 在 1880 年更名为 Gaget, Gauthier & Cie；两张照片上的名称变化不能被读成两家互不相干的工坊。照片相隔八年，也不能据此认定前一张里的每个零件都出现在后一张中。'},
    {title:'把一张照片放进六段展览',text:'馆方当季展签把展览组织为引言与六个主题：纪念碑的雄心、形象的诞生、法美联盟、传播筹款、雕像制造、前往新大陆。看这张 1884 年工坊照时，可先把它放在“制造”这一问题下；再走到 1876 年工坊照，追问技术和工匠怎样改变了雕像的尺度。展签说明的是策展顺序，没有给出六段在 69a／69b 中的门位、隔墙或逐件摆放，不能把游戏中的两个学习点当成展览实景。'}
  ],focus:{x:52,y:48,label:'组装中的像体与工坊尺度',note:'沿像体边缘观察它与工坊空间的关系；只描述照片确实可见的部分。'}
};
window.ORSAY_ROOM69_MARVILLE_NOTE={
  id:'marvilleVercingetorix1865',room:'69a',readerOnly:true,locationScope:'room69Exhibition',checkedAt:'2026-10-21',validThrough:'2027-01-31',
  artist:'夏尔·马维尔',title:'沙龙里的《维钦托列克斯》',original:'Le Vercingétorix d’Aimé Millet exposé au Salon de 1865',year:'1865',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/aqa1bvohm0xr9q8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-vercingetorix-daime-millet-expose-au-salon-de-1865-78756',
  imageCredit:'© GrandPalaisRmn (musée d’Orsay) / Sylvie Chan-Liat；馆藏号 PHO 1996 6 53。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-vercingetorix-daime-millet-expose-au-salon-de-1865-78756',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',
  question:'一张雕像的照片，为什么能讲雕像走进公共空间之前的故事？',
  short:'馆方作品页标中层 69 厅，并列入本季巴托尔迪展；照片属于马维尔，雕像属于艾梅·米耶。69a／69b 分配及实际展位未公布。',
  chapters:[
    {title:'先分清照片与被拍摄的雕像',text:'这是 1865 年的蛋白相纸照片，影像高 35 厘米、宽 24.5 厘米。马维尔拍下艾梅·米耶的《维钦托列克斯》在巴黎沙龙展出的样子。沿雕像、基座和周围建筑看：照片把一座立体作品压进了一个固定视角，也记录了它曾怎样面对沙龙观众。'},
    {title:'展场与工程留在纸上',text:'馆方记载照片的纸板上印有蒙迪、加热、戈蒂耶工坊名称，以及“锤击铜制雕像”的说明。纸板文字是这件历史照片的一部分：它把作品与制作商、技术和公开展示联系起来。照片不能让我们摸到铜面，也不能独自还原沙龙展场的所有方位。'},
    {title:'走到工坊照，再比较纪念碑',text:'从这处数字学习点向右走到 1884 年自由女神像组装照，再到另一分区的 1876 年蒙迪工坊照。三张照片分别记录已经展出的英雄雕像、制作中的构件与组装中的巨像。它们提醒我们：公共纪念碑要经过制作、展示和传播才进入集体记忆。馆方只把马维尔照片定位到 69 厅；这里的三个点是学习顺序，不是原作的实际排列。'}
  ],focus:{x:51,y:49,label:'雕像、基座与沙龙空间',note:'先找被拍的雕像，再看底座和背景；留意照片无法呈现的另一侧。'}
};

;
// orsay-middle-west-notes.js
// These records confirm room numbers, not physical positions within the rooms.
window.ORSAY_MIDDLE_WEST_NOTES={
  '61':{
    id:'vanDeVeldeChair',room:'61',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
    artist:'亨利·范·德·维尔德',title:'扶手椅',original:'Fauteuil',year:'1898–1899',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/frc1bx9ux5sbd0g.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/fauteuil-98135',
    extraSource:'https://presse-orsay-orangerie.epmo-musees.fr/sallesartsdeco/?lang=fra',extraSourceLabel:'61–66 厅重布展说明 ↗',
    question:'一把椅子怎样安排坐下的身体，又怎样把我们引向整间房？',short:'先从扶手看到靠背和椅脚：这些线条引导了哪一种坐姿？',
    chapters:[
      {title:'先让目光替身体坐下',text:'这件 1898–1899 年的扶手椅高 72 厘米，不是放大了的雕塑。先看座面与靠背形成的夹角，再沿两侧扶手向前走到支撑它们的椅脚：你会把手臂放在哪里，背会怎样靠上去？线条在这里既有可看的节奏，也让人预想一种坐姿。这是从形体作出的观看练习，不等于我们知道当年的使用者怎样坐。'},
      {title:'材料为什么不能只当花纹',text:'馆方记录四种材料：橡木、鎏金青铜、铜与皮革。试着在图像中辨木构件、金属的亮点与座面的表层；有些接合细节未必能从照片确认，不必猜它们各自的工艺。材料改变承重、手感和反光的方式，所以“装饰”也参与这把椅子怎样被使用。馆方将它归入新艺术展区；这里的历史问题，是形式如何进入日常身体经验。'},
      {title:'走到下一件，尺度变成房间',text:'从这件单独的椅子继续走向本厅的奥塔《奥贝克旅馆木饰面与家具》。后者原属一座布鲁塞尔私宅，馆方总档案把木饰面与家具合记为一组，2024 年重布展说明也将它列为 61–66 厅空间组织的核心之一。比较时找两种“连续”：这把椅子的线条在扶手、靠背间相连；奥塔的木线条则跨过家具、门和墙面。这是两位设计师作品之间的阅读关系，不表示它们原本属于同一室内，也不表示数字点复现了今天的展台距离。'}
    ],focus:{x:52,y:45,label:'扶手与靠背的连接',note:'沿一侧扶手看向靠背，再看线条怎样落到椅脚。'}
  },
  '62':{
    id:'bugattiWalkingPanther1904',room:'62',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'伦勃朗·布加迪',title:'行走的豹',original:'Panthère marchant',year:'约 1904',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wyj1buwr2g2u5ds.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/panthere-marchant-5195',
    question:'静止的石膏，怎样让你读出一只豹正在迈步？',short:'先沿头、背、四肢和尾巴读出重心，再看石膏模型与青铜成品有什么区别。',
    chapters:[
      {title:'先用眼睛追一次步态',text:'馆方把它编为约 1904 年的石膏模型，高 24 厘米，前后深度约 47.8 厘米。先从头沿背线看到尾巴，再逐一找四条腿落在底座的地方：哪条腿像在承重，哪条像要伸向下一步？停下目光，雕塑本身当然不会移动；“行走”是我们把前后不完全相同的支撑姿态连成时间的结果。数字图像只给固定角度，不能代替绕着这件立体作品看另一侧。'},
      {title:'模型和青铜之间有一道工序',text:'这件被馆方明确记为石膏模型，不是青铜铸件。馆方记载布加迪 1905 年开始与铸造商埃布拉尔合作，制作作品的青铜版本；不能因此把本件浅色表面讲成青铜的颜色，也不能单凭照片判断石膏上每一道凹凸究竟来自手指、工具还是后续制作。约 1904 年是本件的定年；1905 年的合作属于艺术家的后续制作史，不能倒过来当成本件已知的浇铸日期。'},
      {title:'观察动物，怎样变成观看动物',text:'馆方还记载布加迪 1907 年受邀到安特卫普，得以长期接触动物园里的动物。这说明他后来观察动物的工作条件，却不能证明约 1904 年的这只豹就在安特卫普塑成。从 61 厅的扶手椅走到 62 厅，比较曲线怎样由引导人的坐姿转为提示豹的步态；若再走到中层雕塑平台看蓬蓬《白熊》，试着问两位雕塑家分别保留了多少身体细节。比较是观看方法，不暗示二人有直接影响关系；馆方只确认这件豹属于 62 厅，游戏数字点与真实展柜坐标仍待核。'}
    ],focus:{x:51,y:51,label:'背线与步态',note:'沿头、背和腿连成的方向看；姿势在哪里暗示下一步？'}
  },
  '63':{
    id:'galleSuchANight',room:'63',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'埃米尔·加莱',title:'在这样的夜晚（玻璃浅钵）',original:'Par une telle nuit',year:'1894',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ths1bxf1zg9o668.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/par-une-telle-nuit-1735',
    question:'一只小玻璃浅钵怎样表现歌剧中的夜色？',short:'先看蓝色的深浅，再找藤蔓、星光和水面反光。',
    chapters:[
      {title:'把一只浅钵当作微缩夜景',text:'馆方编目称它为 coupe，即浅钵；高 13.3 厘米，口径 13.5 厘米。先沿钵壁看蓝色如何变深，再找藤蔓后面的星点与湖水反光。它不是一幅有固定正面的画：若让想象中的光从另一侧穿过，金、铂微粒、三层水晶玻璃和刻痕可能会显出不同的明暗。数字图像只给一个拍摄角度，不能证明它在当前展柜里的灯光效果。'},
      {title:'音乐并非被逐字画出来',text:'1892 年，加莱在巴黎听到柏辽兹《特洛伊人在迦太基》后写信表达激动；两年后制作这件浅钵，并把狄多与埃涅阿斯二重唱中的“Par une telle nuit…”刻在钵足。奥赛特别说明：他没有描绘歌词中史诗般的夜晚，而是用宁静的蓝色、藤蔓、星点和湖水反光回应音乐的和谐。先找刻字可能所在的钵足，再回看钵壁：文字提示来源，材料和光才承担主要的视觉翻译。'},
      {title:'从沙龙作品走向电灯',text:'这件浅钵作于 1894 年，1895 年在法国国家美术协会沙龙由国家购入。它有日用器物的形状，也被当作艺术作品展出；“用途”与“供观看”不必二选一。继续穿过同组展厅到 64 厅《睡莲灯》：加莱让外部光穿透玻璃，马若雷勒与多姆工坊则把电灯的光源纳入植物形体。再走到 66 厅的槲寄生茶碟，问三件物品怎样进入不同的使用与传播场景。馆方只确认厅号，数字站位并非真实展柜位置。'}
    ],focus:{x:53,y:45,label:'藤蔓与水面反光',note:'看藤蔓把视线引向哪里，再找暗蓝色中最亮的点。'}
  },
  '64':{
    id:'majorelleWaterlilyLamp',room:'64',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'路易·马若雷勒与多姆工坊',title:'睡莲灯',original:'Nénuphar',year:'约 1902',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/diw1bx5oml2zeow.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/nenuphar-12088',
    question:'为什么一盏电灯要长成水中的植物？',short:'从灯罩往下看：玻璃与金属在哪里接成同一株睡莲？',
    chapters:[
      {title:'把灯罩当作植物的一部分',text:'馆方登记灯高 60.5 厘米、宽 16.5 厘米，材料是镀金雕花青铜与玻璃膏。先沿花瓣形灯罩往下找金属茎，再看花形有没有遮住电灯泡的位置。电光没有被藏在一件中性的外壳里，发光处本身被设计成睡莲。数字照片呈现的是拍摄时的外观，不能由此断定今天展柜里的灯是否通电。'},
      {title:'一盏灯背后的分工',text:'奥赛说明，马若雷勒提供主要草图、尺寸和整体形态，多姆玻璃工坊负责制作罩住灯泡的玻璃部分；合作在 1898 年已开始，到 1900 年世界博览会已有灯具样式展出。这件《睡莲》定在约 1902 年，不能直接说它就是 1900 年展出的那一盏。看玻璃和青铜的接合处：两种材料必须在形体上连成一株植物，同时各自完成透光与支撑的任务。'},
      {title:'从单件灯到一套室内语言',text:'馆方把《睡莲》的自然形态与马若雷勒家具上的铜制把手、锁孔饰件和扣件联系起来：同一种曲线可以从灯延伸到整间房的不同物件。先到本厅彩绘玻璃窗的数字图像台比较室内电光与穿窗日光，再沿真实通路去 63 厅看加莱玻璃浅钵、去 66 厅看槲寄生茶碟。三件作品的厅号各有馆方依据，但 Demo 不能复原它们的实际展柜、照明或相对方向。'}
    ],focus:{x:54,y:38,label:'玻璃花形与金属茎',note:'找出玻璃结束、金属开始的接缝；两种材料怎样仍像一株植物？'}
  },
  '65':{
    id:'carriesGrenouillard',room:'65',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
    artist:'让·卡里埃斯',title:'蛙人',original:'Le Grenouillard',year:'约 1891',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mkl1buwtb3zzmbk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-grenouillard-3357',
    question:'为什么一只小小的陶怪物，会同时让人觉得可笑、惊异和不安？',short:'先看蹲伏的身体，再找人脸与蛙形互相混合的地方。',
    chapters:[
      {title:'先辨认，后允许它变得陌生',text:'它像青蛙，却并不完全像自然界的青蛙：身体蹲伏，脸又近似人形。奥赛记录这是一件约 1891 年的釉面炻器，只有三十多厘米高。缩在屏幕里观看时，别忘了它原本是能绕着看的立体物件。'},
      {title:'陶土与怪物一起变化',text:'馆方把它放在卡里埃斯一组青蛙、蟾蜍和人面怪物的创作脉络里，也提到他为一扇纪念性门所做的研究。釉面会让轮廓、凹凸和光泽不断改变；怪异感不只来自题材，也来自材料如何抓住光。'},
      {title:'象征主义怎样进入装饰艺术',text:'十九世纪末的艺术家常借梦、怪物和不稳定的形体，突破对自然的直接复制。这件作品没有给出一个完整故事，却把水边生物变成想象中的角色。可以把它和罗丹平台的《地狱之门》比较：两者尺度悬殊，却都让门、身体和幻想形成关系。馆方仅说蛙人可能让人联想起日本民俗怪物，并未断定卡里埃斯直接借鉴。'}
    ],focus:{x:52,y:42,label:'人脸与蛙形交接',note:'找到最像人的部位，再看周围哪些形体又把它拉回两栖动物。'}
  },
  '66':{
    id:'lachenalMistletoeSaucer',room:'66',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
    artist:'埃德蒙·拉什纳尔与凯勒—盖兰工坊',title:'《槲寄生》餐具组：茶碟',original:'Soucoupe, service « Gui »',year:'1900–1914',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/skl1axkju4jq8e8.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/soucoupe-service-gui-121974',extraSource:'https://www.musee-orsay.fr/fr/oeuvres/tasse-service-gui-121973',extraSourceLabel:'同组茶杯与制作说明 ↗',
    question:'一只茶碟怎样把植物图案带进大众生活？',short:'先看图案怎样沿圆边重复，再看金色线条如何停在器物的弧面上。',
    chapters:[
      {title:'一圈槲寄生如何贴合茶碟',text:'馆方登记这只茶碟直径 15.5 厘米，材料是彩釉陶器并有金色装饰。沿圆边找槲寄生的叶和果，再看图案如何随着弧面转弯。它属于一套餐具，不是一张独立插画：图案要在能盛茶杯的凹面、可拿起的边缘与反光的釉面上同时成立。数字图像能帮助看颜色，却无法告诉我们拿在手里的重量和触感。'},
      {title:'模板、喷色与工坊',text:'奥赛的茶碟页记录装饰使用模板；同组茶杯页进一步说明，薄金属片模板贴合器物曲面，工坊用双格喷色器调出淡绿与淡紫的变化。拉什纳尔负责设计，凯勒—盖兰工坊参与制作。试比较重复的槲寄生形与每处颜色深浅：可复制的图案仍允许细微的表面变化。馆方没有逐件说明这只茶碟每一道喷色的操作顺序，不能把同组工艺写成对单件的目击记录。'},
      {title:'从订阅赠品看谁能使用设计',text:'馆方记载，1900 年这套餐具模型是为《政治与文学年鉴》订阅者设计的赠品；参与者需支付包含订阅、工坊和设计报酬的费用，不能把“赠品”理解为人人免费领取。和 63 厅加莱沙龙购入的玻璃浅钵、64 厅的电灯相比较，三件物品进入公众生活的渠道不同。沿厅间路线实际走过后，再问：新艺术是相似的植物曲线，还是材料、生产与使用方式的一组选择？馆方确认 66 厅，展柜位置待核。'}
    ],focus:{x:51,y:52,label:'槲寄生的重复图案',note:'沿着圆边追踪同一图案如何重复、旋转，并在金线处收束。'}
  }
};

window.ORSAY_ROOM62_SECOND_NOTE={
  id:'pomponDuck1911',room:'62',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'弗朗索瓦·蓬蓬',title:'鸭',original:'Canard',year:'1911',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bva1bxd0furo0io.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/canard-15601',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/canard-15601',
  imageCredit:'© RMN-Grand Palais (musée d’Orsay) / Stéphane Maréchalle',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/francois-pompon-1855-1933-le-retour-du-lisse',extraSourceLabel:'蓬蓬的造型方法 ↗',
  question:'一件只有 18.2 厘米高的青铜鸭，为什么值得停下来绕着看？',
  short:'先认出鸭的整体姿态，再问雕塑家保留了哪些细节、舍去了哪些细节。馆方只确认 62 厅，展柜位置待核。',
  chapters:[
    {title:'先看轮廓，再看细节',text:'馆方档案将《鸭》定为 1911 年的青铜小雕像，高 18.2 厘米。先沿头、颈、身体和底座的外缘走一圈，再看羽毛是否被逐片说明。小尺幅要求你靠近，雕塑也让同一只动物随着观看方向改变轮廓。'},
    {title:'简化是一种主动选择',text:'奥赛关于蓬蓬的研究指出，他在 1905 年后逐渐明确了简化动物形体、平整表面的做法。这是理解艺术家整体方法的线索；具体到这只《鸭》，仍应先对照图像与实物，找出哪些部位被概括，而不是把另一件《白熊》的每个形式特点照搬过来。'},
    {title:'走到另一件动物雕塑前',text:'同在 62 厅，布加迪《行走的豹》是约 1904 年的石膏模型。比较两件小雕塑：哪一件让你首先想追随脚步，哪一件更让你停在整体体量？材质、年份和动物姿态都不同。请走回另一处数字导览点再回答；两件原作的厅号由馆方档案确认，两个导览点不代表真实展柜。'}
  ],focus:{x:52,y:50,label:'头、颈与身体的整体外缘',note:'沿轮廓移动视线，找出两处仍能说明鸭的身份、却没有琐碎细节的形体。'}
};
window.ORSAY_ROOM66_SECOND_NOTE={
  id:'charpentierDiningRoom1901',room:'66',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'亚历山大·夏庞蒂耶、亚历山大·比戈与方丹',title:'餐厅木饰面',original:'Boiserie de salle à manger',year:'1900–1901',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mij1byeadd4r2ps.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/boiserie-de-salle-manger-19114',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/boiserie-de-salle-manger-19114',
  imageCredit:'© GrandPalaisRmn (musée d’Orsay) / Sylvie Chan-Liat',
  question:'走进一间餐厅时，装饰从哪里结束，建筑从哪里开始？',
  short:'先找两根立柱与它们之间的低弧，再看雕刻的植物怎样沿木面生长。馆方标注 66 厅；这里的朝向和比例是示意。',
  chapters:[
    {title:'从结构开始看',text:'这是为阿德里安·贝纳尔在尚普罗赛的别墅餐厅制作的一整套木饰面。原房间已有两根承重柱与横梁；夏庞蒂耶让木包柱和低弧形结构顺着这些限制形成新的视觉中心。试着先只看柱、弧与门的位置，问它们怎样组织一个人进入房间后的视线。'},
    {title:'植物、材料与生活',text:'馆方记载每块木板的植物纹样各不相同，包括旋花、玫瑰、覆盆子、豌豆和豆荚。红色调的桃花心木、鎏金铜细部与比戈制作的浅绿灰色炻器花槽共同作用；植物不是贴在墙上的统一图案，而是随着柱、门和家具部件改变形态。'},
    {title:'一间房也是一件作品',text:'这组木饰面在 1977 年拆卸后由国家购入，是夏庞蒂耶保留下来的唯一室内装饰。和同厅《槲寄生》茶碟比较：前者为一位赞助人的房间量身制作，后者的原型曾作为杂志订阅赠品流通。两者都把植物带进日常生活，却对应不同的制作规模与观众。作品档案确认 66 厅，Demo 中的墙面朝向、尺寸和茶碟展柜位置均未核实。'}
  ],focus:{x:50,y:42,label:'两柱之间的低弧与植物雕饰',note:'先从左柱沿低弧看到右柱，再找雕刻在结构转折处如何改变方向。'}
};
window.ORSAY_ROOM63_DRAGONFLY_NOTE={
  id:'galleDragonflyCabinet1904',room:'63',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
  artist:'埃米尔·加莱',title:'蜻蜓陈列柜',original:'Vitrine aux libellules',year:'1904',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/olq1butpp6vaytc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/vitrine-aux-libellules-3337',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/vitrine-aux-libellules-3337',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Christian Jean',
  question:'一件两米多高的陈列柜，怎样把“看里面”变成“看整间房”？',
  short:'先辨认柜门、玻璃和木框，再找蜻蜓主题如何跨过不同材料。馆方现行页标 63 厅，数字图像点不是实物展位。',
  chapters:[
    {title:'先认清物件的尺度',text:'馆方记录陈列柜高 234 厘米、宽 134 厘米。它不是可以拿在手里转动的小器物：人在它面前需要站立、靠近，再从柜内退回去看整个轮廓。沿照片中的木框、玻璃与金属细节移动视线，找出哪些部分承重，哪些部分允许你向内看。'},
    {title:'一件柜子由多少材料组成',text:'作品档案列出木材、螺钿、玻璃、硬石和铜等材料，蜻蜓是馆方索引的装饰主题。与同厅加莱《在这样的夜晚》比较：小杯用层叠水晶改变入射光，陈列柜把透明与不透明材料放进一件家具。不要把图像中的高光当作已核实的展厅灯光。'},
    {title:'从私人订制到公共陈列',text:'馆方来源记录亨利·赫希于 1897 年委托加莱制作此柜，作品 1982 年进入国家收藏。原本为私人空间设计的家具，如今在博物馆供公众观看：你可以问它原先要展示什么，也要承认档案没有给 63 厅的现行柜位或柜内物品清单。回走到玻璃浅钵的数字点，再比较两件物品要求你怎样移动身体。'}
  ],focus:{x:51,y:43,label:'木框、玻璃与蜻蜓装饰的交界',note:'沿柜体边缘追踪材料转换；这件家具怎样同时让你看它、又看进它里面？'}
};
window.ORSAY_ROOM64_STAINED_GLASS_NOTE={
  id:'guimardStainedGlass1897',room:'64',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-26',
  artist:'埃克托·吉马尔与乔治·内雷',title:'彩绘玻璃窗',original:'Vitrail',year:'1897',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mru1bx7rt5ry7ds.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/vitrail-19235',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/vitrail-19235',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  question:'一扇从原来房间拆出的彩窗，放进美术馆后还该怎样看？',
  short:'先看彩色玻璃与透明玻璃如何分布，再把它想回一间有窗的房间。馆方标注 64 厅，数字图像不是窗的现行安装位置。',
  chapters:[
    {title:'先看透光，不只看图案',text:'馆方记录这扇窗高 202.5 厘米、宽 95 厘米，由白玻璃和彩色玻璃组成。它原本依赖窗外的光和房间内的观看位置；在数字照片里，可以观察色块与线条，却无法直接体验一天之中光线怎样变化。'},
    {title:'它原来属于哪间房',text:'来源档案写明，它来自吉马尔于 1897–1898 年为鲁瓦先生在热夫里尔的宅邸布置的台球室，并列乔治·内雷为执行制作的玻璃匠。设计者、制作人、业主和房间用途共同决定了这件作品；将它只看成吉马尔一张独立的装饰图，会漏掉建筑与工艺。'},
    {title:'和同厅的灯比较',text:'走回马若雷勒与多姆工坊的《睡莲灯》：灯把电光包进玻璃，彩窗则让外部光穿过玻璃。两件都使光成为设计的一部分，来源、使用位置和制作分工却不同。两件作品现行逐件页均标 64 厅；馆方未公布彼此的展位、朝向或窗外视线，Demo 的两处数字图像点只是比较路线。'}
  ],focus:{x:52,y:45,label:'透明和彩色玻璃的边界',note:'找出光最可能穿过的区域；想象原来的台球室会如何改变观看方向。'}
};
for(const note of Object.values(window.ORSAY_MIDDLE_WEST_NOTES))note.imagePage=note.source;
window.ORSAY_PAVILION_MIDDLE_GUIDE={
  id:'rousseauSnakeCharmer1907',room:'Pavillon Amont 中层',readerOnly:true,locationScope:'pavilionMiddleRange',checkedAt:'2026-10-27',
  artist:'亨利·卢梭',title:'弄蛇女',original:'La Charmeuse de serpents',year:'1907',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nia1butn842xxa8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-charmeuse-de-serpents-9090',
  imageCredit:'作品图像：© Musée d’Orsay, dist. RMN-Grand Palais；展区归属据奥赛馆方逐件页。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-charmeuse-de-serpents-9090',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-douanier-rousseau-linnocence-archaique',extraSourceLabel:'馆方 2016 年卢梭专题 ↗',
  question:'一片在巴黎构想的丛林，怎样把人、蛇和植物变成神话？',
  short:'先让眼睛适应深色，找笛声指向的蛇；再看近乎一样清晰的叶片怎样让远近不安稳。馆方只标中层 Pavillon Amont，未给具体厅号。',
  chapters:[
    {title:'先让深色决定观看速度',text:'这幅 1907 年布面油画高 167 厘米、宽 189.5 厘米，比屏幕里的一张小图像更接近人的身体尺度。先找月亮和水面较亮的地方，再回到持笛的人影，沿笛子附近找蛇。人物、动物与植物并未被画成一前一后逐层虚化：馆方特别指出，它们被同样细致地处理。于是你的眼睛需要在深色叶片间反复辨认，画面像把时间放慢；这是观看效果的分析，不是画中动物真的听到笛声的证据。'},
    {title:'巴黎温室怎样变成一片异国丛林',text:'馆方逐件页说卢梭很少旅行，他的大部分丛林在巴黎自然历史博物馆和植物园大温室的观察中构想。2016 年馆方专题另记载，这幅画由罗贝尔·德洛内的母亲委托，委托人曾去印度。要区分三件事：画家观察植物的地点、委托人的旅行、画面营造的地方；资料没有说卢梭亲自到印度，也没有指认画面是一处真实森林。馆方把暗色人物比作神话里的夏娃，这是它提供的解释，不是人物的已知身份。'},
    {title:'走到七十厅，比较两种造出神话的方法',text:'馆方指出《弄蛇女》的逆光、浓重色彩与不对称构图，让人和植物处于一种近乎静止的奇异气氛。沿 Demo 的实际通道走到 70 厅德尼《缪斯们》，再分别找一条带你进画面的线：卢梭用层叠叶片遮住人物，德尼用反复的树干和当代衣着的人物组织神圣树林。两幅画都从可观察的现实材料出发，却没有把自然当作透明窗口；比较的是形式怎样生成神话气氛，并不主张两位画家相互影响。《弄蛇女》馆方目前只标“中层 Pavillon Amont”，具体展厅和墙位不能由数字点推定。'}
  ],focus:{x:54,y:47,label:'持笛人影、蛇与叶片之间的明暗',note:'先找最亮的月与水，再返回深色人影；你在哪一步才发现蛇？'}
};
window.ORSAY_ROOM65_FIREPLACE={
  id:'damptKnightFireplace1906',room:'65',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'让·达姆普',title:'理想骑士厅壁炉',original:'Cheminée de la salle du chevalier de l’idéal',year:'1900—1906',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/tjl1c21wulbbdr4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/cheminee-de-la-salle-du-chevalier-de-lideal-15211',
  source:'https://www.musee-orsay.fr/fr/oeuvres/cheminee-de-la-salle-du-chevalier-de-lideal-15211',
  extraSource:'https://presse-orsay-orangerie.epmo-musees.fr/sallesartsdeco/?lang=fra',extraSourceLabel:'2024 重布展说明 ↗',
  question:'为什么一座壁炉会决定整间展厅的空间感？',
  short:'馆方现行档案把这座壁炉标在 65 厅；像素轮廓仅示意材料和结构，未核实它所在墙面。',
  chapters:[
    {title:'先辨认整件建筑装饰',text:'这不只是一块可以单独挂起的浮雕。馆方记录壁炉的花岗岩立柱、横楣和粉灰色大理石浮雕；立柱高约 199 厘米，横楣长约 224.5 厘米。站在图像前，先从两侧立柱看到上方横楣，再找中间的骑士与马。它原本要与房间一起被观看。'},
    {title:'理想怎样进入日常空间',text:'达姆普在骑士的衣服、马的蹄与翅膀、月桂冠等细部留下金色痕迹。壁炉还写有“经由痛苦走向理想”。新艺术在这里没有只用植物曲线装饰器物，而是把象征性的故事、石材和建筑用途合在一处。'},
    {title:'从私宅来到博物馆',text:'这件装饰原为贝阿恩伯爵夫人在巴黎的私宅制作，1927 年赠与装饰艺术机构，1980 年寄存到奥赛。馆方 2024 年重布展说明强调 61–66 厅由几套室内装饰组织空间。再回看本厅卡里埃斯的小型《蛙人》：一件要绕近细看，另一件改变房间尺度。我们知道二者属 65 厅，却不知道当季的准确相对站位。'}
  ],focus:{x:50,y:44,label:'立柱、横楣与骑士浮雕',note:'先沿壁炉两侧向上找横楣，再辨认大理石浮雕；图像呈现原作，不代表游戏里的墙位。'}
};
window.ORSAY_ROOM61_AUBECQ={
  id:'hortaAubecqEnsemble1904',room:'61',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'维克多·奥塔与协作工坊',title:'奥贝克旅馆木饰面与家具',original:'Ensemble de boiseries et mobilier de l’hôtel Aubecq',year:'1902—1904',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/sqj1c35snc0tvj4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-boiseries-et-mobilier-de-lhotel-aubecq-520-avenue-louise-bruxelles-200095',
  source:'https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-boiseries-et-mobilier-de-lhotel-aubecq-520-avenue-louise-bruxelles-200095',
  extraSource:'https://presse-orsay-orangerie.epmo-musees.fr/sallesartsdeco/?lang=fra',extraSourceLabel:'61–66 厅重布展说明 ↗',
  question:'一把椅子怎样成为一整间房间设计的一部分？',
  short:'馆方将奥贝克旅馆的木饰面与家具总档案标在 61 厅；像素背景只提示成套陈设，不复原原宅或现时墙位。',
  chapters:[
    {title:'先把家具放回房间',text:'奥塔为布鲁塞尔奥贝克旅馆设计的并非孤立的一把椅子：木饰面、门、家具与灯具共同安排人的行走、停坐和观看。先观察图中连续的木线条，再回想刚才范·德·维尔德扶手椅的扶手曲线：线条如何从一件物品延伸到空间？'},
    {title:'设计有许多双手',text:'馆方总档案列奥塔为设计者，也列木匠亨利·佩尔瑟内尔、五金工匠丹杜瓦、室内装饰者阿尔弗雷德·德·莫德勒与玻璃工匠拉斐尔·埃瓦尔德等协作者。一间房不能只靠一支画笔完成；理解新艺术也要追问材料、工艺与制作分工。'},
    {title:'原宅与今天的展厅',text:'奥贝克旅馆在 1950 年拆除，木饰面与家具后来进入奥赛。馆方 2024 年重布展说明指出，这套室内装饰是 61–66 厅空间组织的三个核心之一。今天你在 61 厅看的，是原宅遗存进入博物馆后的呈现；它不能直接当作 1904 年私宅的原样重建，Demo 的木面轮廓更不是当季安装测绘。'}
  ],focus:{x:50,y:45,label:'木饰面、门与家具的连续线条',note:'从墙面走向门，再回看家具：哪些线条让单件物品看起来属于整间房？'}
};

window.ORSAY_ROOM61_AQUARELLES={
  id:'danethanAquarelles1888',room:'61',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-21',
  artist:'阿莉克丝·达内唐',title:'《水彩画》：谁有资格成为画家？',original:'Les Aquarelles',year:'1888',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/yli1cmcfk28bnwg.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/les-aquarelles-271395',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Sophie Crépy；2025 年入藏。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/les-aquarelles-271395',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2025-05-02/la-peinture-en-europe-autour-de-1900',extraSourceLabel:'馆方 2025 年策展解读 ↗',
  question:'题目说“水彩画”，为什么画家偏偏用大幅油画来画？',
  short:'先看女画家们怎样共同观看纸上作品，再看画框之外的事实：馆方现行档案标 61 厅，画在墙上的具体位置尚未核实。',
  chapters:[
    {title:'先看谁在看谁',text:'画面把几位年轻女性放进一间艺术工作室，她们围绕纸上的水彩作品交谈。不要只数人物；观察视线怎样把桌面、正在评议的作品与旁边的画具连起来。题目指向她们正在看的媒介，不是这幅画自己的媒介：馆方档案记录它是一幅 1888 年的布面油画，未装框尺寸约 108.5 × 137.5 厘米。'},
    {title:'画幅也是一种主张',text:'馆方策展人指出，在当时的社会观念中，水彩常被归为“适合”上层女性的业余活动。达内唐却用大幅油画，把女性互相讨论艺术的场面做成值得公开展出的主题。由此追问：谁能进入艺术教育、谁的作品被称作练习、谁又能以正式画家身份参展？馆方档案列出本画曾参加 1888 年巴黎沙龙和安特卫普三年展。'},
    {title:'从 69 厅走到 61 厅',text:'馆方 2025 年文章记录本作当时位于 69 厅，并描述它与莫里斯·德尼《向塞尚致敬》的对照。现行逐件作品页已改标中层 61 厅；因此当年“进门正对的主墙”不能搬到今天的 61 厅。你可以沿中层通路去 69a／69b 一带，再返回这里，亲自体会同一作品的意义如何随展厅邻居改变。69a／69b 的当季边界与这幅画现在的墙位均待核。'}
  ],focus:{x:49,y:56,label:'围看纸本的视线',note:'从桌面往人物面部看：谁在解释，谁在倾听，谁正要拿起画具？'}
};

window.ORSAY_ROOM65_DRAGEOIR={
  id:'bugattiDrageoir1910',room:'65',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-28',
  artist:'卡洛·布加迪；铸造者：A.-A. 埃布拉尔',title:'一只长出象头的糖果盅',original:'Drageoir',year:'1907—1910',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/qto1buzvjbfymn4.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/drageoir-153349',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆藏号 OAO 1815。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/drageoir-153349',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/carlo-bugatti-1856-1940',extraSourceLabel:'布加迪工艺背景 ↗',
  question:'一只只有 19 厘米高的餐桌器物，为什么像一件微型雕塑？',
  short:'先找盅身下方对称的象头与卷曲的支脚，再想手要怎样拿起这只小器物。馆方现行页标 65 厅；展柜位置未知。',
  chapters:[
    {title:'从用途走向形状',text:'馆方称它为糖果盅：高 19 厘米、直径 10 厘米的金工小器。正面照片里，盅口上方保持盛物的开口，下方却由象头与曲线支起。先从轮廓找出可以盛放的部分，再看动物装饰怎样改变器物的重心与姿态。单张正面照片不能告诉我们背面细节或使用时手掌的确切位置。'},
    {title:'设计者之外还有铸造者',text:'馆方作品页把布加迪列为作者，也列 A.-A. 埃布拉尔为铸造者；器物还留有布加迪签名与铸造商标记。图像里的银亮表面和高浮雕不是一句“自然灵感”就能解释：金属要经过造型、铸造与修整，才能让象头、边缘和支脚在小尺度上成立。看过 65 厅卡里埃斯《蛙人》的釉面后，再比较两种材料怎样捕捉光。'},
    {title:'新艺术不只装饰一面墙',text:'馆方将这件作品归入装饰艺术，索引中还列出象、蜻蜓与蝴蝶等动物母题。它把观看带到餐桌和手边，而本厅达姆的壁炉原属于一整间私人室内：同在新艺术语境中，作品可改变一只器皿，也可组织一间房。馆方现行逐件页标中层 65 厅，却没有给出糖果盅与陶塑、壁炉的实际相对位置；游戏中的三处数字点只安排学习顺序。'}
  ],focus:{x:50,y:57,label:'象头与卷曲支脚',note:'从盅口往下看，辨认象头怎样承担支撑和装饰两种角色；照片只显示一个角度。'}
};

;
// orsay-middle-south-notes.js
// The museum identifies the gallery, but does not publish a current wall position.
window.ORSAY_MIDDLE_SOUTH_NOTES={
  '50':{
    id:'danielDupuisExpo1889',room:'50',readerOnly:true,locationScope:'middlePasserelle',checkedAt:'2026-10-19',
    artist:'让-巴蒂斯特·达尼埃尔-迪皮伊',title:'1889 年巴黎世界博览会奖章',original:'Exposition universelle, Paris 1889',year:'1889',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ovw1bvc9di7k7nk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/exposition-universelle-paris-1889-51973',
    question:'为什么一枚直径仅 6.3 厘米的奖章，也值得在美术馆里停下来？',short:'先看金属表面如何压缩图像和文字，再想它要把什么事件留给后人。',
    chapters:[
      {title:'一件可以翻面的图像',text:'馆方档案记载，这是一枚 1889 年铸压的双面青铜奖章，直径 6.3 厘米。正面有“法兰西共和国”的字样，背面写着“世界博览会”和“巴黎 1889”。它需要被拿起、翻转，才会从国家形象读到具体事件；屏幕里的单张照片不能代替观察两面。'},
      {title:'把盛大的事件做成小物件',text:'世界博览会是十九世纪城市、工业与国家形象展示的重要场合。奖章用古典化的人物、象征和铭文，把短暂的盛会压进可保存的金属。这里的重点不是把它当成展览的缩小模型，而是看它如何选择哪些元素代表整场事件：国家、日期、城市和荣誉。'},
      {title:'沿着建筑继续想',text:'奥赛原是为 1900 年巴黎世博会时期建造的车站和酒店；在 51 厅仍能看到旧酒店的装饰。走过这一段连桥，再回头想 1889 年的奖章：一件物品纪念一届世博会，一座建筑则留住另一届世博会的城市经验。两者相隔十一年，不应混作同一事件。馆方目前只把奖章位置标成“中层连桥”，没有指出 50 区的具体展柜。'}
    ],focus:{x:50,y:50,label:'字与图像的比例',note:'观察铭文怎样与人物和装饰共用有限的圆形表面；另一面需要另找图像核对。'}
  },
  '51':{
    id:'fritelPoetry1900',room:'51',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-19',
    artist:'皮埃尔·弗里泰尔',title:'《诗歌》：旧酒店节庆大厅壁画',original:'La Poésie',year:'1900',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ocl1bx9a7xri4w0.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/decor-peint-de-la-salle-des-fetes-de-lancien-hotel-terminus-quatre-decors-trapezoidaux-murs-est-et-ouest-nord-ouest-la-poesie-20377',
    extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/visites-et-ateliers/vacances-orsay-2026',extraSourceLabel:'本厅活动 ↗',
    question:'怎样把看不见的“诗歌”，画进一座车站酒店的墙面？',short:'先找站立人物展开的手臂、旁边吹奏的身影，再沿金色边框看画面怎样嵌入建筑。',
    chapters:[
      {title:'先看人物怎样占住梯形',text:'画面中央的人物站立，手臂向两边展开；右边的人坐着吹奏，树叶与花饰填入剩余空间。先沿手臂追到斜边，再看站立与坐姿怎样彼此错开。馆方索引列出月桂、笛与花环，但题名之外，画中没有一行诗供我们阅读。把“诗歌”变成人物、动作和植物的组合，是寓意画让抽象观念变得可见的方法；这不是某次诗歌演出的现场记录。'},
      {title:'墙面给画家出了什么题',text:'这幅装饰不是任意挂进矩形画框的小画。档案记载它是贴在灰泥上的布面油画，原属旧酒店节庆大厅西北侧的梯形墙饰。看身体的竖向与两边收拢的斜线：画家既要让人物成立，又要让它服从建筑留下的面积。屏幕照片还收进金色线脚和相邻拱面；把这些部分遮住再看，画面与整间厅的关系会损失什么？Demo 的站位和朝向没有与实墙配准。'},
      {title:'艺术怎样参与一间公共房间',text:'奥尔良铁路公司为1900年开幕的车站酒店委托这组装饰。旅客在此聚会时，寓意人物与建筑一起构成社交环境；今天我们又会把它作为作品停下细看。走到同厅《阿波罗的战车》数字点，比较梯形墙饰与圆形天顶怎样安排身体和视线。这里确认的是历史建筑归属：2026年11月复核时，同一作品页旧缓存标51厅，较新正文标未展出；它不能证明固定壁画被拆走，也不能保证当日可见。'}
    ],focus:{x:55,y:38,label:'展开的手臂与梯形斜边',note:'从中央人物的手臂追向斜边，再找右侧吹奏的身影；这些形象怎样共同提示“诗歌”？'}
  },
  '55':{
    id:'cormonCain1880',room:'55',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-11-11',
    artist:'费尔南·科尔蒙',title:'该隐携家人逃亡',original:'Caïn',year:'1880',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bte1cfj0yk0gzvk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/cain-141',
    extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-03-26/voix-do-jean-jacques-hublin-et-servane-dargnies',extraSourceLabel:'2026 年 3 月访谈 ↗',
    question:'为什么圣经里的该隐一家，被画得像史前人类？',short:'馆方法英逐件页 11 月 5 日更新后均标中层 55 厅，真实墙位仍待核。先沿人物前进的方向看，再找长影。',
    chapters:[
      {title:'画面先让身体带路',text:'先不要找题名里的该隐，试着沿队伍从左向右看：谁在带路，谁落在后方？奥赛策展人与古人类学家的对谈提醒我们，第一次观看时未必能立刻指出该隐。低斜光拉出长影，荒凉土地、沉重步伐和画框之外仍在延续的方向，把逃亡画成几乎从你面前经过的一支队列。'},
      {title:'“史前”是十九世纪的想象',text:'科尔蒙以《创世记》和雨果的诗为题材，却把人群置于当时想象的史前景观。石器已不断出土，远古人的外貌证据却仍有限；馆方对谈指出，画中粗壮人物更像画家同时代的模特，而非准确的史前人复原。1880 年沙龙中，这幅画还与皮维·德·夏凡纳的静态人物画相对：前者追求近乎可见、可触的身体，后者倾向理想化形象。所谓“自然主义”不等于今天的科学事实，它也承载画家所属时代的知识和偏见。'},
      {title:'巨画与小浮雕，如何使用身体',text:'馆方作品页记载《该隐》宽七米、高四米。屏幕能让你追踪队列，无法代替站在巨画面前感受人物近乎真人的尺度。走到相邻 56 厅的赫特格《人类机器》数字图像台：同样让身体承受压力，一件用群像和荒原制造史诗，一件把矿工压在狭窄的木支架之间。两处观看点只供比较，不代表两件原作今天相邻。馆方 2026 年 3 月访谈曾指向 55 厅；11 月 11 日复核的法英逐件页均于 11 月 5 日更新并仍标 55 厅，已取得开幕后目录厅号依据，但真实墙位与当天陈列仍未现场核实。'}
    ],focus:{x:50,y:57,label:'队列与长影',note:'沿着人群走动的方向看，找出地面影子如何延长他们的路。'}
  },
  '56':{
    id:'hoetgerHumanMachine1902',room:'56',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-19',
    artist:'伯恩哈德·赫特格',title:'人类机器',original:'Machine humaine',year:'1902',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/yav1butptozjgww.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/machine-humaine-15334',
    question:'这件小小的浮雕，为什么把矿工称作“机器”？',short:'先找身体和坑道木支架的边界，再想标题怎样改变你的观看。',
    chapters:[
      {title:'从木头之间看见人',text:'馆方将这件 1902 年的青铜浮雕标注在中层 56 厅。画面里的矿工从矿井木支架间显露身体：支架的直线与人体的起伏挤在一处。先沿着硬直的木结构寻找人物轮廓，感受这件作品怎样用很浅的空间表现压力。'},
      {title:'标题里的劳动问题',text:'“人类机器”并非在说矿工真的变成机械。把人放进支架、劳动与工业生产的关系里，是对标题的一种解读。它使我们追问：现代生产需要人的力量时，是否也会把人当成工具？这里是观看和艺术史解释，不是馆方已经证实的矿工个人故事。'},
      {title:'走到相邻厅再比较',text:'55 厅的数字导览《该隐》把许多人放进巨幅史诗，56 厅这件浮雕则让一个身体在狭小结构中承受重量。两件作品尺度、材料和叙事方式都不同；步行到相邻展厅后再回想，或许更能看出十九世纪末艺术怎样从宏大故事转向具体的身体经验。《该隐》11 月 5 日馆方目录仍标 55 厅，具体墙位未核；56 厅原作的展柜与门位也未核实。'}
    ],focus:{x:52,y:53,label:'身体与木支架',note:'追踪身体曲线与木支架直线相交的地方；不要把它读成普通的人物肖像。'}
  },
  '58':{
    id:'edelfeltSeaService1881',room:'58',readerOnly:true,locationScope:'collection',checkedAt:'2026-10-19',
    artist:'阿尔贝·埃德尔费尔特',title:'海边的礼拜',original:'Service divin au bord de la mer',year:'1881',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ppu1buwy3wrokcg.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/service-divin-au-bord-de-la-mer-75981',
    question:'一场海边礼拜，为什么没有被画成封闭的教堂场景？',short:'原作目前未展出；打开馆藏图像，先看聚拢的人，再把目光移到他们背后的海与天空。',
    chapters:[
      {title:'人物与环境一起成为主题',text:'礼拜的人群让我们知道发生了什么，海岸的开阔空间则决定了观看的感受。试着比较人物之间紧凑的排列，与天空、海面留下的开阔距离。'},
      {title:'自然主义如何组织现场',text:'这幅 1881 年油画并不只把宗教仪式当成象征符号；衣着、姿态与海边光线都让场景有具体的生活环境。馆方记录作品于 1882 年沙龙购入，后来长期寄存，2013 年回到奥赛。由此也可理解：馆藏作品会移动，数字档案里的厅号需要持续复核。'},
      {title:'跨厅看人的处境',text:'从 55 厅科尔蒙的史诗式逃亡来到这里，都是群体和风景，但观看关系改变了：前者让人群走过荒原，后者让人群在一处聚集。比较不是要给两者贴上“进步”标签，而是问画家如何借空间讲不同的社会经验。这是历史馆藏的数字比较；馆方现行作品页明确标注原作目前未在展厅展出。'}
    ],focus:{x:60,y:42,label:'人群与海岸的交界',note:'观察人群的轮廓在哪儿结束，海与天空从哪里开始接管画面。'}
  },
  '59':{
    id:'bartholomeCryingGirl1894',room:'59',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-19',
    artist:'阿尔贝·巴托洛梅',title:'哭泣的小女孩',original:'Petite fille pleurant',year:'1894',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jka1apq0kvzeuo0.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/petite-fille-pleurant-4948',
    question:'这尊青铜像为什么像独自悲伤，却又属于一座纪念碑？',short:'先看蜷起的身体和低垂的头，再想象它原来所处的群像。',
    chapters:[
      {title:'从姿态读情绪',text:'女孩把身体收紧、低下头，动作没有戏剧性的张扬。馆方记录这是一尊 1894 年的青铜像，高 44 厘米。面对立体作品，试着想象从另一侧绕过去：身体与底座之间的空隙会怎样改变你读到的悲伤？单张照片无法替代环绕观看。'},
      {title:'从独像回到墓园',text:'奥赛说明，这个形象来自巴托洛梅在巴黎拉雪兹神父公墓所作的《死者纪念碑》，是其中一侧人物的缩小版本。原碑的死者、天使、通向彼岸的门和两侧行进的人群共同组织哀悼；单独铸成青铜后，女孩又能作为一件独立作品被观看。1894 年的购藏先于纪念碑 1899 年的揭幕，不能把两件作品的时间顺序颠倒。'},
      {title:'在展厅之间比较尺度',text:'从 55 厅《该隐》的非现场数字导览，到这里不足半米的独像，两件作品都让身体姿态承载情绪。一个用队列和荒原讲流亡，一个让哀悼凝在一个孩子身上；这属于观看比较，不表示作品原本相互影响或当前相邻。《该隐》11 月 5 日馆方目录仍标 55 厅，具体墙位未核；本作页标中层 59 厅，但未公开具体展柜或朝向。'}
    ],focus:{x:48,y:55,label:'蜷缩的身姿',note:'从低垂的头移向手臂与腿，观察轮廓怎样向内收拢。'}
  }
};
for(const note of Object.values(window.ORSAY_MIDDLE_SOUTH_NOTES))note.imagePage=note.source;
window.ORSAY_ROOM59_JASON_NOTE={
  id:'moreauJason1865',room:'59',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-24',
  artist:'古斯塔夫·莫罗',title:'伊阿宋',original:'Jason',year:'1865',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mes1butmwdsufxc.jpg',
  source:'https://www.musee-orsay.fr/fr/oeuvres/jason-1070',
  question:'画名只写伊阿宋，为什么美狄亚和文字也不可忽略？',
  short:'馆方法文页 2026 年 10 月 21 日更新，现标中层 59 厅；较旧语言页面仍有不同位置。先找两个人物与画中卷轴，再读这幅神话画如何让文字参与观看。数字图像台不是原作墙位。',
  chapters:[
    {title:'先辨认两个人',text:'馆方给出的主标题是《伊阿宋》，另一标题是《伊阿宋与美狄亚》，人物索引也同时列出两人。先不要把美狄亚当成主角身旁的装饰：沿两人的位置、手势和目光看，英雄形象怎样依赖她进入故事。馆方资料确认画作是 1865 年的油画，高 204 厘米、宽 115.5 厘米；屏幕尺寸无法还原站在原作前的纵向压迫感。'},
    {title:'一幅画为何带着诗句',text:'作品档案记录，画中卷轴写有奥维德《变形记》第七卷的诗句。试着先找卷轴，再回到两个人物：文字把神话来源带进画面，也提醒观众这不是对某一历史场景的实录。这里不把卷轴上的诗句自行翻译成特定剧情；想进一步确认内容，应对照原文和可靠译本。'},
    {title:'走到另一件象征主义作品旁',text:'本厅另一数字点是巴托洛梅《哭泣的女孩》：它把哀悼收在一个小身体里；莫罗则让神话人物、装饰和文字共同制造意义。两件作品的馆方逐件页现都标 59 厅，却没有公开彼此的墙位或展柜距离。旧英文、西语页仍写《伊阿宋》未展出，意大利语页保留 57 厅；较新的法文页给出 59 厅，仍需现场或后续资料核实。'}
  ],focus:{x:52,y:46,label:'人物与卷轴',note:'先找卷轴与两人的位置，再留意画中哪些细节把神话故事说得含蓄。'}
};
window.ORSAY_ROOM59_JASON_NOTE.imagePage=window.ORSAY_ROOM59_JASON_NOTE.source;
window.ORSAY_ROOM57_MEETING_NOTE={
  id:'bashkirtseffMeeting1884',room:'57',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-28',
  artist:'玛丽·巴什基尔采夫',title:'一个集会',original:'Un meeting',year:'1884',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ggu1bvbzf3luzb4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/un-meeting-54',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Jean Schormans',
  question:'一群孩子围着玩具，为什么画家把这一幕叫作“集会”？',
  short:'此前法英作品档案记录标 57 厅；11 月 11 日读到的英文页仍标本厅，策展短文已更新，但展后位置字段尚未完整复核。本数字点只供读画，不能证明原作就在这面墙。先找圆形人群，再看画面右侧背身的女孩。',
  chapters:[
    {title:'先看谁进入圆圈',text:'六个男孩围着年龄较大的孩子，目光和手势朝向他手中的弓形玩具；右边一个女孩背对观众，似乎正离开。沿每个人的视线走一圈，再问这幅画把谁放在讨论之内、谁留在边缘。馆方指出画家让自己处在孩子们的视线高度；近乎真人大小的画幅使街头小事获得与大型题材相近的分量。女孩的意图不能仅凭背影确定。'},
    {title:'街道细节与社会解释',text:'破旧的衣服、木栅栏、涂写和撕裂的海报，让场景有具体的城市质地。馆方把孩子们的罩衫与十九世纪八十年代初的学校生活联系起来；读画时也要分开看见的布料、场景线索和策展人的历史解释。题名“集会”借用了成年人谈论公共事务的词，既可带一点幽默，也让我们注意儿童如何模仿周围社会的发言和排斥。'},
    {title:'画家自己的声音在哪里',text:'巴什基尔采夫在女性难以进入巴黎美术学院的年代选择绘画，并在 1884 年沙龙展出此作。馆方还引述她对未获奖章的愤怒；这能帮助我们理解画家对承认与遗忘的焦虑，却不能把日记直接当作画中孩子的内心。回走到 57 厅《J’AI VU》文字学习点，再问：一幅画让谁被看见，档案摘录又让谁以自己的句子发声？馆方作品页虽标 57 厅，档案末次修改于 2026-10-19，早于展览开幕；这个比较发生在数字导览中，不证明两件实物相邻。'}
  ],focus:{x:51,y:49,label:'围成圈的男孩与右侧女孩',note:'沿人物目光绕过圆圈，再看右侧女孩与其他人的距离；不要从背影推断她的想法。'}
};
window.ORSAY_ROOM57_MEETING_NOTE.imagePage=window.ORSAY_ROOM57_MEETING_NOTE.source;
window.ORSAY_ROOM60_PROUST_NOTE={
  id:'blancheProust1892',room:'60',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-28',
  artist:'雅克-埃米尔·布朗什',title:'《马塞尔·普鲁斯特肖像》',original:'Portrait de Marcel Proust',year:'1892',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wrl1bxyx3u3qops.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-marcel-proust-25604',
  question:'为什么这位年轻人的肖像显得克制，却很难被忽略？',
  short:'馆方法英逐件页均标中层 60 厅，页面在《J’AI VU》开幕后更新；真实墙位和当日可见性仍待现场核对。先看黑色衣装与白色兰花。',
  chapters:[
    {title:'从黑与白开始看',text:'普鲁斯特正面站立，深色衣装几乎与背景合在一起；脸、衣领与纽扣孔上的白色兰花因此格外醒目。布朗什没有靠繁复道具展示身份，而是用明暗对比把视线引向面部。馆方认为画家当时采用迅速、流畅的笔法，却在这幅肖像里收敛了表现。先看兰花，再顺着白色衣领回到眼睛。'},
    {title:'别让名作变成预言',text:'这幅画作于 1892 年，普鲁斯特约 21 岁，当时还不是《追忆似水年华》的作者。我们今天知道他的文学成就，很容易倒过来在肖像里寻找“天才的预兆”；更扎实的看法是先问 1892 年的观众能看到什么：青年、衣着、姿态，以及画家如何制造内向而庄重的神情。馆方记载这幅画原本可能是全身像，现存画幅的裁切也会影响我们理解他的站姿。'},
    {title:'在展厅里比较媒介',text:'馆方作品页于 2026 年 10 月 21 日更新后仍将本作标在中层 60 厅，法文和英文位置一致。这支持将它作为本厅当季可寻找的作品，但网页没有给墙位，也不能保证参观当天没有临时调动。同厅另一个数字点讲霍尔泽如何选取十九世纪文字；走过去比较：肖像让一人的形象留下来，档案装置让许多人的话重新被读到。此比较是学习路线，不表示两件作品在真实墙面上相邻。'}
  ],focus:{x:52,y:43,label:'兰花、衣领与眼睛',note:'沿最亮的兰花和衣领回到脸部；不要把后来的文学成就当成画中已经证实的性格。'}
};
window.ORSAY_ROOM60_PROUST_NOTE.imagePage=window.ORSAY_ROOM60_PROUST_NOTE.source;
window.ORSAY_ROOM55_DALOU_NOTE={
  id:'dalouProneSketch1883',room:'55',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-27',
  artist:'艾梅－朱尔·达卢',title:'俯卧的人：一件陶土小稿',original:'Homme couché sur le ventre',year:'1883–1897',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/xwj1bx8hp7f6a9s.jpg',
  imagePage:'https://www.musee-orsay.fr/en/artworks/homme-couche-sur-le-ventre-6300',
  source:'https://www.musee-orsay.fr/en/artworks/homme-couche-sur-le-ventre-6300',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/homme-couche-sur-le-ventre-6300',extraSourceLabel:'较早的法文记录 ↗',
  question:'一件还在构思阶段的小雕塑，能让我们看到什么？',
  short:'馆方英文逐件页 10 月 18 日标中层 55 厅；较早的法文页标未展出，两页陈列状态冲突。《J’AI VU》20 日开幕后原件是否留在此厅待复核。此处只展示馆藏图像。',
  chapters:[
    {title:'先从身体姿态看',text:'达卢把人物放成俯卧姿态，馆方将作品记为陶土小稿，长 28.5 厘米、高 7.2 厘米。先沿头部、背部和四肢观察身体怎样贴近地面，再试着想象从侧面看会不会改变对重量的感受。一张正面图不能代替绕着雕塑观看。'},
    {title:'小稿与完成品之间',text:'“小稿”说明它属于雕塑构思和塑形的过程，不能仅凭这一件断言最后一定制作了对应的纪念碑。陶土便于反复塑造；比较相邻数字点的科尔蒙巨幅《该隐》：那幅画借成群人物和荒原组织故事，这件小稿则把注意力收在一个身体上。这个比较只讨论形式，不暗示两件原作今天相邻。'},
    {title:'把陈列时间也当作证据',text:'馆方英文逐件页 2026 年 10 月 18 日标“中层 55 厅”；法文逐件页 6 月 18 日仍标“当前未展出”。两种语言的记录相互矛盾，而且英文记录早于《J’AI VU》10 月 20 日开幕。展览可能改变展柜，本 Demo 只能说开幕前英文页曾标 55 厅，不把像素图像台称为当日原件位置。'}
  ],focus:{x:52,y:53,label:'俯卧身体与地面',note:'沿着头、背和四肢寻找支撑点，再想象从另一侧环绕观看。'}
};
window.ORSAY_ROOM55_CABET_NOTE={
  id:'cabet1871',room:'55',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-11-11',
  artist:'保罗·卡贝；达马（石雕实践者）',title:'一八七一年',original:'Mil huit cent soixante et onze',year:'1872–1877',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fif1bx4sg5e942o.jpg',
  imagePage:'https://www.musee-orsay.fr/en/artworks/mil-huit-cent-soixante-et-onze-5029',
  source:'https://www.musee-orsay.fr/en/artworks/mil-huit-cent-soixante-et-onze-5029',
  question:'一尊没有战斗场面的雕像，怎样讲述一场战争？',
  short:'馆方法英逐件页 11 月 2 日更新后均标中层 55 厅，已取得开幕后目录依据；真实底座与朝向仍待核。这里是馆藏图像的数字学习点。',
  chapters:[
    {title:'先看身体，再读年份',text:'一位披着面纱的女子坐着，以手掩面。馆方将其归为 1870–1871 年普法战争的哀悼寓言。先不读标题，观察身体如何向内收拢、面纱怎样遮住表情；再看底座前方的罗马数字 MDCCCLXXI。雕像不用战场场景，而让一个身体替一段历史承受悲痛。最后一句是基于造型的解读。'},
    {title:'石材、尺寸与完成者',text:'馆方登记这件大理石雕像高 125 厘米、重 867 公斤，国家在 1873 年下单。卡贝 1876 年去世后，作品由石雕实践者达马完成，1877 年展于沙龙。署名刻在座位右侧，年份刻在底座前方。观看时不妨把“作者”拆成构思、雕凿、国家委托与展出几个过程；它们共同构成我们今天看到的实物。'},
    {title:'从战争主题走回原作证据',text:'55 厅另有《J’AI VU》战争主题学习点。把那里的文字与这尊雕像比较：一个通过文字陈述和遮盖，让历史进入当代现场；一个通过面纱、姿态与大理石，让 1871 年成为可观看的寓言。这个比较不表示卡贝原作此刻在 Holzer 装置旁。馆方法英逐件页均于 11 月 2 日更新并标 55 厅，晚于 10 月 20 日开幕；目录厅号不能推出现场底座、朝向或与装置的间距，仍需可定位的照片或清单核实。'}
  ],focus:{x:52,y:54,label:'面纱、掩面的手与底座年份',note:'先看身体姿态，再找前方底座的 MDCCCLXXI；数字照片无法替代绕雕像观看。'}
};
window.ORSAY_ROOM58_EDELFELT_ARCHIVE=window.ORSAY_MIDDLE_SOUTH_NOTES['58'];
window.ORSAY_MIDDLE_SOUTH_NOTES['58']={
  id:'bastienLepageHaymaking1877',room:'58',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-22',
  artist:'朱尔·巴斯蒂安－勒帕热',title:'收割干草',original:'Les Foins',year:'1877',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/xip1buto5zn41gg.jpg',source:'https://www.musee-orsay.fr/en/artworks/les-foins-9174',imagePage:'https://www.musee-orsay.fr/en/artworks/les-foins-9174',
  question:'为什么画中的休息不像田园牧歌？',short:'馆方作品页于 2026 年 10 月 19 日更新，标中层 58 厅；《J’AI VU》次日开幕，原作此后是否仍在场待核。先看疲惫的人，再看占据画面上半部的田野。数字图像的位置不是原作墙位。',
  chapters:[
    {title:'先看休息的人',text:'一名女子坐在前景，身后有人躺下休息。她的神情、松垂的姿态与大片收割后的土地，使这一刻更接近劳动后的疲惫，而不是悠闲的郊游。沿画面向上看：地平线被抬得很高，干草几乎填满了人物之外的空间。'},
    {title:'自然主义怎样改变田园画',text:'馆方说明，巴斯蒂安－勒帕热参考诗歌描绘割草人，却用近距离取景、高地平线和明亮色调重新组织画面。左拉称赞过这幅画的自然主义。把农民的疲劳与形式上的大胆放在一起看，比单说“画得真实”更接近作品的问题：画家让谁成为值得正面观看的主体？'},
    {title:'走回底层比较劳动',text:'到 0 层 5 厅的米勒《拾穗者》数字导览，再回想这幅画。两者都画田间劳动，却让观看落在不同的时刻：米勒画重复的弯腰动作，巴斯蒂安－勒帕热画劳动后的停顿。馆方当前作品页将《收割干草》标在中层 58 厅，但没有公布墙位；本游戏的画框、距离和朝向都只是寻找与比较的学习点。'}
  ],focus:{x:52,y:62,label:'疲惫的人与高地平线',note:'先辨认坐着的人和躺着的人，再顺着田地向上寻找地平线。'}
};
window.ORSAY_ROOM56_SECOND_NOTE={
  id:'dalouChatimentsRelief',room:'56',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-20',
  artist:'艾梅－朱尔·达卢',title:'惩罚（三号）',original:'Les Châtiments n° 3',year:'创作年代未精确（1838–1902）',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/awh1bx6e0po6668.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/les-chatiments-ndeg-3-68130',
  question:'不到十六厘米的浮雕，怎样与一部政治诗集发生关系？',short:'馆方现行作品页标中层 56 厅；先看青铜表面的人物关系，再留意这件模型与后来的铸造过程。数字图像台不是原作展位。',
  chapters:[
    {title:'先看小尺度',text:'馆方把它记作高 15.7 厘米、宽 11.6 厘米、厚 3.2 厘米的青铜浮雕模型。图像可放大，但原件仍是一件需要靠近才能细看的小物。先指出画面里的人物和布褶，再问浅浅的起伏怎样让他们从金属背景中显现。单张正面照片无法证明从侧面看到的效果。'},
    {title:'标题与制作并不相同',text:'馆方将作品与雨果《惩罚集》相联系，作品页只给出达卢的生卒年作为宽泛年代，不能把它硬定为某一年。档案另记载：达卢与苏斯铸造厂在 1899 年签过包含这组作品的复制合同。文学题目、浮雕模型、后续铸造属于不同环节；读作品时要分别追问形象、文字与物件的制作史。'},
    {title:'走向另一种受压的身体',text:'在 56 厅另一处数字点看赫特格 1902 年《人类机器》。两件都是浮雕，都让人体与压迫感有关；一件借文学题目引出政治寓意，一件让矿工与坑道结构相接。比较人物占据多少画面、材料表面的深浅如何影响你识别身体。两作的厅号有馆方作品页支持，但相邻展位与具体墙位未经确认。'}
  ],focus:{x:51,y:50,label:'浮雕人物与背景',note:'找出人物与背景分离的一段边缘，再看哪一处仍连在青铜底面上。'}
};
window.ORSAY_ROOM56_SECOND_NOTE.imagePage=window.ORSAY_ROOM56_SECOND_NOTE.source;
window.ORSAY_ROOM56_FORGERON_NOTE={
  id:'dalouForgeron1886',room:'56',readerOnly:true,locationScope:'middleRoom',checkedAt:'2026-10-28',
  artist:'艾梅－朱尔·达卢',title:'铁匠',original:'Forgeron',year:'1886',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/pfi1bx8cqpog62o.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/forgeron-6289',
  question:'举起锤子的瞬间，为什么要先看脚下？',short:'馆方逐件页标中层 56 厅，但档案最后修改于 2026-06-18，早于秋季《J’AI VU》；当季实物位置待核。这是可步行抵达的数字图像点。',
  chapters:[
    {title:'先沿身体找力量',text:'从支撑的双脚向上看围裙、扭转的躯干和举起的锤子。姿势让人预期下一击，但静止模型并不告诉我们铁匠要敲哪一块铁。馆方将它记录为 1886 年、高 67.8 厘米的着色石膏模型；数字照片放大了观看尺度，不能代替绕到侧面观察。'},
    {title:'石膏也能讲劳动',text:'不要因表面颜色就把它认作青铜：馆方明确记为着色石膏。锤子、围裙和动作使“铁匠”的职业可辨；把工匠塑成值得单独观看的人物，是这件作品向观众提出的问题。具体劳动场景、人物身份和下一秒的动作，不能从作品档案中编造。'},
    {title:'走过三处，再比较',text:'到同厅另两处数字点看赫特格《人类机器》和达卢《惩罚（三号）》。铁匠以立体姿势蓄力；矿工被压在坑道木支架之间；浅浮雕的政治寓意还需借雨果诗集的题目理解。请分别找一个身体与工具或背景接触的地方，再比较立体模型与浅浮雕给你的观看距离。三件作品的数字点只是学习路径，馆方没有公布它们在十月的展柜位置或相对顺序。'}
  ],focus:{x:54,y:50,label:'脚、围裙与锤子',note:'先找支撑点，再顺着举起的手臂看向锤头；不要把想象中的铁砧当作已知事实。'}
};
window.ORSAY_ROOM56_FORGERON_NOTE.imagePage=window.ORSAY_ROOM56_FORGERON_NOTE.source;
window.ORSAY_ROOM50_SECOND_NOTE={
  id:'yencesseViolet1900',room:'50',readerOnly:true,locationScope:'middlePasserelle',checkedAt:'2026-10-19',
  artist:'奥维德·扬塞斯',title:'紫罗兰女子',original:'Femme à la violette',year:'1900',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hyi1bw0i0tk21cw.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/femme-la-violette-56152',
  question:'同样是奖章，为什么这件作品更像一幅贴近人的小肖像？',short:'先看侧脸的轮廓，再找与发饰融在一起的紫罗兰。馆方只标“中层连桥”，没有给出展柜位置。',
  chapters:[
    {title:'从圆形里找一张脸',text:'馆方档案把它记为 1900 年的单面青铜奖章，宽约十厘米。女子以侧面半身像出现，发饰带有植物形，紫罗兰进入人物周围的装饰。先沿额头、鼻梁和下颌看完整条轮廓，再留意花与头发在哪里连成一体。'},
    {title:'奖章不只纪念国家大事',text:'同一条连桥上的 1889 年世博会奖章是铸压的双面青铜，用铭文标出共和国、巴黎和事件；这件则是铸造的单面浮雕。它不靠宏大的事件说明自身，而把人物、花和线条放在有限表面。把它读作更亲密的观看方式，是从两件作品形式出发的解读，不等于知道模特身份或制作委托。'},
    {title:'站在桥上比较两种时间',text:'从第一处数字导览走到这里，再回想奖章上的 1889 年。两件作品相隔十一年，恰好跨过奥赛车站和酒店建成的 1900 年；但不能因此说它们原本为同一展览或建筑制作。馆方现行作品页只确认两件都在“中层连桥”，没有给出它们是否在同一展柜或相对摆放。'}
  ],focus:{x:52,y:46,label:'侧影与花',note:'顺着脸的侧面线条移动目光，再找植物形发饰怎样贴近人物。'}
};
window.ORSAY_ROOM50_SECOND_NOTE.imagePage=window.ORSAY_ROOM50_SECOND_NOTE.source;
window.ORSAY_ROOM51_CEILING_NOTE={
  id:'fritelApollo1900',room:'51',readerOnly:true,locationScope:'fixedRoomDecor',checkedAt:'2026-10-20',
  artist:'皮埃尔·弗里泰尔',title:'《阿波罗的战车》：节庆大厅天顶画',original:"Le char d'Apollon",year:'1900',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/uwi1bx9a6ygzkrk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/decor-peint-de-la-salle-des-fetes-de-lancien-hotel-terminus-plafond-tondo-le-char-dapollon-20376',
  question:'如果只沿墙看画，会错过这间大厅的什么？',short:'从《诗歌》的墙面数字导览走到另一侧，再抬头看天顶。馆方确认圆形画《阿波罗的战车》属于 51 厅原酒店装饰；游戏里的观看点和方位是示意。',
  chapters:[
    {title:'先抬头寻找圆形画面',text:'馆方将《阿波罗的战车》记作天顶圆画，直径约 120 厘米，油画布贴附在灰泥上。档案主题标签包含阿波罗、战车和马；先在图像里辨认这些元素，再看圆形边缘怎样限制人物与车马的方向。屏幕图像让你细看，但无法替代仰头观看天顶的身体经验。'},
    {title:'墙面与天顶一起构成大厅',text:'同一位画家在 1900 年为旧酒店节庆大厅制作了《诗歌》等墙面装饰与这幅天顶画。它们原本不是可随意移动的两张展厅挂画：作品的形状分别回应墙上梯形区和天顶圆形区。把阿波罗读作艺术与光明的古典象征，是基于图像和神话的解释；档案并未给出当年每位旅客如何理解它。'},
    {title:'走回入口再看整个空间',text:'从本数字点走回《诗歌》学习点，再观察柱、窗和顶部装饰如何共同组织视线。奥赛保留了旧酒店的空间，让观看从单件作品扩展到建筑史。馆方档案确认原作在 51 厅天顶，但 Demo 没有配准天顶画在屏幕中的位置、朝向、窗格比例或两处学习点的真实间距。'}
  ],focus:{x:50,y:40,label:'阿波罗与战车',note:'从圆形边界向中心看，找出车马与人物怎样被安排在同一个天顶画面。'}
};
window.ORSAY_ROOM51_CEILING_NOTE.imagePage=window.ORSAY_ROOM51_CEILING_NOTE.source;
window.ORSAY_ROOM58_NATURALISM_NOTE={
  id:'lhermitteHarvestPay1882',room:'58',readerOnly:true,locationScope:'collection',checkedAt:'2026-10-20',
  artist:'莱昂·莱尔米特',title:'收割者的报酬',original:'La Paye des moissonneurs',year:'1882',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bjd1cnepayoadfk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-paye-des-moissonneurs-9169',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski。馆方现行作品页明确标注原作未展出。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-paye-des-moissonneurs-9169',
  extraSource:'https://www.musee-orsay.fr/fr/vous-etes/groupes/scolaires-et-periscolaires/realisme-et-naturalisme-52',extraSourceLabel:'馆方自然主义导览 ↗',
  question:'为什么一场发工资的日常活动，可以拥有历史画的尺度？',
  short:'这件作品当前未展出，只在 58 厅自然主义主题的馆藏档案学习点出现。先找谁付钱、谁等钱，再看画家怎样分配人物的位置。',
  chapters:[
    {title:'把劳动的关系画出来',text:'画面中心并非英雄，而是收割结束后的付款。先辨认递出钱币的人与等候的人，观察他们之间的手势、目光和距离。馆方还辨认出画面左侧坐着的割草人卡西米尔·德昂；他在劳动后神情恍惚。莱尔米特让具体的人与报酬关系进入大画幅，不只是制造“乡村气氛”。'},
    {title:'日常题材也有大型构图',text:'馆方作品页记载这幅 1882 年油画高 2.15 米、宽 2.72 米，并在当年沙龙展出和购入。这样的尺寸会让观众像面对历史画那样站在一群人物面前。馆方分析同时指出，它呈现劳动生活，却没有把付款场景画成直接的抗议宣言；自然主义并非“画得像照片”这么简单。'},
    {title:'从 56 厅走回来看',text:'56 厅《人类机器》把矿工压进狭小的坑道支架；这幅画则让收割者与支付者分布在开阔的场景里。比较谁占据画面中心，哪种劳动被看见，哪种关系需要标题才会显出。前一件作品的馆方页面标 56 厅；这件画的现行页面明确写未展出。两处数字学习点不能当作原作的相对展位。'}
  ],focus:{x:53,y:53,label:'付款与等候的手势',note:'从递钱的手开始，沿人物的目光看向等候者；再检查谁站着、谁坐着。'}
};
// A level-two viewpoint study; the guide and museum history establish the overlook, not this pixel coordinate.
window.ORSAY_MIDDLE_SOUTH_VIEW_NOTE={
  id:'orsayMiddleTerraceView',room:'middleSouthPassage',readerOnly:true,locationScope:'middleArchitecture',checkedAt:'2026-10-21',
  artist:'维克多·拉卢；ACT-Architecture；盖·奥朗蒂',title:'从中层平台回望中殿',original:'De la gare au musée',year:'1900／1986',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lxs1bfzd2msljog.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',
  imageCredit:'吉姆·珀塞尔，1986 年中殿历史照片；© Musée d’Orsay, Dist. RMN-Grand Palais / Jim Purcell。不是当前栏边视角或陈列照片。',
  source:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',
  question:'为什么换到中层，同一座旧车站会显出另一种参观路线？',
  short:'先沿平台走到栏边，再转向中殿：下方是底层中轴，身后是通往展厅的中层路线。观察点位置为游戏示意。',
  chapters:[
    {title:'先辨认上下两条路线',text:'馆方建筑史说明，底层展厅分布在中央通道两侧；中层露台俯瞰中央通道，并引向这一层的展厅。请先想象刚才在底层沿长轴行走的视线，再从这里看同一轴线的上方关系。Demo 的栏位、可见角度与这个数字点的坐标没有现场测绘。'},
    {title:'平台为何不只是走廊',text:'1900 年开幕的车站大厅原本承担交通与人流组织。改建成博物馆时，ACT-Architecture 将大中殿作为参观主轴，盖·奥朗蒂负责初期室内布展。中层平台让人一边望见主轴，一边转入不同展区；走廊因而也是理解建筑的观看位置。'},
    {title:'回到下面再核对',text:'馆方记载原车站大厅长 138 米、宽 40 米、高 32 米；这些是历史建筑尺度，不是 Demo 中像素距离。若你在底层已读过“从车站到博物馆的中轴”，可比较两次视角：下面感受长度，上面辨认展厅与主轴的层次。图片摄于 1986 年，不可据此推断 2026 年作品、栏杆或门洞的精确位置。'}
  ],focus:{x:50,y:49,label:'中殿的长轴与两侧层次',note:'这是一张 1986 年历史照片。先找长轴，再辨认上方平台相对于底层通道的位置。'}
};

;
// orsay-holzer-guides.js
// Exhibition-wide learning points. Museum English and French pages disagree on the room list; neither locates individual installations.
const holzerSource='https://www.musee-orsay.fr/en/program/whats-on/exhibitions/jenny-holzer-jai-vu';
const holzerBooklet='https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-10/Brochure%20Expo-Holzer_web_1.pdf';
const holzerTextCredits='https://www.musee-orsay.fr/fr/magazine/2026-10-21/jai-savoure-les-mots-jenny-holzer';
const holzerInteriorImage='https://cdn.mediatheque.epmoo.fr/link/3c9igq/lmu1d14i1r9rwu8.jpg';
const holzerEyewitness='https://www.pinkpink.space/2026/10/26/jenny-holzer-musee-dorsay-jai-vu-en/';
const holzerPressKit='https://presse-orsay-orangerie.epmo-musees.fr/download/?n=DP-PK+Jenny+Holzer+J%27ai+vu+au+mus%C3%A9e+d%27Orsay.pdf&picid=34515';
window.ORSAY_HOLZER_GUIDES={
  '55':{
    id:'holzerWarHistory55',room:'55',readerOnly:true,locationScope:'programContext',checkedAt:'2026-10-28',validThrough:'2027-02-21',
    artist:'亨利·卢梭 × 珍妮·霍尔泽',title:'《战争》：与 J’AI VU 对读',original:'La Guerre / J’AI VU',year:'约 1894／2026',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/iut1butm3xrpxxc.jpg',imageCredit:'作品图像：© RMN-Grand Palais (Musée d’Orsay) / image RMN-GP；10 月 26 日独立报道指认 55 厅，馆方逐件页仍标未展出，墙位未确认。',source:'https://www.musee-orsay.fr/fr/oeuvres/la-guerre-8002',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-guerre-8002',extraSource:holzerEyewitness,extraSourceLabel:'10 月 26 日现场报道与自摄照片 ↗',exhibitionSource:holzerPressKit,exhibitionSourceLabel:'馆方新闻资料包第 22 页 ↗',
    question:'一间历史画厅把不同战争放在一起时，谁决定我们先看见什么？',
    short:'馆方新闻资料包第 22 页指明 55 厅安排八幅大幅遮盖画；10 月 26 日独立现场报道还将卢梭《战争》与 LED 同框照片指向本厅，但馆方逐件页仍写未展出。数字点不表示实物墙位。',
    chapters:[
      {title:'先辨认战争画中的视线',text:'10 月 26 日现场作者明确写博物馆将 55 厅重挂为战争主题，列出卢梭《战争》、德塔耶《梦》和埃尔维耶《1848 年六月的街垒》；随文自摄照片拍到《战争》与霍尔泽 LED、遮盖绘画同框，但画面里没有 55 厅门牌。馆方 10 月 19 日新闻资料包第 22 页已直接指名 55 厅有八幅大幅遮盖画；它比现场报道更明确地确认展览规划的厅号，却没有给这些画的逐件题名或墙位，也早于开幕一天。卢梭《战争》是否在开幕后挂于此厅仍须另证。馆方作品页描述《战争》里一名持剑和火炬的女子骑在怪异的马形生物上，下面是尸体和乌鸦，红与黑几乎占尽画面。先看视线被骑者拉到哪里，再看底部的人如何几乎失去个体身份；游戏数字点不能替代真实墙位。'},
      {title:'比较图像与被遮住的文字',text:'《战争》约作于 1894 年，馆方认为它仍带着 1870 年战争与巴黎公社的记忆；馆方新闻资料包说明 55 厅八幅遮盖画的议题包括伊拉克战争、针对被拘押者的审讯手法和新兴人工智能威胁；资料包没有给八幅画的逐件题名。霍尔泽借文件中的涂黑痕迹，把“谁决定什么可见”变成画面本身的问题。一个用色彩和形体讲战争，一个让缺失的文字也成为证据。对照时先分开作品描绘的年代、档案原本写成的时间和今天展览的编排。独立报道把同场照片指向 55 厅，但馆方 10 月 16 日更新的《战争》逐件页仍标未展出；新闻资料包确认了霍尔泽遮盖画的厅号，但《战争》的实际挂位仍需带厅牌的照片或馆方开幕后画单。'},
      {title:'把脚步带向四种展厅',text:'另一处《该隐》数字导览使用馆藏图像讲述流亡；馆方 10 月 19 日逐件页标 55 厅，但早于《J’AI VU》开幕，开幕后位置待核。馆方法文展页称灯光作品跨越历史画、自然主义、象征主义和下层库尔贝厅；公开施工合同写 55、58、59、7 厅。沿连接带去 58、59 厅，再经楼层通路去底层 7 厅，比较不同的历史叙述。这个顺序是学习路线；合同只说明工程范围，不能证明最终 LED 经过哪些门洞或作品挂位。'}
    ],focus:{x:51,y:40,label:'骑者、怪马与画面底部的人群',note:'从骑者手中的剑与火炬移到画面下方，分辨寓言形象和躺倒的人。此图是馆藏复制，不是 55 厅现场照片。'}
  },
  '57':{
    id:'holzerArchiveVoices',room:'57',readerOnly:true,locationScope:'programContext',checkedAt:'2026-10-28',validThrough:'2027-02-21',
    artist:'珍妮·霍尔泽',title:'J’AI VU：谁留下了十九世纪的声音？',original:'J’AI VU',year:'2026',
    imageUrl:holzerInteriorImage,imageCredit:'2026 年馆方展览现场照片：© Musée d’Orsay / Laëtitia Striffling-Marcu © Adagp, Paris, 2026；馆方未给出照片中的厅号。',source:holzerSource,imagePage:holzerTextCredits,extraSource:holzerEyewitness,extraSourceLabel:'10 月 26 日 57 厅现场报道 ↗',exhibitionSource:holzerPressKit,exhibitionSourceLabel:'馆方新闻资料包第 22–23 页 ↗',
    question:'走进一间正在换陈的展厅时，谁的文字通常不在墙上？',
    short:'馆方新闻资料包第 22–23 页明确 57 厅安排两幅大画和 34 幅较小金属箔画；10 月 26 日现场报道也指向本厅。逐件题名、挂位和开幕后在场状态仍待核；这里是数字学习入口。',
    chapters:[
      {title:'先辨认说话的人',text:'馆方 10 月 21 日公布：霍尔泽研究了约 985 个文字来源，最后从 424 个来源选出约 753 段文字，涉及 73 位作者；研究阶段统计的 91 个单位还包括报刊与机构。片段、文件和作者不能混为一谈：一份文件可截取几段，一位作者可留下多份文件。遇到一句话，先问谁在什么时间、对谁说，再问为什么今天只读到这一段。上述数字属于整展，不是 57 厅的逐件清单。'},
      {title:'一段历史有很多声音',text:'馆方为 LED《ÉCRIT》列出的写作者包含玛丽·巴什基尔采夫、玛丽·卡萨特与路易丝·米歇尔；同一名单还收有报纸、档案机构和政治文本。展览主题跨越战争、巴黎公社、殖民主义、劳工与艺术批评。这些文字不构成一幅画的统一说明词，彼此可能分歧。回想 55 厅历史画学习点：画家用构图把人群组织为可见场面，霍尔泽让不同的文字在画面旁重新发声。作者在 LED 名单中，不等于她的某句话就显示在你脚下的 57 厅。'},
      {title:'从遮盖的档案读到一句话',text:'馆方统计全展约 753 段所选文字中，331 段以法英双语呈现、243 段只以法语呈现、179 段只以英语呈现。先问自己读懂了哪一种语言，再找原文、日期与出处。10 月 26 日一位现场作者以自摄照片指认 57 厅有 34 幅较小的金属箔绘画，并写到一幅被大面积遮盖、只露出“shifting to softer targets”的画，以及另一幅讨论人工智能的《Teaching Robots》。试着比较：前者剩下的四个词让你产生什么猜测？哪些关键事实仍被黑块挡住？后者为何需要知道文件写作的年代和目的，才能讨论今天的技术？这不是让观众凭一行字猜出整份档案，而是学习区分可见证据、解释和未知。馆方新闻资料包已直接确认 57 厅规划两幅大画与三十四幅小画：两幅大画一幅讨论人工智能引发的伦理和道德责任，另一幅取材于一份讨论国内威胁的报告，文字几乎全部遮盖，只剩“shifting to softer targets”可读。独立报道拍到小画群，却未给逐墙清单；不能由议题相近就认定《Teaching Robots》是资料包所指的哪一幅，或推定其具体墙位。馆方 LED 照片也未标厅号，不能当作 57 厅的逐墙实拍。走到 60 厅整展学习点，再比较金属反光、石刻与滚动文字各要求怎样停留。'}
    ],focus:{x:50,y:37,label:'拱顶下的 LED 文字',note:'对照发光文字、浅色墙面与装饰拱顶，想一想文字如何改变视线。这是馆方现场照片，厅号与墙体属性待核。'}
  },
  '60':{
    id:'holzerStoneAndLight',room:'57／58／60',readerOnly:true,locationScope:'programContext',checkedAt:'2026-10-27',validThrough:'2027-02-21',
    artist:'珍妮·霍尔泽',title:'J’AI VU：同一段文字如何改变观看？',original:'J’AI VU',year:'2026',
    imageUrl:holzerInteriorImage,imageCredit:'2026 年馆方展览现场照片：© Musée d’Orsay / Laëtitia Striffling-Marcu © Adagp, Paris, 2026；馆方未给出照片中的厅号。与 57 厅数字学习点共用同一张未定位的现场图。',source:holzerBooklet,imagePage:'https://www.musee-orsay.fr/fr/magazine/2026-10-21/jai-savoure-les-mots-jenny-holzer',extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-10-21/jai-savoure-les-mots-jenny-holzer',extraSourceLabel:'馆方现场照片与文字来源 ↗',exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/evenements/projections-lumineuses-jenny-holzer-eclaire',exhibitionSourceLabel:'《ÉCLAIRÉ》时间与馆内屏幕 ↗',
    question:'文字放在石凳、立柱或 LED 上，会变成同一种阅读吗？',
    short:'先看馆方现场照片：LED 横过拱顶前方，但照片没有厅号。本区是整展学习入口，不是装置在 60 厅的定位。再比较石刻与灯光要求怎样移动和等待。',
    chapters:[
      {title:'材料决定阅读速度',text:'馆方 2026 年 10 月 21 日刊出的现场照片，拍到文字灯带、拱顶和窗；照片未标厅号，不能据拱顶把它放入 60 厅。展览折页列出十七张刻字石凳、两根石柱；第 2 页示意图把编号 1–10 标在底层、11–19 标在中层。但馆方同日文章又说十九件石作分布在底层空间，楼层表述彼此冲突；具体位置须以现场展签核对。跨层 LED 装置另以逾 650 段文字组成 24 小时循环。折页把《A CONFLICT》列为萨朗科兰－伊列大理石凳，把《MAD JUST NOW》列为绿色奇波利诺大理石柱；两件的厅号仍待核。刻在石上的句子可以靠近、停留；电子文字则随时间消失或重现。开幕周另有塞纳侧外墙投影《ÉCLAIRÉ》，仅在 10 月 18–22 日晚间播放；馆方称从 23 日到闭幕会在馆内屏幕重放片段，但未公布屏幕位置。屏幕不是这张 LED 现场照里的装置，也不能放进本厅的虚拟墙面。比较不同媒介要求的行走与等待；手册的楼层点位尚未配准到本 Demo 的 60 厅。'},
      {title:'一份文件怎样成为一幅画',text:'馆方手册说，霍尔泽将解密政府文件手工转写到亚麻布上，叠加油彩，有时再覆金属箔；她也借鉴俄国至上主义对色、光与形的探索。遮盖文字的黑块既是档案里留下的缺口，也是画面上的形状。馆方新闻资料包第 22–23 页进一步指明：临塞纳河的 57 厅规划两幅大画与三十四幅小幅金属箔遮盖画，表面会随河面的光线改变；这是资料包的厅级信息，不是每幅的现场墙位。试着分开两种观看：先问哪些字被遮住、谁作出遮盖决定；再看黑块、留白与反光怎样组织视线。作品让“保密可能保护谁、又可能掩盖什么”成为问题，并未替每份文件给出同一个答案。法文展页只说独立展室在塞纳河侧，折页的着色区域未印厅号；现在馆方新闻资料包已直接指名 57 厅，10 月 26 日独立现场作者也这样指认。资料包生成于开幕前一天，现场照片未见厅牌，仍需可配准的开幕后资料确认具体画位与通道。'},
      {title:'让文字和画互相追问',text:'馆方说，每件刻字石作都与一件馆藏绘画或雕塑对话，却没有在手册中逐一列出配对和厅号；现场看到石凳时，先核对展签，不用距离替代证据。霍尔泽也以十九世纪资料回应奥赛所收藏的时代。读完后经 F 交通核走到底层 7 厅，读库尔贝《画家的画室》的数字导览：画面让谁可见，文字又让谁开口？馆方只说 LED 延伸至下层库尔贝厅，没有说明对应 6／7 厅或具体站位；这条步行路线是学习顺序，不是装置动线。'}
    ],focus:{x:48,y:52,label:'灯带与拱顶的相对位置',note:'看发光文字如何横向穿过视野，再追问：原处的建筑细节是否仍看得清？这张现场照片不能定位到 60 厅。'}
  }
};

// The museum's current object page says this painting is not displayed. Its former room-57
// placement belongs to a dated teaching route; this is a separate, nonphysical archive stand.
window.ORSAY_ROOM57_ARCHIVE_NOTE={
  id:'devambezCharge1902Archive',room:'57',readerOnly:true,locationScope:'collection',checkedAt:'2026-10-21',
  artist:'安德烈·德瓦姆贝兹',title:'《冲锋》',original:'La Charge',year:'约 1902',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/utk1buws80l1hi8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-charge-9246',
  imageCredit:'图像：© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski；经馆方作品页在线展示。原作当前未展出。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/la-charge-9246',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_art_et_pouvoir.pdf',extraSourceLabel:'馆方旧教学路线（非当季厅位）↗',
  question:'从楼上俯看一场冲突，画家把谁放在画面中央？',
  short:'先沿画中的斜线找警察与奔散的人，再看中央路灯周围的空地。馆方现行档案写原作未展出；这里是历史馆藏数字图像，不是 57 厅挂画。',
  chapters:[
    {title:'让目光顺着斜线走',text:'德瓦姆贝兹以俯视角度画街头冲突。先从画面一端沿斜线寻找警察队列，再看奔散的人群与中央路灯附近的空处。透视并非只是记录：它决定我们先看见队列的秩序，还是个人的处境。馆方把作品年代记为约 1902 年，不能把画中人直接认作某一场已确认的示威者。'},
    {title:'同一画面可以被不同权力观看',text:'馆方作品页说明，此画曾长期放在 1927–1934 年任巴黎警察局长的 Chiappe 办公室。作品诞生、后来悬挂的行政空间与今天的馆藏解读，是三个不同的时间和语境。观看位置会改变提问：在画面里被当作“人群”的人，若能说话，会怎样描述这条街？'},
    {title:'走向另一侧，换一种证据',text:'同厅另一处霍尔泽数字学习点介绍十九世纪档案文字。读完两处再比较：画家让我们从高处看见人群的形状，档案文字可能把某个具体写作者的经历带回来；文字同样经过选择和剪辑，不能自动代表所有人的声音。馆方旧教学路线曾把《冲锋》写在 57 厅，但 2026 年作品页明确标原作未展出。两个数字点之间的方向与距离纯属交互设计。'}
  ],
  focus:{x:51,y:51,label:'路灯周围的空处',note:'从这里追随画面的斜线，再观察谁在画面中央、谁被压向边缘。'}
};

;
// orsay-middle-terraces.js
// The museum names the sculpture terrace, but does not publish each sculpture's standing coordinates.
window.ORSAY_MIDDLE_TERRACE_NOTES={
  terrace1870:{
    id:'barriasNature1899',room:'terrace1870',readerOnly:true,locationScope:'sculptureTerrace',checkedAt:'2026-10-19',
    artist:'埃内斯特·巴里亚斯',title:'揭开面纱的自然',original:'La Nature se dévoilant',year:'1899',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/tln1bvf1zhi4atc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-nature-se-devoilant-2016',
    question:'一尊雕像为什么用不止一种石材来表现“自然”？',short:'沿着掀开的面纱，看表面颜色和质地怎样改变。',
    chapters:[
      {title:'不要把雕像当成平面的照片',text:'这件作品高约两米。站在平台上观看时，先留意人物身体、面纱和基座在前后方向的关系；换个位置看，轮廓和遮挡就会改变。数字导览展示的是作品资料，实际站位尚未定位。'},
      {title:'材料也在讲故事',text:'馆方列出多色大理石、阿尔及利亚缟玛瑙、孔雀石和青金石。不同材质让肌肤、布料及细部各有光泽。作品原为波尔多医学院装饰而作，用“自然”揭开面纱的寓言，把科学求知的理想变成人物动作。'},
      {title:'从平台回望建筑',text:'奥赛把中层雕塑平台置于中央大厅两侧，从这里看雕塑，能同时感到作品与车站大厅的尺度。馆方 2011 年年报记载，一座金属连桥从塞纳平台通往 Pavillon Amont 二层；站在这里可以想象游客如何横跨大厅、再进入另一侧展区。Demo 还没有核实这座桥在当季的落点与通行状态，因此不能从这里走捷径。巴里亚斯的古典寓言和底层现实主义的劳动形象也可比较：谁被塑造成知识与力量的象征？馆方作品页只确认雕像位于塞纳平台，具体站位未知。'}
    ],focus:{x:51,y:42,label:'面纱与身体的交界',note:'看不同材质如何分隔皮肤、衣料和象征性细部。'}
  },
  terrace1880:{
    id:'pomponPolarBear',room:'terrace1880',readerOnly:true,locationScope:'sculptureTerrace',checkedAt:'2026-10-27',
    artist:'弗朗索瓦·蓬蓬',title:'白熊',original:'Ours blanc',year:'1923–1933',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wij1bxaknbd15pc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-15496',
    question:'删去毛发与肌肉细节之后，为什么白熊的体积和步伐仍然鲜明？',short:'沿背线与腹线走一遍，再辨认这件石雕的年代。',
    chapters:[
      {title:'先用脚步追踪外轮廓',text:'馆方编目给这件石雕的尺寸为高 163、长 251、深 90 厘米。沿背部的长弧线走向头，再从腹线回到四足：熊的身体像一块连续的体积，脚却把重量一次次交给地面。眼、毛发和肌肉细节被压低后，你仍能从四足与身体的关系辨认行走。若换到另一侧，背与腹的轮廓会重新接合；游戏中的数字站位不是原作的实测围观路线。'},
      {title:'先观察许多细节，再决定删去',text:'蓬蓬曾为罗丹和卡米耶·克洛岱尔加工大理石，1905 年后转而在巴黎植物园观察动物。馆方转述他的做法：先保留许多细节，再逐步删减；他偏爱轮廓圆润、日光能顺着表面流过的浅色石材。比较背、腹和前腿的交界：哪里用一个大转折就说清了姿态，哪里仍必须保留足部的接地信息？这里的简化来自长期观察和雕刻选择，并非对动物身体的忽略。'},
      {title:'分清成名的造型与眼前的版本',text:'《白熊》的造型在 1922 年秋季沙龙使蓬蓬晚年获得公众关注；这件奥赛石雕的现行编目却定为 1923–1933 年间。馆方另记载国家于 1927 年订购，工匠让－约阿希姆·叙佩里参与制作，1929 年交付。将“造型首次成名”与“这一件石雕的制作、入藏”分开，才能读懂复制和版本在雕塑史里的意义。再走到另一侧巴里亚斯的多材料寓言，比较色彩与材质差异如何讲故事，而这里如何依靠一整块浅色体量；两作真实站位与平台距离未核。'}
    ],focus:{x:54,y:48,label:'从背到四足的轮廓',note:'先遮住细部只看外形，仍能看出向前迈步吗？'}
  }
};
for(const note of Object.values(window.ORSAY_MIDDLE_TERRACE_NOTES))note.imagePage=note.source;

;
// orsay-ground-notes.js
// Museum artwork records confirm gallery numbers; the demo does not reproduce wall positions.
window.ORSAY_GROUND_NOTES={
  '1':{
    id:'ingresSource',room:'1',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-19',
    artist:'让－奥古斯特－多米尼克·安格尔',title:'泉',original:'La Source',year:'1856',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vok1butrdxkjhkw.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-source-525',
    question:'画中的人看上去像真的，也像一尊大理石雕像，这是怎样做到的？',short:'先沿轮廓看一遍，再看水罐、身体和狭窄空间怎样连在一起。',
    chapters:[
      {title:'像站在壁龛里',text:'人物几乎占满狭长画布，脚下的水流与头上的罐子构成竖直轴线。背景没有广阔风景，身体像被放入建筑壁龛。奥赛指出，这种安排与古典雕塑有关；你可以先从四周留白的多少感受它。'},
      {title:'线条与肌肤的分工',text:'安格尔让身体外缘非常明确，内部的明暗却柔和，皮肤不像轮廓那么硬。馆方提到画家在接近身体边缘的地方减弱笔触光泽，以求有肉身质感。一幅画能同时追求“理想形”与“活着的皮肤”，张力就在这里。'},
      {title:'古典并不等于没有新问题',text:'《泉》从约 1820 年开始构思，到 1856 年才完成，还得到学生协助。它沿用古典美的语言，但被压缩的深度和延长的身体，后来也能让德加等艺术家产生兴趣。看过它后再去 3 厅比较卡巴内尔《维纳斯的诞生》：两位画家都追求理想身体，却以不同的姿势、空间和观看关系实现。'}
    ],focus:{x:50,y:60,label:'身体轮廓与背景',note:'沿身体一侧的边缘从肩部往下看：哪里清晰，哪里又变得柔软？'}
  },
  '2':{
    id:'geromeCockfight',room:'2',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'让－莱昂·热罗姆',title:'年轻的希腊人与斗鸡',original:'Jeunes Grecs faisant battre des coqs',year:'1846',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/pwr1butpj4tt65c.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/jeunes-grecs-faisant-battre-des-coqs-328',
    question:'一幅颜色明亮的青春画面，为什么还会藏着衰败与危险？',short:'先找两只鸡，再看年轻人身后的狮身人面像与地上的枯枝。',
    chapters:[
      {title:'先看一场尚未分出胜负的斗鸡',text:'青年男女倚在喷泉旁，视线和手势把目光引向两只公鸡。画面没有给你斗鸡的结局；一只鸟即将落败，是馆方从动作中提出的阅读。暂时别把画当成古代生活的现场照片：先找人物与鸟的动作，再看这样安排如何让一件残酷的小事显得像精致游戏。'},
      {title:'青春被放在衰败旁边',text:'把视线移到后方狮身人面像破损的侧脸，再移到地面枯枝；与之相对的是年轻身体、繁茂植物和明亮色彩。奥赛把这几组对照读作热罗姆较少被当时评论者注意到的失落感。所谓“新希腊”风格的光滑表面和清亮用色，不一定排除沉重主题；这里越安静、越漂亮，衰败线索越需要主动寻找。'},
      {title:'1847 年沙龙：谁说它画得好？',text:'热罗姆在罗马奖竞赛失利后犹豫是否送展，老师德拉罗什鼓励他把画送到 1847 年沙龙；作品后来大获成功。馆方记载，波德莱尔批评它软弱、做作，戈蒂耶则赞赏它的素描、活力与色彩。两种评价不是“古典对现代”的简答题：回看人物皮肤、鸡的动作和破损石像，问哪种判断能解释你实际看到的画面。之后到 2 厅另一件借过去讲故事的提索作品，比较精细描绘如何服务不同叙事。'}
    ],focus:{x:65,y:60,label:'斗鸡、枯枝与破损雕像',note:'找出这三处线索，再问它们如何改变你对明亮人物的第一印象。'}
  },
  '3':{
    id:'cabanelVenus',room:'3',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'亚历山大·卡巴内尔',title:'维纳斯的诞生',original:'Naissance de Vénus',year:'1863',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/kmb1bvc0ciywyio.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-98',
    question:'同样画裸体，为什么“神话”能改变当时观众的观看许可？',short:'从横卧的身体看向海浪，再留意上方的小天使把场景引向哪里。',
    chapters:[
      {title:'让眼睛沿海浪走一遍',text:'女神横卧在海面，身体几乎铺满宽画幅；上方的小天使和海浪把裸身安放在维纳斯诞生的神话里。先从一侧海浪追到另一侧，看看承托身体的水有多少重量感，再看她遮住双眼的手臂：这个姿势使观众能够看她，她却没有与观众正面相遇。观察到的观看关系，比单说“很美”更具体。'},
      {title:'神话给裸体怎样的许可？',text:'奥赛指出，卡巴内尔借古典题材画裸体；理想化的身体并未消除画面的感官意味。作品混合了安格尔与十八世纪绘画的传统，平滑、浅亮的表面使身体远离日常皮肤的质感。试问：若去掉小天使与海，这个姿势还会被当时观众当作同一种“高雅”吗？这是依据画面和馆方解释提出的问题，不是能由图像单独证明的观众心理。'},
      {title:'从沙龙的成功走向观看争论',text:'《维纳斯的诞生》在 1863 年沙龙获得成功，拿破仑三世为私人收藏购入。左拉却批评这种理想化的裸身暧昧而失真。馆方以马奈《奥林匹亚》的直视观众作对照：它作于 1863 年，直到 1865 年沙龙展出才引发公开争议。步行到马奈的展区后，比较两幅横卧裸体怎样处理目光、表面与人物身份；不要把两个不同年份的展出并成同一场对决。'}
    ],focus:{x:52,y:52,label:'身体与海浪交界',note:'沿身体下缘看海浪：它像真实重量的支撑，还是像一块柔软的舞台？'}
  },
  '4':{
    id:'daumierRepublic',room:'4',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'奥诺雷·杜米埃',title:'共和国',original:'La République',year:'1848',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/qla1butv6j38g9s.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-republique-10865',
    question:'一个政治制度，为什么会被画成抱着孩子的母亲？',short:'先看母亲、吃奶的孩子和脚边读书的孩子，再寻找旗帜与帽子。',
    chapters:[
      {title:'从孩子的动作认出政治理想',text:'先不要找旗帜：看母亲正哺乳的孩子，再看脚边专注读书的孩子。哺育与教育两种动作让抽象的共和国成为一位能照顾未来公民的母亲。然后才回到她手中的三色旗和头上的弗里吉亚帽，辨认这不是普通的家庭肖像。馆方概括的理想是强大、养育人民并传播教育的共和国；这层政治意思来自图像与 1848 年征稿背景的结合。'},
      {title:'为什么保留一张没有完成的大画？',text:'共和国在 1848 年 2 月 24 日宣布成立，3 月 14 日便发起绘制国家形象的竞赛；报名者超过七百人。杜米埃当时主要以《喧闹报》的讽刺漫画为人所知，他提交的是供评选的油画草图。评审将他列为第十一名，本应进入最后阶段，但他没有继续完成大画。现在看到的不是失败品的缩小版，而是政治图像仍在竞争、尚未定型的证据。'},
      {title:'母亲能代表谁？',text:'馆方把这位母亲与安德烈亚·德尔·萨尔托的《慈爱》联系起来：宗教慈善的姿态被改写为共和国的公共形象。画里孩子得到乳汁和书本，却没有具体姓名与生活环境。穿过相邻的 5 厅看米勒《拾穗者》，比较政治寓言中的“人民”与田野里弯腰劳动的人：谁被赋予可辨的社会处境，谁承载一个国家的理想？这是两种构图的比较，不等于说其中一幅更“真实”。'}
    ],focus:{x:48,y:62,label:'母亲与读书的孩子',note:'沿着母亲的手、孩子的书和旗帜看一圈：哪条线索最能说明“共和国”？'}
  },
  '5':{
    id:'milletGleaners',room:'5',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-28',
    artist:'让－弗朗索瓦·米勒',title:'拾穗者',original:'Des glaneuses',year:'1857',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zvo1butpkc3f5c0.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/des-glaneuses-342',
    question:'米勒怎样用三次弯腰，把丰收画成一种不平等的观看经验？',short:'先按从左到右的顺序看三次拾穗动作，再抬头寻找远处的粮堆、车马和骑马者。此处为数字观看，原作当季位置有馆方页面冲突。',
    chapters:[
      {title:'一幅画里，弯腰三次',text:'先依次看三个人的背、手和膝：有人俯身，有人拾起麦穗，有人正要直起。她们不是同一个人连续出现，却让你的眼睛经历一次又一次相近的动作。奥赛说米勒为拾穗题材研究了约十年；这幅画把费力而重复的劳动压进三个并列身体。试着遮住远景，只看前景：斜阳照亮手、颈和肩，她们几乎像雕塑一样有重量，而没有被画成可怜的趣闻。'},
      {title:'丰收在远处，规则在画外',text:'现在把视线从她们手里的少量麦穗抬向远处：麦垛、成束的谷物、满载的车与收割人群构成另一种规模。馆方说明拾穗者只能在收割后的田里、日落前拾取遗落的麦穗。右侧骑马者很可能是管理田地的人，提醒我们这种劳动受到规则约束；“很可能”不能改说成已经确认的姓名或身份。前景的人被画得大，丰收却离她们远：画面尺度与社会距离在这里叠到一起。'},
      {title:'现实主义怎样让人保持尊严',text:'米勒用前景强烈的体积、远景柔和的金色空气，同时让我们看见身体的劳累和田野的美。若只说“田园很美”，会漏掉近处与远处收成的落差；若只说“穷人很惨”，又会漏掉她们被画出的力量与尊严。作品曾列入 1857 年沙龙，今天的数字图像不能告诉我们当时每位观众怎样反应。请走到同厅布勒东《召回拾穗者》数字点，比较归途队列与这三次弯腰：同样的劳动题材，画家怎样改变你看见的时间、身体与社会关系？馆方同一《拾穗者》页面目前对是否展出给出矛盾状态，原作当季位置待核。'}
    ],focus:{x:50,y:55,label:'前景拾穗者与远处粮堆',note:'让视线从最左边的弯背移到远处粮堆，数一数途中跨过几层空间。'}
  },
  '6':{
    id:'courbetWounded',room:'6',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-28',
    artist:'古斯塔夫·库尔贝',title:'受伤的人',original:"L'Homme blessé",year:'1844—1854',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jbe1bv028oui1z4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/lhomme-blesse-925',
    question:'这位倒下的人是故事角色，还是画家自己在塑造一个形象？',short:'从闭眼的脸看向胸前伤口，再看他与周围树木的距离。',
    chapters:[
      {title:'先别急着相信这场决斗',text:'库尔贝闭着眼，身体斜倚树下；红色印迹落在胸前，旁边的剑让画面像一场决斗的后果。但作品没有给出可核实的决斗现场。奥赛指出，画家把死亡般的静止和睡眠般的松弛叠在一起，制造一种暧昧而有吸引力的姿态。先指出剑、伤口和脸各在何处，再问：画面展示的是事件证据，还是画家安排的自我形象？'},
      {title:'重画改变了故事',text:'馆方将它列为自画像，说明画面约 1844 年开始，十年后因感情破裂而修改。原本靠在库尔贝肩上的女性消失，画家用剑取代她，又在心口附近添上血迹。你今天看到的不是一次性完成的“受伤现场”：同一块画布经历叙事改写。库尔贝给赞助人布吕亚写过，自己的自画像随心境变化，像在写自己的生活；这句话是他塑造形象的线索，并不能证明画中的决斗真的发生。'},
      {title:'从私人戏剧走到公开画室',text:'沿底层路线去 7 厅看《画家的画室》：画家仍把自己放在画面里，但不再孤身倒在树下，而是坐在社会人物、朋友和支持者之间作画。两件作品的制作时间有重叠，不能把它们讲成简单的先后进化。请比较他怎样让观众接近自己的身体，又怎样让观众从中央向左右认识一个社会。馆方确认两作分别在 6、7 厅；数字站位不是原作墙位。'}
    ],focus:{x:50,y:55,label:'脸、伤口与树',note:'找出伤口，再看脸是否正面朝向你：你被邀请同情他，还是观察一个表演？'}
  },
  '7':{
    id:'courbetAtelier',room:'7',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-28',
    artist:'古斯塔夫·库尔贝',title:'画家的画室',original:"L'Atelier du peintre",year:'1854—1855',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wiz1bv0298x3n34.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/latelier-du-peintre-927',
    question:'画家为什么把自己放在近六米宽的画面中央？',short:'先找画架前的库尔贝，再沿左右两侧分别看过去。',
    chapters:[
      {title:'先走过一幅近六米的画',text:'原作高 3.61 米、宽 5.98 米。库尔贝坐在画布中央作画，旁边有裸体女性、孩子和猫；馆方将女性读作缪斯或真理的形象。缩在屏幕上时，左右两组很容易变成背景。先把图像放大看中央，再分别移向两端，想象现实中你得沿画前移动，才能逐一辨认人物。尺度不是噱头，而决定了观众如何把画室读成一个社会。'},
      {title:'左右两侧怎样围住画家',text:'奥赛引用库尔贝自己的说明：右边是朋友、支持者、艺术界工作者和爱好者；可辨出赞助人布吕亚、哲学家蒲鲁东、评论家尚弗勒里及读书的波德莱尔。左边则以穷人与富人、被剥削者与剥削者等呈现日常社会。画家居中，不等于他客观记录了所有人：他把人物挑选、象征化，再安排到自己的画室。请从画架向两边各找两人，问他们为何被放在同一张画布上。'},
      {title:'“真实寓言”与自己的展馆',text:'作品原题包含“真实寓言”：它用可辨人物和具体社会关系讲一种关于艺术家位置的主张，而不是照相式工作室全景。奥赛记录，画作未获 1855 年世界博览会接纳，库尔贝自费办“现实主义展馆”，把此画与《奥尔南的葬礼》一起展出。走到同厅葬礼图像点，看村民如何占据另一幅大画；再到 6 厅《受伤的人》前比较私人自我塑造与公开社会角色。两厅通路与作品墙位在 Demo 中仍是示意。'}
    ],focus:{x:50,y:55,label:'中央画架与左右人群',note:'先指认画家，再分别看左、右两组人物：谁最靠近他的画架？'}
  }
};
window.ORSAY_ROOM5_BRETON={
  id:'bretonGleanersRecall1859',room:'5',readerOnly:true,locationScope:'collection',checkedAt:'2026-10-28',
  artist:'朱尔·布勒东',title:'召回拾穗者',original:'Le Rappel des glaneuses',year:'1859',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hki1butuwnp0wtc.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-rappel-des-glaneuses-888',source:'https://www.musee-orsay.fr/fr/oeuvres/le-rappel-des-glaneuses-888',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'为什么同样是拾穗者，布勒东让一天的劳作看起来比米勒更像一场庄严的归途？',
  short:'馆方 10 月 23 日更新的逐件页写原作目前未展出；此处只看馆藏数字图像。先找细月、田野守卫、妇女的步伐与落日。',
  chapters:[
    {title:'从一天将尽开始看',text:'布勒东没有画拾穗的动作本身，而画人们离开田地的时刻。馆方指出细月、落日和守卫双手拢成的呼喊姿势，都把画面固定在黄昏。试着沿人群移动方向看：谁正在走，谁还停在田间？'},
    {title:'磨损的衣服与高昂的姿态',text:'画里能看到破旧衣物和赤脚，但人物姿态、成排的构图与金色光线又赋予她们庄严感。奥赛认为这件作品将劳动理想化；这并非说画家没观察到贫困，而是说他选择用什么姿态和光线来组织它。比较米勒《拾穗者》三个弯腰的身体：两位画家让你的目光分别停在哪里？'},
    {title:'观看方式也影响一幅画的命运',text:'作品在 1859 年沙龙大获成功，并由欧仁妮皇后促成购买，1862 年进入国家收藏。馆方把这种接受度与布勒东较为田园诗化的劳动形象联系起来。回到米勒画前，比较前景身体与远处丰收的距离：两画都表现拾穗者，却让观众以不同方式理解她们的处境。馆方现行页明确布勒东原作未展出；《拾穗者》当季状态仍有页面冲突。这里比较的是两张数字图像，不是 5 厅现场两幅并排的画。'}
  ],focus:{x:24,y:45,label:'细月、守卫与归途',note:'沿黄昏的光线和人物走向看：哪一处细节告诉你劳动已经结束？'}
};
window.ORSAY_ROOM5_ANGELUS={
  id:'milletAngelus1859',room:'5',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
  artist:'让－弗朗索瓦·米勒',title:'晚祷',original:"L'Angélus",year:'1857—1859',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ilr1butpkost6kg.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/langelus-345',source:'https://www.musee-orsay.fr/fr/oeuvres/langelus-345',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆方作品页标底层 5 厅，未给真实墙位。',
  question:'农活暂停的一分钟，为什么能成为一幅著名的劳动图像？',
  short:'先找地上的农具与远处钟楼，再看两个人停下动作时，光线把脸和手放在什么位置。',
  chapters:[
    {title:'先从被打断的农活看起',text:'画中一男一女在田里停下收土豆的工作；叉子、篮子、袋子和独轮车还在身边。先逐一找到这些工具，再看两人的手与身体如何从劳作转为静止。馆方把作品定在 1857—1859 年，布面油画只有 55.5 × 66 厘米；人物立在广阔平原前，仍显得庄重。画的是一段短暂停顿，不是整天农事的全景。'},
    {title:'钟声、记忆与后来的解释',text:'“晚祷”指天主教徒在特定时刻诵念的祈祷。馆方引用米勒 1865 年的回忆：他想起祖母听到钟声便让田里的人暂停工作，为逝者祈祷。馆方同时说明米勒本人并非热心宗教实践者，因此不能把这幅画简化为他的信仰宣言。先找远处钟楼，再问为什么画面没有让我们听见钟声，却能让停下来的身体暗示那个时刻。'},
    {title:'把三种劳动时间放在一起',text:'在 5 厅继续走到米勒《拾穗者》和布勒东《召回拾穗者》数字点：前者强调反复弯腰、远处丰收与前景劳动者的距离；后者安排黄昏中归家的队列；《晚祷》则把工作暂停的一刻留在画面中央。三幅画不能合成一份“农民生活实录”：它们各自选择动作、时间和光线，也经历不同的公众接受史。馆方《晚祷》逐件页还记下 1889 年竞购、1932 年受损与后来成为世界性图像的过程；这些是作品后来的经历，不是画中人物的经历。《晚祷》页标 5 厅；布勒东现标未展出，《拾穗者》页面状态冲突。本 Demo 的三站顺序和间距不是当季墙面测绘。'}
  ],focus:{x:50,y:56,label:'停下的手与地上的工具',note:'先找工具，再看手和脸：画家怎样让“暂停”成为可见的动作？'}
};
window.ORSAY_ROOM5_SHEPHERDESS={
  id:'milletShepherdess1863',room:'5',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
  artist:'让－弗朗索瓦·米勒',title:'牧羊女与羊群',original:'Bergère avec son troupeau',year:'约 1863',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vgf1cfr64fxrsv4.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/bergere-avec-son-troupeau-341',source:'https://www.musee-orsay.fr/fr/oeuvres/bergere-avec-son-troupeau-341',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt；馆方作品页标底层 5 厅，数字站位不代表原作墙位。',
  question:'同是米勒画乡村生活，为什么这位牧羊女给人的感觉与《拾穗者》不同？',
  short:'先找低头编织的手、红色兜帽、身后的羊群与前景小花；再想想画面没有让你看见什么。',
  chapters:[
    {title:'她在看什么，你在看什么',text:'牧羊女低头编织，披着斗篷，戴红色兜帽；羊群在她身后，像落日照亮的一片起伏。先找她的手，再沿羊群看到远方平坦的地平线，最后回到脚边的小花。馆方说明这是约 1863 年的布面油画，81 × 101 厘米。细节让宁静显得具体，但画中没有交代照看羊群一整天的辛劳。'},
    {title:'宁静并不等于生活实录',text:'馆方描述蓝、红、金色的协调，也指出此画在 1864 年沙龙受到喜爱，观众更愿意接受田园诗般的乡村，而非农民贫困的形象。这里的“理想化”是对取景、姿态和光线的分析，不是否定米勒观察细节的能力。回头看《拾穗者》弯腰的身体、远处的丰收，再看《晚祷》停下的农活：同一画家可以选择截取非常不同的劳动时刻。'},
    {title:'一幅画怎样连到另一幅画',text:'馆方来源记录写明：这幅画先进入保罗·泰斯收藏，后来在与泰斯交换《晚祷》后进入范·普拉埃收藏，再由阿尔弗雷德·肖沙尔收藏，1910 年作为遗赠被国家接受。交换是两幅作品的收藏史关联，不是画面里的故事。你已经在 5 厅看过《晚祷》吗？再走回那处数字点，比较两幅画怎样使用黄昏与静止；本 Demo 无法证明它们在现场相对而挂。'}
  ],focus:{x:42,y:46,label:'编织的手、红兜帽与羊群',note:'从她低头的方向移到羊群和夕阳：宁静是由哪些可见细节造成的？'}
};
window.ORSAY_ROOM1_VENUS={
  id:'ingresVenusPaphos1852',room:'1',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',
  artist:'让－奥古斯特－多米尼克·安格尔',title:'帕福斯的维纳斯',original:'Vénus à Paphos',year:'约 1852',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/rur1buzpx006274.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/venus-paphos-1028',source:'https://www.musee-orsay.fr/fr/oeuvres/venus-paphos-1028',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Franck Raux',
  question:'这位维纳斯为什么既像神话女神，又像一位具体的人？',
  short:'先找爱神、古典神庙和树木，再看面孔、背部曲线与颈肩之间的角度。',
  chapters:[
    {title:'神话给画面一个名字',text:'爱神与远处的神庙提示她是维纳斯，繁密的植物景观把身体放进想象中的古代空间。馆方说明背景由安格尔的学生兼合作者亚历山大·德戈夫绘制。先遮住神庙再看：如果只剩下人物，你还会立刻把她认作女神吗？'},
    {title:'女神也有可辨认的面孔',text:'馆方辨认出模特是安托妮·巴莱，并引用安格尔笔记中带有“肖像”一词的构思。她的眼睛与脸形使画面不像匿名的神话人物。至于为何把这位社交界女性的面孔与裸体女神合在一起，馆方提出可能解释，却没有把创作缘由当成定论。'},
    {title:'身体是怎样被重新画出来的',text:'安格尔把背部曲线和颈肩角度处理得不合通常的解剖比例。这里的“理想”不是照相般的准确，而是艺术家主动重组线条与观看节奏。走到同厅《泉》前，比较两幅画的身体边缘与背景深度；之后再步行去 3 厅看卡巴内尔怎样用海浪和小天使安排维纳斯。'}
  ],focus:{x:54,y:49,label:'面孔与颈肩曲线',note:'从人物的眼睛看向颈肩和背部：哪些地方让她成为一个具体的人，哪些地方又被改造成神话形象？'}
};
window.ORSAY_ROOM4_LAUNDRESS={
  id:'daumierLaundress1863',room:'4',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
  artist:'奥诺雷·杜米埃',title:'洗衣妇',original:'La Blanchisseuse',year:'约 1863',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/tyh1butmepg8d40.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-blanchisseuse-10052',source:'https://www.musee-orsay.fr/fr/oeuvres/la-blanchisseuse-10052',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt',
  extraSource:'https://www.musee-orsay.fr/en/program/whats-on/exhibitions/presentation/daumier',extraSourceLabel:'馆方杜米埃专题（历史解读）↗',
  question:'小小一块木板上的母女，怎样被画出历史画般的重量？',
  short:'先看孩子手里的拍衣板，再沿母亲伸出的手、台阶和远处河岸走一遍画面。',
  chapters:[
    {title:'先看一个跨上高阶的动作',text:'奥赛这件约 1863 年的作品是木板油画，画面仅高 49 厘米、宽 33.4 厘米。它不直接画洗涤，而画母亲从巴黎河岸上坡、帮助孩子跨过很高的台阶。先找孩子手中的拍衣板，再看母亲伸出的手和两人的脚：劳动工具、身体负重与扶助动作同时出现。馆方把画中温柔和疲惫并列；孩子将来也一定从事同样工作的说法，是馆方对社会处境的解释，不能由一次动作证明她的个人命运。'},
    {title:'一幅小画，为什么显得庄严',text:'人物被推到前景，身后的巴黎河岸房屋留在明亮而较松的背景里。馆方认为背景似乎依据观察，却没有被处处画完；这样，衣物的重量、上坡的阻力和母女相互牵引更先抓住眼睛。奥赛还记载杜米埃至少画过三个相近版本，最早版本曾在 1861 年沙龙展出；你眼前这一件定为约 1863 年，不能把 1861 年的参展经历直接说成此版本的经历。历史图像和单件档案必须分开读。'},
    {title:'走到下一厅，比较城市与乡村',text:'馆方将这件城市劳动者的处理与米勒关注农民的画法相提并论，并用接近历史画的庄严感解释杜米埃如何把日常题材提高到更大的社会问题。同厅《共和国》让母亲成为国家的寓言；《洗衣妇》先是一个有工具、孩子和台阶的具体劳动者，不应只剩抽象象征。再沿 Demo 可走通路去 5 厅看米勒：两位画家怎样让身体承受不同的环境？这是馆方历史解释引出的比较问题，不表示两件作品实际面对面陈列；4 厅现行页确认厅号，墙位仍未公开。'}
  ],focus:{x:46,y:60,label:'母亲伸出的手与台阶',note:'沿母亲的手看向孩子脚下的阶梯，再回看她肩上的衣物。'}
};
window.ORSAY_ROOM4_BAILLOT={
  id:'daumierBaillot1833',room:'4',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
  artist:'奥诺雷·杜米埃',title:'克洛德·巴约',original:'Claude Baillot',year:'1833',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ykw1bx8aitbu8ow.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/claude-baillot-6284',source:'https://www.musee-orsay.fr/fr/oeuvres/claude-baillot-6284',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆方逐件页确认 4 厅，未给展柜位置。',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/les-celebrites-du-juste-milieu-200060',extraSourceLabel:'馆方《中庸派名流》组作档案 ↗',
  question:'一张泥塑头像，怎样变成可以传播的政治讽刺？',
  short:'先围着数字图像找额头、眼睛和嘴的夸张，再把小泥塑与印在报刊上的肖像联系起来。',
  chapters:[
    {title:'先看一个很小的立体头像',text:'馆方把《克洛德·巴约》标在底层 4 厅：这是一件 1833 年的彩绘生泥胸像，高 18.2 厘米、宽 16.6 厘米、深 14 厘米。先按人的头部比例看眼、鼻、嘴，再指出哪一处被刻意放大或压缩。这样读“讽刺”要从可见造型开始，而不是因为知道人物是政治人物就自动把每一处变形解释成他的性格。数字图像可以放大细节，却不能替代绕实物看体积。'},
    {title:'从泥塑走向报刊',text:'奥赛把它列入《中庸派名流》组作：出版人夏尔·菲利蓬委托杜米埃塑造政治人物及司法界人物，作为《漫画》和《喧闹报》石版画的造型依据。组作馆藏档案记录 36 件彩绘生泥胸像，不能因此断言今日 36 件全部同时摆在 4 厅。馆方另藏一张 1833 年以巴约为题的石版画；先比较立体头像能从侧面看见什么，报刊平面复制又能让多少读者同时看见。'},
    {title:'回到同厅的另外两件杜米埃',text:'从这一处数字学习点走到《共和国》和《洗衣妇》：前者用母亲与孩子构成政治寓意，后者让巴黎劳动者占据画面，这件胸像则把一个具体人物做成可传播的讽刺形象。三种媒介不只是风格变化，也改变了公众接触图像的方式。馆方逐件页确认巴约胸像在 4 厅，却没有公开三件作品的相对摆位、柜位或真实步行距离；本 Demo 的三站顺序只为比较而设。'}
  ],focus:{x:50,y:46,label:'眼、鼻、嘴的造型',note:'先描述一处夸张，再想它在立体泥塑与报刊石版画中会产生什么不同效果。'}
};
window.ORSAY_ROOM2_TISSOT={
  id:'tissotFaustMarguerite1860',room:'2',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',
  artist:'詹姆斯·提索',title:'浮士德与玛格丽特相遇',original:'Rencontre de Faust et de Marguerite',year:'1860',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/yzr1butvyetdmyo.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/rencontre-de-faust-et-de-marguerite-977',source:'https://www.musee-orsay.fr/fr/oeuvres/rencontre-de-faust-et-de-marguerite-977',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean',
  question:'提索为何用看似古老的画法，讲一部十九世纪读者熟悉的文学作品？',
  short:'先辨认人物相遇的场景，再依次看服装、建筑、颜色与平滑的画面表面。',
  chapters:[
    {title:'把文学变成可看的场景',text:'这幅画取材于歌德的《浮士德》。奥赛指出，提索在十九世纪六十年代尝试为历史画寻找新题材，而文学作品提供了一个入口。先只看人物与场景：你能从画面看出两人将发生什么，还是需要标题才知道他们是谁？'},
    {title:'过去是被制作出来的',text:'提索细画服装与建筑，使用平滑笔触和精确线条，让人联想到十五、十六世纪的德国、佛兰德斯绘画。馆方将这种手法称作折衷的仿古样式。它给故事一种历史可信感，却不是当时生活的原始记录；画家主动选取了“像过去”的视觉语言。'},
    {title:'同厅再看一段想象的历史',text:'走回热罗姆《年轻的希腊人与斗鸡》前，比较两幅画中的建筑、人物衣着和表面处理。热罗姆借古典场景讲青春与衰败，提索借仿古画法讲文学中的相遇。两位画家都很精细，但精细不自动等于考古式真实：问问自己，画面分别希望你相信什么。'}
  ],focus:{x:51,y:58,label:'人物、服装与建筑',note:'从人物关系移向服装和建筑细节：你是先认出故事，还是先感到它属于一个“过去的时代”？'}
};
window.ORSAY_ROOM3_BOUGUEREAU_VENUS={
  id:'bouguereauVenus1879',room:'3',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',
  artist:'威廉－阿道夫·布格罗',title:'维纳斯的诞生',original:'Naissance de Vénus',year:'1879',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gwm1coik3z9li8w.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-16649',source:'https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-16649',
  imageCredit:'© GrandPalaisRmn (musée d’Orsay) / Laëtitia Striffling-Marcu',
  question:'同样叫《维纳斯的诞生》，布格罗为何让我们以不同方式观看女神？',
  short:'先沿竖幅找到居中的维纳斯，再看贝壳、海面和周围人物怎样把目光送回她。',
  chapters:[
    {title:'竖幅中的诞生',text:'这幅高 3 米、宽 2.15 米的画让维纳斯直立在画面中央。贝壳、海与环绕人物说明神话情节，却没有抢走身体的中心位置。奥赛作品档案确认尺寸与 1879 年沙龙展出；在屏幕上看缩图时，记得真实画幅比人还高。'},
    {title:'把观看组织成仪式',text:'仔细看周围人物朝向哪里、身体怎样围着中间的维纳斯排列。她既是故事中的角色，也是整幅画被共同观看的对象。试着暂时遮住画面四周：中央人物还像刚从海中诞生，还是更像站在一个经过安排的舞台上？这是从构图出发的观察问题，不是对神话真实性的判断。'},
    {title:'两幅同题画，不是同一答案',text:'往回走到卡巴内尔 1863 年的《维纳斯的诞生》：那幅横画让身体随海浪展开，这幅竖画让身体居中直立。馆方档案确认布格罗之作在 1879 年沙龙展出，同年由国家购入。再想起 1 厅安格尔《帕福斯的维纳斯》的可辨认模特面孔：三个画家都使用神话名义，却分别改变了身体与观众的关系。'}
  ],focus:{x:50,y:43,label:'中央维纳斯与四周人物',note:'沿四周人物的视线与姿态回到中心：这幅竖画怎样让你停在维纳斯身上？'}
};
window.ORSAY_ROOM6_SOURCE={
  id:'courbetSource1868',room:'6',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-28',
  artist:'古斯塔夫·库尔贝',title:'泉',original:'La Source',year:'1868',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ttm1bv028xrl20w.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-source-926',source:'https://www.musee-orsay.fr/fr/oeuvres/la-source-926',
  imageCredit:'© GrandPalaisRmn (musée d’Orsay) / Hervé Lewandowski',
  question:'同样叫《泉》，库尔贝为何让我们看见一个带着生活痕迹的身体？',
  short:'先看人物身体与水、树林的关系，再留意皮肤的明暗和腰背处的痕迹。',
  chapters:[
    {title:'先看身体所在的地方',text:'这幅 1868 年的竖幅画高 1.28 米。奥赛把水、洞穴和树丛联系到库尔贝家乡弗朗什－孔泰的卢河谷；画家反复走访那里的洞穴与林地。先沿水边、岩石、人物轮廓绕一圈，再问这些元素怎样把裸体放进一个有地方经验的自然环境。画面是经过选择的绘画，不是卢河谷某处水源的地理记录。'},
    {title:'真实的身体仍被画家安排',text:'馆方特别指出，皮肤上可见束身衣留下的痕迹。这样的身体不是从古典雕像里抽出的无时间形象；但库尔贝并没有因此放弃想象，他仍把人物与树林、水流组织成具有诗意的场景。这里“现实主义”的关键并非画家不做选择，而是让曾被理想化的裸体带着生活痕迹进入高雅题材。回到图像上，试着把能看见的痕迹和你推测的身份分开。'},
    {title:'走回 1 厅的另一幅《泉》',text:'安格尔同名作品以持水罐的裸体和竖直轴线构成近乎雕塑的理想形；库尔贝让皮肤痕迹、岩石与水贴近一个具体身体。两画都让女人与自然发生关系，观看方式却不同。沿底层路线实际走回 1 厅，分别指出轮廓在哪里最硬、背景在哪里最靠近身体，再问画家各自删去了什么生活细节。馆方确认两作的厅号，游戏中的图片站位与门距未实测。'}
  ],focus:{x:53,y:56,label:'身体边缘与自然背景',note:'比较身体轮廓在水、岩石与树林前是清晰分离，还是逐渐融进环境。'}
};
for(const note of Object.values(window.ORSAY_GROUND_NOTES))note.imagePage=note.source;
window.ORSAY_ROOM7_BURIAL={
  id:'courbetBurial1849',room:'7',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-28',
  artist:'古斯塔夫·库尔贝',title:'奥尔南的葬礼',original:'Un enterrement à Ornans',year:'1849—1850',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bgt1cgrwssq6k2o.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/un-enterrement-ornans-924',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-09-07/un-enterrement-ornans-de-gustave-courbet-achevement-dune-restauration-exceptionnelle',extraSourceLabel:'2026 修复说明 ↗',
  question:'为什么一场普通村庄葬礼，要占据历史画般巨大的画布？',short:'先沿着队列找墓穴，再留意画中人是否以理想化的姿态面对你。',
  chapters:[
    {title:'从墓穴读向人群',text:'奥赛记录原作宽 6.68 米、高 3.15 米。画面中，墓穴、执仪者和围绕它的村民横向展开；逝者的身份没有被明确交代。先找最暗的墓穴，再让视线沿队列走一遍：谁被画得像日常生活里真正会遇见的人？数字图像缩小了原作，无法复制站在巨画前移动身体的感受。'},
    {title:'普通人的历史画尺度',text:'在当时的绘画等级中，如此大的尺幅通常留给宗教、神话或历史事件。库尔贝把奥尔南村民画成接近真人大小，也保留粗粝的面貌与可见笔触。馆方指出同时代评论家因此感到不安；但不能把争议简化成“画得不够像”。从同厅《画家的画室》再看回来，两幅大画都追问谁有资格占据画布。'},
    {title:'修复让我们重新看见什么',text:'馆方于 2026 年 9 月宣布修复完成，作品现于更名为“西尔万·阿米克厅”的底层 7 厅展示。修复减薄了发黄的旧清漆、重新张紧原有画布，并显露下边缘约 5 厘米原被遮住的绘画，使墓穴更显深。馆方作品档案图像不保证呈现修复后的颜色；请用修复说明对照现况，也不要把计划于 2026 年底加入的葬礼器物当作现在已经陈列。'}
  ],focus:{x:50,y:65,label:'墓穴与人群',note:'沿着墓穴边缘看向周围村民：下缘多出的画面会怎样改变你感到的深度？'},imagePage:'https://www.musee-orsay.fr/fr/oeuvres/un-enterrement-ornans-924'
};

;
// orsay-ground-extra.js
// Both entries are digital guides. Visitor map and artwork records do not locate walls or pedestals.
window.ORSAY_GROUND_EXTRA_NOTES={
  paris:{
    id:'peduzziOperaModel',room:'paris',readerOnly:true,locationScope:'groundExhibition',checkedAt:'2026-10-19',validFrom:'2026-10-06',validThrough:'2027-01-17',
    artist:'理查德·佩杜齐与贾尼·贾内塞',title:'巴黎歌剧院纵剖模型',original:'Opéra de Paris, maquette de la coupe longitudinale',year:'1984–1986',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mas1cs3rl1gt9z4.jpg',source:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/vertige-richard-peduzzi-orsay',
    question:'一件建筑模型怎样让人同时看到剧院的外形和内部？',short:'先沿剖开的立面观察空间的层次，再想它如何改变你的观看高度。',
    chapters:[
      {title:'从正面看，再从剖面看',text:'馆方介绍这件模型为巴黎歌剧院的纵向剖面。它让建筑原本被外墙遮住的内部层次显露出来。顺着模型的垂直方向看：舞台、观众空间与屋顶的关系，会比一张正立面更容易理解。'},
      {title:'模型也是一种舞台',text:'理查德·佩杜齐长期为戏剧和歌剧设计空间。奥赛指出，1986 年开馆时他就参与了展示歌剧院与巴黎街区的陈列；2026 年的《Vertige》展又围绕这些模型展开。模型既研究建筑，也通过比例、灯光与观看角度编排观众体验。'},
      {title:'把奥赛也当作建筑作品',text:'走到这里不只是在看“巴黎”的图像：你刚从旧车站中轴走来，再在模型里看一座十九世纪剧院。两座建筑都曾服务城市中的集体活动。馆方当前展览页明确标注底层 Espace Paris，展期到 2027 年 1 月 17 日；模型具体展柜位置未公开。'}
    ],focus:{x:55,y:44,label:'剖面中的空间层次',note:'从下往上找出不同层的用途；透过剖面，你看到了立面不能显示的什么？'}
  },
  sculptureAisle:{
    id:'falguiereTarcisius',room:'sculptureAisle',readerOnly:true,locationScope:'groundSculpture',checkedAt:'2026-10-27',
    artist:'亚历山大·法尔吉埃',title:'基督教殉道者塔尔西修斯',original:'Tarcisius, martyr chrétien',year:'1868',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/khx1bw0hbjie2lc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/tarcisius-martyr-chretien-16058',
    question:'一尊卧像怎样同时讲述殉道、展示人体，又成为可复制的图像？',short:'先低头看身体、布褶与石块，再读基座和制作故事。',
    chapters:[
      {title:'先顺着卧姿移动视线',text:'这尊 1868 年大理石卧像高 64.5 厘米、长 140.7 厘米。少年侧身倒在石面上；请先从头部沿手臂看到躯干，再看布褶与后方石块如何把柔软身体放进坚硬环境。这样的观看要低头并改变方向，不能像读墙上的画那样只站在正面。馆方确认作品位于底层中央雕塑通道，却没有公布当季底座坐标；游戏里的转身提示只模拟观看方法。'},
      {title:'传奇怎样进入石头与文字',text:'馆方叙述中的塔尔西修斯是传说里保护圣体而死的少年：法尔吉埃选择他吞下圣体、遭袭将死的时刻。馆方编目记录基座转录了教宗达马苏斯所写的墓志铭，布褶和后方石块则帮观众辨认殉道情境。创作题材还受到 1854 年小说《法比奥拉》启发。请分开三种证据：身体和石块是作品可见的形式，铭文见于馆方记录，古代事件的具体经过属于后来流传的叙事。'},
      {title:'一具身体，也是一种可传播的形象',text:'馆方记载，雕塑家曾让一名少年在摄影师面前摆姿，随后为大理石像添加布褶和石块；这说明人体研究与宗教造型共同参与了制作。评论家埃德蒙·阿布当时预计它会被缩小复制，馆方也记录了雕像后来大量的雕塑版、版画和照片。再从侧面回看：原作要求你围着身体移动，复制品却能把同一姿态送进许多家庭。这样看，学院派的技巧、宗教教化与图像流通并不彼此排斥。'}
    ],focus:{x:52,y:54,label:'卧姿与石面',note:'看身体哪些部分落在石面上；大理石怎样暗示重量？'}
  }
};
window.ORSAY_OPERA_QUARTER_NOTE={
  id:'munierOperaQuarter1914',room:'paris',readerOnly:true,locationScope:'groundExhibition',checkedAt:'2026-10-27',validThrough:'2027-01-17',
  artist:'雷米·穆尼耶等',title:'1914 年的歌剧院街区模型',original:'Maquette du quartier de l’Opéra, arrêtée en l’état en 1914',year:'1984–1986',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nqu1buv0ar6t1ts.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/maquette-du-quartier-de-lopera-arretee-en-letat-en-1914-89448',source:'https://www.musee-orsay.fr/fr/oeuvres/maquette-du-quartier-de-lopera-arretee-en-letat-en-1914-89448',
  extraSource:'https://www.musee-orsay.fr/fr/collections/architecture',extraSourceLabel:'馆方建筑收藏与模型陈列说明 ↗',
  question:'为什么要踩在一座城市的上方，才看见歌剧院的空间关系？',short:'先在透明地板下找歌剧院，再沿街道向四周看；模型描绘的是 1914 年，制作于 1984–1986 年。',
  chapters:[
    {title:'把年代先摆对，再看街区',text:'馆方逐件档案写：雷米·穆尼耶与埃里克·德·勒斯等人在 1984–1986 年制作树脂模型，馆方记录树脂、透明罩以及 650×650 厘米的登记尺寸；它表现的却是歌剧院周边街区截至 1914 年的状态。制作年代和城市截面相隔约七十年。先在图像里找歌剧院的体块，再沿一条街道向外追：街口、建筑群和纪念性建筑怎样互相定位？这不是从 1914 年保存下来的原物，也不是 2026 年巴黎的即时地图。'},
    {title:'脚下的地板改变了你的位置',text:'馆方建筑收藏说明称，理查德·佩杜齐为奥赛歌剧院空间设计舞台式陈列，穆尼耶的街区模型按约 1:100 比例放在透明地板下方。身体在模型上方移动，眼睛却像从高处观察城市：原本需要沿街步行才能得到的邻接关系，被压缩在一次俯视里。试着在数字图像上指出一个从单一街角不容易同时看到的关系。Demo 的像素透明地板只重现“人在上、城市在下”的观看方式，格线、模型边界和站位均非实测。'},
    {title:'走几步，从外部转向内部',text:'馆方同一建筑介绍把街区模型与歌剧院纵剖模型并列：前者展示建筑和城市道路如何接合，后者把建筑内部沿纵向切开。沿游戏场景走到纵剖数字点，再问一个模型里容易见到、另一个模型里难以看见的东西是什么。两件制作于博物馆转型期的模型，让十九世纪建筑成为可以从上方、侧面和步行中重新认识的对象；它们各自有馆方作品与建筑资料支持，但 Demo 内的数字点距离、透明地板尺寸和真实参观绕行路线仍待现场核定。'}
  ],focus:{x:49,y:52,label:'街道与歌剧院的相对位置',note:'试着由建筑轮廓走向街道，再回想纵剖模型显示的内部空间。'}
};
window.ORSAY_NAVLET_PARIS_NOTE={
  id:'navletParis1855',room:'paris',readerOnly:true,locationScope:'groundParisArtwork',checkedAt:'2026-10-27',
  artist:'维克多·纳夫莱',title:'从气球俯瞰巴黎全景',original:"Vue générale de Paris, prise de l’Observatoire, en ballon",year:'1855',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ign1bx6dq31b5sw.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/vue-generale-de-paris-prise-de-lobservatoire-en-ballon-9130',imageCredit:'RMN-Grand Palais（奥赛博物馆）/ Jean Schormans',source:'https://www.musee-orsay.fr/fr/oeuvres/vue-generale-de-paris-prise-de-lobservatoire-en-ballon-9130',
  extraSource:'https://www.musee-orsay.fr/fr/articles/nouvel-espace-paris-capitale-dune-nation-moderne-214273',extraSourceLabel:'馆方巴黎展区解读 ↗',
  question:'为什么在 1855 年把整座巴黎画成从气球上看到的风景？',short:'先找前景的公园、道路与小小的气球，再把目光移向地平线。馆方只确认底层歌剧院区，原作墙位未知。',
  chapters:[
    {title:'从近处道路走到远处城市',text:'这幅 1855 年油画宽 710 厘米、高 400 厘米。先在前景找绿地、成排道路和左下方的小气球，再沿道路把视线推向中景密集的街区与远处被天空吞没的城市。画面以高处视点把大量地点纳入同一幅图：你得到的是俯瞰的连续感，却失去在街上逐步穿行时的高度和距离。馆方给作品的标题是“从天文台乘气球所见的巴黎全景”；画面细节可观察，实际绘制过程不能仅由标题反推。'},
    {title:'全景是一种选择',text:'纳夫莱用很宽的画幅和高视点，令道路、绿地与建筑群成为可比较的形状；左下角的气球又提醒观众：这种观看依赖一种不同于步行的技术想象。不要把油画当作每条街都精确的地图。可以试着说出三样画中清楚可见的东西，再指出一种从这个高度不易看见的生活，例如街上的声音、人的工作或房屋内部。这里的“看不见”是观看方法的限制，不等于画家有意隐去某一群人。'},
    {title:'把 1855 年的巴黎与模型分开',text:'馆方 2022 年介绍巴黎展区时，以这幅全景和加尼叶歌剧院为轴，讲述第二帝国时期的改造：1853 年奥斯曼任塞纳省省长，随后道路、供水、下水道与公园持续变化。画作成于 1855 年；你在相邻数字点看到的街区模型是 1984–1986 年制作、展示截至 1914 年街区的模型。先比较两种俯瞰如何组织道路，再问模型为什么会出现画作年代之后的建筑。馆方 2026-10-04 更新的逐件页标本画“底层，歌剧院区”，没有给出墙面、朝向或与模型的实际间距。'}
  ],focus:{x:51,y:56,label:'从前景道路看向远方',note:'沿一条道路追到地平线；画面哪些细节逐渐变得不可辨认？'}
};
window.ORSAY_GROUND_LIBERTY_NOTE={
  id:'bartholdiLiberty1889',room:'sculptureAisle',readerOnly:true,locationScope:'groundSculpture',checkedAt:'2026-10-19',
  artist:'弗雷德里克－奥古斯特·巴托尔迪',title:'自由',original:'Liberté',year:'1889',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ugo1bvidc1tsy5c.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/liberte-4813',
  imageCredit:'作品图像：© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt；现时底座与站位待核。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/liberte-4813',
  extraSource:'https://www.nps.gov/stli/learn/historyculture/abolition.htm',extraSourceLabel:'NPS · 象征与废奴 ↗',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde',exhibitionSourceLabel:'中层 69 厅展讯 ↗',
  question:'一个举起火炬的人形，怎样成为可以反复制作、又不断被追问的公共象征？',
  short:'先追随高举的手臂，再看贴在身体一侧的法版；从轮廓读象征，再把象征与历史现实分开。',
  chapters:[
    {title:'先用轮廓读她',text:'高举的火炬把身体向上延长，另一只手把法版贴近躯干；冠冕的尖角与厚重衣褶形成不同节奏。先缩小图像，看哪些形状仍能辨认，再放大看脸：公共纪念碑要让远处的人读懂什么，往往先由手势与外轮廓承担。奥赛这件是1889年的青铜像，连基座高287厘米；图像放满屏幕时，别把它与纽约巨像的实际尺度混为一谈。'},
    {title:'同一形象，不等于同一种制作',text:'奥赛档案称此件为青铜像，纽约纪念碑则使用金属板与内部支撑结构；两者不能只按照片大小来区分。沿馆内路线去中层69展区的工坊照片数字点，找人、构件与工作空间各占多大比例。巨像必须拆成能制造、连接和运输的部分，而观众最后看到的是完整人形。请把“轮廓如何代表自由”与“哪些人、材料和技术让它站立”作为两个问题。'},
    {title:'象征提出的承诺，现实兑现了吗',text:'美国国家公园管理局将纽约纪念碑联系到民主理想与废奴，并解释脚边断链的意义；同时指出，1886年落成并未使非裔美国人获得充分平等。符号表达理想，不是理想已经实现的证明。回到奥赛青铜像，比较高处火炬与低处足部：单张正面照片并不让每个象征同样清楚。这里借纽约纪念碑的历史理解共同形象，不能把它的铜板结构、接待移民的经历或现场视角直接套给奥赛这件1889年青铜像。'}
  ],focus:{x:59,y:35,label:'高举的手臂与贴近身体的法版',note:'先缩小看轮廓，再放大看衣褶；哪些细节在远处仍然能辨认？'}
};
// An architectural reading point, not a claim about a present-day exhibit or wall position.
window.ORSAY_NAVE_ARCHITECTURE_NOTE={
  id:'orsayNaveArchitecture',room:'sculptureAisle',readerOnly:true,locationScope:'architecture',checkedAt:'2026-10-24',
  artist:'盖·奥朗蒂；维克多·拉卢；ACT-Architecture',title:'从车站到博物馆的中轴',original:'De la gare au musée',year:'1900／1982／1986',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fzh1bx91dq7ierk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/amenagement-interieur-du-musee-dorsay-coupe-transversale-89351',
  imageCredit:'盖·奥朗蒂《奥赛博物馆内部布置横剖面》，1982 年；© GrandPalaisRmn（奥赛博物馆）/ Documentation。设计图不是 2026 年现场测绘。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/amenagement-interieur-du-musee-dorsay-coupe-transversale-89351',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',extraSourceLabel:'馆方建筑史 ↗',
  question:'为什么沿着这条中轴走，能同时读懂车站和博物馆？',
  short:'回头望向 F 交通核，再看两侧展厅：这条长轴曾组织人流，今天组织看画的路径。',
  chapters:[
    {title:'先找自己站在哪一层',text:'这是一张 1982 年的横剖面设计图，不是眼前展厅的照片。先找图下方的人物、展厅和中殿地面，再向上找平台与更高处的画廊：同一建筑里的“旁边”与“楼上”是两种关系。你刚沿底层中央通道走过一段连续空间；图中的横向宽度并非 Demo 的像素比例。'},
    {title:'从运输轴线到观看轴线',text:'维克多·拉卢设计的车站在 1900 年开幕。改建时，ACT-Architecture 保留并凸显大中殿，让它成为参观路线的主轴。馆方建筑史说明，底层展厅分布在中央通道两侧，中层平台俯瞰通道。剖面让人看出上下叠置，只有实际走过长轴才会感到它的长度；两种证据需要一起读。'},
    {title:'带着图纸上楼核对',text:'盖·奥朗蒂的这件馆藏图纸是 1982 年 1:100 的设计剖面，并非完工图。之后奥赛又有改建，不能据此认定 2026 年门洞、栏杆或挂画。馆方记载原车站大厅长 138 米、宽 40 米、高 32 米；这些是历史建筑尺度，不是 Demo 中的行走距离。沿真实可走的游戏通路到中层平台，再打开 1986 年历史照片：对照剖面中的上下关系与人在平台上的观看位置。'}
  ],focus:{x:49,y:56,label:'底层、中层与高处画廊',note:'从图下方的人物向上看，先分清可走楼层，再观察大拱顶与两侧展区的相对高度。1982 年图纸不能证明当季门位。'}
};
// A booklet-reading point. The press photograph verifies the bench beside Couture's painting, not this game's x coordinate.
window.ORSAY_HOLZER_GO_TOGETHER_NOTE={
  id:'holzerGoTogether2026',room:'sculptureAisle',readerOnly:true,locationScope:'groundSculpture',checkedAt:'2026-10-24',validFrom:'2026-10-20',validThrough:'2027-02-21',
  artist:'珍妮·霍尔泽',title:'GO TOGETHER：梵高的句子与一张石座',original:'GO TOGETHER',year:'2026',
  imageUrl:'https://static.designboom.com/wp-content/uploads/2026/10/jenny-holzer-musee-dorsay-paris-monumental-light-projections-engraved-stone-exhibition-jai-vu-designboom-5.jpg',
  imagePage:'https://www.designboom.com/art/jenny-holzer-musee-dorsay-paris-monumental-light-projections-engraved-stone-exhibition-jai-vu/',
  imageCredit:'展览现场照片：© 2026 Jenny Holzer / ARS / ADAGP；摄影：© Musée d’Orsay / Laëtitia Striffling-Marcu，经 designboom 展示。照片证实石座与库图尔画作同框，不提供沿中轴的坐标。',
  source:'https://presse-orsay-orangerie.epmo-musees.fr/jenny-holzerjai-vu/?lang=fra',
  extraSource:'https://vangoghletters.org/vg/letters/let028/letter.html',extraSourceLabel:'梵高 1874 年书信原文 ↗',
  question:'为什么一句年轻梵高写给弟弟的话，会被刻在《罗马人的衰落》前的石座上？',
  short:'先看石座与巨幅历史画的高低关系，再读句子的出处；两件作品对“道德判断”提出不同问题。',
  chapters:[
    {title:'站、坐与回望',text:'馆方新闻图片拍到霍尔泽的红色大理石石座置于库图尔巨幅《罗马人的衰落》前。坐下读字，与抬头看历史画，是两种身体尺度。照片能确认同框关系；这块游戏标牌的位置只是手册阅读点，不能当作真实石座坐标。'},
    {title:'先回到 1874 年的信',text:'馆方把石座文字来源注明为梵高 1874 年 8 月 10 日写给弟弟提奥的第 28 封信。年轻的梵高谈心灵与身体不必被简单地划为同一类“纯洁”或“不纯洁”，并提到阿里·谢弗画中的玛格丽特。霍尔泽抽出一小段话，再刻进能够承载身体重量的石头；摘句与原信的语境并不完全相同。'},
    {title:'画中的谴责，石上的犹疑',text:'奥赛解释库图尔的 1847 年历史画借古罗马宴饮批评当时法国社会：画面边缘的旁观者与雕像像在审判中央人群。现在回看石座，梵高的信让“看见某人的身体”与“断定他的心灵”之间出现距离。这是跨时代并置产生的一种读法，并非库图尔或梵高与霍尔泽合作的原意。继续沿可走路线到五层 36 厅看梵高后来的自画像：不要把 1874 年的文字直接当作 1889 年画中人的心理说明。'}
  ],focus:{x:50,y:81,label:'石座与巨幅历史画',note:'先看前景石座，再抬头看人物与画幅的尺度；照片保留了两件作品的观看距离。'}
};
window.ORSAY_COUTURE_ROMANS_NOTE={
  id:'coutureRomans1847',room:'sculptureAisle',readerOnly:true,locationScope:'groundSculpture',checkedAt:'2026-10-24',
  artist:'托马·库图尔',title:'罗马人的衰落',original:'Romains de la décadence',year:'1847',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/rqs1bvf78ox41nk.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/romains-de-la-decadence-9493',
  imageCredit:'作品图像：© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆方作品页核对尺寸与展区。数字阅读点不是实际挂位。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/romains-de-la-decadence-9493',
  extraSource:'https://presse-orsay-orangerie.epmo-musees.fr/jenny-holzerjai-vu/?lang=fra',extraSourceLabel:'2026 年展场照片与文字 ↗',
  question:'一幅描绘古罗马的巨画，为什么会让 1847 年的法国观众想到自己？',
  short:'从中央宴饮人群看向左右两侧没有参与的人：画面把欢乐和谴责放在了同一个空间。',
  chapters:[
    {title:'先让身体感到画的大小',text:'馆方记录这幅油画高 4.72 米、宽 7.72 米。不要急着逐个认人物：先从中间宴饮的人群向画面两侧移动视线，再看上方的古代雕像。大尺幅让多组人物同时出现，也让观众必须调整观看距离。数字屏上的缩图不能复制原画尺度。'},
    {title:'谁在看，谁在判断',text:'馆方指出：左侧有一名忧郁的少年，右侧有两名不参与宴会、投来谴责目光的外来者，上方雕像也像在审视人群。画并非只列举“放纵”的身体；它安排了几种观看位置，把判断者也放进构图。试着不先接受题目给出的结论，找出画面怎样让你形成那个结论。'},
    {title:'古代题材，十九世纪的争论',text:'库图尔在 1847 年沙龙借古罗马主题与尤维纳利斯诗句，谈当时法国七月王朝的道德与政治。馆方称它是带现实指向的寓言；这并不意味着画中每个人都对应一位可考的法国政治人物。再读霍尔泽石座引用的梵高早年书信：巨画给出强烈的道德构图，石上的句子则使身体与心灵的判断变得不那么简单。照片支持两作并置，数字标牌的距离不是现场测绘。'}
  ],focus:{x:87,y:54,label:'右侧旁观者的目光',note:'从中央宴饮的人群移向右边没有参与的人；他们的方向怎样让观众站到判断者一侧？'}
};
for(const note of Object.values(window.ORSAY_GROUND_EXTRA_NOTES))note.imagePage=note.source;

;
// orsay-lille-notes.js
// Gallery attribution comes from the linked Musée d'Orsay artwork records; wall positions remain unknown.
window.ORSAY_LILLE_NOTES={
  lille1:{
    id:'delacroixMaroc',room:'里尔画廊 1',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'欧仁·德拉克洛瓦',title:'摩洛哥的渡河',original:"Passage d'un gué au Maroc",year:'1858',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hkh1butlz5mzaao.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/passage-dun-gue-au-maroc-1052',
    question:'旅行回来二十多年，画家怎样把一次过河变成可供观看的图像？',short:'先看河水横向铺开，再找人与马怎样穿过它。',
    chapters:[
      {title:'跟着人马进入水里',text:'画心约 60.5×74 厘米。先找马的身体怎样压向水面，再顺着人群和水纹看渡河的方向。画名说“摩洛哥的浅滩”，但没有给出可以据此配准的河名、日期或人物姓名。描述画里看得到的马、武器、衣着与水流，和断言这是一张准确的当地事件记录，是两件不同的事。退后一步，再问画家怎样用这场移动把观众的目光带过画布。'},
      {title:'旅行与委托隔了二十六年',text:'德拉克洛瓦于 1832 年到过摩洛哥，这幅油画却作于 1858 年；馆方流转记录还写明，它由阿纳托尔·德米多夫伯爵委托并首先收藏。亲历可能给画家留下姿态、服装和光色的材料，但眼前这幅是多年后为收藏者完成的作品。我们不能从画面推定 1832 年某天的天气、队伍身份或画家站立的位置。把旅行经验、画室里的构图和后来委托关系放在一起，才不会把“见过”简化成“原样拍下”。'},
      {title:'换一幅旅行图像，再问谁能说话',text:'从里尔画廊 1 沿已开放的通路走到 8a 厅弗罗芒坦《尼罗河景》：那幅小画给天空更大面积，这幅则让人马穿过水面。先比较画面里的人占多少空间、观众像站在岸上还是跟着队伍移动，再问两位欧洲画家各省略了什么。馆方对《尼罗河景》的 8a 厅号记录已早于秋季专题，十月原作位置待核；两处数字站位都不是墙位。画中人的名字、意愿和对渡河的记忆，也不能由这两幅画替他们说出。'}
    ],focus:{x:52,y:55,label:'水面与渡河队伍',note:'从水纹移到人马：哪条线把你的目光带向远方？'}
  },
  '8a':{
    id:'fromentinNile',room:'8a',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-24',
    artist:'欧仁·弗罗芒坦',title:'尼罗河景',original:'Vue du Nil',year:'1820—1876 年间',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/pmw1bx7xb1zzxr4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/vue-du-nil-252',
    question:'只有 32.5 × 41 厘米的小画，怎样让天空显得开阔？',short:'先找地平线，再沿右侧建筑、船桅和灰色水面移动目光。馆方 8a 厅号出自 6 月作品记录，十月原作位置待核。',
    chapters:[
      {title:'小画怎样容纳大天空',text:'馆方登记这是一幅画在木板上的小油画，画心只有 32.5 × 41 厘米；天空却占了约三分之二。画家把地平线压低，让你先感到上方的空阔，再看到下方狭窄的河面。请先用画面原比例看一次，再放大细读：屏幕可以放大图像，却不能把原作真的变成巨幅风景。'},
      {title:'水平、斜线和突然停住的视线',text:'地平线把天空和水面分成两带，右边临河建筑却截断了本可继续延伸的远景；帆船的斜桁又抵住这些水平线。先遮住右边的建筑，想象河景能延伸多远；再遮住帆桁，比较画面是否显得更静。馆方把建筑读作人与自然的对照，把船只视为带来地方趣味的元素；这些是画面组织和馆方阐释，不是埃及河岸的完整地理记录。'},
      {title:'灰调、旅行与观看立场',text:'馆方特别指出，这幅画偏灰、偏暗，和弗罗芒坦更早期、色彩更饱满的画不同。色彩收敛之后，天空、水面和岸边的明暗关系更容易被看见。画家曾赴阿尔及利亚和埃及，也写过旅行文字；亲历不等于未经选择的记录。沿里尔画廊去看德拉克洛瓦的渡河，再步行至 8b 的《埃斯纳的回忆》数字档案：比较“人在画中移动”和“观众被留在河岸远望”两种观看位置。8b 的原作当季是否展出仍有馆方跨语言冲突。'}
    ],focus:{x:52,y:36,label:'天空与地平线',note:'从左到右沿着地平线走一遍，在哪里被建筑与桅杆打断？'}
  },
  '8b':{
    id:'fromentinEzneh1876',room:'8b',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-11-11',locationConflict:true,
    artist:'欧仁·弗罗芒坦',title:'埃斯纳的回忆，上埃及',original:"Souvenir d'Ezneh, Haute-Egypte",year:'1876',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/api1cujx78mbrhc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/souvenir-dezneh-haute-egypte-20387',extraSource:'https://www.musee-orsay.fr/en/artworks/souvenir-dezneh-haute-egypte-20387',extraSourceLabel:'馆方英文页：未展出 ↗',exhibitionSource:'https://www.musee-orsay.fr/fr/magazine/2026-06-15/nouveaux-regards-sur-les-collections-orientalistes-du-musee-dorsay',exhibitionSourceLabel:'馆方策展访谈 ↗',
    imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Laëtitia Striffling-Marcu',
    question:'画名写着“回忆”，画面又有哪些细节像是旅行中的观察？',short:'先找夕阳下的河面，再看树荫里的人物与远处的建筑。',
    chapters:[
      {title:'两种光把空间分开',text:'馆方说明，画面被分成夕阳照亮的河流和树荫下的妇女两部分。先沿明亮的水面看，再回到人物所在的褐绿暗部：你的眼睛会先停在哪里？远处的尖塔与树影让地点变得可辨，却没有把整座城市交代清楚。'},
      {title:'旅行记录经过画室',text:'弗罗芒坦 1869 年因苏伊士运河开通而到埃及，并乘船溯尼罗河；他留下的是少量速写、水彩、文字笔记与照片。此画作于 1876 年。画中的光线和人物并不是 1869 年某一瞬的照片，而是旅行材料在多年后被组织成一幅画。题名中的“回忆”提醒我们区分见闻与再创作。'},
      {title:'从沙龙与殖民语境，回到画中人',text:'这幅画参加了 1876 年沙龙，1888 年由布西科夫人遗赠进入国家收藏。馆方策展访谈分别说明：帝国扩张打开欧洲人前往北非与埃及的路径，旅行题材的绘画又在沙龙与博物馆中被观看；把两条线索并看，能理解这幅画的历史语境，但不能把它说成殖民战争的官方订件。再看树荫下的人：我们能描述画家怎样安排她们的姿态和明暗，无法仅凭画面得知她们自己的姓名与想法。回走到 8a 比较《尼罗河景》的空阔天空与这里的人群；馆方虽说本作与另一幅尼罗河景同在 1876 年沙龙展出，8a 那幅的档案没有这项记录，不能认作当年的配对原作。本作法文页标 8b，英、意文页却标当前未展出；数字点不代表当季挂位。'}
    ],focus:{x:57,y:50,label:'明亮河面与树荫边界',note:'沿着明暗分界寻找人物、河水与远处尖塔的位置。'}
  },
  '8c':{
    id:'vallottonDinner1899',room:'8c',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-19',validThrough:'2027-01-03',exhibitionOnly:true,
    artist:'费利克斯·瓦洛东',title:'灯光下的晚餐',original:'Le Dîner, effet de lampe',year:'1899',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nwl1butm9h663ls.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-diner-effet-de-lampe-8035',
    exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/echos-de-linvisible',
    imageCredit:'© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt',
    question:'一盏灯照亮同桌的人，为什么仍让人觉得彼此有距离？',short:'先找灯光照到的脸，再看前景大片黑影挡住了什么。',
    chapters:[
      {title:'光把一张桌子分成两边',text:'先看灯下最亮的桌布、脸和器物，再看前景背对我们的黑色人物。光源让餐桌看似亲近，暗影却切断了部分视线。哪位人物能看清，哪位几乎只剩轮廓？先从画面回答，不急着替他们编故事。'},
      {title:'日常物件与心理空间',text:'奥赛记录画作完成于 1899 年，用油彩画在裱于木板的纸板上，画幅约 58×90 厘米。瓶子、餐具与桌布把它固定为一个普通晚餐；强烈的明暗和被遮挡的人物又使同桌不等于互相理解。这是构图带来的开放问题，不是对画中人物心理的医学诊断。'},
      {title:'今天的展厅怎样重新提问',text:'馆方把本作列入 8c 厅《Échos de l’Invisible》专题，邀请青年从馆藏出发谈感受和倾听。展览页列出的作品与逐件档案可能出现状态差异，不能由名单推断当日墙面。历史作品的原意与今日观众的经验可以对话，却不能互相替代。走出 8c 厅再回想 9 厅《帕斯卡夫人》：一个是同桌却被阴影隔开，一幅肖像则让人物以姿态与观众保持距离。具体展墙与专题视频位置未公开。'}
    ],focus:{x:25,y:58,label:'前景暗影与灯光边界',note:'从背向观众的黑色形体移到灯下餐桌，看可见与不可见如何相接。'}
  },
  '9':{
    id:'bonnatPasca',room:'9',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'莱昂·博纳',title:'帕斯卡夫人',original:'Madame Pasca',year:'1874',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/wbm1buto50z4yww.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/madame-pasca-9168',extraSource:'https://www.musee-orsay.fr/fr/ressources/parcours-zola-et-les-peintres-67',extraSourceLabel:'馆方“左拉与画家”路线 ↗',
    question:'一幅肖像怎样让人物既被看见，又保持主动？',short:'先看身体朝向，再看目光与画框之间的关系。',
    chapters:[
      {title:'先想象她与你一样高吗',text:'馆方登记画心高 222.5 厘米、宽 132 厘米，远高于大多数站在画前的人。先看帕斯卡夫人扶椅而立的姿态，再从衣服的下缘向上回到脸与视线。画得很大，不等于她在画中只能被动展示：扶住椅子的手、身体转向与画框边界一起安排了你能怎样接近她。屏幕把巨幅缩到手掌，实际尺度需要从尺寸数据重新想象。'},
      {title:'1874 年作画，1875 年被公众看到',text:'这幅肖像作于 1874 年，奥赛档案把它列入 1875 年沙龙。先后两个年份不能合并成“1874 年沙龙”。她的女儿保有此画，直到 1915 年国家从女儿处购入；从家族所有到公开展览、再到博物馆收藏，肖像的观众一直在变。馆方页没有解释帕斯卡夫人站姿背后的私人心理，饰带、皮草和椅子可以帮助我们描述被安排的形象，却不能代她说明感受。'},
      {title:'评论家的品味后来也在变',text:'奥赛“左拉与画家”路线用这幅肖像代表博纳，说明左拉从支持马奈和印象派转向欣赏画法较克制的画家。但《帕斯卡夫人》画于 1874 年，早于左拉约 1879 年的转向；馆方没有证明左拉曾直接评论此画。沿底层真实通路到 14 厅看马奈《埃米尔·左拉》，再回想这幅巨幅立像：一本书、一个身体、一把椅子，分别怎样建立人物的公共身份？继续到里尔画廊 2 看热罗姆《耶路撒冷》，则可以比较“肖像把人放在眼前”与“历史画把人留在画外”。'}
    ],focus:{x:50,y:32,label:'人物视线',note:'她是直视观众，还是看向画框外？'}
  },
  '9bis':{
    id:'carpeauxUgolin',room:'9bis',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'让－巴蒂斯特·卡尔波',title:'乌戈利诺和他的儿子们',original:'Ugolin et ses fils',year:'约 1860',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jab1butu3eyvlts.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/ugolin-et-ses-fils-1761',extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/carpeaux-1827-1875-un-sculpteur-pour-lempire',extraSourceLabel:'馆方策展资料 ↗',
    question:'为什么一件学院作业，变成五个人的悲剧？',short:'先看父亲和四个孩子怎样挤在一起，再读他们来自哪段故事。',
    chapters:[
      {title:'先从身体读出故事',text:'乌戈利诺来自但丁《神曲·地狱篇》第 33 歌：他与后代被关进塔中，饥饿把亲情推到极限。眼前这件约 56 厘米高的陶土与石膏草稿，把父亲和四个孩子压进同一组体量。先不要猜他们各自在故事的哪一刻；看孩子怎样靠向父亲，父亲又能否回应他们。'},
      {title:'学院题目怎样变成五人群像',text:'卡尔波在罗马留学时本应按学院要求提交雕塑习作，却选了这个文学悲剧。馆方策展研究梳理出他的方案从浮雕、三人群像发展到五人群像；罗马学院院长起初反对，他仍继续调整。馆方把这件小稿定在约 1860 年：它让我们看见一个构思阶段，不能把它当成完成的大理石像，也不能仅凭照片确定每一步修改的先后。'},
      {title:'走近雕塑，换一个方向',text:'馆方提到米开朗基罗与古代《拉奥孔》群像对卡尔波的启发：纠缠的身体让悲剧可以从多个方向读。先记住正面最紧绷的身体关系，再走到同厅安娜面具的数字点，比较一群身体和一张脸怎样传达情绪。这里展示的是单张数字图像，真实展位未知；在奥赛现场若能接近原作，再绕到侧面看孩子们与父亲的距离。'}
    ],focus:{x:48,y:53,label:'父亲与孩子的身体关系',note:'数一数四个孩子的位置：哪一侧更拥挤？'}
  },
  lille2:{
    id:'geromeJerusalem',room:'里尔画廊 2',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'让－莱昂·热罗姆',title:'耶路撒冷',original:'Jérusalem',year:'1867',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vhr1butsiv2z3q8.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/jerusalem-25601',
    question:'画面讲的是受难，为什么看不到十字架上的人物？',short:'先找地面上的三道影子，再向画面深处看。',
    chapters:[
      {title:'先找三道影子，再找影子的主人',text:'这幅 1867 年油画横宽 144.5 厘米。先在前景找三道十字架的影子，再抬头寻找投影的木架与人物：它们在画框之外。馆方把这种省略称为当时宗教画题材中的大胆变化。不要把画面误读为“受难之后的空地”；影子说明画外有十字架，画面本身却没有给出可精确测定的时刻。你能感到事件的重量，正因为最重要的形象没有被直接展示。'},
      {title:'考据不能替代画家的选择',text:'奥赛指出，热罗姆多次到东方旅行，以考古与地形研究增强历史画的可信感；作品也处在勒南 1863 年《耶稣传》后新的宗教图像讨论中。但天空、远处城市与画外影子仍是画家精心组织的戏剧结构，不是一次历史摄影。顺着阴沉天空往地面看，再沿影子反推画框外：他让观众先感受现场，才意识到真正的主角被排除在视野之外。'},
      {title:'一幅被批评的历史画',text:'馆方记载，这种只画三道影子、不直接画受难人物的处理，给热罗姆招来职业生涯中很严厉的批评。它提醒我们，十九世纪的历史画并非只有“传统、保守”一种观看规则。回到 2 厅《年轻的希腊人与斗鸡》：同一画家在古代题材中让鸡的冲突在画内发生，却让《耶路撒冷》的核心事件留在画外。若还看过 9 厅《帕斯卡夫人》，比较正面站立的肖像与缺席的宗教主角各怎样要求你补全画面。两件画在里尔画廊 2 与 9 厅的厅号已核，数字站位和真实挂位未核。'}
    ],focus:{x:32,y:79,label:'三道十字架的影子',note:'沿影子向画框外反推：看不见的东西如何成为画面的主角？'}
  }
};
for(const note of Object.values(window.ORSAY_LILLE_NOTES))note.imagePage=note.source;
window.ORSAY_LILLE1_SECOND_NOTE={
  id:'hebertMalaria1849',room:'里尔画廊 1',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-19',
  artist:'欧内斯特·埃贝尔',title:'疟疾',original:"La Mal'aria",year:'1848—1849',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/imp1butqu8sx2cg.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-malaria-20417',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'这幅意大利旅行题材，为什么把疾病画成一家人的旅程？',short:'先数船上的人，再看船、河岸和天空如何把他们包围。',
  chapters:[
    {title:'先跟着小船走',text:'画里是一家乘船离开疫区的意大利农民。先不猜每个人的心事：沿船身看人物如何靠在一起，再看周围的水与岸。谁在移动，谁似乎难以行动？这不是一张地方风景明信片。'},
    {title:'现实题材与画室构图',text:'馆方把它记为 1848—1849 年的油画，约 135×193 厘米；作品在 1850 年沙龙让埃贝尔成名。与画家的意大利经历有关的现实题材，被安排成可供观众凝视的群像。我们能从画面读到疾病与迁移，却不能从人物姿态推断每个人的真实身份或命运。'},
    {title:'同一画廊，两种“旅行”',text:'走回画廊另一端的德拉克洛瓦《摩洛哥的渡河》：两幅画都有水与移动中的人。前者让疾病与离开成为主题，后者把渡河队伍组织成运动。比较人群与水面各占多大位置，再问：欧洲画家把自己所见或所想的地方带回画布时，观众认识了谁，又听不到谁的声音？具体墙位未知。'}
  ],focus:{x:53,y:54,label:'船上的人物与水面',note:'沿船身从一端数到另一端，谁最靠近画面的边缘？'}
};
window.ORSAY_LILLE1_SECOND_NOTE.imagePage=window.ORSAY_LILLE1_SECOND_NOTE.source;
window.ORSAY_LILLE1_CARPEAUX_NOTE={
  id:'carpeauxSelf1859',room:'里尔画廊 1',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-30',
  artist:'让－巴蒂斯特·卡尔波',title:'自画像',original:'Autoportrait',year:'约 1859',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/qve1butpoxa5mww.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/autoportrait-2355',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'一位以雕塑闻名的人，为什么把自己的脸画在这么小的纸板上？',
  short:'先看画面几乎只容下一张脸，再留意目光、胡须与暗色衣领怎样把视线留在脸上。原作只有 22.5 × 14.5 厘米。',
  chapters:[
    {title:'从脸的尺度开始',text:'奥赛记录这是一幅约 1859 年画在纸板上的油画，画心高 22.5、宽 14.5 厘米。与其在屏幕上把它放大，不如先想象它比一张 A4 纸还小。画面只给出头部和一部分肩颈；暗色头发、胡须和衣领围住较亮的脸。顺着额头、眼睛到嘴边看一遍：你最先认出的是一位“艺术家”，还是一个具体的人？画面没有给出职业道具，身份来自馆方档案，而不是我们能在画内直接看见的标签。'},
    {title:'从朋友手中进入博物馆',text:'馆方流转记录说，卡尔波约在罗马求学期间把这幅画送给建筑师朋友路易－弗朗索瓦－菲利普·布瓦特；后来由布瓦特的女儿保存。国家博物馆于 1938 年从她手中购入，先归卢浮宫，1982 年划归奥赛。这个顺序解释了小幅私人自画像怎样进入公共收藏，但没有说明卡尔波作画时的心理，也不能把“送给朋友”直接等同于某种确定的情感表白。'},
    {title:'走到 9bis 厅，换一种观看距离',text:'卡尔波既画过这张小小的脸，也塑造了《乌戈利诺和他的儿子们》。读完后从里尔画廊 1 返回入口，经中央通道走向中殿侧的 9bis 厅；画廊与 9bis 没有已证实的直通门。比较小画怎样把你拉近一个人的脸，以及五人群像怎样让你的视线在身体之间往返。两件作品的馆方记录分别定位到里尔画廊 1 和 9bis 厅；数字图像点的先后、间距与原作的实际墙位都未经测绘。'}
  ],focus:{x:48,y:37,label:'眼睛与脸的明暗',note:'从深色头发移到额头和双眼，再看胡须怎样把视线带回脸部。'}
};
window.ORSAY_LILLE1_CARPEAUX_NOTE.imagePage=window.ORSAY_LILLE1_CARPEAUX_NOTE.source;
window.ORSAY_LILLE_8A_SECOND_NOTE={
  id:'beatoCamels1880',room:'8a',readerOnly:true,locationScope:'groundRoom',archiveOnly:true,checkedAt:'2026-10-28',
  artist:'安东尼奥·贝阿托',title:'一群骆驼',original:'Une famille de chameaux',year:'约 1880',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/dnt1bx7u58d0w1s.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/une-famille-de-chameaux-83242',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Alexis Brandt',
  question:'同样看埃及，照片比绘画更接近“全部真实”吗？',short:'馆方另一题名是“神庙前的埃及人与三匹骆驼”；先在照片里找出人与建筑各占多少注意力。',
  chapters:[
    {title:'先把照片当作有边界的画面',text:'奥赛的另一题名指出，照片里有一名埃及人、三匹骆驼与一座神庙。逐一找到它们，再看哪一部分最先吸引你。取景框外还有什么，我们并不知道；照片保存了光留下的痕迹，也排除了镜头没有收入的事物。'},
    {title:'摄影同样有材料与选择',text:'馆方记录本作为约 1880 年的蛋白相纸照片，画面约 27.8 × 21.7 厘米。拍摄者选择站位、镜头方向与按下快门的时刻，印相又把负片变成可以传阅的小幅纸本。它与这条数字路线中的弗罗芒坦油画制作方式不同，却同样把广阔的地点压缩进一个有限画框。'},
    {title:'比较两种旅行图像',text:'走回弗罗芒坦《尼罗河景》的数字导览点：绘画让大面积天空成为主角，这张照片的另一题名则点出人、骆驼和神庙。分别指出两件作品让你看见了什么、没有交代什么。摄影提供实物留下的视觉痕迹，不能单凭它替照片里的人说明生活与意愿；这是观看旅行图像时需要保留的问题。两件作品的馆方早期档案都曾标 8a 厅；贝阿托照片较新的馆方检索快照已标未展出，弗罗芒坦十月位置仍待核。这里是数字比较路线，不代表两件原作同厅。'}
  ],focus:{x:50,y:50,label:'人物、骆驼与神庙',note:'依据馆方另一题名，逐一寻找人物、骆驼与神庙；再观察画框截去了什么。'}
};
window.ORSAY_LILLE_8A_SECOND_NOTE.imagePage=window.ORSAY_LILLE_8A_SECOND_NOTE.source;
window.ORSAY_LILLE_8C_SECOND_NOTE={
  id:'claudelImplorante1899',room:'8c',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-19',validThrough:'2027-01-03',exhibitionOnly:true,
  artist:'卡米耶·克洛岱尔',title:'恳求者',original:"L'implorante",year:'1899',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/dzk1by83ec9j7sw.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/limplorante-271991',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/echos-de-linvisible',
  imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn / Laëtitia Striffling-Marcu',
  question:'一件不到三十厘米高的雕塑，怎样让恳求的动作占据周围空间？',short:'先沿跪下的身体看到伸出的双臂，再想象从侧面看会有什么变化。',
  chapters:[
    {title:'身体把空间推向前方',text:'人物跪着，躯干和双臂却向外伸展。先只描述姿态：重心落在哪里，双臂伸向画面之外的谁？雕塑没有固定的画框，换一个角度，手臂、脸和身体之间的空隙也会改变。这张照片只能提供一个观看方向。'},
    {title:'模型、铸造与版本',text:'奥赛把这件青铜像标为 1899 年，并记录铸造者欧仁·布洛，像高 28 厘米，背面有铸造者标记与编号。雕塑可以从模型转为多个铸件，因此“原作”不总等于只有一件；讨论版本时须看馆方对具体铸件的档案，不能把别处的同题雕塑直接当成这件。'},
    {title:'同一专题里的两种难言之物',text:'沿 8c 厅的数字导览点走回瓦洛东《灯光下的晚餐》：画里的黑影遮住人与人之间的关系，这件雕塑则用伸出的身体使恳求变得可见。馆方专题邀请青年借作品谈感受与倾听；我们可以比较表达方式，但不把作品当作对画中人或观众心理状况的诊断。两件作品的实际间距和雕塑底座位置没有证据。'}
  ],focus:{x:62,y:47,label:'伸出的双臂',note:'从膝盖沿躯干看到手臂末端，再想象绕到雕塑另一侧。'}
};
window.ORSAY_LILLE_8C_SECOND_NOTE.imagePage=window.ORSAY_LILLE_8C_SECOND_NOTE.source;
window.ORSAY_LILLE_8C_HARRISON_NOTE={
  id:'harrisonSolitude1893',room:'8c',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-24',validThrough:'2027-01-03',exhibitionOnly:true,
  artist:'亚历山大·哈里森',title:'孤独',original:'La Solitude',year:'约 1893',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/pjj1cx1wwmvbd34.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-solitude-941',
  exhibitionSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/echos-de-linvisible',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski；馆藏号 RF 870',
  question:'画面只有一个人，为什么不必立刻把他读成“感到孤独”？',
  short:'先看小船、站立的人、伸向右侧的桨，再看暗色水面和人物在画幅中所占的比例。',
  chapters:[
    {title:'从可见之物开始',text:'一只船横在深色水面上，船中站着一个人，桨斜斜伸向右侧。人物很小，周围的暗色占了画面大部分。先用眼睛沿船身和桨的方向走一遍：画面让你停在人物身上，还是不断走进他周围的空处？'},
    {title:'标题是一种邀请，不是诊断',text:'“孤独”这个标题会改变观看：一个人、一只船、少量可辨的岸景，容易让我们想象他的处境。但画面没有交代他在想什么，也没有告诉我们他是否正在受苦。馆方档案只确认作品约作于 1893 年，是一幅 105 × 171.2 厘米的油画；对人物情绪的判断应留为观众的解释。'},
    {title:'让三件作品彼此追问',text:'馆方 2026 年 8c 厅专题展讯把《孤独》与瓦洛东《灯光下的晚餐》、克洛岱尔《恳求者》并列。走到另外两处数字导览点：一件用灯光和背影安排人与人的距离，一件用伸出的手臂朝向画外空间；本作则以人物与广阔暗水面的比例制造距离。三件作品能引出关于感受的讨论，但不能替任何现实中的人下结论。专题作品名单和作品页都标 8c 厅，实际三件作品的墙位、相邻关系及视频位置仍未公开。'}
  ],focus:{x:50,y:50,label:'小船、人物与暗色水面',note:'先看船与人占去多少画幅，再沿桨指向画面右侧。'}
};
window.ORSAY_LILLE_8C_HARRISON_NOTE.imagePage=window.ORSAY_LILLE_8C_HARRISON_NOTE.source;
window.ORSAY_LILLE_8C_LE_GRAY_NOTE={
  id:'leGrayBrick1856Archive',room:'8c',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',archiveOnly:true,
  artist:'古斯塔夫·勒格雷',title:'月光下的双桅船',original:'Le Brick, dit « Brick au clair de lune »',year:'1856',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vgv1butt89ghnq8.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-brick-dit-brick-au-clair-de-lune-3677',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'一张海景照片，怎样把一瞬的天空做成近似绘画的主角？',short:'先沿地平线找船，再比较海面和云层的层次。',
  chapters:[
    {title:'地平线让观看慢下来',text:'先从左到右沿地平线寻找船，再把目光移到天空。船并没有占满画面，大片云层和海水才决定了照片的节奏。照片记录了光，同时也由摄影师选择站位、边界与观看时间；它不是一扇没有取舍的窗。'},
    {title:'天空的技术，也是形式',text:'奥赛把这一张 1979 年入藏的《双桅船》记录为 1856 年、由一张火胶棉玻璃负片制作的蛋白相纸照片；馆方还说勒格雷曾以“云与海同时取得”的效果引起注意。同题的另一张馆藏冲印档案却写两张负片。相同标题不等于同一件物品，讨论拼接技术前要先看具体藏品编号与制作记录。'},
    {title:'从摄影回望绘画',text:'馆方指出勒格雷学过绘画，他的海景采用宽阔取景和突出的地平线。走回 8a 厅看弗罗芒坦《尼罗河景》：两件都让天空占据大片画面，但一件是经过印相的摄影，另一件是多年旅行材料重新组织的油画。试着分别说出画面直接可见的证据，以及必须依靠馆方档案才能知道的制作过程。本照片目前未展出；8c 的数字点不代表原作在厅内。'}
  ],focus:{x:50,y:47,label:'地平线与船的位置',note:'沿着海天分界找船，再向上数出云层的明暗变化。'}
};
window.ORSAY_LILLE_8C_LE_GRAY_NOTE.imagePage=window.ORSAY_LILLE_8C_LE_GRAY_NOTE.source;
window.ORSAY_CARPEAUX_ANNA_MASK_NOTE={
  id:'carpeauxAnnaMask1860',room:'9bis',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
  artist:'让－巴蒂斯特·卡尔波',title:'安娜·富卡尔的面具',original:"Masque d'Anna Foucart",year:'1860',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/eyk1bxgzc8mm4sg.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/masque-danna-foucart-208862',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/masque-danna-foucart-208862',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'同一位雕塑家，怎样从一张熟人的笑脸走向文学中的父子群像？',
  short:'先找深刻的眼睛、张开的笑容与紧贴脸部的边缘；馆方标注底层 9bis 厅，数字资料台不是实物展位。',
  chapters:[
    {title:'先看这张脸如何活起来',text:'这件 1860 年的赤陶面具连底座高 28 厘米。馆方特别描述紧凑的梯形裁切、深刻的眼部、可见的牙齿与笑容。它没有肩膀和身体，卡尔波却让一个短暂的表情成为整件作品的中心。试着指出哪些细部让你感到它不像一张固定的表情符号。'},
    {title:'安娜是谁，形象后来去了哪里',text:'馆方说明，卡尔波在学画时认识富卡尔，1860 年从罗马返回瓦朗谢讷时在友人家为当时十六岁的安娜塑像。她是可辨认的具体人物；这张笑脸后来经调整，也进入卢浮宫装饰中的“花神”形象。观察肖像如何在私人关系与公共建筑装饰之间改变身份，不能把“花神”反过来当作安娜本人的神话经历。'},
    {title:'走回同厅另一件草稿',text:'《乌戈利诺和他的儿子们》以父子群体和相互挤压的身体讲文学悲剧；安娜的面具只留下一个人的面部，却也让陶土保有手工塑造的鲜活感。两件现行逐件页都标 9bis 厅，真实展柜与相对距离没有公布；先走回另一处数字点，看卡尔波如何在小草稿里分别处理叙事和肖像。'}
  ],focus:{x:51,y:46,label:'眼睛、笑容与面具边缘',note:'找出眼部和嘴部最深的刻痕，再看边缘如何让脸从身体上独立出来。'}
};
window.ORSAY_CARPEAUX_ANNA_BUST_NOTE={
  id:'carpeauxAnnaBust1860',room:'9',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
  artist:'让－巴蒂斯特·卡尔波',title:'安娜·富卡尔',original:'Anna Foucart',year:'1860',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nhn1bvc77dbh8tc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/anna-foucart-5706',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/anna-foucart-5706',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'同一个人的笑容，留在赤陶面具和青铜胸像里有什么不同？',
  short:'先看笑容怎样与肩线、发式连在一起；馆方标底层 9 厅，数字图像点不代表青铜像的真实展位。',
  chapters:[
    {title:'一张脸成为一尊胸像',text:'馆方把这件作品记作 1860 年的青铜胸像，高 47.5 厘米。先从眼睛和嘴角看向头发、肩部与下方的座部：与只有脸的面具相比，胸像让人物多了哪些身体线索？不要仅凭一张正面照片推断雕塑背后的处理。'},
    {title:'辨认材料，也辨认制作记录',text:'这件青铜像的馆方档案列卡尔波为作者、蒂耶博兄弟为铸造者，并记下肩部与座部的刻字；赤陶面具则保留另一种塑造表面的质感。两页都标 1860 年，但页面没有证明哪件先做、青铜铸造的确切时间，不能把两件直接讲成“原稿与复制品”。'},
    {title:'穿过画廊，看同一个人',text:'馆方现行档案把青铜胸像标在 9 厅，把《安娜·富卡尔的面具》标在对侧 9bis 厅。沿原门回到里尔画廊 2，再转向另一边寻找面具的数字点；比较脸部范围、肩膀和材料怎样改变你认识这个人的方式。两件作品具体展位、相向关系与门距仍未公开。'}
  ],focus:{x:50,y:39,label:'笑容、头发与肩线',note:'先找眼睛和嘴角，再沿轮廓向下看肩部与座部。'}
};
window.ORSAY_LOYNES_PORTRAIT_NOTE={
  id:'amauryDuvalLoynes1862',room:'9',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
  artist:'阿莫里－迪瓦尔',title:'德·洛因夫人',original:'Madame de Loynes',year:'1862',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ycg1bvbzhbm58v4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/madame-de-loynes-1029',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/madame-de-loynes-1029',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  question:'一幅肖像怎样把具体的人，画成可供公众辨认的身份？',
  short:'先看亮黄色靠垫、黑裙和紫色帷幔怎样托出面孔；馆方标底层 9 厅，数字点不是原作挂位。',
  chapters:[
    {title:'先沿颜色找到人物',text:'馆方记录这幅 1862 年油画高 100 厘米、宽 83 厘米。亮黄丝垫、黑色塔夫绸长裙、紫色帷幔与深色头发把目光集中到脸和灰色眼睛。先不读姓名，观察画家怎样让背景退后，又用耳环与织物把人物留在社会场景中。'},
    {title:'标题中的“夫人”与画中当时的她',text:'馆方说明，画像时她还以“让娜·德·图尔贝”的名字为人所知，后来才成为德·洛因伯爵夫人；她出身兰斯工人家庭，后来在巴黎主持第二帝国时期的文学沙龙。肖像题名和画中人的生活时间并不完全重合。读档案时要把画作年代、后来称谓与画家安排的社会形象分开。'},
    {title:'从安格尔的学生走到另一位肖像画家',text:'馆方指出阿莫里－迪瓦尔借用了老师安格尔的肖像手法，用服饰、轮廓和面部的明暗塑造人物。再走到 9 厅另一处数字点看博纳 1874 年《帕斯卡夫人》：她站立扶椅，画幅高 222.5 厘米。比较坐姿与站姿、半身与全身怎样改变人物和观众的距离；这两件作品的当季相对墙位仍未知。'}
  ],focus:{x:51,y:38,label:'亮黄靠垫与灰色眼睛',note:'顺着黄色靠垫、黑裙与紫帷幔，找出脸部最亮的区域。'}
};
window.ORSAY_PAILLERON_PORTRAIT_NOTE={
  id:'sargentPailleron1879',room:'9',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
  artist:'约翰·辛格·萨金特',title:'爱德华·帕耶龙',original:'Edouard Pailleron',year:'1879',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/cmo1by6afejzkww.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/edouard-pailleron-21004',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  source:'https://www.musee-orsay.fr/fr/oeuvres/edouard-pailleron-21004',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2025-09-25/voix-do-exposition-john-singer-sargent-eblouir-paris',extraSourceLabel:'馆方策展人访谈 ↗',
  question:'肖像中的“体面”和“不拘束”，能同时出现吗？',
  short:'先看帕耶龙的手、身体重心与面孔：这是馆方标注 9 厅的作品，数字图像点并非真实墙位。',
  chapters:[
    {title:'从姿态判断人物怎样面对我们',text:'这幅 1879 年油画高 138.5 厘米、宽 96 厘米。先沿肩、手、髋部观察身体怎样倚靠，再看他是否以完全端正的站姿接受观看。画面能支持的第一层判断是姿态与笔触；“他究竟是什么性格”不能从一次坐姿或站姿直接推断。'},
    {title:'受委托的肖像，也能有松弛感',text:'奥赛策展人称，这是萨金特最早一批男性肖像，也是他的第一幅受委托肖像。模特是一位成功的剧作家：作品保留了适合其社会地位的优雅，又给姿态一点不拘束的气息。策展人还指出，较流动的笔触参与了这种效果。将委托、身份和画法连起来看，比只说“画得像”更接近肖像的任务。'},
    {title:'走到另一幅肖像，比较公共形象',text:'同在 9 厅的博纳《帕斯卡夫人》画于 1874 年，画幅高 222.5 厘米；这幅帕耶龙肖像只有 138.5 厘米高。沿游戏中的数字点走过去，比较两幅画如何用姿态、衣着、画幅安排公众与人物的距离。这是观看方法的比较，不表示两件原作在现场相邻；馆方没有公开两者的真实墙面坐标。'}
  ],focus:{x:53,y:48,label:'手与身体重心',note:'顺着手、肩和髋部寻找人物的倚靠，再看笔触怎样让姿态显得松弛。'}
};

;
// orsay-lille2-notes.js
// Museum records and the current MNR gallery identify 10b–13; wall positions are not documented here.
window.ORSAY_LILLE2_NOTES={
  '10a':{
    id:'cabaillotSalon1874',room:'10a',readerOnly:true,locationScope:'groundRoom10Range',checkedAt:'2026-10-19',
    artist:'卡米耶·卡巴约－拉萨尔',title:'1874 年的沙龙',original:'Le Salon de 1874',year:'1874',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lxr1c2kjvxmlao0.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-salon-de-1874-265955',
    question:'一幅画中的展厅看上去很真实，我们能把它当成真正的 1874 年沙龙平面吗？',short:'馆方作品页只标“底层 10 厅”，无法判定 10a／10b；此处为范围级数字导览。先看观众、墙上六幅小画与手中的展览手册。',
    chapters:[
      {title:'一幅画里还有六幅画',text:'画中有人读展览手册，也有人停在挂满画的墙前。馆方研究辨认出墙上六幅作品的缩小版，并指出这些缩画由各自原作的作者参与绘制。先数出墙上的画，再看人物的站位：谁在看画，谁在看文字，谁似乎只是路过？'},
      {title:'真实细节与虚构排列',text:'卡巴约－拉萨尔在 1874 年沙龙开幕前就开始制作这件作品，后来又把真实展品编号补在小画框上。然而馆方指出，画中六件作品并未在真正的沙龙里同挂一面墙，原展览按作者姓氏分散陈列。作品非常精细，却不是实景测绘。这正提醒我们：一个空间即使看上去可信，也要核对展厅与作品位置的来源。'},
      {title:'从“怎样看画”走向“画怎样来到这里”',text:'这幅画展示十九世纪观众借手册、站位和密集挂画认识艺术。再走进邻近的 10b 来源研究厅，问题会转向藏品背后的标签、交易和归属记录。两间空间让我们从展出方式走到作品来源，但本作现行馆方档案只写“底层 10 厅”，不能证明它就在 10a 的某面墙。'}
    ],focus:{x:55,y:45,label:'墙上六幅缩画与读手册的人',note:'先找手册，再逐幅寻找墙上的小画：画中人的路线会怎样影响你的路线？'}
  },
  '10b':{
    id:'renoirJuliaDaudetMNR',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-19',
    artist:'皮埃尔－奥古斯特·雷诺阿',title:'阿尔方斯·都德夫人',original:'Madame Alphonse Daudet',year:'1876',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gnc1cr0kccn6wrk.jpg',source:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
    extraSource:'https://www.musee-orsay.fr/fr/oeuvres/madame-alphonse-daudet-1131',extraSourceLabel:'作品档案 ↗',
    question:'一幅肖像除了画中人的故事，还可能留下谁拥有过它的线索？',short:'先看朱莉娅·都德的肖像，再把注意力转向画背、标签和流转记录。',
    chapters:[
      {title:'先看一位有名字的人',text:'画中人是诗人朱莉娅·阿拉尔，婚后称都德夫人。雷诺阿在 1876 年为她画像，次年带它参加第三届印象派展。馆方作品页将它标为底层 10 厅范围，10b 厅专题页又把它列入“作品属于谁？”的十三件陈列。'},
      {title:'画背是另一种证据',text:'馆方说 10b 厅的陈列让观众看见某些画的背面：标签和题字能帮助追查所有权。这幅画在朱莉娅 1940 年去世后，于 1941 年由巴黎画廊售往科隆博物馆；在售出之前究竟归谁，资料还没有清楚建立。馆方把它作为 MNR 201 继续调查。'},
      {title:'“MNR”不是结案判词',text:'MNR 指二战后从德国等地追回、暂交国家博物馆保管的一批作品；其中有来源已证实未被掠夺的，也有归属仍需研究的。走到这间厅，问题会从“这幅画好在哪里”延伸为“我们怎样知道它属于谁”。本 Demo 不把未查明的历史说成已确认的掠夺，也不猜测展厅里的具体墙位。'}
    ],focus:{x:52,y:45,label:'肖像与流转记录',note:'看完人物面容后，回到馆方来源页读它的 1941 年交易记录。'}
  },
  '11':{
    id:'cezanneKettle',room:'11',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
    artist:'保罗·塞尚',title:'有水壶的静物',original:'Nature morte à la bouilloire',year:'1867—1869',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zqs1ci51m485gtc.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/nature-morte-la-bouilloire-1467',
    extraSource:'https://www.musee-orsay.fr/fr/oeuvres/nature-morte-aux-oignons-1468',extraSourceLabel:'馆方晚期静物对照（原作未展出）↗',
    question:'桌上的东西都认得出来，为什么空间却不容易一眼看稳？',short:'从左边的水果看向右侧水壶，再沿白布与斜放的刀走回画面前方。',
    chapters:[
      {title:'让眼睛绕桌走一圈',text:'先从左端的水果沿桌沿向右走，找到绿色罐子和深色水壶；再顺着斜放的刀、向前垂下的白布回到画面下缘。奥赛逐件页把桌、罐、苹果、洋葱、蛋、刀和布都列入画面索引。辨认物品只是第一步：白布把横向的桌沿打断，刀又把视线斜着引向前方。你能从这些线条确定自己正从哪个高度看桌面吗？'},
      {title:'静物不是一张物品清单',text:'这幅 1867–1869 年的画以深色背景托住亮白布料、绿色罐子和金属水壶。试着遮住白布再看，桌上的器物会不会显得更整齐？放开后再看：布料的大块亮面与壶、罐的暗面彼此牵制，让普通物品成为形状、明暗和空间的实验。这里的“不稳”是观看者对构图的判断，不是馆方给这幅画规定的唯一解读。'},
      {title:'把早年的问题带到晚年的画',text:'馆方对塞尚晚期《洋葱静物》的解读指出，斜放的刀、布料以及从不同角度观看的桌面和器物，都是他研究空间的办法。它作于 1896–1898 年，比眼前这幅早期作品晚近三十年，馆方目前标它未展出。可以打开数字资料图作对照：早期浓重的背景与晚期更明亮的桌面各让你怎样寻找深度？不要把晚期作品的形式结论直接套到这幅早期画上；先指出两张图中自己真正看见的差别。'}
    ],focus:{x:52,y:58,label:'水壶与桌边',note:'分别沿水壶外缘和桌边看：哪条线最先让你怀疑空间是否稳定？'}
  },
  '12':{
    id:'manetBalcony',room:'12',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-21',
    artist:'爱德华·马奈',title:'阳台',original:'Le Balcon',year:'1868—1869',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/eqz1buraph4hnnk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-balcon-707',
    question:'几个人离得这么近，马奈为什么不给我们一个故事？',short:'先找坐在前方的贝尔特·莫里索，再看人物目光、绿栏杆和黑色门洞。',
    chapters:[
      {title:'先找一个没有发生的情节',text:'坐在前方的是画家贝尔特·莫里索，其余人物也是马奈的熟人。馆方指出，他们姿态凝住，像各自沉入思绪；画面没有交代事件。先逐个看目光：谁在看谁？再问一个更难的问题：如果人物身份都是真的，为什么我们仍无法说出他们正在做什么？'},
      {title:'颜色打断了主次',text:'看栏杆与百叶窗刺眼的绿、男人领带上的蓝，再看白裙与室内黑影的强烈反差。馆方说，当年的观众还惊讶于花比某些面孔画得更细：熟悉的“人物最重要”秩序被打乱。遮住人物，只看绿、白、黑三块颜色；再放开手，留意颜色是否比表情更先抓住你。'},
      {title:'借古画，画一种新的现代生活',text:'马奈借鉴了戈雅的《阳台上的玛哈》，却没有沿用让观众猜出人物关系的惯例。十九世纪的资产阶级生活本是流行题材；1869 年沙龙观众面对这幅画，却得不到清楚的轶事和稳定的视觉主次。所谓“现代”不只是画当代人，也包括要求观众自己面对这种不确定。沿路走到 13 厅德加《贝莱利一家》，比较另一种用空间写出人物隔阂的方法。'}
    ],focus:{x:46,y:44,label:'莫里索、目光与绿色栏杆',note:'先找前方的莫里索，再依次看其他人的目光：画面给了人物，却留下什么没有说？'}
  },
  '13':{
    id:'degasFamily',room:'13',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-21',
    artist:'埃德加·德加',title:'家族肖像',original:'Portrait de famille / La famille Bellelli',year:'1858—1869',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ebo1butw2u6z2cg.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/portrait-de-famille-9998',
    question:'一张家族肖像，怎样让房间自己说出关系？',short:'从左侧的母亲、两个女儿看到右侧的父亲，再找墙上的小肖像和画框边的小狗。',
    chapters:[
      {title:'先读一幅有名字的肖像',text:'德加在意大利画了姑母劳尔、贝莱利男爵和他们的两个女儿。母亲身后的红色素描是她刚去世的父亲；她身着丧服。先找出这幅小肖像，再看母亲站姿、父亲坐姿与两个女儿：人物并非抽象的“幸福家庭”，画中已有具体的哀悼和不同的身体姿态。'},
      {title:'门与镜子把距离拉长',text:'馆方指出，母亲显得严肃而有威严，父亲相对退居一旁；门、镜子和被画框截掉的小狗，则让视线找到向外逃离的方向。试着用手指沿着人物间的空隙、门框和镜面走一遍。没有一场争吵被直接画出，但空间安排使“同在一个房间”与“彼此亲近”变成两回事。'},
      {title:'宏大尺幅里的一次家庭观察',text:'这幅约两米高、两米半宽的画仍借用了古典家族肖像的宏大尺幅；馆方也提到它让人想起凡·戴克一类佛兰德斯大师。德加却把年幼女儿交叉的腿、长女拘谨的姿态等细节放进去，让庄严形式容纳日常关系的紧张。回想 12 厅《阳台》：马奈用叙事空缺与刺眼色彩，德加用姿态和室内透视；你在两幅画里各找到哪些证据？'}
    ],focus:{x:58,y:57,label:'人物间距、门与镜子',note:'从母亲一侧看向父亲：视线经过哪些空白、家具或门框？'}
  }
};
window.ORSAY_ROOM12_TISSOT_NOTE={
  id:'tissotTwoSisters1863',room:'12',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-26',
  artist:'詹姆斯·提索',title:'两姐妹',original:'Les Deux Soeurs',year:'1863',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/tfm1butv1kccxkw.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/les-deux-soeurs-975',
  source:'https://www.musee-orsay.fr/fr/oeuvres/les-deux-soeurs-975',
  question:'一幅画怎样让我们把两位当代女性同时看成具体的人和公共场合中的形象？',
  short:'先看两人占据画面的高度，再沿衣服轮廓、手势与公园背景读这幅大尺幅肖像。馆方标为底层 12 厅，实际墙位未公开。',
  chapters:[
    {title:'先从画幅和身体看起',text:'馆方记录这幅画高 210 厘米、宽 135.5 厘米。先看两个人物从头到脚占据多少画面，再看衣服、手与公园背景之间的边界。标题叫《两姐妹》，馆方另记《公园中的肖像》；这两个名称分别让你更注意人物关系，还是人物如何出现在一个公共空间？画面本身并没有告诉我们她们的名字。'},
    {title:'肖像为什么像一场展示',text:'作品作于 1863 年，并以编号 1860 参加 1864 年沙龙。两人用接近真人的尺度站在观众面前，衣饰与姿态也被细致地组织起来。可以试着分开描述画面事实和自己的推断：你能指出哪些线条、颜色让衣服显得重要？你又是凭什么觉得人物亲近或疏离？后一种感受不能只由标题证明。'},
    {title:'回到同厅的《阳台》',text:'走到 12 厅另一处数字导览点看马奈《阳台》：马奈让绿栏杆、黑门洞和分散的目光阻断现成故事；提索则以公园中的并立人物、服饰与完整身形组织观看。两幅画都画十九世纪人物，却给观众不同的入口。先各找一处可见的构图证据，再讨论“现代生活”如何成为绘画问题。馆方确认两作厅号，数字点顺序和相对距离不是现场挂画记录。'}
  ],focus:{x:48,y:54,label:'两人的轮廓、衣饰与公园背景',note:'先看两人的身体占了多大画幅，再看衣饰与背景怎样把她们呈现在观众面前。'}
};
window.ORSAY_DEGAS_VALERNES_NOTE={
  id:'degasValernesMNR',room:'13',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-23',
  artist:'埃德加·德加',title:'埃瓦里斯特·德·瓦莱尔纳',original:'Evariste de Valernes',year:'1868',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vsx1ci51m5eniqo.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/evariste-de-valernes-16722',
  source:'https://www.musee-orsay.fr/fr/oeuvres/evariste-de-valernes-16722',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSourceLabel:'馆方 MNR 专题 ↗',
  question:'一幅朋友肖像，为什么还要追问它曾属于谁？',
  short:'先看瓦莱尔纳的坐姿和面孔，再沿 MNR 217 的记录追踪这张肖像。馆方两处页面都指向 13 厅；具体墙面未公开。',
  chapters:[
    {title:'先看一个具体的人',text:'画中坐着的是德加的画家朋友埃瓦里斯特·德·瓦莱尔纳。馆方档案记录这幅油画作于 1868 年，画布约 59.5 × 46.5 厘米。先看脸与肩膀，再看衣服和背景各用了多少细节；画家怎样让我们把注意力停在这个人身上？'},
    {title:'画面之外的时间线',text:'这件作品另有 MNR 217 编号。馆方专题记载：它在 1919 年属于收藏家费尔南·奥谢，后来进入另一人的收藏，1941 年经巴黎画廊售往德国，战后被运回法国。专题在交易细节上列出不同记录，同时明确给出的研究结论是“来源已查明、未遭掠夺”。不能因为作品带有 MNR 编号，就把它说成已证实的掠夺物。'},
    {title:'沿着展厅比较结论',text:'馆方 2026 年专题把它标在底层 13 厅，10 月 7 日更新的逐件页也写 13 厅；两页均未给墙位。请沿里尔画廊走到 10b 厅，再看雷诺阿《都德夫人》：两件都是 MNR，前者馆方判定来源已查明、未遭掠夺，后者 1941 年出售前的所有权仍未明。把“现在哪里”“过去属于谁”“研究能得出什么结论”分开。'}
  ],focus:{x:48,y:46,label:'坐姿、面孔与背景',note:'先用图像认识画中人，再用档案追索画的来路。'}
};
window.ORSAY_CEZANNE_ROUVEL_NOTE={
  id:'cezanneRouvelMNR',room:'11',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-23',
  artist:'保罗·塞尚',title:'老人头像',original:'Tête de vieillard (le père Rouvel à Bennecourt ?)',year:'约 1866',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nvg1bxyx48wjja8.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/tete-de-vieillard-le-pere-rouvel-bennecourt-10891',
  source:'https://www.musee-orsay.fr/fr/oeuvres/tete-de-vieillard-le-pere-rouvel-bennecourt-10891',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSourceLabel:'馆方 MNR 专题 ↗',
  question:'一张尚未画完的脸，可以从画面和档案各看出什么？',
  short:'先观察正面的老人、胡须和还没完成的边缘；再读 MNR 650 的来源记录。馆方两处页面均标底层 11 厅，墙位未公开。',
  chapters:[
    {title:'让未完成处留在视线里',text:'馆方将这幅约 1866 年的油画明确记作“未完成的作品”，画布约 51 × 48 厘米，标题中的“鲁韦尔先生”还带问号。先看正面的脸、胡须和衣服，再找画面哪些部分处理得更简略。我们可以观察笔触，不能把尚待考证的人物身份说成定论。'},
    {title:'再看另一种未完成',text:'本作编号 MNR 650。馆方专题记载它在 1939 年前属于画商伏拉尔的收藏，其后经继承人与多位商人流转到德国，战后被追回；专题明确把作品来源判为“未查明”，若证实遭掠夺应归还合法权利人。画面未完成与来源研究未完成是两回事：前者属于绘画制作，后者需要交易文件。'},
    {title:'走到下一件作品',text:'同在 11 厅的《有水壶的静物》让我们比较塞尚如何处理人脸和器物；再走到 10b 厅看雷诺阿《都德夫人》。三件作品呈现不同的观看与证据问题。馆方 5 月专题和 10 月 12 日更新的逐件页都标本作在 11 厅，但未给具体墙面，数字图像点不是原作挂位。'}
  ],focus:{x:53,y:47,label:'脸部与未完成的边缘',note:'指出哪里已经塑出体积，哪里仍保留粗略笔触；不要从画法推断所有权。'}
};
window.ORSAY_MNR_HISTORY_NOTE={
  id:'puvisHistory1866MNR',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-20',
  artist:'皮埃尔·皮维·德·夏凡纳',title:'历史',original:'L’Histoire',year:'1866',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jsa1cr0kc1wumao.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/lhistoire-1067',
  source:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/lhistoire-1067',extraSourceLabel:'作品档案 ↗',
  question:'“历史”既是画中主题，也是这幅画经历过的事——两者怎样分开看？',
  short:'先找中央的书写动作、石碑和废墟，再看作品编号与来源记录；画面里的历史和物件的历史，需要不同的证据。',
  chapters:[
    {title:'画里没有一场明确的战役',text:'中央背对观众的年轻人物托起板面，右侧披衣人物低头与它相接；左边的石碑有文字，身后是植物和残存建筑。先沿几个人的手与目光找出画面的中心。这里并没有用一位可辨英雄或一个事件日期告诉你“发生了什么”；书写、石碑与遗迹共同提示记忆和记录。这是从图像与题名作出的寓意阅读，不宜凭姿势给每个人编出姓名或故事。'},
    {title:'让抽象观念成为一间房的装饰',text:'《历史》高271厘米，属于雕塑家兼作家克洛德·维尼翁1866年为巴黎宅邸委托的组画。狭长画幅把站立身体、石碑和树木连成竖向节奏；灰蓝与绿褐相近，人物没有像舞台聚光下那样突然跳出背景。试着比较它与同厅都德夫人的肖像：一幅让人形承载抽象主题，另一幅保留具体人物的面貌。尺寸与原用途提醒我们，博物馆中的独立画框不是它唯一的观看环境。'},
    {title:'再读画作自身的历史',text:'看见石碑上的文字，不能证明这件作品由谁合法持有。那需要另一类证据：馆方研究记载，维尼翁继承人于1942年自由出售这组画，战后作品归入MNR保管体系；《历史》编号MNR 973 A，馆方结论为来源已查明、未遭掠夺。都德夫人肖像在1941年出售前的所有权却仍未明。走过两处数字点后，分别回答“图像怎样让人相信历史”和“哪些档案支持流转结论”；同为MNR不代表同一个归属故事。'}
  ],focus:{x:57,y:45,label:'中央的板面与相接的手',note:'先沿手势与目光找书写动作，再回看左侧石碑；它们怎样让抽象的“历史”变得可见？'}
};
window.ORSAY_MNR_STEVENS_NOTE={
  id:'stevensHonfleur1891MNR',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-24',
  artist:'阿尔弗雷德·史蒂文斯',title:'翁弗勒尔海边的兄妹',original:'Frère et soeur devant la mer à Honfleur',year:'1891',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/syf1cr0kchmc4w0.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/frere-et-soeur-devant-la-mer-honfleur-21053',
  imageCredit:'图像：© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski；经馆方页面在线展示。',
  source:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/frere-et-soeur-devant-la-mer-honfleur-21053',extraSourceLabel:'作品档案 ↗',
  question:'认识画中两个孩子，是否就能知道这幅画曾属于谁？',
  short:'馆方认出画中兄妹，也记录了 1942—1943 年的交易；战前所有权仍未建立。10b 专题确认本作曾在厅内展示，作品页只标底层 10 厅；数字图像台不是实物墙位。',
  chapters:[
    {title:'先看画中能够确认的人',text:'画中是伯纳德与苏珊娜·史蒂文斯，画家兄弟阿瑟的孩子。沿苏珊娜的手臂看到伯纳德的肩，再看两人面对的海面和远处船影：近处人物很明确，远处景物却给视线留出空处。人物身份来自馆方档案，不能由此推出这幅画后来属于哪位收藏家。'},
    {title:'把两次拍卖与缺失的一段分开',text:'馆方记录此画在巴黎于 1939 年 6 月和 1942 年先后上拍。1942 年由慕尼黑商人欧根·布吕施维勒购得，1943 年转售给马丁·鲍曼管理的奥伯萨尔茨贝格收藏；战后返回法国。展厅专题把 MNR 963 的来源列为“未查明”，并未断言它已被证实遭掠夺。拍卖日期和战时买家是已知事实，战前所有权仍是需要研究的问题。'},
    {title:'再走向另一幅有名字的肖像',text:'回到雷诺阿《阿尔方斯·都德夫人》：那幅画也能认出画中人，却在 1941 年售往科隆之前缺少完整的所有权记录。两件作品各有不同的交易链，不能因为同属 MNR 就合并成一个故事。馆方 2026 年 5 月专题把史蒂文斯作品列入 10b，6 月更新的逐件页只写底层 10 厅；本数字点方向、间距与十月原作位置均待核。'}
  ],focus:{x:49,y:44,label:'苏珊娜的手、伯纳德的肩与远处海面',note:'先辨认画中已知的人，再到馆方档案查作品曾经的所有者；两种身份不可混淆。'}
};
window.ORSAY_MNR_MOUNTAIN_NOTE={
  id:'anonymousMountainMNR527',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-27',
  artist:'作者不详（曾归莫奈）',title:'山景',original:'Paysage de montagnes',year:'1875—1900',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/scu1cr0kc85loww.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/paysage-de-montagnes-75418',
  imageCredit:'图像：© RMN-Grand Palais (Musée d’Orsay) / Michel Urtado；经馆方页面在线展示。',
  source:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-05-13/ce-que-nous-raconte-le-dos-du-tableau-23',extraSourceLabel:'读画背研究 ↗',
  question:'画得像莫奈、签名也像，为什么馆方仍把作者写成“不详”？',
  short:'馆方 2026 年 5 月将 MNR 527 列入 10b 厅十三件作品；曾被当作莫奈，归属现已撤回。此处是数字图像点，十月是否仍在同一位置待核。',
  chapters:[
    {title:'从能看见的开始',text:'先看小幅山景的起伏轮廓、天空与地面怎样被短笔触分开。它曾因疑似“C. M.”的签名被视为莫奈风景习作；画面和两个字母可以提出归属问题，却不能单独证明作者。请把“看起来像”与“已证实是”分开。'},
    {title:'翻到背面，读一条会变化的标签',text:'馆方画背研究指出，作品在 1941 年由商人弗里德里希·韦尔茨购入，准备交给萨尔茨堡的博物馆。约在 1950 年代，背面标签已不再写莫奈，而改写“法国，十九世纪”；更晚的标签曾称它为伪作。标签记录的是不同时期的判断。馆方现在更谨慎地将作者列为匿名；不要把旧标签当作最终答案。'},
    {title:'作者不明与所有者不明是两道题',text:'这件作品编号 MNR 527，战前至 1941 年的来路仍未建立。馆方没有据此断言它已被证实遭掠夺；若查明曾遭掠夺，仍须归还合法权利人。请回看中央曾归塞尚的《圣维克多山》：两幅画都面临作者归属问题，但各自的交易链和来源研究结论并不相同。馆方只证明本作在 2026 年 5 月的 10b 厅专题中，数字站位与十月陈列未核。'}
  ],focus:{x:51,y:48,label:'山的轮廓、短笔触与签名疑点',note:'从画面提出归属问题，再到画背和来源档案寻找可核对的证据。'}
};
window.ORSAY_MNR_RODIN_NOTE={
  id:'rodinEternalSpring1884MNR',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-24',
  artist:'奥古斯特·罗丹；巴尔贝迪耶铸造厂',title:'永恒的春天',original:'Éternel printemps',year:'1884',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bzk1cr0kcecf0cg.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/eternel-printemps-7700',
  imageCredit:'图像：© Musée d’Orsay, dist. RMN-Grand Palais / DR；经馆方页面在线展示。',
  source:'https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees',
  extraSource:'https://www.musee-orsay.fr/fr/oeuvres/eternel-printemps-7700',extraSourceLabel:'作品档案 ↗',
  question:'一件能从四周观看的雕塑，它的“原作”与来路该怎样追问？',
  short:'馆方 2026 年 5 月把这件青铜像列为 10b 厅唯一雕塑；10 月作品页标底层 10 厅，未给展柜位置。这里是可绕行的数字图像台。',
  chapters:[
    {title:'绕一圈，再看身体怎样相连',text:'这件高约 40 厘米的青铜群像让两个人体在拥抱中彼此转向。先从人物的手臂、肩和腿寻找连续的曲线，再设想换一侧观看：雕塑不像挂在墙上的画，正面图像只是多个视角之一。Demo 只有馆方的一张作品照片，不能代替实物的四周观看。'},
    {title:'“罗丹制作”还有哪些环节',text:'馆方档案同时列罗丹为作者、巴尔博迪耶为铸造者。这件作品所属的题材受到欢迎，并于 1898 年签订铸造出版合同；本尊不是只靠一句“罗丹原作”就能讲清楚的唯一版本。辨认作者、材质、铸造与具体这一件的编号，才能讨论它如何被制作、复制和流通。'},
    {title:'从青铜回到来源档案',text:'本件编号 RFR 28。馆方记录它在 1940 年由铸造商欧仁·吕迪耶售给商人弗里德里希·韦尔茨，战后追回；1949—2026 年寄存罗丹博物馆，2026 年归还奥赛的 MNR 厅展示。专题仍把更早的所有权列为未查明，不能因有一段交易记录就宣布全部来源已经清楚。再看厅内画作：不同媒介都需要把画面或造型与交易证据分开阅读。'}
  ],focus:{x:48,y:52,label:'交缠的身体与青铜表面',note:'先沿一人的肩臂找到另一人的身体，再想象换一个角度，哪条线会改变？'}
};
window.ORSAY_MNR_CENTER_NOTES={
  front:{
    id:'mnrSainteVictoireFront',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-20',
    artist:'作者待定（曾归塞尚）',title:'圣维克多山 · 正面',original:'La Montagne Sainte-Victoire',year:'年代待定',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/bpg1cna1ozrgj6o.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/la-montagne-sainte-victoire-16590',
    source:'https://www.musee-orsay.fr/fr/magazine/2026-05-12/ce-que-nous-raconte-le-dos-du-tableau-13',
    extraSource:'https://www.musee-orsay.fr/fr/oeuvres/la-montagne-sainte-victoire-16590',extraSourceLabel:'作品档案 ↗',
    question:'如果只看画面，我们能判断它是谁画的、又属于谁吗？',
    short:'馆方 2026 年 5 月记录这件作品在 10b 厅中央，可从正反两面观看。先辨认山与树，再绕到画背读标签；Demo 中展架坐标仅为示意。',
    chapters:[
      {title:'先看画面，再保留疑问',text:'画面中的山来自塞尚经常处理的圣维克多山主题。但“像塞尚”并不能完成作者认定：馆方作品档案目前把作者列为匿名、曾归塞尚；2026 年专题文章说新的研究使真迹可能性重新进入讨论。两条资料表明归属仍在研究，不能直接把这幅画署成塞尚。'},
      {title:'画背能补上时间线',text:'馆方记载，这幅画曾在乔治·维奥收藏中，1942 年售出，经安德烈·舍勒转给德国商人希尔德布兰德·古利特，战后回到法国。绕到展架另一侧，画背标签会显示 1930 年展览和后来的管理痕迹；它们是可核对的物证，不等于单凭一张标签便能解决作者问题。'},
      {title:'站位也是策展的一部分',text:'馆方 2026 年 5 月文章明确说原作置于 10b 厅中央，参观者可看正反两面。正面引你看图像和风格，背面迫使你读交易、展览与保管记录。当前作品页只写“底层 10 厅”，未确认 10 月仍在同一中心位置；像素展架的尺寸、朝向和绕行距离不是实测。'}
    ],focus:{x:50,y:48,label:'山体、树与画面边缘',note:'先说出你能看见的形状，再把“谁画的”留给作品档案和研究证据。'}
  },
  back:{
    id:'mnrSainteVictoireBack',room:'10b',readerOnly:true,locationScope:'groundMNR',checkedAt:'2026-10-20',
    artist:'馆方所摄作品背面',title:'圣维克多山 · 画背标签',original:'La Montagne Sainte-Victoire · revers',year:'1930—1950 年代的记录',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/obu1cna25h8yuw0.jpg',imagePage:'https://www.musee-orsay.fr/fr/magazine/2026-05-12/ce-que-nous-raconte-le-dos-du-tableau-13',
    source:'https://www.musee-orsay.fr/fr/magazine/2026-05-12/ce-que-nous-raconte-le-dos-du-tableau-13',
    extraSource:'https://www.musee-orsay.fr/fr/oeuvres/la-montagne-sainte-victoire-16590',extraSourceLabel:'作品档案 ↗',
    question:'一张旧标签能告诉我们什么，又不能告诉我们什么？',
    short:'绕到同一示意展架背面再打开这张馆方照片。沿着标签看 1930 年展览、1942 年交易和战后保管，但不要把“伪作”旧注记当作最终研究结论。',
    chapters:[
      {title:'一张 1930 年的展览标签',text:'馆方辨认出的画背标签，证明这件作品曾进入 1930 年皮加勒剧院画廊的塞尚展，并且当时已属维奥收藏。它把作品放进一个可核对的时间点；标签不能独自证明画家是谁，也不能推断后来每一次转手。'},
      {title:'“伪作”也是历史记录',text:'另一张保管标签上，塞尚名字旁后来添了“伪作”字样。馆方解释，战后保管者曾如此判断；2026 年专题又提到新的研究让真迹可能性重新被讨论。阅读画背时，要分清“当时有人怎样登记”和“现在证据支持到什么程度”。'},
      {title:'回到正面，再看整个厅',text:'馆方确认 2026 年 5 月参观者能在 10b 厅中央看到这件画的两面。你在 Demo 里绕过一个示意展架，才从风格判断走到来源研究。馆方专题认定这件 MNR 528 的来源链已查明、未遭掠夺；这不能套用给旁边的都德夫人肖像。10 月具体展位仍需现场复核。'}
    ],focus:{x:52,y:45,label:'旧标签上的时间与注记',note:'分别找出能证明展出经历的文字，和只反映当年鉴定意见的文字。'}
  }
};
for(const note of Object.values(window.ORSAY_MNR_CENTER_NOTES))note.imageCredit='图像：奥赛馆方档案；展架和绕行距离为 Demo 示意。';
for(const note of Object.values(window.ORSAY_LILLE2_NOTES))note.imagePage=note.source;
window.ORSAY_ROOM10_SECOND_NOTE={
  id:'morisotCradle1872',room:'10a',readerOnly:true,locationScope:'groundRoom10Range',checkedAt:'2026-10-20',
  artist:'贝尔特·莫里索',title:'摇篮',original:'Le Berceau',year:'1872',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nua1butn1rhvqps.jpg',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-berceau-1132',
  imageCredit:'作品图像：© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；作品与厅号据奥赛馆方档案。',
  source:'https://www.musee-orsay.fr/fr/oeuvres/le-berceau-1132',
  question:'如果把“母子”先当成一种画面结构，你会看到什么？',
  short:'馆方只标底层 10 厅，未区分 10a／10b；本点是范围级数字导览。画中人是画家的姐姐埃德玛与外甥女布朗什。',
  chapters:[
    {title:'先沿两条手臂看',text:'先看埃德玛弯起的左臂，再找婴儿弯起的手臂。馆方指出，母亲的目光、两人的姿势与后方帘子的走势形成一条斜向联系。试着遮住标题，只凭这些线条说出画中两人怎样被连在一起。'},
    {title:'纱帘也是一道观看边界',text:'埃德玛拉起摇篮的纱帘，让观众不能毫无阻隔地靠近孩子。亲密感并不只来自画中人的身份，也来自画家安排我们观看的距离。1874 年莫里索把本作带到第一届印象派展；当时它并未获得广泛注意。绘画的意义不等于当年的声量。'},
    {title:'带着问题去看卡萨特',text:'从底层 10 厅范围走到塞纳侧临展区，再看卡萨特的《绿背景上的母与子》。卡萨特的策展解读提醒：她画中的“母亲”常是保姆，两位模特也未必有亲属关系。莫里索这幅画的亲属身份有馆方档案支持；卡萨特作品的标题却不能自动成为亲属证明。比较两画的手臂、目光和留给观众的距离。'}
  ],focus:{x:53,y:47,label:'两条弯起的手臂与纱帘',note:'先沿母亲的手臂看向孩子，再看纱帘怎样改变你与孩子的距离。'}
};

;
// orsay-seine-notes.js
// Room numbers are verified against Musée d'Orsay artwork records; the digital markers are not wall placements.
window.ORSAY_SEINE_NOTES={
  'seine1':{
    id:'weigeleChauchard1903',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-10-19',
    artist:'亨利·魏格勒',title:'阿尔弗雷德·肖沙尔胸像',original:'Hippolyte-Alfred Chauchard',year:'约 1903',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/vmt1cm7rfvzifs0.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/hippolyte-alfred-chauchard-16029',
    question:'为什么在一条展示艺术的画廊里，还值得认识一位收藏者的面孔？',short:'馆方只确认作品位于“塞纳画廊”，未细分 1／2；这里是画廊主题数字导览。先看胸像的服饰、勋章与神态。',
    chapters:[
      {title:'从面孔读到身份',text:'这是一尊约 1903 年制作的大理石胸像，高约 83 厘米。衣饰与勋章让人物不仅作为一个“长相”出现，也以社会身份面对观众。先辨认哪些细节来自雕塑家的选择，再问：它希望后来的人怎样记住肖沙尔？'},
      {title:'肖像也是收藏史的入口',text:'馆方档案记载，胸像原属肖沙尔收藏，他去世后由遗赠进入国家收藏。观看此作时可以把目光从人物转向画廊：一批作品能进入博物馆，背后有收藏、捐赠和展示的历史。作品页仅写底层“Galerie Seine”，不能据此把胸像固定到画廊 1 的某个底座。'},
      {title:'隔着画廊比较两种肖像',text:'继续步行到塞纳画廊另一段，阅读卡罗吕斯－迪朗《戴手套的女士》数字导览。胸像突出收藏者的公共身份，画作则让一个脱手套的瞬间进入正式肖像。比较的是两种塑造人物的方法；两件作品在馆内的实际相对位置仍未知。'}
    ],focus:{x:51,y:49,label:'面部、衣领与勋章',note:'从面部往下看：衣饰和勋章怎样改变你对这个人的判断？'}
  },
  'seine2':{
    id:'carolusGlove1869',room:'seine2',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-10-19',
    artist:'卡罗吕斯－迪朗',title:'戴手套的女士',original:'La Dame au gant',year:'1869',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/txe1bvc14yli90g.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-dame-au-gant-113',
    question:'一幅正式的全身肖像，为什么要让一只手套落在地上？',short:'馆方只确认作品位于“塞纳画廊”，未细分 1／2；这里是画廊主题数字导览。先找脸、双手与地上的手套。',
    chapters:[
      {title:'庄重姿势里的瞬间动作',text:'画中人是艺术家的年轻妻子，几乎以真人大小站在画布前。背景、衣裙主要由灰黑色组成；面部、双手和手套因此更显眼。馆方特别指出，她正在脱下一只手套，另一只落在地上。这个动作让正式肖像像被截取了一个短暂时刻。'},
      {title:'画家怎样分配注意力',text:'先从脸往手移动，再找落地的手套及附近红色签名。大面积暗色衣裙没有填满故事，反而把视线集中到几个明亮细节。奥赛将这种克制的构图与大卫、安格尔的肖像传统联系，同时指出瞬间动作带来的现代感。传统与现代在同一画面中并存。'},
      {title:'成功与争论同时发生',text:'作品在 1869 年沙龙获得奖章，馆方也记录左拉把画家看作马奈的追随者。这提醒我们，沙龙认可与现代绘画的讨论并非总是两条互不相交的线。回想另一段画廊中肖沙尔的胸像：谁的肖像更强调地位，谁更强调正在发生的动作？这里的数字导览不表示画作悬挂在画廊 2 的某面墙。'}
    ],focus:{x:57,y:70,label:'双手与落地的手套',note:'放大寻找落地的手套，再沿双手回到面孔：一个细节如何改变整幅肖像的时间感？'}
  },
  '14':{
    id:'manetZola',room:'14',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'爱德华·马奈',title:'埃米尔·左拉',original:'Emile Zola',year:'1868',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fjx1butt4y3m7ls.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/emile-zola-713',extraSource:'https://www.musee-orsay.fr/fr/ressources/parcours-zola-et-les-peintres-67',extraSourceLabel:'馆方“左拉与画家”专题路线 ↗',
    question:'马奈为什么把一位作家的肖像布置成一间充满图像和文字的房间？',short:'从左拉手里的书走到桌上的蓝色小册子，再抬头找墙上的《奥林匹亚》复制图。',
    chapters:[
      {title:'先读这间被布置的房间',text:'左拉坐着，手持一本书；桌上有墨水瓶、笔和蓝色小册子。先顺着他的手移动到桌面，再抬头找墙上的小画、版画和左侧的屏风。奥赛说明，马奈是在自己位于居约街的画室安排写生肖像，并用这些物件重构左拉的职业与兴趣。因此画里的书桌不能直接当作左拉真实工作室的现场记录；它是画家主动编排的肖像语言。'},
      {title:'蓝色小册子与被争论的《奥林匹亚》',text:'馆方记载，左拉在 1866 年撰文支持受到批评的马奈，1867 年又为马奈在世界博览会外自办的展览辩护；文章后来印成蓝色封面的小册子。画中小册子放在显眼的桌面上，墙上则有《奥林匹亚》的复制图——这幅作品曾在 1865 年沙龙引发争议，却被左拉高度评价。走到同厅《奥林匹亚》的数字导览，再回来看这张小复制图：一件作品如何通过评论、展览和复制图进入公共讨论？'},
      {title:'同盟会变化，肖像留下的是一个时刻',text:'《奥林匹亚》复制图后方是取自委拉斯开兹《酒神》的版画，旁边有歌川国明二世的日本相扑版画，左侧立着日本屏风。馆方把它们联系到两人关注的西班牙艺术及日本图像对西方绘画的影响。它们被放进 1868 年的肖像，但不能把这个时刻延长成一生不变的立场：馆方“左拉与画家”专题梳理，左拉后来对印象派的技法越来越不满，转而欣赏包括博纳在内较为克制的画家。沿真实通路走到 9 厅看博纳《帕斯卡夫人》，问两位画家怎样处理人物与物件；这幅画作于 1874 年，不能当作左拉后来转向的直接证据。若继续到五层 46 厅，还可比较左拉影戏剪影与油画的不同媒介；剪影只确认在 46／47 厅范围。'}
    ],focus:{x:37,y:65,label:'蓝色小册子与书桌',note:'找到蓝色封面，试着辨认它与左拉的手、视线相距多远。'}
  },
  '18':{
    id:'morisotButterflies',room:'18',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
    artist:'贝尔特·莫里索',title:'捉蝴蝶',original:'Chasse aux papillons',year:'1874',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/fpp1bwfs20sibj4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/chasse-aux-papillons-309',extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/berthe-morisot-1841-1895',extraSourceLabel:'馆方莫里索专题 ↗',
    question:'一场轻微的户外活动，怎样让我们感到光与空气正在变？',short:'先找人物和捕蝶网，再看树影、衣服与草地的笔触。',
    chapters:[
      {title:'先在画里追逐，而不是找结局',text:'先找捕蝶网，再顺着挥网的方向看草地与旁边的人物。你会从一个动作移到另一个位置，却看不到蝴蝶是否被捉住。画面把日常游戏变成“下一秒会怎样”的观看过程，而不是替你讲完一个故事。试着在不放大的尺寸下看一次：奥赛登记的画心只有 46×56 厘米，小画幅中的人物与植物需要靠有限的笔触同时成立。'},
      {title:'人物与草地的边缘怎样相接',text:'靠近看衣服、手臂与草地相遇的地方，再退后看整片花园。部分轮廓足够清楚，让你认出动作；部分又像融进光和植被。奥赛莫里索专题把“户外的人物”视为她反复探索的问题，也指出她常以简练、带书写感的笔触抓住变化的光。这样的画法不是没有把细节画完，而是在决定哪些细节能留给观众的眼睛补足。'},
      {title:'一幅户外画与一位画家的选择',text:'馆方登记本作作于 1874 年，并在底层 18 厅。奥赛专题指出，莫里索那年不顾马奈等朋友的反对，参加后来被称为首届印象派展的团体展；但馆方本作档案没有证明《捉蝴蝶》就在那次展览中，不能把创作年份当作展出记录。她描绘的是自己能够进入的花园与户外活动，同时把现代人物放进光线中实验。走到同厅马奈《持扇的贝尔特·莫里索》，比较她作为画中人和作为作者时，谁决定画面的动作与边缘。'}
    ],focus:{x:55,y:48,label:'捕蝶网与草地笔触',note:'沿捕蝶网的方向看去：哪一片草地或树影让你感到动作还会继续？'}
  }
};
for(const note of Object.values(window.ORSAY_SEINE_NOTES))note.imagePage=note.source;
// The museum records name Galerie Seine, not segment 1 or a wall position.
// These walkable image points are a digital study of Chauchard's landscape collection.
window.ORSAY_SEINE_WALL_STUDIES=[
  [{id:'corotCatalpa1869',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-11-09',artist:'卡米耶·柯罗',title:'梓树，维尔达夫赖的回忆',original:'Le Catalpa, souvenirs de Ville-d’Avray',year:'1869',imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mxx1bxh7foshhls.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-catalpa-souvenirs-de-ville-davray-880',imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Michel Urtado',question:'画名里的“回忆”，怎样改变我们观看一片树林的方式？',short:'馆方确认这幅肖沙尔遗赠作品属于塞纳画廊；画廊 1 的分段、顺序和墙位未核。先从树干看向周围的天空与人物。',chapters:[{title:'从树走进画面',text:'先找到画面中最明确的树，再沿树冠和地面寻找小人物。人物没有占据画面中心，却让树木的尺度更容易被感知。试着比较：先看人和先看树，会不会觉得这片风景的主角不同？'},{title:'“回忆”不是现场测绘',text:'馆方登记画作完成于 1869 年，题名将地点与“回忆”连在一起。这里能讨论的是画家怎样选择树、人物和光线，把景色组织成可回望的经验；不能凭画面认定某一棵树在现实中的准确位置。作品后来经肖沙尔遗赠进入国家收藏，今天的馆藏位置只写“Galerie Seine”，不提供这面墙的挂位。'},{title:'把风景放回展览与收藏',text:'馆方资料记载，这件作品曾参加 1869 年沙龙，之后进入肖沙尔收藏，再通过遗赠进入国家收藏。同一幅景色在沙龙、私人收藏与公共博物馆中面对过不同观众。今天我们能在画廊里比较它与别的风景，但画面里那棵树并不会告诉我们作品曾挂在哪一面墙。'}],focus:{x:52,y:46,label:'树冠、地面与小人物',note:'从树冠往下找人，再退后看人和树的尺度差。'}},775,92,190,129],
  [{id:'dupreOak1860',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-11-09',artist:'朱尔·迪普雷',title:'橡树',original:'Le Chêne',year:'约 1860—1870',imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gxg1bvca0a5qk80.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/le-chene-16983',imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',question:'只画一棵树，为什么仍然可以是一幅完整的风景？',short:'馆方确认作品属于塞纳画廊和肖沙尔遗赠；此处数字图像的分段与墙位未核。先看树干和枝条的形状。',chapters:[{title:'把树看成一个有结构的生命',text:'迪普雷让橡树几乎占满画面。顺着树干向上看，枝条怎样分开，树冠又怎样遮住天空？奥赛的作品解读强调，他与画家泰奥多尔·卢梭都着迷于树木的形态，试图像研究身体一样研究它的结构。'},{title:'笔触与光线给树以性格',text:'馆方特别指出这幅画粗糙的笔触。靠近看树叶与枝干交界，再退后看树冠如何成为一整块深色。细部不只是植物学记录；色彩、阴影和材质共同让一棵树足以承担整幅画的情绪。继续看卢梭的池塘，可以比较两人怎样用树组织景深。'},{title:'同一片森林，两位画家的问题',text:'奥赛将迪普雷与卢梭在枫丹白露林的绘画经验联系起来，同时说明两人曾是好友。把《橡树》和卢梭的《池塘》放在脑中比较：前者让树成为独立主角，后者让天气、水和树互相改变。这个比较来自作品与馆方解读，并不意味着两幅原作现实中并排悬挂，也不说明画廊的真实观看顺序。'}],focus:{x:51,y:54,label:'树干与向外伸展的枝条',note:'沿树干向上追踪枝条，再退后看树冠如何占据整幅画。'}},1050,94,170,130],
  [{id:'milletLittleShepherdess',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-11-09',artist:'让-弗朗索瓦·米勒',title:'小牧羊女',original:'La Petite Bergère',year:'年代未定',imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/cfc1butpjrls3ts.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-petite-bergere-337',imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Michel Urtado',question:'一位牧羊女如何让风景变成关于劳动的画？',short:'馆方确认此作为肖沙尔遗赠、位于塞纳画廊；画廊 1 的具体挂位未核。先看人物和羊群各占多少空间。',chapters:[{title:'人物并未离开环境',text:'牧羊女站在近处，羊群在她身后。看她身体的方向，再看羊群和树林怎样延伸到远处。即便画幅不大，人物、动物和土地也不是三件分开的东西：她的工作让这些部分发生关系。'},{title:'尺度与观看距离',text:'奥赛登记的画心约 32.5 × 25 厘米。数字图像被放大后，衣褶和树叶更容易看清，却也容易让人忘记原作是一幅小画。退后一步，想想画家如何在有限面积里保留人物的存在感。馆方未给精确作年，也未公开这件作品在塞纳画廊的墙位。'},{title:'一幅肖沙尔收藏中的乡村生活',text:'馆方档案把这件作品列为肖沙尔遗赠，并标注底层塞纳画廊。与同一画廊目录中的树木和池塘相比，米勒让一个正在看管羊群的人进入风景。先问自己：如果拿掉羊群，这个姿态还会有同样的含义吗？把人物当作工作者观看，比仅把她当成画面中的乡村点缀更能打开作品。'}],focus:{x:54,y:53,label:'人物、羊群与树林',note:'先看人物，再沿她身后的羊群进入风景。'}},1310,88,101,132],
  [{id:'rousseauStormPond1865',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-11-09',artist:'泰奥多尔·卢梭',title:'池塘：暴风雨的天空',original:'La Mare : ciel orageux',year:'1865',imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/jix1bxhi2hf8yv4.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-mare-ciel-orageux-10901',imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Mathieu Rabeau',question:'天空与水面怎样让一处池塘变得不安定？',short:'馆方确认此画位于塞纳画廊并来自肖沙尔遗赠；数字位置并非已核挂位。先比较云与水面的亮度。',chapters:[{title:'从天空落到水面',text:'看最亮的云在哪里，再沿着亮处向下寻找池塘。树和地面较暗，水面因此像是把天空的变化带进风景内部。试着遮住上半部：只看下半部时，你还能感觉到“暴风雨”吗？'},{title:'一幅很小的天气画',text:'奥赛登记的画心约 22.6 × 31.2 厘米，材料是木板油画。画幅很小，却同时给天空、水面和树安排了位置。比较旁边迪普雷的《橡树》：一幅让树占主导，另一幅让天气改变我们对树的感受。馆方只标塞纳画廊，未标明两画相邻。'},{title:'天气不是背景布',text:'馆方给出的题名直接写出暴风雨天空，但画家没有把天气限制在云层里。水面的亮暗、树木的轮廓和前景的土色共同制造将要变化的感觉。把《池塘》与迪普雷的《橡树》比较时，先说出你实际看到的色块，再讨论哪幅画让你更留意树，哪幅画让你更留意空气，以及这两种观察如何改变你的步行节奏。'}],focus:{x:55,y:45,label:'云层与池塘的反光',note:'先看天空最亮的部分，再看池塘是否回应了它。'}},1600,103,145,103],
  [{id:'diazWoodlandRoad1865',room:'seine1',readerOnly:true,locationScope:'seineGallery',checkedAt:'2026-11-09',artist:'纳西斯·迪亚兹·德拉佩尼亚',title:'林间道路',original:'La Route sous bois',year:'约 1865—1870',imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/huy1bxbcfry470g.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-route-sous-bois-20531',imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',question:'一条小路怎样让你想继续往画里走？',short:'馆方确认作品属于塞纳画廊和肖沙尔遗赠；这里的分段、顺序与墙位是数字演示。先找林中最亮的开口。',chapters:[{title:'让眼睛自己找到路',text:'树木占据画面大部分，路则从暗处通向较亮的深处。先不看画名，试着用眼睛穿过树林；哪一处光线最先告诉你可以往前？这条观看路线由明暗关系组织，不需要画家画出清楚的路标。'},{title:'把风景当作一次行走',text:'馆方登记它是一幅约 24.5 × 32 厘米的木板油画。数字屏幕把小画放大后，树林显得更宽阔；回到原作尺寸，路的深度是画家在很小的平面里制造的。与柯罗的《梓树》相比，前者让人站在林中向前看，后者让我们从树与人物的关系看一片开阔地。这是观看方法的比较，并非真实挂画路线。'},{title:'和画廊中的另一种树相遇',text:'从这幅画走回迪普雷的《橡树》数字图像：两幅都画树，观看的方向却不同。迪普雷让你停在树前辨认结构，迪亚兹让你沿路进入暗林与亮处。这里串起的是两种观看问题；馆方逐件页只确认它们属于塞纳画廊，无法证明沿这条墙走就会按演示顺序见到原作。'}],focus:{x:57,y:52,label:'林中的亮处与小路',note:'从近处的暗色走向远处亮处，看看眼睛会沿哪条路前进。'}},2420,99,157,114]
];
for(const [note] of window.ORSAY_SEINE_WALL_STUDIES)note.imagePage=note.source;
window.ORSAY_ROOM14_OLYMPIA={
  id:'manetOlympia1863',room:'14',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',
  artist:'爱德华·马奈',title:'奥林匹亚',original:'Olympia',year:'1863',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/egp1butt4l7b0u8.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/olympia-712',source:'https://www.musee-orsay.fr/fr/oeuvres/olympia-712',
  extraSource:'https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2021-07/DP_le_modele_noir_de_gericault_a_matisse.pdf',extraSourceLabel:'馆方对模特洛尔的研究 ↗',
  imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt',
  question:'这幅裸体画怎样让观看者意识到：自己也正在被看？',
  short:'先沿奥林匹亚的目光看向画外，再找花束、送花人洛尔和黑猫：这幅画让谁成为主角，又让谁被忽略？',
  chapters:[
    {title:'从一个目光读出整个场景',text:'先看奥林匹亚的眼睛：她没有回避画外的人。再沿着她按住身体的手、床边的花束、送花人和黑猫走一遍。我们看到的不是没有时间地点的“美的身体”，而像是有人刚送来花的瞬间。馆方把她的直视和当代身份视为作品冲击力的一部分；但花是谁送的，画面没有亲自告诉我们。'},
    {title:'旧画的姿势，新的绘画规则',text:'奥赛指出，马奈借用了提香《乌尔比诺的维纳斯》等裸体画传统，却让人物成为十九世纪巴黎的奥林匹亚。画于 1863 年的作品在 1865 年沙龙引起争论；被挑战的不仅是题材，还有把身体理想化的画法。放大看亮色肌肤与深色背景的交界：边缘和色块为何比柔和的明暗过渡更显眼？传统构图仍在，但它已无法替画中的现实人物提供神话借口。'},
    {title:'谁被写进美术史',text:'把目光从床上的人移到拿花束的女性。奥赛“黑色模特”研究确认，替她入画的模特名叫洛尔；她的名字长期很少出现在这幅画的论述中。再走向 14 厅《埃米尔·左拉》，寻找桌上的蓝色小册子：左拉为马奈辩护的文字得以留下，而洛尔的故事要靠后来重新查证。两幅作品均有馆方厅号，Demo 的相对墙位和步行距离仍是示意。'}
  ],focus:{x:48,y:32,label:'奥林匹亚直视画外的目光',note:'找到她的眼睛与手的位置：画面怎样把你的观看变成其中的一部分？'}
};
window.ORSAY_ROOM18_DEJEUNER={
  id:'manetDejeuner1863',room:'18',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-20',
  artist:'爱德华·马奈',title:'草地上的午餐',original:'Le Déjeuner sur l’herbe',year:'1863',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/hwu1butuy12ezr4.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-904',source:'https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-904',
  extraSource:'https://www.musee-orsay.fr/en/node/303463',extraSourceLabel:'馆方关于维克托丽娜的解读 ↗',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Benoît Touchard / Mathieu Rabeau',
  question:'为什么同样是草地上的人物，这幅画在当年会成为争论的中心？',
  short:'先看前景人物的衣着与目光，再看远处人物的大小：题材和画法怎样一起改变了“正常”的观看？',
  chapters:[
    {title:'谁在看，谁像没看见',text:'前景的女性直视画外，旁边两位穿着当代服装的男子似乎仍在交谈；远处还有一位俯身入水的人。沿目光、衣服和散落的物品读画，试着描述这种局面何以令人不安。奥赛确认前景模特是维克托丽娜·默朗，她也是画家。画中的裸身者不是一位可以简单归入神话的匿名女神。'},
    {title:'引用古典，为什么仍被拒绝',text:'馆方追溯了两个来源：当时归于乔尔乔内、如今认为出自提香的《田园合奏》，以及马尔坎托尼奥·雷蒙迪根据拉斐尔《帕里斯的裁判》制作的版画。马奈借用群像的排列，却把裸体女性放到当代衣着的男子中间，没有神话或寓意为她解释身份。这幅画以《浴》之名被 1863 年沙龙评审拒绝，随后在落选者沙龙展出。它的问题不是画家“不懂传统”，而是传统被挪来处理当代生活。'},
    {title:'走近那片不稳定的树林',text:'再看前景与远处人物的大小关系，试着在脑中量出彼此距离。奥赛指出，树林背景没有把透视和纵深交代得稳妥；明暗也不是柔和渐变，而是突出的亮暗块面。因此争论同时指向题材和画法。走到同在 18 厅的莫里索《捉蝴蝶》，比较她怎样用松动边缘传达户外光线；再步行到 14 厅看《奥林匹亚》，寻找马奈在另一幅画中如何让人物目光与平坦色块再次成为焦点。'}
  ],focus:{x:48,y:37,label:'前景人物的眼神与空间',note:'从直视画外的眼睛移向远处人物：你能找到空间比例令人迟疑的地方吗？'}
};
window.ORSAY_ROOM18_MANET_MORISOT={
  id:'manetMorisotFan1872',room:'18',readerOnly:true,locationScope:'groundRoom',checkedAt:'2026-10-27',
  artist:'爱德华·马奈',title:'持扇的贝尔特·莫里索',original:'Berthe Morisot à l’éventail',year:'1872',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/cwv1buwyfwhdg2o.jpg',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/berthe-morisot-leventail-991',source:'https://www.musee-orsay.fr/fr/oeuvres/berthe-morisot-leventail-991',extraSource:'https://www.musee-orsay.fr/fr/magazine/2025-03-07/berthe-morisot-modele-dedouard-manet',extraSourceLabel:'馆方马奈与莫里索专题 ↗',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  question:'当一位画家成为另一位画家的模特，我们怎样同时看见肖像和她自己的创作？',
  short:'先看扇子、面部与大片深色，再记住：画中的莫里索也是一位画家。',
  chapters:[
    {title:'扇子把肖像变成一场遮挡',text:'先看扇子覆盖了面部的哪一部分，再看露出的眼睛如何仍把注意力拉回她。深色衣饰与背景靠在一起，脸和扇子的边缘因此更醒目。这不是凭画面猜测莫里索的心情，而是观察马奈怎样控制我们能看见多少。奥赛登记画心约 60×45 厘米；放大阅读有助于看笔触，但不能把数字图像误认成真人大小的肖像。'},
    {title:'她在这里是模特，也早已是画家',text:'作品档案确认马奈在 1872 年画了这幅《持扇的贝尔特·莫里索》。奥赛专题指出，莫里索与妹妹埃德玛早在 1864 年已参加官方沙龙，家中也有绘画工作室。于是，画中人不是等马奈画像才进入艺术史的“缪斯”。这张肖像记录马奈的选择，却不能替她自己的作品发言；人物身份要从她的职业和创作中继续寻找。'},
    {title:'走到她的作品，重新分配目光',text:'馆方记述马奈曾多次以莫里索为模特；两人的艺术交往也持续到她 1874 年投身印象派团体展之后。走到同厅莫里索自己所画的《捉蝴蝶》：那里由她决定人物如何进入户外光线，边缘何时清晰、何时松开。比较时不要把两画编成一个生活场景，也不要由肖像猜她对马奈的感情。作品页只证实两件作品的厅号；数字图像台的相对方向与步行距离均是学习路径。'}
  ],focus:{x:51,y:43,label:'扇子与面部',note:'扇子遮住了多少面容？再看深色衣服和背景怎样把视线送回她的脸。'}
};

// The aval-to-I pairing combines the visitor map's room 7 entrance with a construction-period document; it is an inference.
window.ORSAY_CASSATT_EXHIBITION_GUIDE={
  id:'cassattMother1897',room:'临展 I · 下游区配准推定',readerOnly:true,locationScope:'temporaryExhibition',checkedAt:'2026-10-20',validThrough:'2027-01-31',endOfExhibition:true,
  artist:'玛丽·卡萨特',title:'绿背景上的母与子',original:'Mère et enfant sur fond vert',year:'1897',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/yia1butoaftay9s.jpg',
  imageCredit:'© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski',
  source:'https://www.musee-orsay.fr/fr/oeuvres/mere-et-enfant-sur-fond-vert-18195',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/mere-et-enfant-sur-fond-vert-18195',
  extraSource:'https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/mary-cassatt-lindependante',extraSourceLabel:'策展解读 ↗',
  question:'一幅看似熟悉的母子像，如何同时谈亲密、绘画技法和艺术家的独立？',
  short:'馆方把作品标在临展“下游区”；由 7 厅入口资料推定这里是临展 I，编号配准和墙位仍待现场确认。先观察两人的靠近，再看粉彩痕迹。',
  chapters:[
    {title:'先看亲密如何被画出来',text:'画面让两个人贴得很近，孩子被手臂环住。馆方说明，这幅粉彩因为人物之间的亲昵而很快被叫作“母与子”；这个后来沿用的名字，不等于我们已核实两位模特的真实亲属关系。先停在脸和手臂，再问画面如何让你感到被照料。'},
    {title:'粉彩可以是线，也可以像肌肤',text:'奥赛作品档案指出，卡萨特会让尖锐的粉彩线条保留在画面上，也会把颜色处理得平滑、柔软。观察轮廓与肤色，试着分辨哪一处强调画笔的动作，哪一处让人感到皮肤的温度。她借一个日常题材继续探索色彩、触感与人物关系，而不只是记录温馨场面。'},
    {title:'把“母性”放回美术史与她的选择',text:'馆方将卡萨特的母子画与欧洲绘画中的“圣母子”传统联系起来：古老题材被放进十九世纪的日常生活。1897 年，卡萨特主动把这件作品赠给法国国家收藏；馆方展览又以“独立”重新理解她如何选择题材、媒介与展示机会。她不仅是德加的友人，也以自己的作品和与美国收藏家的联系塑造了印象派的传播。走回底层 13 厅看德加的家庭肖像：亲密的人在画面中一定显得亲近吗？'}
  ],
  focus:{x:50,y:52,label:'手臂、脸与粉彩的不同边缘',note:'沿手臂找到孩子的脸，再放大看柔和色面与可见线条怎样交替。'}
};
window.ORSAY_CASSATT_BANJO_GUIDE={
  id:'cassattBanjo1894',room:'临展 I · 下游区配准推定',readerOnly:true,locationScope:'temporaryExhibition',checkedAt:'2026-10-20',validThrough:'2027-01-31',
  artist:'玛丽·卡萨特',title:'弹班卓琴的少女',original:'Jeune fille au banjo',year:'1894',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/acl1cxd3wmmkr8g.jpg',imageCredit:'© Musée d’Orsay, dist. GrandPalaisRmn',
  source:'https://www.musee-orsay.fr/fr/oeuvres/jeune-fille-au-banjo-288802',imagePage:'https://www.musee-orsay.fr/fr/oeuvres/jeune-fille-au-banjo-288802',
  extraSource:'https://www.musee-orsay.fr/fr/magazine/2026-10-05/acquisition-exceptionnelle-jeune-fille-au-banjo-de-mary-cassatt',extraSourceLabel:'馆方入藏研究 ↗',
  question:'一位弹琴少女，为什么能让我们看见卡萨特作品中不止“母与子”的另一条线？',
  short:'馆方将这件新购粉彩定位于底层临展“下游区”；现推定对应临展 I，墙位未核。先留意少女和乐器，再想她在做什么。',
  chapters:[
    {title:'从人物的动作开始',text:'先看乐器与少女的双手：画面让她成为正在演奏的人。我们可以从这个动作进入作品，而不是先把她归入“年轻女性肖像”。再看粉彩留下的色痕，想想这种媒介怎样把动作和人物的存在感带到纸面。'},
    {title:'从一张粉彩追到失落的壁画',text:'馆方研究指出，卡萨特曾为 1893 年芝加哥世界博览会妇女馆创作大型壁画《现代女性》，其中一组以艺术、音乐和舞蹈为题，中央是弹班卓琴的人物。壁画如今被认为已毁；她后来在架上作品、版画和粉彩中继续发展这个母题。这件 1894 年粉彩让我们通过小幅作品，重新追问那件已失去的公共艺术。'},
    {title:'谁在艺术史中被看见',text:'馆方新研究把模特辨认为约瑟芬·施拉姆，并指出她与姐姐布朗什曾参与卡萨特的班卓琴题材创作。名字重新出现，画中人就不再只是抽象的“少女”。奥赛直到 2026 年才买入此作；馆方也承认卡萨特长期在法国公共收藏中代表不足。回看另一件《绿背景上的母与子》：同样是粉彩，作品分别让女性担任怎样的角色？'}
  ],
  focus:{x:53,y:55,label:'乐器与双手',note:'沿着乐器找到双手，再看人物的面孔：这幅画更像在记录一个身份，还是一段正在发生的活动？'}
};
window.ORSAY_BARTHOLDI_VR_GUIDE={
  id:'bartholdiVrContext2026',room:'临展 II · 上游区配准推定',readerOnly:true,locationScope:'temporaryVrContext',checkedAt:'2026-10-20',validThrough:'2027-01-31',
  artist:'奥赛博物馆',title:'《为自由塑像》VR：先认识真实空间',original:'Une statue pour la Liberté',year:'2026',
  imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ugo1bvidc1tsy5c.jpg',imageCredit:'作品图像：© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt；非 VR 现场画面',
  source:'https://adherents-carte-blanche.musee-orsay.fr/une-statue-pour-la-liberte-expo-css5-museeorsay-pg51-ei1126255.html',
  imagePage:'https://www.musee-orsay.fr/fr/oeuvres/liberte-4813',
  question:'看过自由女神像的形象后，怎样把象征意义与制作过程连起来？',
  short:'馆方售票页确认 VR 位于底层塞纳上游展区，需另购票；与导览图临展 II 的对应尚属推定。这里仅是背景数字导览。',
  chapters:[
    {title:'先定位，再理解媒介',text:'馆方将这项 VR 体验定位于底层 Galerie Seine Amont，并单独售票。游客图把塞纳侧临展分为 I 与 II；现有资料只能推定上游区较可能对应 II。这里的屏幕既不是现场头显，也不显示实际布展或排队动线。'},
    {title:'自由为何需要工坊',text:'巴托尔迪的自由女神像常被当作一个完整的象征观看，真正的制作却涉及设计、放大、金属构件、工坊组装与跨海运输。带着“是谁把形象变成建筑尺度”这个问题，再去中层 69 展区看馆方公布的工坊照片，比只记住女神的寓意更接近作品的形成过程。'},
    {title:'沿楼层回看一件作品',text:'底层中央雕塑通道另有巴托尔迪的《自由》青铜像。走回那里，比较小型雕塑与纪念碑：手势和火炬怎样在不同尺度上保持可辨？两处资料可串成一条步行学习线；本数字点不替代需另购票的 VR 内容。'}
  ],focus:{x:50,y:52,label:'火炬、手势与作品尺度',note:'这里的图仅用于认识巴托尔迪的自由形象；请不要把它当作 VR 现场截图。'}
};

;
// orsay-pavilion-notes.js
// The museum records identify Pavilion Amont levels, not display case positions.
window.ORSAY_PAVILION_NOTES={
  '2b':{
    id:'vuillardClaudeBernheim1906',room:'Pavillon Amont · 中层',floor:'2',readerOnly:true,locationScope:'pavilionMiddleRange',checkedAt:'2026-10-20',
    artist:'爱德华·维亚尔',title:'克洛德·伯恩海姆·德·维莱尔',original:'Claude Bernheim de Villers',year:'1905–1906，1908 年修改',
    imageUrl:'https://upload.wikimedia.org/wikipedia/commons/4/4a/Vuillard_-_Portrait_de_Claude_Bernheim_de_Villers%2C_1905-1906.jpg',
    imageCredit:'作品图像：Wikimedia Commons 公共领域复制图。馆方只确认中层 Pavillon Amont，未公开具体墙位。',
    source:'https://www.musee-orsay.fr/fr/oeuvres/claude-bernheim-de-villers-8068',
    question:'一幅在家中完成的儿童肖像，为什么还需要多年后再改？',short:'先把人物从室内的颜色与纹样中找出来，再看人物与房间如何共同成为画面。',
    chapters:[
      {title:'先找人，再看房间',text:'这是一幅儿童肖像，却没有把室内环境简化为一块空白背景。先沿人物轮廓看一圈，再移到座椅、墙面和其他可辨的颜色区域：哪些边缘清楚，哪些地方几乎融在一起？把房间也纳入观察，才能谈维亚尔如何描绘一个具体的人。'},
      {title:'作品经历不止一个时刻',text:'馆方档案记载，维亚尔于 1905—1906 年在模特父母位于巴黎亨利·马丁大街的家中作画，1908 年又修改。媒材是贴在胶合板上的纸本油画。作品信息只告诉我们这段制作经历，不能由此断定他具体改动了哪一处；看画时试着区分可见的痕迹与档案能证明的事实。'},
      {title:'从私人空间走进公共收藏',text:'模特的父亲加斯东·伯恩海姆·德·维莱尔于 1951 年把这件作品捐给国家现代艺术博物馆，后来进入奥赛。一个家庭空间中的肖像因此成为公众能研究的作品。沿馆内路线去看卢梭《弄蛇女》：一幅在熟悉室内描绘人物，一幅在巴黎构造陌生丛林；两者都让你在环境中寻找主体。馆方只确认它们同属中层 Pavillon Amont，两个数字点不是现场挂位。'}
    ],focus:{x:50,y:49,label:'人物与室内边缘',note:'找一处人物与房间几乎接合的边缘，再找一处能让你明确认出人物的细节。'}
  },
  '2c':{
    id:'denisDoveScreenRight1896',room:'Pavillon Amont · 中层',floor:'2',readerOnly:true,locationScope:'pavilionMiddleRange',checkedAt:'2026-10-27',
    artist:'莫里斯·德尼',title:'《鸽子屏风》右板',original:'Paravent aux colombes, panneau droit',year:'约 1896',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/ypc1butr50ijssg.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/paravent-aux-colombes-panneau-droit-152410',
    imageCredit:'作品图像：馆方作品页，图注 © droits réservés。馆方只确认中层 Pavillon Amont，数字图像台不是原作墙位。',
    question:'一幅窄长的画，为什么要作为屏风的一块面板来看？',short:'先看画面怎样沿竖向展开，再想象身体在屏风前移动时，树、人物和栅栏如何被逐段看见。',
    chapters:[
      {title:'先量画，再认物',text:'馆方把这件作品记为约 1896 年的布面油画，高 164 厘米、宽 54 厘米，名称明确是《鸽子屏风》的“右侧面板”。高宽之比超过三比一，眼睛很难像看一幅横向风景那样一次扫完。先从顶部的天空和枝条一路看到下方的斜栅栏，再回头找人物。屏风原本属于可在室内摆放、改变观看路径的物件；但这张图只显示右侧一板，不能把它当成整件屏风的复原图。'},
      {title:'让线条引导步行的目光',text:'画面里，树干的竖线、栅栏的斜线和画幅的窄边相互牵制：树让目光上行，栅栏又把它拉回近处。人物并不在画面正中央占满视野，而是嵌在浅色树木与园景之间。试着先遮住下半部，再只看下半部：同一片园景的空间深浅会不会改变？这是基于可见形式的观察练习，不是馆方对画中地点或人物身份的考证。'},
      {title:'从室内物件走入博物馆',text:'馆方档案将它归类为屏风，记载作品约在 1896 年属于艺术家本人，后进入私人收藏，奥赛于 2009 年购入。入馆后我们可以把它当画细看，同时别忘记原来的物件形式：它可能要求观者移动身体，而非只站在一个正面位置。接着沿可走路线去 70 厅读德尼《缪斯们》，比较两件作品如何用树干、人物和装饰性线条组织空间；两件作品的现今真实距离与墙位没有由此得到证明。'}
    ],focus:{x:48,y:77,label:'树干与斜栅栏',note:'让眼睛从树干向下走到斜栅栏，观察两组线如何分割人物周围的空间。'}
  },
  '3':{
    id:'kastnerChair1899',room:'Pavillon Amont · 3 层',floor:'3',readerOnly:true,locationScope:'pavilion',checkedAt:'2026-10-27',
    artist:'扬·卡斯特纳',title:'椅子',original:'Chaise',year:'约 1899',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/xxz1bx56nkk9qzk.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/chaise-122053',
    question:'一把能坐的椅子，为什么同时像农家器物、建筑和花纹？',short:'从三只脚的承重看起，再抬头找靠背上的人脸和花；别把装饰与结构分开。',
    chapters:[
      {title:'先让身体想象坐下',text:'馆方记录这把约 1899 年的椅子用雕刻、模压胡桃木制成，高 112 厘米、宽 70 厘米、深 51 厘米。先找圆形座面下三条腿的落点，再顺着微向后倾的镂空靠背往上看：重心、背部与手臂可能被怎样安排？馆方说整体会让人想到农民椅子，但这只是形式上的联想，不能由此推定它确实来自某户乡村家庭。结构先使它可用，细节又使它值得停下来看。'},
      {title:'一把椅子，把多种视觉语言接起来',text:'馆方把靠背的实木与空隙组织比作中国家具，把正面的女性面具、花枝和两侧对称的植物茎放在欧洲新艺术、维也纳与格拉斯哥设计语境中。逐一指出实木在哪儿承重、空隙在哪儿减轻视觉重量，再找雕刻纹样怎样贴在结构上。这样的比较是馆方对形式来源的解释，不等于这把椅子直接复制了一件可指认的中国家具，或每个花形都有固定寓意。'},
      {title:'从世博版本走上四层',text:'卡斯特纳时任布拉格工艺美术学校木工部门负责人，为 1900 年巴黎世博会奥地利馆的展厅制作椅子型号。馆方明确说奥赛这一件与当年展品略有差别：展出的靠背还加了彩绘、珍珠母与铜，差别究竟出于成本还是求简，馆方也没有定论。沿 Demo 的楼层通路上到 Pavillon Amont 四层，看卢斯的弯木椅：两件都回应实际坐用，却把装饰、生产和公共空间排成不同次序。馆方只核到各自楼层，游戏数字点与真实展柜距离未知。'}
    ],focus:{x:52,y:42,label:'靠背的脸与座面接合',note:'先指出装饰纹样，再找到它与真正承重的木构件交接之处。'}
  },
  '4':{
    id:'loosChair1898',room:'Pavillon Amont · 4 层',floor:'4',readerOnly:true,locationScope:'pavilion',checkedAt:'2026-10-19',
    artist:'阿道夫·卢斯',title:'椅子',original:'Chaise',year:'约 1898',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/mny1bx5ldhn4r7k.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/chaise-12082',
    question:'把咖啡馆椅子变得简洁，为什么也是一种设计选择？',short:'从弯曲木条看向藤编座面：哪些部分服务于批量制造和反复使用？',
    chapters:[
      {title:'先把它当作一张要坐的椅子',text:'这件椅子用弯曲榉木与藤编座面制成，靠背、腿和座面给出清晰的使用方式。它没有先要求观众解读一层花纹。请从身体可能接触的地方看起：后背、手和座面分别遇到什么材料？'},
      {title:'维也纳咖啡馆的实际需要',text:'奥赛说明，卢斯为维也纳 Café Museum 选用实用、经济的弯木家具，借用了托内特以来成熟的椅子类型，并让它更简练。制作方记录为 Jacob & Josef Kohn。简洁并非省掉了设计，而是把选择集中在构造、价格与公共场所的使用上。'},
      {title:'新艺术运动内部也有分歧',text:'下到三层看卡斯特纳的椅子：那里的人脸与花饰让家具成为视觉叙述，这里则更强调清楚的功能。两层都归在馆方新艺术展区内，说明一个时期并不只有一种“曲线风格”。先比较两件家具的靠背，再讨论你更愿意在什么空间使用它们。'}
    ],focus:{x:50,y:49,label:'弯木靠背与藤编座面',note:'沿靠背的弧线走到座面：形状在哪里变得最适合人体？'}
  },
  '3b':{
    id:'stuckWildHunt1899',room:'Pavillon Amont · 3 层',floor:'3',readerOnly:true,locationScope:'pavilion',checkedAt:'2026-10-27',
    artist:'弗朗茨·冯·施图克',title:'狂猎',original:'La Chasse sauvage',year:'1899',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/nhy1cnsf38660ps.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-chasse-sauvage-9267',
    question:'同一幅画里，1899 年的骑者与后来添上的戈尔贡怎样相遇？',short:'先追踪马与骑者的运动，再回到前景；留意画面完成时间与补画时间不同。',
    chapters:[
      {title:'先追踪画里的运动',text:'馆方编目将《狂猎》定为 1899 年布面油画，高 95 厘米、宽 67 厘米。先沿白马的躯体与骑者的方向移动视线，再留意他们从深暗背景中显现时，哪些轮廓被衬得格外明亮。较小的画幅并没有把动作压小：身体的斜向运动像要越过画面边缘。标题给出“狩猎”，却没有替观众确定谁在追、谁被追；先描述能看见的形体，再提出叙事假设。'},
      {title:'一幅画有两个制作时刻',text:'馆方作品页特别注明：前景的戈尔贡形象由施图克约在 1900 年于匹兹堡补入。这里要分清三个时间：作品标注的 1899 年、画家约 1900 年的补画，以及你现在看到的完整图像。回头挡住前景想象原来的观看路径，再把戈尔贡放回来：它是否改变了你对马与骑者的判断？“它使画面更像神话而非户外写生”属于图像解释；馆方资料并未逐一认定画中人物的身份。'},
      {title:'从神话图像走向可坐的物件',text:'画作在 1900 年进入匹兹堡卡内基学院收藏，1980 年由奥赛购得；它今日被馆方标在 Pavillon Amont 三层。在同层另一处数字导览看卡斯特纳的椅子：人脸与植物也成为视觉焦点，但椅子仍须通过座面、靠背、三条腿承受身体。比较两个作品时，不只问“它们有什么装饰”，也问图像怎样推动观看、结构怎样约束装饰。两件作品只确认同属三层，数字点距离不代表现场间距或真实墙位。'}
    ],focus:{x:48,y:70,label:'前景蛇发形象',note:'找前景的蛇发形象，再回头看马与骑者；比较新添的形象如何改变画面重心。'}
  },
  '3c':{
    id:'masekLibuse',room:'Pavillon Amont · 3 层',floor:'3',readerOnly:true,locationScope:'pavilion',checkedAt:'2026-10-28',
    artist:'卡雷尔·马谢克',title:'莉布舍女先知',original:'La Prophétesse Libuse',year:'年代未详',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/zeb1bvi7m6wf2qo.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/la-prophetesse-libuse-9262',
    imageCredit:'© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt；馆方确认三层，未公布现时墙位。',
    question:'一位神话中的预言者，怎样被画成一座城市的象征？',short:'先找月光下的河，再沿人物伸出的手看椴树枝与衣饰。',
    chapters:[
      {title:'从河流走到人像',text:'画布近乎正方，高宽各 193 厘米。先沿夜色中的弯曲河道看向远处，再回到正面站立的莉布舍：她几乎不随风景移动，却占据整幅图像的中心。馆方认为河流是从布拉格高处望见的伏尔塔瓦河；这个地理解释来自作品说明，画面本身没有写出河名。'},
      {title:'辨认象征，也辨认来源',text:'莉布舍是捷克传说中的先知与布拉格的创建者。馆方指出她衣袍竖带上有月相，项链有新月和公牛的图案，伸出的手举着斯拉夫文化中的椴树枝。逐一找出这些细节，再问它们如何让人物同时像祭司与城市的守护者。埃及女神哈托尔的关联是馆方对项链图案的解释，不能据此说画面再现了真实的古代仪式。'},
      {title:'神话与十九世纪的现实',text:'馆方把这幅画放在十九世纪末波希米亚民族运动的背景中，当时当地仍属奥匈帝国。它借传说人物谈共同的历史想象，而不是一张证明莉布舍确曾统治布拉格的历史照片。再到本层另一处数字点看施图克《狂猎》：两幅画都用暗色、奇异人物和强烈姿态召唤神话，但一幅把人物固定在城市的起源叙事里，另一幅让运动与后加的戈尔贡改变故事。馆方只确认它们同在三层，数字点不表示原作相邻。作品页把创作日期宽列为 1865–1927 年，不能据此给出确切作年。'}
    ],focus:{x:49,y:59,label:'月相与椴树枝',note:'先找衣袍上的月相，再顺着伸出的手找椴树枝；区分看得见的细节与神话解释。'}
  },
  '4b':{
    id:'mackmurdoChair1886',room:'Pavillon Amont · 4 层',floor:'4',readerOnly:true,locationScope:'pavilion',checkedAt:'2026-10-19',
    artist:'阿瑟·海盖特·麦克默多',title:'餐厅椅',original:'Chaise',year:'约 1886',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/gpi1bxd5fcvvoow.jpg',source:'https://www.musee-orsay.fr/fr/oeuvres/chaise-3609',
    question:'一把造型克制的椅子，哪里仍留着装饰与工艺的主张？',short:'馆方档案把这把桃花心木椅标在 Pavillon Amont 四层；原有织物含羊毛与丝。先看高靠背，再找软包上的植物纹样。',
    chapters:[
      {title:'从结构走到织物',text:'这把椅子的高靠背和纤细结构使轮廓相当清楚，羊毛与丝的原有织物则把自然纹样带到身体会接触的位置。奥赛记载它高 127 厘米，原来自 Pownall Hall 的餐厅。观察时先分辨木制骨架与织物各做了什么。'},
      {title:'设计也有生产网络',text:'馆方介绍麦克默多创立的 Century Guild 聚集不同工艺人员；这款椅子在 1886 年利物浦国际展览会上展示，由曼彻斯特的 E. Goodall & Co 制造。它同时牵涉设计者、工匠、生产公司和使用它的餐厅，不能只把它读成一幅“新艺术花纹”。'},
      {title:'走到另一把椅子前',text:'在同层另一处数字导览阅读卢斯为维也纳 Café Museum 所选的弯木椅。两件都服务公共或社交空间：麦克默多让原有织物和克制的植物纹样保留手工与装饰的声音，卢斯则把选择集中在成熟的弯木类型、经济性和反复使用。馆方只确认两件同属四层展区，具体相距多少仍未知。'}
    ],focus:{x:50,y:50,label:'靠背与原有织物',note:'先沿木制靠背看结构，再在织物上找植物纹样；不要把材质差异只概括成“有装饰”。'}
  }
};
for(const note of Object.values(window.ORSAY_PAVILION_NOTES))note.imagePage=note.source;
window.ORSAY_PAVILION_NOTES['2b'].imagePage='https://commons.wikimedia.org/wiki/File:Vuillard_-_Portrait_de_Claude_Bernheim_de_Villers,_1905-1906.jpg';

;
// orsay-tower-notes.js
// T is marked as an architecture area with stair symbols on levels 2 and 5 of the 2026 guide.
// The archival photograph is a digital guide image, not a reconstruction of either tower room.
window.ORSAY_TOWER_NOTES={
  tower5:{
    id:'orsayTower5',room:'T',floor:'5',locationScope:'tower',readerOnly:true,checkedAt:'2026-10-21',
    artist:'吉姆·珀塞尔（历史照片）',title:'从车站看向塔楼',original:'Nef, vue d’ensemble vers les tours',year:'1986',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lxs1bfzd2msljog.jpg',
    source:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',
    extraSource:'https://www.lrsh.fr/wp-content/uploads/2007/03/SYNTHESE_LRSH_ORSAY_avril07.pdf',extraSourceLabel:'2007 年访客路线 ↗',
    imageCredit:'1986 年馆方档案照片；不是 2026 年塔楼内景。',
    question:'为什么馆方导览图在 28 厅旁又标出一个 T？',
    short:'先在导览图上辨认钟厅、F 交通核与 T 的相对位置，再想这座车站怎样被改造成可漫游的美术馆。',
    chapters:[
      {title:'先读空间，而不是寻找一幅画',text:'馆方 2026 夏季图把 T 标为塔楼建筑展区，五层的标记位于 28 厅一端。这张 1986 年馆方档案照片从中央大厅朝塔楼方向拍摄，适合辨认建筑体量；它不能证明塔楼内部的当季展品、门洞和观看方向。'},
      {title:'石头包着金属',text:'馆方建筑史说明，维克多·拉鲁设计的奥赛车站于 1900 年启用。面向城市的石质外立面遮掩了现代金属结构，而室内使用电力牵引、升降设备和宽阔大厅。看似古典的外表与工业时代的内部并存，是这座建筑最值得追问的张力。'},
      {title:'从 28 厅走进建筑史',text:'1986 年车站成为美术馆后，ACT 建筑师保留中央大厅作为参观主轴，盖·奥兰蒂团队设计了新的室内陈列。馆方当季图在五层和中层 T 都画了楼梯，2007 年访客研究记录经塞纳侧塔楼从中层上五层；Demo 因此加入可步行的跨层路线。两端对应为跨来源推定，真实门位、踏步、当前通行和藏品位置仍待核实。'}
    ],focus:{x:52,y:40,label:'大厅与塔楼的体量',note:'沿中央大厅的长轴看向远处的塔楼，比较低处行人与高处建筑的尺度。'}
  },
  tower2:{
    id:'orsayTower2',room:'T',floor:'2',locationScope:'tower',readerOnly:true,checkedAt:'2026-10-21',
    artist:'吉姆·珀塞尔（历史照片）',title:'塔楼与中层的关系',original:'Nef, vue d’ensemble vers les tours',year:'1986',
    imageUrl:'https://cdn.mediatheque.epmoo.fr/link/3c9igq/lxs1bfzd2msljog.jpg',
    source:'https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee',
    extraSource:'https://www.lrsh.fr/wp-content/uploads/2007/03/SYNTHESE_LRSH_ORSAY_avril07.pdf',extraSourceLabel:'2007 年访客路线 ↗',
    imageCredit:'1986 年馆方档案照片；不是 2026 年塔楼内景。',
    question:'从罗丹平台转向 T，建筑怎样决定你先看见什么？',
    short:'先看馆方图：中层 T 紧邻罗丹平台，再比较平台、展厅与中央大厅的层次。',
    chapters:[
      {title:'在中层读三种高度',text:'馆方 2026 导览图把 T 画在中层罗丹平台一端。馆方建筑史指出：底层展厅沿中央大厅两侧分布，中层平台俯瞰大厅，顶层位于旧车站门厅上方。这张历史照片给出建筑总体印象，不是此处的现场视角。'},
      {title:'旧车站，新参观路线',text:'车站原来要把旅客带向列车，美术馆则让观众在中央轴线、平台和各层展厅之间选择路线。馆方记载 1986 年改造保留了大空间，并在其中组织新的展览动线。离开罗丹平台进入 T 时，试着记住自己经过了哪个层次，再返回同一平台。'},
      {title:'哪里仍未知',text:'导览图能确认中层 T 和罗丹平台的相对关系，并在中层与五层 T 都画了楼梯；2007 年访客研究记录了塞纳侧塔楼的中层至五层路线。Demo 允许沿这条有历史依据的路线步行换层和原路返回，但两端门洞、真实踏步、展柜位置和当日开放状态仍未核实。'}
    ],focus:{x:52,y:40,label:'大厅上方的层次',note:'辨认中央大厅的纵深与两侧较高的建筑体量，别把历史照片当成中层现场视线。'}
  }
};
for(const note of Object.values(window.ORSAY_TOWER_NOTES))note.imagePage=note.source;

;
// orsay-collection-ground.js
// Additional room-linked digital readings; never measured wall placements.
// Official page bodies take precedence over indexed snippets. Indexed-only locations remain unconfirmed.
window.ORSAY_COLLECTION_GROUND_ADDITIONS = [
  {
    "id": "collection-816",
    "zoneId": "0-1",
    "room": "1",
    "title": "美洲狮",
    "original": "Le Puma",
    "artist": "欧仁·德拉克洛瓦",
    "year": "1859",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-puma-816",
    "inventoryNumber": "RF 1815",
    "locationText": "Rez-de-chaussée, Salle 1",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ohj1cgy0ycp1wxs.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-puma-816",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Sylvie Chan-Liat",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "身体贴着地面，为什么看起来下一刻就会动？",
    "short": "先找树干旁抬起的头，再沿亮起来的胸口向下看到伸出的前爪。头颈的上扬和身体的伏低，让同一只动物显出两股力。",
    "chapters": [
      {
        "title": "一条伏低的背，一颗抬起的头",
        "text": "橙褐的背在树荫里慢慢隐去，胸口的浅毛却把视线急转向右上。低伏的后腿压住画面下边，伸出去的前爪把重量交给下一步。沿轮廓看一遍，再沿亮色看一遍，你会发现后一条路线更快地把眼睛拉到头上。"
      },
      {
        "title": "让观众等待还没发生的事",
        "text": "馆方记载这是一幅高约41厘米的木板油画，也保留了“等待猎物的母狮”这个旧题名。画里看不到猎物：德拉克洛瓦用姿态和明暗让我们猜测将发生什么。小小的画板几乎塞满了身体和树干，抬头的动作因此更醒目。"
      },
      {
        "title": "留在 1 厅比较两种力量",
        "text": "转向《猎虎》看动作怎样从一具身体传给另一具，再去安格尔《泉》前看水罐的重量怎样由手臂与直立的身体承住。三幅都在安排力的方向：一幅把力藏进即将发生的动作，一幅让它相互冲撞，一幅让它回到平衡。"
      }
    ],
    "focus": {
      "x": 72,
      "y": 50,
      "label": "抬起的头与亮胸",
      "note": "树干边的浅色耳、吻部和胸毛把目光抬高，橙褐的背又把它压回近地面。"
    }
  },
  {
    "id": "collection-818",
    "zoneId": "0-1",
    "room": "1",
    "title": "猎虎",
    "original": "Chasse au tigre",
    "artist": "欧仁·德拉克洛瓦",
    "year": "1854",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/chasse-au-tigre-818",
    "inventoryNumber": "RF 1814",
    "locationText": "Rez-de-chaussée, Salle 1",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/wlz1butu2x9ft8g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/chasse-au-tigre-818",
    "imageCredit": "© GrandPalaisRmn (Musée d’Orsay) / Hervé Lewandowski",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "眼睛怎么从右边的骑手被拉回老虎身上？",
    "short": "先找远处的红衣骑手，再沿中央马匹斜下的轮廓，看人、马和虎怎样挤在一个很小的地方。",
    "chapters": [
      {
        "title": "三股运动相遇",
        "text": "虎身从画面下缘竖起，中央马匹的身子却斜着冲来。骑手抬起的手又把运动拉向上方。右侧的红衣骑手短暂把目光带远；岩石与大片深绿重新把视线引回两具身体接触的地方。画家让距离和色彩一起组织冲突。"
      },
      {
        "title": "把时间压进一幅画",
        "text": "这幅1854年的油画与德拉克洛瓦反复经营的猎兽题材相连。你从远处骑手看见来势，从中间看见纠缠，又从高举的手势预感下一步。画面在不同位置给出动作的不同阶段，观看它也就像在几处时间之间来回切换。"
      },
      {
        "title": "把狩猎的动势带回同厅",
        "text": "去看《马厩中争斗的阿拉伯马》。两幅都有交错的动物，猎场给了目光往远处走的路，马厩却把力压在墙壁之间。再看《美洲狮》，体会一具伏低的身体怎样在没有伙伴、敌手可见时积起同样的张力。"
      }
    ],
    "focus": {
      "x": 47,
      "y": 67,
      "label": "马与虎相交",
      "note": "追踪虎身的上冲和马身的斜线，看看两股力在这里怎样打断彼此。"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/es/obras/chasse-au-tigre-818",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-1038",
    "zoneId": "0-1",
    "room": "1",
    "title": "马厩中争斗的阿拉伯马",
    "original": "Chevaux arabes se battant dans une écurie",
    "artist": "欧仁·德拉克洛瓦",
    "year": "1860",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/chevaux-arabes-se-battant-dans-une-ecurie-1038",
    "inventoryNumber": "RF 1988",
    "locationText": "Rez-de-chaussée, Salle 1",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/hbw1bvbzhxcvb40.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/chevaux-arabes-se-battant-dans-une-ecurie-1038",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Franck Raux",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "白马在动，哪几条线让你感觉马厩把它挤住了？",
    "short": "白马斜着扬起，横梁和窗框却很稳。身体与房间朝不同方向，碰撞也就从情节进入了构图。",
    "chapters": [
      {
        "title": "亮色把马推到眼前",
        "text": "白马的前腿伸向右侧，隆起的身体却被后方深色马匹的轮廓抵住。左墙、顶梁和右边的高窗把动作框在屋里。把目光从白马移到右侧被卷进冲突的人，你能顺着一道近乎水平的线，看到动作怎样横扫整间马厩。"
      },
      {
        "title": "让暗部参与叙事",
        "text": "馆方将这幅油画定在1860年。画家把最强的明暗差留在马身上，人物和马具只有部分被照亮，需要眼睛慢慢辨认。这种取舍既交代空间，也把叙事的主角交给了动物。题名中的地域称呼提供了十九世纪的命名背景。"
      },
      {
        "title": "去找同厅画面的出口",
        "text": "回看《猎虎》，找它右上方打开的天空。两幅都用斜线表现冲突，但一幅把斜线送向旷野，一幅让它撞上室内边界。再到安格尔《泉》面前看连贯的长轮廓，比较轮廓什么时候制造冲击，什么时候延长安静。"
      }
    ],
    "focus": {
      "x": 37,
      "y": 63,
      "label": "亮马身与相叠的轮廓",
      "note": "白马伸出的腿指向右侧，身后的暗轮廓把它推离了背景。"
    }
  },
  {
    "id": "collection-20595",
    "zoneId": "0-2",
    "room": "2",
    "title": "人间喜剧",
    "original": "Comédie humaine",
    "artist": "让-路易·阿蒙",
    "year": "约1852",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/comedie-humaine-20595",
    "inventoryNumber": "INV 5279 2",
    "locationText": "Rez-de-chaussée, Salle 2",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nek1bvc5hcupchs.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/comedie-humaine-20595",
    "imageCredit": "© droits réservés / DR",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "这幅横向长画怎样安排一群人物？",
    "short": "这幅横向长画怎样安排一群人物？先找出你最先注意的人，再寻找将他们联系起来的动作或道具。",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "这幅横向长画怎样安排一群人物？先找出你最先注意的人，再寻找将他们联系起来的动作或道具。"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方把题材索引为寓意、讽刺与木偶剧，并登记第欧根尼和吉尼奥尔。作品在1852年沙龙展出，同年由国家向画家购入。古代形象与戏剧机制可以共同参与对“人间”的观察。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "在2厅再看热罗姆《斗鸡》：古代题材怎样借一项活动组织观众、表演者和事件？可以讨论画面让谁观看谁，而不必只把作品当成古代服装资料。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "这幅横向长画怎样安排一群人物？先找出你最先注意的人，再寻找将他们联系起来的动作或道具。"
    }
  },
  {
    "id": "collection-174210",
    "zoneId": "0-2",
    "room": "2",
    "title": "亚伯拉罕为三位天使洗脚",
    "original": "Abraham lavant les pieds aux trois anges",
    "artist": "费利克斯·贾科莫蒂",
    "year": "1854",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/abraham-lavant-les-pieds-aux-trois-anges-174210",
    "inventoryNumber": "RF MO P 2015 20",
    "locationText": "Rez-de-chaussée, Salle 2",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/xon1chmjl3lye1s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/abraham-lavant-les-pieds-aux-trois-anges-174210",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Tony Querrec",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "沿人物之间的手势与朝向寻找故事中心。画家用了哪些身体关系，让“接待来客”这件事能够不靠文字被辨认？",
    "short": "沿人物之间的手势与朝向寻找故事中心。画家用了哪些身体关系，让“接待来客”这件事能够不靠文字被辨认？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "沿人物之间的手势与朝向寻找故事中心。画家用了哪些身体关系，让“接待来客”这件事能够不靠文字被辨认？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "这幅油画只有24×32厘米，作于1854年，2015年由奥赛在拍卖中行使优先购买权收入。圣经叙事并不必然依靠巨大画幅；小幅作品也要处理人物分组、背景与动作的清晰程度。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "再看《人间喜剧》的长画幅。比较四个人构成的事件与大量人物构成的场面：哪幅依靠姿势，哪幅更需要你在画面中来回阅读？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "沿人物之间的手势与朝向寻找故事中心。画家用了哪些身体关系，让“接待来客”这件事能够不靠文字被辨认？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/abraham-lavant-les-pieds-aux-trois-anges-174210",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-121956",
    "zoneId": "0-2",
    "room": "2",
    "title": "新希腊风格桌",
    "original": "Table de style néo-grec",
    "artist": "埃米尔·埃贝尔",
    "year": "1878",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/table-de-style-neo-grec-121956",
    "inventoryNumber": "OAO 1389",
    "locationText": "Rez-de-chaussée, Salle 2",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/wqg1bxiauegujy8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/table-de-style-neo-grec-121956",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "decorative-art",
    "question": "把桌面、桌腿与装饰分别看一遍：哪些部分在支撑重量，哪些部分在引用古代造型？",
    "short": "把桌面、桌腿与装饰分别看一遍：哪些部分在支撑重量，哪些部分在引用古代造型？它们有没有被合并成同一种形体？",
    "chapters": [
      {
        "title": "先从形体提出问题",
        "text": "把桌面、桌腿与装饰分别看一遍：哪些部分在支撑重量，哪些部分在引用古代造型？它们有没有被合并成同一种形体？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记的材料包括乌木、黑漆木、镀金并做旧的青铜和大理石。这件1878年的家具说明，复兴古典趣味不仅存在于画上的服装与建筑，也进入居室用品与巴黎的艺术铸铜生产。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "把它与2厅的新希腊题材绘画联系起来：一种关于古代的想象，怎样分别成为可以观看的画面和可以使用的家具？讨论形式的传播，比只给物件贴“复古”标签更有收获。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "把桌面、桌腿与装饰分别看一遍：哪些部分在支撑重量，哪些部分在引用古代造型？它们有没有被合并成同一种形体？"
    },
    "pageModifiedAt": "2026-06-18"
  },
  {
    "id": "collection-70032",
    "zoneId": "0-3",
    "room": "3",
    "title": "青春与爱",
    "original": "La Jeunesse et l’Amour",
    "artist": "威廉·布格罗",
    "year": "1877",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-jeunesse-et-lamour-70032",
    "inventoryNumber": "RF 704",
    "locationText": "Rez-de-chaussée, Salle 3",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/mnn1chmjl3ns0ps.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-jeunesse-et-lamour-70032",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Stéphane Maréchalle",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "暂时遮住标题，只看人物动作。你能从哪些姿态想到亲近、引导或追逐？",
    "short": "暂时遮住标题，只看人物动作。你能从哪些姿态想到亲近、引导或追逐？再读“青春与爱”，看看词语怎样改变观看。",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "暂时遮住标题，只看人物动作。你能从哪些姿态想到亲近、引导或追逐？再读“青春与爱”，看看词语怎样改变观看。"
      },
      {
        "title": "把作品放回它的时代",
        "text": "作品作于1877年，是一幅接近两米高、不到一米宽的油画，参加了同年沙龙。寓意画把抽象观念赋予人的身体；认识题名以后，仍需回到姿态与画幅，判断画家怎样让观念成为形象。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与同厅两幅《维纳斯的诞生》比较：同样借用理想化人物，何时需要叙事情节，何时只靠一个姿势就能成立？不必把学院绘画简化成技术熟练或题材保守。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "暂时遮住标题，只看人物动作。你能从哪些姿态想到亲近、引导或追逐？再读“青春与爱”，看看词语怎样改变观看。"
    }
  },
  {
    "id": "collection-1034",
    "zoneId": "0-3",
    "room": "3",
    "title": "希腊室内",
    "original": "Intérieur grec",
    "artist": "让-莱昂·热罗姆",
    "year": "1848",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/interieur-grec-1034",
    "inventoryNumber": "RF 1981 46",
    "locationText": "Rez-de-chaussée, Salle 3",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/peo1chmjl3oezpc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/interieur-grec-1034",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Tony Querrec",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先把房间的空间关系看清，再数人物分成了几组。哪些边界让他们彼此隔开，哪些动作把他们联系起来？",
    "short": "先把房间的空间关系看清，再数人物分成了几组。哪些边界让他们彼此隔开，哪些动作把他们联系起来？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先把房间的空间关系看清，再数人物分成了几组。哪些边界让他们彼此隔开，哪些动作把他们联系起来？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方将这件15.5×21厘米的木板油画登记为习作，服务于1850—1851年沙龙展出的绘画。习作的意义不是“没画完”：它允许画家先处理人物、空间与叙事安排。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "把这件小习作与《维纳斯的诞生》的大画比较。放大屏幕会抹平两者真实尺寸差异；记住厘米数，再想象画家和观众各自需要站多远。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先把房间的空间关系看清，再数人物分成了几组。哪些边界让他们彼此隔开，哪些动作把他们联系起来？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/interieur-grec-1034",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-9534",
    "zoneId": "0-3",
    "room": "3",
    "title": "卸下十字架",
    "original": "Descente de croix",
    "artist": "泰奥多尔·夏塞里奥",
    "year": "1852—1855",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/descente-de-croix-9534",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 3",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/qfb1bviamy4n84g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/descente-de-croix-9534",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Franck Raux",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "画幅非常狭长。沿着人物身体与手臂的方向看，画家怎样把一个向下的动作展开成横向的连续节奏？",
    "short": "画幅非常狭长。沿着人物身体与手臂的方向看，画家怎样把一个向下的动作展开成横向的连续节奏？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "画幅非常狭长。沿着人物身体与手臂的方向看，画家怎样把一个向下的动作展开成横向的连续节奏？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记的制作层次颇复杂：墨水纸本绘图上施油彩，粘贴在纸板上，又裱于桃花心木板。眼前的“油画”并不总等于一块简单的画布；支撑材料也保存了作品被制作和保存的过程。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与热罗姆的小幅《希腊室内》比较，两件作品的真实高度都不足20厘米。画面面积小，却可以处理多人叙事；尝试用手势而非人物姓名复述你看到的构图。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "画幅非常狭长。沿着人物身体与手臂的方向看，画家怎样把一个向下的动作展开成横向的连续节奏？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/descente-de-croix-9534",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-648",
    "zoneId": "0-4",
    "room": "4",
    "title": "皮埃尔-保罗·鲁瓦耶-科拉尔",
    "original": "Pierre-Paul Royer-Collard",
    "artist": "奥诺雷·杜米埃",
    "year": "1833",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/pierre-paul-royer-collard-648",
    "inventoryNumber": "RF 3507",
    "locationText": "Rez-de-chaussée, Salle 4",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/uiu1bxdq1q19aao.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/pierre-paul-royer-collard-648",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "sculpture",
    "question": "先观察头部各部分的比例：额头、鼻子、嘴和下巴，哪一处最先吸引你？",
    "short": "先观察头部各部分的比例：额头、鼻子、嘴和下巴，哪一处最先吸引你？这种突出怎样影响你对整张脸的判断？",
    "chapters": [
      {
        "title": "先从形体提出问题",
        "text": "先观察头部各部分的比例：额头、鼻子、嘴和下巴，哪一处最先吸引你？这种突出怎样影响你对整张脸的判断？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "这件1833年的彩绘生泥胸像高仅13.9厘米。人物识别可以依靠五官比例，也可以依靠有选择的夸张。生泥、上色与小尺寸让它不同于公共纪念碑中的理想化石雕。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "在4厅与杜米埃《克洛德·巴约》对照，选出两张脸各最突出的形体。漫画式观察不只发生在纸面上；雕塑同样能通过体积作判断，但不能据夸张造型推断人物的真实品性。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先观察头部各部分的比例：额头、鼻子、嘴和下巴，哪一处最先吸引你？这种突出怎样影响你对整张脸的判断？"
    },
    "pageModifiedAt": "2026-10-07"
  },
  {
    "id": "collection-272956",
    "zoneId": "0-4",
    "room": "4",
    "title": "绝望的人（自画像）",
    "original": "Le Désespéré",
    "artist": "古斯塔夫·库尔贝",
    "year": "约1844—1845",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/autoportrait-de-lartiste-dit-aussi-desespoir-ou-encore-le-desespere-272956",
    "inventoryNumber": "DO 2025 2",
    "locationText": "Rez-de-chaussée, Salle 4",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/kih1butld4oh468.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/autoportrait-de-lartiste-dit-aussi-desespoir-ou-encore-le-desespere-272956",
    "imageCredit": "© Musée d’Orsay / Laëtitia Striffling-Marcu",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "沿双手、头部和睁大的眼睛看一圈：你最先注意哪一处？",
    "short": "沿双手、头部和睁大的眼睛看一圈：你最先注意哪一处？身体离画面边界很近，这种裁切是否让表情更难回避？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "沿双手、头部和睁大的眼睛看一圈：你最先注意哪一处？身体离画面边界很近，这种裁切是否让表情更难回避？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方把它放在表现激情的“头部习作”传统中。它是卡塔尔博物馆自2025年起长期借给奥赛的作品，并非奥赛拥有的全部馆藏之一。强烈表情经过绘画组织，不能直接当作某一天的心理诊断。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "继续步行到6厅的《受伤的人》。两张自我形象分别把动作和静止推到什么程度？比较姿态与构图，比把它们拼成一条未经证实的情绪病历更可靠。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "沿双手、头部和睁大的眼睛看一圈：你最先注意哪一处？身体离画面边界很近，这种裁切是否让表情更难回避？"
    }
  },
  {
    "id": "collection-335",
    "zoneId": "0-5",
    "room": "5",
    "title": "纺线的奥弗涅牧羊女",
    "original": "La Fileuse, chevrière auvergnate",
    "artist": "让-弗朗索瓦·米勒",
    "year": "1868—1869",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-fileuse-chevriere-auvergnate-335",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 5",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/fdm1bvf5ic76gzk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-fileuse-chevriere-auvergnate-335",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "看人物的手、工具和身体朝向：题名中的纺线与放牧是否都能在画中找到线索？",
    "short": "看人物的手、工具和身体朝向：题名中的纺线与放牧是否都能在画中找到线索？试着把劳动动作与风景分开观察，再把两者连起来。",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "看人物的手、工具和身体朝向：题名中的纺线与放牧是否都能在画中找到线索？试着把劳动动作与风景分开观察，再把两者连起来。"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记此画作于1868—1869年，经肖沙尔遗赠进入收藏。劳动题材可以把一个人同时放在生产活动和自然环境中，而不只是作为风景里的比例尺。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与《拾穗者》比较双手的位置、身体的弯曲和人物在画幅中所占面积。两种工作能形成不同节奏；不要只把米勒作品概括为同一种“田园生活”。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "看人物的手、工具和身体朝向：题名中的纺线与放牧是否都能在画中找到线索？试着把劳动动作与风景分开观察，再把两者连起来。"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/la-fileuse-chevriere-auvergnate-335",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-16690",
    "zoneId": "0-6",
    "room": "6",
    "title": "尚弗勒里肖像",
    "original": "Portrait de Champfleury",
    "artist": "古斯塔夫·库尔贝",
    "year": "1855",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-champfleury-16690",
    "inventoryNumber": "RF 696",
    "locationText": "Rez-de-chaussée, Salle 6",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/foc1bvc6c0qpxi8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-champfleury-16690",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Franck Raux",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "从人物的侧面轮廓开始，比较脸、衣服与背景各占多少面积。画家用哪些取舍，让一张小肖像具有清晰的存在感？",
    "short": "从人物的侧面轮廓开始，比较脸、衣服与背景各占多少面积。画家用哪些取舍，让一张小肖像具有清晰的存在感？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "从人物的侧面轮廓开始，比较脸、衣服与背景各占多少面积。画家用哪些取舍，让一张小肖像具有清晰的存在感？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "尚弗勒里是早期支持库尔贝的作家与评论家。馆方认为此画可能作于1854年，并用于准备《画家的工作室》；画上1855年的日期对应两作同时展出的年份。朋友、评论与绘画之间由此出现可追踪的关系。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "走到7厅的《画家的工作室》，在右侧画家友人群中寻找他的形象。单独肖像与群像会给同一个人不同位置；相互支持的艺术圈也并不意味着每个人都满意自己的画像。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "从人物的侧面轮廓开始，比较脸、衣服与背景各占多少面积。画家用哪些取舍，让一张小肖像具有清晰的存在感？"
    }
  },
  {
    "id": "collection-16691",
    "zoneId": "0-6",
    "room": "6",
    "title": "埃克托·柏辽兹",
    "original": "Hector Berlioz",
    "artist": "古斯塔夫·库尔贝",
    "year": "1850",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/hector-berlioz-16691",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 6",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/icj1buttejf8c4g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/hector-berlioz-16691",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先比较头部和衣服的轮廓，再看看背景是否提供身份线索。只凭这幅肖像，哪些东西能看见，哪些关于音乐家的知识来自画外？",
    "short": "先比较头部和衣服的轮廓，再看看背景是否提供身份线索。只凭这幅肖像，哪些东西能看见，哪些关于音乐家的知识来自画外？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先比较头部和衣服的轮廓，再看看背景是否提供身份线索。只凭这幅肖像，哪些东西能看见，哪些关于音乐家的知识来自画外？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方记载柏辽兹经弗朗西斯·韦的介绍，于1850年到库尔贝画室坐像。不同艺术领域的人通过真实社交关系进入同一幅画的制作过程；“音乐性”却不能仅由模特职业自动推导出来。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "和同厅尚弗勒里的肖像并看：一位作曲家、一位作家，画家是否一定要用职业道具来区分他们？先寻找可见证据，再讨论我们读过的传记如何影响判断。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先比较头部和衣服的轮廓，再看看背景是否提供身份线索。只凭这幅肖像，哪些东西能看见，哪些关于音乐家的知识来自画外？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/hector-berlioz-16691",
    "locationEvidenceSnapshot": "last week",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约一周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-20707",
    "zoneId": "0-9",
    "room": "9",
    "title": "凯勒伯爵夫人",
    "original": "La Comtesse de Keller",
    "artist": "亚历山大·卡巴内尔",
    "year": "1873",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-comtesse-de-keller-20707",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 9",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gkv1bvc7dq7iutc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-comtesse-de-keller-20707",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先看脸、双手与服装哪一部分被处理得最醒目。肖像怎样同时让你注意到具体的人，以及她被展示给公众的身份？",
    "short": "先看脸、双手与服装哪一部分被处理得最醒目。肖像怎样同时让你注意到具体的人，以及她被展示给公众的身份？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先看脸、双手与服装哪一部分被处理得最醒目。肖像怎样同时让你注意到具体的人，以及她被展示给公众的身份？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "作品作于1873年，画心99×77厘米。馆方记录它于1889年以保留用益权的方式捐赠：收藏进入公共制度的过程，并不总等于签字当天就搬进博物馆。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与3厅卡巴内尔《维纳斯的诞生》比较：同一位画家怎样分别处理有姓名的模特和理想化神话人物？从姿势、背景与材质入手，不要让艺术家的名气替你作判断。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先看脸、双手与服装哪一部分被处理得最醒目。肖像怎样同时让你注意到具体的人，以及她被展示给公众的身份？"
    }
  },
  {
    "id": "collection-3080",
    "zoneId": "0-9",
    "room": "9",
    "title": "玛德莱娜·布罗昂",
    "original": "Madeleine Brohan",
    "artist": "保罗·博德里",
    "year": "1860",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/madeleine-brohan-3080",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 9",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nci1buzqh7s0xhc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/madeleine-brohan-3080",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先看人物朝向，再寻找衣料和背景之间最明确的边界。是什么让目光停留在她身上，而不是滑向环境？",
    "short": "先看人物朝向，再寻找衣料和背景之间最明确的边界。是什么让目光停留在她身上，而不是滑向环境？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先看人物朝向，再寻找衣料和背景之间最明确的边界。是什么让目光停留在她身上，而不是滑向环境？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "这幅1860年的肖像由模特本人于1900年遗赠。作品记录因此同时关联被画的人与后来决定其去向的人：肖像对象并不总只是被动留在画布上。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与《凯勒伯爵夫人》比较两幅肖像如何安排人物的可见身份。你可以比较画面的展示方式；至于模特是否认同画家对自己的描绘，需要另外的文字证据。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先看人物朝向，再寻找衣料和背景之间最明确的边界。是什么让目光停留在她身上，而不是滑向环境？"
    }
  },
  {
    "id": "collection-375",
    "zoneId": "0-11",
    "room": "11",
    "title": "凹路：雪景",
    "original": "Chemin creux, effet de neige",
    "artist": "阿尔芒·吉约曼",
    "year": "1869",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/chemin-creux-effet-de-neige-375",
    "inventoryNumber": "RF 1954 10",
    "locationText": "Rez-de-chaussée, Salle 11",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/tiv1bx99kactq4g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/chemin-creux-effet-de-neige-375",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Tony Querrec",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "沿路面向远处看，再比较道路两侧的高低。积雪会削弱哪些边界，又会使哪些形体更清晰？",
    "short": "沿路面向远处看，再比较道路两侧的高低。积雪会削弱哪些边界，又会使哪些形体更清晰？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "沿路面向远处看，再比较道路两侧的高低。积雪会削弱哪些边界，又会使哪些形体更清晰？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记这幅油画作于1869年，1954年由保罗·加歇捐赠。以“雪的效果”命名，把注意力从某一地标移向天气怎样改变视觉；地点仍然重要，却不必是唯一主角。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "把莫奈29厅《喜鹊》加入后面的步行行程。到那里再比较：同样是雪，画家怎样分别使用道路、栅栏和阴影组织空间？不用瞬间跳厅，也能带着问题继续走。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "沿路面向远处看，再比较道路两侧的高低。积雪会削弱哪些边界，又会使哪些形体更清晰？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/chemin-creux-effet-de-neige-375",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-136066",
    "zoneId": "0-11",
    "room": "11",
    "title": "基督降临灵薄狱",
    "original": "Le Christ aux limbes",
    "artist": "保罗·塞尚",
    "year": "约1869",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-christ-aux-limbes-136066",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 11",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/fqr1ci51m4u134w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-christ-aux-limbes-136066",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先看人物从暗处显现的方式，再看不同身体的大小是否一致。尺度差异会让你觉得这是连续空间，还是被组织起来的宗教图像？",
    "short": "先看人物从暗处显现的方式，再看不同身体的大小是否一致。尺度差异会让你觉得这是连续空间，还是被组织起来的宗教图像？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先看人物从暗处显现的方式，再看不同身体的大小是否一致。尺度差异会让你觉得这是连续空间，还是被组织起来的宗教图像？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "它原是塞尚家宅贾斯德布丰的壁画，后来从石膏墙面转移到画布。馆方说明它改编了塞巴斯蒂亚诺·德尔·皮翁博绘画的版画；强烈暗底与厚涂显示年轻塞尚并非一开始就只画苹果和山。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与同厅《水壶静物》比较：在宗教人物和日常器物之间，画面怎样借重量、明暗和颜料的厚薄建立形体？题材改变，不代表所有绘画问题都彻底更换。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先看人物从暗处显现的方式，再看不同身体的大小是否一致。尺度差异会让你觉得这是连续空间，还是被组织起来的宗教图像？"
    }
  },
  {
    "id": "collection-1479",
    "zoneId": "0-11",
    "room": "11",
    "title": "奥维尔的加歇医生之家",
    "original": "La Maison du docteur Gachet à Auvers",
    "artist": "保罗·塞尚",
    "year": "约1873",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-maison-du-docteur-gachet-auvers-1479",
    "inventoryNumber": "RF 1951 32",
    "locationText": "Rez-de-chaussée, Salle 11",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/odb1byhcpfutqps.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-maison-du-docteur-gachet-auvers-1479",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "把房屋、地面和植物分成几块主要形状，再看它们如何相接。房子是安稳地坐在空间里，还是被周围形体推挤？",
    "short": "把房屋、地面和植物分成几块主要形状，再看它们如何相接。房子是安稳地坐在空间里，还是被周围形体推挤？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "把房屋、地面和植物分成几块主要形状，再看它们如何相接。房子是安稳地坐在空间里，还是被周围形体推挤？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方把此画定在约1873年，1951年由保罗·加歇捐赠。画名提供人与地点的联系，但观看不能止于认出“名医的房子”：建筑表面也是画家处理色块与空间关系的机会。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与《水壶静物》比较一个房屋和一个器皿怎样占据空间。室外风景与室内静物在对象上很远，在观察形体相互支撑的方式上却可以相互启发。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "把房屋、地面和植物分成几块主要形状，再看它们如何相接。房子是安稳地坐在空间里，还是被周围形体推挤？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/la-maison-du-docteur-gachet-auvers-1479",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-979",
    "zoneId": "0-12",
    "room": "12",
    "title": "L.L.小姐肖像",
    "original": "Portrait de Mademoiselle L.L.",
    "artist": "詹姆斯·提索",
    "year": "1864",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-mademoiselle-ll-979",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 12",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/yog1buwxwrnikow.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-mademoiselle-ll-979",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay)",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "坐具几乎看不清，提索怎样让她坐得放松？",
    "short": "垂下的手、宽大的黑裙和红上衣先让你认出一种姿态。等看向背后的镜子，你才发现整个房间也被这道红色调动起来。",
    "chapters": [
      {
        "title": "从垂手找到一把看不清的椅子",
        "text": "左侧垂下的手顺着黑裙的边落下，右侧的手则停在裙面。坐具轮廓没有完整交代，双手和衣褶却把身体的重量讲清楚。红色的上衣和偏绿的墙形成强烈对照，墙纸的花纹只在几处用小红点应答。"
      },
      {
        "title": "1864年的衣着和更早的画法",
        "text": "馆方把这幅画放在提索从历史题材转向当代肖像的1864年。它还指出，红衣借用了当时一种军服的款式，垂手和镜子又使人联想到安格尔的肖像。画法有前史，衣服属于当下，模特身份则仍未确认。"
      },
      {
        "title": "在 12 厅比较人物与房间",
        "text": "转向提索《两姐妹》，看看两个人如何借距离和姿态被组织成一组。再看马奈《阳台》的栏杆，它像室内与街道之间的框。三幅都画同时代的人，分别用镜子、人物之间的距离和栏杆改变我们站在画外的位置。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 35,
      "label": "红上衣与暗绿的墙",
      "note": "把眼睛从袖口移到墙纸，比较衣服的大块红色与背景零散的小红花。"
    }
  },
  {
    "id": "collection-9994",
    "zoneId": "0-13",
    "room": "13",
    "title": "玛格丽特·德·加",
    "original": "Marguerite de Gas",
    "artist": "埃德加·德加",
    "year": "1858—1860",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/marguerite-de-gas-9994",
    "inventoryNumber": "RF 3585",
    "locationText": "Rez-de-chaussée, Salle 13",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/wja1butw28d5klc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/marguerite-de-gas-9994",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / René-Gabriel Ojéda",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先沿面部和衣领的边界观察，再看身体在画幅里占据的位置。哪一个小小的倾斜最影响整个人物的姿态？",
    "short": "先沿面部和衣领的边界观察，再看身体在画幅里占据的位置。哪一个小小的倾斜最影响整个人物的姿态？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先沿面部和衣领的边界观察，再看身体在画幅里占据的位置。哪一个小小的倾斜最影响整个人物的姿态？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "作品作于1858—1860年，后来由模特之子亨利·费弗尔收藏，1931年进入国家收藏。这样的流传记录让家庭肖像同时成为亲属关系与公共收藏的物证。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与德加《家庭肖像》比较：一个人单独出现时，与她被放进家庭群体时，观众会提出怎样不同的问题？亲属关系可以由档案确认，人物的内心却不能直接从姿势读出。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先沿面部和衣领的边界观察，再看身体在画幅里占据的位置。哪一个小小的倾斜最影响整个人物的姿态？"
    }
  },
  {
    "id": "collection-9996",
    "zoneId": "0-13",
    "room": "13",
    "title": "洛伦佐·帕甘斯与奥古斯特·德·加",
    "original": "Lorenzo Pagans et Auguste de Gas",
    "artist": "埃德加·德加",
    "year": "1871—1872",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lorenzo-pagans-et-auguste-de-gas-9996",
    "inventoryNumber": "RF 3736",
    "locationText": "Rez-de-chaussée, Salle 13",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/pvl1bvc9zcd845c.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lorenzo-pagans-et-auguste-de-gas-9996",
    "imageCredit": "© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "比较两个人的朝向和所占空间。画家用哪些姿态把他们组织成一个共同场面，而不是两张并排的小肖像？",
    "short": "比较两个人的朝向和所占空间。画家用哪些姿态把他们组织成一个共同场面，而不是两张并排的小肖像？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "比较两个人的朝向和所占空间。画家用哪些姿态把他们组织成一个共同场面，而不是两张并排的小肖像？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记此画作于1871—1872年，来自德加家族收藏，1933年通过卢浮宫之友协会捐赠进入国家收藏。画中的两个人有明确姓名，但他们的关系还要通过构图与档案共同理解。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "再看同厅《家庭肖像》里人物之间的距离：同处一个房间不等于参与同一种活动。尝试只用朝向、间隔和视线描述人物关系，再加入你知道的姓名。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "比较两个人的朝向和所占空间。画家用哪些姿态把他们组织成一个共同场面，而不是两张并排的小肖像？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/lorenzo-pagans-et-auguste-de-gas-9996",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-10782",
    "zoneId": "0-13",
    "room": "13",
    "title": "伊莱尔·德·加",
    "original": "Hilaire de Gas",
    "artist": "埃德加·德加",
    "year": "1857",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/hilaire-de-gas-10782",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 13",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/jlu1ci51m5zb5fk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/hilaire-de-gas-10782",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先找哪些部分被仔细处理，哪些地方仍然简略。未完成的区域是否使你更留意画家怎样逐步建立一张脸？",
    "short": "先找哪些部分被仔细处理，哪些地方仍然简略。未完成的区域是否使你更留意画家怎样逐步建立一张脸？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先找哪些部分被仔细处理，哪些地方仍然简略。未完成的区域是否使你更留意画家怎样逐步建立一张脸？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方明确登记它为未完成的油画，画心约25.7×20.8厘米，作于1857年。“未完成”在这里是作品状态记录，并不等于艺术价值不足；它让制作过程比完整肖像更容易显露。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "把它与同厅1855年《自画像》比较：完成度、尺寸与人物的重要性是否一定同步？观察不同处理密度，比把每个空白都解释成画家的故意更稳妥。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先找哪些部分被仔细处理，哪些地方仍然简略。未完成的区域是否使你更留意画家怎样逐步建立一张脸？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/it/opere/hilaire-de-gas-10782",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-9997",
    "zoneId": "0-13",
    "room": "13",
    "title": "自画像：手持炭笔",
    "original": "Portrait de l’artiste",
    "artist": "埃德加·德加",
    "year": "1855",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-9997",
    "inventoryNumber": "RF 2649",
    "locationText": "Rez-de-chaussée, Salle 13",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/tbh1butw2p5xo9s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-9997",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "寻找题名所说的炭笔工具，再看手、脸和身体之间的关系。画家让你先认识他的长相，还是先看见他作为画家的身份？",
    "short": "寻找题名所说的炭笔工具，再看手、脸和身体之间的关系。画家让你先认识他的长相，还是先看见他作为画家的身份？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "寻找题名所说的炭笔工具，再看手、脸和身体之间的关系。画家让你先认识他的长相，还是先看见他作为画家的身份？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "这件1855年的作品画在纸上，之后裱于画布。馆方另列题名“拿着炭笔夹的德加”。艺术工具进入肖像，使作品同时关于一个具体的人和一种正在建立的职业身份。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "带着“画家怎样展示自己”的问题，稍后步行看4厅库尔贝《绝望的人》。工具、表情和身体裁切都能塑造自我形象，但选择的修辞并不相同。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "寻找题名所说的炭笔工具，再看手、脸和身体之间的关系。画家让你先认识他的长相，还是先看见他作为画家的身份？"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/portrait-de-lartiste-9997",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-710",
    "zoneId": "0-14",
    "room": "14",
    "title": "瓦伦西亚的萝拉",
    "original": "Lola de Valence",
    "artist": "爱德华·马奈",
    "year": "1862",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lola-de-valence-710",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Salle 14",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/boe1butt48kn6ow.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lola-de-valence-710",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "热闹的裙花和安静的脸，哪一处先抓住你？",
    "short": "白披巾围出一张平静的脸，裙摆却密布红绿花纹。侧面的手、扇子和露出的鞋尖，让色块重新变成一位站在你面前的人。",
    "chapters": [
      {
        "title": "眼睛怎样经过一条花裙",
        "text": "从脸沿白披巾下行，能在肩头和脚边各找到一处亮色。红绿花纹在两处亮色之间铺开，扇骨和裙边把目光引向右下角。她的身体偏向一边，头却转向观众，衣服的平面节奏与人物短暂回身的动作同时被保留。"
      },
      {
        "title": "画一位表演者",
        "text": "馆方将这幅画定在1862年，题名保留了表演者的名字。马奈把舞台服装的颜色推得很响，却让背景沉下来，只留下人物站立所需的空间线索。这种取舍让我们同时面对一位具体的人和一片富有节奏的颜色。"
      },
      {
        "title": "转向后墙的《吹笛少年》",
        "text": "用裙花与红裤比较马奈的两种办法。《萝拉》的颜色碎成密集图案，《吹笛少年》的颜色收成几块整面。再看两幅画的地面如何接住鞋尖，你会发现衣着的平面处理可以变化，人物仍有站立的重量。"
      }
    ],
    "focus": {
      "x": 47,
      "y": 60,
      "label": "扇子与红绿裙花",
      "note": "扇骨的斜线切过细密的花纹，把目光引向下方露出的鞋尖。"
    },
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/lola-de-valence-710",
    "locationEvidenceSnapshot": "2 weeks ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "id": "collection-606",
    "zoneId": "0-18",
    "room": "18",
    "title": "圣马丁运河",
    "original": "Le Canal Saint Martin",
    "artist": "阿尔弗雷德·西斯莱",
    "year": "1872",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-canal-saint-martin-606",
    "inventoryNumber": "RF 1701",
    "locationText": "Rez-de-chaussée, Salle 18",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cxq1bx4a3be56ow.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-canal-saint-martin-606",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "沿水面向远处看，再寻找两岸的方向线。人造运河与自然河流相比，怎样给画家提供不同的空间骨架？",
    "short": "沿水面向远处看，再寻找两岸的方向线。人造运河与自然河流相比，怎样给画家提供不同的空间骨架？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "沿水面向远处看，再寻找两岸的方向线。人造运河与自然河流相比，怎样给画家提供不同的空间骨架？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "作品作于1872年，画心38×46.5厘米，来自莫罗-内拉通的捐赠。题材让水光与城市基础设施同时进入风景；我们不必把印象派风景只想成远离人的田园。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与18厅莫里索《捕蝶》比较：一处由运河边界组织空间，一处由人的活动引导视线。两幅都可以谈现代生活，但“现代”并不意味着画面必须充满机器。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "沿水面向远处看，再寻找两岸的方向线。人造运河与自然河流相比，怎样给画家提供不同的空间骨架？"
    },
    "pageModifiedAt": "2026-10-01"
  },
  {
    "id": "collection-990",
    "zoneId": "0-18",
    "room": "18",
    "title": "静物：桌上的水果",
    "original": "Nature morte : fruits sur une table",
    "artist": "爱德华·马奈",
    "year": "1864",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/nature-morte-fruits-sur-une-table-990",
    "inventoryNumber": "RF 1670",
    "locationText": "Rez-de-chaussée, Salle 18",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/njo1buwyfjq8fmo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/nature-morte-fruits-sur-une-table-990",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Franck Raux",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先把水果看成大小不同的形状，再观察桌面如何把它们托住。离开辨认水果名称，你还会怎样描述这幅画的重心？",
    "short": "先把水果看成大小不同的形状，再观察桌面如何把它们托住。离开辨认水果名称，你还会怎样描述这幅画的重心？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先把水果看成大小不同的形状，再观察桌面如何把它们托住。离开辨认水果名称，你还会怎样描述这幅画的重心？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记此画作于1864年，1906年随莫罗-内拉通捐赠进入国家收藏。今日打开的逐件页标18厅，而部分检索摘要仍保留29厅；本条依逐件页归入18厅，并保留这一版本差异。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "日后步行到11厅塞尚《水壶静物》再比较。两个画家怎样从普通桌面发展出各自的形体关系？静物让你暂时放下故事，把注意力交还给轮廓、间隔与颜料。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先把水果看成大小不同的形状，再观察桌面如何把它们托住。离开辨认水果名称，你还会怎样描述这幅画的重心？"
    }
  },
  {
    "id": "collection-69378",
    "zoneId": "0-lille-2",
    "room": "lille2",
    "title": "珀尔修斯",
    "original": "Persée",
    "artist": "约瑟夫·布朗",
    "year": "1869",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/persee-69378",
    "inventoryNumber": "RF 343",
    "locationText": "Rez-de-chaussée, Galerie Lille 2",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/otc1bx9b0gjns74.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/persee-69378",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先沿英雄身体的方向观察，再寻找题名之外能辨认神话的道具。没有这些标志，动作本身还能传达多少故事？",
    "short": "先沿英雄身体的方向观察，再寻找题名之外能辨认神话的道具。没有这些标志，动作本身还能传达多少故事？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先沿英雄身体的方向观察，再寻找题名之外能辨认神话的道具。没有这些标志，动作本身还能传达多少故事？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "这件1869年的油画高302厘米，1870年由国家购入。巨大画幅把神话人物变成与观众身体发生关系的形象；屏幕缩略图容易把它误看成普通插图。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "与里尔画廊2中的《贞洁的苏珊娜》比较：两种古代或宗教题材怎样赋予人体不同的动作与观看关系？先区分你实际看到的姿态和你从故事中补入的情节。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先沿英雄身体的方向观察，再寻找题名之外能辨认神话的道具。没有这些标志，动作本身还能传达多少故事？"
    }
  },
  {
    "id": "collection-468",
    "zoneId": "0-lille-2",
    "room": "lille2",
    "title": "贞洁的苏珊娜",
    "original": "La Chaste Suzanne",
    "artist": "让-雅克·埃内尔",
    "year": "1864",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-chaste-suzanne-468",
    "inventoryNumber": "",
    "locationText": "Rez-de-chaussée, Galerie Lille 2",
    "checkedAt": "2026-11-12",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/dwh1butrbphv1hc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-chaste-suzanne-468",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "question": "先看人物怎样面对或避开画外，再比较身体与环境的明暗。画家的取景会让观看者处在怎样的位置？",
    "short": "先看人物怎样面对或避开画外，再比较身体与环境的明暗。画家的取景会让观看者处在怎样的位置？",
    "chapters": [
      {
        "title": "先从画面提出问题",
        "text": "先看人物怎样面对或避开画外，再比较身体与环境的明暗。画家的取景会让观看者处在怎样的位置？"
      },
      {
        "title": "把作品放回它的时代",
        "text": "馆方登记此画作于1864年，并在1865年沙龙由国家购入。宗教故事给人物提供身份，也提出观看与被观看的问题；不能因为题名强调“贞洁”，便省去对画面观看关系的分析。"
      },
      {
        "title": "带着这个问题继续逛",
        "text": "回想3厅的维纳斯题材：同样描绘人体，神话与宗教叙事怎样改变观众被允许观看的理由？比较题名、姿势和背景，可以把形式分析与图像的社会语境连起来。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体观看",
      "note": "先看人物怎样面对或避开画外，再比较身体与环境的明暗。画家的取景会让观看者处在怎样的位置？"
    }
  }
];

;
// orsay-collection-upper.js
// Supplementary room reading records checked 2026-11-12. Wall positions are unverified.
// Official-page location records and indexed location candidates remain distinct.
window.ORSAY_COLLECTION_UPPER_ADDITIONS = [
  {
    "room": "29",
    "title": "草地上的午餐：左侧残片",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-10737",
    "id": "collection-10737",
    "original": "Le Déjeuner sur l'herbe",
    "year": "1865–1866",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ulr1bvfafcqmr1c.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-10737",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Sylvie Chan-Liat",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1957 7",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "为什么画面像被切断了？",
    "short": "这不是一幅本来就如此狭长的画，而是莫奈巨幅《草地上的午餐》留下的左侧残片。",
    "chapters": [
      {
        "title": "从边缘看一幅画",
        "text": "先沿画布的四条边寻找人物与树木怎样被截断。把截断当作线索：这里的构图来自一张更大的画，不能把残片的边界全都解释成画家最初的选择。"
      },
      {
        "title": "一幅作品的物质经历",
        "text": "馆方档案说明，原作因潮湿损坏，莫奈于 1884 年把它裁开。眼前高 418 厘米的残片把人物保留到接近真人尺度；画布的保存经历也改变了后人能看见的内容。"
      },
      {
        "title": "与中央残片相互补看",
        "text": "再看同名的中央残片，比较人物的尺度和视线方向，尝试想象原画如何连接。两块实物分别登记，不能为了让构图完整而把缺失部分补成确定图像。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "为什么画面像被切断了？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "29",
    "title": "草地上的午餐：中央残片",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-25651",
    "id": "collection-25651",
    "original": "Le Déjeuner sur l'herbe",
    "year": "1865–1866",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cxp1buwwcpexhy8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-25651",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Sylvie Chan-Liat",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一场野餐为什么要画成巨幅？",
    "short": "莫奈想把现代人的户外聚会画到纪念性尺度。这块中央残片保留了计划的一部分。",
    "chapters": [
      {
        "title": "野餐也能占据大画幅",
        "text": "先比较人物与食物在画面中的大小，再留意目光如何在人群之间移动。一个普通的郊游主题，被放大后会让观者像站进聚会，而不只是旁观小幅风景。"
      },
      {
        "title": "向马奈提出的回应",
        "text": "馆方介绍把这项 1865–1866 年计划视为对马奈同名作品的致意与挑战。原画超过四米高、六米宽，最后在沙龙开幕前被放弃，后来受潮并遭裁切。"
      },
      {
        "title": "别把两位画家的午餐混在一起",
        "text": "可把马奈的《草地上的午餐》加入行程，等走到对应展区再比较：题目相近，人物与风景的关系、画幅和作品的命运却不同。馆方逐件页正文标注 29 厅，实际墙位与当日在展状态仍未现场核验。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一场野餐为什么要画成巨幅？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/le-dejeuner-sur-lherbe-25651",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "29",
    "title": "埃特勒塔的汹涌海面",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/grosse-mer-etretat-995",
    "id": "collection-995",
    "original": "Grosse mer à Etretat",
    "year": "1868–1869",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/pna1butvyr2gq74.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/grosse-mer-etretat-995",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Franck Raux",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1678",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "海浪的力量怎样进入一块静止画布？",
    "short": "先看海面、岸线与天空如何分配画幅，再寻找使你感到波动的笔触方向。",
    "chapters": [
      {
        "title": "用方向感看海",
        "text": "暂时不辨认每一朵浪花，只沿明暗交界移动视线。哪些线把目光推向岸边，哪些又把它带回海面？这种观看方式比先寻找照片般的细节更接近绘画的组织。"
      },
      {
        "title": "印象派之前的天气研究",
        "text": "馆方把这幅埃特勒塔海景定在 1868–1869 年。它早于 1874 年第一次印象派展览，提醒我们：新画法的形成是连续试验，并非某一天突然出现。"
      },
      {
        "title": "同一地点的两种天气",
        "text": "与《喜鹊》比较，一个题目是海浪，一个是积雪。分别指出能让你感到躁动或安静的画面证据；这种感受来自构图和笔触，不能充当当年天气的测量。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "海浪的力量怎样进入一块静止画布？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "29",
    "title": "卡里耶尔圣但尼",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/carrieres-saint-denis-996",
    "id": "collection-996",
    "original": "Carrières-Saint-Denis",
    "year": "1872",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ito1bvojcq89y4g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/carrieres-saint-denis-996",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "画名为什么也会被修正？",
    "short": "这幅 1872 年风景曾被错误称作《韦特伊》。地点的考证会改变我们理解画家活动的方式。",
    "chapters": [
      {
        "title": "先看风景的结构",
        "text": "把画面暂时分成天空、陆地与水面，观察哪一部分占据最多空间。再看岸边形体与倒影是否以同样清楚的轮廓出现。"
      },
      {
        "title": "从旧名称回到档案",
        "text": "奥赛档案保留了曾误称《韦特伊》的记录，同时采用《卡里耶尔圣但尼》这一标题。画名不是永远可靠的现场标签，也需要和研究、签名及收藏记录一起核对。"
      },
      {
        "title": "与阿让特伊比较",
        "text": "在其他莫奈河景前，比较河岸如何引导视线，而不要只按地点给风景分类。这里的地点与年代有档案依据；英文逐件页正文标注 29 厅，不能据此推定实际墙位。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "画名为什么也会被修正？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/carrieres-saint-denis-996",
    "locationEvidenceSnapshot": "4 weeks ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约四周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "29",
    "title": "一块肉",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/nature-morte-le-quartier-de-viande-992",
    "id": "collection-992",
    "original": "Nature morte : le quartier de viande",
    "year": "约 1864",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zkl1buwygaq4clc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/nature-morte-le-quartier-de-viande-992",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Sylvie Chan-Liat",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "莫奈为什么也画一块肉？",
    "short": "这幅约 1864 年的小静物，让我们看到花园与河流之外的莫奈。",
    "chapters": [
      {
        "title": "小题材，大的观看",
        "text": "只看物体与背景交界，尝试分辨体积是由轮廓还是明暗托起。再找一处最有重量感的颜色，说明它为什么让普通食物变得值得停留。"
      },
      {
        "title": "先别用流派限制画家",
        "text": "馆方记录它是 24 × 33 厘米的布面油画，经莫罗-内拉东 1906 年捐赠进入国家收藏。作品比后来熟悉的花田、睡莲更早，也更小。"
      },
      {
        "title": "和花田换一种距离",
        "text": "回看《罂粟花》时，比较同一个画家怎样处理一块近距离物体和一片远近展开的土地。题材改变，判断笔触与体积关系的方法仍能沿用。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "莫奈为什么也画一块肉？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "29",
    "title": "扎安丹",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/zaandam-1015",
    "id": "collection-1015",
    "original": "Zaandam",
    "year": "1871",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/pij1butly3h1m00.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/zaandam-1015",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Sylvie Chan-Liat",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1673",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "水边的城市怎样成为一片颜色？",
    "short": "《扎安丹》记录的是荷兰题材。先看水与岸边形体怎样在横向画幅中相互回应。",
    "chapters": [
      {
        "title": "让倒影带你看第二遍",
        "text": "先看岸上的建筑和树，再在水中寻找与它们呼应的形状。倒影不是逐项复印：边缘、间距与颜色的变化，会让水面获得自己的节奏。"
      },
      {
        "title": "地点与年代都有记录",
        "text": "馆方将画定为 1871 年，另有《荷兰运河》这一题名。画中地点说明莫奈的风景经验不限于巴黎郊区；但单一作品不能概括整个荷兰的城市生活。"
      },
      {
        "title": "一条河如何连接多次旅行",
        "text": "与阿让特伊、维莱港的河景相比较，分别注意地平线和水面比例。把地点放进创作历程，再由画面检查哪里改变了，而不是把所有水景都叫作同一种光。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "水边的城市怎样成为一片颜色？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "18",
    "title": "马尔利勒鲁瓦的雪",
    "artist": "阿尔弗雷德·西斯莱",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-neige-marly-le-roi-579",
    "id": "collection-579",
    "original": "La Neige à Marly-le-Roi",
    "year": "1875",
    "zoneId": "0-18",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/crc1bvxezq9kpfk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-neige-marly-le-roi-579",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Adrien Didierjean",
    "locationText": "Rez-de-chaussée, Salle 18",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "雪景里的白色真的一样吗？",
    "short": "西斯莱 1875 年的马尔利勒鲁瓦雪景，可以与莫奈《喜鹊》一起练习辨认冷暖与深浅。",
    "chapters": [
      {
        "title": "从白色里找差别",
        "text": "先找一处亮雪和一处暗雪，比较它们相对周围物体的颜色。再顺着道路或建筑的边界看深度如何出现，别急着把阴影统一叫作灰。"
      },
      {
        "title": "作品与收藏者",
        "text": "馆方档案把它记录为 1875 年布面油画，并记入莫罗-内拉东 1906 年捐赠。收藏者的选择让来自不同画家的雪景进入同一座博物馆。"
      },
      {
        "title": "两张雪景不必给出同一个答案",
        "text": "和《喜鹊》分别比较路面方向、天空比例与暗色形体。两幅画的共同题材有助于发现差异；法文逐件页正文标注底层 18 厅，已纠正旧索引的 29 厅关联；与《喜鹊》的比较需要走到五层，不能视为同厅相邻。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "雪景里的白色真的一样吗？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/la-neige-marly-le-roi-579",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。",
    "locationCorrection": "旧搜索索引关联五层29厅；本轮法文逐件页正文标底层18厅，以正文修正作品册归属。"
  },
  {
    "room": "29",
    "title": "丁香：阴天",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lilas-temps-gris-1013",
    "id": "collection-1013",
    "original": "Lilas, temps gris",
    "year": "1872–1873",
    "zoneId": "5-29",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/vew1czhokttc6e8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lilas-temps-gris-1013",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Adrien Didierjean",
    "locationText": "Niveau supérieur, Salle 29",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "阴天的花园怎样吸引目光？",
    "short": "莫奈在 1872–1873 年画下丁香。没有强烈阳光时，也可以观察色块与边缘如何组织花园。",
    "chapters": [
      {
        "title": "寻找被枝叶遮住的空间",
        "text": "先顺着植物的外缘看它占据了多少画幅，再留意哪些形体露出、哪些被遮挡。花园的深度可以来自遮挡关系，不必依靠一条明显的道路。"
      },
      {
        "title": "不只画晴天的光",
        "text": "题名明确保留了阴天这一条件。把它与晴日题材并读，可以看到光照问题不仅是明亮颜色，也包括低反差之下如何辨认不同的物体。"
      },
      {
        "title": "从花丛走向花田",
        "text": "在《罂粟花》前再比较花点与整体色域：花可以是近处一团树丛，也可以成为整个坡面的节奏。英文逐件页正文标注 29 厅，但没有给出与另一幅作品的实际相邻关系。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "阴天的花园怎样吸引目光？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/lilas-temps-gris-1013",
    "locationEvidenceSnapshot": "2 weeks ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "30",
    "title": "公寓室内",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/interieur-dappartement-1093",
    "id": "collection-1093",
    "original": "Intérieur d'appartement",
    "year": "1875",
    "zoneId": "5-30",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cmz1butmyq8m7og.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/interieur-dappartement-1093",
    "imageCredit": "© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 30",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "画家怎样让你一步步走进室内？",
    "short": "窗帘、器物与人物组成几重观看距离。先从明亮的前景看向深处。",
    "chapters": [
      {
        "title": "一层套着一层的房间",
        "text": "沿前景装饰向后看，寻找人物与门洞的相对位置。前景的细节可以吸引你停住，也可以像一道边框，把目光送进更暗的内部。"
      },
      {
        "title": "莫奈的家庭空间",
        "text": "馆方介绍指出，画中孩子是让·莫奈，深处人物可能是卡米耶。作品作于 1875 年的阿让特伊；这里的可能身份应保留，不能写成确定的家庭合照。"
      },
      {
        "title": "把室内和河面相比较",
        "text": "同一位画家在河景里以水面铺开空间，在这里用遮挡和明暗叠出距离。走到同厅另一幅莫奈前，比较视线究竟被什么带向远处。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "画家怎样让你一步步走进室内？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "31",
    "title": "上楼的舞者",
    "artist": "埃德加·德加",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/danseuses-montant-un-escalier-1143",
    "id": "collection-1143",
    "original": "Danseuses montant un escalier",
    "year": "1886–1890",
    "zoneId": "5-31",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/mlf1butntbmyiyo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/danseuses-montant-un-escalier-1143",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 31",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一排舞者为什么像连续的动作？",
    "short": "这幅横向小画把舞者与楼梯放在一起，可以练习从重复姿态中看运动。",
    "chapters": [
      {
        "title": "重复与差异",
        "text": "沿画面依次寻找人物，比较相邻姿态有何变化。不要先把每个人当成独立肖像：同一类衣裙和动作如何在长画幅中连接，也是主题。"
      },
      {
        "title": "从舞台转向通行空间",
        "text": "馆方将这幅油画定在 1886–1890 年，画布高 39 厘米、宽 89.5 厘米。楼梯上的片段与正式演出的正面观看不同，它把后台的移动变成了绘画。"
      },
      {
        "title": "与舞蹈课比较",
        "text": "在《舞蹈课》前寻找停顿和等候，再回来看这幅画的前进感。两件都有舞者，但身体如何占据空间并不一样。英文逐件页正文标注 31 厅，墙位和挂画次序未核。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一排舞者为什么像连续的动作？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/danseuses-montant-un-escalier-1143",
    "locationEvidenceSnapshot": "3 weeks ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约三周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "31",
    "title": "歌剧院乐队",
    "artist": "埃德加·德加",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lorchestre-de-lopera-10001",
    "id": "collection-10001",
    "original": "L'Orchestre de l'Opéra",
    "year": "约 1870",
    "zoneId": "5-31",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/isc1butmnodileo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lorchestre-de-lopera-10001",
    "imageCredit": "© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 31",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "看歌剧，为什么先看到乐队？",
    "short": "德加把观众容易忽视的乐池放到前面，让演出的空间从下方展开。",
    "chapters": [
      {
        "title": "换一个观看席位",
        "text": "先看乐手与乐器，再注意舞台人物如何进入画面。哪个部分被裁掉，哪个部分更清楚？画框的切边会改变一场演出里谁成为主角。"
      },
      {
        "title": "具体的演出劳动",
        "text": "馆方把作品定在约 1870 年，并在收藏经历中记有乐手德西雷·迪奥。画面不仅是舞蹈的伴奏，也让表演背后的工作者获得可见的位置。"
      },
      {
        "title": "与舞蹈课走成一组",
        "text": "再去看《舞蹈课》，比较乐池、排练室和舞台三个空间。德加对表演的兴趣可以由这些观看角度理解，不能只用“爱画舞女”概括。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "看歌剧，为什么先看到乐队？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "32",
    "title": "身着舞会礼服的年轻女子",
    "artist": "贝尔特·莫里索",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/jeune-femme-en-toilette-de-bal-306",
    "id": "collection-306",
    "original": "Jeune femme en toilette de bal",
    "year": "1879",
    "zoneId": "5-32",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/pes1butpi9c13wg.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/jeune-femme-en-toilette-de-bal-306",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 32",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "礼服肖像一定要画得光滑整齐吗？",
    "short": "莫里索把盛装女子画得轻快而开放，衣饰与周围环境之间可以找到相近的形状。",
    "chapters": [
      {
        "title": "服饰怎样接到背景",
        "text": "先沿领口与肩部看轮廓是清楚还是松动，再比较衣饰和周围植物的处理。人物可以通过相似的笔触融入环境，而不必被整齐地剪出来。"
      },
      {
        "title": "画家之间的认可",
        "text": "馆方介绍记载，此作参加 1880 年第五次印象派展览，曾被德·尼蒂斯购藏，后经迪雷进入国家收藏。作品的流传显示认可来自画家、批评家与公共收藏多个环节。"
      },
      {
        "title": "与正式肖像比较",
        "text": "记住这里的边缘和笔触，走到一幅沙龙肖像前再看服装怎样被描绘。比较画法即可，不必从衣着推断模特的性格；法文逐件页正文标注 32 厅，实际墙位未核。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "礼服肖像一定要画得光滑整齐吗？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/jeune-femme-en-toilette-de-bal-306",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "32",
    "title": "小屋：粉红色房子",
    "artist": "卡米耶·毕沙罗",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-chalet-la-maison-rose-357",
    "id": "collection-357",
    "original": "Le Chalet, la Maison Rose",
    "year": "1870",
    "zoneId": "5-32",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ikn1bx92zusuduo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-chalet-la-maison-rose-357",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 32",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一座普通房子怎样成为风景的中心？",
    "short": "毕沙罗的《小屋：粉红色房子》把建筑当成组织乡间空间的线索。",
    "chapters": [
      {
        "title": "先找形体之间的连接",
        "text": "比较房屋、树木与道路的大小和遮挡关系。哪一条边最稳定，哪一片颜色最容易向周围扩散？建筑可以提供尺度，却未必统治整幅画。"
      },
      {
        "title": "1870 年的毕沙罗",
        "text": "馆方将作品定为 1870 年布面油画，并记录 1937 年佩尔索纳兹遗赠。这个时间点早于第一次印象派集体展，便于观察风景实验如何逐步形成。"
      },
      {
        "title": "房屋与田地的不同重量",
        "text": "与《白霜》比较，房屋的几何边界和耕地的斜线会怎样改变观看节奏？两件作品可以相互解释，但本件 32 厅关联尚需正文确认。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一座普通房子怎样成为风景的中心？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/le-chalet-la-maison-rose-357",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "32",
    "title": "白霜",
    "artist": "卡米耶·毕沙罗",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/gelee-blanche-368",
    "id": "collection-368",
    "original": "Gelée blanche",
    "year": "1873",
    "zoneId": "5-32",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/yef1buwtw6ejym8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/gelee-blanche-368",
    "imageCredit": "© RMN-Grand Palais (musée d'Orsay) / Franck Raux",
    "locationText": "Niveau supérieur, Salle 32",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "为什么这片冬田看起来有重量？",
    "short": "在《白霜》中，田垄、人物和厚重的笔触一起组织冬日的土地。",
    "chapters": [
      {
        "title": "沿田垄走",
        "text": "先用目光追踪地面的斜向线条，再找到背着重物的人。人物所处的位置、行进方向和周围的土地，能使身体的用力显得具体。"
      },
      {
        "title": "不只有轻盈的印象派",
        "text": "馆方介绍指出，毕沙罗采用刮刀与密集笔触，使景观显得紧实。作品画于 1873 年，并参加 1874 年首次印象派展；同一群体内部并没有唯一的表面效果。"
      },
      {
        "title": "与莫奈的雪比较",
        "text": "《喜鹊》与《白霜》都涉及寒冷，却可让人感到不同的空气和地面质地。请各找一处画面依据，再表达感受。西班牙文逐件页正文标注 32 厅，实际墙位未核。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "为什么这片冬田看起来有重量？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/es/obras/gelee-blanche-368",
    "locationEvidenceSnapshot": "2 weeks ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "32",
    "title": "阿尔及利亚风景：野女人峡谷",
    "artist": "奥古斯特·雷诺阿",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/paysage-algerien-le-ravin-de-la-femme-sauvage-1158",
    "id": "collection-1158",
    "original": "Paysage algérien, le ravin de la femme sauvage",
    "year": "1881",
    "zoneId": "5-32",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/kab1buwqxrp9p0g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/paysage-algerien-le-ravin-de-la-femme-sauvage-1158",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Tony Querrec",
    "locationText": "Niveau supérieur, Salle 32",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "换一个地方，画法会怎样变化？",
    "short": "雷诺阿在 1881 年描绘阿尔及利亚峡谷。地点并不只提供题名，也为光、植被和地形提出新的问题。",
    "chapters": [
      {
        "title": "沿地形寻找层次",
        "text": "先辨认远近层次，再观察植物与岩石的边缘是否用相同笔触处理。不要仅凭画名想象异域气氛，先指出实际可见的形状与颜色。"
      },
      {
        "title": "标题不是地方全貌",
        "text": "馆方记录作品的年代、地点题名及材料。它呈现的是一位画家的取景与处理，不能据一幅风景概括当地人的生活或整片地区的文化。"
      },
      {
        "title": "和法国郊外放在一起看",
        "text": "与雷诺阿的七叶树风景比较，哪些处理仍然相似，哪些因题材变化而不同？跨地点比较能检验“个人画法”的含义；英文逐件页正文标注 32 厅，实际墙位未核。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "换一个地方，画法会怎样变化？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/paysage-algerien-le-ravin-de-la-femme-sauvage-1158",
    "locationEvidenceSnapshot": "2 days ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两天前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "32",
    "title": "三位持阳伞的女人",
    "artist": "玛丽·布拉克蒙",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/trois-femmes-aux-ombrelles-78037",
    "id": "collection-78037",
    "original": "Trois femmes aux ombrelles",
    "year": "1880",
    "zoneId": "5-32",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/smb1bvf2cnmyn6o.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/trois-femmes-aux-ombrelles-78037",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 32",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "三把阳伞怎样把人物连在一起？",
    "short": "先在三位人物之间寻找反复出现的形状，再看每个人与环境的关系。",
    "chapters": [
      {
        "title": "让重复变成节奏",
        "text": "比较阳伞的方向、人物的站位以及相互遮挡。相似形状并不意味着整齐排列；细小差别可以让一组人看起来既有联系又各自独立。"
      },
      {
        "title": "把名字放回印象派",
        "text": "馆方记录这是玛丽·布拉克蒙 1880 年的作品，高约 141 厘米。把作者的姓名与作品联系起来，有助于避免只记住少数最常见的印象派男性画家。"
      },
      {
        "title": "与两幅莫奈阳伞画比较",
        "text": "可以把莫奈的左右转身阳伞人物加入行程，步行抵达后再比较：单个人如何面对光，三个人又怎样构成一个群体。馆方只给出本作的厅号，没有真实墙位。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "三把阳伞怎样把人物连在一起？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "34",
    "title": "维莱港的塞纳河",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-seine-port-villez-21123",
    "id": "collection-21123",
    "original": "La Seine à Port-Villez",
    "year": "约 1890",
    "zoneId": "5-34",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cja1buwqj8tzxr4.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-seine-port-villez-21123",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 34",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "河面怎样把一座小岛变成形状？",
    "short": "这幅约 1890 年的河景另有《小岛》这一旧题名，可从水、陆与倒影的关系开始看。",
    "chapters": [
      {
        "title": "看水面的空白与密度",
        "text": "先比较水面与陆地占据的面积，再寻找一处反射最清楚和一处最破碎的区域。画面可以同时让你看见景物，也让你注意颜料本身。"
      },
      {
        "title": "画名与收藏路径",
        "text": "馆方档案保留两个标题，并记录作品曾进入卡蒙多收藏，后于 1911 年遗赠国家。多重标题让人看到目录编写如何逐步描述同一件实物。"
      },
      {
        "title": "把河景放在时间里",
        "text": "与 1870 年代的阿让特伊题材比较，可以观察水面与岸线的处理，而不是预设晚年一定更抽象。差异应当从两张画中找出。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "河面怎样把一座小岛变成形状？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "34",
    "title": "粉红色七叶树",
    "artist": "奥古斯特·雷诺阿",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/les-marronniers-roses-10317",
    "id": "collection-10317",
    "original": "Les Marronniers roses",
    "year": "1881",
    "zoneId": "5-34",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/twe1butprcb8y1s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/les-marronniers-roses-10317",
    "imageCredit": "© Musée d’Orsay, dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 34",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "花树与铁路桥可以属于同一片风景吗？",
    "short": "《粉红色七叶树》在馆方档案中另有《沙图铁路桥》的题名，两种命名把注意力引向不同对象。",
    "chapters": [
      {
        "title": "让标题暂时换位",
        "text": "先按花树寻找画面的重心，再按铁路桥寻找它。画面并没有改变，但你组织所见的方式会变；这正是标题影响观看的一个小实验。"
      },
      {
        "title": "自然与日常设施",
        "text": "这幅 1881 年作品来自卡耶博特遗赠。以普通郊区为对象，意味着树木和交通设施可以一起进入风景，不必把现代物件排除在自然之外。"
      },
      {
        "title": "与莫奈的桥比较",
        "text": "在莫奈《阿让特伊桥》前，再看桥是坚实的结构还是色彩节奏的一部分。英文逐件页正文标注 34 厅，不能由厅号推定两画相邻。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "花树与铁路桥可以属于同一片风景吗？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/pont-du-chemin-de-fer-chatou-10317",
    "locationEvidenceSnapshot": "last week",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约一周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "34",
    "title": "贝勒岛海岸的暴风雨",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/tempete-cotes-de-belle-ile-1181",
    "id": "collection-1181",
    "original": "Tempête, côtes de Belle-Ile",
    "year": "1886",
    "zoneId": "5-34",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/utx1butnyqpf2o0.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/tempete-cotes-de-belle-ile-1181",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Adrien Didierjean",
    "locationText": "Niveau supérieur, Salle 34",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 3163",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "暴风雨如何改变岸边的形状？",
    "short": "莫奈 1886 年的贝勒岛海岸题材，让波浪与岩石互相衬出力量。",
    "chapters": [
      {
        "title": "辨认稳定与不稳定",
        "text": "先找岩石的边缘，再找浪花最容易散开的边缘。两种形体的对照，可以让你在静止的画上辨认坚硬与流动。"
      },
      {
        "title": "旅行中的风景研究",
        "text": "馆方将画定为 1886 年，记录其由加斯东·米容遗赠进入国家收藏。题名说明具体海岸与天气主题；画面并不提供真实风速或海况数据。"
      },
      {
        "title": "与埃特勒塔的海比较",
        "text": "同样看海，早期《汹涌海面》和这幅作品怎样分别安排天空、岸与水？先找构图差异，再考虑年代变化，避免把每处粗笔触都简单等同于情绪。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "暴风雨如何改变岸边的形状？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "35",
    "title": "挪威式小舟上",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/en-norvegienne-1179",
    "id": "collection-1179",
    "original": "En norvégienne",
    "year": "约 1887",
    "zoneId": "5-35",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/vfk1c7xda942gio.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/en-norvegienne-1179",
    "imageCredit": "photo musée d'Orsay / rmn © GrandPalaisRmn (Musée d'Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 35",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1944 20",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一条小舟怎样把几个人带进同一片水色？",
    "short": "题名中的挪威式指的是舟型；馆方另称此画《吉维尼的小舟》，不是一幅挪威旅行风景。",
    "chapters": [
      {
        "title": "从船缘看人物",
        "text": "顺着船的轮廓寻找人物与水面的分界，再看衣裙、倒影与水色之间如何联系。横向船身可以稳住空间，水面笔触则让它显得轻浮。"
      },
      {
        "title": "题名可能造成误会",
        "text": "馆方把作品定在约 1887 年，地点索引指向吉维尼，人物索引列出奥舍德家的女儿们。把题名、地点和人物分别核对，能避免只凭一个词编出旅程。"
      },
      {
        "title": "与河岸上的人比较",
        "text": "在《花园中的女人们》前再观察人物如何融入环境：一幅在陆地树荫里，一幅在水上。比较问题是光与空间如何包围身体。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一条小舟怎样把几个人带进同一片水色？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "35",
    "title": "费康的悬崖",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/falaise-de-fecamp-75417",
    "id": "collection-75417",
    "original": "Falaise de Fécamp",
    "year": "1897",
    "zoneId": "5-35",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/isl1buzwp90m79c.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/falaise-de-fecamp-75417",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 35",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一幅风景的背后为何还有待解的历史？",
    "short": "《费康的悬崖》既是莫奈的海岸风景，也是一件 MNR 托管作品，不能把托管写成普通购藏。",
    "chapters": [
      {
        "title": "把地平线作为参照",
        "text": "先比较悬崖、海与天空的比例，再看近处和远处边缘如何改变。画家选择的距离会影响悬崖显得像坚硬体量，还是被光分解的色面。"
      },
      {
        "title": "日期与来源保留分歧",
        "text": "馆方主记录为 1897 年，同时注明研究者维尔登斯坦提出 1896 年。它在二战后于德国寻回，1950 年交由法国国家博物馆保管，编号 MNR 223。"
      },
      {
        "title": "观看也包括保留问题",
        "text": "欣赏画面不妨与来源研究并行。MNR 编号提醒我们，现保存于博物馆与所有权已经明确并非一回事；本条不推断尚未有证据的原主人。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一幅风景的背后为何还有待解的历史？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "35",
    "title": "挪威的科尔索斯山",
    "artist": "克洛德·莫奈",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-mont-kolsaas-en-norvege-1290",
    "id": "collection-1290",
    "original": "Le Mont Kolsaas en Norvège",
    "year": "1895",
    "zoneId": "5-35",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/goj1buztexbjc00.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-mont-kolsaas-en-norvege-1290",
    "imageCredit": "© RMN-Grand Palais (musée d’Orsay) / Adrien Didierjean",
    "locationText": "Niveau supérieur, Salle 35",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1967 7",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "雪山怎样用颜色显出体积？",
    "short": "莫奈的 1895 年挪威山景，可以与平地雪景比较：同样的雪，尺度和轮廓却完全不同。",
    "chapters": [
      {
        "title": "从山体轮廓到色块",
        "text": "先沿山与天空的交界看一圈，再找山体内颜色的分区。试着判断哪些变化让你感觉到起伏，哪些只是光照差别。"
      },
      {
        "title": "旅行与延续的题目",
        "text": "馆方记录作品作于 1895 年，1967 年购入。山地题材带来新的形体，但观察雪色、空气和距离的问题，与莫奈其他风景存在连续性。"
      },
      {
        "title": "回到喜鹊的雪地",
        "text": "把这张宽约一米的山景与《喜鹊》的栅栏、积雪相比较。一个用山体，一个用日常物件给雪提供尺度；这种差别比简单说两幅都冷更具体。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "雪山怎样用颜色显出体积？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "38",
    "title": "正面模特",
    "artist": "乔治·修拉",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-face-533",
    "id": "collection-533",
    "original": "Poseuse de face",
    "year": "1887",
    "zoneId": "5-38",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ism1buzxl08lb8g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-face-533",
    "imageCredit": "© GrandPalaisRmn (musée d'Orsay) / Adrien Didierjean",
    "locationText": "Niveau supérieur, Salle 38",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一个站姿怎样成为色彩研究？",
    "short": "这是一块只有约 25 厘米高的木板油画。先从整体姿态看，再逐渐观察表面的颜色组织。",
    "chapters": [
      {
        "title": "站姿与背景互相塑造",
        "text": "比较身体左右两侧与背景的交界，看看轮廓是否处处同样明显。人物的立体感可以由相邻色调形成，而不是只靠一条外轮廓。"
      },
      {
        "title": "连画框也成为作品的一部分",
        "text": "馆方明确记载画框由修拉绘制。作品的观看范围因此可以延伸到边缘；屏幕复制图若没有完整画框，就不能代替对这一事实的实物观察。"
      },
      {
        "title": "与背面模特比较",
        "text": "在《背面模特》前重做同样的观察，比较背向与面向时哪些结构最先抓住视线。英文逐件页正文快照标注 38 厅；该快照约两个月前抓取，不等于当日现场。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一个站姿怎样成为色彩研究？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/poseuse-de-face-533",
    "locationEvidenceSnapshot": "2 months ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两个月前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "38",
    "title": "大碗岛星期天下午：习作",
    "artist": "乔治·修拉",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/etude-pour-un-dimanche-apres-midi-lile-de-la-grande-jatte-3010",
    "id": "collection-3010",
    "original": "Etude pour \"Un dimanche après-midi à l'île de la Grande Jatte\"",
    "year": "1884–1886",
    "zoneId": "5-38",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/esp1buwo9rl9yrk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/etude-pour-un-dimanche-apres-midi-lile-de-la-grande-jatte-3010",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 38",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "小习作与大名作是什么关系？",
    "short": "这件木板油画是《大碗岛星期天下午》的细节习作，不是芝加哥所藏巨幅原作的缩小复制。",
    "chapters": [
      {
        "title": "把习作当作一次选择",
        "text": "先注意这块 16 × 25 厘米木板包含哪些形体、留下多少空白。习作可以只解决一个局部问题，无须承担完成画的全部叙事。"
      },
      {
        "title": "一件作品也有前面的作品",
        "text": "馆方将它定在 1884–1886 年，并说明它服务于现藏芝加哥艺术博物馆的大画。研究构图与色彩的过程，可以通过这些独立保存的小作品进入视野。"
      },
      {
        "title": "把制作过程加入观看",
        "text": "与修拉《马戏团》比较，分别寻找反复安排的形状。不要把习作直接称作未完成的失败；它有不同于完成画的用途。英文逐件页正文快照标注 38 厅；该快照约两个月前抓取，不等于当日现场。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "小习作与大名作是什么关系？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/etude-pour-un-dimanche-apres-midi-lile-de-la-grande-jatte-3010",
    "locationEvidenceSnapshot": "2 months ago",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约两个月前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "38",
    "title": "格朗康的废墟",
    "artist": "乔治·修拉",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/ruines-grandcamp-78609",
    "id": "collection-78609",
    "original": "Ruines à Grandcamp",
    "year": "1885",
    "zoneId": "5-38",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rit1bw0oq5ejpds.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/ruines-grandcamp-78609",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 38",
    "evidenceMethod": "official-page-index",
    "status": "index-location-unconfirmed",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room-candidate",
    "wallPosition": "unverified",
    "question": "小小的废墟如何占据画面？",
    "short": "修拉 1885 年的木板风景宽约 25 厘米，另有一段二战后追索与托管的经历。",
    "chapters": [
      {
        "title": "用小尺度检查结构",
        "text": "先辨认废墟与周围空间的比例，再看边缘是用线还是相邻色面构成。小尺寸并不意味着只需匆匆一看，它能把结构关系压缩得更集中。"
      },
      {
        "title": "保存与所有权的区别",
        "text": "馆方登记编号 MNR 1006，记载 1994 年由德国归还并交国家博物馆保管。这一管理类别要求保留作品来源的问题，不能称为博物馆自由购得的藏品。"
      },
      {
        "title": "和大画的距离不同",
        "text": "与修拉的大型《马戏团》比较，试着先看整体再看局部。尺度改变了身体与作品的关系；本条 38 厅关联仍待正文核实。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "小小的废墟如何占据画面？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "39",
    "title": "掌舵人",
    "artist": "泰奥·凡·里塞尔贝格",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lhomme-la-barre-3023",
    "id": "collection-3023",
    "original": "L'Homme à la barre",
    "year": "1892",
    "zoneId": "5-39",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zrx1bvbzlcllce8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lhomme-la-barre-3023",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Sylvie Chan-Liat",
    "locationText": "Niveau supérieur, Salle 39",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一个掌舵人怎样让海景有了人的尺度？",
    "short": "先看人物和船上构件的方向，再把视线放回周围水面。",
    "chapters": [
      {
        "title": "动作与环境",
        "text": "判断人物的姿态怎样与船的运动方向相联系。即使不读故事，也可以从身体、船与水面的安排讨论劳动和休闲的边界。"
      },
      {
        "title": "作品连接着艺术家朋友",
        "text": "馆方记载此作作于 1892 年，曾在保罗·西涅克及其女儿吉内特的收藏中。收藏史在这里形成画家之间的联系，但不能仅由它推断画中人物是谁。"
      },
      {
        "title": "与港口风景比较",
        "text": "再看凡·里塞尔贝格的《罗斯科夫港入口》，比较有人物作为近处参照和没有突出人物时，海面会给你怎样不同的距离感。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一个掌舵人怎样让海景有了人的尺度？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "39",
    "title": "街上的一对男女",
    "artist": "夏尔·安格朗",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/couple-dans-la-rue-3012",
    "id": "collection-3012",
    "original": "Couple dans la rue",
    "year": "1887",
    "zoneId": "5-39",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/buf1buwoa5sn8e8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/couple-dans-la-rue-3012",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 39",
    "evidenceMethod": "official-page-body",
    "status": "location-conflict",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room-candidate",
    "wallPosition": "unverified",
    "question": "街上的两个人如何构成一组？",
    "short": "安格朗把普通城市行人放进小幅油画。先比较两个人之间的间距与周围街道。",
    "chapters": [
      {
        "title": "从关系而非身份开始",
        "text": "看两个人是否并行、是否朝向同一方向，以及他们与街道边缘的距离。题名只说一对男女，不足以证明具体姓名或他们当时的情绪。"
      },
      {
        "title": "城市题材可以很安静",
        "text": "馆方记录作品作于 1887 年，画幅不足 40 厘米高。现代生活不一定表现为人群和热闹，少量人物也足以组织城市空间。"
      },
      {
        "title": "与咖啡馆中的两个人比较",
        "text": "在德加《咖啡馆里》前再看人物之间的距离。相邻的身体未必表示亲密，隔开的身体也未必表示疏远，应先根据画面提出问题；法文较新正文标 39 厅，较旧英文快照却写未展出；不同时间记录尚未统一，不能认定当日陈列。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "街上的两个人如何构成一组？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/couple-dans-la-rue-3012",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。",
    "locationConflict": "法文逐件页正文（本轮当日抓取）标 39 厅；英文逐件页的约四个月前抓取快照写“当前未在馆内展出”。两条记录抓取时间不同，可能对应先后陈列，不能据此裁定当日状态；保留为本厅相关档案，不作为已核实当季在展作品。",
    "locationConflictSources": [
      "https://www.musee-orsay.fr/fr/oeuvres/couple-dans-la-rue-3012",
      "https://www.musee-orsay.fr/en/artworks/couple-dans-la-rue-3012"
    ]
  },
  {
    "room": "39",
    "title": "罗斯科夫港入口",
    "artist": "泰奥·凡·里塞尔贝格",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lentree-du-port-de-roscoff-3011",
    "id": "collection-3011",
    "original": "L'Entrée du port de Roscoff",
    "year": "1889",
    "zoneId": "5-39",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/evd1buwo9vxwv4w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lentree-du-port-de-roscoff-3011",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 39",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "港口入口为什么适合观察空间？",
    "short": "水道、岸线与船只提供不同的方向，可以用来检查远近是怎样被画出来的。",
    "chapters": [
      {
        "title": "寻找带路的线",
        "text": "试着只看水道和岸边，不看细节，判断视线从哪里进入画面。再加回船只，看看它们是否改变了你理解尺度的方式。"
      },
      {
        "title": "1889 年的一处港湾",
        "text": "馆方记录这是凡·里塞尔贝格 1889 年作品，另有《帆船与河口》的题名。两种题名分别强调地点与可见事物，能够引导两种观看起点。"
      },
      {
        "title": "与掌舵人比较",
        "text": "在《掌舵人》中，身体把观看位置拉近；这里可以把注意力转向更宽的水域。两件的相对墙位未公布，此条 39 厅关联仍需正文确认。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "港口入口为什么适合观察空间？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/lentree-du-port-de-roscoff-3011",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "40",
    "title": "拉罗谢尔港入口",
    "artist": "保罗·西涅克",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/entree-du-port-de-la-rochelle-7994",
    "id": "collection-7994",
    "original": "Entrée du port de la Rochelle",
    "year": "1921",
    "zoneId": "5-40",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/src1buwyhvtl1b4.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/entree-du-port-de-la-rochelle-7994",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "locationText": "Niveau supérieur, Salle 40",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "画家怎样让港湾变成有节奏的色面？",
    "short": "西涅克 1921 年的拉罗谢尔港景，可以从天空、水面和建筑的分区开始读。",
    "chapters": [
      {
        "title": "从远处与近处看同一张画",
        "text": "先退后想象整片港湾，再靠近寻找颜色之间的小间隔。两种距离可能产生不同印象：一处是景物，一处是画家组织表面的方式。"
      },
      {
        "title": "时间不会在流派命名时停止",
        "text": "作品作于 1921 年，并经西涅克女儿吉内特的遗赠进入收藏。它提醒我们，新印象派艺术家的创作延续远超 1880 年代的运动形成期。"
      },
      {
        "title": "与早期人物画比较",
        "text": "把《持阳伞的女人》加入比较，观察同一个画家怎样处理身体轮廓与港口建筑。英文逐件页正文标注 40 厅，不代表已核实现场陈列。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "画家怎样让港湾变成有节奏的色面？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/en/artworks/entree-du-port-de-la-rochelle-7994",
    "locationEvidenceSnapshot": "last week",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为约一周前。此为页面记录，不是当日现场核验；真实墙位未核。"
  },
  {
    "room": "40",
    "title": "海难",
    "artist": "亨利-埃德蒙·克罗斯",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-naufrage-7996",
    "id": "collection-7996",
    "original": "Le Naufrage",
    "year": "约 1906",
    "zoneId": "5-40",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nao1bxaeptk6xq8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-naufrage-7996",
    "imageCredit": "© RMN-Grand Palais (musée d'Orsay) / Adrien Didierjean",
    "locationText": "Niveau supérieur, Salle 40",
    "evidenceMethod": "official-page-body",
    "status": "location-conflict",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room-candidate",
    "wallPosition": "unverified",
    "question": "海难题材只能依靠叙事吗？",
    "short": "克罗斯以《海难》命名这幅约 1906 年的小画。可以先寻找画面证据，再讨论题名带来的期待。",
    "chapters": [
      {
        "title": "先暂时放下题名",
        "text": "观察海岸、水面和形体的关系，再问哪些可见细节支持你读成海难。题名能够提示意义，但不应代替实际观看，更不能补出画外的伤亡故事。"
      },
      {
        "title": "从画家到朋友的收藏",
        "text": "馆方记载作品曾在西涅克收藏，后由吉内特·西涅克捐赠。这样的流转让我们看到艺术家之间的往来，但不等于双方使用完全相同的画法。"
      },
      {
        "title": "与同厅其他海景相比较",
        "text": "比较港口入口、悬崖与海难等题目怎样安排人的活动。先谈具体画面，再谈各自的气氛；法文较新正文标 40 厅，去年抓取的英文快照却写未展出；这组历史差异不能确定当日状态。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "海难题材只能依靠叙事吗？ 从整幅复制图开始观察。"
    },
    "category": "painting",
    "locationEvidenceSource": "https://www.musee-orsay.fr/fr/oeuvres/le-naufrage-7996",
    "locationEvidenceSnapshot": "today",
    "locationEvidenceNote": "2026-11-12 读取馆方逐件页正文；网页工具所示抓取时间为当日。此为页面记录，不是当日现场核验；真实墙位未核。",
    "locationConflict": "法文逐件页正文（本轮当日抓取）标 40 厅；英文逐件页的去年抓取快照写“当前未在馆内展出”。两条记录抓取时间不同，可能对应先后陈列，不能据此裁定当日状态；保留为本厅相关档案，不作为已核实当季在展作品。",
    "locationConflictSources": [
      "https://www.musee-orsay.fr/fr/oeuvres/le-naufrage-7996",
      "https://www.musee-orsay.fr/en/artworks/le-naufrage-7996"
    ]
  },
  {
    "room": "38",
    "title": "亨利-埃德蒙·克罗斯肖像",
    "artist": "马克西米连·吕斯",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/henri-edmond-cross-20705",
    "id": "collection-20705",
    "original": "Henri Edmond Cross",
    "year": "1898",
    "zoneId": "5-38",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/osy1buttgh235r4.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/henri-edmond-cross-20705",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 38",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "一位画家怎样画另一位画家？",
    "short": "吕斯在 1898 年描绘朋友克罗斯；馆方现行正文将此作标在 38 厅。",
    "chapters": [
      {
        "title": "先看肖像的选择",
        "text": "注意画家让你先看到脸、身体姿态还是周围物件。肖像不是把一个人的全部信息装进画布，而是选择某种观看他的方式。"
      },
      {
        "title": "题献留下关系证据",
        "text": "馆方记录画上题献给克罗斯，并署朋友吕斯与 1898 年。这是可以核对的友谊证据，比仅凭亲切的表情推断两人关系更扎实。"
      },
      {
        "title": "再去看被画者的作品",
        "text": "将克罗斯的风景加入行程，再比较肖像中的艺术家与他留下的绘画。人际关系可以连接一次参观，但画作的相似与不同仍需分别观察。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "一位画家怎样画另一位画家？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "40",
    "title": "凡尔登：草图",
    "artist": "费利克斯·瓦洛东",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/verdun-esquisse-163328",
    "id": "collection-163328",
    "original": "Verdun, esquisse",
    "year": "1917",
    "zoneId": "5-40",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ajo1buzuy0ecmm8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/verdun-esquisse-163328",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 40",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 2012 19",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "战争怎样成为难以辨认的风景？",
    "short": "瓦洛东 1917 年的《凡尔登》草图，以风景为入口提出战争的观看问题。",
    "chapters": [
      {
        "title": "别急着寻找人物",
        "text": "先从画面整体寻找相交的方向和不同色域。假如具体人物不容易辨认，空间与光线仍可能承担主题；请用实际看见的形状说明你的感受。"
      },
      {
        "title": "草图是一件独立保存的作品",
        "text": "馆方记录这幅油画仅 32.5 × 41 厘米，2012 年购入。它的标题明确带有草图，不能将其图像、尺寸或细节直接当成另一幅完成作。"
      },
      {
        "title": "从宁静港湾到战争题材",
        "text": "与同一区域的海港风景比较，思考色块与方向是否一定带来愉快感受。同一种绘画要素也能服务于截然不同的主题。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "战争怎样成为难以辨认的风景？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "36",
    "title": "蒙马特的露天酒馆",
    "artist": "文森特·梵高",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-guinguette-montmartre-143",
    "id": "collection-143",
    "original": "La Guinguette à Montmartre",
    "year": "1886",
    "zoneId": "5-36",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nlg1butnptoenfk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-guinguette-montmartre-143",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 36",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 2243",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "梵高的巴黎生活为什么值得单独看？",
    "short": "这幅 1886 年的蒙马特酒馆场景，让人看到星空与麦田之外的梵高。",
    "chapters": [
      {
        "title": "把人放回休闲空间",
        "text": "先分清人物、座椅与植物之间的关系，再看哪些部分清楚，哪些融入背景。一个休闲场所可以通过空间安排被理解，而不只靠人物表情。"
      },
      {
        "title": "巴黎并不是过渡的空白",
        "text": "馆方记录作品作于 1886 年，经皮埃尔·古容遗赠进入收藏。把它与 1887 年巴黎自画像放在一起，可以观察同一时期不同题材的处理。"
      },
      {
        "title": "再走向阿尔勒",
        "text": "随后在阿尔勒时期作品前比较颜色与笔触的变化。不要用后来最著名的画倒推他每个阶段都已经采用同样方法。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "梵高的巴黎生活为什么值得单独看？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  },
  {
    "room": "36",
    "title": "两个小女孩",
    "artist": "文森特·梵高",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/deux-fillettes-756",
    "id": "collection-756",
    "original": "Deux fillettes",
    "year": "1890",
    "zoneId": "5-36",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/alj1bwvcmk2ktds.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/deux-fillettes-756",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "locationText": "Niveau supérieur, Salle 36",
    "evidenceMethod": "official-page",
    "status": "official-room-record",
    "inventoryNumber": "RF 1954 16",
    "checkedAt": "2026-11-12",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "question": "两个相似面孔怎样被放进近乎正方形的画布？",
    "short": "梵高 1890 年的双人画，可以从人物间的关系和背景的分配开始观看。",
    "chapters": [
      {
        "title": "比较，而不急着认人",
        "text": "先看两张脸的大小、方向与间距，再比较衣服和背景。题名没有给出人物姓名，不能把相似性直接解释为已确认的亲属关系。"
      },
      {
        "title": "晚期作品也有不同题材",
        "text": "馆方记录作于 1890 年，画幅约 51 × 51 厘米，1954 年由保罗·加歇之子捐赠。人物画与奥维尔风景一起呈现这一年的创作范围。"
      },
      {
        "title": "和单人肖像比较",
        "text": "在《加歇医生》前重看一个人怎样占据画面，再返回双人画思考两个人如何共享空间。比较着眼构图，不用面孔推断人物的心理或命运。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图",
      "note": "两个相似面孔怎样被放进近乎正方形的画布？ 从整幅复制图开始观察。"
    },
    "category": "painting"
  }
];

;
// orsay-collection-middle.js
// Room records read from official page bodies on 2026-11-12; room-level evidence, never measured wall positions.
window.ORSAY_COLLECTION_MIDDLE_ADDITIONS=[
  {
    "id": "collection-15200",
    "zoneId": "2-56",
    "room": "56",
    "title": "扶手椅中阅读的裸女",
    "original": "Femme nue lisant dans un fauteuil",
    "artist": "艾梅-朱尔·达卢",
    "year": "1878",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/femme-nue-lisant-dans-un-fauteuil-15200",
    "inventoryNumber": "RF 1723",
    "locationText": "Niveau médian, Salle 56",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zji1bbyq5vbnqyo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/femme-nue-lisant-dans-un-fauteuil-15200",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先沿椅背到膝盖观察身体如何蜷入座椅。",
    "short": "先沿椅背到膝盖观察身体如何蜷入座椅。阅读让人物的注意力留在自己的小空间中，裸体并不一定意味着向观者展示。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先沿椅背到膝盖观察身体如何蜷入座椅。阅读让人物的注意力留在自己的小空间中，裸体并不一定意味着向观者展示。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方将它记为青铜小像，高约33厘米；这是从陶土习作发展出的独件青铜。达卢除劳动者外，也长期雕塑日常生活中的女性。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《机器般的人》比较：一个身体被家具包围，一个被矿井的框架挤压。环境怎样影响你对姿势的理解？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-9226",
    "zoneId": "2-58",
    "room": "58",
    "title": "捕鱼归来：拖船上岸",
    "original": "Retour de la pêche, le halage de la barque",
    "artist": "华金·索罗亚",
    "year": "1894",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/retour-de-la-peche-le-halage-de-la-barque-9226",
    "inventoryNumber": "RF 948",
    "locationText": "Niveau médian, Salle 58",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rva1butotdzux4w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/retour-de-la-peche-le-halage-de-la-barque-9226",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先找船、帆和牵引的牲畜，再比较各自倾斜的方向。",
    "short": "先找船、帆和牵引的牲畜，再比较各自倾斜的方向。它们怎样把一次劳动组织成横贯画面的动作？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先找船、帆和牵引的牲畜，再比较各自倾斜的方向。它们怎样把一次劳动组织成横贯画面的动作？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "原作约2.65米高、4米宽，法国国家于1895年沙龙购入。宏大的画幅在这里容纳的是海边劳动，而非古代英雄。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《收割干草》的数字资料比较：一个场面强调拖曳与前进，一个把观看停在劳动后的身体。陈列状态仍以各件来源说明为准。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-158",
    "zoneId": "2-59",
    "room": "59",
    "title": "柏拉图学园",
    "original": "L’école de Platon",
    "artist": "让·德尔维尔",
    "year": "1898",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lecole-de-platon-158",
    "inventoryNumber": "RF 1979 34",
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gkc1bx6t3m37rnk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lecole-de-platon-158",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "从人群的中央向两边看，比较人物姿势与树木构成的节奏。",
    "short": "从人群的中央向两边看，比较人物姿势与树木构成的节奏。先描述它如何建立秩序，再解释这种秩序为何显得超出现实。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "从人群的中央向两边看，比较人物姿势与树木构成的节奏。先描述它如何建立秩序，再解释这种秩序为何显得超出现实。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "作品宽约6米，原拟用于索邦的装饰，未按原计划安装。馆方将其放在比利时象征主义语境中：古代哲学被转换成表达理念的宏大图像。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅莫罗《伊阿宋》比较：前者组织一个群体，后者突出少数神话人物。它们都借古代题材提问，却采用不同的空间与色彩。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-445",
    "zoneId": "2-59",
    "room": "59",
    "title": "希望",
    "original": "L’Espérance",
    "artist": "皮埃尔·皮维·德·沙瓦讷",
    "year": "1871–1872",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lesperance-445",
    "inventoryNumber": "INV 20117",
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "location-conflict",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cin1butqhqwga1s.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/lesperance-445",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "question": "先寻找女子手中的橄榄枝、远处废墟和地面花朵。",
    "short": "先寻找女子手中的橄榄枝、远处废墟和地面花朵。这些小物件各把你带向毁坏、和平还是重新生长？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先寻找女子手中的橄榄枝、远处废墟和地面花朵。这些小物件各把你带向毁坏、和平还是重新生长？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "奥赛藏的是普法战争后创作的较小版本；1872年沙龙展出的另一版本现藏巴尔的摩。两个版本不能用同一张复制图替代。"
      },
      {
        "title": "继续走，再比较",
        "text": "在同厅《梦》中再看人物和象征物的关系：一幅用散落在地景里的事物表达希望，另一幅直接让寓意化为飞行的人形。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room-candidate",
    "wallPosition": "unverified",
    "locationConflict": "馆方不同语言正文定位冲突：法文页标示中层 59 厅（https://www.musee-orsay.fr/fr/oeuvres/lesperance-445）；英文页写明目前未在馆内展出（https://www.musee-orsay.fr/en/artworks/lesperance-445）。保留与 59 厅有关的档案，不将它计为当前厅号已确认作品。"
  },
  {
    "id": "collection-9269",
    "zoneId": "2-59",
    "room": "59",
    "title": "宁静",
    "original": "Sérénité",
    "artist": "亨利·马丁",
    "year": "1899",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/serenite-9269",
    "inventoryNumber": "RF 1177",
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nmq1bwp3lz8z7cw.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/serenite-9269",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Jean-Pierre Lagiewski",
    "question": "先辨认树木的竖线，再看人物衣服与背景由哪些小笔触组成。",
    "short": "先辨认树木的竖线，再看人物衣服与背景由哪些小笔触组成。细碎笔触是否必然意味着画家在记录一个真实的光照瞬间？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先辨认树木的竖线，再看人物衣服与背景由哪些小笔触组成。细碎笔触是否必然意味着画家在记录一个真实的光照瞬间？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方把作品与世纪末象征主义及装饰绘画联系起来。它借用了印象派之后的分散笔触，但把这种方法用于理想化、富有寓意的场面。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅皮维的平涂效果比较：表面可以由无数小点构成，也可以趋于平整；它们都能让一个场景脱离普通日常叙事。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-21819",
    "zoneId": "2-59",
    "room": "59",
    "title": "花间骑士",
    "original": "Le Chevalier aux fleurs",
    "artist": "乔治·罗什格罗斯",
    "year": "1894年以前",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-chevalier-aux-fleurs-21819",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/slq1bxate68c2xs.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-chevalier-aux-fleurs-21819",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先顺着银色铠甲找到骑士，再看花与人体如何环绕他。",
    "short": "先顺着银色铠甲找到骑士，再看花与人体如何环绕他。人物前进的方向与周围身体的方向是否一致？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先顺着银色铠甲找到骑士，再看花与人体如何环绕他。人物前进的方向与周围身体的方向是否一致？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方指出作品取材于瓦格纳《帕西法尔》。歌剧、神话和英国前拉斐尔派的趣味，为世纪末法国绘画提供了新的题材与装饰语言。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《柏拉图学园》比较：同样借理想化人物摆脱现实，一幅以诱惑与抵抗制造戏剧，一幅用群像秩序表达理念。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-9161",
    "zoneId": "2-60",
    "room": "60",
    "title": "卡门西塔",
    "original": "La Carmencita",
    "artist": "约翰·辛格·萨金特",
    "year": "约1890",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-carmencita-9161",
    "inventoryNumber": "RF 746",
    "locationText": "Niveau médian, Salle 60",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/wvh1c6390ymgetc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-carmencita-9161",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看裙子的亮部，再找手、脸与衣饰的边缘。",
    "short": "先看裙子的亮部，再找手、脸与衣饰的边缘。画家在哪些地方画得清楚，在哪些地方只留下闪动的笔触？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看裙子的亮部，再找手、脸与衣饰的边缘。画家在哪些地方画得清楚，在哪些地方只留下闪动的笔触？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "原作高约2.29米，1892年由法国国家向艺术家购入。全身肖像让表演者具有接近真人的存在感；服装的光泽也成为画家展示技艺的部分。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《马塞尔·普鲁斯特肖像》比较：两位人物怎样借服装、姿态与背景建立不同的公众形象？不要仅从表情推断真实性格。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-9484",
    "zoneId": "2-59",
    "room": "59",
    "title": "梦",
    "original": "Le Rêve",
    "artist": "皮埃尔·皮维·德·沙瓦讷",
    "year": "1883",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-reve-9484",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rzr1bxaklrzts9s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-reve-9484",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先找睡着的旅行者，再看天上的三位人物各携带什么。",
    "short": "先找睡着的旅行者，再看天上的三位人物各携带什么。玫瑰、桂冠和钱币让一个无法直接看见的梦变成可读的图像。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先找睡着的旅行者，再看天上的三位人物各携带什么。玫瑰、桂冠和钱币让一个无法直接看见的梦变成可读的图像。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "1883年沙龙的说明将三位人物解释为爱情、荣耀和财富。压平的地景、暗淡色调与简化形体，使这幅架上画也带有壁画般的节奏。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《希望》比较：两幅都减少细节，却保留少数关键象征。试着遮去其中一个小物件，看看意义是否随之变化。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-1069",
    "zoneId": "2-59",
    "room": "59",
    "title": "贫穷的渔夫",
    "original": "Le Pauvre Pêcheur",
    "artist": "皮埃尔·皮维·德·沙瓦讷",
    "year": "1881",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-pauvre-pecheur-1069",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 59",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Pierre_Puvis_de_Chavannes_-_The_Poor_Fisherman_-_Google_Art_Project.jpg",
    "imagePage": "https://commons.wikimedia.org/wiki/File:Pierre_Puvis_de_Chavannes_-_The_Poor_Fisherman_-_Google_Art_Project.jpg",
    "imageCredit": "图像：Wikimedia Commons / Google Art Project，公共领域复制图。",
    "question": "看渔夫与小船的轮廓，再看水面留下的大片空白。",
    "short": "看渔夫与小船的轮廓，再看水面留下的大片空白。空间里没有多少事件，观看却会被迫慢下来。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "看渔夫与小船的轮廓，再看水面留下的大片空白。空间里没有多少事件，观看却会被迫慢下来。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方指出作品弱化明暗塑造与传统透视，呈现一位鳏夫和孩子的贫困处境。它在1881年沙龙引起争议，直到1887年才获国家购藏。"
      },
      {
        "title": "继续走，再比较",
        "text": "与《花间骑士》比较：一幅借装饰的丰盛制造感受，另一幅靠删减。象征主义并不是只有一种繁复、神秘的视觉外观。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-20764",
    "zoneId": "2-61",
    "room": "61",
    "title": "沐浴",
    "original": "La Baignade",
    "artist": "保罗-埃利·朗松",
    "year": "约1906",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-baignade-20764",
    "inventoryNumber": "RF 1977 297",
    "locationText": "Niveau médian, Salle 61",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zhb1bvicprg85fk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-baignade-20764",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先观察人物与植物轮廓的关系。",
    "short": "先观察人物与植物轮廓的关系。哪些边缘让你把画面读成有深度的风景，哪些又使它像一块装饰平面？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先观察人物与植物轮廓的关系。哪些边缘让你把画面读成有深度的风景，哪些又使它像一块装饰平面？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方档案将这幅布面油画另题为《莲花》，尺寸约85.5×120厘米。面对纳比派相关作品，材料、画幅和装饰效果都是理解作品的入口。"
      },
      {
        "title": "继续走，再比较",
        "text": "把它与本区家具上的植物形体比较：绘画和器物都可以借曲线组织表面，但一个供观看，一个还要回应身体的使用。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-160916",
    "zoneId": "2-61",
    "room": "61",
    "title": "矮凳",
    "original": "Tabouret",
    "artist": "维克多·奥尔塔",
    "year": "1903–1905",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/tabouret-160916",
    "inventoryNumber": "OAO 1898",
    "locationText": "Niveau médian, Salle 61",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cde1bxhqyncfvcw.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/tabouret-160916",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "question": "先看座面如何落到四条腿上，再沿支撑结构寻找弯曲与转折。",
    "short": "先看座面如何落到四条腿上，再沿支撑结构寻找弯曲与转折。装饰线条是否同时也是承担重量的部分？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看座面如何落到四条腿上，再沿支撑结构寻找弯曲与转折。装饰线条是否同时也是承担重量的部分？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记录材料为上漆桃花心木、织物座面与饰带，并记载它来自沃尔弗斯兄弟银器商店。一个小家具也与完整室内环境有关。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅奥贝克宅邸木作比较：同一设计者如何在不同尺度上处理曲线？不要把博物馆里的相邻展示理解成原来的同一房间。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-3275",
    "zoneId": "2-61",
    "room": "61",
    "title": "椅子",
    "original": "Chaise",
    "artist": "亨利·凡·德·维尔德",
    "year": "约1896",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/chaise-3275",
    "inventoryNumber": "OAO 709 1",
    "locationText": "Niveau médian, Salle 61",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/duu1aq335rmz1ts.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/chaise-3275",
    "imageCredit": "Adagp, Paris, 2025 © RMN-Grand Palais (Musée d’Orsay) / Philipp Bernard",
    "question": "看椅背、坐面和椅腿分别怎样接合。",
    "short": "看椅背、坐面和椅腿分别怎样接合。试着只沿木材的外缘看一遍，再判断椅子的姿态是否像一条连续运动的线。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "看椅背、坐面和椅腿分别怎样接合。试着只沿木材的外缘看一遍，再判断椅子的姿态是否像一条连续运动的线。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记这把椅子使用帕杜克木，现有软包为现代更换部分。作品经历使用和保存，不能把每一处材料都认作1896年的原物。"
      },
      {
        "title": "继续走，再比较",
        "text": "与奥尔塔的矮凳比较：两件家具的支撑和装饰各占多少分量？新艺术的共同兴趣，可以通过不同结构而不是同一种花纹表达。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-15498",
    "zoneId": "2-62",
    "room": "62",
    "title": "猫头鹰",
    "original": "Chouette",
    "artist": "弗朗索瓦·蓬蓬",
    "year": "1923",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/chouette-15498",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 62",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/qfv1apq6p2du728.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/chouette-15498",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "把注意力放在头、身体和底部之间的整体关系。",
    "short": "把注意力放在头、身体和底部之间的整体关系。哪些细节被保留，哪些羽毛与纹理被省掉，仍让你认出这只鸟？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "把注意力放在头、身体和底部之间的整体关系。哪些细节被保留，哪些羽毛与纹理被省掉，仍让你认出这只鸟？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "这是高约19厘米的青铜小像，来自1933年艺术家遗赠。屏幕可能放大它；请把真实尺寸与眼前复制图的尺度分开。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅布加蒂的动物模型比较：蓬蓬的概括与另一种表面处理，分别让你更注意轮廓还是肌肉和动作？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-5177",
    "zoneId": "2-62",
    "room": "62",
    "title": "两只长颈鹿",
    "original": "Deux girafes",
    "artist": "伦勃朗·布加蒂",
    "year": "约1907",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/deux-girafes-5177",
    "inventoryNumber": "RF 3563",
    "locationText": "Niveau médian, Salle 62",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/yvf1apqjqs3k9y8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/deux-girafes-5177",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看两条长颈之间留下的空隙，再比较它们站姿的差别。",
    "short": "先看两条长颈之间留下的空隙，再比较它们站姿的差别。雕塑的关系也存在于两只动物没有占据的空间中。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看两条长颈之间留下的空隙，再比较它们站姿的差别。雕塑的关系也存在于两只动物没有占据的空间中。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方将其登记为石膏模型，高约57厘米，而非真人大小的动物。石膏模型与之后可能铸造的青铜，是不同的物质阶段。"
      },
      {
        "title": "继续走，再比较",
        "text": "回看蓬蓬《猫头鹰》：独立的紧凑体块与成对的细长身形，会怎样改变观者绕行和比较的愿望？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-25577",
    "zoneId": "2-62",
    "room": "62",
    "title": "北极熊：青铜小像",
    "original": "Ours blanc",
    "artist": "弗朗索瓦·蓬蓬",
    "year": "1927",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-25577",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 62",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/omk1bv2s95xzcu8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-25577",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "沿熊的背部一直看到鼻端，再看四肢之间的间隙。",
    "short": "沿熊的背部一直看到鼻端，再看四肢之间的间隙。即使表面不刻出每根毛，轮廓仍可以传达重量与行走。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "沿熊的背部一直看到鼻端，再看四肢之间的间隙。即使表面不刻出每根毛，轮廓仍可以传达重量与行走。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "这件是1927年的青铜小像，高约24厘米；它与馆内大型白色石雕《北极熊》不是同一件实物。标题相同不等于藏品编号相同。"
      },
      {
        "title": "继续走，再比较",
        "text": "把大型版本加入行程，实际走到雕塑平台再比较。材料颜色与真实尺度，怎样改变同一个动物形象给人的感受？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-1389",
    "zoneId": "2-63",
    "room": "63",
    "title": "冬日植物",
    "original": "La Flore hivernale",
    "artist": "埃米尔·加莱",
    "year": "1889",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-flore-hivernale-1389",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 63",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/fnd1bx9f4t1zkgw.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-flore-hivernale-1389",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "从柜子的整体比例开始，再看门板和玻璃的植物装饰。",
    "short": "从柜子的整体比例开始，再看门板和玻璃的植物装饰。花木在这里不是贴上去的插图，也参与分隔家具的表面。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "从柜子的整体比例开始，再看门板和玻璃的植物装饰。花木在这里不是贴上去的插图，也参与分隔家具的表面。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记多种木材镶嵌、雕刻鎏金铜及钻石刻玻璃，并记录其1889年世博会背景。不同工艺在同一件展柜上协作。"
      },
      {
        "title": "继续走，再比较",
        "text": "与《蜻蜓陈列柜》比较：植物、昆虫和家具结构分别怎样相互进入？先指出具体连接处，再谈“自然风格”。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-22694",
    "zoneId": "2-63",
    "room": "63",
    "title": "海藻与贝壳之手",
    "original": "La Main aux algues et aux coquillages",
    "artist": "埃米尔·加莱",
    "year": "1904",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-main-aux-algues-et-aux-coquillages-22694",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 63",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gqr1aq33mrgp928.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-main-aux-algues-et-aux-coquillages-22694",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看手指与附着其上的海洋形体。",
    "short": "先看手指与附着其上的海洋形体。透明、浑浊与凸起的位置，怎样让一只手同时像身体和海底物？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看手指与附着其上的海洋形体。透明、浑浊与凸起的位置，怎样让一只手同时像身体和海底物？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方指出这件玻璃在1904年以“海底”为题的陈列中展出，涉及热塑、附加与轮刻等技法。工艺变化使玻璃能够承担雕塑式的形象。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅的花瓶和展柜比较：当器物不再以盛放或储藏为主要形式，装饰艺术与雕塑的界限会发生什么变化？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-1397",
    "zoneId": "2-63",
    "room": "63",
    "title": "“有爱之心，无所不能”花瓶",
    "original": "Vase « À cœur aimant tout possible »",
    "artist": "埃米尔·加莱",
    "year": "约1884",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/vase-coeur-aimant-tout-possible-1397",
    "inventoryNumber": "OAO 528",
    "locationText": "Niveau médian, Salle 63",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rml1buzvnxykayo.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/vase-1397",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Christian Jean",
    "question": "先区分器皿的整体轮廓与表面凸起的装饰。",
    "short": "先区分器皿的整体轮廓与表面凸起的装饰。转而想象光透过烟色玻璃时，底色和珐琅会怎样分别显现。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先区分器皿的整体轮廓与表面凸起的装饰。转而想象光透过烟色玻璃时，底色和珐琅会怎样分别显现。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记录它使用烟色玻璃以及不透明、透明的多色凸起珐琅。文字题名提醒我们，器物也可以承载格言和阅读。"
      },
      {
        "title": "继续走，再比较",
        "text": "与《海藻与贝壳之手》比较：早期花瓶的表面装饰，与后来热塑成身体的玻璃，怎样提出不同的材料问题？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-105244",
    "zoneId": "2-63",
    "room": "63",
    "title": "神秘的葡萄",
    "original": "Raisins mystérieux",
    "artist": "埃米尔·加莱",
    "year": "1892",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/raisins-mysterieux-105244",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 63",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/stm1butpbn47l5s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/raisins-mysterieux-105244",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "把瓶身、瓶塞和底座分开观察，再看葡萄般的凸起如何连接这些部分。",
    "short": "把瓶身、瓶塞和底座分开观察，再看葡萄般的凸起如何连接这些部分。一个容器为何需要如此精心的完整轮廓？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "把瓶身、瓶塞和底座分开观察，再看葡萄般的凸起如何连接这些部分。一个容器为何需要如此精心的完整轮廓？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记载双层玻璃、金与铂的夹杂、热贴装饰、轮刻和雕刻染色梨木座。多种材料共同改变表面的颜色与触感。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《如此夜晚》比较：两件玻璃都包含金属，却未必产生相同的视觉节奏。先比较反光与透明处，再读诗意的题名。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-69322",
    "zoneId": "2-64",
    "room": "64",
    "title": "亲密",
    "original": "Intimité",
    "artist": "皮埃尔·博纳尔",
    "year": "1891",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/intimite-69322",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 64",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/piv1cr3j6f0totc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/intimite-69322",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先找前景穿入画面的手与烟斗，再看人物和墙面曲线如何挤在同一空间。",
    "short": "先找前景穿入画面的手与烟斗，再看人物和墙面曲线如何挤在同一空间。画外的身体把观者推到多近的位置？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先找前景穿入画面的手与烟斗，再看人物和墙面曲线如何挤在同一空间。画外的身体把观者推到多近的位置？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方辨认了作曲家克洛德·泰拉斯和画家妹妹安德烈。强烈裁切与日本版画有关，烟的曲线又与室内装饰互相回应。"
      },
      {
        "title": "继续走，再比较",
        "text": "走到纳比派展区时，继续留意画面的边缘：裁掉一部分身体，不一定只为制造快照感，也可以重新安排我们与人物的距离。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-19205",
    "zoneId": "2-64",
    "room": "64",
    "title": "吸烟室长椅",
    "original": "Banquette de fumoir",
    "artist": "埃克托·吉马尔",
    "year": "1897",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/banquette-de-fumoir-19205",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 64",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/kno1apz05b4nz34.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/banquette-de-fumoir-19205",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看座位上方高起的结构，再沿木材曲线找承重与装饰的交界。",
    "short": "先看座位上方高起的结构，再沿木材曲线找承重与装饰的交界。你会把它当成一把椅子，还是房间的一小部分？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看座位上方高起的结构，再沿木材曲线找承重与装饰的交界。你会把它当成一把椅子，还是房间的一小部分？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方强调新艺术追求建筑、家具与装饰的统一。其来源记录指向卢瓦雷地区Gévrils的Roy宅邸台球室；不能因介绍中提到贝朗热城堡就改写来源。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本区彩色玻璃比较：二者都可参与组织室内空间，但一件支撑身体，一件改变进入房间的光。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-262772",
    "zoneId": "2-65",
    "room": "65",
    "title": "面具自画像",
    "original": "Masque autoportrait",
    "artist": "弗朗索瓦-鲁佩尔·卡拉班",
    "year": "约1895",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/masque-autoportrait-262772",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 65",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gaa1cm9nh9gfe0w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/masque-autoportrait-262772",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先辨认脸部起伏，再看它与木板的关系。",
    "short": "先辨认脸部起伏，再看它与木板的关系。没有头颅后半部和胸像的体积，一张脸仍能怎样形成在场感？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先辨认脸部起伏，再看它与木板的关系。没有头颅后半部和胸像的体积，一张脸仍能怎样形成在场感？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记为釉面炻器浅浮雕，安装在木质支撑上；脸本身约12×10厘米。它将肖像、面具与陶瓷制作联系在一起。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅用于居室的器物比较：艺术家的雕塑训练，如何既作用于一张脸，也作用于可使用的家具？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-122018",
    "zoneId": "2-65",
    "room": "65",
    "title": "盥洗喷泉",
    "original": "Fontaine-lavabo",
    "artist": "弗朗索瓦-鲁佩尔·卡拉班",
    "year": "约1898",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/fontaine-lavabo-122018",
    "inventoryNumber": "OAO 1403",
    "locationText": "Niveau médian, Salle 65",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/iuv1bx4n5nwmbeo.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/fontaine-lavabo-122018",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "question": "按使用顺序观察：水从哪里来、落到哪里、手放在什么高度？再看雕塑性的造型是否帮助或打断这种用途。",
    "short": "按使用顺序观察：水从哪里来、落到哪里、手放在什么高度？再看雕塑性的造型是否帮助或打断这种用途。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "按使用顺序观察：水从哪里来、落到哪里、手放在什么高度？再看雕塑性的造型是否帮助或打断这种用途。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记材料为胡桃木、釉面炻器与锡，高约1.9米。卡拉班把雕塑兴趣带入家具制作，器物的实用功能与人体尺度不可分。"
      },
      {
        "title": "继续走，再比较",
        "text": "与吉马尔《吸烟室长椅》比较：一件围绕清洗，一件围绕坐下；共同的室内艺术理想，可以通过不同身体动作展开。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-6276",
    "zoneId": "2-66",
    "room": "66",
    "title": "祖母之吻",
    "original": "Baiser de l’aïeule",
    "artist": "让·丹普",
    "year": "1892",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/baiser-de-laieule-6276",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 66",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/pov1bx86ug2929s.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/baiser-de-laieule-6276",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看两张脸之间最短的距离，再看头部如何并为一个整体。",
    "short": "先看两张脸之间最短的距离，再看头部如何并为一个整体。年龄差别是通过轮廓、表面还是姿势表现出来的？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看两张脸之间最短的距离，再看头部如何并为一个整体。年龄差别是通过轮廓、表面还是姿势表现出来的？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方将其登记为大理石与木材构成的双胸像，1893年沙龙购入。它把通常独立的胸像组织成发生接触的一组人物。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同层的单人肖像比较：当作品的核心是两个人的关系，而非一个人的身份，观看的中心会移到哪里？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-3450",
    "zoneId": "2-66",
    "room": "66",
    "title": "海",
    "original": "La Mer",
    "artist": "拉乌尔·拉尔什",
    "year": "约1894",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-mer-3450",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 66",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/jtk1buwupttlibk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-mer-3450",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "观察人物和波浪形体是怎样相互接续的。",
    "short": "观察人物和波浪形体是怎样相互接续的。再想象它位于餐桌中央，观者会从一个方向还是多个方向看到它？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "观察人物和波浪形体是怎样相互接续的。再想象它位于餐桌中央，观者会从一个方向还是多个方向看到它？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记为餐桌装饰中心组，铸锡，高约76厘米，1894年沙龙购入。它既是雕塑群，也属于宴饮环境中的装饰器物。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅茶具比较：桌上物件能在提供用途之外制造景观；尺度、摆放和环绕观看的方式决定了不同角色。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-8042",
    "zoneId": "2-70",
    "room": "70",
    "title": "男人与女人",
    "original": "L’Homme et la Femme",
    "artist": "皮埃尔·博纳尔",
    "year": "1900",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lhomme-et-la-femme-8042",
    "inventoryNumber": "RF 1977 76",
    "locationText": "Niveau médian, Salle 70",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/biy1buwp2fb1oao.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lhomme-et-la-femme-8042",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先找出把两个人分隔的竖向结构，再观察两人的身体朝向。",
    "short": "先找出把两个人分隔的竖向结构，再观察两人的身体朝向。共同处于室内，并不意味着在画面中拥有同样的空间。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先找出把两个人分隔的竖向结构，再观察两人的身体朝向。共同处于室内，并不意味着在画面中拥有同样的空间。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方将这幅布面油画定为1900年，高115厘米。与其直接猜人物的关系，不如先观察距离、遮挡和朝向这些画面证据。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《梳洗》比较：屏风式分隔与镜面反射，都能使室内变成多个彼此关联又不完全连通的空间。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-8065",
    "zoneId": "2-70",
    "room": "70",
    "title": "梳洗",
    "original": "La Toilette",
    "artist": "皮埃尔·博纳尔",
    "year": "1914",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-toilette-8065",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 70",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/myv1aq5rcgc1rk0.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-toilette-8065",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先找背向你的身体，再在镜中寻找对应形象。",
    "short": "先找背向你的身体，再在镜中寻找对应形象。墙面、开口与镜子让同一个人出现在几种观看关系里？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先找背向你的身体，再在镜中寻找对应形象。墙面、开口与镜子让同一个人出现在几种观看关系里？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方说明作品在1914至1921年间经过修改。它以玛尔特为模特，通过镜子、裁切和多块色面，使普通室内变成复杂的观看空间。"
      },
      {
        "title": "继续走，再比较",
        "text": "与《男人与女人》比较：人物被家具切开和被镜子重复，给观者造成的是同一种亲近感吗？用你能指出的边缘回答。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-85465",
    "zoneId": "2-70",
    "room": "70",
    "title": "室内：穿蓝衣在柜中翻找的女人",
    "original": "Intérieur, femme en bleu fouillant dans une armoire",
    "artist": "费利克斯·瓦洛东",
    "year": "1903",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/interieur-femme-en-bleu-fouillant-dans-une-armoire-85465",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 70",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/hsq1blt4if93dq8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/interieur-femme-en-bleu-fouillant-dans-une-armoire-85465",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先从门框看到柜门，再看蓝衣人物的背影。",
    "short": "先从门框看到柜门，再看蓝衣人物的背影。哪些直线把你的视线引进房间，哪些又阻止你看清她正在寻找什么？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先从门框看到柜门，再看蓝衣人物的背影。哪些直线把你的视线引进房间，哪些又阻止你看清她正在寻找什么？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方把作品放在瓦洛东与纳比派的联系中：平涂色面、日式构图与装饰趣味被他改造成自己的室内语言。"
      },
      {
        "title": "继续走，再比较",
        "text": "与博纳尔《梳洗》比较：一个画面用清晰边界组织空间，另一个让反射和色块搅动边界。先辨认形式，再谈心理感受。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-78617",
    "zoneId": "2-68",
    "room": "68",
    "title": "街头女子",
    "original": "La Pierreuse",
    "artist": "泰奥菲尔-亚历山大·斯坦兰",
    "year": "1859–1923年间（馆方宽泛定年）",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-pierreuse-78617",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 68",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/spw1bvib9jg8j28.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-pierreuse-78617",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看人物如何占据画幅，再观察背景提供了多少环境信息。",
    "short": "先看人物如何占据画幅，再观察背景提供了多少环境信息。题名给予的社会身份，与画面里你能直接辨认的信息并不相同。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看人物如何占据画幅，再观察背景提供了多少环境信息。题名给予的社会身份，与画面里你能直接辨认的信息并不相同。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方只给出较宽泛的日期范围，不能把它缩成某一年。看待城市人物题材时，也应区分档案题名与人物自身未被记录的经历。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《简·阿薇儿跳舞》比较：一个以舞台动作被认识，另一个以社会称谓被命名。图像怎样使一个人可见，又留下哪些空白？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174040",
    "zoneId": "2-71",
    "room": "71",
    "title": "裸体习作",
    "original": "Etude de nus",
    "artist": "皮埃尔·博纳尔",
    "year": "1910",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/etude-de-nus-174040",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/jzx1bx50056ypeo.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/etude-de-nus-174040",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先观察人体在画面中的重心和空白分布。",
    "short": "先观察人体在画面中的重心和空白分布。把注意力放到尚未展开的细部，看看它们是否妨碍你理解姿态。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先观察人体在画面中的重心和空白分布。把注意力放到尚未展开的细部，看看它们是否妨碍你理解姿态。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方定为1910年的布面油画，约54×35.5厘米，来自Marcie-Rivière捐赠。题名中的“习作”提醒我们关注绘画中的试验。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《春》习作比较：一张画可以研究身体，另一张研究场面。完成度并不是衡量它们能让你看见多少思考的唯一尺度。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174089",
    "zoneId": "2-71",
    "room": "71",
    "title": "《春》习作",
    "original": "Etude pour « Le Printemps »",
    "artist": "皮埃尔·博纳尔",
    "year": "1912",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/etude-pour-le-printemps-174089",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/lkz1aqr6dbjdcgw.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/etude-pour-le-printemps-174089",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看颜色最大的几块，再寻找其中的人物或植物。",
    "short": "先看颜色最大的几块，再寻找其中的人物或植物。若先认不出对象，色块之间是否已经建立了节奏？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看颜色最大的几块，再寻找其中的人物或植物。若先认不出对象，色块之间是否已经建立了节奏？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记为1912年的布面油画习作，约70.3×64.6厘米。习作可以保留构思阶段的安排，但仅凭粗细不同的笔触无法重建每一次修改。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《裸体习作》比较：把主题名称先放下，分别指出画家如何配置一块亮色、一条轮廓和一处空白。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174039",
    "zoneId": "2-71",
    "room": "71",
    "title": "逆光中的女人头像",
    "original": "Tête de femme à contre-jour",
    "artist": "皮埃尔·博纳尔",
    "year": "1906",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/tete-de-femme-contre-jour-174039",
    "inventoryNumber": "RF 2011 15",
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/xhm1butmr7msvuo.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/tete-de-femme-contre-jour-174039",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay) / Franck Raux",
    "question": "先看脸与背景相接的位置。",
    "short": "先看脸与背景相接的位置。逆光会让哪些细节退后，又让轮廓和周围颜色承担多少识别任务？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看脸与背景相接的位置。逆光会让哪些细节退后，又让轮廓和周围颜色承担多少识别任务？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方将作品记为1906年的木板油画，约44.5×37厘米。材料、尺寸与光照题目共同限定了这张头像的观看方式。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《穿白上衣的女人：逆光》比较：同一个光照问题，如何在头像与更完整的人物之间改变？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174090",
    "zoneId": "2-71",
    "room": "71",
    "title": "推独轮车的孩子：习作",
    "original": "L’Enfant à la brouette, étude",
    "artist": "皮埃尔·博纳尔",
    "year": "1912",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lenfant-la-brouette-etude-174090",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/bql1bx5qysxv02o.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lenfant-la-brouette-etude-174090",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先沿孩子的身体找到车把与车轮，再看动作怎样让画面向某个方向倾斜。",
    "short": "先沿孩子的身体找到车把与车轮，再看动作怎样让画面向某个方向倾斜。谁在推动谁，能仅凭姿势看出来吗？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先沿孩子的身体找到车把与车轮，再看动作怎样让画面向某个方向倾斜。谁在推动谁，能仅凭姿势看出来吗？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记录这件1912年作品画在纸板上，约65.6×50.5厘米。日常游戏既是题材，也提供了研究身体与器物关系的机会。"
      },
      {
        "title": "继续走，再比较",
        "text": "回看同厅人物习作，比较静止姿态和推行姿态各需要哪些关键线条。动作不一定依赖完整背景才能被读懂。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174109",
    "zoneId": "2-71",
    "room": "71",
    "title": "手扶门把的少女",
    "original": "Jeune fille, la main sur la poignée de la porte",
    "artist": "爱德华·维亚尔",
    "year": "约1891",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/jeune-fille-la-main-sur-la-poignee-de-la-porte-174109",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/hvz1butnk9npshs.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/jeune-fille-la-main-sur-la-poignee-de-la-porte-174109",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "一道门，把人物拦住了吗？",
    "short": "沿她伸出的袖子找到画面左侧的手。连衣裙的斑纹把手臂连到身体，门板的竖线又把这道横向动作拦住。",
    "chapters": [
      {
        "title": "门把藏在花纹里",
        "text": "伸出的手很小，周围也没有强烈的明暗差。眼睛沿一道暗袖口才找到它，随后被门板的竖线挡下来。少女低着头，裙面的浅橙接近门的颜色，人物像从木板中浮出来。维亚尔把几何线与衣纹排在一起，让一次很微小的停顿变得可见。"
      },
      {
        "title": "一张需要走近的纸板",
        "text": "馆方记录这是一张约32厘米高的纸板油画。离远些先认出门与衣裙的色块，走近才能分清动作。尺寸影响看画的顺序，也解释了为何这类身边的室内场景适合缓慢而近距离的阅读。"
      },
      {
        "title": "走到博纳尔的《逆光》",
        "text": "记住维亚尔怎样用接近的橙色把人和门连起来。几步外的博纳尔《穿白上衣的女人：逆光》，让白衣和浅背景在肩线上相接。试着不靠题名，在两幅画里指出一处清楚的边缘和一处难分的边缘。"
      }
    ],
    "focus": {
      "x": 20,
      "y": 43,
      "label": "手与门相接处",
      "note": "在伸出的深色袖口旁找手，留意袖纹怎样穿过门板的竖线。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174029",
    "zoneId": "2-71",
    "room": "71",
    "title": "少女肖像",
    "original": "Portrait de jeune fille",
    "artist": "皮埃尔·博纳尔",
    "year": "约1892",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-jeune-fille-174029",
    "inventoryNumber": "RF 2011 5",
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zyj1bx4t5ng979c.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/portrait-de-jeune-fille-174029",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先注意狭长画幅，再观察人物被截取到什么程度。",
    "short": "先注意狭长画幅，再观察人物被截取到什么程度。这样的长宽比让你的视线更容易停在脸、姿态还是边缘？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先注意狭长画幅，再观察人物被截取到什么程度。这样的长宽比让你的视线更容易停在脸、姿态还是边缘？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记录为木板油画，只有约25.1×10.2厘米。屏幕放大会消除它小巧的特征；实际尺寸有助于想象原作的亲密观看。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅博纳尔较宽的《班卓琴演奏者》比较：人物与环境的关系，会怎样随着画幅比例改变？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174103",
    "zoneId": "2-71",
    "room": "71",
    "title": "条纹连衣裙",
    "original": "La Robe rayée",
    "artist": "爱德华·维亚尔",
    "year": "约1890–1891",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-robe-rayee-174103",
    "inventoryNumber": "RF 2011 32",
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/uom1bx5y7q3hohs.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-robe-rayee-174103",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "把裙子先看成一组重复的线，再看这些线是否随身体转折。",
    "short": "把裙子先看成一组重复的线，再看这些线是否随身体转折。图案在哪些地方描述体积，在哪些地方强调画面的平面？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "把裙子先看成一组重复的线，再看这些线是否随身体转折。图案在哪些地方描述体积，在哪些地方强调画面的平面？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记为纸板油画，约36×32.5厘米，来自Marcie-Rivière捐赠。衣料并非肖像之外的附属背景，它可以成为构图的主要材料。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同区家具、墙纸或装饰画中的重复纹样比较：当图案覆盖人体，人物和环境的界线是否更难区分？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174107",
    "zoneId": "2-71",
    "room": "71",
    "title": "拜访",
    "original": "La Visite",
    "artist": "爱德华·维亚尔",
    "year": "约1891",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-visite-174107",
    "inventoryNumber": "RF 2011 36",
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/57/Vuillard_-_Salomon_and_Cogeval%2C_IV-005.jpg",
    "imagePage": "https://commons.wikimedia.org/wiki/File:Vuillard_-_Salomon_and_Cogeval,_IV-005.jpg",
    "imageCredit": "Wikimedia Commons / Wildenstein Plattner Institute；Salomon 与 Cogeval 编目 IV-005；Commons 标注公共领域复制图。",
    "question": "先比较人物之间的距离与朝向，再观察室内还有多少空隙。",
    "short": "先比较人物之间的距离与朝向，再观察室内还有多少空隙。无需替人物编对白，也能描述一场相遇的画面关系。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先比较人物之间的距离与朝向，再观察室内还有多少空隙。无需替人物编对白，也能描述一场相遇的画面关系。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记这件布面油画只有约18×22.7厘米。题名确认的是“拜访”，没有提供足以确定所有人物心理的证据。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《手扶门把的少女》比较：一个动作可以标出空间入口，一组人物则让空间成为交往的场所。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174096",
    "zoneId": "2-71",
    "room": "71",
    "title": "穿白上衣的女人：逆光",
    "original": "Femme au corsage blanc, contre-jour",
    "artist": "皮埃尔·博纳尔",
    "year": "约1923",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/femme-au-corsage-blanc-contre-jour-174096",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gmf1bx5v05r2ps0.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/femme-au-corsage-blanc-contre-jour-174096",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "白衣和浅背景在哪里接成了一片？",
    "short": "领口里压着一小块蓝灰，肩外的白却渐渐融进背景。用光和颜色找轮廓，会得到一张不同的肖像。",
    "chapters": [
      {
        "title": "暗脸，亮衣，渐渐消失的肩",
        "text": "头发和脸是中间一块浓厚的红褐色，周围的亮色把它托出来。沿肩往外看，衣服和背景亮度相近，边界时断时续；领口的一点蓝灰又让衣褶变得清楚。同一件白衣里，这两种边缘并存。"
      },
      {
        "title": "把逆光画成颜色关系",
        "text": "馆方将它定为约1923年的布面油画。光源并未在画中占据一个清晰的位置，它通过脸、衣服和背景之间的差异被感到。博纳尔让近乎相同的颜色容纳不同物体，要求眼睛从清楚的部分向模糊处慢慢辨认。"
      },
      {
        "title": "转向同厅《逆光中的女人头像》",
        "text": "在两幅画中各找一处最亮的颜色，看看它落在头发、衣服还是背景。如果把这两块亮色遮住，脸还有多少体积？两件作品的创作时间相隔多年，这个问题可以帮助你比较博纳尔反复处理光的方式。"
      }
    ],
    "focus": {
      "x": 70,
      "y": 66,
      "label": "衣领与亮肩",
      "note": "比较领口的蓝灰暗部和接近背景亮度的肩缘。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-174033",
    "zoneId": "2-71",
    "room": "71",
    "title": "班卓琴演奏者",
    "original": "Joueur de banjo",
    "artist": "皮埃尔·博纳尔",
    "year": "1895",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/joueur-de-banjo-174033",
    "inventoryNumber": "RF 2011 9",
    "locationText": "Niveau médian, Salle 71",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rco1ar9lu3zy0g0.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/joueur-de-banjo-174033",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先顺着乐器的颈部找到双手，再看人物与背景的界线。",
    "short": "先顺着乐器的颈部找到双手，再看人物与背景的界线。斜向的乐器是否把安静的坐姿变成了一个有节奏的构图？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先顺着乐器的颈部找到双手，再看人物与背景的界线。斜向的乐器是否把安静的坐姿变成了一个有节奏的构图？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记为1895年的木板油画，约43×66.7厘米。音乐无法从静止图像中直接听见，绘画可以转而安排姿态、间隔与重复。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本厅《条纹连衣裙》比较：一件用重复纹样，一件用演奏动作；“节奏”在两张静止图像里分别来自什么？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-8033",
    "zoneId": "2-72",
    "room": "72",
    "title": "持阳伞的女人",
    "original": "La Femme à l’ombrelle",
    "artist": "阿里斯蒂德·马约尔",
    "year": "约1892",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-femme-lombrelle-8033",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 72",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/tui1butm8vqwtwg.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-femme-lombrelle-8033",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先沿严格的侧面轮廓看一遍，再看背景海岸如何分成几条色带。",
    "short": "先沿严格的侧面轮廓看一遍，再看背景海岸如何分成几条色带。人物的清晰边缘，与风景的简化形成怎样的关系？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先沿严格的侧面轮廓看一遍，再看背景海岸如何分成几条色带。人物的清晰边缘，与风景的简化形成怎样的关系？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方指出马约尔在成为著名雕塑家之前从事绘画，也制作挂毯。他在这幅真人尺度的肖像中主动压平深度，并非追求印象派式的户外瞬间。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅博纳尔的装饰画板比较：人物都可能像一个平面图案，但每位画家保留的姿态、衣饰和脸部细节不同。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-8018",
    "zoneId": "2-72",
    "room": "72",
    "title": "浴袍",
    "original": "Le Peignoir",
    "artist": "皮埃尔·博纳尔",
    "year": "约1890",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-peignoir-8018",
    "inventoryNumber": "RF 1977 68",
    "locationText": "Niveau médian, Salle 72",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/kif1butm6dgqbvk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-peignoir-8018",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先注意狭长画幅，再看衣料如何占据它。",
    "short": "先注意狭长画幅，再看衣料如何占据它。人物被识别出来之前，重复图案是否已经让你的眼睛来回移动？",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先注意狭长画幅，再看衣料如何占据它。人物被识别出来之前，重复图案是否已经让你的眼睛来回移动？"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方以约1890年登记此作，尺寸约150×50厘米。长条画幅提示一种与普通横幅风景不同的装饰观看方式。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《花园中的女人：与猫坐着的女人》比较：同样是狭长幅面，人物的站坐、空白和图案如何被重新组织？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-8015",
    "zoneId": "2-72",
    "room": "72",
    "title": "公共花园：交谈、保姆与红阳伞",
    "original": "Jardins publics : la conversation, les nourrices, l’ombrelle rouge",
    "artist": "爱德华·维亚尔",
    "year": "1894",
    "artworkType": "painting",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/jardins-publics-la-conversation-les-nourrices-lombrelle-rouge-8015",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 72",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/xff1butm5vq7328.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/jardins-publics-la-conversation-les-nourrices-lombrelle-rouge-8015",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先区分三个画板，再寻找跨越板面延续的树影、人物与颜色。",
    "short": "先区分三个画板，再寻找跨越板面延续的树影、人物与颜色。边框把图像分开，观看却可以把它们重新接成一片环境。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先区分三个画板，再寻找跨越板面延续的树影、人物与颜色。边框把图像分开，观看却可以把它们重新接成一片环境。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方说明《公共花园》原有九块装饰画板，由亚历山大·纳唐松为巴黎宅邸订制。这里的组合是其中一部分，不能当成整个系列。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅博纳尔的花园画板比较：绘画原本怎样包围一个居室？今天在博物馆里分件看，哪些空间关系会被保留或丢失？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-152916",
    "zoneId": "2-62",
    "room": "62",
    "title": "公牛",
    "original": "Taureau",
    "artist": "保罗·茹夫",
    "year": "1900",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/taureau-152916",
    "inventoryNumber": "OAO 1803",
    "locationText": "Niveau médian, Salle 62",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ryv1aptqwq3bt0g.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/taureau-152916",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先沿公牛的侧面轮廓看它如何填满横向幅面，再看身体离背景凸出多少。",
    "short": "先沿公牛的侧面轮廓看它如何填满横向幅面，再看身体离背景凸出多少。浮雕必须在有限厚度里制造重量。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先沿公牛的侧面轮廓看它如何填满横向幅面，再看身体离背景凸出多少。浮雕必须在有限厚度里制造重量。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方记录这件釉面炻器浮雕为1900年世博会雷内·比内设计入口的构件，由亚历山大·比戈执行陶瓷制作。建筑装饰与动物塑造在此相遇。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅能从四周观看的动物小像比较：浮雕把你固定在较窄的视角，圆雕则邀请你绕行，二者怎样表现同一种体量？"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-15534",
    "zoneId": "2-62",
    "room": "62",
    "title": "垂耳小猪",
    "original": "Goret, oreilles tombantes, ventre dégagé",
    "artist": "弗朗索瓦·蓬蓬",
    "year": "1908",
    "artworkType": "sculpture",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/goret-oreilles-tombantes-ventre-degage-15534",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 62",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/hzf1bxbe07vxhsw.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/goret-oreilles-tombantes-ventre-degage-15534",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看垂耳与腹部之间的轮廓，再想哪些极少的特征已经足以让你认出小猪。",
    "short": "先看垂耳与腹部之间的轮廓，再想哪些极少的特征已经足以让你认出小猪。省略细节不等于忽略观察。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看垂耳与腹部之间的轮廓，再想哪些极少的特征已经足以让你认出小猪。省略细节不等于忽略观察。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方登记为1908年的石膏习作，只有约5.1厘米高。缩小到手掌尺度的研究，不应被屏幕放大误读成一件大型雕塑。"
      },
      {
        "title": "继续走，再比较",
        "text": "与同厅《北极熊》青铜小像比较：不同动物的重量和步态，需要怎样不同的轮廓？共同的概括方法并不会抹掉差异。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  },
  {
    "id": "collection-143052",
    "zoneId": "2-64",
    "room": "64",
    "title": "斗鸡纹盘",
    "original": "Plat à décor de combat de coqs",
    "artist": "吕西安·德芒",
    "year": "1900–1905",
    "artworkType": "decorative",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/plat-decor-de-combat-de-coqs-143052",
    "inventoryNumber": null,
    "locationText": "Niveau médian, Salle 64",
    "checkedAt": "2026-11-12",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gwq1bx56oowy20w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/plat-decor-de-combat-de-coqs-143052",
    "imageCredit": "图像：奥赛馆方媒体库；完整摄影及权利署名见来源页。",
    "question": "先看两只公鸡如何占据圆盘，再观察它们的方向是否让视线围着盘面转动。",
    "short": "先看两只公鸡如何占据圆盘，再观察它们的方向是否让视线围着盘面转动。器皿的边界本身就是构图条件。",
    "chapters": [
      {
        "title": "从画面或形体开始",
        "text": "先看两只公鸡如何占据圆盘，再观察它们的方向是否让视线围着盘面转动。器皿的边界本身就是构图条件。"
      },
      {
        "title": "材料、尺度与艺术史",
        "text": "馆方说明此作使用带金属光泽装饰的彩陶，并将它放在欧洲金属虹彩陶艺的长期传统中。网页尺寸异常，本资料不据此推断原物大小。"
      },
      {
        "title": "继续走，再比较",
        "text": "与本区玻璃和釉面陶器比较：闪光有时来自金属，有时来自釉或材料夹层。相似的视觉效果并不保证相同工艺。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体构图与形体",
      "note": "观察整件作品的轮廓、比例和材料关系；这里没有标示原作墙位或未经核实的细节坐标。"
    },
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified"
  }
];

;
// orsay-review-additions.js
// Evidence-backed additions from the 2026-11-17 acceptance review.
// Scene associations describe this Demo, never verified physical wall locations.
window.ORSAY_SCENE_ASSOCIATIONS={"ingresSource":["0-1"],"ingresVenusPaphos1852":["0-1"],"geromeCockfight":["0-2"],"tissotFaustMarguerite1860":["0-2"],"cabanelVenus":["0-3"],"bouguereauVenus1879":["0-3"],"daumierBaillot1833":["0-4"],"daumierRepublic":["0-4"],"daumierLaundress1863":["0-4"],"milletAngelus1859":["0-5"],"milletGleaners":["0-5"],"milletShepherdess1863":["0-5"],"bretonGleanersRecall1859":["0-5"],"courbetWounded":["0-6"],"courbetSource1868":["0-6"],"courbetAtelier":["0-7"],"courbetBurial1849":["0-7"],"delacroixMaroc":["0-lille-1"],"hebertMalaria1849":["0-lille-1"],"carpeauxSelf1859":["0-lille-1"],"fromentinNile":["0-8a"],"beatoCamels1880":["0-8a"],"fromentinEzneh1876":["0-8b"],"harrisonSolitude1893":["0-8c"],"vallottonDinner1899":["0-8c"],"claudelImplorante1899":["0-8c"],"geromeJerusalem":["0-lille-2"],"amauryDuvalLoynes1862":["0-9"],"sargentPailleron1879":["0-9"],"bonnatPasca":["0-9"],"carpeauxAnnaBust1860":["0-9"],"carpeauxUgolin":["0-9bis"],"carpeauxAnnaMask1860":["0-9bis"],"cabaillotSalon1874":["0-10a"],"morisotCradle1872":["0-10a"],"stevensHonfleur1891MNR":["0-10b"],"mnrSainteVictoireFront":["0-10b"],"mnrSainteVictoireBack":["0-10b"],"rodinEternalSpring1884MNR":["0-10b"],"renoirJuliaDaudetMNR":["0-10b"],"puvisHistory1866MNR":["0-10b"],"anonymousMountainMNR527":["0-10b"],"cezanneKettle":["0-11"],"cezanneRouvelMNR":["0-11"],"manetBalcony":["0-12"],"tissotTwoSisters1863":["0-12"],"degasFamily":["0-13"],"degasValernesMNR":["0-13"],"manetZola":["0-14"],"manetOlympia1863":["0-14"],"manetDejeuner1863":["0-18"],"morisotButterflies":["0-18"],"manetMorisotFan1872":["0-18"],"weigeleChauchard1903":["0-seine-1"],"corotCatalpa1869":["0-seine-1"],"dupreOak1860":["0-seine-1"],"milletLittleShepherdess":["0-seine-1"],"rousseauStormPond1865":["0-seine-1"],"diazWoodlandRoad1865":["0-seine-1"],"carolusGlove1869":["0-seine-2"],"navletParis1855":["0-paris"],"peduzziOperaModel":["0-paris"],"munierOperaQuarter1914":["0-paris"],"falguiereTarcisius":["0-sculpture"],"bartholdiLiberty1889":["0-sculpture"],"holzerGoTogether2026":["0-sculpture"],"coutureRomans1847":["0-sculpture"],"orsayNaveArchitecture":["0-sculpture"],"cassattBanjo1894":["0-temp-i"],"cassattMother1897":["0-temp-i"],"bartholdiVrContext2026":["0-temp-ii"],"vuillardClaudeBernheim1906":["2-pavilion-amont"],"rousseauSnakeCharmer1907":["2-pavilion-amont"],"denisDoveScreenRight1896":["2-pavilion-amont"],"orsayTower2":["2-tower-t"],"danielDupuisExpo1889":["2-50"],"yencesseViolet1900":["2-50"],"fritelPoetry1900":["2-51"],"fritelApollo1900":["2-51"],"restaurantArchitecture":["2-restaurant"],"dalouProneSketch1883":["2-55"],"cormonCain1880":["2-55"],"holzerWarHistory55":["2-55"],"cabet1871":["2-55"],"dalouForgeron1886":["2-56"],"hoetgerHumanMachine1902":["2-56"],"dalouChatimentsRelief":["2-56"],"bashkirtseffMeeting1884":["2-57"],"holzerArchiveVoices":["2-57"],"devambezCharge1902Archive":["2-57"],"bastienLepageHaymaking1877":["2-58"],"lhermitteHarvestPay1882":["2-58"],"bartholomeCryingGirl1894":["2-59"],"moreauJason1865":["2-59"],"blancheProust1892":["2-60"],"holzerStoneAndLight":["2-60"],"danethanAquarelles1888":["2-61"],"vanDeVeldeChair":["2-61"],"hortaAubecqEnsemble1904":["2-61"],"bugattiWalkingPanther1904":["2-62"],"pomponDuck1911":["2-62"],"galleSuchANight":["2-63"],"galleDragonflyCabinet1904":["2-63"],"majorelleWaterlilyLamp":["2-64"],"guimardStainedGlass1897":["2-64"],"bugattiDrageoir1910":["2-65"],"carriesGrenouillard":["2-65"],"damptKnightFireplace1906":["2-65"],"lachenalMistletoeSaucer":["2-66"],"charpentierDiningRoom1901":["2-66"],"orsayMiddleTerraceView":["2-west-south-connector"],"rodinGatesOfHell":["2-terrace-rodin"],"rodinMinotaur1885":["2-terrace-rodin"],"barriasNature1899":["2-terrace-1870"],"pomponPolarBear":["2-terrace-1880"],"cezanneAuvers":["2-67"],"pissarroEnnery":["2-67"],"renoirGladioli":["2-67"],"vuillardSalon":["2-67"],"derainBridge":["2-67"],"lautrecJaneAvril1892":["2-68"],"lautrecSeule":["2-68"],"lautrecLeLit1892":["2-68"],"marvilleVercingetorix1865":["2-69a"],"bartholdiLibertyRoute":["2-69a"],"ferniqueAssembly1884":["2-69a"],"soitouxRepublic1850":["2-69b"],"flamantMonduitWorkshop1876":["2-69b"],"clesingerRepublic1878":["2-69b"],"denisMuses":["2-70"],"bonnardWhiteCat1894":["2-70"],"bonnardAlley":["2-71"],"bonnardPlaceClichy1894":["2-71"],"bonnardCrepuscule":["2-72"],"bonnardWomanCat1891":["2-72"],"masekLibuse":["3-art-nouveau"],"kastnerChair1899":["3-art-nouveau"],"stuckWildHunt1899":["3-art-nouveau"],"loosChair1898":["4-art-nouveau"],"mackmurdoChair1886":["4-art-nouveau"],"orsayTower5":["5-tower-t"],"room28ClockArchitecture":["5-28"],"gervex1885jury":["5-28"],"monetGardenWomen1866":["5-29"],"monet1873poppies":["5-29"],"monetMagpie1869":["5-29"],"monet1872basin":["5-30"],"monetArgenteuilRegatta1874":["5-30"],"caillebotteBoat1877":["5-31"],"degas1876cafe":["5-31"],"degasDanceClass1873":["5-31"],"guillauminValhubert1880":["5-32"],"monet1874bridge":["5-32"],"monetCamilleDeathbed1879":["5-32"],"bracquemondParabereTureen1892":["5-33"],"bracquemond1878":["5-33"],"monetUmbrellaRight1886":["5-34"],"monet1886":["5-34"],"monetDieppe1897":["5-35"],"renoir1907":["5-35"],"monetRouenPortal1892":["5-35"],"arlesienne":["5-36"],"night":["5-36"],"fritillaries":["5-36"],"siesta":["5-36"],"italian":["5-36"],"church":["5-36"],"self1887":["5-36"],"gachet":["5-36"],"eugene":["5-36"],"cottages":["5-36"],"roses":["5-36"],"bedroom":["5-36"],"self1889":["5-36"],"degasBlue":["5-37"],"renoirGabrielle":["5-37"],"morisotHydrangea":["5-37"],"crossIrmaClare1891":["5-38"],"seurat1887":["5-38"],"seuratCircus1891":["5-38"],"lucePileDrivers1902":["5-39"],"signac1893":["5-39"],"cross1908cypresses":["5-40"],"selmersheimRascasse1914":["5-40"],"laRochefoucauldEm1900":["5-40"],"denis1903imitation":["5-41"],"denis1903imitationLight":["5-41"],"signac1892wellArchive":["5-42"],"serusier1888talisman":["5-43"],"gauguin1898whitehorse":["5-44"],"redon1901frieze":["5-45"],"zolaShadow1886":["5-46"],"rivierechatnoir1887":["5-46"],"salisShadow1886":["5-46"],"caranDrums":["5-47"],"caranHorseMurat":["5-47"],"campanaClockArchitecture":["5-cafe"]};
window.ORSAY_SCENE_DRAWN_ASSOCIATIONS={"ingresSource":["0-1"],"ingresVenusPaphos1852":["0-1"],"geromeCockfight":["0-2"],"tissotFaustMarguerite1860":["0-2"],"cabanelVenus":["0-3"],"bouguereauVenus1879":["0-3"],"daumierRepublic":["0-4"],"daumierLaundress1863":["0-4"],"daumierBaillot1833":["0-4"],"milletAngelus1859":["0-5"],"milletGleaners":["0-5"],"bretonGleanersRecall1859":["0-5"],"milletShepherdess1863":["0-5"],"courbetWounded":["0-6"],"courbetSource1868":["0-6"],"courbetAtelier":["0-7"],"courbetBurial1849":["0-7"],"delacroixMaroc":["0-lille-1"],"hebertMalaria1849":["0-lille-1"],"carpeauxSelf1859":["0-lille-1"],"fromentinNile":["0-8a"],"beatoCamels1880":["0-8a"],"fromentinEzneh1876":["0-8b"],"harrisonSolitude1893":["0-8c"],"vallottonDinner1899":["0-8c"],"claudelImplorante1899":["0-8c"],"geromeJerusalem":["0-lille-2"],"amauryDuvalLoynes1862":["0-9"],"sargentPailleron1879":["0-9"],"bonnatPasca":["0-9"],"carpeauxAnnaBust1860":["0-9"],"carpeauxUgolin":["0-9bis"],"carpeauxAnnaMask1860":["0-9bis"],"cabaillotSalon1874":["0-10a"],"anonymousMountainMNR527":["0-10b"],"mnrSainteVictoireBack":["0-10b"],"cezanneKettle":["0-11"],"cezanneRouvelMNR":["0-11"],"manetBalcony":["0-12"],"tissotTwoSisters1863":["0-12"],"degasFamily":["0-13"],"degasValernesMNR":["0-13"],"manetZola":["0-14"],"manetOlympia1863":["0-14"],"manetDejeuner1863":["0-18"],"morisotButterflies":["0-18"],"manetMorisotFan1872":["0-18"],"weigeleChauchard1903":["0-seine-1"],"corotCatalpa1869":["0-seine-1"],"dupreOak1860":["0-seine-1"],"milletLittleShepherdess":["0-seine-1"],"rousseauStormPond1865":["0-seine-1"],"diazWoodlandRoad1865":["0-seine-1"],"carolusGlove1869":["0-seine-2"],"navletParis1855":["0-paris"],"bartholdiVrContext2026":["0-temp-ii"],"vuillardClaudeBernheim1906":["2-pavilion-amont"],"rousseauSnakeCharmer1907":["2-pavilion-amont"],"denisDoveScreenRight1896":["2-pavilion-amont"],"orsayTower2":["2-tower-t"],"fritelApollo1900":["2-51"],"dalouProneSketch1883":["2-55"],"cormonCain1880":["2-55"],"holzerWarHistory55":["2-55"],"cabet1871":["2-55"],"dalouForgeron1886":["2-56"],"hoetgerHumanMachine1902":["2-56"],"dalouChatimentsRelief":["2-56"],"bashkirtseffMeeting1884":["2-57"],"holzerArchiveVoices":["2-57"],"devambezCharge1902Archive":["2-57"],"bastienLepageHaymaking1877":["2-58"],"bartholomeCryingGirl1894":["2-59"],"moreauJason1865":["2-59"],"blancheProust1892":["2-60"],"holzerStoneAndLight":["2-60"],"vanDeVeldeChair":["2-61"],"danethanAquarelles1888":["2-61"],"bugattiWalkingPanther1904":["2-62"],"pomponDuck1911":["2-62"],"galleSuchANight":["2-63"],"galleDragonflyCabinet1904":["2-63"],"majorelleWaterlilyLamp":["2-64"],"guimardStainedGlass1897":["2-64"],"bugattiDrageoir1910":["2-65"],"carriesGrenouillard":["2-65"],"lachenalMistletoeSaucer":["2-66"],"charpentierDiningRoom1901":["2-66"],"rodinGatesOfHell":["2-terrace-rodin"],"rodinMinotaur1885":["2-terrace-rodin"],"barriasNature1899":["2-terrace-1870"],"pomponPolarBear":["2-terrace-1880","2-sculpture-connector"],"cezanneAuvers":["2-67"],"pissarroEnnery":["2-67"],"renoirGladioli":["2-67"],"vuillardSalon":["2-67"],"derainBridge":["2-67"],"lautrecSeule":["2-68"],"lautrecJaneAvril1892":["2-68"],"lautrecLeLit1892":["2-68"],"marvilleVercingetorix1865":["2-69a"],"ferniqueAssembly1884":["2-69a"],"soitouxRepublic1850":["2-69b"],"flamantMonduitWorkshop1876":["2-69b"],"clesingerRepublic1878":["2-69b"],"denisMuses":["2-70"],"bonnardWhiteCat1894":["2-70"],"bonnardAlley":["2-71"],"bonnardPlaceClichy1894":["2-71"],"bonnardCrepuscule":["2-72"],"bonnardWomanCat1891":["2-72"],"masekLibuse":["3-art-nouveau"],"kastnerChair1899":["3-art-nouveau"],"stuckWildHunt1899":["3-art-nouveau"],"loosChair1898":["4-art-nouveau"],"mackmurdoChair1886":["4-art-nouveau"],"orsayTower5":["5-tower-t"],"monet1873poppies":["5-29"],"monetGardenWomen1866":["5-29"],"monetMagpie1869":["5-29"],"monet1872basin":["5-30"],"monetArgenteuilRegatta1874":["5-30"],"degas1876cafe":["5-31"],"caillebotteBoat1877":["5-31"],"degasDanceClass1873":["5-31"],"monet1874bridge":["5-32"],"guillauminValhubert1880":["5-32"],"monetCamilleDeathbed1879":["5-32"],"bracquemond1878":["5-33"],"bracquemondParabereTureen1892":["5-33"],"monet1886":["5-34"],"monetUmbrellaRight1886":["5-34"],"renoir1907":["5-35"],"monetDieppe1897":["5-35"],"monetRouenPortal1892":["5-35"],"fritillaries":["5-36"],"italian":["5-36"],"self1887":["5-36"],"eugene":["5-36"],"arlesienne":["5-36"],"night":["5-36"],"bedroom":["5-36"],"self1889":["5-36"],"siesta":["5-36"],"church":["5-36"],"gachet":["5-36"],"cottages":["5-36"],"roses":["5-36"],"degasBlue":["5-37"],"renoirGabrielle":["5-37"],"morisotHydrangea":["5-37"],"seurat1887":["5-38"],"crossIrmaClare1891":["5-38"],"seuratCircus1891":["5-38"],"signac1893":["5-39"],"lucePileDrivers1902":["5-39"],"cross1908cypresses":["5-40"],"selmersheimRascasse1914":["5-40"],"laRochefoucauldEm1900":["5-40"],"denis1903imitationLight":["5-41"],"serusier1888talisman":["5-43"],"gauguin1898whitehorse":["5-44"],"redon1901frieze":["5-45"],"zolaShadow1886":["5-46"],"caranDrums":["5-47"],"caranHorseMurat":["5-47"],"denis1903imitation":["5-41"]};
// These objects are documented in official exhibition/articles rather than object-page URLs.
window.ORSAY_GUIDE_KINDS={"anonymousMountainMNR527":"artwork","peduzziOperaModel":"artwork","ferniqueAssembly1884":"artwork","denis1903imitation":"artwork","denis1903imitationLight":"artwork"};
window.ORSAY_REVIEW_ADDITIONS=[
  {
    "id": "review-905",
    "zoneId": "0-12",
    "room": "12",
    "title": "康复者",
    "original": "Le Convalescent",
    "artist": "卡罗吕斯－迪朗",
    "year": "约1860",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-convalescent-905",
    "locationText": "Rez-de-chaussée, Salle 12",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/nhf1butuycbx600.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-convalescent-905",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 99,
      "width": 125.5
    },
    "question": "为什么一张安静的肖像，原来属于另一幅画？",
    "short": "先沿人物的身体轮廓看，再看他与画面四边的距离。这个画框留下了什么，又拿走了什么？",
    "chapters": [
      {
        "title": "画框也会改变故事",
        "text": "人物的动作被收进一块横向画面。先不急着寻找病因，观察身体怎样占据空间，头与手是否把目光引向同一个方向。作品题名给出“康复”的线索，画面中的停顿则需要靠姿态和明暗去感受。"
      },
      {
        "title": "一幅画留下的片段",
        "text": "馆方说明，这件作品来自画家参加里尔维卡竞赛的《探望康复者》。获奖后，画家仍不满意，把原画裁成片段，只保留康复者与另一块白狗图像。今天看见的完整边框，并不等于最初完整的构图；裁切本身也是作品历史。"
      },
      {
        "title": "从片段想到现代生活",
        "text": "与同厅《阳台》比较：人物同样可以静止，观看关系却不同。一幅画让我们靠近身体，另一幅将人隔在栏杆之后。注意画家怎样决定距离，比仅记住人物身份更能解释观看的感受。"
      }
    ],
    "locationEvidenceNote": "2026-11-17读取馆方逐件页艺术家、尺寸和作品介绍；地点由当日馆方搜索正文复核为底层12厅。重复打开位置段落超时，未当作现场盘点或墙位测量。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先沿人物的身体轮廓看，再看他与画面四边的距离。这个画框留下了什么，又拿走了什么？"
    }
  },
  {
    "id": "review-976",
    "zoneId": "0-12",
    "room": "12",
    "title": "沐浴",
    "original": "Le Bain",
    "artist": "阿尔弗雷德·史蒂文斯",
    "year": "1873–1874",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-bain-976",
    "inventoryNumber": "INV 20846",
    "locationText": "Rez-de-chaussée, Salle 12",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/rou1buwxwbixjq8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-bain-976",
    "imageCredit": "© Musée d’Orsay, dist. GrandPalaisRmn / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 73.5,
      "width": 92.8
    },
    "question": "日常生活中的沐浴，怎样变成一幅值得停留的画？",
    "short": "比较人体、器物和周围空白：画家把你的注意力安排在人物身上，还是让你先看见一个生活环境？",
    "chapters": [
      {
        "title": "从生活的尺度进入",
        "text": "这件作品高约七十四厘米，是一幅可以近距离观看的室内题材油画。沿着人物与器物相接的边缘看：轮廓的清楚或柔和，会改变我们感到的触觉与距离。先把自己的目光路径说出来，再看题名有没有影响判断。"
      },
      {
        "title": "题名改变观看的身份",
        "text": "馆方还登记“沐浴中的女人”和“浴缸”等别名。叫它“沐浴”，强调动作；叫它“浴缸”，又把日常物件推到中心。美术史的题名不是透明标签，同一画面可以因命名而让人物、活动或器物成为主角。"
      },
      {
        "title": "从女神走到日常身体",
        "text": "想起底层《维纳斯的诞生》：两件作品都涉及身体，但神话与私人生活建立了不同的观看理由。可以比较画面如何用环境组织视线，不把两种题材简单排成“理想”与“真实”的高低等级。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "比较人体、器物和周围空白：画家把你的注意力安排在人物身上，还是让你先看见一个生活环境？"
    }
  },
  {
    "id": "review-706",
    "zoneId": "0-14",
    "room": "14",
    "title": "阅读",
    "original": "La Lecture",
    "artist": "爱德华·马奈",
    "year": "19世纪",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/la-lecture-706",
    "inventoryNumber": "RF 1944 17",
    "locationText": "Rez-de-chaussée, Salle 14",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/gif1butt37f12gw.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/la-lecture-706",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 61,
      "width": 73.2
    },
    "question": "画中有人阅读，画外的我们又在读什么？",
    "short": "先比较人物、书页与周围浅色部分，寻找目光停顿的位置。",
    "chapters": [
      {
        "title": "阅读也是一种姿态",
        "text": "书页、手与人物的身体，把一个日常动作留在静止的画面里。试着区分两种注意力：画中人投入什么，我们又被什么颜色和边缘吸引。看画并不总沿着人物的目光走，画家还会用明暗另外安排一条路线。"
      },
      {
        "title": "留心我们不知道的部分",
        "text": "馆方这条档案给出的创作年代范围很宽，不能擅自把一个常见年份当成已核实日期。这不妨碍先观察：日常室内活动如何成为独立题材，衣着和家具如何与面部分享画面，而不是只充当背景。"
      },
      {
        "title": "把马奈放进不同场景",
        "text": "与《奥林匹亚》及《埃米尔·左拉》比较：面对观众、投入自己的活动、被书籍和图像围绕，会让人物与我们建立不同关系。马奈的现代性并非某一种固定笔触，也可以从他如何安排观看者的位置来理解。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先比较人物、书页与周围浅色部分，寻找目光停顿的位置。"
    },
    "dateEvidenceNote": "馆方档案登记创作时间为1848至1883，未在本轮进一步确定单一年份。"
  },
  {
    "id": "review-711",
    "zoneId": "0-14",
    "room": "14",
    "title": "斗牛",
    "original": "Combat de taureaux",
    "artist": "爱德华·马奈",
    "year": "1865–1866",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/combat-de-taureaux-711",
    "inventoryNumber": "RF 1976 8",
    "locationText": "Rez-de-chaussée, Salle 14",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/yfh1butt4bo0xxc.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/combat-de-taureaux-711",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Hervé Lewandowski",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 90,
      "width": 111
    },
    "question": "一场快速的冲突，怎样被压进静止的画面？",
    "short": "沿人物和动物身体的方向看，找到互相冲撞或突然中断的线。",
    "chapters": [
      {
        "title": "先读运动的方向",
        "text": "不要先追求辨认每一个细节。用目光沿身体轮廓走一遍，再看地面的空白怎样把动作分开。画家可以让几处强烈明暗替代逐项描写，把观看速度加快；所谓“未画细”，有时正是组织动作的方法。"
      },
      {
        "title": "题材与画法不是同一件事",
        "text": "馆方把这幅油画定在1865至1866年。斗牛题材给出戏剧性，但题材本身不能解释作品怎样成立：同一事件可以被画成历史叙事，也可以成为运动、光线和色块的实验。这里可以先用画面的证据判断，再考虑故事。"
      },
      {
        "title": "比较两种戏剧性",
        "text": "在同厅回看《奥林匹亚》的静止姿态。紧张感未必来自身体运动，也可能来自人物向观众投来的目光。将两幅画并置在记忆里，会发现“戏剧性”是画家与观看者共同建立的关系。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "沿人物和动物身体的方向看，找到互相冲撞或突然中断的线。"
    }
  },
  {
    "id": "review-714",
    "zoneId": "0-14",
    "room": "14",
    "title": "窗边女子（习作）",
    "original": "Une dame à sa fenêtre (étude)",
    "artist": "爱德华·马奈",
    "year": "1865",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/une-dame-sa-fenetre-etude-714",
    "inventoryNumber": "RF 3664",
    "locationText": "Rez-de-chaussée, Salle 14",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/lvz1cjbr9cxcw8w.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/une-dame-sa-fenetre-etude-714",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 92,
      "width": 73.5
    },
    "question": "一道窗框，怎样把人物与我们隔开？",
    "short": "先看窗的边界，再看人物靠近或离开边界的地方。",
    "chapters": [
      {
        "title": "在画框中再放一个框",
        "text": "窗让一幅画内部又出现一道边界。比较窗边的竖线与人物柔软的轮廓：哪些地方把身体收住，哪些地方又把目光引向画外？画中的开口不只是背景，它也决定我们像过客、客人还是旁观者。"
      },
      {
        "title": "习作不是未完成的次等品",
        "text": "馆方把它登记为1865年的“习作”，另名《安热莉娜》。习作可以用较集中的手段研究姿态、光线或构图，不必承担完整叙事。观察哪些部分处理得简略、哪些边缘很确定，比用细节数量评价完成度更有帮助。"
      },
      {
        "title": "沿着窗边继续比较",
        "text": "与《阳台》比较人物和建筑的关系，再想到《埃米尔·左拉》周围的书籍与图像。不同边界把人放进不同的社会空间；先找画面中的线和遮挡，再谈人物性格，避免从面部表情直接替人物编故事。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先看窗的边界，再看人物靠近或离开边界的地方。"
    }
  },
  {
    "id": "review-993",
    "zoneId": "5-29",
    "room": "29",
    "title": "沙伊的铺石路",
    "original": "Le Pavé de Chailly",
    "artist": "克洛德·莫奈",
    "year": "约1865",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-pave-de-chailly-993",
    "inventoryNumber": "RF 1672",
    "locationText": "Niveau supérieur, Salle 29",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/umo1buwygmt1erk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-pave-de-chailly-993",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay) / Sylvie Chan-Liat",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 43.5,
      "width": 59.3
    },
    "question": "一条路，怎样让平面的画布产生深度？",
    "short": "沿道路向远处看，再把注意力从“走进去”改为“看表面的色块”。",
    "chapters": [
      {
        "title": "两种观看来回切换",
        "text": "道路会把目光向远处带，而树木、地面与天空又是画布上并列的形状。先体验纵深，再看近处和远处的笔触有什么变化。风景画的魅力常在这两种感受之间：一方面像能进入，另一方面又始终是有颜料的平面。"
      },
      {
        "title": "从早期莫奈开始看",
        "text": "馆方将这件约1865年的作品归在29厅，并记录其后来进入莫罗－内拉东捐赠收藏。它让我们看到莫奈早期处理道路与树木的问题。不要只用后来睡莲的印象反推他的每一件早期作品。"
      },
      {
        "title": "与雪地的路比较",
        "text": "回想《喜鹊》：道路、栅栏或树影都能引导视线，但季节会改变明暗对比与空间节奏。比较两幅画如何区分近与远，比仅判断哪一幅颜色更漂亮更能看出画家的选择。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "沿道路向远处看，再把注意力从“走进去”改为“看表面的色块”。"
    }
  },
  {
    "id": "review-899",
    "zoneId": "5-29",
    "room": "29",
    "title": "诺曼底农家庭院",
    "original": "Cour de ferme en Normandie",
    "artist": "克洛德·莫奈",
    "year": "约1863",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/cour-de-ferme-en-normandie-899",
    "inventoryNumber": "RF 3703",
    "locationText": "Niveau supérieur, Salle 29",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/mdr1butuxksi400.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/cour-de-ferme-en-normandie-899",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / René-Gabriel Ojéda",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 65.2,
      "width": 81.5
    },
    "question": "一座普通农家庭院，为什么值得被画下来？",
    "short": "看地面、房屋与植物如何分割画面，再寻找让日常空间变得有秩序的重复形状。",
    "chapters": [
      {
        "title": "从物件走向关系",
        "text": "先识别庭院，再暂时忘掉每个物件的名字。屋顶、墙面与地面各占多少面积？明亮部分是连成一片，还是被阴影切断？这种观察把风景从“画了什么地方”变成“怎样组织一个地方”。"
      },
      {
        "title": "风景不只是名胜",
        "text": "馆方将这幅油画定在约1863年，高约六十五厘米。一个没有宏大事件的庭院也可以成为主体：画家需要从普通环境中选择视点、距离与光线。它的价值不能靠风景名气来代替。"
      },
      {
        "title": "比较开放与围合",
        "text": "与《沙伊的铺石路》比较：路邀请目光向前，庭院更容易让视线在周围边界之间折返。莫奈不只是观察光，也通过选择地点的结构安排观看。记住这种“走入”与“停留”的差别，再去看后来的河流与花园。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "看地面、房屋与植物如何分割画面，再寻找让日常空间变得有秩序的重复形状。"
    }
  },
  {
    "id": "review-16720",
    "zoneId": "2-58",
    "room": "58",
    "title": "圣旺罢工",
    "original": "Grève à Saint-Ouen",
    "artist": "保罗·德朗斯",
    "year": "1908",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/greve-saint-ouen-16720",
    "inventoryNumber": "",
    "locationText": "Niveau médian, Salle 58",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zsw1bxyx3vumce8.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/greve-saint-ouen-16720",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay)",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 127.3,
      "width": 192.5
    },
    "question": "许多人的聚集，怎样变成一个有力量的整体？",
    "short": "先观察人群的密集与空隙，再找哪一个方向把这些身体连在一起。",
    "chapters": [
      {
        "title": "人群中的个人与整体",
        "text": "远看时，人物可能先连成几块大的明暗；近看时，姿态才逐渐分开。在两种距离之间切换，观察画面如何既保留个体又形成共同的动作。这里的观看方法是形式分析，不把每个表情当成已经证实的心理。"
      },
      {
        "title": "让劳动进入公共空间",
        "text": "馆方把这件1908年的油画题为《圣旺罢工》。与表现日常劳作的画不同，题名把集体行动带进来：劳动者不仅是劳动的身体，也能成为公共事件的行动者。具体事件背景仍应以历史资料为准，不能仅从画面补出时间线。"
      },
      {
        "title": "与收工之后比较",
        "text": "和同厅《收割干草》比较群体与个体、行动与停顿。两幅画都可谈劳动，但它们用不同的空间距离让观众接近劳动者。题材的社会意义和构图中的身体安排，应放在一起看。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先观察人群的密集与空隙，再找哪一个方向把这些身体连在一起。"
    }
  },
  {
    "id": "review-265582",
    "zoneId": "2-58",
    "room": "58",
    "title": "艺术之友",
    "original": "Konstvänner",
    "artist": "范妮·布拉特",
    "year": "1885",
    "source": "https://www.musee-orsay.fr/en/artworks/konstvanner-amateurs-dart-ou-amis-de-lart-265582",
    "inventoryNumber": "RF MO P 2022 6",
    "locationText": "Niveau médian, Salle 58",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-room-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ahs1bvfcuxqfoww.jpg",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/konstvanner-amateurs-dart-ou-amis-de-lart-265582",
    "imageCredit": "© Musée d’Orsay, dist. RMN-Grand Palais / Sophie Crépy",
    "readerOnly": true,
    "locationScope": "room",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 114.5,
      "width": 172.2
    },
    "question": "当孩子们看着画家作画时，谁在看谁？",
    "short": "顺着孩子们的目光找到画中画，再回到作画的女子与周围风景。",
    "chapters": [
      {
        "title": "一幅关于观看的画",
        "text": "馆方说明，乡间的孩子围观一位女子在户外写生。多数目光聚向正在完成的画布，我们却还能看见他们以及画家身后的环境。画中画形成了第二个观看中心，把“看艺术”本身变成题材。"
      },
      {
        "title": "女性画家与艺术教育",
        "text": "布拉特1885年凭此作在斯德哥尔摩获奖。馆方将背景联系到女性进入完整艺术课程的机会；画中女子有时被称为自画像，但馆方认为也可能是同学，不能把她的身份写成定论。作品让女性作为艺术生产者出现，而不只作为被画的模特。"
      },
      {
        "title": "把目光带回展厅",
        "text": "我们此刻也在观看别人观看艺术。比较孩子们围拢的姿态与自己的站位，再想想博物馆如何用画框、距离和展签组织目光。这个问题不是画家的已证实原意，而是从作品出发的今日观察。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "顺着孩子们的目光找到画中画，再回到作画的女子与周围风景。"
    }
  },
  {
    "id": "review-15567",
    "zoneId": "2-terrace-1880",
    "room": "terrace1880",
    "title": "帕里斯的裁判",
    "original": "Jugement de Pâris",
    "artist": "奥古斯特·雷诺阿、理查德·吉诺",
    "year": "1914",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/jugement-de-paris-15567",
    "inventoryNumber": "RF 2745",
    "locationText": "Niveau médian, Terrasse des sculptures 1880–1910",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-terrace-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zme1bxbvmo11wcg.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/jugement-de-paris-15567",
    "imageCredit": "© Adagp, Paris, 2026 © RMN-Grand Palais (Musée d’Orsay) / René-Gabriel Ojéda",
    "readerOnly": true,
    "locationScope": "terrace",
    "wallPosition": "unverified",
    "objectType": "relief",
    "dimensionsCm": {
      "height": 76.2,
      "width": 94.5,
      "depth": 10
    },
    "question": "浅浅的浮雕，怎样让身体有前后的层次？",
    "short": "先从正面找最凸出的部分，再想象光从侧面掠过时，阴影会怎样变化。",
    "chapters": [
      {
        "title": "空间藏在表面厚度里",
        "text": "馆方登记这件着色石膏高浮雕厚约十厘米。它不像圆雕那样完全离开背板，却仍能让身体互相遮挡、向前突出。比较轮廓的重叠与表面的起伏：前后关系同时依赖造型和落在上面的光。"
      },
      {
        "title": "雕塑的作者可以不止一人",
        "text": "档案同时列雷诺阿与理查德·吉诺，并说明吉诺在行动受限的雷诺阿指导下完成制作。署名背后存在构思、转译和手工塑造的合作关系，不能把执行者当作没有创造性的工具。"
      },
      {
        "title": "从画的触感到雕塑的体积",
        "text": "沿平台比较《水》与《白熊》：浮雕、人物圆雕和动物圆雕如何分别使用轮廓？不要把所有雕塑只当作正面图案；即使当前看的是图像，也可以主动思考侧面、背面与支撑点。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。具体墙位、基座与朝向未核实。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先从正面找最凸出的部分，再想象光从侧面掠过时，阴影会怎样变化。"
    }
  },
  {
    "id": "review-15564",
    "zoneId": "2-terrace-1880",
    "room": "terrace1880",
    "title": "水",
    "original": "Eau",
    "artist": "奥古斯特·雷诺阿、理查德·吉诺",
    "year": "1917",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/eau-15564",
    "inventoryNumber": "",
    "locationText": "Niveau médian, Terrasse des sculptures 1880–1910",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-terrace-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/tju1bvld46fz1vk.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/eau-15564",
    "imageCredit": "© Adagp, Paris, 2026 © RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "readerOnly": true,
    "locationScope": "terrace",
    "wallPosition": "unverified",
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 123,
      "width": 69,
      "depth": 135
    },
    "question": "青铜的重量，怎样通过身体姿态被感到？",
    "short": "沿身体的支撑点看向基座，再观察轮廓如何把重量分配到地面。",
    "chapters": [
      {
        "title": "不只看雕像的正面",
        "text": "馆方记录这件青铜高123厘米、深135厘米，深度甚至超过高度。这个尺寸关系提醒我们：正面照片不能概括它的整个空间。试着想象从两侧观看，哪些身体部分会重叠，哪些空隙又会打开。"
      },
      {
        "title": "从材质到感受",
        "text": "作品标为1917年，档案列雷诺阿与吉诺。青铜的暗部和反光会让同一表面随光线变化；真实雕塑的形体并不随着明暗消失。可以把“物体的体积”和“照片中的影调”分开理解，避免把一张图的黑色当作材质的全部。"
      },
      {
        "title": "与白熊比较重量",
        "text": "《白熊》以动物横向身体建立稳定感，这件人物雕塑则提供另一种支撑结构。比较哪些轮廓最连续、哪些部位突然转折，能帮助我们从“像什么”进入“怎样站在空间里”。"
      }
    ],
    "locationEvidenceNote": "2026-11-17读取馆方逐件页尺寸、材质与图像，并以馆方英/法文搜索正文交叉核对平台地点与共同作者。具体基座和朝向未测绘。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "沿身体的支撑点看向基座，再观察轮廓如何把重量分配到地面。"
    }
  },
  {
    "id": "review-311",
    "zoneId": "5-cachin",
    "room": "卡尚画廊",
    "title": "她们身体的金色",
    "original": "Et l’or de leur corps",
    "artist": "保罗·高更",
    "year": "1901",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/et-lor-de-leur-corps-311",
    "inventoryNumber": "RF 1944 2",
    "locationText": "Niveau supérieur, Galerie Françoise Cachin",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-gallery-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/suv1cugurhpwn9c.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/et-lor-de-leur-corps-311",
    "imageCredit": "© GrandPalaisRmn (musée d’Orsay) / Mathieu Rabeau",
    "readerOnly": true,
    "locationScope": "gallery",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 67,
      "width": 76.5
    },
    "question": "人物的金色，如何与周围环境产生联系？",
    "short": "先比较身体与植物的色块，再看轮廓把人物从环境中分开多少。",
    "chapters": [
      {
        "title": "颜色不只是给物体上色",
        "text": "把人物肤色看作一组与背景相邻的色块：暖与冷、明与暗如何互相改变？如果先认出人物就停止观看，会错过画家怎样通过边缘、面积和重复，让身体与环境形成整体。"
      },
      {
        "title": "画家的塔希提不是透明窗口",
        "text": "馆方把这件作品定在1901年。观看高更描绘的塔希提，应区分画家建构的形象与当地生活本身；一种带有异域想象的画面，不能替代当地人的历史和声音。这里是理解观看位置的提醒，不是替画面中人物指定身份。"
      },
      {
        "title": "与白马带来的绿色比较",
        "text": "想起《白马》的绿色如何跨越动物与植物的边界。在这幅画里，也可以追踪颜色怎样超越物体名称。比较是为了看见画家的形式选择，不把不同作品中所有色彩都套进同一个象征密码。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。仅确认卡尚画廊范围，不推定44厅或具体墙位。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "先比较身体与植物的色块，再看轮廓把人物从环境中分开多少。"
    }
  },
  {
    "id": "review-304",
    "zoneId": "5-cachin",
    "room": "卡尚画廊",
    "title": "维鲁玛蒂",
    "original": "Vairumati",
    "artist": "保罗·高更",
    "year": "1897",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/vairumati-304",
    "inventoryNumber": "RF 1959 5",
    "locationText": "Niveau supérieur, Galerie Françoise Cachin",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-gallery-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/sto1butpi30eeps.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/vairumati-304",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "gallery",
    "wallPosition": "unverified",
    "objectType": "painting",
    "dimensionsCm": {
      "height": 73.5,
      "width": 92.5
    },
    "question": "人物像被摆在舞台上，还是处于自然空间中？",
    "short": "观察人物与周围物体的尺度、前后遮挡和视线方向。",
    "chapters": [
      {
        "title": "先从空间是否连贯看起",
        "text": "寻找能说明前后关系的重叠，再看那些关系是否能组成一个容易进入的空间。画面可能让眼睛不断沿轮廓与色块返回表面。不要急着把不合常规的比例叫作失误，先问它改变了怎样的观看节奏。"
      },
      {
        "title": "名字不能代替文化背景",
        "text": "馆方登记的题名是《Vairumati》，作品作于1897年。面对来自另一种文化语境的题名，不宜只凭中文译名编出完整故事。我们先从画面可见的形式出发；有关人物与传说的具体主张，需要对应的研究资料。"
      },
      {
        "title": "比较人物与风景的关系",
        "text": "与《她们身体的金色》比较：人物是由背景包围，还是像图案一样与背景交织？这种比较让我们理解高更如何安排形象，同时保留对“谁在描述谁”的追问。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。仅确认卡尚画廊范围，不推定44厅或具体墙位。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "观察人物与周围物体的尺度、前后遮挡和视线方向。"
    }
  },
  {
    "id": "review-297",
    "zoneId": "5-cachin",
    "room": "卡尚画廊",
    "title": "风景中的塔希提女子",
    "original": "Tahitienne dans un paysage",
    "artist": "保罗·高更",
    "year": "1893",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/tahitienne-dans-un-paysage-297",
    "inventoryNumber": "RF 1958 12",
    "locationText": "Niveau supérieur, Galerie Françoise Cachin",
    "checkedAt": "2026-11-17",
    "evidenceMethod": "official-page-body",
    "status": "official-gallery-record",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/aju1buwsmch0ekg.jpg",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/tahitienne-dans-un-paysage-297",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "readerOnly": true,
    "locationScope": "gallery",
    "wallPosition": "unverified",
    "objectType": "painting-on-glass",
    "dimensionsCm": {
      "height": 116,
      "width": 75
    },
    "question": "换成玻璃作为材料，画面还和油画一样吗？",
    "short": "观察人物轮廓与大面积颜色的关系，再想象不同材料怎样影响画面的表面感。",
    "chapters": [
      {
        "title": "先不要把所有画都当作画布油画",
        "text": "馆方把这件1893年的作品材料登记为玻璃，并归为壁画。它高116厘米、宽75厘米。观看时可以先比较边缘与色块的组织；不要从数字照片的亮度直接推断现场透明度、背光方式或安装结构。"
      },
      {
        "title": "图像也属于一个物件",
        "text": "在屏幕上，两张图可能拥有相同大小，但真实作品的材料和尺寸会改变观看。这里的玻璃记录使我们意识到：艺术作品不仅有画面内容，也有承载图像的物体。材料史与形式分析可以一起进入观看。"
      },
      {
        "title": "带着材料问题继续逛",
        "text": "从这件作品想到新艺术区的玻璃、陶瓷与家具：绘画与装饰艺术之间的边界并非总是清楚。比较图案怎样服从一个物体的轮廓，比把所有作品都归成“漂亮的图”更有收获。"
      }
    ],
    "locationEvidenceNote": "2026-11-17 读取馆方逐件资料；日期是资料核对日，不是现场盘点日。仅确认卡尚画廊范围，不推定44厅或具体墙位。",
    "focus": {
      "x": 50,
      "y": 50,
      "label": "整体与细节",
      "note": "观察人物轮廓与大面积颜色的关系，再想象不同材料怎样影响画面的表面感。"
    }
  }
];

;
// orsay-completion-additions.js
// Source-backed additions, checked 2026-11-17.
// Room/gallery scope is explicit; no record asserts a measured wall or plinth location.
// Integrate ORSAY_COMPLETION_ADDITIONS before orsay-collection-ui.js.
window.ORSAY_COMPLETION_ADDITIONS=[
  {
    "id": "completion-9990",
    "zoneId": "0-14",
    "room": "14",
    "title": "马奈父母像",
    "original": "Monsieur et Madame Auguste Manet",
    "artist": "爱德华·马奈",
    "year": "1860",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/monsieur-et-madame-auguste-manet-9990",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/monsieur-et-madame-auguste-manet-9990",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ovg1butw1mc5m74.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Salle 14",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "room",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "painting",
    "dimensionsCm": {
      "height": 110,
      "width": 90
    },
    "question": "两个人一起入画，为什么仍像各有心事？",
    "short": "先看两人的目光，再比较父亲的黑衣、母亲的白袖和蓝色帽带。颜色让我们怎样在两人之间移动？",
    "chapters": [
      {
        "title": "两个人，两个方向",
        "text": "父亲在前，母亲在后，两张脸没有构成对视。黑衣占据大块面积，脸、白袖和花篮从暗处浮现。母亲持篮的手与父亲扶椅的手都很显眼，却被暗色分开。试着遮住花篮，观察两人之间的距离感有什么变化。"
      },
      {
        "title": "亲密题材也要经营形式",
        "text": "作品画于1860年，题名明确是画家的父母。家庭身份并不会自动产生亲切气氛；站位、视线与颜色仍需要组织。把人物的私人关系和画面呈现的关系分开看，能避免把每一种表情都解释成传记。"
      },
      {
        "title": "到另一张马奈面前再试一次",
        "text": "继续看《吹笛少年》：同样以黑色集中注意力，那里却删去了家具和家庭物件。比较两幅中的黑色，能看出它既能描述衣料，也能成为组织整幅画的色块。"
      }
    ],
    "focus": {
      "x": 67,
      "y": 52,
      "label": "白袖与花篮",
      "note": "从母亲的手和花篮借着白袖上行，再对照前景那只扶椅的手。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF 1977 12"
  },
  {
    "id": "completion-709",
    "zoneId": "0-14",
    "room": "14",
    "title": "吹笛少年",
    "original": "Le Fifre",
    "artist": "爱德华·马奈",
    "year": "1866",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-fifre-709",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-fifre-709",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/xal1butt43r3a68.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Salle 14",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "room",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "painting",
    "dimensionsCm": {
      "height": 160.5,
      "width": 97
    },
    "question": "背景几乎消失，少年为什么反而更有存在感？",
    "short": "找一找地面与墙面的分界。然后看黑上衣、红裤子、白背带，怎样让身体一下站到你面前。",
    "chapters": [
      {
        "title": "不靠房间制造空间",
        "text": "灰色背景几乎不交代场所，身体由清楚的轮廓和黑、红、白色块组织。脸和手仍有体积，衣服却在许多地方接近平面。试着同时看见“一个少年”和“几块颜色”，而不是只选其中一种。"
      },
      {
        "title": "借古代大师画当代人物",
        "text": "馆方将它与马奈1865年在普拉多观看委拉斯开兹联系起来：画家把庄重的全身像方式给了一位普通的军乐队少年。1866年的沙龙拒收此画，左拉则支持它。争议不仅在画谁，也在怎样画。"
      },
      {
        "title": "现代性未必来自繁忙的都市",
        "text": "画中没有街道、火车或人群，仍可以谈现代绘画：传统的空间交代被压低，平面色彩变得主动。再看《马奈父母像》，比较背景物件减少之后，你与人物的相遇是否更直接。"
      }
    ],
    "focus": {
      "x": 67,
      "y": 92,
      "label": "鞋与灰色地面",
      "note": "只剩鞋边一点暗色压住地面。再向上看分开站立的两条红裤腿，感受平面色块如何承担重量。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF 1992",
    "framedDimensionsCm": {
      "height": 198.5,
      "width": 135.5
    }
  },
  {
    "id": "completion-16015",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "绝望",
    "original": "Le Désespoir",
    "artist": "让－约瑟夫·佩罗",
    "year": "1869",
    "source": "https://www.musee-orsay.fr/en/artworks/le-desespoir-16015",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/le-desespoir-16015",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ebx1bx4jy2t6cn4.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Jean Schormans",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 108,
      "width": 68
    },
    "question": "一种情绪怎样变成身体的重量？",
    "short": "先看低垂的头和交握的双手，再沿肩背的弧线走到双脚。没有夸张表情，身体也能传达情绪。",
    "chapters": [
      {
        "title": "收拢的身体",
        "text": "人物坐着前倾，头部压低，双臂把视线带向交握的手。注意胸前留下的空隙和身体外轮廓：如果只看脸，就会错过雕塑把情绪分配到整个身体的方式。"
      },
      {
        "title": "石头的重量与人的重量",
        "text": "1869年的大理石作品高108厘米，馆方记录重量575公斤。沉重的材料被处理成有皮肤、发丝和织物差别的身体。观看时可以区分两种重量：实物重量，以及姿态让你感到的心理重量。"
      },
      {
        "title": "与安静的姿态作比较",
        "text": "再看同一通道的《萨福》或平台上的《地中海》：三者都不是疾速动作，却未必传达相同情绪。“低头”不是一个固定意思，还要看四肢、支撑点和周围的空隙。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "先看低垂的头和交握的双手，再沿肩背的弧线走到双脚。没有夸张表情，身体也能传达情绪。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF 197"
  },
  {
    "id": "completion-6036",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "科尔内莉亚，格拉古兄弟之母",
    "original": "Cornélie, mère des Gracques",
    "artist": "朱尔·卡韦利耶",
    "year": "1861",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/cornelie-mere-des-gracques-6036",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/cornelie-mere-des-gracques-6036",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/sij1bx4wr3g9ie8.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Jean Schormans",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 171,
      "width": 121,
      "depth": 127
    },
    "question": "三个身体，怎样成为一个整体？",
    "short": "从母亲的头往下看：两个孩子一高一低，她的手臂把三个人连接起来。",
    "chapters": [
      {
        "title": "先找三个身体的连接处",
        "text": "母亲坐在中央，一个孩子立于身侧，另一个更靠前。手臂、衣褶与脚的位置把人物连成连续的轮廓。可以沿外轮廓看一圈，再找内部的小空隙：群像的整体性就在二者的协调中。"
      },
      {
        "title": "古代人物成为十九世纪的作品",
        "text": "题名指向古罗马的科尔内莉亚与格拉古兄弟，作品则完成于1861年。十九世纪的雕塑借古代人物讲述家庭与教育，并不等于我们正在看一件古罗马原物。材料和服装样式会让两个时代在眼前叠合。"
      },
      {
        "title": "从群像回到肖像",
        "text": "把它与《马奈父母像》比较，重点不是哪种媒介更真实，而是谁靠前、谁获得视线、手如何联系人物。家庭关系既可借故事表达，也会被构图主动安排。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "从母亲的头往下看：两个孩子一高一低，她的手臂把三个人连接起来。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。"
  },
  {
    "id": "completion-8594",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "收割者",
    "original": "Le Faucheur",
    "artist": "欧仁·纪尧姆",
    "year": "1849",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/le-faucheur-8594",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/le-faucheur-8594",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/kpr1bxcwdjm0e1s.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Thierry Ollivier",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 168,
      "width": 78
    },
    "question": "一个劳动动作，为什么像是被精心暂停了？",
    "short": "跟随工具的斜线看双手，再找双脚。身体在哪一侧承受重量，哪一侧准备转动？",
    "chapters": [
      {
        "title": "工具延长了身体",
        "text": "长柄工具使双臂的动作跨出躯干，身体的扭转与脚的站位互相回应。先辨认承重腿，再沿工具方向看：看似静止的雕塑可以把下一步动作留给观众想象。"
      },
      {
        "title": "劳动与理想化可以同时存在",
        "text": "1849年的青铜像高168厘米。劳动题材没有让作品成为工作的逐项记录；裸露的躯体、清晰的肌肉和受控制的站姿仍在经营一种理想形象。观察具体动作，比只贴“写实”标签更有帮助。"
      },
      {
        "title": "金属表面也在塑造动作",
        "text": "青铜的暗色与反光把肩、胸和手臂分开。与旁边白色大理石作品比较，同样的转折会被不同的表面强调。不要把摄影中的每一块高光当作雕塑固有颜色，照明和观看方向也在参与。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "跟随工具的斜线看双手，再找双脚。身体在哪一侧承受重量，哪一侧准备转动？"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF 3990"
  },
  {
    "id": "completion-6465",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "纳西索斯",
    "original": "Narcisse",
    "artist": "保罗·迪布瓦",
    "year": "1867",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/narcisse-6465",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/narcisse-6465",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/smq1bvf6kgxe65c.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Adrien Didierjean",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 185.2,
      "width": 67,
      "depth": 62
    },
    "question": "向下的一次凝视，怎样改变全身的节奏？",
    "short": "从头部倾斜看向肩膀，再看两腿与垂落的布。先观察重心，不急着给人物的心情下结论。",
    "chapters": [
      {
        "title": "头、肩和腿没有一起倾斜",
        "text": "头部向下转，肩与双腿却维持不同方向。布匹贴近身体的一侧，增加了另一条纵向轮廓。缓慢追踪这些线条，会发现静止的姿态也包含微小的对抗。"
      },
      {
        "title": "题名给出神话，形式仍需观看",
        "text": "作品题名是纳西索斯，完成于1867年，以大理石制成，高185.2厘米。知道神话人物身份能提供入口，却不能替代对雕塑的观察：故事并没有告诉你为什么这只手如此弯曲、布为何落在这里。"
      },
      {
        "title": "把美感拆成可比较的选择",
        "text": "与《收割者》比较，都是直立人体，但工具、布匹和目光形成不同的节奏。所谓理想美不是一副统一模板，而是一连串关于比例、姿势、支撑和表面处理的决定。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "从头部倾斜看向肩膀，再看两腿与垂落的布。先观察重心，不急着给人物的心情下结论。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。"
  },
  {
    "id": "completion-5036",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "苏珊娜",
    "original": "Suzanne",
    "artist": "保罗·卡贝",
    "year": "1861",
    "source": "https://www.musee-orsay.fr/en/artworks/suzanne-5036",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/suzanne-5036",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/bsa1bx4wqsl78tc.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / René-Gabriel Ojéda",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 120,
      "width": 50
    },
    "question": "转头、抬腿、拢布，这些动作怎样让人感到被观看？",
    "short": "先看头与躯干转向是否一致，再看抬起的脚和手里握住的织物。",
    "chapters": [
      {
        "title": "姿态把身体折成几个方向",
        "text": "头部侧转，身体前倾，一条腿抬起，手将布贴向身体。几组方向并不完全一致，所以坐姿没有变成静态的几何块。观察轮廓，再看织物从哪里开始遮挡皮肤。"
      },
      {
        "title": "观看者也在作品关系中",
        "text": "1861年的大理石雕像以“苏珊娜”为题。即使暂不补全题材故事，你也可以问：人物的回头是否让观众意识到自己正在看她？这是观看关系的分析，不是替人物断言某一种心理。"
      },
      {
        "title": "别把底座算成身体",
        "text": "馆方分别记录雕像与椭圆形大理石底座的尺寸。实物高度、展示高度和照片里的大小是不同的东西。与其他坐像比较时，先比较身体比例，再考虑底座怎样改变观众仰视或平视的角度。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "先看头与躯干转向是否一致，再看抬起的脚和手里握住的织物。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "baseDimensionsCm": {
      "height": 96,
      "width": 65,
      "depth": 100
    }
  },
  {
    "id": "completion-8154",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "绕线的女子",
    "original": "La Dévideuse",
    "artist": "朱尔·萨尔姆松",
    "year": "1863",
    "source": "https://www.musee-orsay.fr/en/artworks/la-devideuse-8154",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/la-devideuse-8154",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/cdl1bx6qqcz8lxc.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Tony Querrec",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 120.9,
      "width": 68.4,
      "depth": 94
    },
    "question": "日常的小动作，怎样值得被铸成青铜？",
    "short": "把目光停在双手之间，再顺着衣褶看到椅子与脚。动作很小，雕塑却给了它持续的时间。",
    "chapters": [
      {
        "title": "双手之间的空隙是主角",
        "text": "女子坐着，两手停在胸前不同高度。手指与视线把注意力集中到一个很小的范围，宽大的裙装则形成稳定的下半部。试着比较上部动作的精细与下部体量的厚重。"
      },
      {
        "title": "日常活动进入公共观看",
        "text": "作品完成于1863年，同年在沙龙购入。绕线不是宏大的英雄事件，但青铜和近真人尺度使这个日常动作有了公开展示的分量。题材的重要性，也会被材料、尺度和展览制度重新安排。"
      },
      {
        "title": "从劳动主题看形式差异",
        "text": "与《收割者》比较，一个工具把动作推向外部，一个动作收拢在双手间。都涉及劳动，却组织出不同的观看速度。不要只把它们放进同一个主题，还要看动作如何占用空间。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "把目光停在双手之间，再顺着衣褶看到椅子与脚。动作很小，雕塑却给了它持续的时间。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF 193 / LUX 94"
  },
  {
    "id": "completion-16012",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "萨福",
    "original": "Sapho",
    "artist": "詹姆斯·普拉迪耶",
    "year": "1852",
    "source": "https://www.musee-orsay.fr/en/artworks/sapho-16012",
    "imagePage": "https://www.musee-orsay.fr/en/artworks/sapho-16012",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/joq1bvi4l0k5wbk.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / image RMN-GP",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 118,
      "width": 67,
      "depth": 120
    },
    "question": "不弹奏的琴，为什么仍能帮助我们“听见”这件雕塑？",
    "short": "看倚在一旁的琴，再看低垂的头与交握的手。乐器没有被使用，停顿因此变得可见。",
    "chapters": [
      {
        "title": "先看停止的动作",
        "text": "琴靠在身体旁边，双手却没有拨弦。头、手和屈起的腿向内收拢，使视线回到人物自身。与激烈动作相比，这种停顿需要观众多停一会儿，才会开始感到其张力。"
      },
      {
        "title": "题材身份与情绪表达",
        "text": "普拉迪耶1852年的大理石像以古希腊诗人萨福为题。乐器提供身份线索，身体姿态承担了更多情绪工作。知道人物是谁之后，仍要问：如果暂时遮住琴，你还能从形体读出什么？"
      },
      {
        "title": "与另一种安静比较",
        "text": "《绝望》同样低头，《地中海》也向内收拢。不要用一个“沉思”概括三者；比较肩线、手的位置、衣褶和身体周围的空间。雕塑的情绪不是题名自动附送的，而是观看中逐步形成的。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "看倚在一旁的琴，再看低垂的头与交握的手。乐器没有被使用，停顿因此变得可见。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。"
  },
  {
    "id": "completion-175048",
    "zoneId": "0-sculpture",
    "room": "Allée centrale des sculptures",
    "title": "佩涅洛佩",
    "original": "Pénélope",
    "artist": "朱尔·卡韦利耶",
    "year": "1849",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/penelope-175048",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/penelope-175048",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/ezg1bx54cdinwyo.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Rez-de-chaussée, Allée centrale des sculptures",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 147,
      "width": 80.5,
      "depth": 128
    },
    "question": "等待，怎样被雕成一种姿势？",
    "short": "看低下的头、放在膝前的手和一层层向下垂落的衣褶。没有事件发生，时间却似乎没有停止。",
    "chapters": [
      {
        "title": "坐姿里的缓慢节奏",
        "text": "人物的头向前低垂，手臂靠近膝部，长衣褶持续把视线引向基座。轮廓并不戏剧化，但重复的垂直线条让“停留”有了可观察的节奏。"
      },
      {
        "title": "古典题材与委托作品",
        "text": "1849年的白色大理石像以佩涅洛佩为题，馆方记录其与吕伊纳公爵的委托有关，2016年购入奥赛。古典形象也处在具体的委托、收藏和展陈历史中，不是脱离生活而自动出现的“永恒美”。"
      },
      {
        "title": "衣褶不仅是技术展示",
        "text": "把衣褶与《萨福》比较：有的褶皱贴近身体揭示体积，有的向外铺开形成独立节奏。先区分这两种作用，再判断服装怎样帮助你理解人物的姿态，而不是只赞叹“雕得很像”。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "看低下的头、放在膝前的手和一层层向下垂落的衣褶。没有事件发生，时间却似乎没有停止。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。"
  },
  {
    "id": "completion-15413",
    "zoneId": "2-terrace-1880",
    "room": "Terrasse des sculptures 1880-1910",
    "title": "地中海",
    "original": "Méditerranée",
    "artist": "阿里斯蒂德·马约尔",
    "year": "1923–1927（本件大理石版本）",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/mediterranee-15413",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/mediterranee-15413",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/jvb1butqrfdv1og.jpg",
    "imageCredit": "© RMN-Grand Palais (Musée d’Orsay) / Mathieu Rabeau",
    "checkedAt": "2026-11-17",
    "locationText": "Niveau médian, Terrasse des sculptures 1880-1910",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 110.5,
      "width": 117.5,
      "depth": 68.5
    },
    "question": "不靠故事和表情，雕塑还能怎样打动人？",
    "short": "先沿抬起的腿、弯曲的手臂和低垂的头寻找三角形，再看这些形状怎样收拢成一个整体。",
    "chapters": [
      {
        "title": "让体量自己说话",
        "text": "人物把四肢收向身体，屈起的膝和弯起的手臂形成相互套叠的几何关系。表面平滑，表情克制。此时可以把注意力从“她在想什么”移向“这些体量怎样取得平衡”。"
      },
      {
        "title": "同一构思，不同版本",
        "text": "这一构思在1905年已展出；奥赛这件大理石版本制作于1923至1927年，源于1923年的国家委托。不同材质与版本有各自年代，不能把最初构思的年份直接当作眼前实物的制作年。"
      },
      {
        "title": "与罗丹相比，问题改变了",
        "text": "看过罗丹的复杂表面后，再看这里的连续曲面：光线不会被同样细碎地打断。比较不是决定谁更好，而是体会雕塑怎样从动作与情绪转向体量、轮廓和节奏，也为后来更抽象的观看方式留下入口。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "先沿抬起的腿、弯曲的手臂和低垂的头寻找三角形，再看这些形状怎样收拢成一个整体。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。"
  },
  {
    "id": "completion-200186",
    "zoneId": "2-terrace-1880",
    "room": "Terrasse des sculptures 1880-1910",
    "title": "喷泉人物 II",
    "original": "Figure pour une fontaine II",
    "artist": "安德斯·佐恩",
    "year": "1911",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/figure-pour-une-fontaine-ii-200186",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/figure-pour-une-fontaine-ii-200186",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/srw1bx7a2x8n94w.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Niveau médian, Terrasse des sculptures 1880-1910",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 102
    },
    "question": "没有喷泉时，我们怎样看一件为喷泉命名的雕塑？",
    "short": "看双臂自然下垂的轮廓和脚下狭窄的支撑。标题提到喷泉，但眼前的身体仍值得单独观察。",
    "chapters": [
      {
        "title": "直立并不意味着完全对称",
        "text": "双臂下垂、身体保持纵向，但肩、骨盆和膝的位置带来微小偏移。试着从头到脚画一条想象的中线，看身体在哪些地方偏离它。"
      },
      {
        "title": "从用途到博物馆中的对象",
        "text": "馆方将它记为1911年的青铜作品，高102厘米，2017年入藏。题名保留了喷泉用途的线索，却不能据此在数字场景中凭空添加水池或水流。对象的来源与今天的展示环境需要分开理解。"
      },
      {
        "title": "站在安静与运动之间",
        "text": "与《地中海》对照，一个向上延展，一个向内折叠。比较头与身体的比例、表面反光和轮廓转折，你会发现即使都没有夸张动作，雕塑仍能要求不同的观看节奏。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "看双臂自然下垂的轮廓和脚下狭窄的支撑。标题提到喷泉，但眼前的身体仍值得单独观察。"
    },
    "locationEvidenceNote": "2026-11-17核对馆方作品档案与其可检索正文的位置字段，图片取自同一档案。位置精度止于该厅或整个平台/通道；不代表当季现场全量盘点，具体基座、墙面和先后顺序未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF MO S 2017 3"
  },
  {
    "id": "completion-165829",
    "zoneId": "2-terrace-1880",
    "room": "Terrasse des sculptures 1880-1910",
    "title": "劫夺",
    "original": "L’enlèvement",
    "artist": "吕西安·施内格",
    "year": "约1909",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/lenlevement-165829",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/lenlevement-165829",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/bqy1bxghrsmv38g.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Niveau médian, Terrasse des sculptures 1880-1910",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 35,
      "width": 18,
      "depth": 12
    },
    "question": "一件仅35厘米高的小雕塑，如何容纳强烈动作？",
    "short": "先辨认交叠的身体，再看向上扭转的轮廓。不要让放大的图片掩盖了它原本很小的尺度。",
    "chapters": [
      {
        "title": "重叠让动作不容易一次看清",
        "text": "两个身体紧密交织，四肢与躯干形成多次转折。先看外轮廓，再慢慢辨认内部结构：看不清不一定是缺点，它也会迫使观众想象换一个方向观看。"
      },
      {
        "title": "小尺度与粗细变化",
        "text": "这件约1909年的棕色包浆青铜作品仅35厘米高。表面起伏与紧缩的姿态使它富有力量，但它不是真人大小的纪念像。数字放大有助于细看，也需要记住真实尺度。"
      },
      {
        "title": "用表面比较不同的雕塑语言",
        "text": "与佐恩较平缓的立像或马约尔平滑的大理石比较：这里的光线被不规则表面切分成更多明暗。观看一件雕塑，不只读轮廓，也是在读表面如何接住光。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "先辨认交叠的身体，再看向上扭转的轮廓。不要让放大的图片掩盖了它原本很小的尺度。"
    },
    "locationEvidenceNote": "2026-11-17读取馆方法文作品档案及图片，并与英文位置字段交叉核对为1880–1910雕塑平台。可读页面由搜索服务缓存；不代表当天现场盘点，具体基座未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "S RF 2013 7",
    "displayScaleClass": "small-sculpture"
  },
  {
    "id": "completion-204680",
    "zoneId": "2-terrace-1880",
    "room": "Terrasse des sculptures 1880-1910",
    "title": "佩尔尼马斯",
    "original": "Pernimase",
    "artist": "莱奥波尔德·肖沃",
    "year": "1919",
    "source": "https://www.musee-orsay.fr/fr/oeuvres/pernimase-204680",
    "imagePage": "https://www.musee-orsay.fr/fr/oeuvres/pernimase-204680",
    "imageUrl": "https://cdn.mediatheque.epmoo.fr/link/3c9igq/qek1bxe93k78uzk.jpg",
    "imageCredit": "© Musée d’Orsay, Dist. RMN-Grand Palais / Patrice Schmidt",
    "checkedAt": "2026-11-17",
    "locationText": "Niveau médian, Terrasse des sculptures 1880-1910",
    "status": "official-room-record",
    "evidenceMethod": "official-page-body",
    "locationScope": "gallery",
    "locationConfidence": "official-location-text",
    "wallPosition": "unverified",
    "placementConfidence": "not-measured",
    "readerOnly": true,
    "objectType": "sculpture",
    "dimensionsCm": {
      "height": 48.5,
      "width": 21,
      "depth": 18
    },
    "question": "它像哪一种动物，又为什么无法只归入一种动物？",
    "short": "看长颈、宽耳和坐姿，把熟悉的部分逐一认出来，再看组合后陌生的整体。",
    "chapters": [
      {
        "title": "熟悉的部位，陌生的生命",
        "text": "大眼、展开的耳形、细长的颈部与收拢的身体让我们不断猜测。这里不必急着找到“正确物种”；试着观察，哪些形状让你觉得亲近，哪些让你觉得奇异。"
      },
      {
        "title": "幻想也能通过具体材料成立",
        "text": "馆方将这件1919年的小像记为锤击青铜，高48.5厘米，题材为幻想生物。一个并不存在的身体仍须有能被观看的重心、表面和轮廓，想象并不意味着形式可以随意。"
      },
      {
        "title": "从逼真走向创造形象",
        "text": "与平台上写实的人体或动物雕塑比较，可以问一个更大的问题：艺术的目标是否总是复制已见之物？这件作品提供另一条路——把熟悉的视觉经验重新组织成一个未曾见过的生命。"
      }
    ],
    "focus": {
      "x": 50,
      "y": 50,
      "label": "从整体到细节",
      "note": "看长颈、宽耳和坐姿，把熟悉的部分逐一认出来，再看组合后陌生的整体。"
    },
    "locationEvidenceNote": "2026-11-17读取馆方法文作品档案及图片，并与英文位置字段交叉核对为1880–1910雕塑平台。可读页面由搜索服务缓存；不代表当天现场盘点，具体基座未测量。",
    "interpretationNote": "基础事实来自馆方档案；观察问题与跨作品比较为本项目原创导读，不冒称馆方结论。",
    "inventoryNumber": "RF MO S 2019 9",
    "displayScaleClass": "small-sculpture"
  }
];

;
// orsay-atlas.js
// Generated from orsay-atlas.json. Edit the JSON source, then run node orsay-build-atlas.js.
window.ORSAY_ATLAS={"version":"2026-summer","guideFileMonth":"2026-05","checkedAt":"2026-10-19","guide":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8126_0.pdf","guideChinese":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Asie%20e%CC%81te%CC%8126_0.pdf","guideLandingPage":"https://www.musee-orsay.fr/fr/visite","guideLinkCheckedAt":"2026-11-11","guideContentCheckedAt":"2026-10-28","guideContentDigests":{"europe":"910735436d8b51085b108e656924032ebd36bb7e6fe4222a9a2bd1dd3658baa4","asia":"93aac6c341e48f5480c06f41bff7aa0399d612d448e8025db003159d329974cc"},"notice":"游客导览图只确认区域、楼层和大致布局；本清单不声称门洞、楼梯出口或逐墙画位已核实。","guideNumberedRoomIds":["0-1","0-2","0-3","0-4","0-5","0-6","0-7","0-8a","0-8b","0-8c","0-9","0-9bis","0-10a","0-10b","0-11","0-12","0-13","0-14","0-18","2-50","2-51","2-55","2-56","2-57","2-58","2-59","2-60","2-61","2-62","2-63","2-64","2-65","2-66","2-67","2-68","2-69a","2-69b","2-70","2-71","2-72","5-28","5-29","5-30","5-31","5-32","5-33","5-34","5-35","5-36","5-37","5-38","5-39","5-40","5-41","5-42","5-43","5-44","5-45","5-46","5-47"],"guideCirculationMarkerScope":"按 2026 夏季图逐层登记 F、T、C、D 字母交通区；E 为同一 Pavillon Amont 交通场景内另设的无障碍电梯入口。覆盖只验证 Demo 中有可达地标，不证明各标记间的楼梯、电梯或当日开放。","guideCirculationMarkerIds":["0-core-f","0-core-c","2-core-f","2-tower-t","2-core-c","2-core-d","3-core-f","4-core-f","5-core-f","5-tower-t","5-core-c","5-core-d"],"guideSecondaryLiftMarkers":[{"label":"E","sourceId":"guide-2026-summer","checkedAt":"2026-10-28","zoneIds":["0-core-f","2-core-f","3-core-f","4-core-f"],"note":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"}],"guideNamedAreaScope":"2026 夏季游客图上已登记的非编号艺术画廊、临展区与雕塑平台；不计餐饮、服务点、塔楼交通核或已有厅号的空间。分组依据图面区域，内部划段为交互示意。","guideNamedAreaGroups":[{"level":"0","label":"中央雕塑通廊","zoneIds":["0-aisle","0-sculpture"]},{"level":"0","label":"巴黎专题区","zoneIds":["0-paris"]},{"level":"0","label":"塞纳画廊 1","zoneIds":["0-seine-1"]},{"level":"0","label":"塞纳画廊 2","zoneIds":["0-seine-2"]},{"level":"0","label":"里尔画廊 1","zoneIds":["0-lille-1"]},{"level":"0","label":"里尔画廊 2","zoneIds":["0-lille-2"]},{"level":"0","label":"临时展区 I","zoneIds":["0-temp-i"]},{"level":"0","label":"临时展区 II","zoneIds":["0-temp-ii"]},{"level":"2","label":"罗丹雕塑平台","zoneIds":["2-terrace-rodin"]},{"level":"2","label":"塞纳侧雕塑平台","zoneIds":["2-west-connector","2-terrace-1870","2-west-south-connector"]},{"level":"2","label":"里尔侧雕塑平台","zoneIds":["2-terrace-1880"]},{"level":"2","label":"Pavillon Amont 中层展区","zoneIds":["2-pavilion-amont"]},{"level":"3","label":"Pavillon Amont 三层","zoneIds":["3-art-nouveau"]},{"level":"4","label":"Pavillon Amont 四层","zoneIds":["4-art-nouveau"]},{"level":"5","label":"弗朗索瓦丝·卡尚画廊","zoneIds":["5-cachin-entry","5-cachin"]}],"floors":[{"level":"-1","label":"中央大厅下层 · 餐饮服务","zones":[{"id":"-1-cafe-gare","name":"Café de la Gare · 馆方 2025 图标 -1 层；当季入口待核","kind":"service","playable":true,"geometry":"schematic-descent-and-cafe"}]},{"level":"0","label":"底层 · 现实主义与十九世纪中叶","zones":[{"id":"0-core-c","name":"C 交通点 · 底层入口侧","kind":"circulation","playable":true,"geometry":"guide-core-position-stair-and-lift-geometry-schematic"},{"id":"0-core-f","name":"F 交通核 · 底层入口","kind":"circulation","playable":true},{"id":"0-entrance","name":"入口与服务区","kind":"circulation","playable":true},{"id":"0-aisle","name":"中央大厅与雕塑中轴","kind":"circulation","playable":true},{"id":"0-1","name":"十九世纪五十年代的绘画：安格尔与德拉克洛瓦","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-2","name":"古典趣味：热罗姆与新希腊派","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-3","name":"学院派裸体：布格罗与卡巴内尔","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-4","name":"1848 与现实主义","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-5","name":"米勒","kind":"gallery","playable":true,"artworkPlacement":"mixed-room-verified-status-conflicted-and-unexhibited-digital-reproductions"},{"id":"0-6","name":"库尔贝与现实主义","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-7","name":"Salle Sylvain Amic · 库尔贝大型作品","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-lille-1","name":"里尔画廊 1 · 艺术家的旅行","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"0-8a","name":"里尔画廊 1 · 8a","kind":"gallery","themeCertainty":"unlisted","playable":true,"artworkPlacement":"none-current-room-work-verified-historical-digital-guides"},{"id":"0-8b","name":"8b · 东方主义与旅行绘画","kind":"gallery","themeCertainty":"curator-article-2026","playable":true,"artworkPlacement":"none-current-single-work-location-conflict-digital-archive"},{"id":"0-8c","name":"里尔画廊 1 · 8c","kind":"gallery","themeCertainty":"current-exhibition","playable":true,"validFrom":"2026-10-13","validThrough":"2027-01-03"},{"id":"0-lille-2","name":"里尔画廊 2 · 9、10a、10b 厅外侧","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"0-9","name":"肖像传统（1850–1880）","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-display-positions-unverified"},{"id":"0-9bis","name":"卡尔波及其草图","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"0-10a","name":"历史绘画与现代风景","kind":"gallery","playable":true},{"id":"0-10b","name":"作品属于谁？· MNR 来源研究厅","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"0-11","name":"塞尚的起点","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-12","name":"现代生活场景","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-13","name":"德加","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-14","name":"马奈","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-18","name":"巴齐耶、莫奈、雷诺阿：十九世纪六十年代","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"0-seine-1","name":"塞纳画廊 1 · 肖沙尔收藏","kind":"gallery","playable":true},{"id":"0-seine-2","name":"塞纳画廊 2 · 十九世纪六十年代的肖像","kind":"gallery","playable":true},{"id":"0-paris","name":"巴黎：现代国家的首都","kind":"gallery","playable":true,"artworkPlacement":"exhibition-digital-only","validFrom":"2026-10-06","validThrough":"2027-01-17"},{"id":"0-sculpture","name":"1850–1880 雕塑","kind":"sculpture","playable":true,"artworkPlacement":"digital-only"},{"id":"0-temp-i","name":"临时展区 I · 塞纳侧（当季展览分配待核）","kind":"temporary","playable":true},{"id":"0-temp-ii","name":"临时展区 II · 塞纳侧（当季展览分配待核）","kind":"temporary","playable":true}]},{"level":"2","label":"中层 · 装饰艺术、象征主义与世纪之交","zones":[{"id":"2-core-c","name":"C 交通点 · 50 号连桥侧","kind":"circulation","playable":true,"geometry":"guide-core-position-stair-and-lift-geometry-schematic"},{"id":"2-core-f","name":"F 交通核 · 中层入口","kind":"circulation","playable":true},{"id":"2-pavilion-amont","name":"Pavillon Amont · 中层现代装饰展区","kind":"gallery","playable":true,"artworkPlacement":"pavilion-level-digital-only"},{"id":"2-tower-t","name":"T 塔楼 · 建筑展区（中层）","kind":"gallery","playable":true,"artworkPlacement":"building-history-digital-only"},{"id":"2-50","name":"奖章画廊","kind":"gallery","playable":true},{"id":"2-51","name":"节庆大厅","kind":"gallery","playable":true,"artworkPlacement":"fixed-ceiling-work-image-position-schematic"},{"id":"2-core-d","name":"D 电梯交通区 · 51 厅与餐厅邻近","kind":"circulation","playable":true,"geometry":"guide-D-lift-marker-schematic-vestibule-and-door"},{"id":"2-restaurant","name":"Restaurant · 旧酒店餐厅","kind":"service","playable":true},{"id":"2-55","name":"历史绘画","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"2-56","name":"劳动者形象","kind":"gallery","playable":true},{"id":"2-57","name":"57 厅 · 《J’AI VU》场地（逐件陈列待核）","kind":"gallery","themeCertainty":"current-exhibition-venue-room-theme-unverified","playable":true},{"id":"2-58","name":"自然主义","kind":"gallery","playable":true,"artworkPlacement":"room-level-digital-only"},{"id":"2-59","name":"象征主义","kind":"gallery","playable":true},{"id":"2-60","name":"60 厅 · 普鲁斯特肖像与《J’AI VU》学习点","kind":"gallery","themeCertainty":"current-exhibition-venue-room-theme-unverified","playable":true},{"id":"2-61","name":"新艺术运动 · 展区 61","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-62","name":"新艺术运动 · 展区 62","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-63","name":"新艺术运动 · 展区 63","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-64","name":"新艺术运动 · 展区 64","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-65","name":"新艺术运动 · 展区 65","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-66","name":"新艺术运动 · 展区 66","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-object-photo-reproductions-display-schematic"},{"id":"2-west-south-connector","name":"塞纳侧雕塑平台 · 55–60 厅通行段（交互示意）","kind":"circulation","themeCertainty":"interpretive-label","playable":true},{"id":"2-west-connector","name":"中层西翼新艺术展区连接带（交互示意）","kind":"circulation","themeCertainty":"interpretive-label","playable":true},{"id":"2-terrace-rodin","name":"罗丹平台","kind":"sculpture","playable":true,"artworkPlacement":"digital-only"},{"id":"2-terrace-1870","name":"塞纳侧雕塑平台 · 罗丹至 55–60 厅通行段（比例示意）","kind":"sculpture","playable":true,"artworkPlacement":"digital-only"},{"id":"2-terrace-1880","name":"里尔侧雕塑平台 · 临中殿栏边（同一平台）","kind":"sculpture","playable":true,"artworkPlacement":"digital-only"},{"id":"2-67","name":"菲利普·迈耶捐赠与卡加诺维奇收藏","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"2-sculpture-connector","name":"里尔侧雕塑平台 · 近展厅一侧（连续空间分段）","kind":"circulation","themeCertainty":"guide-label","playable":true},{"id":"2-68","name":"图卢兹－洛特雷克：舞台与幕后","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"2-69a","name":"69a · 巴托尔迪展范围候选；当季分区用途待核","kind":"gallery","playable":true},{"id":"2-69b","name":"69b · 巴托尔迪展范围候选；当季分区用途待核","kind":"gallery","playable":true,"artworkPlacement":"room-69-digital-only","geometry":"schematic-subdivision-and-door"},{"id":"2-70","name":"博纳尔、德尼、瓦洛东、维亚尔","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"2-71","name":"Zeineb 与 Jean-Pierre Marcie-Rivière 收藏","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"2-72","name":"纳比派","kind":"gallery","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"}]},{"level":"3","label":"Pavillon Amont 三层 · 新艺术运动","zones":[{"id":"3-core-f","name":"F 交通核 · Pavillon Amont 三层","kind":"circulation","playable":true},{"id":"3-art-nouveau","name":"新艺术运动：中欧、北欧与斯堪的纳维亚","kind":"gallery","playable":true,"artworkPlacement":"digital-only"}]},{"level":"4","label":"Pavillon Amont 四层 · 新艺术运动","zones":[{"id":"4-core-f","name":"F 交通核 · Pavillon Amont 四层","kind":"circulation","playable":true},{"id":"4-art-nouveau","name":"新艺术运动：奥地利、英国与美国","kind":"gallery","playable":true,"artworkPlacement":"digital-only"}]},{"level":"5","label":"顶层 · 印象派与后印象派","zones":[{"id":"5-core-f","name":"F 交通核 · 五层入口","kind":"circulation","playable":true},{"id":"5-tower-t","name":"T 塔楼 · 建筑展区（五层）","kind":"gallery","playable":true,"artworkPlacement":"building-history-digital-only"},{"id":"5-28","name":"钟厅与建筑","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"5-29","name":"印象派 · Moreau-Nélaton 收藏","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-30","name":"印象派 · 30 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-31","name":"印象派 · 31 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-32","name":"印象派 · 32 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-33","name":"Marie 与 Félix Bracquemond：装饰艺术图稿（至 2026-12-06）","kind":"temporary","playable":true,"artworkPlacement":"digital-only","validFrom":"2026-09-22","validThrough":"2026-12-06"},{"id":"5-34","name":"印象派 · 34 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-35","name":"印象派 · 35 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-36","name":"梵高","kind":"gallery","playable":true,"artworkPlacement":"room-verified-plus-unexhibited-archive-digital-reproductions-wall-unverified"},{"id":"5-37","name":"37 厅 · 导览图与现行作品页的主题不一致","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"digital-only"},{"id":"5-cachin-entry","name":"Café Campana 至卡尚画廊连接带","kind":"circulation","playable":true,"geometry":"schematic"},{"id":"5-38","name":"新印象派 · 38 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-core-d","name":"D 电梯交通区 · 38 厅与 Café Campana 邻近","kind":"circulation","playable":true,"geometry":"guide-D-lift-marker-schematic-vestibule-and-door"},{"id":"5-39","name":"新印象派 · 39 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-40","name":"新印象派 · 40 厅","kind":"gallery","themeCertainty":"group","playable":true,"artworkPlacement":"room-verified-digital-reproductions-wall-unverified"},{"id":"5-41","name":"版画与素描陈列室 · 莫里斯·德尼：插画中的基督教神秘体验（至 2027-01-10）","kind":"temporary","playable":true,"artworkPlacement":"exhibition-digital-only","validFrom":"2026-10-08","validThrough":"2027-01-10"},{"id":"5-42","name":"弗朗索瓦丝·卡尚画廊 · 42 厅","kind":"gallery","themeCertainty":"unlisted","playable":true},{"id":"5-43","name":"阿旺桥派：贝尔纳、高更、塞吕西耶","kind":"gallery","playable":true},{"id":"5-44","name":"高更在塔希提","kind":"gallery","playable":true},{"id":"5-45","name":"雷东与纳比派","kind":"gallery","playable":true},{"id":"5-46","name":"黑猫歌舞厅","kind":"gallery","playable":true},{"id":"5-47","name":"电影（1895–1914）","kind":"gallery","playable":true,"artworkPlacement":"digital-only"},{"id":"5-core-c","name":"C 交通点 · 卡尚画廊尽头（五层）","kind":"circulation","playable":true},{"id":"5-cafe","name":"Café Campana 与大钟","kind":"landmark","playable":true},{"id":"5-terrace","name":"室外露台（季节性）","kind":"seasonal","playable":true,"geometry":"seasonal-schematic-terrace"},{"id":"5-cafe-west","name":"室外露台西端咖啡点","kind":"service","playable":true,"geometry":"schematic-terrace-west-kiosk-actual-boundary-unverified"},{"id":"5-cachin","name":"弗朗索瓦丝·卡尚画廊","kind":"gallery","playable":true,"geometry":"schematic-existing-wing"}]}],"walkLinks":[{"from":"0-entrance","to":"0-core-c","evidence":"2026-guide-C-symbol-in-ground-entry-service-zone-entry-door-unverified","door":"unverified"},{"from":"0-core-c","to":"2-core-c","evidence":"2026-guide-matching-C-stair-symbols-ground-and-middle-stair-details-unverified","mode":"stairs","door":"unverified"},{"from":"0-core-c","to":"2-core-c","evidence":"2026-guide-matching-C-accessible-lift-symbols-ground-and-middle-lift-door-unverified","mode":"lift","door":"unverified"},{"from":"2-core-c","to":"2-50","evidence":"2026-guide-C-symbol-next-to-50-bridge-exact-door-unverified","door":"unverified"},{"from":"0-core-f","to":"2-core-f","evidence":"pavilion-unified-stair-and-lift-shaft-2009-and-guide-F","mode":"stairs","door":"unverified"},{"from":"2-core-f","to":"3-core-f","evidence":"pavilion-unified-stair-and-lift-shaft-2009-and-guide-F","mode":"stairs","door":"unverified"},{"from":"3-core-f","to":"4-core-f","evidence":"pavilion-unified-stair-and-lift-shaft-2009-and-guide-F","mode":"stairs","door":"unverified"},{"from":"4-core-f","to":"5-core-f","evidence":"pavilion-unified-stair-and-lift-shaft-2009-and-guide-F","mode":"stairs","door":"unverified"},{"from":"2-core-f","to":"3-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"3-core-f","to":"4-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"4-core-f","to":"5-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"3-core-f","to":"3-art-nouveau","evidence":"guide-gallery-adjacent-to-F-core","door":"unverified"},{"from":"4-core-f","to":"4-art-nouveau","evidence":"guide-gallery-adjacent-to-F-core","door":"unverified"},{"from":"2-core-f","to":"0-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"0-core-f","to":"0-aisle","evidence":"guide-F-near-central-aisle","door":"unverified"},{"from":"0-sculpture","to":"0-entrance","evidence":"guide-entrance-at-central-sculpture-aisle-end","door":"unverified"},{"from":"0-sculpture","to":"-1-cafe-gare","evidence":"2025-museum-guide-cafe-level-minus-one-2026-map-icon-near-nave-entry-unverified","mode":"stairs","door":"unverified"},{"from":"0-sculpture","to":"0-1","evidence":"guide-gallery-adjacent-to-aisle","door":"unverified"},{"from":"0-sculpture","to":"0-2","evidence":"guide-gallery-adjacent-to-aisle","door":"unverified"},{"from":"0-sculpture","to":"0-3","evidence":"guide-gallery-adjacent-to-aisle","door":"unverified"},{"from":"0-3","to":"0-2","evidence":"2026-summer-guide-continuous-lille-side-bays-no-complete-divider-autumn-partitions-unverified","door":"unverified"},{"from":"0-2","to":"0-1","evidence":"2026-summer-guide-continuous-lille-side-bays-no-complete-divider-autumn-partitions-unverified","door":"unverified"},{"from":"0-sculpture","to":"0-4","evidence":"guide-gallery-opposite-side-of-aisle","door":"unverified"},{"from":"0-sculpture","to":"0-5","evidence":"guide-gallery-opposite-side-of-aisle","door":"unverified"},{"from":"0-sculpture","to":"0-6","evidence":"guide-gallery-opposite-side-of-aisle","door":"unverified"},{"from":"0-6","to":"0-5","evidence":"2026-summer-guide-continuous-seine-side-bays-no-complete-divider-autumn-partitions-unverified","door":"unverified"},{"from":"0-5","to":"0-4","evidence":"2026-summer-guide-continuous-seine-side-bays-no-complete-divider-autumn-partitions-unverified","door":"unverified"},{"from":"5-28","to":"5-29","evidence":"guide-adjacency","door":"unverified"},{"from":"5-29","to":"5-30","evidence":"guide-adjacency","door":"unverified"},{"from":"5-30","to":"5-31","evidence":"guide-adjacency","door":"unverified"},{"from":"5-31","to":"5-32","evidence":"guide-adjacency","door":"unverified"},{"from":"5-32","to":"5-33","evidence":"guide-adjacency","door":"unverified"},{"from":"5-cafe","to":"5-terrace","evidence":"museum-operator-summer-terrace-access-door-unverified","door":"unverified"},{"from":"5-terrace","to":"5-cafe-west","evidence":"2026-guide-exterior-terrace-continuity-kiosk-position-unverified","door":"not-applicable"},{"from":"5-33","to":"5-34","evidence":"guide-adjacency","door":"unverified"},{"from":"5-34","to":"5-35","evidence":"guide-adjacency","door":"unverified"},{"from":"5-35","to":"5-36","evidence":"guide-adjacency","door":"unverified"},{"from":"5-36","to":"5-37","evidence":"guide-adjacency","door":"unverified"},{"from":"5-37","to":"5-cafe","evidence":"guide-nearby","door":"unverified"},{"from":"5-cafe","to":"5-cachin-entry","evidence":"guide-corridor-continuity","door":"unverified"},{"from":"5-cachin-entry","to":"5-core-d","evidence":"2026-guide-D-lift-symbol-near-room-38-and-cafe-exact-pedestrian-door-unverified","door":"unverified"},{"from":"5-cachin-entry","to":"5-39","evidence":"guide-adjacency","door":"unverified"},{"from":"5-cachin-entry","to":"5-38","evidence":"guide-adjacency","door":"unverified"},{"from":"5-cachin-entry","to":"5-40","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin-entry","to":"5-cachin","evidence":"guide-Cachin-gallery-continuation","door":"not-applicable"},{"from":"5-cachin-entry","to":"5-41","evidence":"guide-nearby-and-current-exhibition","door":"unverified"},{"from":"5-cachin","to":"5-42","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin","to":"5-43","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin","to":"5-44","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin","to":"5-45","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin","to":"5-46","evidence":"guide-nearby","door":"unverified"},{"from":"5-cachin","to":"5-47","evidence":"guide-nearby","door":"unverified"},{"from":"5-43","to":"5-44","evidence":"2026-guide-open-inner-gallery-strip-around-partial-partition","door":"unverified"},{"from":"5-44","to":"5-45","evidence":"2026-guide-open-inner-gallery-strip-around-partial-partition","door":"unverified"},{"from":"5-45","to":"5-46","evidence":"2026-guide-open-inner-gallery-strip-around-partial-partition","door":"unverified"},{"from":"5-46","to":"5-47","evidence":"2026-guide-open-inner-gallery-strip-around-partial-partition","door":"unverified"},{"from":"5-cachin","to":"5-core-c","evidence":"guide-C-symbol-at-end-of-Cachin-gallery-door-unverified","door":"unverified"},{"from":"5-28","to":"5-core-f","evidence":"guide-F-core-near-room-28","door":"unverified"},{"from":"5-28","to":"5-tower-t","evidence":"guide-T-near-room-28","door":"unverified"},{"from":"5-core-f","to":"2-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"0-core-f","to":"3-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"0-core-f","to":"4-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"0-core-f","to":"5-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"2-core-f","to":"4-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"3-core-f","to":"5-core-f","evidence":"guide-F-core-on-both-levels","mode":"lift","door":"unverified"},{"from":"2-core-f","to":"2-terrace-rodin","evidence":"2011-built-Pavillon-Amont-Seine-terrace-stair-bridge-guide-2026-connection-doors-unverified","mode":"stairs","door":"unverified"},{"from":"2-terrace-rodin","to":"2-terrace-1870","evidence":"2026-guide-Seine-sculpture-terrace-continuity-from-Rodin-toward-west-wing-virtual-segment","door":"not-applicable"},{"from":"2-terrace-rodin","to":"2-tower-t","evidence":"guide-T-near-rodin-terrace","door":"unverified"},{"from":"2-tower-t","to":"5-tower-t","mode":"stairs","evidence":"2026-guide-T-stair-symbols-and-2007-Seine-tower-2-to-5-route-entry-geometry-unverified","door":"unverified"},{"from":"2-terrace-rodin","to":"2-67","evidence":"guide-adjacent-gallery-and-terrace","door":"unverified"},{"from":"2-67","to":"2-sculpture-connector","evidence":"guide-gallery-wing-continuity","door":"unverified"},{"from":"2-sculpture-connector","to":"2-68","evidence":"guide-wing-adjacency","door":"unverified"},{"from":"2-sculpture-connector","to":"2-69a","evidence":"guide-wing-adjacency","door":"unverified"},{"from":"2-sculpture-connector","to":"2-70","evidence":"guide-wing-adjacency","door":"unverified"},{"from":"2-sculpture-connector","to":"2-71","evidence":"guide-wing-adjacency","door":"unverified"},{"from":"2-sculpture-connector","to":"2-72","evidence":"guide-wing-adjacency","door":"unverified"},{"from":"2-68","to":"2-69a","evidence":"2026-summer-guide-partial-wall-with-inner-passage-autumn-opening-unverified","door":"unverified"},{"from":"2-70","to":"2-71","evidence":"2026-summer-guide-partial-wall-with-inner-passage-exact-opening-unverified","door":"unverified"},{"from":"2-71","to":"2-72","evidence":"2026-summer-guide-partial-wall-with-inner-passage-exact-opening-unverified","door":"unverified"},{"from":"2-core-f","to":"2-west-connector","evidence":"guide-F-core-near-west-wing","door":"unverified"},{"from":"2-core-f","to":"2-pavilion-amont","evidence":"guide-2026-middle-Pavillon-Amont-block-adjoins-F-core-entry-unmeasured","door":"unverified"},{"from":"2-west-connector","to":"2-61","evidence":"2026-summer-guide-sculpture-terrace-inner-row-aperture-coordinate-unverified","door":"unverified"},{"from":"2-west-connector","to":"2-terrace-1870","evidence":"2026-guide-continuous-sculpture-terrace-past-61-toward-59-virtual-scene-seam-length-and-turn-unmeasured","door":"not-applicable"},{"from":"2-west-connector","to":"2-64","evidence":"2026-summer-guide-sculpture-terrace-inner-row-aperture-coordinate-unverified","door":"unverified"},{"from":"2-west-connector","to":"2-65","evidence":"2026-summer-guide-sculpture-terrace-inner-row-aperture-coordinate-unverified","door":"unverified"},{"from":"2-65","to":"2-64","evidence":"2026-summer-guide-partial-wall-inner-row-aperture-coordinate-unverified","door":"unverified"},{"from":"2-64","to":"2-61","evidence":"2026-summer-guide-partial-wall-inner-row-aperture-coordinate-unverified","door":"unverified"},{"from":"2-65","to":"2-66","evidence":"2026-summer-guide-paired-room-aperture-coordinate-unverified","door":"unverified"},{"from":"2-64","to":"2-63","evidence":"2026-summer-guide-paired-room-aperture-coordinate-unverified","door":"unverified"},{"from":"2-61","to":"2-62","evidence":"2026-summer-guide-paired-room-aperture-coordinate-unverified","door":"unverified"},{"from":"2-63","to":"2-62","evidence":"2026-summer-guide-partial-wall-outer-row-aperture-coordinate-unverified","door":"unverified"},{"from":"0-entrance","to":"0-lille-1","evidence":"guide-Lille-side-adjacent-to-entrance","door":"unverified"},{"from":"0-lille-1","to":"0-8a","evidence":"guide-gallery-adjacent-to-Lille-1","door":"unverified"},{"from":"0-lille-1","to":"0-8b","evidence":"guide-gallery-adjacent-to-Lille-1","door":"unverified"},{"from":"0-lille-1","to":"0-8c","evidence":"guide-gallery-adjacent-to-Lille-1","door":"unverified"},{"from":"0-lille-2","to":"0-9","evidence":"guide-gallery-near-Lille-1-2-boundary","door":"unverified"},{"from":"0-lille-2","to":"0-10a","evidence":"guide-gallery-adjacent-to-Lille-2","door":"unverified"},{"from":"0-lille-2","to":"0-10b","evidence":"guide-gallery-adjacent-to-Lille-2","door":"unverified"},{"from":"0-11","to":"0-12","evidence":"2026-guide-partial-display-partition-with-open-side-between-11-and-12","door":"unverified"},{"from":"0-12","to":"0-13","evidence":"2026-guide-partial-display-partition-with-open-side-between-12-and-13","door":"unverified"},{"from":"0-aisle","to":"0-13","evidence":"2026-guide-drawn-opening-from-room-13-to-central-nave-door-coordinate-unverified","door":"unverified"},{"from":"0-sculpture","to":"0-12","evidence":"2026-guide-drawn-opening-from-room-12-to-central-nave-door-coordinate-unverified","door":"unverified"},{"from":"0-sculpture","to":"0-11","evidence":"2026-guide-drawn-opening-from-room-11-to-central-nave-door-coordinate-unverified","door":"unverified"},{"from":"0-sculpture","to":"0-9bis","evidence":"2026-guide-9bis-nave-side-alcove-opening-door-coordinate-unverified","door":"unverified"},{"from":"0-entrance","to":"0-seine-1","evidence":"guide-Seine-side-near-entrance","door":"unverified"},{"from":"0-seine-2","to":"0-14","evidence":"guide-gallery-adjacent-to-Seine-2","door":"unverified"},{"from":"0-seine-2","to":"0-18","evidence":"guide-gallery-adjacent-to-Seine-2","door":"unverified"},{"from":"0-aisle","to":"0-18","evidence":"2026-guide-drawn-opening-from-room-18-to-central-nave-door-coordinate-unverified","door":"unverified"},{"from":"0-aisle","to":"0-14","evidence":"2026-guide-drawn-opening-from-room-14-to-central-nave-door-coordinate-unverified","door":"unverified"},{"from":"2-terrace-1870","to":"2-west-south-connector","evidence":"2026-guide-Seine-sculpture-terrace-continuity-toward-55-60-virtual-segment","door":"not-applicable"},{"from":"2-west-south-connector","to":"2-55","evidence":"guide-west-wing-adjacency","door":"unverified"},{"from":"2-55","to":"2-56","evidence":"2026-guide-outer-room-behind-55","door":"unverified"},{"from":"2-55","to":"2-58","evidence":"2026-summer-guide-partial-divider-inner-passage-autumn-opening-and-coordinate-unverified","door":"unverified"},{"from":"2-58","to":"2-57","evidence":"2026-guide-outer-room-behind-58","door":"unverified"},{"from":"2-west-south-connector","to":"2-58","evidence":"guide-west-wing-adjacency","door":"unverified"},{"from":"2-west-south-connector","to":"2-59","evidence":"guide-west-wing-adjacency","door":"unverified"},{"from":"2-58","to":"2-59","evidence":"2026-summer-guide-partial-divider-inner-passage-autumn-opening-and-coordinate-unverified","door":"unverified"},{"from":"2-59","to":"2-60","evidence":"2026-guide-outer-room-behind-59","door":"unverified"},{"from":"2-56","to":"2-57","evidence":"2026-guide-outer-row-visible-opening","door":"unverified"},{"from":"2-57","to":"2-60","evidence":"2026-guide-outer-row-visible-opening","door":"unverified"},{"from":"2-west-south-connector","to":"2-51","evidence":"guide-west-wing-near-salle-fetes","door":"unverified"},{"from":"2-51","to":"2-50","evidence":"guide-salle-fetes-near-medal-gallery","door":"unverified"},{"from":"2-core-d","to":"2-restaurant","evidence":"guide-and-2025-rental-plan-restaurant-beside-D-service-area-pedestrian-route-schematic","door":"unverified"},{"from":"2-51","to":"2-core-d","evidence":"2026-guide-D-lift-symbol-in-service-zone-near-51-and-restaurant-exact-pedestrian-door-unverified","door":"unverified"},{"from":"2-core-d","to":"5-core-d","evidence":"2026-guide-matching-D-accessible-lift-symbols-near-middle-restaurant-and-fifth-room-38-exact-doors-and-operation-unverified","mode":"lift","door":"unverified"},{"from":"2-core-c","to":"2-sculpture-connector","evidence":"2026-guide-C-service-area-between-medal-bridge-and-east-wing-near-72","door":"unverified"},{"from":"2-sculpture-connector","to":"2-terrace-1880","evidence":"guide-continuous-Lille-sculpture-terrace-virtual-viewing-band","door":"not-applicable"},{"from":"0-aisle","to":"0-paris","evidence":"2026-guide-Paris-at-open-nave-end-virtual-scene-boundary","door":"not-applicable"},{"from":"0-aisle","to":"0-sculpture","evidence":"guide-central-sculpture-aisle","door":"not-applicable"},{"from":"0-seine-1","to":"0-temp-i","evidence":"2026-guide-temporary-I-beside-Seine-1-entry-arrow-schematic","door":"unverified"},{"from":"0-7","to":"0-temp-i","evidence":"2026-guide-room-7-to-temporary-I-entry-arrow-corroborated-by-2026-Holzer-construction-access","door":"unverified"},{"from":"0-seine-2","to":"0-temp-ii","evidence":"2026-guide-temporary-II-beside-Seine-2-entry-arrow-schematic","door":"unverified"},{"from":"2-sculpture-connector","to":"2-69b","evidence":"2026-guide-69b-adjacent-and-current-exhibition-in-Salle-69","door":"unverified"},{"from":"2-69a","to":"2-69b","evidence":"2026-guide-continuous-69a-69b-space-no-dividing-wall-drawn-autumn-installation-unverified","door":"unverified"},{"from":"5-39","to":"5-40","evidence":"2026-guide-drawn-continuity-around-partial-partition-and-earlier-photo-opening-current-passage-unverified","door":"unverified"},{"from":"0-lille-1","to":"0-lille-2","evidence":"2026-guide-continuous-Lille-gallery-outside-stair-mass-virtual-segmentation","door":"not-applicable"}],"candidateLinks":[{"from":"0-core-c","to":"-1-cafe-gare","evidence":"2026-guide-C-accessible-lift-symbol-and-operator-map-ground-plan-cafe-entry-arrow-with-2025-guide-minus-one-cafe-floor-landing-route-unverified","source":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8126_0.pdf","sourceIds":["guide-2026-summer","guide-2025-winter-cafe-level","musiam-cafe-access-map","orsay-accessibility","orsay-mobility-accessibility-214984"],"status":"accessible-route-alignment-unverified","checkedAt":"2026-10-28","recheckNote":"馆方现行无障碍页仍只概括称咖啡等服务空间可经电梯或坡道抵达，并明确 -1 层团体接待处附近有无障碍卫生间；两句都没有将 C 电梯、其 -1 层落点与 Café de la Gare 入口连续配准。页面所附 FALC 入馆手册标称介绍地铁/RER 到馆路线，本次下载返回 403，内容未核，不能据此补连线。"},{"from":"2-core-c","to":"5-core-c","evidence":"2026-guide-shows-C-markers-and-accessibility-icons-on-both-levels-but-not-same-lift-shaft-or-stops","source":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8126_0.pdf","sourceIds":["guide-2026-summer","orsay-services-accessibility-2026"],"status":"cross-floor-route-unverified","checkedAt":"2026-10-28","recheckNote":"放大当前导览图可见中层与五层东端各有 C 标记、楼梯和电梯图标，但该游客图是分层投影，没有画出贯通的井道或列出电梯停靠层。馆方现行无障碍说明只保证展区总体可经电梯或坡道抵达，未写 C 电梯的中层↔五层运行范围。还需现行电梯停靠层表、建筑剖面或可辨 C 标记的连续乘梯影像，才可把此候选变成游戏内的直达连接。"}],"unmappedNumbers":["0-15","0-16","0-17","2-52","2-53","2-54"],"unmappedNumberEvidence":[{"numbers":["0-15","0-16","0-17"],"status":"not-numbered-on-current-public-guide","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-20","note":"官网当前提供的 2026 夏季游客图在底层依次列出 14 厅和 18 厅，没有把 15–17 标为当前编号展厅；仅据此不能断言这些建筑空间不存在或永久关闭。"},{"numbers":["2-52","2-53","2-54"],"status":"renovation-and-planned-opening-not-currently-mapped","sourceIds":["guide-2026-summer","decorative-rooms-52-54-procurement-2026","orsay-40th-anniversary-2026"],"checkedAt":"2026-10-20","note":"夏季游客图将该片区标为整修；馆方采购文件把 52–54 列入重布展范围，馆方计划 2026 年 12 月开放新装饰艺术空间。开放前没有可验证的新入口与内部通路，不能提前画为可走。"}],"statusMeaning":{"playable":"当前 Demo 可行走；不等于房间比例、门位或作品墙位已实测","themeCertaintyGroup":"馆方导览图只给一组展厅共同主题，单厅标题用于导航","themeCertaintyUnlisted":"馆方导览图标了位置或编号，但未给此编号单独的主题"}};

;
// orsay-evidence.js
// Generated from orsay-atlas.json and orsay-evidence.json. Run node orsay-build-atlas.js.
window.ORSAY_EVIDENCE={"schemaVersion":1,"dailyAccessExceptions":[{"date":"2026-10-24","scope":"whole-museum","status":"closed","sourceId":"orsay-agenda-2026-10-24","checkedAt":"2026-10-24","note":"馆方日程明确写当日临时闭馆。只适用于 2026-10-24 的现实参观状态；不改变导览图、长期区域连通或其他日期的开放判断。"}],"regularAccessSchedule":{"sourceId":"orsay-visit-hours-2026","checkedAt":"2026-10-26","closedWeekdays":[1],"closedMonthDays":["05-01","12-25"],"note":"馆方访问页明确每周一、5 月 1 日及 12 月 25 日闭馆。此为全馆常规规则；临时公告仍须按日单独核对，Demo 的可走路线不代表现实当天开门。"},"missingWorkChecks":[{"zoneId":"0-8a","checkedAt":"2026-10-28","sourceIds":["fromentin-nile-8a","beato-camels-8a","beato-camels-unexhibited-20260913","hebert-malaria-8a-2025-route","hebert-malaria-lille1-2026","greene-gizeh-sphinx-current-unexhibited","osbert-sphinx-current-unexhibited","lebel-vow-8a-2024","lebel-vow-unexhibited-en-20261002","youssef-nabil-8c-2026","guide-2026-summer","works-faq"],"neededEvidence":"《尼罗河景》馆方逐件页仍标 8a，但末次修改于 2026-06-04，且作品列入截至 09-13 位于 8c 厅的 Youssef Nabil 专题。贝阿托《一群骆驼》2026-05-28 的旧快照曾标 8a；2026-09-13 修改的较新法文馆方页公开检索快照已标当前未展出，直连页面受网站防护拦截，不能当作十月实时现场确认。新查到的格林《吉萨—斯芬克斯》照片与奥斯贝尔《有斯芬克斯的风景》馆方逐件页均于 2026-09-13 修改，打开页均标当前未展出；勒贝尔《圣日尔马诺的许愿》可见档案最后修改于 2024-01-11，不能证明十月位置。2025 年馆方气候路线把埃贝尔《疟疾》列在 8a；同一原作馆方法文逐件页 2026-09-23 修改、英文页 2026-10-07 修改后均只标里尔画廊 1，不再给 8a 厅号。旧路线不能证明当季仍在 8a。这些搜索候选均不能补足 8a 当季挂画证据。需取得专题结束后明确写 8a 且不冲突的逐件位置，或可辨厅牌和作品的当季现场资料；现有数字图像点仅供学习。 2026-11-11 逐件补核：勒贝尔《圣日尔马诺的许愿》英文馆方页成功读取，档案末次修改为 2026-10-02，明确写当前未展出；此前 2024 年的 8a 候选不能再作为当季位置依据。本次《尼罗河景》英文页仍标 8a、修改于 2026-06-04，尚无专题结束后的返厅记录；《一群骆驼》直开返回 403，只记录访问失败，不能据此判断作品状态。馆方 8a 同厅目录本次返回零结果，仅说明此次检索没有可用候选，不证明 8a 空置。"},{"zoneId":"0-8b","checkedAt":"2026-11-11","sourceIds":["room8b-current-collection-list","fromentin-ezneh-8b-2026","fromentin-ezneh-unexhibited-en-2026","mnr-gallery-10b","cezanne-self-mnr228-current-unexhibited","dinet-ramadan-current-unexhibited","redon-flight-egypt-current-unexhibited","redon-buddha-current-unexhibited","redon-winged-oldman-8b-fr-2026","redon-winged-oldman-unexhibited-en-2025","redon-caliban-8b-fr-2026","redon-caliban-unexhibited-en-2026","moulignon-odalisque-current-unexhibited","redon-winged-drawing-current-unexhibited","puvis-dream-current-unexhibited","youssef-nabil-8c-2026","dinet-love-fr-lille1-2026","dinet-love-en-unexhibited-2026","hebert-sleep-8b-deposit-2026","fromentin-ezneh-unexhibited-en-20261103"],"neededEvidence":"10 月 26 日从馆方《埃斯纳的回忆》页打开 8b 同厅目录，共返回 11 件；逐件核验发现穆利尼翁《宫娥》、雷东《树下有翼人》素描和皮维·德·沙瓦讷《梦》均标当前未展出。目录查询结果不能当作当日挂画清单。馆方 2026 年 5 月 MNR 专题文章仍写塞尚《艺术家肖像》在 8b，现行逐件页则写未展出；馆方《埃斯纳的回忆》法文页仍标 8b（最后修改 2026-09-09），较晚修改的英文页却标当前未展出（2026-10-14）。10 月 28 日重新比较馆方《埃斯纳的回忆》和《卡利班的睡眠》法英逐件页公开抓取快照：法文仍标 8b，英文仍标未展出；抓取时间从数日至数月不等，不是同日实时网页或现场陈列证据。10 月 27 日复核的迪内《斋月次日》及雷东《逃往埃及》未展出状态也仍须保留；搜索摘要继续显示旧厅号。须取得更新后相互一致的逐件位置，或带可辨作品与厅号的当季现场资料；旧专题、旧搜索摘要、页内相反字段和已结束展览记录均不足以裁决。 11 月 11 日英文正文已显示 11 月 3 日修改，仍写未展出；法文可读快照仍为 8b，页尾日期重取超时。需新的一致位置资料，不能把抓取失败当作未展出证据。"},{"zoneId":"2-57","checkedAt":"2026-11-11","sourceIds":["holzer-onsite-room55-57-20261026","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-jai-vu-es-2026","holzer-jai-vu-it-2026","holzer-installation-photo-2026","moreau-jason-room59-2026","harrison-solitude-room57-2025","echos-invisible-8c-exhibition","bashkirtseff-meeting-room57-20261019","holzer-press-kit-room55-57-20261019","bashkirtseff-meeting-en-commentary-20261104"],"neededEvidence":"馆方 10 月 19 日《J’AI VU》新闻资料包第 22–23 页直接指名 57 厅两幅大画和三十四幅小幅金属箔遮盖画；10 月 26 日独立现场报道也指认该厅及 34 幅小画，照片未见厅牌。新闻资料包早于开幕且未给逐件题名、墙位；馆方 10 月 19 日《一个集会》逐件厅号同样不能证明开幕后仍在。须取得开幕后可辨厅号和作品的照片、展陈图或逐件更新，才能关闭现行单厅画单及实际挂位缺口。 11 月 11 日英文正文仍标 57 厅，策展短文更新于 11 月 4 日，但档案末次修改字段与法文正文重取超时；短文更新不能替代展后陈列复核。"},{"zoneId":"5-42","checkedAt":"2026-10-28","sourceIds":["signac-well-paper-42-archive","signac-bellevue-41-42-louvre","denis-calvaire-41-42-20261016","denis-calvaire-41-42-20261105","leroy-ark-current-unexhibited-20261102","denis-41-exhibition","guide-2026-summer","guillaumet-drawing-41-42-2026","guillaumet-silene-current-unexhibited","works-faq"],"neededEvidence":"10 月 27 日重新检索馆方逐件页与当季展讯，并重开吉约梅《小径上的骑手》页：页面仍只给 41–42 合并标签，且写原件保存在卢浮宫纸本部门；仍未取得限定为 42 厅的当季作品记录。须有馆方逐件页明确标 42 厅，或同时可辨厅号和作品的现场资料；合并标签、馆藏保管地点及相邻 41 厅专题都不能充当 42 厅挂画。吉约梅油画《酒神西勒诺斯的行进》的搜索摘要显旧合并厅号，但馆方现行正文明确标未展出，也不能据摘要补画。馆方《登上髑髅地》逐件页 2026-10-16 修改，虽晚于德尼专题开幕，位置仍只写 41–42 厅，不能分配到 42 厅；西涅克《贝尔维尤》也只写 41–42 厅，原件保存在卢浮宫纸本部门，不能当作 42 厅原作。馆方 FAQ 提醒逐件位置字段在换位后可能延迟更新；当季馆藏筛选页本次被网站防护拦截，未取得结果不能推断 42 厅空置。 2026-11-11 逐件补核：《登上髑髅地》的档案末次修改已为 2026-11-05，仍只标五层 41–42 合并范围；旧 10 月 16 日记录保留为历史值，新日期不能把合并位置缩成 42 厅。新检索候选保罗·勒鲁瓦《搬运约柜的以色列人》摘要曾写 41–42 厅、2026-05-19 修改，打开同一馆方正文却标当前未展出、档案末次修改 2026-11-02；本次排除其作为 42 厅现场原作，不新增作品或挂位。 仍需单独指明 42 厅的当季逐件位置或带可辨厅号和作品的现场资料。"},{"zoneId":"5-46","checkedAt":"2026-10-28","sourceIds":["chat-noir-42-silhouettes-46-47","chat-noir-silhouettes-46-47-20261102","riviere-salis-46-47","somm-parisienne-46-47","riviere-zola-silhouette-46-47","riviere-chat-noir","orsay-chat-noir-exhibition-1992","grasset-chat-noir-facade-unexhibited","photography-books-room46-2021","accro-chat-ge-room41-2023","guide-2026-summer"],"neededEvidence":"10 月 28 日重开馆方《罗道夫·萨利斯》逐件页，仍只标 46／47 厅合并范围；《埃米尔·左拉》页于 10 月 27 日同样只给合并范围。馆方 1992 年《黑猫》历史专题可解释影戏，却不能定位当季展柜。2023 年《Accro-chat-ge》虽谈《黑猫》，地点明确是五层 41 厅且已结束。要确认 46 厅当季实物，须有把单件限定在 46 厅的馆方资料，或可辨 46 厅号与展柜作品的现场照片。合并范围不能拆成单厅位置；亨利·索姆《巴黎女子》逐件页也仅给 46／47 合并范围，档案最后修改于 2026-03-16，仍不能配准当季 46 厅展柜。格拉塞《黑猫》立面原稿的现行页明确标未展出；馆方《摄影与书》专题虽明确写 46 厅，却已于 2021 年结束，不能证明 2026 年陈列。 2026-11-11 逐件补核：42 件锌制剪影总档案末次修改已为 2026-11-02，位置仍为五层 46／47 厅合并范围；《萨利斯》《巴黎女子》《左拉》打开页同样仅给合并位置，其档案修改日期分别为 2026-04-16、2026-03-16、2026-06-15。新总档案日期不能把单件分配到 46 厅，也不能推断当季在场数量或展柜位置。"}],"programs":{"bartholdiRoom69":{"starts":"2026-09-15","validThrough":"2027-01-31","sourceId":"bartholdi-69-2026","venueZoneIds":[],"candidateZoneIds":["2-69a","2-69b"],"mappingNote":"馆方夏季导览图分别标出 69a／69b；当季巴托尔迪展讯只确认中层 69 厅，未说明占用 a、b 哪一区或是否两区均占用，也没有逐件展位与真实门位。两区在 Demo 中都是候选，展期只属于整展记录。"},"dreyfusFilmRoom47":{"starts":"2025-03-25","validThrough":"2025-10-05","sourceId":"dreyfus-film-room47-2025","venueZoneIds":["5-47"],"mappingNote":"馆方展讯明确将露西·德雷福斯三段影片列在五层 47 厅，并标注整个专题已结束。电影永久陈列文章仍称其为当前节目，不能据此推断 2026 年仍在放映；当季片目待核。"},"holzerJaiVu":{"starts":"2026-10-20","validThrough":"2027-02-21","sourceId":"holzer-jai-vu-2026","pressIllustrationAudit":{"checkedAt":"2026-10-27","pressSourceId":"holzer-press-go-together-2026","oilSourceId":"hervier-barricade-oil-current-unexhibited","lithographSourceId":"hervier-barricade-lithograph-current-unexhibited","roomNumber":null,"finding":"新闻配图将埃尔维耶《1848 年六月的街垒》标为木板油画、21.2 × 17.2 厘米，吻合馆方油画逐件档案；同名石版画是不同馆藏。新闻配图未给厅号，两件逐件页均写当前未展出，不能以新闻图库推定 55 厅或底层 4 厅现场挂画。"},"venueLocalizationCrossCheck":{"checkedAt":"2026-10-27","matchingSourceIds":["holzer-jai-vu-2026","holzer-jai-vu-es-2026","holzer-jai-vu-it-2026"],"conflictingSourceId":"holzer-jai-vu-fr-2026","note":"英、西、意语官网场地字段均列中层 57／58／60 厅，法语官网仍列 55–59 厅；多语言页面可能共用一套发布字段，不构成三份独立现场核验。只能提高该组作为展览场地的文献支持，不能定位某件作品、LED 画面、门洞或各厅实际陈列。"},"facadeProjection":{"title":"ÉCLAIRÉ","sourceId":"holzer-eclaire-event-2026","starts":"2026-10-18","validThrough":"2026-10-22","time":"19:00–23:00","locationScope":"塞纳河侧外立面，馆外观看；开幕周活动已结束"},"interiorReplay":{"sourceId":"holzer-eclaire-event-2026","starts":"2026-10-23","validThrough":"2027-02-21","locationScope":"馆内屏幕播放外墙投影片段；馆方未公布屏幕厅号与入口","checkedAt":"2026-10-26"},"venueZoneIds":["2-57","2-58","2-60"],"conflictingVenueZoneIds":["2-55","2-56","2-57","2-58","2-59"],"candidateZoneIds":["0-6","0-7"],"exhibitionBooklet":{"sourceId":"holzer-jai-vu-booklet-2026","checkedAt":"2026-10-26","downloadPageSourceId":"holzer-jai-vu-fr-2026","downloadLinkCheckedAt":"2026-10-26","currentDownloadSourceId":"holzer-jai-vu-booklet-2026-current-link","currentDownloadBinaryVerified":true,"currentDownloadNote":"2026-10-26 从馆方法文展页当前指向的不带 _1 的 Expo-Holzer_web.pdf 下载并核验二进制；其 SHA-256 与馆方 _1.pdf 及 2026-10-21 已存档版本完全一致。两链接的地图和编号是同一份两页手册，仍无厅号或门洞坐标。","confirmedInventory":"more than 750 texts across the exhibition from 424 sources and 73 authors; 17 engraved benches and 2 columns; a suspended LED work with more than 650 texts in a 24-hour loop; a grid of 34 redaction paintings","locationScope":"official schematic map identifies floor and numbered stonework points, LED line and redaction-painting area; room numbers and precise coordinates unverified","pdfSha256":"9728f7328124b4414bf6a2def723c6406b1980b1b1b2bb89256ae495adca0ca3","schematicMap":{"page":2,"groundFloorStoneworkIds":[1,2,3,4,5,6,7,8,9,10],"middleFloorStoneworkIds":[11,12,13,14,15,16,17,18,19],"stoneworkTitlesInNumberOrder":["A CONFLICT","MAD JUST NOW","L’ÉCRITURE DE LA VIE","INFINITE TANGIBLE","L’IMPOSSIBLE","WORDS","GO TOGETHER","I LOVE","JE M’ÉTONNE DE TOUT","GIVE ME REALITY","À VOUS PRÉSERVER","DESPERATE ATTEMPTS","BIEN PLAISANT","UN REVOLVER","COULEUR INNOMMABLE","THE WOUNDED","TOUJOURS BIZARRE","INVENTERAIS L’AMOUR","BRUSHSTROKES"],"middleFloorAreas":["LED installation drawn as a line across the gallery group","redaction paintings shown as shaded area near points 15 and 16"],"mappingNote":"第 2 页官方示意图给 19 件石作逐件编号与楼层平面点位，但没有印厅号、比例尺、门洞坐标或与 Demo 房间的配准点。15、16 旁的着色区是遮盖绘画区域，不等于两件石作所属房间或具体画位。"},"stoneworkFloorConflict":{"checkedAt":"2026-10-28","bookletSourceId":"holzer-jai-vu-booklet-2026","articleSourceId":"holzer-text-credits-2026","finding":"馆方展览折页第 2 页标出底层编号 1–10、中层编号 11–19；馆方 2026-10-21 文章却称十九件石作分布在底层展厅与空间。两条馆方表述的楼层范围不一致，尚未找到逐件现场位置清单。","visitorNote":"石作点位请以现场展签为准；本 Demo 不把折页编号配准成当前房间或墙位。"},"crossMapReview":{"checkedAt":"2026-10-24","guideSourceId":"guide-2026-summer","result":"高清并排复核：夏季导览图把 55／58／59 画在雕塑平台侧，56／57／60 画在塞纳外侧，三组之间有图示开口；展览折页在对应中层翼外侧的下段标出 15／16 号石作，旁边以浅色标遮盖绘画区域。两图的概括边界不同，折页没有厅号、门洞和比例基准；只能比较一组展厅与外侧方向，不能把 15／16、遮盖绘画或 LED 配准到某一厅、某面墙或 Demo 坐标。","visitorNote":"夏季导览图：55／58／59 沿雕塑平台，56／57／60 靠塞纳外侧。展览折页把石作 15／16 和遮盖绘画标在这一翼的外侧示意区域；具体厅号和站位未知。"},"groundStonework7Review":{"checkedAt":"2026-10-24","bookletSourceId":"holzer-jai-vu-booklet-2026","pressSourceId":"holzer-press-go-together-2026","installationPhotoSourceId":"holzer-go-together-installation-photo-2026","paintingSourceId":"couture-romans-central-aisle","letterSourceId":"van-gogh-letter-028-1874","result":"手册第 2 页将石作 7 GO TOGETHER 标在底层。馆方新闻资料给出 2026 年红色 Minervois 大理石座与梵高 1874-08-10 致提奥书信来源；随文现场照片显示石座与库图尔《罗马人的衰落》同框。库图尔现行馆藏页标注底层中央雕塑通道。多源合并可支持底层中轴的作品并置关系，不能从照片及手册换算成真实门洞或纵向坐标。"},"mappingNote":"馆方折页区分整展 750 多段文字和 LED 24 小时循环中的 650 多段，并在第 2 页标出 19 件石作、LED 与遮盖绘画的楼层示意位置。可证逐件楼层及图上相对点位，尚不能从该图确定厅号、门洞和实际坐标；Demo 不把示意编号直接当作游戏门位。"},"officialTextInventory":{"sourceId":"holzer-text-credits-2026","checkedAt":"2026-10-24","selectedTextsApprox":753,"selectedSourceCount":424,"selectedAuthorCount":73,"researchedSourcesApprox":985,"researchedAuthorOrInstitutionCount":91,"bilingualTextCount":331,"frenchOnlyTextCount":243,"englishOnlyTextCount":179,"mappingNote":"馆方 2026-10-21 文章统计整展所选文字与研究范围，并分别列出 LED《ÉCRIT》、外墙投影《ÉCLAIRÉ》及石作的作者；这些数字不能拆分到 55／57／60 厅或推定某句文字的站位。"},"ledThemeRoute":{"sourceId":"holzer-jai-vu-booklet-2026","mapSourceId":"guide-2026-summer","stops":[{"theme":"历史画","candidateZoneIds":["2-55"]},{"theme":"自然主义","candidateZoneIds":["2-58"]},{"theme":"象征主义","candidateZoneIds":["2-59"]},{"theme":"下层库尔贝展区","candidateZoneIds":["0-6","0-7"]}],"mappingNote":"手册确认 LED 穿过四类展厅，夏季导览图和馆方作品页可把前三类主题暂对应到 55／58／59 厅、库尔贝对应到底层 6／7 厅；手册没有给 LED 经过的具体门洞、墙面、吊点或库尔贝厅号。这是跨层主题学习路线，不是已测绘的装置动线。"},"installationContract":{"sourceId":"holzer-light-installation-contract-2026","zoneIds":["2-55","2-58","2-59","0-7"],"status":"awarded-work-scope-not-as-installed","mappingNote":"2026 年 6 月已授标的悬挂灯光装置工程合同仍写 55、58、59、7 厅。这是施工范围，不是开幕后逐厅实测；不能据此把 7 厅的 LED 站位或跨厅通道绘成已确认。"},"installationDrawingInventory":{"sourceId":"holzer-fitout-drawing-index-2026","documentSourceId":"holzer-fitout-dce-2026","checkedAt":"2026-10-21","status":"procurement-drawings-reviewed-design-not-as-built","rooms":[{"zoneId":"2-57","documents":["Annexe no1 - Salle 57 - dessin general.pdf","Annexe no2 - Salle 57 - detail principe de fixation.pdf"],"verifiedGeometry":"2026 年 3 月设计图标注 57 厅面积 79.6 平方米、最高约 8.64 米；长向剖面见多层拱框和深色五列格窗，CCTP 将拟加的 6 米长衬墙标在本厅。图纸标题提及 57／58 厅、页脚又写 58 厅，故不能拿图纸作两厅的精确配准。"},{"zoneId":"0-7","documents":["Annexe no4 - Salle 7 - elevation.pdf"],"verifiedGeometry":"2022 年立面与照片显示 7 厅一侧的高拱窗、网格窗扇、台阶和扶手；CCTP 的两侧照片把同一拱口分别标为从 7 厅与 59 厅观看。照片年代与 2026 工程安排不证明十月遮挡布实际已撤或两厅之间可穿行。"}],"workScope":[{"zoneId":"2-55","description":"CCTP 计划保护两座现有展柜，供邻近悬吊作品施工；柜内作品、最终装置与坐标未证。"},{"zoneId":"2-57","description":"CCTP 计划沿现有石材及钢结构安装约 6 米长、随墙高 5–6.3 米的可挂画衬墙；完工状态待核。"},{"zoneId":"2-58","description":"CCTP 计划保护一座带基座雕塑，供邻近悬吊作品施工；未给雕塑身份及完工照片。"},{"zoneId":"2-59","description":"CCTP 计划保护两座展柜及一座带基座雕塑，并移除拱口遮挡布；均属工程安排，当前状态待核。"},{"zoneId":"0-7","description":"CCTP 计划移除高拱窗遮挡布；附图核实拱窗和台阶的建筑形态，但不能证明十月视线已打开。"}],"mappingNote":"已阅读编号 2026-434 采购包的 CCTP 及三张附件图：可据照片与剖面修正 57、7 厅的建筑意象，施工范围涉及 55／57／58／59／7 厅。图纸、尺寸和计划工期不是完工测绘；57 附件的标题与页脚厅号不一致。作品身份、实际布展、可走门洞、7／59 拱口当季遮挡状态仍待现场核验。"},"openingDayObservation":{"sourceId":"holzer-onsite-war-room-2026","artworkSourceId":"rousseau-war-current-unexhibited-2026","checkedAt":"2026-10-21","observed":"2026-10-20 现场报道的照片说明称，亨利·卢梭《战争》与霍尔泽 LED 及遮盖绘画同处一间战争主题展厅","roomNumber":null,"mappingNote":"报道没有写厅号；馆方《战争》逐件页于 2026-10-16 更新，2026-10-21 查看仍标原作目前未展出。开幕后照片可能比馆藏位置字段更新，但不能以无厅号的照片把作品、LED 或遮盖绘画定位到 55 厅，也不能用馆藏字段否定照片所见。"},"postOpeningPhotoInventory":{"sourceId":"holzer-installation-photo-2026","checkedAt":"2026-10-24","photos":[{"imageUrl":"https://cdn.mediatheque.epmoo.fr/link/3c9igq/eoe1d14i1qwbsdc.jpg","usedByGuideId":"holzerStoneAndLight","observed":"馆方标为奥赛《J’AI VU》LED 装置现场照；画面可见发光文字、拱顶和窗。","roomNumber":null},{"imageUrl":"https://cdn.mediatheque.epmoo.fr/link/3c9igq/lmu1d14i1r9rwu8.jpg","usedByGuideId":"holzerArchiveVoices","observed":"馆方标为奥赛《J’AI VU》LED 装置现场照；画面可见文字灯带横过装饰拱顶下方，前景与浅色墙面切分视野。墙面是否为临时结构无法仅凭照片判断。","roomNumber":null}],"mappingNote":"馆方 10 月 21 日文章公布两张开幕后室内照片，但图注都没有厅号、朝向或相机位置。照片可以支持 LED 与拱顶的视觉关系，不能把装置配准到 57／60 厅、据此修改场景门洞，也不能消解英法场地字段冲突；开幕后逐厅核验继续列为待办。"},"unmappedVenueDescriptions":["馆方 10 月 19 日新闻资料包已指名 57 厅安排两幅大画和三十四幅小幅金属箔遮盖画；法文展页所称塞纳河侧独立展室与其对应关系合理，但实际隔断、入口、逐件墙位和开幕后每天的在场状态未配准","馆方《ÉCLAIRÉ》活动页称 2026-10-23 至 2027-02-21 在馆内屏幕播放开幕周外墙投影片段，但未给屏幕厅号与入口；Demo 只在整展导览中说明，不绘制为某厅实物。"],"unmappedVenueCandidates":[],"conflictingVenueSourceId":"holzer-jai-vu-fr-2026","mappingNote":"英文、西文、意文展页均列中层 57／58／60 厅，法文展页的场地字段写 55–59 厅；多语言页面可能共用发布字段，不能按票数裁决。馆方 10 月 19 日新闻资料包独立指名 55 厅八幅大画、57 厅两幅大画及三十四幅小画，缩小了遮盖画展段的厅号疑问，但不能替代开幕后逐墙画单。已授标的悬挂灯光装置工程合同写 55／58／59／7 厅，属于施工范围；库尔贝展区 6／7 厅的 LED 具体经过路径仍待核。"},"monetPaintingRoute":{"starts":"2026-09-30","validThrough":"2027-01-24","sourceId":"monet-route-2026","venueZoneIds":[],"candidateZoneIds":["5-29","5-30","5-31","5-32","5-33","5-34","5-35"],"documentedRoomWorks":[{"zoneId":"5-29","title":"Nature morte : le quartier de viande","sourceId":"monet-meat-29"},{"zoneId":"5-29","title":"Cour de ferme en Normandie","sourceId":"monet-farm-29"},{"zoneId":"5-29","title":"Lilas, temps gris","sourceId":"monet-lilacs-29"},{"zoneId":"5-29","title":"Zaandam","sourceId":"monet-zaandam-29"},{"zoneId":"5-32","title":"Etretat : la plage et la porte d'Amont","sourceId":"monet-etretat-32"},{"zoneId":"5-32","title":"Camille sur son lit de mort","sourceId":"monet-camille-deathbed-32"},{"zoneId":"5-35","title":"Portrait de l'artiste","sourceId":"monet-self-35"}],"mappingNote":"馆方展页只给五层 29–35 厅的专题路线范围，新闻稿称六个相连展厅、约 50 件作品及五件研究重点；同时 33 厅有布拉克蒙专题。另有七件莫奈作品的馆方逐件页分别标出 29、32、35 厅，其中《卡米耶临终》页面于 2026-10-21 更新并列出当季专题。这些属于逐件厅号证据，不能据此认定它们就是专题所说的五件研究重点，也不能推断墙位、现场状态或 33 厅整厅为莫奈。"},"orsayFortiethRoom47":{"starts":"2026-12-05","validThrough":"2026-12-06","sourceId":"orsay-40th-anniversary-program-2026","venueZoneIds":["5-47"],"mappingNote":"馆方 12 月 5–6 日周年活动页把雷东《多梅西装饰板》的讲解地点写为 47 厅；2026 夏季导览图仍把 47 厅标作电影（1895–1914）。这是未来活动安排，不能证明作品在 10 月已经移入 47 厅，也不能证明活动时电影陈列撤除；12 月须复核现场分区与作品逐件页。"},"cassattIndependant":{"starts":"2026-10-06","validThrough":"2027-01-31","sourceId":"cassatt-exhibition-2026","venueZoneIds":[],"candidateZoneIds":["0-temp-i"],"unmappedVenueDescriptions":["卡萨特导览活动把展区称为 Galerie Chauchard；2024 工程平面还把狭长 Galerie Chauchard 与旁边的大空间分开。2026 夏季导览图使用 Galerie Seine 1／2 与临展 I／II 标签，旧名和当季展区边界无法直接配准。"],"historicalChauchardAdjacency":{"sourceId":"guide-2025-summer-bridge","checkedAt":"2026-10-28","observation":"馆方 2025 夏季游客图在底层将狭长 Galerie Chauchard 标在临展 I 与 4–6 厅之间；临展 II 在 7、14、18 厅一侧。2026 夏季图保留 I／II 相对顺序，却不再标出 Chauchard 名称。旧图可佐证地理相邻，不能把 2026 年活动页的‘Expo galerie Chauchard’直接等同临展 I 或证明卡萨特展的开幕后边界。"},"mappingNote":"馆方作品页标临展下游区 aval；夏季导览图显示 7 厅通往临展 I，施工期 CCTP 也写 7 厅是下游展区入口。跨来源推定 I 为下游区，非馆方直接公布的编号配准。2026-10-28 复核馆方当前参观页，它仍链接文件路径为 2026-05 的夏季 PDF；卡萨特展已于十月开幕，馆方当季导览活动称地点 Galerie Chauchard，却未公布 Chauchard 与夏季图 I／II 的对应。旧图的标签不能证明开幕后实际入口。2025 卡萨特 APS 展线草图给出序章、八个主题段及分区色系，但不是开幕后实测；Demo 只借用其连续步行节奏。当季边界、入口及逐件墙位仍须现场核实。数字学习点不代表实物陈列。","openingPhotoEvidence":{"sourceId":"cassatt-gallery-review-2026","checkedAt":"2026-10-26","photos":[{"imageUrl":"https://www.arts-in-the-city.com/wp-content/uploads/2026/10/exposition-mary-cassatt-musee-orsay-arts-in-the-city-14-1600x0.jpg","observed":"彩色版画展段照片可见灰绿色墙、浅色方块石地、白色灯轨射灯与低圆形座椅。","roomNumber":null},{"imageUrl":"https://www.arts-in-the-city.com/wp-content/uploads/2026/10/exposition-mary-cassatt-musee-orsay-arts-in-the-city-13-1600x0.jpg","observed":"Beaufresne 段照片可见深梅色墙、浅色方块石地与大幅黑白建筑图像。","roomNumber":null}],"mappingNote":"2026 年 10 月 6 日报道、10 月 8 日更新的现场照支持浅石地与展厅灯轨等视觉元素，不给游客图的临展 I／II 编号、房间尺寸、连接方向或主题段的逐段坐标。Demo 只校正通用地面与灯光意象，仍不能把任一照片配准成游戏中的具体段落。"}},"bartholdiLibertyVr":{"starts":"2026-09-15","validThrough":"2027-01-31","sourceId":"bartholdi-vr-ticket-2026","venueZoneIds":[],"candidateZoneIds":["0-temp-ii"],"mappingNote":"馆方售票页确认 VR 位于底层 Galerie Seine Amont；若临展 I 为下游区，则临展 II 是上游区候选，但馆方未直接公布 Amont／II 对应。VR 须另购票，Demo 仅提供背景阅读，不模拟头显或实物站位。"},"echosInvisible8c":{"starts":"2026-10-13","validThrough":"2027-01-03","sourceId":"echos-invisible-8c-exhibition","venueZoneIds":["0-8c"]},"leGray8c":{"starts":"2026-11-10","validThrough":"2027-02-07","sourceId":"le-gray-8c-exhibition","venueZoneIds":["0-8c"],"mappingNote":"馆方把勒格雷摄影陈列标在 8c 厅；其公布展期与《Échos de l’Invisible》在同厅重叠。未确认是同时陈列、分区共用，还是网页更新延迟。"},"bracquemondRoom33":{"starts":"2026-09-22","validThrough":"2026-12-06","sourceId":"bracquemond-33-exhibition","venueZoneIds":["5-33"]},"vuillardRoom33":{"starts":"2026-12-15","validThrough":"2027-03-07","sourceId":"vuillard-33-exhibition","venueZoneIds":["5-33"],"mappingNote":"馆方已公布下一档 Vuillard 陈列在 33 厅；开幕前不替换当前布拉克蒙数字导览。12 月 7–14 日的具体房间状态仍需临近复核。"}},"exhibitionIndex":{"sourceId":"orsay-current-exhibitions-index","checkedAt":"2026-10-27","mappingNote":"10 月 27 日重新核对馆方展览总页：当前 9 项与台账相符，另有 11 月和 12 月开始、已配准到现有区域的 2 项预告；网站还公布 2027 年 3 月起的后续展览，因未到当季且场地未配准，暂不映射进当前漫游。项目列出不证明具体展厅、入口、逐件作品或当日开门。下次季度复核须重新打开总页，增删清单并对照单展页与导览图。","current":[{"name":"Je passe ma vie à peindre","programId":"monetPaintingRoute"},{"name":"Vertige · Richard Peduzzi à Orsay","zoneId":"0-paris"},{"name":"Jenny Holzer · J’AI VU","programId":"holzerJaiVu"},{"name":"Une statue pour la liberté","programId":"bartholdiLibertyVr"},{"name":"Auguste Bartholdi · La Liberté éclairant le monde","programId":"bartholdiRoom69"},{"name":"Mary Cassatt · L’indépendante","programId":"cassattIndependant"},{"name":"Échos de l’Invisible","programId":"echosInvisible8c"},{"name":"Marie et Félix Bracquemond","zoneId":"5-33"},{"name":"Maurice Denis · Illustrer la mystique chrétienne","zoneId":"5-41"}],"upcoming":[{"name":"Gustave Le Gray · Peintre photographe","programId":"leGray8c"},{"name":"Édouard Vuillard","programId":"vuillardRoom33"}]},"plannedOpenings":{"nicoleDassaultDecorativeArts":{"date":"2026-12-05","sourceId":"nicole-dassault-gallery-press-2026","earlierAnnouncement":{"date":"2026-12-04","sourceId":"orsay-40th-anniversary-2026","note":"旧周年日程写 12 月 4 日开放；2026-10-16 较新的馆方专题新闻写「自 12 月 5 日起」。以较新专题页作为面向游客的计划日期，是否有 4 日预展未证。"},"roomNumbersSourceId":"decorative-rooms-52-54-procurement-2026","venue":"Galerie Nicole Dassault · arts décoratifs 1850–1890","plannedRoomNumbers":["52","53","54"],"zoneIds":[],"mappingNote":"馆方 2026-10-16 专题新闻写新展区自 12 月 5 日起开放，位于中层节庆大厅与餐厅的延伸位置，串联原奥赛酒店不同空间，路易十五接待厅恢复原有吊灯；旧周年日程曾写 12 月 4 日，两个计划日期仍待临近复核。公开采购范围另写 52、53、54 厅及 Galerie、Salle des Fêtes 周边流通空间。2026 夏季游客图仍将该区域标为整修，尚无新厅入口、逐门连通、各件作品墙位或开放后编号配准；当前不计入可走区域。"}},"historicalSpatialSources":{"govr-nave-scan":{"sourceId":"govr-nave-scan","metadataUrl":"https://my.matterport.com/api/v2/player/models/W5owEKmVfQb/","modelCreatedAt":"2022-11-15","publicImageCreatedFrom":"2022-11-15","publicImageCreatedThrough":"2022-11-23","metadataModifiedAt":"2026-09-20","checkedAt":"2026-10-20","scope":"central-nave-architecture-only; room coverage and capture date unverified","mappingNote":"模型和公开图片于 2022 年 11 月创建；2026 年元数据修改不表示重新扫描。只参考中殿可辨认的建筑轮廓，不用它确认 2026 年门位、展品或展柜。"},"govr-salle-fetes-scan":{"sourceId":"govr-salle-fetes-scan","metadataUrl":"https://my.matterport.com/api/v2/player/models/W5owEKmVfQb/","referenceUrl":"https://my.matterport.com/show/?m=W5owEKmVfQb","referenceLabel":"查看公开空间扫描","publicPhotoUrl":"https://my.matterport.com/raiWkfrz5TM","modelCreatedAt":"2022-11-15","publicPhotoCreatedAt":"2022-11-15","metadataModifiedAt":"2026-09-20","checkedAt":"2026-10-24","scope":"room-51-former-hotel-ballroom-architecture-only","mappingNote":"公开扫描的 2022 年静态视图可辨节庆大厅的拱窗、吊灯、镀金装饰和人字形木地板；影像创建日不是拍摄日，模型在 2026 年修改元数据也不表示重新扫描。只能辅助核对建筑氛围，不能确认当季门位、壁画观看点或陈列。"},"google-arts-orsay-tour":{"sourceId":"google-arts-orsay-tour","referenceUrl":"https://artsandculture.google.com/streetview/mus%C3%A9e-d%E2%80%99orsay-paris/KQEnDge3UJkVmw","referenceLabel":"查看馆方合作全景","checkedAt":"2026-10-24","scope":"central-nave-architecture-only; capture date and room labels unverified","mappingNote":"馆方合作全景的入口视角可辨中央雕塑大厅拱顶、侧翼平台及纵向通道；界面未给采集日期或可对应的厅号。只供玩家对照空间氛围，不能证明 2026 年门位、展品或展柜。"}},"unmappedBuiltConnections":[],"excludedDirectLinks":[{"from":"0-seine-1","to":"0-seine-2","sourceId":"guide-2026-summer","checkedAt":"2026-10-28","reason":"馆方夏季图在两段塞纳画廊之间标出 7 厅和临展交界，未证实可从画廊 1 直走到画廊 2，也没有中间入口坐标。Demo 暂停这条直通边；访客可原路返回入口，再沿中央中殿进入 14 厅到画廊 2。此绕行仅采用现有可走边，不证明它是现场最短路径。"},{"from":"5-32","to":"5-cafe-west","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"夏季图把咖啡图标画在 32／33 厅外侧、连续室外露台的西端，没有画出 32 厅穿过外墙的可确认入口。Demo 撤掉从 32 厅直穿的捷径，改沿 Café Campana 一侧进入室外露台后步行至西端；两端真实门洞和当季开放仍待核。"},{"from":"0-seine-1","to":"0-4","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 4 厅与塞纳画廊 1 相邻，但共享边界未见可确认的侧向开口；朝中央雕塑中殿的开口可辨。Demo 不增画廊侧捷径；游客图不能证明现场绝无其他通道。"},{"from":"0-seine-1","to":"0-5","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 5 厅与塞纳画廊 1 相邻，但共享边界上的条纹被连续墙线覆盖，不能确认为可走门洞；朝中央雕塑中殿的开口可辨。Demo 不增画廊侧捷径；游客图不能证明现场绝无其他通道。"},{"from":"0-seine-1","to":"0-6","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 6 厅与塞纳画廊 1 相邻，但共享边界未见可确认的侧向开口；朝中央雕塑中殿的开口可辨。Demo 不增画廊侧捷径；游客图不能证明现场绝无其他通道。"},{"from":"0-lille-1","to":"0-1","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 1 厅与里尔画廊 1 相邻，但共享边界未见可确认的侧向开口；1 厅朝中央雕塑中殿的开口可辨。仅约束 Demo 不增画廊侧捷径，不证明现场绝无其他通道。"},{"from":"0-lille-1","to":"0-2","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 2 厅与里尔画廊 1 相邻，但共享边界未见可确认的侧向开口；2 厅朝中央雕塑中殿的开口可辨。仅约束 Demo 不增画廊侧捷径，不证明现场绝无其他通道。"},{"from":"0-lille-1","to":"0-3","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 3 厅与里尔画廊 1 相邻，但共享边界未见可确认的侧向开口；3 厅朝中央雕塑中殿的开口可辨。仅约束 Demo 不增画廊侧捷径，不证明现场绝无其他通道。"},{"from":"0-aisle","to":"0-7","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"夏季导览图上 7 厅与中央雕塑中殿之间隔着塞纳画廊 1 一带；7 厅的图示入口箭头指向临展 I。中殿一侧的高拱窗与宽阶是建筑形态资料，不等于 2026 年可穿行入口。Demo 改由塞纳画廊 1 经临展 I 进入 7 厅；展览关闭时的替代路线仍待现场核实。"},{"from":"0-10a","to":"0-10b","sourceId":"guide-2026-summer","checkedAt":"2026-10-24","reason":"高清夏季导览图上 10a 与 10b 相邻，但两厅共墙画为连续隔墙，分别朝里尔画廊 2 有开口。Demo 经画廊绕行，不增穿墙捷径；游客图不能证明现场绝无隐藏门或当季临时改动。"},{"from":"0-lille-2","to":"0-9bis","sourceId":"guide-2026-summer","checkedAt":"2026-10-26","reason":"放大夏季图可见 9bis 是中央雕塑通道一侧、楼梯旁的小展区，朝中殿留有开口；楼梯体量隔在它与里尔画廊 2 之间。旧版把 9bis 画在画廊对面并加了直达门，现撤销。准确开口宽度和秋季通行待核。"},{"from":"0-18","to":"0-14","sourceId":"guide-2026-summer","checkedAt":"2026-10-26","reason":"高清夏季导览图上 18 与 14 厅的共墙是连续隔墙；两厅各自朝中央中殿与塞纳画廊 2 有图示开口。Demo 经公共通道往来，不增直接穿墙连接；游客图不能排除未公开的门或后续临时改动。"},{"from":"2-west-connector","to":"2-west-south-connector","sourceId":"guide-2026-summer","checkedAt":"2026-10-27","reason":"高分辨率夏季图上 61／62 与 59／60 厅之间的室内区域留白，没有两组展厅直接穿墙的通道；但厅外蓝色雕塑平台沿内侧连续。Demo 不让两组展厅直接相接，改经连续平台分段 2-terrace-1870 步行；平台转折、长度和秋季通行仍未测绘。"},{"from":"0-lille-2","to":"0-11","sourceId":"guide-2026-summer","checkedAt":"2026-11-12","reason":"夏季图11–13朝里尔画廊2的长背墙连续，开口朝中央中殿；撤去Demo背墙直通门。游客图未画门不等于实馆绝无侧门，但不能把相邻当作直接可通。"},{"from":"0-lille-2","to":"0-12","sourceId":"guide-2026-summer","checkedAt":"2026-11-12","reason":"夏季图11–13朝里尔画廊2的长背墙连续，开口朝中央中殿；撤去Demo背墙直通门。游客图未画门不等于实馆绝无侧门，但不能把相邻当作直接可通。"},{"from":"0-lille-2","to":"0-13","sourceId":"guide-2026-summer","checkedAt":"2026-11-12","reason":"夏季图11–13朝里尔画廊2的长背墙连续，开口朝中央中殿；撤去Demo背墙直通门。游客图未画门不等于实馆绝无侧门，但不能把相邻当作直接可通。"}],"historicalCirculationCandidates":[{"id":"east-nave-0-to-5-escalator","fromArea":"底层中殿东端","toArea":"五层东端","mode":"escalator","fromLevel":"0","toLevel":"5","sourceId":"orsay-visitor-route-study-2007","corroboratingSourceIds":["pavilion-circulation-2011","guide-2026-summer-chinese"],"checkedAt":"2026-10-24","currentStatus":"2026-guide-shows-circulation-symbols-but-exact-entrances-and-operation-unverified","note":"2007 年访客路线研究记载中殿东端扶梯从 0 层通往 5 层，2011 年馆方年报的路线图另标“通往五层的扶梯”；2026 夏季馆方图仍画有扶梯符号，但不足以把入口、出口、途中停靠及当日运行配准到 Demo，暂不开放可走连接。"},{"id":"west-north-2-to-5-escalator","fromArea":"中层西端北侧","toArea":"五层西端北侧","mode":"escalator","fromLevel":"2","toLevel":"5","sourceId":"orsay-visitor-route-study-2007","checkedAt":"2026-10-20","currentStatus":"2026-guide-shows-circulation-symbols-but-exact-entrances-and-operation-unverified","note":"2007 年研究列有中层西端北侧扶梯通向五层；当前扶梯的入口、出口及运行方向待核。"},{"id":"west-north-2-to-5-stair","fromArea":"中层西端北侧","toArea":"五层西端北侧","mode":"stairs","fromLevel":"2","toLevel":"5","sourceId":"orsay-visitor-route-study-2007","checkedAt":"2026-10-20","currentStatus":"2026-guide-shows-circulation-symbols-but-exact-entrances-and-operation-unverified","note":"2007 年研究把北侧楼梯与扶梯分开列为两条路；2026 年实际出入口尚不能配准。"},{"id":"west-south-2-to-5-stair","fromArea":"中层西端南侧","toArea":"五层西端南侧","mode":"stairs","fromLevel":"2","toLevel":"5","sourceId":"orsay-visitor-route-study-2007","checkedAt":"2026-10-20","currentStatus":"2026-guide-shows-circulation-symbols-but-exact-entrances-and-operation-unverified","note":"2007 年研究另列西端南侧楼梯；现行图不足以核实其真实门位与当前通行状态。"}],"sources":{"cormon-cain-room55-fr-20261105":"https://www.musee-orsay.fr/fr/oeuvres/cain-141","cormon-cain-room55-en-20261105":"https://www.musee-orsay.fr/en/artworks/cain-141","cabet-1871-room55-fr-20261102":"https://www.musee-orsay.fr/fr/oeuvres/mil-huit-cent-soixante-et-onze-5029","cabet-1871-room55-en-20261102":"https://www.musee-orsay.fr/en/artworks/mil-huit-cent-soixante-et-onze-5029","bashkirtseff-meeting-en-commentary-20261104":"https://www.musee-orsay.fr/en/artworks/un-meeting-54","fromentin-ezneh-unexhibited-en-20261103":"https://www.musee-orsay.fr/en/artworks/souvenir-dezneh-haute-egypte-20387","orsay-agenda-2026-10-24":"https://www.musee-orsay.fr/fr/programme/agenda?date=2026-10-24&end_date=2026-10-24","orsay-visit-hours-2026":"https://www.musee-orsay.fr/fr/visite","orsay-bookshop-services-2026":"https://www.musee-orsay.fr/fr/visite/librairie-et-boutique","orsay-current-exhibitions-index":"https://www.musee-orsay.fr/fr/programme/agenda/expositions","guide-2026-summer":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8126_0.pdf","orsay-family-emotions-2026":"https://www.musee-orsay.fr/sites/default/files/2026-04/Livrets-Familles_Emotions_EN_web.pdf","guide-2026-summer-chinese":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Asie%20e%CC%81te%CC%8126_0.pdf","orsay-mobility-accessibility":"https://www.musee-orsay.fr/fr/articles/handicap-moteur-214975","guide-2024-autumn-accessibility-link":"https://www.musee-orsay.fr/sites/default/files/2025-03/plan-guide%20ORSAY%20Europe%20automne%2024_0.pdf","orsay-mobility-accessibility-214984":"https://www.musee-orsay.fr/fr/articles/handicap-moteur-214984","guide-2024-autumn-accessibility-link-2":"https://www.musee-orsay.fr/sites/default/files/2024-10/plan-guide%20ORSAY%20Europe%20automne%2024_1.pdf","orsay-services-accessibility-2026":"https://www.musee-orsay.fr/fr/articles/services-et-accessibilite-296252","guide-2025-winter-services-link":"https://www.musee-orsay.fr/sites/default/files/2025-07/PLANGUIDE%20Orsay%20Europe%20hiver25_0.pdf","orsay-self-guided-visit-2026":"https://www.musee-orsay.fr/fr/articles/visite-autonome-282036","guide-2025-summer-self-guided-link":"https://www.musee-orsay.fr/sites/default/files/2025-09/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8125_4.pdf","holzer-light-installation-cctp-2026":"https://betterplace.info/files/2972713-dce.zip","guide-2025-winter-cafe-level":"https://www.musee-orsay.fr/sites/default/files/2025-04/PLANGUIDE%20Orsay%20Europe%20hiver25_1.pdf","orsay-season-2024-cafe-minus-one":"https://www.musee-orsay.fr/sites/default/files/2024-09/ORSAY-ORANGERIE_SAISON2425_WEB%201.pdf","decorative-rooms-52-54-procurement-2026":"https://www.marches-publics.gouv.fr/app.php/entreprise/consultation/3048674?orgAcronyme=f5j","nicole-dassault-gallery-press-2026":"https://presse-orsay-orangerie.epmo-musees.fr/nouvelles-salles-a-decouvrir-les-arts-decoratifs-1850-1890-galerie-nicole-dassault//?lang=fra","guide-2025-summer-bridge":"https://www.musee-orsay.fr/sites/default/files/2025-08/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8125.pdf","pavilion-circulation-2009":"https://www.epmo-musees.fr/sites/default/files/2021-07/RAMO-2009.pdf","pavilion-circulation-2011":"https://www.epmo-musees.fr/sites/default/files/2021-07/RAMO-2011.pdf","tera-pavillon-signage-2011":"https://tera-creation.fr/sites/default/files/Book-TeraCreation-2022.pdf","medal-bridge-cases-2023":"https://www.epmo-musees.fr/sites/default/files/2025-03/Rapport_activit%C3%A9_2023_EPMO_1.pdf","pavilion-architecture-2010":"https://www.epmo-musees.fr/sites/default/files/2021-07/RAMO-2010.pdf","impressionist-gallery-architect-2011":"https://www.wilmotte.com/projets/musee-d-orsay/","room33-acquisitions-press-photo-2026":"https://presse-orsay-orangerie.epmo-musees.fr/le-musee-dorsay-fete-ses-40-ans-487459/?lang=eng","pavilion-renovation-oppic":"https://www.oppic.fr/article389.html","pavilion-architect-2012":"https://www.atile.fr/architecture/musees/pavillon-amont-musee-d-orsay-117.php","works-faq":"https://www.musee-orsay.fr/fr/articles/faq-202360","van-gogh-36-fritillaries":"https://www.musee-orsay.fr/fr/oeuvres/fritillaires-couronne-imperiale-dans-un-vase-de-cuivre-741","van-gogh-36-italian":"https://www.musee-orsay.fr/fr/oeuvres/litalienne-742","van-gogh-36-self1887":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-14057","van-gogh-36-eugene":"https://www.musee-orsay.fr/fr/oeuvres/eugene-boch-744","van-gogh-36-arlesienne":"https://www.musee-orsay.fr/fr/oeuvres/larlesienne-14058","van-gogh-night-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-nuit-etoilee-78696","van-gogh-36-bedroom":"https://www.musee-orsay.fr/fr/oeuvres/la-chambre-de-van-gogh-arles-746","van-gogh-bedroom-colour-research":"https://www.vangoghmuseum.nl/assets/a41553fa-025e-4a8d-9e49-132f267652aa?c=fdacfed0591e798c2daa6b72e18b4abc00da7f192ad37b8aca211e2a0c6ace30","van-gogh-36-self1889":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-747","van-gogh-siesta-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-meridienne-750","van-gogh-36-church":"https://www.musee-orsay.fr/fr/oeuvres/leglise-dauvers-sur-oise-vue-du-chevet-755","van-gogh-36-gachet":"https://www.musee-orsay.fr/fr/oeuvres/le-docteur-paul-gachet-751","van-gogh-36-roses":"https://www.musee-orsay.fr/fr/oeuvres/roses-et-anemones-753","van-gogh-2024-rooms-36-37":"https://www.musee-orsay.fr/fr/articles/van-gogh-nouvelle-presentation-des-oeuvres-de-lartiste-au-musee-dorsay-277393","van-gogh-36-cottages":"https://www.musee-orsay.fr/fr/oeuvres/chaumes-de-cordeville-auvers-sur-oise-754","monet-32":"https://www.musee-orsay.fr/fr/oeuvres/le-pont-dargenteuil-1297","monet-camille-deathbed-32":"https://www.musee-orsay.fr/fr/oeuvres/camille-sur-son-lit-de-mort-1291","orsay-last-portrait-2002":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/le-dernier-portrait","guillaumin-2025-climate-room42":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2025-04/plan-parcours%20%C5%93uvres%20CLIMAT%20ORSAY.pdf","guillaumin-current-room32":"https://www.musee-orsay.fr/fr/oeuvres/la-place-valhubert-1304","orsay-climate-article-2025":"https://www.musee-orsay.fr/fr/magazine/2025-03-10/parcours-100-oeuvres-qui-racontent-le-climat","bracquemond-33":"https://www.musee-orsay.fr/fr/oeuvres/etude-pour-les-muses-des-arts-279524","bracquemond-poetry-33-current-unexhibited":"https://www.musee-orsay.fr/en/node/291456","bracquemond-soup-tureen-location-fluctuation-2026":"https://www.musee-orsay.fr/fr/oeuvres/dessin-preparatoire-pour-une-soupiere-service-parabere-272533","vuillard-public-gardens-overdoor-33":"https://www.musee-orsay.fr/fr/oeuvres/les-jardins-publics-dessus-de-porte-i-272823","bracquemond-33-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/marie-et-felix-bracquemond-dessins-darts-decoratifs","vuillard-33-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/edouard-vuillard","le-gray-8c-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/gustave-le-gray-peintre-photographe","le-gray-brick-1979-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/le-brick-dit-brick-au-clair-de-lune-3677","le-gray-brick-1985-variant":"https://www.musee-orsay.fr/fr/oeuvres/le-brick-dit-brick-au-clair-de-lune-7332","monet-34":"https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-gauche-1182","monet-right-umbrella-34":"https://www.musee-orsay.fr/fr/oeuvres/essai-de-figure-en-plein-air-femme-lombrelle-tournee-vers-la-droite-1183","renoir-35":"https://www.musee-orsay.fr/fr/oeuvres/grand-nu-78695","monet-meat-29":"https://www.musee-orsay.fr/fr/oeuvres/nature-morte-le-quartier-de-viande-992","monet-farm-29":"https://www.musee-orsay.fr/fr/oeuvres/cour-de-ferme-en-normandie-899","monet-lilacs-29":"https://www.musee-orsay.fr/fr/oeuvres/lilas-temps-gris-1013","monet-zaandam-29":"https://www.musee-orsay.fr/fr/oeuvres/zaandam-1015","monet-etretat-32":"https://www.musee-orsay.fr/fr/oeuvres/etretat-la-plage-et-la-porte-damont-1295","monet-self-35":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-1173","monet-dieppe-35":"https://www.musee-orsay.fr/fr/oeuvres/sur-la-falaise-de-dieppe-266458","monet-rouen-portal-35":"https://www.musee-orsay.fr/fr/oeuvres/la-cathedrale-de-rouen-le-portail-vu-de-face-1286","seurat-38":"https://www.musee-orsay.fr/fr/oeuvres/poseuse-de-dos-537","seurat-circus-38":"https://www.musee-orsay.fr/fr/oeuvres/le-cirque-542","cross-irma-clare-38":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-madame-henri-edmond-cross-153","signac-39":"https://www.musee-orsay.fr/fr/oeuvres/femme-lombrelle-25640","luce-pile-drivers-39":"https://www.musee-orsay.fr/fr/oeuvres/les-batteurs-de-pieux-669","luce-industrial-teaching-2002":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_monde_industriel.pdf","cross-40":"https://www.musee-orsay.fr/fr/oeuvres/les-cypres-cagnes-150","orsay-neo-impressionism-exhibition-2005":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-neo-impressionnisme-de-seurat-paul-klee","selmersheim-rascasse-40":"https://www.musee-orsay.fr/fr/oeuvres/rascasse-et-citrons-279803","selmersheim-rascasse-2026":"https://www.musee-orsay.fr/fr/magazine/2026-06-17/rascasse-et-citrons-une-premiere-oeuvre-de-jeanne-selmersheim-desgrange-dans-les-collections-dorsay","la-rochefoucauld-em-40":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-monsieur-e-m-1900-271327","la-rochefoucauld-em-acquisition":"https://www.musee-orsay.fr/fr/magazine/2024-09-17/acquisition-portrait-de-monsieur-e-m-dantoine-de-la-rochefoucauld","la-rochefoucauld-em-40-anniversary":"https://fr.linkedin.com/posts/musee-d%27orsay_a-loccasion-des-40-ans-du-mus%C3%A9e-dorsay-activity-7498444872929042432-DIq9","matisse-luxe-room46-1991-route":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_baudelaire.pdf","photography-books-room46-2021":"https://www.musee-orsay.fr/fr/articles/la-photographie-se-livre-197816","accro-chat-ge-room41-2023":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/accro-chat-ge","historical-39-40":"https://museosources.fr/wp-content/uploads/2023/08/Martin.pdf","renovation":"https://www.musee-orsay.fr/fr/articles/travaux-au-musee-dorsay-330932","entry-phasing-2025-plan":"https://betterplace.info/files/3020344-dce.zip","monet-29":"https://www.musee-orsay.fr/fr/oeuvres/coquelicots-1010","monet-magpie-room29-2026":"https://www.musee-orsay.fr/fr/oeuvres/la-pie-715","monet-garden-room29-2026":"https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-807","monet-magpie-research-2026":"https://www.musee-orsay.fr/fr/magazine/2026-10-09/monet-ce-que-lon-ne-voit-pas","monet-magpie-restoration-2026":"https://www.musee-orsay.fr/fr/magazine/2026-09-25/secrets-dune-restauration-la-pie-chef-doeuvre-de-claude-monet","monet-30":"https://www.musee-orsay.fr/fr/oeuvres/le-bassin-dargenteuil-1092","monet-regatta-room30-2026":"https://www.musee-orsay.fr/fr/oeuvres/les-barques-regates-argenteuil-1099","degas-31":"https://www.musee-orsay.fr/fr/oeuvres/dans-un-cafe-1147","degas-dance-class-31":"https://www.musee-orsay.fr/fr/oeuvres/la-classe-de-danse-1151","caillebotte-boat-room31-20261021":"https://www.musee-orsay.fr/fr/oeuvres/partie-de-bateau-265643","degas-blue-37":"https://www.musee-orsay.fr/fr/oeuvres/danseuses-bleues-1144","lhermitte-harvest-pay-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-paye-des-moissonneurs-9169","orsay-naturalism-education":"https://www.musee-orsay.fr/fr/vous-etes/groupes/scolaires-et-periscolaires/realisme-et-naturalisme-52","morisot-hydrangea-37":"https://www.musee-orsay.fr/fr/oeuvres/lhortensia-303","renoir-gabrielle-1170":"https://www.musee-orsay.fr/fr/oeuvres/gabrielle-la-rose-1170","renoir-gabrielle-1170-en":"https://www.musee-orsay.fr/en/artworks/gabrielle-la-rose-1170","gervex-28":"https://www.musee-orsay.fr/fr/oeuvres/une-seance-du-jury-de-peinture-9137","orsay-clock-hall-charging":"https://www.musee-orsay.fr/fr/articles/audioguide-telecharger-les-questions-frequentes-380774","station-history":"https://www.musee-orsay.fr/fr/magazine/2024-12-19/de-la-gare-au-musee","entrance-historic-stair-study":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_musee_orsay.pdf","orsay-visitor-route-study-2007":"https://www.lrsh.fr/wp-content/uploads/2007/03/SYNTHESE_LRSH_ORSAY_avril07.pdf","govr-nave-scan":"https://my.matterport.com/show/?m=W5owEKmVfQb","govr-salle-fetes-scan":"https://my.matterport.com/show/?m=W5owEKmVfQb","google-arts-orsay-tour":"https://artsandculture.google.com/streetview/mus%C3%A9e-d%E2%80%99orsay-paris/KQEnDge3UJkVmw","orsay-open-senses-route-2025":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2025-11/Plan%20-%20Accessibilite_Musee_sens_ouvert.pdf","orsay-climate-route-2025":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2025-04/plan-parcours%20%C5%93uvres%20CLIMAT%20ORSAY.pdf","meunier-glebe-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-glebe-15450","guide-tower-architecture":"https://www.musee-orsay.fr/sites/default/files/2026-05/PLANGUIDE%20ORSAY%20Europe%20e%CC%81te%CC%8126_0.pdf","denis-41-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/maurice-denis-illustrer-la-mystique-chretienne","denis-41-collection":"https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-dessins-preparatoires-limitation-de-jesus-christ-272794","signac-well-paper-42-archive":"https://www.musee-orsay.fr/fr/oeuvres/femmes-au-puits-218396","signac-bellevue-41-42-louvre":"https://www.musee-orsay.fr/fr/oeuvres/bellevue-252833","denis-calvaire-41-42-20261016":"https://www.musee-orsay.fr/fr/oeuvres/montee-au-calvaire-20483","denis-calvaire-41-42-20261105":"https://www.musee-orsay.fr/fr/oeuvres/montee-au-calvaire-20483","leroy-ark-current-unexhibited-20261102":"https://www.musee-orsay.fr/fr/oeuvres/les-israelites-transportant-larche-dalliance-217085","louvre-signac-well-catalog":"https://collections.louvre.fr/ark:/53355/cl020039064","signac-antibes-room41-42-stale-translation":"https://www.musee-orsay.fr/en/artworks/antibes-201539","signac-antibes-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/antibes-201539","orsay-40th-anniversary-2026":"https://www.musee-orsay.fr/fr/magazine/2026-09-03/week-end-anniversaire","orsay-40th-anniversary-program-2026":"https://www.musee-orsay.fr/fr/programme/agenda/evenements/week-end-anniversaire-festif-gratuit","monet-2026-rehang":"https://presse-orsay-orangerie.epmo-musees.fr/je-passe-ma-vie-a-peindre-claude-monet-au-musee-dorsay/?lang=fra","monet-route-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/je-passe-ma-vie-peindre","serusier-talisman":"https://www.musee-orsay.fr/fr/oeuvres/le-talisman-paysage-au-bois-damour-8028","orsay-talisman-exhibition-2019":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-talisman-de-serusier-une-prophetie-de-la-couleur","orsay-talisman-exhibition-2019-venue":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2021-07/CP_le_talisman_de_paul_serusier.pdf","gauguin-white-horse":"https://www.musee-orsay.fr/fr/oeuvres/le-cheval-blanc-8004","redon-flower-frieze":"https://www.musee-orsay.fr/fr/oeuvres/frise-de-fleurs-marguerite-rose-25629","riviere-chat-noir":"https://www.musee-orsay.fr/fr/oeuvres/le-cabaret-du-chat-noir-conversant-autour-dune-table-22118","grasset-chat-noir-facade-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/facade-large-pignon-et-son-decor-pour-le-cabaret-le-chat-noir-87481","orsay-chat-noir-exhibition-1992":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/le-cabaret-du-chat-noir-1881-1897","riviere-salis-46-47":"https://www.musee-orsay.fr/fr/oeuvres/rodolphe-salis-1851-1897-fondateur-et-directeur-du-cabaret-123418","somm-parisienne-46-47":"https://www.musee-orsay.fr/fr/oeuvres/parisienne-123600","riviere-self-silhouette-46-47":"https://www.musee-orsay.fr/fr/oeuvres/henri-riviere-1864-1951-dessinateur-fondateur-et-directeur-du-theatre-dombres-123419","riviere-zola-silhouette-46-47":"https://www.musee-orsay.fr/fr/oeuvres/emile-zola-1840-1902-romancier-123437","riviere-sardou-silhouette-46-47":"https://www.musee-orsay.fr/fr/oeuvres/victorien-sardou-1831-1908-dramaturge-123457","chat-noir-42-silhouettes-46-47":"https://www.musee-orsay.fr/fr/oeuvres/collection-de-silhouettes-en-zinc-du-chat-noir-279793","chat-noir-silhouettes-46-47-20261102":"https://www.musee-orsay.fr/fr/oeuvres/collection-de-silhouettes-en-zinc-du-chat-noir-279793","chat-noir-49-archive-2026":"https://www.musee-orsay.fr/sites/default/files/2026-04/Fonds_Archives_MO_Presentation_20260403_0.pdf","chat-noir-2019-installation-photo":"https://www.finestresullarte.info/en/museums/the-musee-d-orsay-renovates-and-reopens-rooms-devoted-to-van-gogh-and-the-post-impressionists-photos","pont-aven-2019-installation-photo":"https://www.finestresullarte.info/en/museums/the-musee-d-orsay-renovates-and-reopens-rooms-devoted-to-van-gogh-and-the-post-impressionists-photos","redon-2019-installation-photo":"https://www.finestresullarte.info/en/museums/the-musee-d-orsay-renovates-and-reopens-rooms-devoted-to-van-gogh-and-the-post-impressionists-photos","orsay-cinema-permanent":"https://www.musee-orsay.fr/fr/collections/le-cinema-dans-le-parcours-permanent","dreyfus-film-room47-2025":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/les-createurs-et-laffaire-dreyfus","rodin-gates-of-hell":"https://www.musee-orsay.fr/fr/oeuvres/porte-de-lenfer-15645","rodin-terrace-museography":"https://www.musee-orsay.fr/sites/default/files/2024-04/La%20porte%20de%20l%27Enfer_Ch%201_Le%20projet%20mus%C3%A9ographique.pdf","rodin-gates-axis-2022":"https://www.musee-orsay.fr/fr/articles/nouvelle-presentation-de-la-porte-de-lenfer-de-rodin-214274","rodin-minotaur-terrace":"https://www.musee-orsay.fr/fr/oeuvres/minotaure-15630","orsay-accessibility":"https://www.musee-orsay.fr/fr/articles/services-et-accessibilite-296252","cezanne-67":"https://www.musee-orsay.fr/fr/oeuvres/route-de-village-auvers-8046","pissarro-67":"https://www.musee-orsay.fr/fr/oeuvres/route-dennery-370","renoir-gladioli-67":"https://www.musee-orsay.fr/fr/oeuvres/glaieuls-8055","vuillard-salon-67":"https://www.musee-orsay.fr/fr/oeuvres/le-salon-aux-trois-lampes-rue-saint-florentin-109909","derain-bridge-67":"https://www.musee-orsay.fr/fr/oeuvres/pont-de-charing-cross-10872","derain-london-calling-orsay":"https://www.musee-orsay.fr/fr/articles/les-mondes-numeriques-dorsay-303","lautrec-seule-68":"https://www.musee-orsay.fr/fr/oeuvres/seule-10906","lautrec-le-lit-68":"https://www.musee-orsay.fr/fr/oeuvres/le-lit-704","lautrec-jane-avril-68":"https://www.musee-orsay.fr/fr/oeuvres/jane-avril-dansant-7998","denis-muses-70":"https://www.musee-orsay.fr/fr/oeuvres/les-muses-160","bonnard-white-cat-70":"https://www.musee-orsay.fr/fr/oeuvres/le-chat-blanc-8019","bonnard-alley-71":"https://www.musee-orsay.fr/fr/oeuvres/lallee-darbres-174095","bonnard-place-clichy-71":"https://www.musee-orsay.fr/fr/oeuvres/place-clichy-174032","bonnard-dusk-72":"https://www.musee-orsay.fr/fr/oeuvres/crepuscule-8021","bonnard-woman-cat-72":"https://www.musee-orsay.fr/fr/oeuvres/femmes-au-jardin-femme-assise-au-chat-8022","work-exhibition-69b":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/parcours-100-oeuvres-qui-racontent-le-travail","clesinger-republic-69":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-5983","soitoux-republic-69-2026":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-271246","van-de-velde-chair-61":"https://www.musee-orsay.fr/fr/oeuvres/fauteuil-98135","horta-aubecq-ensemble-61":"https://www.musee-orsay.fr/fr/oeuvres/ensemble-de-boiseries-et-mobilier-de-lhotel-aubecq-520-avenue-louise-bruxelles-200095","danethan-aquarelles-current-61":"https://www.musee-orsay.fr/fr/oeuvres/les-aquarelles-271395","danethan-aquarelles-room69-2025":"https://www.musee-orsay.fr/fr/magazine/2025-05-02/la-peinture-en-europe-autour-de-1900","carries-grenouillard-65":"https://www.musee-orsay.fr/fr/oeuvres/le-grenouillard-3357","bugatti-drageoir-65":"https://www.musee-orsay.fr/fr/oeuvres/drageoir-153349","dampt-knight-fireplace-65":"https://www.musee-orsay.fr/fr/oeuvres/cheminee-de-la-salle-du-chevalier-de-lideal-15211","art-nouveau-rooms-2024-rehang":"https://presse-orsay-orangerie.epmo-musees.fr/sallesartsdeco/?lang=fra","ingres-source-1":"https://www.musee-orsay.fr/fr/oeuvres/la-source-525","ingres-venus-paphos-1":"https://www.musee-orsay.fr/fr/oeuvres/venus-paphos-1028","gerome-cockfight-2":"https://www.musee-orsay.fr/fr/oeuvres/jeunes-grecs-faisant-battre-des-coqs-328","tissot-faust-marguerite-2":"https://www.musee-orsay.fr/fr/oeuvres/rencontre-de-faust-et-de-marguerite-977","tissot-two-sisters-12":"https://www.musee-orsay.fr/fr/oeuvres/les-deux-soeurs-975","cabanel-venus-3":"https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-98","bouguereau-venus-3":"https://www.musee-orsay.fr/fr/oeuvres/naissance-de-venus-16649","daumier-republique-4":"https://www.musee-orsay.fr/fr/oeuvres/la-republique-10865","daumier-laundress-4":"https://www.musee-orsay.fr/fr/oeuvres/la-blanchisseuse-10052","daumier-baillot-4":"https://www.musee-orsay.fr/fr/oeuvres/claude-baillot-6284","daumier-juste-milieu-series":"https://www.musee-orsay.fr/fr/oeuvres/les-celebrites-du-juste-milieu-200060","daumier-historical-exhibition":"https://www.musee-orsay.fr/en/program/whats-on/exhibitions/presentation/daumier","millet-gleaners-5":"https://www.musee-orsay.fr/fr/oeuvres/des-glaneuses-342","millet-gleaners-5-no-cache":"https://www.musee-orsay.fr/fr/oeuvres/des-glaneuses-342?no_cache=1","millet-angelus-5":"https://www.musee-orsay.fr/fr/oeuvres/langelus-345","millet-shepherdess-5":"https://www.musee-orsay.fr/fr/oeuvres/bergere-avec-son-troupeau-341","breton-gleaners-recall-5":"https://www.musee-orsay.fr/fr/oeuvres/le-rappel-des-glaneuses-888","courbet-wounded-6":"https://www.musee-orsay.fr/fr/oeuvres/lhomme-blesse-925","courbet-source-6":"https://www.musee-orsay.fr/fr/oeuvres/la-source-926","courbet-studio-7":"https://www.musee-orsay.fr/fr/oeuvres/latelier-du-peintre-927","courbet-burial-7":"https://www.musee-orsay.fr/fr/oeuvres/un-enterrement-ornans-924","courbet-burial-restored-2026":"https://www.musee-orsay.fr/fr/magazine/2026-09-07/un-enterrement-ornans-de-gustave-courbet-achevement-dune-restauration-exceptionnelle","kastner-chair-pavilion3":"https://www.musee-orsay.fr/fr/oeuvres/chaise-122053","loos-chair-pavilion4":"https://www.musee-orsay.fr/fr/oeuvres/chaise-12082","stuck-wild-hunt-pavilion3":"https://www.musee-orsay.fr/fr/oeuvres/la-chasse-sauvage-9267","masek-libuse-pavilion3":"https://www.musee-orsay.fr/fr/oeuvres/la-prophetesse-libuse-9262","mackmurdo-chair-pavilion4":"https://www.musee-orsay.fr/fr/oeuvres/chaise-3609","caran-drums-46-47":"https://www.musee-orsay.fr/fr/oeuvres/tambours-montant-lassaut-123577","caran-horse-46-47":"https://www.musee-orsay.fr/fr/oeuvres/figure-cheval-murat-123478","orsay-terrace-opening-2025":"https://presse-orsay-orangerie.epmo-musees.fr/le-musee-dorsay-ouvre-sa-terrasse-pour-la-saison-estivale/?lang=fra","delacroix-maroc-lille1":"https://www.musee-orsay.fr/fr/oeuvres/passage-dun-gue-au-maroc-1052","hebert-malaria-lille1-2026":"https://www.musee-orsay.fr/fr/oeuvres/la-malaria-20417","carpeaux-self-lille1-20261027":"https://www.musee-orsay.fr/fr/oeuvres/autoportrait-2355","hebert-malaria-8a-2025-route":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2025-04/plan-parcours%20%C5%93uvres%20CLIMAT%20ORSAY_0.pdf","guide-2025-winter-8a":"https://www.musee-orsay.fr/sites/default/files/2025-04/PLANGUIDE%20Orsay%20Europe%20hiver25.pdf","fromentin-nile-8a":"https://www.musee-orsay.fr/fr/oeuvres/vue-du-nil-252","beato-camels-8a":"https://www.musee-orsay.fr/fr/oeuvres/une-famille-de-chameaux-83242","beato-camels-unexhibited-20260913":"https://www.musee-orsay.fr/fr/oeuvres/une-famille-de-chameaux-83242","greene-gizeh-sphinx-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/gizeh-sphinx-31271","osbert-sphinx-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/paysage-avec-le-sphinx-85364","lebel-vow-8a-2024":"https://www.musee-orsay.fr/fr/oeuvres/un-voeu-san-germano-20672","lebel-vow-unexhibited-en-20261002":"https://www.musee-orsay.fr/en/artworks/un-voeu-san-germano-20672","orsay-orientalism-8b-2026":"https://www.musee-orsay.fr/fr/magazine/2026-06-15/nouveaux-regards-sur-les-collections-orientalistes-du-musee-dorsay","lecomte-ramses-lille-gallery-2026":"https://www.musee-orsay.fr/fr/oeuvres/ramses-dans-son-harem-174124","nabil-ramses-orientalism-2026":"https://www.musee-orsay.fr/en/node/347402","fromentin-ezneh-8b-2026":"https://www.musee-orsay.fr/fr/oeuvres/souvenir-dezneh-haute-egypte-20387","fromentin-ezneh-unexhibited-en-2026":"https://www.musee-orsay.fr/en/artworks/souvenir-dezneh-haute-egypte-20387","room8b-current-collection-list":"https://www.musee-orsay.fr/fr/collections/recherche?artwork_room=salle+8b&search_type=simple_search","moulignon-odalisque-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/lodalisque-21132","redon-winged-drawing-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/homme-aile-au-pied-dun-arbre-et-tete-coupee-201353","puvis-dream-current-unexhibited":"https://www.musee-orsay.fr/it/opere/le-reve-9484","dinet-ramadan-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/le-lendemain-du-ramadan-80012","dinet-love-fr-lille1-2026":"https://www.musee-orsay.fr/fr/oeuvres/esclave-damour-et-lumiere-des-yeux-abd-el-gheram-et-nouriel-ain-legende-arabe-16948","dinet-love-en-unexhibited-2026":"https://www.musee-orsay.fr/en/artworks/esclave-damour-et-lumiere-des-yeux-abd-el-gheram-et-nouriel-ain-legende-arabe-16948","hebert-sleep-8b-deposit-2026":"https://www.musee-orsay.fr/fr/oeuvres/le-sommeil-de-lenfant-jesus-75157","redon-flight-egypt-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/fuite-en-egypte-7965","redon-buddha-current-unexhibited":"https://www.musee-orsay.fr/en/artworks/le-bouddha-3659","redon-winged-oldman-8b-fr-2026":"https://www.musee-orsay.fr/fr/oeuvres/vieillard-aile-barbu-18155","redon-winged-oldman-unexhibited-en-2025":"https://www.musee-orsay.fr/en/artworks/vieillard-aile-barbu-18155","redon-caliban-8b-fr-2026":"https://www.musee-orsay.fr/fr/oeuvres/sommeil-de-caliban-20838","redon-caliban-unexhibited-en-2026":"https://www.musee-orsay.fr/en/artworks/sommeil-de-caliban-20838","youssef-nabil-8c-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/youssef-nabil-de-rever-encore","echos-invisible-8c-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/echos-de-linvisible","harrison-solitude-8c-2026":"https://www.musee-orsay.fr/fr/oeuvres/la-solitude-941","vallotton-dinner-8c-2026":"https://www.musee-orsay.fr/fr/oeuvres/le-diner-effet-de-lampe-8035","claudel-implorante-8c-2026":"https://www.musee-orsay.fr/fr/oeuvres/limplorante-271991","bonnat-pasca-9":"https://www.musee-orsay.fr/fr/oeuvres/madame-pasca-9168","amaury-duval-loynes-9":"https://www.musee-orsay.fr/fr/oeuvres/madame-de-loynes-1029","sargent-pailleron-9":"https://www.musee-orsay.fr/fr/oeuvres/edouard-pailleron-21004","sargent-pailleron-curator":"https://www.musee-orsay.fr/fr/magazine/2025-09-25/voix-do-exposition-john-singer-sargent-eblouir-paris","room9-current-collection-list":"https://www.musee-orsay.fr/fr/collections/recherche?artwork_room=Salle+9&search_type=simple_search","carpeaux-anna-bust-9":"https://www.musee-orsay.fr/fr/oeuvres/anna-foucart-5706","gerome-jerusalem-lille2":"https://www.musee-orsay.fr/fr/oeuvres/jerusalem-25601","carpeaux-ugolin-9bis":"https://www.musee-orsay.fr/fr/oeuvres/ugolin-et-ses-fils-1761","carpeaux-exhibition-2014":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/carpeaux-1827-1875-un-sculpteur-pour-lempire","carpeaux-anna-mask-9bis":"https://www.musee-orsay.fr/fr/oeuvres/masque-danna-foucart-208862","cezanne-kettle-11":"https://www.musee-orsay.fr/fr/oeuvres/nature-morte-la-bouilloire-1467","manet-balcony-12":"https://www.musee-orsay.fr/fr/oeuvres/le-balcon-707","degas-family-13":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-famille-9998","manet-zola-14":"https://www.musee-orsay.fr/fr/oeuvres/emile-zola-713","orsay-zola-painters-route":"https://www.musee-orsay.fr/fr/ressources/parcours-zola-et-les-peintres-67","manet-olympia-14":"https://www.musee-orsay.fr/fr/oeuvres/olympia-712","orsay-black-model-olympia-2019":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2021-07/DP_le_modele_noir_de_gericault_a_matisse.pdf","morisot-butterflies-18":"https://www.musee-orsay.fr/fr/oeuvres/chasse-aux-papillons-309","manet-dejeuner-18":"https://www.musee-orsay.fr/fr/oeuvres/le-dejeuner-sur-lherbe-904","orsay-manet-dejeuner-victorine-2025":"https://www.musee-orsay.fr/en/node/303463","manet-morisot-fan-18":"https://www.musee-orsay.fr/fr/oeuvres/berthe-morisot-leventail-991","weigele-chauchard-seine":"https://www.musee-orsay.fr/fr/oeuvres/hippolyte-alfred-chauchard-16029","corot-catalpa-seine":"https://www.musee-orsay.fr/fr/oeuvres/le-catalpa-souvenirs-de-ville-davray-880","dupre-oak-seine":"https://www.musee-orsay.fr/fr/oeuvres/le-chene-16983","millet-shepherdess-seine":"https://www.musee-orsay.fr/fr/oeuvres/la-petite-bergere-337","rousseau-storm-pond-seine":"https://www.musee-orsay.fr/fr/oeuvres/la-mare-ciel-orageux-10901","diaz-woodland-road-seine":"https://www.musee-orsay.fr/fr/oeuvres/la-route-sous-bois-20531","carolus-glove-seine":"https://www.musee-orsay.fr/fr/oeuvres/la-dame-au-gant-113","cormon-55-2026":"https://www.musee-orsay.fr/fr/magazine/2026-03-26/voix-do-jean-jacques-hublin-et-servane-dargnies","dalou-prone-room55-en-20261018":"https://www.musee-orsay.fr/en/artworks/homme-couche-sur-le-ventre-6300","dalou-prone-fr-unexhibited-20260618":"https://www.musee-orsay.fr/fr/oeuvres/homme-couche-sur-le-ventre-6300","cormon-cain-room55-20261019":"https://www.musee-orsay.fr/fr/oeuvres/cain-141","cormon-cain-room55-en-20261019":"https://www.musee-orsay.fr/en/artworks/cain-141","cabet-1871-room55-fr-20261024":"https://www.musee-orsay.fr/fr/oeuvres/mil-huit-cent-soixante-et-onze-5029","cabet-1871-room55-en-20261018":"https://www.musee-orsay.fr/en/artworks/mil-huit-cent-soixante-et-onze-5029","cormon-forge-room55-archive":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_monde_industriel.pdf","cormon-forge-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/une-forge-717","bashkirtseff-meeting-room55-archive":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_enfant.pdf","bashkirtseff-meeting-room57-20261019":"https://www.musee-orsay.fr/fr/oeuvres/un-meeting-54","bashkirtseff-meeting-room58-event-2026":"https://www.musee-orsay.fr/fr/programme/agenda/evenements/les-femmes-dans-lart-laudace-de-creer","detaille-dream-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/le-reve-9171","detaille-dream-room55-archive":"https://www.musee-orsay.fr/sites/default/files/2020-12/fiche_visite_art_et_pouvoir.pdf","devambez-charge-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-charge-9246","edelfelt-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/service-divin-au-bord-de-la-mer-75981","bastien-lepage-les-foins-room58-2026":"https://www.musee-orsay.fr/en/artworks/les-foins-9174","hawkins-orphans-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/les-orphelins-105517","walden-cardiff-current-unexhibited":"https://www.musee-orsay.fr/en/artworks/les-docks-de-cardiff-9178","gervex-operation-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/avant-loperation-9549","brate-art-friends-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/konstvanner-265582","geoffroy-hospital-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/le-jour-de-la-visite-lhopital-75103","geoffroy-resigned-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/les-resignes-9164","dupre-white-cow-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-vache-blanche-70351","brate-art-friends-stale-room-article":"https://www.musee-orsay.fr/fr/articles/acquisition-konstvanner-amis-de-lart-de-fanny-brate-peintre-suedoise-218590","brate-art-friends-room58-event-2026":"https://www.musee-orsay.fr/fr/programme/agenda/evenements/les-femmes-dans-lart-laudace-de-creer","courtois-gautreau-room60-2025":"https://www.musee-orsay.fr/fr/magazine/2025-12-15/lautre-madame-gautreau-par-gustave-courtois-1853-1923","courtois-gautreau-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/madame-gautreau-16702","bartholome-crying-girl-59":"https://www.musee-orsay.fr/fr/oeuvres/petite-fille-pleurant-4948","delville-plato-current-unexhibited":"https://www.musee-orsay.fr/es/obras/lecole-de-platon-158","stokes-girl-death-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-jeune-fille-et-la-mort-21058","hoetger-56":"https://www.musee-orsay.fr/fr/oeuvres/machine-humaine-15334","dalou-chatiments-56":"https://www.musee-orsay.fr/fr/oeuvres/les-chatiments-ndeg-3-68130","dalou-forgeron-56":"https://www.musee-orsay.fr/fr/oeuvres/forgeron-6289","granet-mirabeau-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/mirabeau-6266","bugatti-panther-62":"https://www.musee-orsay.fr/fr/oeuvres/panthere-marchant-5195","pompon-duck-62":"https://www.musee-orsay.fr/fr/oeuvres/canard-15601","pompon-smooth-forms":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/francois-pompon-1855-1933-le-retour-du-lisse","moreau-jason-room59-2026":"https://www.musee-orsay.fr/fr/oeuvres/jason-1070","moreau-jason-stale-room57-italian":"https://www.musee-orsay.fr/it/opere/jason-1070","homer-summer-night-room57-2025":"https://www.musee-orsay.fr/en/node/287227","harrison-solitude-room57-2025":"https://www.musee-orsay.fr/en/node/287227","homer-summer-night-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/nuit-dete-9444","north-american-room57-2025":"https://www.musee-orsay.fr/fr/magazine/2025-05-02/la-peinture-en-europe-autour-de-1900","rousseau-snake-charmer-pavilion-middle":"https://www.musee-orsay.fr/fr/oeuvres/la-charmeuse-de-serpents-9090","rousseau-2016-exhibition":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/le-douanier-rousseau-linnocence-archaique","vuillard-claude-bernheim-pavilion-middle":"https://www.musee-orsay.fr/fr/oeuvres/claude-bernheim-de-villers-8068","denis-dove-screen-right-pavilion-middle":"https://www.musee-orsay.fr/fr/oeuvres/paravent-aux-colombes-panneau-droit-152410","mnr-room-10b":"https://www.musee-orsay.fr/fr/collections/recherche-de-provenance-et-mnr/mnr-au-musee-dorsay","mnr-room-photo-2026":"https://www.musee-orsay.fr/en/node/345503","mnr-gallery-10b":"https://www.musee-orsay.fr/fr/magazine/2026-05-06/qui-appartiennent-ces-oeuvres-galerie-des-oeuvres-commentees","mnr-mountain-work":"https://www.musee-orsay.fr/fr/oeuvres/paysage-de-montagnes-75418","mnr-mountain-reverse-2026":"https://www.musee-orsay.fr/fr/magazine/2026-05-13/ce-que-nous-raconte-le-dos-du-tableau-23","stevens-honfleur-mnr-2026":"https://www.musee-orsay.fr/fr/oeuvres/frere-et-soeur-devant-la-mer-honfleur-21053","rodin-eternel-printemps-mnr-2026":"https://www.musee-orsay.fr/fr/oeuvres/eternel-printemps-7700","degas-valernes-room13-2026":"https://www.musee-orsay.fr/fr/oeuvres/evariste-de-valernes-16722","cezanne-rouvel-room11-2026":"https://www.musee-orsay.fr/fr/oeuvres/tete-de-vieillard-le-pere-rouvel-bennecourt-10891","cezanne-self-mnr228-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-lartiste-1310","mnr-sainte-victoire-work":"https://www.musee-orsay.fr/fr/oeuvres/la-montagne-sainte-victoire-16590","mnr-sainte-victoire-reverse-2026":"https://www.musee-orsay.fr/fr/magazine/2026-05-12/ce-que-nous-raconte-le-dos-du-tableau-13","renoir-julia-daudet-mnr":"https://www.musee-orsay.fr/fr/oeuvres/madame-alphonse-daudet-1131","puvis-history-mnr":"https://www.musee-orsay.fr/fr/oeuvres/lhistoire-1067","cabaillot-salon-1874-room10":"https://www.musee-orsay.fr/fr/oeuvres/le-salon-de-1874-265955","morisot-cradle-1872-room10":"https://www.musee-orsay.fr/fr/oeuvres/le-berceau-1132","fritel-poesie-51":"https://www.musee-orsay.fr/fr/oeuvres/decor-peint-de-la-salle-des-fetes-de-lancien-hotel-terminus-quatre-decors-trapezoidaux-murs-est-et-ouest-nord-ouest-la-poesie-20377","fritel-apollo-51":"https://www.musee-orsay.fr/fr/oeuvres/decor-peint-de-la-salle-des-fetes-de-lancien-hotel-terminus-plafond-tondo-le-char-dapollon-20376","climate-route-50-2025":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2025-04/plan-parcours%20%C5%93uvres%20CLIMAT%20ORSAY.pdf","daniel-dupuis-expo-1889-passerelle":"https://www.musee-orsay.fr/fr/oeuvres/exposition-universelle-paris-1889-51973","yencesse-violet-1900-passerelle":"https://www.musee-orsay.fr/fr/oeuvres/femme-la-violette-56152","barrias-terrace-seine":"https://www.musee-orsay.fr/fr/oeuvres/la-nature-se-devoilant-2016","pompon-white-bear-terrace":"https://www.musee-orsay.fr/fr/oeuvres/ours-blanc-15496","bartholdi-69-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/auguste-bartholdi-la-liberte-eclairant-le-monde","bartholdi-curators-video-2026":"https://www.musee-orsay.fr/fr/magazine/2026-10-14/entretien-avec-francois-blanchetiere-et-juliette-chevee-commissaires-de-lexposition-auguste-bartholdi-la-liberte-eclairant-le-monde","bartholdi-press-2026":"https://presse-orsay-orangerie.epmo-musees.fr/download?n=DP+Auguste+Bartholdi+exposition+et+experience+VR+.pdf&picid=33342","bartholdi-large-print-2026":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-09/Exposition_Bartholdi_livret_gros_caract%C3%A8res.pdf","bartholdi-vr-program-2026":"https://www.musee-orsay.fr/fr/programme/agenda/dossiers/autour-de-une-statue-pour-la-liberte","bartholdi-vr-ticket-2026":"https://adherents-carte-blanche.musee-orsay.fr/une-statue-pour-la-liberte-expo-css5-museeorsay-pg51-ei1126255.html","bartholdi-liberty-ground":"https://www.musee-orsay.fr/fr/oeuvres/liberte-4813","peduzzi-paris-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/vertige-richard-peduzzi-orsay","navlet-paris-opera-2026":"https://www.musee-orsay.fr/fr/oeuvres/vue-generale-de-paris-prise-de-lobservatoire-en-ballon-9130","paris-capitale-2022":"https://www.musee-orsay.fr/fr/articles/nouvel-espace-paris-capitale-dune-nation-moderne-214273","billotte-asnieres-current-unexhibited":"https://www.musee-orsay.fr/en/artworks/paysage-neige-la-porte-dasnieres-100257","munier-opera-quarter":"https://www.musee-orsay.fr/fr/oeuvres/maquette-du-quartier-de-lopera-arretee-en-letat-en-1914-89448","orsay-architecture-collection":"https://www.musee-orsay.fr/fr/collections/architecture","denis-green-trees-room41-42-stale-translation":"https://www.musee-orsay.fr/en/artworks/paysage-aux-arbres-verts-110580","denis-green-trees-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/paysage-aux-arbres-verts-110580","orsay-architecture-archive":"https://www.musee-orsay.fr/sites/default/files/2024-06/Fonds_Archives_MO_Pr%C3%A9sentation_20240528_1.pdf","aulenti-cross-section-1982":"https://www.musee-orsay.fr/fr/oeuvres/amenagement-interieur-du-musee-dorsay-coupe-transversale-89351","falguiere-tarcisius-ground":"https://www.musee-orsay.fr/fr/oeuvres/tarcisius-martyr-chretien-16058","majorelle-waterlily-64":"https://www.musee-orsay.fr/fr/oeuvres/nenuphar-12088","galle-such-a-night-63":"https://www.musee-orsay.fr/fr/oeuvres/par-une-telle-nuit-1735","galle-dragonfly-cabinet-63":"https://www.musee-orsay.fr/fr/oeuvres/vitrine-aux-libellules-3337","guimard-stained-glass-64":"https://www.musee-orsay.fr/fr/oeuvres/vitrail-19235","lachenal-mistletoe-66":"https://www.musee-orsay.fr/fr/oeuvres/soucoupe-service-gui-121974","charpentier-dining-room-66":"https://www.musee-orsay.fr/fr/oeuvres/boiserie-de-salle-manger-19114","cassatt-current-temp-aval":"https://www.musee-orsay.fr/fr/oeuvres/mere-et-enfant-sur-fond-vert-18195","cassatt-banjo-temp-aval":"https://www.musee-orsay.fr/fr/oeuvres/jeune-fille-au-banjo-288802","cassatt-banjo-acquisition-2026":"https://www.musee-orsay.fr/fr/magazine/2026-10-05/acquisition-exceptionnelle-jeune-fille-au-banjo-de-mary-cassatt","cassatt-exhibition-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/mary-cassatt-lindependante","cassatt-exhibition-reading-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/mary-cassatt-lindependante","cassatt-tour-chauchard-2026":"https://www.musee-orsay.fr/fr/programme/agenda/visites-et-ateliers/visite-guidee-de-lexposition-mary-cassatt-lindependante","cassatt-aps-2025":"https://betterplace.info/files/2907887-dce.zip","chauchard-plan-2024":"https://betterplace.info/files/2907887-dce.zip","cassatt-gallery-review-2026":"https://www.arts-in-the-city.com/268741-exposition-mary-cassatt-sa-premiere-retrospective-au-musee-dorsay","flamant-monduit-69-2026":"https://www.musee-orsay.fr/fr/oeuvres/vue-interieure-des-ateliers-monduit-lors-de-la-realisation-de-la-liberte-eclairant-le-monde-112483","marville-vercingetorix-69-2026":"https://www.musee-orsay.fr/fr/oeuvres/le-vercingetorix-daime-millet-expose-au-salon-de-1865-78756","orsay-restauration":"https://www.musee-orsay.fr/fr/visite/restauration","musiam-cafe-interior":"https://musiam-paris.com/adresse/cafe-de-la-gare/","musiam-cafe-access-map":"https://musiam-paris.com/wp-content/uploads/2024/12/Stories-orsay_2023_plan_Plan3-1580x2808.jpg","campana-clock-photo-2016":"https://www.epmo-musees.fr/sites/default/files/2021-07/RAMO-2016.pdf","campana-clock-commons-2022":"https://commons.wikimedia.org/wiki/File:Main_Clock_face_in_the_Mus%C3%A9e_d%27Orsay.jpg","guillaumet-drawing-41-42-2026":"https://www.musee-orsay.fr/fr/oeuvres/paysage-avec-un-cavalier-sur-un-chemin-201058","guillaumet-silene-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-marche-de-silene-174229","salle-fetes-photo-2025":"https://www.epmo-musees.fr/sites/default/files/2025-06/Brochure-location.pdf","rental-brochure-floorplan-2025":"https://www.epmo-musees.fr/sites/default/files/2025-06/Brochure-location.pdf","salle-fetes-vacances-2026":"https://www.musee-orsay.fr/fr/programme/agenda/visites-et-ateliers/vacances-orsay-2026","salle-fetes-vacances-start-2026":"https://www.petitsmo.fr/gazette/joyeux-anniversaire-le-musee-dorsay-les-vacances-orsay-fetent-les-40-ans-du-musee","room58-dome-2023":"https://www.musee-orsay.fr/fr/programme/agenda/evenements/impromptus-choregraphiques-mourad-merzouki","holzer-jai-vu-2026":"https://www.musee-orsay.fr/en/program/whats-on/exhibitions/jenny-holzer-jai-vu","holzer-jai-vu-fr-2026":"https://www.musee-orsay.fr/fr/programme/agenda/expositions/jenny-holzer-jai-vu","holzer-jai-vu-es-2026":"https://www.musee-orsay.fr/es/programa/agenda/exposiciones/jenny-holzer-jai-vu","holzer-jai-vu-it-2026":"https://www.musee-orsay.fr/it/programma/agenda/mostre/jenny-holzer-jai-vu","holzer-onsite-room55-57-20261026":"https://www.pinkpink.space/2026/10/26/jenny-holzer-musee-dorsay-jai-vu-en/","holzer-eclaire-event-2026":"https://www.musee-orsay.fr/fr/programme/agenda/evenements/projections-lumineuses-jenny-holzer-eclaire","blanche-proust-room60-20261021":"https://www.musee-orsay.fr/fr/oeuvres/portrait-de-marcel-proust-25604","holzer-jai-vu-booklet-2026":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-10/Brochure%20Expo-Holzer_web_1.pdf","holzer-jai-vu-booklet-2026-current-link":"https://www.musee-orsay.fr/sites/default/files/exposition/booklet/2026-10/Brochure%20Expo-Holzer_web.pdf","holzer-press-go-together-2026":"https://presse-orsay-orangerie.epmo-musees.fr/jenny-holzerjai-vu/?lang=fra","holzer-press-kit-room55-57-20261019":"https://presse-orsay-orangerie.epmo-musees.fr/download/?n=DP-PK+Jenny+Holzer+J%27ai+vu+au+mus%C3%A9e+d%27Orsay.pdf&picid=34515","hervier-barricade-oil-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-barricade-juin-1848-266498","hervier-barricade-lithograph-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/la-barricade-266510","holzer-go-together-installation-photo-2026":"https://www.designboom.com/art/jenny-holzer-musee-dorsay-paris-monumental-light-projections-engraved-stone-exhibition-jai-vu/","couture-romans-central-aisle":"https://www.musee-orsay.fr/fr/oeuvres/romains-de-la-decadence-9493","van-gogh-letter-028-1874":"https://vangoghletters.org/vg/letters/let028/letter.html","holzer-installation-photo-2026":"https://www.musee-orsay.fr/fr/magazine/2026-10-21/jai-savoure-les-mots-jenny-holzer","holzer-text-credits-2026":"https://www.musee-orsay.fr/fr/magazine/2026-10-21/jai-savoure-les-mots-jenny-holzer","holzer-onsite-war-room-2026":"https://www.arts-in-the-city.com/273908-exposition-jenny-holzer-jai-vu-musee-orsay","rousseau-war-current-unexhibited-2026":"https://www.musee-orsay.fr/fr/oeuvres/la-guerre-8002","holzer-light-installation-contract-2026":"https://www.macellum.fr/marche/482754a53ce4a8661dfe9a12a038507be8b3a7ad-la-presente-consultation-s-inscrit-dans-cadre-travaux-amenagement-relatifs-la-realisation-une-installation-artistique-lumineuse-suspendue-dans-salles-55-58-59-7-musee-orsay-dans-cadre-l-exposition-j-ai-vu-jenny-holzer-presentee-au-public-20-octobre-2026-vernissage-18-octobre-au-21-fevrier-2027-ncette-uvre-art-sera-installee-en-septembre-2026-desinstallee-en-fevrier-mars-2027","holzer-fitout-drawing-index-2026":"https://betterplace.info/dce/3019919","holzer-fitout-dce-2026":"https://betterplace.info/files/3019919-dce.zip","edelfelt-pasteur-current-unexhibited":"https://www.musee-orsay.fr/fr/oeuvres/louis-pasteur-9170"},"zones":{"-1-cafe-gare":{"level":"-1","sourceIds":["guide-2026-summer","guide-2026-summer","guide-2025-winter-cafe-level","orsay-season-2024-cafe-minus-one","orsay-restauration","musiam-cafe-interior","musiam-cafe-access-map","orsay-accessibility","orsay-mobility-accessibility-214984"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"minus-one-level-in-2025-guide-current-entry-point-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"no-artwork-service-area","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":"2025 年冬季馆方导览文字明确把 Café de la Gare 列在 -1 层；运营方当前网页的馆图以大号 0 标出主平面，并用白箭头标示咖啡厅入口方向，2026 年夏季馆方图也在底层中轴附近画咖啡图标。这些图面符号可能只是在 0 层标出寻找下层咖啡厅的入口，不能证明咖啡厅地坪已变成 0 层，更不能据此断言两份资料真实冲突。现行餐饮页只称其在中殿下方；馆方另一行动障碍页确认咖啡厅与其他服务空间可达，却仍链接 2024 秋季旧图，没有把当季具体交通点与咖啡厅入口连续配准。Demo 暂按 -1 层保留示意楼梯；当季地坪、真实入口、楼梯形态与无障碍路线仍未核实。","activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":{"sourceId":"musiam-cafe-interior","checkedAt":"2026-10-24","imagePathDates":"2024-12","observed":"运营方页面的室内照片可见浅色铆钉钢梁、浅米色竖纹卡座、深绿椅、圆桌与柜台；照片拍摄日未知，不能证明 2026-10-24 家具数量、平面摆位或入口。"},"operatorMapEvidence":{"sourceId":"musiam-cafe-access-map","checkedAt":"2026-10-24","imagePathDates":"2024-12","observed":"运营方咖啡厅页的弹出馆图以大号 0 标示主平面，并以白箭头指向咖啡厅入口方向；附近画有轮椅电梯与通往 -1／-2 的交通符号。它是入口导引图，不是剖面或地坪标高图，无法仅凭图中 0 判定咖啡厅在 0 层，也没有可核的坡道或电梯落点连续路线。图片文件名含 2023，不能当作 2026 年现场测绘。"},"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"official-dining-page-day-unverified","accessSourceId":"orsay-restauration","demoGeometry":"operator-photo-feature-schematic"},"0-core-c":{"level":"0","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-C-symbol-near-ground-entry","spatialShapeNote":"2026 夏季导览图标出底层 C 交通点，但不提供前室亮窗的数量和位置；Demo 已移除此前重复的窗列，楼梯、电梯、门位仍为示意。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"not-verified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-door-stair-and-lift-landing"},"0-core-f":{"level":"0","sourceIds":["guide-2026-summer","orsay-accessibility","pavilion-circulation-2009","pavilion-circulation-2011","pavilion-renovation-oppic","tera-pavillon-signage-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-F-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-entrance":{"level":"0","sourceIds":["guide-2026-summer","renovation","entry-phasing-2025-plan","entrance-historic-stair-study","rodin-gates-axis-2022"],"checkedAt":"2026-10-27","checkedAtScope":"official-renovation-entry-policy-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":"馆方建筑教育资料描述从原接待区经宽楼梯下降至旧轨道层，说明改馆时设计的空间高差；该资料不证明 2026 年两处施工期入口各自仍沿这条楼梯进入。现行馆方施工公告只确认 Quai／Parvis 按票种分流及无障碍由 Parvis 进入，没有给出室内连续路径。Demo 因此暂不把历史接待区楼梯做成今天必走的连接；入口至中轴的路线仍为示意，待取得当季可配准的入口—楼梯—中轴资料。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":{"sourceId":"entry-phasing-2025-plan","officialPolicySourceId":"renovation","documentDate":"2025-11-19","plannedPhase":"2026-08--2026-11","note":"采购包的九页施工分期图在拟定的 2026 年 8–11 月阶段以色块区分 Montherlant／Parvis 施工区，并以箭头表示底层进出动线；它解释施工为何改变入口流线，但不是 2026 年 10 月的竣工或现场通道记录。当前 Quai／Parvis 按票种分流应以馆方现行施工通告为准；Demo 室内门位继续示意。"},"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"renovation-check-quarterly","accessSourceId":"renovation","demoGeometry":"schematic"},"0-aisle":{"level":"0","sourceIds":["guide-2026-summer","station-history","aulenti-cross-section-1982","orsay-open-senses-route-2025","govr-nave-scan","holzer-fitout-dce-2026"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-central-axis","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-with-room7-arch-source-cue"},"0-1":{"level":"0","sourceIds":["guide-2026-summer","ingres-source-1","ingres-venus-paphos-1"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 3、2、1 厅画在里尔侧同一连续展区带，2 与 1 之间未画完整隔墙；Demo 以侧向步行表示，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-2":{"level":"0","sourceIds":["guide-2026-summer","gerome-cockfight-2","tissot-faust-marguerite-2"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 3、2、1 厅画在里尔侧同一连续展区带，两侧均未画完整隔墙；Demo 可向左右相邻厅步行，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-3":{"level":"0","sourceIds":["guide-2026-summer","cabanel-venus-3","bouguereau-venus-3"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 3、2、1 厅画在里尔侧同一连续展区带，3 与 2 之间未画完整隔墙；Demo 以侧向步行表示，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-4":{"level":"0","sourceIds":["guide-2026-summer","daumier-republique-4","daumier-laundress-4","daumier-baillot-4","daumier-juste-milieu-series","daumier-historical-exhibition","hervier-barricade-oil-current-unexhibited"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 6、5、4 厅画在塞纳侧同一连续展区带，5 与 4 之间未画完整隔墙；Demo 以侧向步行表示，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":["hervier-barricade-oil-current-unexhibited"],"sourceConflictNote":"埃尔维耶《1848 年六月的街垒》油画的检索摘要曾标底层 4 厅；2026-10-27 打开的馆方逐件正文（2026-09-27 修改）明确写当前未在展厅展出。新闻配图也无厅号，不能据搜索摘要或配图把它补成 4 厅现场挂画。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"daumier-baillot-4","text":"馆方逐件页将杜米埃 1833 年彩绘生泥胸像《克洛德·巴约》明确标为底层 4 厅；组作页记录《中庸派名流》共 36 件，不能由此推断 36 件今天全部同厅展出。逐件页不提供巴约胸像的展柜、朝向或它与《共和国》《洗衣妇》的距离；Demo 第三处数字图像点仅用于比较立体讽刺与绘画。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-5":{"level":"0","sourceIds":["guide-2026-summer","millet-gleaners-5","millet-gleaners-5-no-cache","millet-angelus-5","breton-gleaners-recall-5","millet-shepherdess-5"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 6、5、4 厅画在塞纳侧同一连续展区带，两侧均未画完整隔墙；Demo 可向左右相邻厅步行，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"mixed-room-verified-status-conflicted-and-unexhibited-digital-reproductions","rejectedArtworkSourceIds":[],"sourceConflictNote":"2026-10-28 比较馆方《拾穗者》逐件页的公开抓取：普通 URL 当日抓取版显示‘目前未在展厅展出’，加 ?no_cache=1 的上周抓取版显示‘底层 5 厅’；两者都标最后修改 2026-10-19。抓取时间与访问参数都可能影响结果，不能据旧抓取确定当季仍在 5 厅。直连网站返回防护页，尚无可实时裁定的第三份现场资料。待馆方状态统一或取得可辨作品和厅号的当季现场照片。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"millet-shepherdess-5","text":"馆方现行《牧羊女与羊群》《晚祷》逐件页标底层 5 厅，但均无真实墙位；《牧羊女》来源记录还写明该画曾与《晚祷》在收藏者之间交换。布勒东《召回拾穗者》逐件页 2026-10-23 更新后标当前未展出；《拾穗者》普通抓取版也标未展出，较旧的无缓存参数抓取版仍标 5 厅，状态尚未统一。四处数字图像台的顺序、朝向和间距均非现场测绘。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-6":{"level":"0","sourceIds":["guide-2026-summer","courbet-wounded-6","courbet-source-6","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-jai-vu-booklet-2026"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图将 6、5、4 厅画在塞纳侧同一连续展区带，6 与 5 之间未画完整隔墙；Demo 以侧向步行表示，秋季临时隔断、准确边界与通行宽度未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"courbet-wounded-6","sourceIds":["courbet-wounded-6","courbet-source-6"],"text":"2026-10-28 复核馆方逐件页：《受伤的人》和《泉》均仍标底层 6 厅。来源只确认厅号，不确认同一面墙、作品朝向、挂画顺序或数字观看点间距。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-7":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","courbet-studio-7","courbet-burial-7","courbet-burial-restored-2026","holzer-light-installation-cctp-2026","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-jai-vu-booklet-2026","holzer-fitout-drawing-index-2026","holzer-fitout-dce-2026"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图沿塞纳侧从公众入口朝 F 一端先画临展 I，继而是 7 厅，再往前才到临展 II。7 厅与临展 I 的图示箭头支持相邻通行方向；实际门位、尺寸、秋季隔断及卡萨特展的完成布置未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"courbet-studio-7","sourceIds":["courbet-studio-7","courbet-burial-7"],"text":"2026-10-28 复核馆方逐件页：《画家的画室》和《奥尔南的葬礼》均仍标底层 7 厅。作品页与修复说明不能证明两幅巨画在厅内的相对墙位、参观动线或十月临展设施的现场位置。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-lille-1":{"level":"0","sourceIds":["guide-2026-summer","delacroix-maroc-lille1","hebert-malaria-lille1-2026","carpeaux-self-lille1-20261027","hebert-malaria-8a-2025-route","guide-2026-summer"],"checkedAt":"2026-10-30","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-continuous-Lille-side-circulation-virtual-segment-boundary-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-8a":{"level":"0","sourceIds":["guide-2026-summer","guide-2025-winter-8a","fromentin-nile-8a","hebert-malaria-8a-2025-route","hebert-malaria-lille1-2026","beato-camels-8a","beato-camels-unexhibited-20260913","greene-gizeh-sphinx-current-unexhibited","osbert-sphinx-current-unexhibited","lebel-vow-8a-2024","lebel-vow-unexhibited-en-20261002","youssef-nabil-8c-2026","works-faq"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-Lille-gallery-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"unlisted","themeCandidate":null,"historicalTheme":{"label":"埃贝尔与意大利风景","period":"2025 冬季导览图","sourceId":"guide-2025-winter-8a"},"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none-current-room-work-verified-historical-digital-guides","rejectedArtworkSourceIds":["greene-gizeh-sphinx-current-unexhibited","osbert-sphinx-current-unexhibited","lebel-vow-8a-2024","lebel-vow-unexhibited-en-20261002"],"sourceConflictNote":"馆方《尼罗河景》法英逐件页仍标底层 8a，但作品档案最后修改于 2026-06-04，且列入 5 月 19 日至 9 月 13 日、馆方明确定位 8c 的 Youssef Nabil 专题；旧 8a 字段不能证明专题结束后已回到 8a。贝阿托《一群骆驼》2026-05-28 旧快照曾标 8a，2026-09-13 修改的较新法文馆方页公开检索快照改标当前未展出；本轮直连网页受防护拦截，不能断定十月实时状态。两处数字图像台只供作品比较，不表示十月现场挂画；馆方 FAQ 提醒换位后网页厅号可能延迟更新。馆方 2025 年《气候》路线曾把埃贝尔《疟疾》列在 8a；这件原作较新的法英逐件页都只标里尔画廊 1，旧路线不能证明它仍在 8a。本厅当季主题和代表原作仍待核。 2026-11-11 逐件补核：勒贝尔《圣日尔马诺的许愿》英文馆方页成功读取，档案末次修改为 2026-10-02，明确写当前未展出；此前 2024 年的 8a 候选不能再作为当季位置依据。本次《尼罗河景》英文页仍标 8a、修改于 2026-06-04，尚无专题结束后的返厅记录；《一群骆驼》直开返回 403，只记录访问失败，不能据此判断作品状态。馆方 8a 同厅目录本次返回零结果，仅说明此次检索没有可用候选，不证明 8a 空置。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-8b":{"level":"0","sourceIds":["guide-2026-summer","orsay-orientalism-8b-2026","lecomte-ramses-lille-gallery-2026","nabil-ramses-orientalism-2026","fromentin-ezneh-8b-2026","fromentin-ezneh-unexhibited-en-2026","room8b-current-collection-list","moulignon-odalisque-current-unexhibited","redon-winged-drawing-current-unexhibited","puvis-dream-current-unexhibited","dinet-ramadan-current-unexhibited","dinet-love-fr-lille1-2026","dinet-love-en-unexhibited-2026","hebert-sleep-8b-deposit-2026","redon-flight-egypt-current-unexhibited","redon-buddha-current-unexhibited","redon-winged-oldman-8b-fr-2026","redon-winged-oldman-unexhibited-en-2025","redon-caliban-8b-fr-2026","redon-caliban-unexhibited-en-2026","youssef-nabil-8c-2026","mnr-gallery-10b","cezanne-self-mnr228-current-unexhibited","fromentin-ezneh-unexhibited-en-20261103"],"checkedAt":"2026-11-11","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-Lille-gallery-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"curator-article-2026","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none-current-single-work-location-conflict-digital-archive","rejectedArtworkSourceIds":["cezanne-self-mnr228-current-unexhibited","dinet-ramadan-current-unexhibited","redon-flight-egypt-current-unexhibited","redon-buddha-current-unexhibited","redon-winged-oldman-8b-fr-2026","redon-winged-oldman-unexhibited-en-2025","redon-caliban-8b-fr-2026","redon-caliban-unexhibited-en-2026","moulignon-odalisque-current-unexhibited","redon-winged-drawing-current-unexhibited","puvis-dream-current-unexhibited","dinet-love-fr-lille1-2026","dinet-love-en-unexhibited-2026","hebert-sleep-8b-deposit-2026","lecomte-ramses-lille-gallery-2026"],"sourceConflictNote":"馆方 8b 同厅目录于 2026-10-26 返回 11 件，但其中穆利尼翁《宫娥》、雷东《树下有翼人》素描及皮维·德·沙瓦讷《梦》的逐件页都明确标当前未展出；目录标签不能等于现场陈列。馆方 2026 年 5 月 MNR 专题页仍把塞尚《艺术家肖像》（MNR 228）列在底层 8b 厅；2026-10-07 更新的同一作品逐件页则写当前未展出。弗罗芒坦《埃斯纳的回忆》法文页最后修改 2026-09-09，仍标 8b；英文页最后修改 2026-10-14，仍标当前未展出，意大利文页也曾标未展出。2026-10-28 比较法英页的公开抓取快照，厅号冲突仍在；快照抓取日期不同，较晚的英文页面修改日期也不是当季墙照。迪内《斋月次日》及雷东《逃往埃及》《佛陀》逐件页均标当前未展出。2026-10-28 再查《逃往埃及》：搜索摘录显示旧 8b 厅号，打开同一馆方逐件页却显示当前未展出（档案末次修改 2026-10-02）；两次抓取的时间不同，不能用摘要推翻打开页，更不能视为实时现场证明。雷东《有翼的白须老人》法文页最后修改 2026-08-24，标 8b；旧英文页标未展出。馆方 Youssef Nabil 专题列该作，却定位于 8c 且于 2026-09-13 结束；不能据这一组日期不同的资料推断十月的 8b 原作位置。雷东《卡利班的睡眠》法文页最后修改 2026-08-19，仍标 8b；2026-10-19 更新的英文页明确写当前未展出，故也不能据法文厅号补画。迪内另一作《爱情的奴隶与明眸》搜索摘要曾标 8b，打开法文正文却标里尔画廊 1（2026-09-27 更新），英文正文标当前未展出（2026-09-13 更新）；不能用旧摘要定位。埃贝尔《圣婴耶稣的睡眠》法文页顶部标 8b（2026-05-17 更新），但同页藏地为巴黎埃贝尔博物馆，并记 1977 年寄存；页内地点冲突不能当作 8b 实物证据。馆方东方主义访谈虽并列里尔画廊与 8b 厅，并谈及《拉美西斯在后宫》，其逐件页仅标 Galerie Lille；不能由文章语境缩成 8b，亦不能指定里尔画廊 1／2 或墙位。 2026-11-11 复核：《埃斯纳的回忆》英文打开页末次修改已为 2026-11-03，仍标当前未展出；法文可读快照仍标 8b，重新获取页尾日期超时，不能声称法文也在本日更新。旧英文 10 月 14 日日期已被新记录取代，跨语言冲突和当季实际位置仍未裁决。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-8c":{"level":"0","sourceIds":["guide-2026-summer","echos-invisible-8c-exhibition","harrison-solitude-8c-2026","vallotton-dinner-8c-2026","claudel-implorante-8c-2026","le-gray-8c-exhibition","le-gray-brick-1979-unexhibited","le-gray-brick-1985-variant"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-Lille-gallery-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"current-exhibition","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"exhibition-room-and-unexhibited-archive-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"exhibition-through-2027-01-03","accessSourceId":"echos-invisible-8c-exhibition","demoGeometry":"schematic"},"0-lille-2":{"level":"0","sourceIds":["guide-2026-summer","gerome-jerusalem-lille2","guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-continuous-Lille-side-circulation-virtual-segment-boundary-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-9":{"level":"0","sourceIds":["guide-2026-summer","bonnat-pasca-9","orsay-zola-painters-route","amaury-duval-loynes-9","sargent-pailleron-9","sargent-pailleron-curator","room9-current-collection-list","carpeaux-anna-bust-9"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-outer-side-near-Lille-1-2-boundary-door-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-display-positions-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-9bis":{"level":"0","sourceIds":["guide-2026-summer","carpeaux-ugolin-9bis","carpeaux-exhibition-2014","carpeaux-anna-mask-9bis"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-nave-side-alcove-next-to-stair-opening-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-10a":{"level":"0","sourceIds":["guide-2026-summer","cabaillot-salon-1874-room10","morisot-cradle-1872-room10"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-outer-side-door-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-10-range-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-10b":{"level":"0","sourceIds":["guide-2026-summer","mnr-room-10b","mnr-room-photo-2026","mnr-gallery-10b","mnr-mountain-work","mnr-mountain-reverse-2026","stevens-honfleur-mnr-2026","rodin-eternel-printemps-mnr-2026","mnr-sainte-victoire-work","mnr-sainte-victoire-reverse-2026","renoir-julia-daudet-mnr","puvis-history-mnr"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-outer-side-door-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"exhibition-selection-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":["L'Histoire","La Vigilance","Le Recueillement","La Montagne Sainte-Victoire","Paysage de montagnes","Prairie","Tête de femme","Madame Alphonse Daudet","Éternel printemps","Le Bal","Frère et soeur devant la mer à Honfleur","Normandes étendant du linge sur une plage","Bord de rivière"],"may2026OpeningInventoryDate":"2026-05-06","may2026InventoryScope":"Museum gallery records thirteen works at opening; not proof of October's rotating hang or wall coordinates.","futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2026-may-museum-photo-inspired-purple-wall-and-suspended-double-sided-frame-positions-schematic"},"0-11":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","cezanne-kettle-11","cezanne-rouvel-room11-2026","mnr-gallery-10b"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-between-Lille-2-and-nave-nave-aperture-drawn-door-coordinates-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-12":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","manet-balcony-12","tissot-two-sisters-12"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-between-Lille-2-and-nave-nave-aperture-drawn-door-coordinates-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-13":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","degas-family-13","degas-valernes-room13-2026","mnr-gallery-10b"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-between-Lille-2-and-nave-nave-aperture-drawn-door-coordinates-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-14":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","manet-zola-14","orsay-zola-painters-route","manet-olympia-14","orsay-black-model-olympia-2019"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-between-Seine-2-and-nave-both-side-apertures-door-coordinates-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-18":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","morisot-butterflies-18","manet-dejeuner-18","orsay-manet-dejeuner-victorine-2025","manet-morisot-fan-18"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-between-Seine-2-and-nave-both-side-apertures-door-coordinates-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-seine-1":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","weigele-chauchard-seine","corot-catalpa-seine","dupre-oak-seine","millet-shepherdess-seine","rousseau-storm-pond-seine","diaz-woodland-road-seine"],"checkedAt":"2026-11-09","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-gallery-segment-order-7-area-intervening-direct-crossing-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-seine-2":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","carolus-glove-seine"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-gallery-segment-order-7-area-intervening-direct-crossing-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-paris":{"level":"0","sourceIds":["guide-2026-summer","peduzzi-paris-2026","navlet-paris-opera-2026","paris-capitale-2022","orsay-climate-route-2025","billotte-asnieres-current-unexhibited","munier-opera-quarter","orsay-architecture-collection","orsay-architecture-archive"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图把 PARIS 标在底层中轴大厅尽端的连续红色空间内，未画出隔开中央通道的墙或门。Demo 的 0-aisle→0-paris 是场景分段，不是另设入口；两件模型和俯瞰体验有馆方当季展页支持；纳夫莱《巴黎全景》2026-10-04 更新的逐件页标底层歌剧院区。具体墙面、展柜、视角与转换坐标仍为示意。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-area-confirmed-digital-only-no-wall-position","rejectedArtworkSourceIds":["billotte-asnieres-current-unexhibited"],"sourceConflictNote":"馆方 2022 年巴黎展区文章以纳夫莱《巴黎全景》为主题轴，2025 年气候路线又把该画和比洛特《阿涅尔门外雪景》列在 Salles Paris。2026-10-27 重新打开逐件页：纳夫莱法文页最后修改 2026-10-04，明确标“底层，歌剧院区”，支持区域级数字导览，但不提供具体墙位；比洛特英文逐件页明确标当前未展出，不能沿用 2025 年路线把它画到当前墙上。两种作品不能混成同一档当季陈列证据。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"exhibition-through-2027-01-17","accessSourceId":"peduzzi-paris-2026","demoGeometry":"2026-guide-open-nave-end-continuation-two-documented-models-one-room-area-confirmed-painting-with-schematic-pixel-positions"},"0-sculpture":{"level":"0","sourceIds":["guide-2026-summer","falguiere-tarcisius-ground","bartholdi-liberty-ground","couture-romans-central-aisle","holzer-jai-vu-booklet-2026","holzer-press-go-together-2026","orsay-open-senses-route-2025","govr-nave-scan","google-arts-orsay-tour"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"nave-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"0-temp-i":{"level":"0","sourceIds":["guide-2026-summer","guide-2026-summer","holzer-light-installation-cctp-2026","cassatt-current-temp-aval","cassatt-banjo-temp-aval","cassatt-banjo-acquisition-2026","cassatt-exhibition-2026","cassatt-exhibition-reading-2026","cassatt-tour-chauchard-2026","cassatt-aps-2025","chauchard-plan-2024","cassatt-gallery-review-2026"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图从公众入口朝 F 一端依次画临展 I、7 厅、临展 II，且在临展 I 面向塞纳画廊 1 的较近端、靠 7 厅的远端各画出通行箭头。Demo 把进入 7 厅的接点移至临展 I 场景远端以保留步行顺序；图没有给真实门洞坐标或展厅长度比例。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"exhibition-area-inferred-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-entry-arrow-cassatt-aval-cross-source-inference","accessSourceId":"guide-2026-summer","demoGeometry":"2025-aps-inspired-continuous-walk-design-not-as-built"},"0-temp-ii":{"level":"0","sourceIds":["guide-2026-summer","bartholdi-vr-program-2026","bartholdi-vr-ticket-2026"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"ticketed-vr-context-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-entry-arrow-bartholdi-amont-complement-inference-ticketed","accessSourceId":"guide-2026-summer","demoGeometry":"schematic-entry-and-room"},"2-core-c":{"level":"2","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-C-symbol-near-middle-50-bridge","spatialShapeNote":"2026 夏季导览图标出中层 C 交通点，但不提供前室亮窗的数量和位置；Demo 已移除此前重复的窗列，楼梯、电梯、门位仍为示意。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"not-verified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-door-stair-and-lift-landing"},"2-core-f":{"level":"2","sourceIds":["guide-2026-summer","orsay-accessibility","pavilion-circulation-2009","pavilion-circulation-2011","pavilion-renovation-oppic","tera-pavillon-signage-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-F-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-pavilion-amont":{"level":"2","sourceIds":["guide-2026-summer","guide-2026-summer","pavilion-renovation-oppic","pavilion-circulation-2011","rousseau-snake-charmer-pavilion-middle","rousseau-2016-exhibition","vuillard-claude-bernheim-pavilion-middle","denis-dove-screen-right-pavilion-middle"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-separate-yellow-middle-Pavillon-block-by-F-core-boundary-and-entry-unmeasured","spatialShapeNote":"2026 夏季馆方图将黄色 Pavillon Amont 中层区域单独画在 F 核旁，与蓝色 61–66 厅组分色；馆方建筑资料确认该馆翼有中层展陈及 F 楼梯、电梯。馆方 2011 年年报 PDF 第 19 页的建成照片显示本区二层陈列有红墙、深紫墙与家具平台，Demo 仅提取这三项历史空间意象，不能据此称 2026 年仍保持同样颜色或家具摆位。Demo 自 F 核进入本区的门和三处数字学习点均为路线示意；图不能证明真实入口坐标、墙面数量或通向 61–66 厅的直接门，因此未另开跨区捷径。德尼《鸽子屏风》右侧面板的现行逐件页仅确认中层展区，2026-09-07 为该页最后修改日，未公开具体墙位。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"pavilion-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"guide-block-separated-schematic-entry-with-2011-photo-palette-motif"},"2-tower-t":{"level":"2","sourceIds":["guide-2026-summer","guide-tower-architecture","station-history","orsay-visitor-route-study-2007"],"checkedAt":"2026-10-21","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-T-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"building-history-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-T-stair-threshold-and-room"},"2-50":{"level":"2","sourceIds":["guide-2026-summer","climate-route-50-2025","daniel-dupuis-expo-1889-passerelle","yencesse-violet-1900-passerelle","medal-bridge-cases-2023"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"bridge-level-digital-only-display-case-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"bridge-crossing-and-cases-source-described-schematic"},"2-51":{"level":"2","sourceIds":["guide-2026-summer","fritel-poesie-51","fritel-apollo-51","salle-fetes-photo-2025","govr-salle-fetes-scan","rental-brochure-floorplan-2025","salle-fetes-vacances-2026","salle-fetes-vacances-start-2026"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-and-2025-rental-plan-room-location-door-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"fixed-ceiling-work-image-position-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":"2026-11-12单件复核《诗歌》：同一馆方URL初次返回两个月前抓取的51厅位置，随后当日重取正文写当前未展出，作品档案末次修改2026-11-02；题名仍指旧酒店节庆大厅西北侧梯形墙饰，媒材仍为画布贴附灰泥的壁画。目录展出状态与历史建筑归属回答不同问题。现有资料不能判断当日是否遮挡、封闭、数据变动或实物拆移，不据此删除固定建筑装饰或宣称原作已搬走。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"fritel-poesie-51","text":"2026-11-12单件复核《诗歌》：同一馆方URL初次返回两个月前抓取的51厅位置，随后当日重取正文写当前未展出，作品档案末次修改2026-11-02；题名仍指旧酒店节庆大厅西北侧梯形墙饰，媒材仍为画布贴附灰泥的壁画。目录展出状态与历史建筑归属回答不同问题。现有资料不能判断当日是否遮挡、封闭、数据变动或实物拆移，不据此删除固定建筑装饰或宣称原作已搬走。 《阿波罗的战车》及本厅其他作品未随此次单件补核刷新状态；游戏数字点方位与真实墙面没有配准。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"program-through-2026-11-01","accessSourceId":"salle-fetes-vacances-2026","demoGeometry":"photo-informed-schematic"},"2-core-d":{"level":"2","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-D-lift-symbol-in-service-zone-near-51-and-restaurant","spatialShapeNote":"馆方图只支持 D 交通标记与 51 厅、餐厅的相对位置，不支持一排等距顶部亮窗；Demo 已移除该窗列，餐厅前室与门位待核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-shared-service-area-route-and-lift"},"2-restaurant":{"level":"2","sourceIds":["guide-2026-summer","guide-2026-summer","orsay-restauration","rental-brochure-floorplan-2025"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-and-2025-rental-plan-restaurant-beside-D-service-area-door-unverified","spatialShapeNote":"馆方 2025 年租赁手册第 21 页将餐厅标为旧酒店端一条独立的长形空间，节庆大厅位于另一侧；2026 夏季游客图把 D 电梯标在两者附近的灰色交通带。两图支持相对位置，不足以确认餐厅门洞、是否由 D 前室直接供普通访客进入或今天的内部布置。Demo 的 D→餐厅连接仅为学习路线示意，赴馆须依现场指引。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"no-artwork-service-area","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"official-dining-page-day-unverified","accessSourceId":"orsay-restauration","demoGeometry":"source-themed-schematic"},"2-55":{"level":"2","sourceIds":["guide-2026-summer","cormon-cain-room55-20261019","cormon-cain-room55-en-20261019","cabet-1871-room55-fr-20261024","cabet-1871-room55-en-20261018","cormon-55-2026","dalou-prone-room55-en-20261018","dalou-prone-fr-unexhibited-20260618","cormon-forge-room55-archive","cormon-forge-current-unexhibited","bashkirtseff-meeting-room55-archive","bashkirtseff-meeting-room58-event-2026","bashkirtseff-meeting-room57-20261019","detaille-dream-room55-archive","detaille-dream-current-unexhibited","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-press-go-together-2026","holzer-press-kit-room55-57-20261019","hervier-barricade-oil-current-unexhibited","hervier-barricade-lithograph-current-unexhibited","holzer-onsite-war-room-2026","holzer-onsite-room55-57-20261026","rousseau-war-current-unexhibited-2026","holzer-fitout-dce-2026","guide-2026-summer","cormon-cain-room55-fr-20261105","cormon-cain-room55-en-20261105","cabet-1871-room55-fr-20261102","cabet-1871-room55-en-20261102"],"checkedAt":"2026-11-11","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图中 55 与 58 厅之间的隔墙在内侧留有通行缺口；Demo 可从 55 厅向右步行至 58 厅。缺口坐标、宽度及秋季《J’AI VU》布展后的通行状态未核。","shopReference":null,"themeConfidence":"official-press-kit-room55-theme-identified-pre-opening","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":["cormon-forge-current-unexhibited","bashkirtseff-meeting-room57-20261019","detaille-dream-current-unexhibited"],"sourceConflictNote":"2026-11-11 复核：科尔蒙《该隐》法英逐件页均标中层 55 厅，末次修改 2026-11-05；卡贝《一八七一年》法英逐件页同标 55 厅，末次修改 2026-11-02。这两条已晚于《J’AI VU》10 月 20 日开幕，因此“只有开幕前记录”的判断已被更新。它们提供开幕后馆方目录厅号，不是现场照片；开幕后原作位置和底座未核实的剩余范围是具体墙面、底座坐标、朝向与当天在场，完整画单仍未取得。馆方 2026 年 3 月访谈及 10 月 19 日《该隐》记录仅保留为历史依据。馆方 10 月 19 日新闻资料包第 22 页直接指名 55 厅安排八幅大幅遮盖画，确认战争主题和展前数量，但没有八幅逐件题名或墙位。新闻资料中的埃尔维耶《1848 年六月的街垒》配图没有厅号；旧查油画逐件页标未展出，不能作为本厅原作。卢梭《战争》旧逐件页未展出与开幕后独立目击之间仍有冲突，不能凭报道推定墙位。达卢《俯卧的人》英文页本次仍标 55 厅、修改于 2026-10-18；法文页本次超时，旧查2026-06-18版本标未展出，跨语言冲突和开幕后展位继续待核。《一个集会》旧 55／58 厅活动资料不能替代现行 57 厅线索。场景仅显示非现场数字图像学习点。","postOpeningRoomWork":{"sourceId":"cormon-cain-room55-fr-20261105","pageModifiedAt":"2026-11-05","checkedAt":"2026-11-11","scope":"official-post-opening-catalogue-room-55-both-FR-and-EN; selected-work-only; exact-wall-complete-hang-and-day-of-visit-unverified"},"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":{"sourceId":"holzer-onsite-room55-57-20261026","publishedAt":"2026-10-26","author":"Michaela Slobodová","scope":"reporter-identified-room-55-not-room-number-visible-in-photo","text":"作者现场报道明确写奥赛将 55 厅重挂为战争主题，并列卢梭《战争》、德塔耶《梦》和埃尔维耶《1848 年六月的街垒》；随文自摄照片可辨《战争》与 LED、遮盖绘画同框，但照片里看不到 55 厅门牌。它是开幕后独立目击证据，支持战争画与遮盖画同场关系；馆方新闻资料包另证实 55 厅的展前画组安排，但报道照片没有厅牌，尚不能替代开幕后逐件清单或给出各作品墙位。"},"pressKitRoomProgram":{"sourceId":"holzer-press-kit-room55-57-20261019","pdfPage":22,"pdfCreatedAt":"2026-10-19","checkedAt":"2026-10-28","largeRedactionPaintings":8,"mappingNote":"馆方展览新闻资料包直接指名 55 厅历史画展室安排八幅大幅遮盖画；它确认计划中的厅号与数量，不给逐件题名、墙位或开幕后每天的在场状态。"},"postOpeningArtworkRechecks":[{"workTitle":"科尔蒙《该隐》","workSourceId":"cormon-cain-room55-20261019","pageModifiedAt":"2026-10-19","programId":"holzerJaiVu","reason":"馆方法英逐件页在《J’AI VU》开幕前一日标 55 厅；需核实开幕后原作是否仍在本厅及墙位。","resolvedAt":"2026-11-11","resolvedSourceId":"cormon-cain-room55-fr-20261105","verifiedPageModifiedAt":"2026-11-05","resolutionNote":"法英逐件页均在开幕后更新并标55厅；仅关闭目录厅号复核，真实墙位、完整画单与当天在场仍待核。"},{"workTitle":"达卢《俯卧的人》","workSourceId":"dalou-prone-room55-en-20261018","pageModifiedAt":"2026-10-18","programId":"holzerJaiVu","reason":"作品页在《J’AI VU》开幕前标 55 厅；需核实开幕后原作是否仍在本厅及展柜位置。"},{"workTitle":"卡贝《一八七一年》","workSourceId":"cabet-1871-room55-en-20261018","pageModifiedAt":"2026-10-18","programId":"holzerJaiVu","reason":"作品页在《J’AI VU》开幕前标 55 厅；需核实开幕后原作是否仍在本厅及底座位置。","resolvedAt":"2026-11-11","resolvedSourceId":"cabet-1871-room55-fr-20261102","verifiedPageModifiedAt":"2026-11-02","resolutionNote":"法英逐件页均在开幕后更新并标55厅；仅关闭目录厅号复核，真实底座、朝向与当天在场仍待核。"}],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-with-nonphysical-archive-image-stand"},"2-56":{"level":"2","sourceIds":["guide-2026-summer","hoetger-56","dalou-chatiments-56","dalou-forgeron-56","orsay-climate-route-2025","meunier-glebe-current-unexhibited","granet-mirabeau-current-unexhibited","holzer-jai-vu-fr-2026"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"summer-label-autumn-unverified","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":["granet-mirabeau-current-unexhibited"],"sourceConflictNote":"馆方 2025 年《气候》路线图曾把默尼耶《土地》标为 56 与 57 厅之间；2026-10-24 核看的馆方逐件页明确标注目前未展出。页面语言版本与搜索缓存显示的最后修改日期不一致，故只引用可核实的展出状态。这是历史过渡空间线索，不是当季陈列或真实门位证据。馆方《铁匠》逐件页标 56 厅，但档案末次修改于 2026-06-18，早于 10 月 20 日《J’AI VU》开幕；新增图像点仅供比较，不证明秋季仍在本厅。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-57":{"level":"2","sourceIds":["guide-2026-summer","bashkirtseff-meeting-room57-20261019","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-jai-vu-es-2026","holzer-jai-vu-it-2026","devambez-charge-current-unexhibited","moreau-jason-stale-room57-italian","moreau-jason-room59-2026","homer-summer-night-room57-2025","harrison-solitude-room57-2025","harrison-solitude-8c-2026","echos-invisible-8c-exhibition","homer-summer-night-current-unexhibited","orsay-climate-route-2025","meunier-glebe-current-unexhibited","north-american-room57-2025","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-text-credits-2026","holzer-installation-photo-2026","holzer-onsite-room55-57-20261026","holzer-press-kit-room55-57-20261019","holzer-fitout-drawing-index-2026","holzer-fitout-dce-2026","bashkirtseff-meeting-en-commentary-20261104"],"checkedAt":"2026-11-11","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"official-press-kit-room57-paintings-identified-pre-opening","themeCandidate":null,"historicalTheme":{"label":"北美绘画","period":"2025 年馆方专题文章","sourceId":"north-american-room57-2025"},"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"pre-opening-room-record-plus-program-context-digital-only","rejectedArtworkSourceIds":["devambez-charge-current-unexhibited","moreau-jason-stale-room57-italian","homer-summer-night-current-unexhibited","harrison-solitude-8c-2026"],"sourceConflictNote":"2025 年馆方活动曾把霍默《夏夜》和哈里森《孤独》定位在 57 厅；霍默较新逐件页标未展出，哈里森则列入 2026 年底层 8c 厅当季专题。2025 年《气候》路线图把默尼耶《土地》标为 56 与 57 厅之间，2026-10-24 核看的逐件页则明确写目前未展出；各语言版本与搜索缓存的页面修改日期不一致，不能据此推断移走的确切日期。意大利语《伊阿宋》作品页仍写 57 厅，但 2026-10-21 更新的法文逐件页现标 59 厅；法文页较新，因此不能把旧语言版本的 57 厅当作本季挂位。仅凭法文《J’AI VU》展页时，塞纳侧独立展室一度只能在外排 56／57／60 厅及未编号空间中列候选；馆方折页本身没有厅号；馆方 10 月 19 日新闻资料包第 22–23 页则直接写 57 厅有两幅大画和三十四幅小幅金属箔遮盖画。它不能确定逐件题名与墙位，也早于 10 月 20 日开幕；10 月 26 日独立现场报道的 57 厅指认另列于下方。10 月 28 日重开巴什基尔采夫《一个集会》馆方法英逐件页，二者现均标中层 57 厅，作品档案最后修改于 10 月 19 日，较旧的“当前未展出”记录已过期；该厅号仍早于《J’AI VU》开幕，不能据此断言开幕后原作墙位或与霍尔泽装置同场。 2026-11-11 补核：英文逐件页可读正文仍标 57 厅，策展短文显示 2026-11-04 更新；本次再次获取档案末次修改字段及法文正文均超时，不能把短文更新当作位置字段更新。10 月 19 日档案日期是前次核验记录，展后目录与现场挂位复核仍待完成。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":{"sourceId":"holzer-onsite-room55-57-20261026","publishedAt":"2026-10-26","author":"Michaela Slobodová","scope":"reporter-caption-identifies-room-57-no-room-number-visible-in-photo","text":"作者现场报道及自摄照片图注明确称 57 厅陈列霍尔泽 34 幅较小的金属箔绘画，并提及《Teaching Robots》前的刻字石凳。照片图注有厅号，画面未拍到厅牌；馆方 10 月 19 日新闻资料包已独立指名 57 厅的画组，但报道仍只可作为开幕后独立目击，不能当成逐件画单、展柜或墙面坐标。"},"pressKitRoomProgram":{"sourceId":"holzer-press-kit-room55-57-20261019","pdfPages":[22,23],"pdfCreatedAt":"2026-10-19","checkedAt":"2026-10-28","largeRedactionPaintings":2,"smallMetallicRedactionPaintings":34,"mappingNote":"馆方展览新闻资料包直接指名 57 厅两幅大幅与三十四幅小幅金属箔遮盖画，提供题材范围但未逐一配对题名；资料包生成于开幕前一日，具体墙位与开幕后每天的状态未核。"},"postOpeningArtworkRechecks":[{"workTitle":"巴什基尔采夫《一个集会》","workSourceId":"bashkirtseff-meeting-room57-20261019","pageModifiedAt":"2026-10-19","programId":"holzerJaiVu","reason":"法英馆方逐件页现在都标 57 厅，但档案修改于 10 月 20 日《J’AI VU》开幕前；开幕后是否仍在本厅、具体墙位均待核。"}],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"source-described-arch-schematic-with-nonphysical-archive-image-stand"},"2-58":{"level":"2","sourceIds":["guide-2026-summer","bastien-lepage-les-foins-room58-2026","edelfelt-current-unexhibited","hawkins-orphans-current-unexhibited","walden-cardiff-current-unexhibited","gervex-operation-current-unexhibited","brate-art-friends-current-unexhibited","bashkirtseff-meeting-room57-20261019","geoffroy-hospital-current-unexhibited","geoffroy-resigned-current-unexhibited","dupre-white-cow-current-unexhibited","lhermitte-harvest-pay-current-unexhibited","orsay-naturalism-education","brate-art-friends-stale-room-article","brate-art-friends-room58-event-2026","bashkirtseff-meeting-room58-event-2026","bashkirtseff-meeting-room57-20261019","room58-dome-2023","orsay-40th-anniversary-2026","pompon-white-bear-terrace","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-fitout-dce-2026","guide-2026-summer"],"checkedAt":"2026-10-22","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图中 58 厅两侧隔墙的内侧各留通行缺口，分别通往 55 与 59 厅；Demo 的左右开口仅表达相邻关系。缺口坐标、宽度及秋季布展后的通行状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":["edelfelt-current-unexhibited","hawkins-orphans-current-unexhibited","walden-cardiff-current-unexhibited","gervex-operation-current-unexhibited","brate-art-friends-current-unexhibited","bashkirtseff-meeting-room57-20261019","geoffroy-hospital-current-unexhibited","geoffroy-resigned-current-unexhibited","dupre-white-cow-current-unexhibited","lhermitte-harvest-pay-current-unexhibited"],"sourceConflictNote":"2026-10-22 打开的馆方《收割干草》英文作品页标注中层 58 厅，页面最后修改于 2026-10-19；搜索摘要曾显示旧的未展出状态，本次以打开的作品页为准，仍不推断具体墙位或当日可见性。馆方 2026-02-19 活动安排把《艺术之友》与《一个集会》列在 58 厅；前者较新逐件页标未展出，后者法英逐件页现标 57 厅且最后修改于 10 月 19 日。不能把 2 月的 58 厅位置延用到 10 月，57 厅记录也早于 10 月 20 日霍尔泽展览开幕。旧路线及外语作品页仍把《孤儿们》《海边礼拜》《加的夫码头》写在 58 厅；较新逐件页均标未展出。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":{"date":"2026-12-05","through":"2026-12-06","activitySourceId":"orsay-40th-anniversary-2026","workSourceId":"pompon-white-bear-terrace","note":"馆方周年活动将“蓬蓬动物雕塑”互动列在 58 厅，并配《白熊》图像；2026-10-19 核对的《白熊》作品页仍定位在中层 1880–1910 雕塑平台。活动场地不能当作原作现时位置，也不能据此推断 12 月会搬入 58 厅。"},"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[{"workTitle":"巴斯蒂安－勒帕热《收割干草》","workSourceId":"bastien-lepage-les-foins-room58-2026","pageModifiedAt":"2026-10-19","programId":"holzerJaiVu","reason":"作品页虽标 58 厅，但最后修改早于 2026-10-20 展览开幕；需核实开幕后原作是否仍在该厅，不能据此推断画位。"}],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"source-described-feature-schematic-with-nonphysical-room-verified-image-stand"},"2-59":{"level":"2","sourceIds":["guide-2026-summer","bartholome-crying-girl-59","delville-plato-current-unexhibited","moreau-jason-room59-2026","moreau-jason-stale-room57-italian","stokes-girl-death-current-unexhibited","holzer-jai-vu-fr-2026","holzer-fitout-dce-2026","guide-2026-summer"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方导览图中 58 与 59 厅之间的隔墙在内侧留有通行缺口；Demo 可从 59 厅向左步行回 58 厅。缺口坐标、宽度及秋季《J’AI VU》布展后的通行状态未核。","shopReference":null,"themeConfidence":"summer-label-autumn-unverified","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":["delville-plato-current-unexhibited"],"sourceConflictNote":"德尔维尔《柏拉图的学校》的馆方西语页面搜索摘要仍出现 59 厅；打开同一页面，作品位置正文写目前未展出，档案最后修改于 2026-10-05。莫罗《伊阿宋》的法文逐件页于 2026-10-21 更新并现标中层 59 厅；英文页 8 月 31 日、西语页 10 月 13 日仍写未展出，意大利语页保留旧 57 厅。以较新的法文页记录 59 厅馆方目录位置，但不推断作品具体墙位或当日现场可见性。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-60":{"level":"2","sourceIds":["guide-2026-summer","blanche-proust-room60-20261021","holzer-jai-vu-2026","holzer-jai-vu-fr-2026","holzer-jai-vu-es-2026","holzer-jai-vu-it-2026","holzer-press-kit-room55-57-20261019","holzer-text-credits-2026","holzer-installation-photo-2026","courtois-gautreau-room60-2025","courtois-gautreau-current-unexhibited","orsay-climate-route-2025","edelfelt-pasteur-current-unexhibited"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"current-exhibition-venue-room-theme-unverified","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-image-stand-wall-unverified","rejectedArtworkSourceIds":["courtois-gautreau-current-unexhibited","edelfelt-pasteur-current-unexhibited"],"sourceConflictNote":"馆方 2025 年「100 件作品讲述气候」路线图把埃德费尔特《路易·巴斯德》列在中层 60 厅。馆方 2025-12-15 发表、2026-06-25 更新的文章仍将库尔图瓦《戈特罗夫人》列在 60 厅，但该作品 2026-07-23 更新的逐件档案写目前未展出；《路易·巴斯德》的较新档案也写未展出。文章的 6 月更新不能覆盖 7 月作品状态，更不能证明 10 月现场。2026 秋季《J’AI VU》英文展页列 60 厅，法文正文还提到塞纳侧独立展室；仅凭该展页，60 与 57 一度都是游客图上的靠河候选；馆方 10 月 19 日新闻资料包随后直接指名 57 厅有金属箔遮盖画组，不能再把画组无差别放在 60 厅。馆方 2026-10-21 现场照片拍到 LED 与拱顶，但未给厅号；Demo 只在整展导览中展示，不能据此定位 60 厅。10 月 28 日核对馆方《马塞尔·普鲁斯特肖像》法英逐件页，两者均标中层 60 厅，页面于 10 月 21 日（《J’AI VU》开幕后）修改。可将该作作为本厅有馆方当季厅号的数字观赏点；馆方未给具体墙位或当日现场照片，也不能由此推定霍尔泽装置与肖像相邻。旧路线中的巴斯德与戈特罗夫人仍按较新未展出记录排除；新闻资料包已给 57 厅画组的展前厅号；独立展室的实际入口、隔断和逐墙画位仍待核。","postOpeningRoomWork":{"sourceId":"blanche-proust-room60-20261021","pageModifiedAt":"2026-10-21","checkedAt":"2026-10-28","scope":"official-current-catalogue-room-60-both-FR-and-EN; exact-wall-and-day-of-visit-unverified"},"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-with-nonphysical-room-verified-image-stand"},"2-61":{"level":"2","sourceIds":["guide-2026-summer","van-de-velde-chair-61","horta-aubecq-ensemble-61","danethan-aquarelles-current-61","danethan-aquarelles-room69-2025","art-nouveau-rooms-2024-rehang"],"checkedAt":"2026-10-21","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-inner-row-adjacent-to-terrace-and-62-door-coordinates-unverified","spatialShapeNote":"2026 夏季馆方图中，61 厅在雕塑平台内侧一排、靠 55–60 厅方向的端部，与外排 62 厅成组；沿平台朝 F 核走依次经过 64／63、65／66。图示隔墙缺口不能证明秋季现场门位、宽度或开放状态。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":"馆方 2025 年策展文章将达内唐《水彩画》置于 69 厅并描述当时的墙面构图；现行逐件档案（2026-08-25 修改）改标中层 61 厅。Demo 采用较新的厅号，只把 2025 年 69 厅墙位作为历史陈列示例，不沿用到当前 61 厅。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"source-described-feature-schematic"},"2-62":{"level":"2","sourceIds":["guide-2026-summer","bugatti-panther-62","pompon-smooth-forms","pompon-duck-62","art-nouveau-rooms-2024-rehang"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-outer-row-behind-61-access-through-inner-row-unverified","spatialShapeNote":"2026 夏季馆方图把 62 厅画在 61 厅外排，同属靠 55–60 厅方向的端部；61／62 之间画有不封闭的隔墙。Demo 的跨厅走法按图示意，缺口坐标与秋季布展待核。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2024-rehang-display-features-schematic"},"2-63":{"level":"2","sourceIds":["guide-2026-summer","galle-such-a-night-63","galle-dragonfly-cabinet-63","art-nouveau-rooms-2024-rehang"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-outer-row-behind-64-access-through-inner-row-unverified","spatialShapeNote":"2026 夏季馆方图把 63 厅画在 64 厅外排，位于 61／62 与 65／66 两组之间；两厅之间的隔墙未画成全封闭。Demo 只复现相邻关系，不把开口尺寸或秋季通行状态当作已证实。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2024-rehang-display-features-schematic"},"2-64":{"level":"2","sourceIds":["guide-2026-summer","majorelle-waterlily-64","guimard-stained-glass-64","art-nouveau-rooms-2024-rehang"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-inner-row-adjacent-to-terrace-and-63-door-coordinates-unverified","spatialShapeNote":"2026 夏季馆方图把 64 厅画在雕塑平台内侧，与外排 63 厅成组；沿平台从 F 核走，它处在 65／66 之后、61／62 之前。图示缺口只支持示意漫游，门位和秋季通行待核。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2024-rehang-display-features-schematic"},"2-65":{"level":"2","sourceIds":["guide-2026-summer","carries-grenouillard-65","bugatti-drageoir-65","dampt-knight-fireplace-65","art-nouveau-rooms-2024-rehang"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-inner-row-adjacent-to-terrace-and-66-door-coordinates-unverified","spatialShapeNote":"2026 夏季馆方图把 65 厅画在雕塑平台内侧、紧邻 F 交通核的一组，外排是 66 厅；往 55–60 厅方向才依次是 64／63、61／62。馆方图显示的是展区轮廓，不提供可实测的门洞位置或秋季通行状态。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"source-described-feature-schematic"},"2-66":{"level":"2","sourceIds":["guide-2026-summer","lachenal-mistletoe-66","charpentier-dining-room-66"],"checkedAt":"2026-10-20","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-summer-guide-outer-row-behind-65-access-through-inner-row-unverified","spatialShapeNote":"2026 夏季馆方图把 66 厅画在 65 厅外排、靠 F 交通核的一端；两厅之间有图示缺口。Demo 允许由 65 厅步行比较两厅作品，实际开口、宽度与秋季状态尚未核实。","shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-object-photo-reproductions-display-schematic","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"source-described-feature-schematic"},"2-west-south-connector":{"level":"2","sourceIds":["guide-2026-summer","guide-2026-summer","station-history"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-seine-sculpture-terrace-continuity-segment-schematic","spatialShapeNote":"馆方 2026 夏季导览图支持 55／58／59 厅沿雕塑平台、56／57／60 厅在外排，以及平台连续通行的概括关系；不提供长廊窗列数量、形状和逐段位置。Demo 已撤去原先重复的等距上缘亮窗，栏杆与厅口仍为像素示意，秋季实况待核。","shopReference":null,"themeConfidence":"interpretive-label","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-west-connector":{"level":"2","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-continuous-sculpture-terrace-along-61-64-65-inner-row-door-coordinates-unverified","spatialShapeNote":"馆方 2026 夏季图在 F 交通核旁画出 65／66 厅组，61／64／65 位于雕塑平台一侧的内排；高清图显示平台蓝色带从 61 厅一端继续沿 59 厅方向延伸，而两组展厅之间本身留白。Demo 将平台分段展开为可走场景，并经 2-terrace-1870 连续通向 55–60 厅。F 侧真实开口、平台长度和转折、当季布展后通行状态及厅内门位仍待核。","shopReference":null,"themeConfidence":"interpretive-label","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"no-artwork-circulation","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-terrace-rodin":{"level":"2","sourceIds":["guide-2026-summer","rodin-gates-of-hell","rodin-terrace-museography","rodin-gates-axis-2022","rodin-minotaur-terrace","pavilion-circulation-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"terrace-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-terrace-1870":{"level":"2","sourceIds":["guide-2026-summer","barrias-terrace-seine"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-seine-sculpture-terrace-continuity-segment-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"terrace-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-terrace-1880":{"level":"2","sourceIds":["guide-2026-summer","pompon-white-bear-terrace","pavilion-circulation-2011","guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-wing-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-label","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"terrace-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2026-guide-continuous-Lille-terrace-virtual-viewing-band-scale-and-railings-schematic"},"2-67":{"level":"2","sourceIds":["guide-2026-summer","cezanne-67","pissarro-67","renoir-gladioli-67","vuillard-salon-67","derain-bridge-67","derain-london-calling-orsay"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-sculpture-connector":{"level":"2","sourceIds":["guide-2026-summer","guide-2026-summer","pompon-white-bear-terrace"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-wing-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-label","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"terrace-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2026-guide-continuous-Lille-terrace-virtual-viewing-band-scale-and-railings-schematic"},"2-68":{"level":"2","sourceIds":["guide-2026-summer","lautrec-seule-68","lautrec-le-lit-68","lautrec-jane-avril-68","guide-2026-summer"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图中 68 与 69a 的局部隔墙在内侧留有通行带；Demo 增设向右步行连接。开口坐标与秋季巴托尔迪布展后的通行状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-69a":{"level":"2","sourceIds":["guide-2026-summer","bartholdi-69-2026","bartholdi-large-print-2026","bartholdi-press-2026","bartholdi-curators-video-2026","bartholdi-liberty-ground","marville-vercingetorix-69-2026","guide-2026-summer"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"summer-guide-continuous-69a-69b-space-autumn-crossing-and-door-coordinate-unverified","spatialShapeNote":"2026 夏季馆方图在 68 与 69a 之间的局部隔墙内侧画出通行带。Demo 从 69a 可向左回 68；秋季巴托尔迪展的分区、围挡及这个缺口是否开放未核。","shopReference":null,"themeConfidence":"current-exhibition-venue-room-theme-unverified","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-69-digital-only-subdivision-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"marville-vercingetorix-69-2026","text":"马维尔《维钦托列克斯》照片的现行作品页标中层 69 厅，并列出 2026–2027 巴托尔迪展；未把原件分配至 69a 或 69b。69a 的数字学习点不代表其实际展位。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-listed-exhibition-subdivision-unverified","accessSourceId":"guide-2026-summer","demoGeometry":"digital-image-only-schematic"},"2-69b":{"level":"2","sourceIds":["guide-2026-summer","flamant-monduit-69-2026","clesinger-republic-69","soitoux-republic-69-2026","bartholdi-69-2026","bartholdi-large-print-2026","bartholdi-press-2026","bartholdi-curators-video-2026"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"summer-guide-continuous-69a-69b-space-autumn-crossing-and-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"current-exhibition-venue-room-theme-unverified","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-69-digital-only-subdivision-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"soitoux-republic-69-2026","text":"馆方 2026-10-07 修改的索伊图《共和国》逐件页标中层 69 厅，并列入 2026–2027 年巴托尔迪展；它与克莱辛格《共和国》均可作为合并 69 厅的数字导览。页面未把索伊图原作分配到 69a 或 69b，也没有展柜、朝向与相对距离。Demo 在 69b 的新增数字点和从底层 4 厅杜米埃《共和国》走来的比较路线均为学习设计。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-listed-exhibition-subdivision-unverified","accessSourceId":"guide-2026-summer","demoGeometry":"digital-image-only-schematic-subdivision-and-door"},"2-70":{"level":"2","sourceIds":["guide-2026-summer","denis-muses-70","bonnard-white-cat-70","guide-2026-summer"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图显示 70 与 71 厅之间的局部隔墙在内侧留有通行带；Demo 可从 70 厅步行进 71 厅。缺口宽度、精确坐标及秋季布展后的通行状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-71":{"level":"2","sourceIds":["guide-2026-summer","bonnard-alley-71","bonnard-place-clichy-71","guide-2026-summer"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图显示 71 厅两侧局部隔墙的内侧各留通行带，分别通往 70、72 厅；Demo 的两侧横向开口仅表达这一关系，宽度、坐标与当季状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"2-72":{"level":"2","sourceIds":["guide-2026-summer","bonnard-dusk-72","bonnard-woman-cat-72","guide-2026-summer"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":"2026 夏季馆方图显示 71 与 72 厅之间的局部隔墙在内侧留有通行带；Demo 可从 72 厅步行回 71 厅。缺口宽度、精确坐标及秋季布展后的通行状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"3-core-f":{"level":"3","sourceIds":["guide-2026-summer","orsay-accessibility","pavilion-circulation-2009","pavilion-circulation-2011","pavilion-renovation-oppic","tera-pavillon-signage-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-F-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"3-art-nouveau":{"level":"3","sourceIds":["guide-2026-summer","pavilion-architecture-2010","pavilion-architect-2012","kastner-chair-pavilion3","stuck-wild-hunt-pavilion3","masek-libuse-pavilion3"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"floor-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":{"sourceId":"pavilion-architect-2012","checkedAt":"2026-10-24","photoUrl":"https://www.atile.fr/pics/data/projets/images/117-214-1200x0.jpg","observed":"建筑师竣工照和剖面可见整高红墙、多层开敞边缘与玻璃栏板；文字确认中央采光井和侧向采光。照片未标三／四层的具体拍摄点、朝向或当季展位；场景只借用竖向空间关系。"},"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"architect-photo-informed-lightwell-schematic"},"4-core-f":{"level":"4","sourceIds":["guide-2026-summer","orsay-accessibility","pavilion-circulation-2009","pavilion-circulation-2011","pavilion-renovation-oppic","tera-pavillon-signage-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-F-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"4-art-nouveau":{"level":"4","sourceIds":["guide-2026-summer","pavilion-architecture-2010","pavilion-architect-2012","loos-chair-pavilion4","mackmurdo-chair-pavilion4"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"floor-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":{"sourceId":"pavilion-architect-2012","checkedAt":"2026-10-24","photoUrl":"https://www.atile.fr/pics/data/projets/images/117-214-1200x0.jpg","observed":"建筑师竣工照和剖面可见整高红墙、多层开敞边缘与玻璃栏板；文字确认中央采光井和侧向采光。照片未标三／四层的具体拍摄点、朝向或当季展位；场景只借用竖向空间关系。"},"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"architect-photo-informed-lightwell-schematic"},"5-core-f":{"level":"5","sourceIds":["guide-2026-summer","orsay-accessibility","pavilion-circulation-2009","pavilion-circulation-2011","pavilion-renovation-oppic","tera-pavillon-signage-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-F-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-tower-t":{"level":"5","sourceIds":["guide-2026-summer","guide-tower-architecture","station-history","orsay-visitor-route-study-2007"],"checkedAt":"2026-10-21","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-T-symbol","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"building-history-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-T-stair-threshold-and-room"},"5-28":{"level":"5","sourceIds":["guide-2026-summer","gervex-28","orsay-clock-hall-charging","orsay-bookshop-services-2026","station-history","pavilion-circulation-2011"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":"馆方书店服务页确认五层印象派画廊入口有纪念品柜台，面对塞纳河侧一座大钟；未给柜台在 28 厅内的坐标、朝向或与 T 入口的间距。场景仅表示钟厅入口区域有这一服务地标。","themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-29":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","monet-29","monet-magpie-room29-2026","monet-garden-room29-2026","monet-magpie-research-2026","monet-magpie-restoration-2026","monet-route-2026","monet-meat-29","monet-farm-29","monet-lilacs-29","monet-zaandam-29"],"checkedAt":"2026-10-21","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-30":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","monet-30","monet-regatta-room30-2026","monet-route-2026"],"checkedAt":"2026-10-23","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-31":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","degas-31","degas-dance-class-31","caillebotte-boat-room31-20261021","monet-route-2026"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-32":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","monet-32","monet-camille-deathbed-32","orsay-last-portrait-2002","guillaumin-current-room32","orsay-climate-article-2025","monet-2026-rehang","monet-route-2026","monet-etretat-32"],"checkedAt":"2026-10-20","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-33":{"level":"5","sourceIds":["guide-2026-summer","room33-acquisitions-press-photo-2026","bracquemond-33","bracquemond-33-exhibition","bracquemond-poetry-33-current-unexhibited","bracquemond-soup-tureen-location-fluctuation-2026","monet-route-2026","vuillard-public-gardens-overdoor-33","vuillard-33-exhibition"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"digital-only","rejectedArtworkSourceIds":["bracquemond-poetry-33-current-unexhibited"],"sourceConflictNote":"玛丽·布拉克蒙《艺术缪斯：〈诗歌〉习作》的英文逐件页仍标当前未展出。费利克斯·布拉克蒙《帕拉贝尔餐具汤盆预备图》的法文逐件页在 2026-10-21 核对时写未展出，2026-10-27 再查却标五层 33 厅；页面“最后修改”字段仍是 2026-09-27，不能据此判断展位变更日期。专题展讯确认 33 厅主题但不列完整画单。汤盆图仅新增为数字学习点，真实陈列及墙位继续待核。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"exhibition-through-2026-12-06","accessSourceId":"bracquemond-33-exhibition","demoGeometry":"schematic"},"5-34":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","monet-34","monet-right-umbrella-34","monet-2026-rehang","monet-route-2026"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-35":{"level":"5","sourceIds":["guide-2026-summer","impressionist-gallery-architect-2011","renoir-35","monet-2026-rehang","monet-route-2026","monet-self-35","monet-dieppe-35","monet-rouen-portal-35"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-36":{"level":"5","sourceIds":["guide-2026-summer","works-faq","van-gogh-36-fritillaries","van-gogh-36-italian","van-gogh-36-self1887","van-gogh-36-eugene","van-gogh-36-arlesienne","van-gogh-night-current-unexhibited","van-gogh-36-bedroom","van-gogh-bedroom-colour-research","van-gogh-36-self1889","van-gogh-siesta-current-unexhibited","van-gogh-36-church","van-gogh-36-gachet","van-gogh-36-cottages","van-gogh-36-roses"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-plus-unexhibited-archive-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":["van-gogh-siesta-current-unexhibited","van-gogh-night-current-unexhibited"],"sourceConflictNote":"2026-10-27 逐件复核 36 厅 13 处数字导览的馆方现行页面：其中 11 件仍标五层 36 厅；《午休》页面最后修改于 2026-10-19、《罗讷河上的星夜》于 2026-10-23 修改，两页现行展陈字段均写‘目前未在展厅展出’。两处只保留非现场馆藏档案数字图像，不计为当季原作；其他作品的真实墙位仍待核。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-37":{"level":"5","sourceIds":["guide-2026-summer","degas-blue-37","morisot-hydrangea-37","renoir-gabrielle-1170","renoir-gabrielle-1170-en","van-gogh-2024-rooms-36-37","van-gogh-36-gachet","van-gogh-36-roses"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-schematic","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-group-conflicts-with-current-work-pages","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-level-digital-only","rejectedArtworkSourceIds":["van-gogh-36-gachet","van-gogh-36-roses"],"sourceConflictNote":"馆方 2024 年重布展文章把 37 厅称作加歇收藏展室，并配《加歇医生》；现行法文逐件页已把《加歇医生》和《玫瑰与银莲花》均标在 36 厅。搜索摘要或 2024 年文章不能覆盖现行作品页。2026-10-27 重新打开德加《蓝衣舞者》、莫里索《绣球花》和雷诺阿《手持玫瑰的加布里埃尔》的法文逐件页，三件仍标 37 厅，未见未展出字段；但 2026 夏季导览图把本段归入新印象派分组，雷诺阿较旧英文页还标 35 厅。法文逐件页支持 37 厅级数字导览，仍不足以证明当日同厅实物或具体墙位。隔壁《罗讷河上的星夜》现已标未展出，跨厅比较只可使用 36 厅馆藏数字档案点。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-cachin-entry":{"level":"5","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"2026-guide-continuous-Cachin-gallery-entrance-segment-boundary-schematic","spatialShapeNote":"馆方 2026 夏季图把 Café Campana 后的 38／39、40／41 厅画在入口短段两侧，随后通道折入向 42–47 厅与 C 交通点延伸的长画廊。Demo 要求玩家从咖啡厅向下进入短段，并在第二处折角向上走完短连接场景才可继续前进；返程均须原路转向。连接段是连续画廊的游戏场景分段，不代表真实门槛；两个转角的坐标、角度、距离、门形与秋季通行仍待核。","shopReference":null,"themeConfidence":"interpretive-label","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"not-verified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-38":{"level":"5","sourceIds":["guide-2026-summer","seurat-38","seurat-circus-38","cross-irma-clare-38"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-opposite-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-core-d":{"level":"5","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-D-lift-symbol-in-service-zone-near-38-and-Campana","spatialShapeNote":"馆方图只支持 D 交通标记与 38 厅、Café Campana 的相对位置，不支持一排等距顶部亮窗；Demo 已移除该窗列，前室与门位待核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"none","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-vestibule-door-and-lift"},"5-39":{"level":"5","sourceIds":["guide-2026-summer","signac-39","luce-pile-drivers-39","luce-industrial-teaching-2002"],"checkedAt":"2026-10-26","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-opposite-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-40":{"level":"5","sourceIds":["guide-2026-summer","cross-40","orsay-neo-impressionism-exhibition-2005","selmersheim-rascasse-40","selmersheim-rascasse-2026","la-rochefoucauld-em-40","la-rochefoucauld-em-acquisition","la-rochefoucauld-em-40-anniversary"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-opposite-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"group","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"room-verified-digital-reproductions-wall-unverified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-41":{"level":"5","sourceIds":["guide-2026-summer","denis-41-exhibition","denis-41-collection"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-opposite-side-aperture-drawn-door-coordinate-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"exhibition-selection-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"exhibition-through-2027-01-10","accessSourceId":"denis-41-exhibition","demoGeometry":"schematic"},"5-42":{"level":"5","sourceIds":["guide-2026-summer","signac-well-paper-42-archive","signac-bellevue-41-42-louvre","denis-calvaire-41-42-20261016","denis-calvaire-41-42-20261105","leroy-ark-current-unexhibited-20261102","louvre-signac-well-catalog","signac-antibes-room41-42-stale-translation","signac-antibes-current-unexhibited","denis-green-trees-room41-42-stale-translation","denis-green-trees-current-unexhibited","guillaumin-2025-climate-room42","guillaumin-current-room32","denis-41-exhibition","guillaumet-drawing-41-42-2026","guillaumet-silene-current-unexhibited","works-faq"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-long-gallery-same-side-adjacent-bay-door-coordinate-unverified","spatialShapeNote":"2026 夏季馆方图显示 42、43 厅在折角后的长画廊同侧相邻，而非隔廊相对；Demo 从同侧依次进入。侧厅开口精确位置和秋季通行未核。","shopReference":null,"themeConfidence":"unlisted","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"historical-collection-digital-only","rejectedArtworkSourceIds":["signac-well-paper-42-archive","signac-bellevue-41-42-louvre","signac-antibes-current-unexhibited","denis-green-trees-current-unexhibited","guillaumin-2025-climate-room42","guillaumet-silene-current-unexhibited","leroy-ark-current-unexhibited-20261102"],"sourceConflictNote":"2026 夏季馆方导览图在五层平面标出 42 厅编号，却未给该编号单独的主题。此前按图例相邻顺序把未编号的 Cabinet d’arts graphiques（版画与素描陈列室）列为 42 厅候选；馆方 2026 年德尼展讯与前两档纸本展讯均直接写该陈列室为 41 厅，因此撤销 42 厅候选。馆方现行法文作品页也可能标 41–42 厅合并范围：吉约梅《小径上的骑手》页于 2026-09-27 修改并保留此标签，同时写原件保存在卢浮宫纸本部门；因此合并标签不能定位单件为当季 42 厅挂画。另一吉约梅油画《酒神西勒诺斯的行进》的搜索摘要也保留 41–42 合并标签，但 2026-09-24 修改的馆方现行正文明确标原作当前未展出，旧摘要不能作为挂画证据。德尼《绿树风景》较新的法文页标当前未展出，西涅克《井边的女人》亦未展出。2025 年气候路线图把吉约曼《瓦尔于贝尔广场》列在 42 厅，现行页却标 32 厅。2026-10-16 修改的德尼《登上髑髅地》馆方逐件页仍只标 41–42 厅，虽然晚于德尼专题开幕，仍不能给 42 厅分配墙位。西涅克《贝尔维尤》同样标 41–42 厅，但逐件页的原件保管地点为卢浮宫纸本部门，不能当作本厅原作。42 厅主题和当季挂画继续待核。 2026-11-11 逐件补核：《登上髑髅地》的档案末次修改已为 2026-11-05，仍只标五层 41–42 合并范围；旧 10 月 16 日记录保留为历史值，新日期不能把合并位置缩成 42 厅。新检索候选保罗·勒鲁瓦《搬运约柜的以色列人》摘要曾写 41–42 厅、2026-05-19 修改，打开同一馆方正文却标当前未展出、档案末次修改 2026-11-02；本次排除其作为 42 厅现场原作，不新增作品或挂位。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"denis-41-exhibition","text":"馆方 2026 年德尼《插画中的基督教神秘体验》展讯明确写 Cabinet d’arts graphiques 位于五层 41 厅；它不能用来给相邻的 42 厅分配主题或当季作品。42 厅目前只保留历史作品的数字学习点。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-with-nonphysical-archive-reading-plaque"},"5-43":{"level":"5","sourceIds":["guide-2026-summer","serusier-talisman","orsay-talisman-exhibition-2019","orsay-talisman-exhibition-2019-venue","pont-aven-2019-installation-photo"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-long-gallery-same-side-adjacent-bay-door-coordinate-unverified","spatialShapeNote":"2026 夏季馆方图把 43 厅画在 42 厅之后、与 44–47 厅同处卡尚长画廊一侧；Demo 改从同侧进入。厅间内侧通行带见图，坐标、宽度及秋季状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":"馆方 2019 年《护身符》专题展新闻稿明确写展址为零层 Lille 画廊和 10 厅，不能作为五层 43 厅的作品或布展证据。同年五层改陈报道的阿旺桥派展厅照片只标主题、未给厅号，故只参考历史墙地色；馆方当前《护身符》作品页只标卡尚画廊，未证实它在 43 厅或任何具体墙面。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"dated-photo-inspired-schematic"},"5-44":{"level":"5","sourceIds":["guide-2026-summer","orsay-40th-anniversary-2026","gauguin-white-horse"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-open-gallery-bay-drawn-boundary-and-width-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"gauguin-white-horse","text":"《白马》馆方逐件页 2026-10-23 修改后仍只标五层卡尚画廊；12 月周年活动虽预告在 44 厅讲此作，不能证明 10 月原作挂在本厅。此处为画廊范围内的主题数字导览。"},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic"},"5-45":{"level":"5","sourceIds":["guide-2026-summer","redon-flower-frieze","redon-2019-installation-photo"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-open-gallery-bay-drawn-boundary-and-width-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-level-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"dated-photo-inspired-schematic"},"5-46":{"level":"5","sourceIds":["guide-2026-summer","riviere-chat-noir","orsay-chat-noir-exhibition-1992","riviere-salis-46-47","somm-parisienne-46-47","riviere-self-silhouette-46-47","riviere-zola-silhouette-46-47","riviere-sardou-silhouette-46-47","chat-noir-42-silhouettes-46-47","chat-noir-silhouettes-46-47-20261102","chat-noir-49-archive-2026","chat-noir-2019-installation-photo","matisse-luxe-room46-1991-route","photography-books-room46-2021","accro-chat-ge-room41-2023","grasset-chat-noir-facade-unexhibited"],"checkedAt":"2026-10-28","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-open-gallery-bay-drawn-boundary-and-width-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"historical-collection-and-shared-rooms-digital-only","rejectedArtworkSourceIds":["matisse-luxe-room46-1991-route","grasset-chat-noir-facade-unexhibited"],"sourceConflictNote":"馆方 1991 年编写、1995 年重印的《波德莱尔肖像》教学资料曾把马蒂斯《奢华、宁静与享乐》列在五层 46 厅；馆方《摄影与书》专题也明确写 46 厅，但止于 2021-10-03。2026 年夏季导览图把 46 厅标作《黑猫》歌舞厅，馆方当前剪影档案仅给出 46／47 厅合并范围。这些旧展览的厅号不证明相关作品仍在 46 厅，也不能反过来证明剪影具体在 46 厅。2023 年《Accro-chat-ge》虽谈到《黑猫》，馆方却明确记载它在五层 41 厅，且已结束，不能把其中作品移到 46 厅。格拉塞《黑猫》歌舞厅立面原稿虽与本厅主题直接相关，馆方 2026-07-08 更新的逐件页明确写当前未展出，同样不能当成本厅现场作品。亨利·索姆《巴黎女子》逐件页（2026-03-16 修改）也只给 46／47 合并范围，不能据此将原件单独放进 46 厅。 2026-11-11 逐件补核：42 件锌制剪影总档案末次修改已为 2026-11-02，位置仍为五层 46／47 厅合并范围；《萨利斯》《巴黎女子》《左拉》打开页同样仅给合并位置，其档案修改日期分别为 2026-04-16、2026-03-16、2026-06-15。新总档案日期不能把单件分配到 46 厅，也不能推断当季在场数量或展柜位置。","postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"riviere-salis-46-47","text":"2026-10-28 重开馆方《罗道夫·萨利斯》逐件页，正文仍只标五层 46／47 厅合并范围；《埃米尔·左拉》页前次核于 10 月 27 日同为合并范围。《萨利斯》页尾最后修改 2026-04-16。馆方 2026-06-15 更新的 42 件《黑猫》锌制剪影总档案也只给同一合并范围。2026 年馆方档案目录另记载 2006 年再入藏 7 件，馆藏共 49 件。49 是馆藏数量，不是当季展柜数量；资料没有把单件分配到 46 厅，也没有给出展柜位置。Demo 中的观看点是跨厅资料索引。 2026-11-11 逐件补核：42 件锌制剪影总档案末次修改已为 2026-11-02，位置仍为五层 46／47 厅合并范围；《萨利斯》《巴黎女子》《左拉》打开页同样仅给合并位置，其档案修改日期分别为 2026-04-16、2026-03-16、2026-06-15。新总档案日期不能把单件分配到 46 厅，也不能推断当季在场数量或展柜位置。","relatedSources":[{"sourceId":"riviere-self-silhouette-46-47","label":"亨利·里维埃"},{"sourceId":"riviere-zola-silhouette-46-47","label":"埃米尔·左拉"},{"sourceId":"riviere-sardou-silhouette-46-47","label":"维克托里安·萨尔杜"},{"sourceId":"chat-noir-silhouettes-46-47-20261102","label":"剪影总档案 · 2026-11-02"}]},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"digital-image-only"},"5-47":{"level":"5","sourceIds":["guide-2026-summer","orsay-40th-anniversary-2026","orsay-40th-anniversary-program-2026","orsay-cinema-permanent","dreyfus-film-room47-2025","caran-drums-46-47","caran-horse-46-47","riviere-self-silhouette-46-47","riviere-zola-silhouette-46-47","riviere-sardou-silhouette-46-47"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-open-gallery-bay-drawn-boundary-and-width-unverified","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled-future-event-recheck-december","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"shared-rooms-46-47-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":{"sourceId":"caran-drums-46-47","text":"2026-10-27 重开馆方《冲锋的鼓手》逐件页与《骑马人物（缪拉？）》逐件页：正文都只标五层 46／47 厅合并范围，页尾最后修改 2026-06-15；不能将两件剪影指定为 47 厅某个展柜。两处数字站间的距离与朝向只是比较动作形式的交互设计。场景中的三屏与柜体取材较早的馆方电影专题记述，2026 年具体片目、屏幕和展柜摆位未核。","relatedSources":[{"sourceId":"caran-horse-46-47","label":"骑马人物（缪拉？）"},{"sourceId":"riviere-self-silhouette-46-47","label":"亨利·里维埃"},{"sourceId":"riviere-zola-silhouette-46-47","label":"埃米尔·左拉"},{"sourceId":"riviere-sardou-silhouette-46-47","label":"维克托里安·萨尔杜"}]},"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":{"date":"2026-12-05","sourceId":"orsay-40th-anniversary-program-2026","note":"馆方 12 月 5–6 日周年活动页将雷东《多梅西装饰板》讲解列在 47 厅，与夏季导览图的“电影”主题形成跨日期的复核点。活动地址不证明 10 月挂位或 12 月整厅撤换；到时核对现场分区与作品逐件页。"},"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-indicated-recheck-current","accessSourceId":"guide-2026-summer","demoGeometry":"dated-source-described-feature-schematic"},"5-core-c":{"level":"5","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-C-symbol-at-end-of-Cachin-gallery","spatialShapeNote":"2026 夏季导览图标出五层 C 交通点，但不提供前室亮窗的数量和位置；Demo 已移除此前重复的窗列，跨层通路仍待核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"not-verified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"schematic-landing-cross-level-route-unverified"},"5-cafe":{"level":"5","sourceIds":["guide-2026-summer","rental-brochure-floorplan-2025","orsay-restauration","campana-clock-photo-2016","campana-clock-commons-2022"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-and-2025-rental-plan-room-location-door-unverified","spatialShapeNote":"2026 夏季图将 Café Campana 置于印象派翼与卡尚入口短段交接处；2025 年馆方运营手册明确写夏季可由 Café Campana 通往露台。Demo 从咖啡厅向下转入短段、向上原路返回，表达图示转向；露台门洞及钟窗旁接点的坐标、十月当日开放均未核实。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"not-verified","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"museumwide-open-zone-unverified","accessSourceId":"renovation","demoGeometry":"2016-clock-photo-and-current-cafe-description-pixel-motif-placement-schematic"},"5-terrace":{"level":"5","sourceIds":["guide-2026-summer","guide-2026-summer","orsay-restauration","rental-brochure-floorplan-2025","orsay-terrace-opening-2025"],"checkedAt":"2026-10-27","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-exterior-terrace-along-impressionist-wing","spatialShapeNote":"馆方 2025 场地手册明确写 Café Campana 夏季可通往露台；2025 年露台发布稿称位于印象派画廊出口，吧台带吉马尔地铁入口元素；2026 夏季图显示露台沿印象派翼外侧延伸。门洞坐标、吧台当季陈设、实际通行宽度和十月当日开放未证。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"no-artwork-seasonal-service-area","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":{"sourceId":"orsay-terrace-opening-2025","publishedAt":"2025-07-03","checkedAt":"2026-10-27","scope":"2025 terrace bar used Guimard entrance elements; the schematic pixel bar does not place or reconstruct the 2026 arrangement"},"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":{"sourceId":"orsay-restauration","checkedAt":"2026-10-24","photoUrls":["https://cdn.mediatheque.epmoo.fr/link/3c9igq/gno1bwk44tlkg1s.jpg","https://cdn.mediatheque.epmoo.fr/link/3c9igq/amb1bwk3dg7y4f4.jpg"],"observed":"馆方露台照片可见浅色石地面、金属横杆栏板、塞纳河水面、对岸树冠与石雕屋顶细部；照片未标拍摄站位和日期，不能复原本段真实视线、栏杆长度或当季家具。"},"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"seasonal-check-quarterly","accessSourceId":"orsay-restauration","demoGeometry":"seasonal-schematic-terrace"},"5-cafe-west":{"level":"5","sourceIds":["guide-2026-summer","guide-2026-summer","orsay-restauration"],"checkedAt":"2026-10-19","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-cafe-symbol-at-west-end-of-exterior-terrace-near-room33","spatialShapeNote":null,"shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"no-artwork-service-area","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":{"sourceId":"orsay-restauration","checkedAt":"2026-10-24","photoUrls":["https://cdn.mediatheque.epmoo.fr/link/3c9igq/dgz1bwk3od5v6io.jpg"],"observed":"馆方露台照片可见浅蓝灰色金属桌椅、浅色石铺地、栏杆和屋顶石雕；照片没有指出这些家具位于露台西端，也未拍到该图示咖啡点柜台，故本站只画室外休息意象。"},"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"seasonal-check-quarterly","accessSourceId":"orsay-restauration","demoGeometry":"schematic-terrace-west-kiosk-actual-boundary-unverified"},"5-cachin":{"level":"5","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-24","checkedAtScope":"guide-and-ledger-review-not-onsite","positionConfidence":"guide-labelled-wing","spatialShapeNote":"2026 夏季导览图把 44–47 厅画在弗朗索瓦丝·卡尚画廊连续的同侧展段，隔墙从外侧延伸而内侧留有较宽敞的画廊通行带。Demo 改为敞开边界示意；真实开口宽度、展柜、现场通行状态未核。","shopReference":null,"themeConfidence":"guide-labelled","themeCandidate":null,"historicalTheme":null,"doorConfidence":"unverified","artworkWallConfidence":"unverified","artworkMode":"gallery-scope-digital-only","rejectedArtworkSourceIds":[],"sourceConflictNote":null,"postOpeningRoomWork":null,"levelConflictNote":null,"activityWorkLocationNote":null,"artworkScopeNote":null,"datedDecorReference":null,"may2026OpeningInventory":null,"may2026OpeningInventoryDate":null,"may2026InventoryScope":null,"futureThemeRecheck":null,"constructionPhasing":null,"interiorPhotoEvidence":null,"operatorMapEvidence":null,"exteriorPhotoEvidence":null,"postOpeningEyewitnessNote":null,"pressKitRoomProgram":null,"postOpeningArtworkRechecks":[],"publicAccess":"guide-listed","accessSourceId":"guide-2026-summer","demoGeometry":"schematic-existing-wing"}},"walkLinks":[{"from":"0-entrance","to":"0-core-c","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-C-symbol-in-entry-service-area-door-unverified","doorConfidence":"unverified"},{"from":"0-core-c","to":"2-core-c","mode":"stairs","sourceIds":["guide-2026-summer","guide-2026-summer"],"layoutConfidence":"guide-matching-C-stair-and-lift-symbols-on-levels-0-and-2-geometry-unverified","doorConfidence":"unverified"},{"from":"0-core-c","to":"2-core-c","mode":"lift","sourceIds":["guide-2026-summer","guide-2026-summer"],"layoutConfidence":"guide-matching-C-stair-and-lift-symbols-on-levels-0-and-2-geometry-unverified","doorConfidence":"unverified"},{"from":"2-core-c","to":"2-50","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-C-symbol-near-medal-bridge-door-unverified","doorConfidence":"unverified"},{"from":"0-core-f","to":"2-core-f","mode":"stairs","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"2-core-f","to":"3-core-f","mode":"stairs","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"3-core-f","to":"4-core-f","mode":"stairs","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"4-core-f","to":"5-core-f","mode":"stairs","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"2-core-f","to":"3-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"3-core-f","to":"4-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"4-core-f","to":"5-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2009","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"3-core-f","to":"3-art-nouveau","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"4-core-f","to":"4-art-nouveau","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-core-f","to":"0-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"0-core-f","to":"0-aisle","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-entrance","mode":"walk","sourceIds":["guide-2026-summer","entrance-historic-stair-study","renovation"],"layoutConfidence":"2026-guide-entry-next-to-nave-historical-reception-descent-current-elevation-and-route-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"-1-cafe-gare","mode":"stairs","sourceIds":["guide-2026-summer","orsay-restauration","guide-2025-winter-cafe-level","orsay-season-2024-cafe-minus-one"],"layoutConfidence":"minus-one-level-supported-by-2025-guide-entry-stair-location-schematic","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-1","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-2","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-3","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-3","to":"0-2","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-continuous-1-to-3-bay-no-complete-divider-autumn-partitions-and-crossing-width-unverified","doorConfidence":"unverified"},{"from":"0-2","to":"0-1","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-continuous-1-to-3-bay-no-complete-divider-autumn-partitions-and-crossing-width-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-4","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-5","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-6","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-6","to":"0-5","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-continuous-4-to-6-bay-no-complete-divider-autumn-partitions-and-crossing-width-unverified","doorConfidence":"unverified"},{"from":"0-5","to":"0-4","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-continuous-4-to-6-bay-no-complete-divider-autumn-partitions-and-crossing-width-unverified","doorConfidence":"unverified"},{"from":"5-28","to":"5-29","mode":"walk","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"2011-as-built-clock-impressionist-route-door-unverified","doorConfidence":"unverified"},{"from":"5-29","to":"5-30","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-30","to":"5-31","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-31","to":"5-32","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-32","to":"5-33","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cafe","to":"5-terrace","mode":"walk","sourceIds":["guide-2026-summer","orsay-restauration","rental-brochure-floorplan-2025"],"layoutConfidence":"2025-operator-brochure-explicit-summer-Campana-to-terrace-access-and-2026-guide-adjacency-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-terrace","to":"5-cafe-west","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-exterior-terrace-virtual-service-zone-boundary-kiosk-position-unverified","doorConfidence":"not-applicable"},{"from":"5-33","to":"5-34","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-34","to":"5-35","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-35","to":"5-36","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-36","to":"5-37","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-path-around-partial-partition-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-37","to":"5-cafe","mode":"walk","sourceIds":["guide-2026-summer","guide-2026-summer","orsay-restauration"],"layoutConfidence":"2026-guide-and-official-gallery-exit-to-cafe-opening-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cafe","to":"5-cachin-entry","mode":"walk","sourceIds":["guide-2026-summer","rental-brochure-floorplan-2025","guide-2026-summer"],"layoutConfidence":"2025-operator-brochure-Campana-between-impressionist-and-Cachin-galleries-2026-guide-corridor-door-unverified","doorConfidence":"unverified"},{"from":"5-cachin-entry","to":"5-core-d","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-D-service-zone-near-38-and-Campana-door-unverified","doorConfidence":"unverified"},{"from":"5-cachin-entry","to":"5-39","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin-entry","to":"5-38","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin-entry","to":"5-40","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin-entry","to":"5-cachin","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-Cachin-gallery-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"5-cachin-entry","to":"5-41","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-42","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-43","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-corridor-side-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-44","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-gallery-bay-boundary-and-width-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-45","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-gallery-bay-boundary-and-width-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-46","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-gallery-bay-boundary-and-width-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-47","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-gallery-bay-boundary-and-width-unverified","doorConfidence":"unverified"},{"from":"5-43","to":"5-44","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-inner-gallery-strip-around-partial-partition-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-44","to":"5-45","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-inner-gallery-strip-around-partial-partition-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-45","to":"5-46","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-inner-gallery-strip-around-partial-partition-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-46","to":"5-47","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-inner-gallery-strip-around-partial-partition-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-cachin","to":"5-core-c","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-C-marker-beyond-room-47-on-service-side-at-gallery-end-access-threshold-and-cross-floor-route-unverified","doorConfidence":"unverified"},{"from":"5-28","to":"5-core-f","mode":"walk","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"2011-as-built-clock-pavilion-route-door-unverified","doorConfidence":"unverified"},{"from":"5-28","to":"5-tower-t","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"5-core-f","to":"2-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"0-core-f","to":"3-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"0-core-f","to":"4-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"0-core-f","to":"5-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"2-core-f","to":"4-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"3-core-f","to":"5-core-f","mode":"lift","sourceIds":["guide-2026-summer","pavilion-circulation-2011"],"layoutConfidence":"as-built-five-level-core-and-guide-stops","doorConfidence":"unverified"},{"from":"2-core-f","to":"2-terrace-rodin","mode":"stairs","sourceIds":["guide-2026-summer","pavilion-circulation-2011","pavilion-architecture-2010","pavilion-renovation-oppic"],"layoutConfidence":"2011-built-stair-bridge-guide-2026-adjacency-door-unverified","doorConfidence":"unverified"},{"from":"2-terrace-rodin","to":"2-terrace-1870","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-Seine-sculpture-terrace-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"2-terrace-rodin","to":"2-tower-t","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-tower-t","to":"5-tower-t","mode":"stairs","sourceIds":["guide-2026-summer","orsay-visitor-route-study-2007"],"layoutConfidence":"2026-guide-matching-T-stair-symbols-and-2007-Seine-tower-route-portal-and-operation-unverified","doorConfidence":"unverified"},{"from":"2-terrace-rodin","to":"2-67","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-67","to":"2-sculpture-connector","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-68","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-69a","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-70","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-71","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-72","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-68","to":"2-69a","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-partial-divider-inner-passage-autumn-exhibition-opening-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-70","to":"2-71","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-partial-divider-inner-passage-seasonal-arrangement-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-71","to":"2-72","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-partial-divider-inner-passage-seasonal-arrangement-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-core-f","to":"2-west-connector","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-F-core-adjacent-to-65-inner-row-approach-aperture-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-core-f","to":"2-pavilion-amont","mode":"walk","sourceIds":["guide-2026-summer","pavilion-renovation-oppic","pavilion-circulation-2011"],"layoutConfidence":"2026-guide-separate-middle-Pavillon-block-adjoins-F-core-entry-aperture-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-west-connector","to":"2-61","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-terrace-side-inner-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-west-connector","to":"2-terrace-1870","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-sculpture-terrace-past-61-and-59-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"2-west-connector","to":"2-64","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-terrace-side-inner-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-west-connector","to":"2-65","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-terrace-side-inner-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-65","to":"2-64","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-inner-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-64","to":"2-61","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-inner-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-65","to":"2-66","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-paired-room-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-64","to":"2-63","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-paired-room-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-61","to":"2-62","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-paired-room-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-63","to":"2-62","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-drawn-outer-row-aperture-autumn-access-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-entrance","to":"0-lille-1","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"0-lille-1","to":"0-8a","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-gallery-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-1","to":"0-8b","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-gallery-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-1","to":"0-8c","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-gallery-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-2","to":"0-9","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-2-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-2","to":"0-10a","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-2-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-2","to":"0-10b","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-Lille-2-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-11","to":"0-12","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-partial-room-divider-open-side-circulation-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-12","to":"0-13","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-partial-room-divider-open-side-circulation-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-aisle","to":"0-13","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-12","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-11","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-sculpture","to":"0-9bis","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-9bis-nave-side-alcove-opening-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-entrance","to":"0-seine-1","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"0-seine-2","to":"0-14","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-seine-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-seine-2","to":"0-18","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-seine-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-aisle","to":"0-18","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-aisle","to":"0-14","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-nave-side-room-aperture-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-terrace-1870","to":"2-west-south-connector","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-Seine-sculpture-terrace-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"2-west-south-connector","to":"2-55","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-55","to":"2-56","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-aperture-between-paired-rooms-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-55","to":"2-58","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-partial-divider-inner-passage-autumn-installation-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-58","to":"2-57","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-aperture-between-paired-rooms-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-west-south-connector","to":"2-58","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-west-south-connector","to":"2-59","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-58","to":"2-59","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-partial-divider-inner-passage-autumn-installation-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-59","to":"2-60","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-aperture-between-paired-rooms-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-56","to":"2-57","mode":"walk","sourceIds":["guide-2026-summer","orsay-climate-route-2025"],"layoutConfidence":"2026-guide-drawn-aperture-between-outer-row-rooms-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-57","to":"2-60","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-aperture-between-outer-row-rooms-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"2-west-south-connector","to":"2-51","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-51","to":"2-50","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-core-d","to":"2-restaurant","mode":"walk","sourceIds":["guide-2026-summer","orsay-restauration","rental-brochure-floorplan-2025","guide-2026-summer"],"layoutConfidence":"guide-and-2025-rental-plan-restaurant-beside-D-service-area-pedestrian-route-unverified","doorConfidence":"unverified"},{"from":"2-51","to":"2-core-d","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-D-service-zone-near-51-and-restaurant-door-unverified","doorConfidence":"unverified"},{"from":"2-core-d","to":"5-core-d","mode":"lift","sourceIds":["guide-2026-summer","guide-2026-summer"],"layoutConfidence":"2026-guide-matching-D-accessible-lift-symbols-near-restaurant-and-room-38-lift-door-and-operation-unverified","doorConfidence":"unverified"},{"from":"2-core-c","to":"2-sculpture-connector","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-C-service-area-near-east-wing-72-door-unverified","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-terrace-1880","mode":"walk","sourceIds":["guide-2026-summer","guide-2026-summer"],"layoutConfidence":"2026-guide-continuous-Lille-terrace-virtual-viewing-band-no-door","doorConfidence":"not-applicable"},{"from":"0-aisle","to":"0-paris","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-guide-open-nave-end-Paris-zone-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"0-aisle","to":"0-sculpture","mode":"walk","sourceIds":["guide-2026-summer","orsay-open-senses-route-2025"],"layoutConfidence":"guide-and-2025-route-same-central-aisle-virtual-scene-boundary-no-door","doorConfidence":"not-applicable"},{"from":"0-seine-1","to":"0-temp-i","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"0-7","to":"0-temp-i","mode":"walk","sourceIds":["guide-2026-summer","guide-2026-summer","holzer-light-installation-cctp-2026"],"layoutConfidence":"guide-room-7-to-temporary-I-entry-arrow-and-construction-access-door-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-seine-2","to":"0-temp-ii","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-sculpture-connector","to":"2-69b","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"guide-zone-order-schematic-connection","doorConfidence":"unverified"},{"from":"2-69a","to":"2-69b","mode":"walk","sourceIds":["guide-2026-summer"],"layoutConfidence":"2026-summer-guide-shows-continuous-space-no-dividing-wall-autumn-installation-and-crossing-coordinate-unverified","doorConfidence":"unverified"},{"from":"5-39","to":"5-40","mode":"walk","sourceIds":["guide-2026-summer","historical-39-40"],"layoutConfidence":"2026-guide-shows-open-path-around-partial-partition-earlier-photo-records-opening-current-passage-and-coordinate-unverified","doorConfidence":"unverified"},{"from":"0-lille-1","to":"0-lille-2","mode":"walk","sourceIds":["guide-2026-summer","guide-2026-summer"],"layoutConfidence":"2026-guide-drawn-continuous-Lille-side-circulation-boundary-and-current-access-unverified","doorConfidence":"not-applicable"}],"eLiftConnections":[{"from":"0-core-f","to":"2-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"},{"from":"0-core-f","to":"3-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"},{"from":"0-core-f","to":"4-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"},{"from":"2-core-f","to":"3-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"},{"from":"2-core-f","to":"4-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"},{"from":"3-core-f","to":"4-core-f","mode":"lift","liftId":"E","sourceIds":["guide-2026-summer"],"checkedAt":"2026-10-28","layoutConfidence":"matching-guide-E-markers-shaft-and-stops-unverified","doorConfidence":"unverified","evidenceNote":"馆方 2026 夏季图在 0／2／3／4 层的 F 核旁另标 E 与轮椅电梯图标；五层未见 E。Demo 在共用交通场景中设独立 E 入口，四层配对为图示推定，电梯门位、井道连续性、具体停靠和当日运行待核。"}]};
