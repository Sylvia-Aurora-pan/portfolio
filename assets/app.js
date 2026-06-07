/* ============================================================
   作品集交互 — 侘寂美学 — 完全响应式
   ============================================================ */

// ==================== 数据 ====================
const data = {
  aigc: [
    { title:'AIGC 海报 1',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报1.webp' },
    { title:'AIGC 海报 2',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报2.webp' },
    { title:'AIGC 海报 3',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报3.webp' },
    { title:'AIGC 海报 4',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报4.webp' },
    { title:'AIGC 海报 5',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报5.webp' },
    { title:'AIGC 海报 6',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报6.webp' },
    { title:'AIGC 海报 7',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报7.webp' },
    { title:'AIGC 海报 8',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报8.webp' },
    { title:'AIGC 海报 9',desc:'AI 辅助生成的创意广告海报',file:'AIGC海报9.webp' }
  ],
  posters: [
    { title:'海报设计 1',desc:'创意海报设计作品',file:'海报1.webp' },
    { title:'海报设计 2',desc:'创意海报设计作品',file:'海报2.webp' },
    { title:'海报设计 3',desc:'创意海报设计作品',file:'海报3.webp' },
    { title:'海报设计 4',desc:'创意海报设计作品',file:'海报4.webp' },
    { title:'海报设计 5',desc:'创意海报设计作品',file:'海报5.webp' },
    { title:'海报设计 6',desc:'创意海报设计作品',file:'海报6.webp' },
    { title:'海报设计 7',desc:'创意海报设计作品',file:'海报7.webp' },
    { title:'海报设计 8',desc:'创意海报设计作品',file:'海报8.webp' },
    { title:'海报设计 9',desc:'创意海报设计作品',file:'海报9.webp' },
    { title:'海报设计 10',desc:'创意海报设计作品',file:'海报10.webp' },
    { title:'海报设计 11',desc:'创意海报设计作品',file:'海报11.webp' },
    { title:'海报设计 12',desc:'创意海报设计作品',file:'海报12.webp' }
  ],
  web: [
    { title:'MSTI — 胃格测试',desc:'三九胃泰品牌创意测试页，蓝绿渐变风格，趣味问答互动。',file:'sanjiuweitai.html',tags:['Brand','Quiz','Interactive'],preview:'MSTI',color:'blue',cover:'assets/images/msti-cover.svg' },
    { title:'她 — 一份女性主义手稿',desc:'以波伏娃思想为灵感的交互式长页面，探讨性别建构与重塑，黑暗美学风格，文字与视觉交织的沉浸式阅读体验。',file:'nvxingzhuyi.html',tags:['Essay','Feminist','Interactive'],preview:'她',color:'violet',cover:'assets/images/nvxingzhuyi-cover.svg' }
  ],
  video: [
    { title:'AIGC 广告歌',desc:'AI 辅助创作的广告歌曲视频，探索 AI 在音乐与广告创意中的应用。',file:'AIGC广告歌.mp4',tags:['AI','广告','音乐'],cover:'AI 广告歌',bg:'#2a1a3a' },
    { title:'AIGC 视频 1',desc:'AI 辅助生成的创意视频，结合 AI 素材与后期剪辑。',file:'AIGC视频1.mp4',tags:['AI Video','创意','短片'],cover:'AIGC 视频',bg:'#1a2a3a' },
    { title:'南澳妈祖',desc:'潮汕文化主题视频，地方传统文化与现代影像技术的结合。',file:'https://work-portfolio.oss-cn-shenzhen.aliyuncs.com/nanaomazu.mp4',tags:['文化','纪实','视频'],cover:'南澳妈祖',bg:'#1a2a2a' }
  ],
      copy: [
    { title:'广告文案 — 榄菊',name:'榄菊',type:'文案',desc:'榄菊品牌广告文案策划，品牌定位与核心卖点提炼。',
      content:`# 有些包，可以不背 
有些包，是成长的勋章。比如加班熬出的眼袋，是为梦想拼过的证明；但有些包，纯属奋斗路上的恶意Bug，比如凌晨两点找上门的蚊子包。

深夜工位上，方案逻辑刚理顺，指尖正要敲下最后一个字符，耳边突然传来那阵令人头皮发麻的嗡嗡声。那一刻，你不单在工作，你还在给蚊子精准扶贫。 

热血青年，不该被这种小事劝退！ 

榄菊太懂这种崩溃了。18-35岁的你，正在经历人生中最具挑战的上升期。你的热血应挥洒在赛场上，而不是白白送给蚊子。 

有没有过这种焦虑？躺下刷手机才想起没插蚊香液，出门后担心忘关。榄菊的智能蓝牙加热器简直是救命稻草。微信小程序一键智控，窝在被窝里就能开关，还能提前预约定时，彻底告别睡前爬起、出门焦虑的狼狈。90°可旋转插头更懂租房党、老房子的痛点，不管插座多刁钻，都能稳稳贴合，优雅不占地。这才是当代年轻人该有的科技感生活，把掌控权握在自己手里。 

现在的年轻人，谁不关心成分安全啊？我们知道你家里可能有猫、有狗。所以，榄菊推出的野菊系列蚊香液。拥有强劲的实际无毒级的底牌，获得了中国环境标志认证。无烟、无味、无刺激，驱蚊就像降维打击。没有廉价工业香精的刺鼻感，只有淡淡的植物芬芳，仿佛把森林搬进房间，呼吸都变清透。不用再忍受驱蚊必须闻味儿的妥协，悄无声息就能把蚊子挡在门外。 

热血青年从不困在室内，City Walk、野餐、露营。哪里的风景好，哪里的蚊子就最猖狂。 

带上榄菊驱蚊液，长效驱蚊4小时。守护你的户外时光。喷雾细得像雾，喷完清爽不粘腻，完全不沾衣服、不糊皮肤，像穿了层隐形驱蚊衣。不管是去追落日还是去跑马拉松，你的皮肤，交给榄菊来守护。 

在榄菊看来，防蚊从来不只是杀虫，而是一种对生活态度的守护。你负责追求梦想，榄菊负责扫清嗡嗡作响的干扰。有榄菊，放肆梦！别让那些嗡嗡作响的烦恼，消磨掉你对生活的热忱。 

今晚，关上灯，打开榄菊。剩下的，交给榄菊！` },
    { title:'广告文案 — 江中健胃消食片',name:'江中健胃消食片',type:'文案',desc:'江中健胃消食片广告文案，聚焦功能与消费者痛点。',
      content:`# 江中健胃消食片广告文案
### 一段式报刊广告文案
标题：吃多不消化? 江中有妙招！
正文:
家宴聚餐，美味当前难免多吃几口。饭后嚼两片江中牌健胃消食片，帮食物消化，给肠胃减负。山楂，陈皮的酸甜可口，融合山药，太子参的天然温和。简单一嚼，让您餐餐尽兴无负担。
广告语：江中牌健胃消食片，餐后嚼一嚼，天天好消化！

### 多段式报刊广告文案
标题：美食尽兴吃，消化不堵心，江中健胃消食片，守护你的每一餐
正文：
谁没经历过吃爽了却难受的时刻? 聚餐的烤肉，家宴的炖菜，解馋的零食......好吃的总想多吃几口。
可吃嗨了，消化负担也跟着来，腹胀，没精神，消化不良总能扫光好心情。
别担心! 选江中健胃消食片就对了。它以山楂，麦芽，太子参等天然成分调配，温和不刺激，饭后嚼几片，帮肠胃轻松减负，缓解胀感。不管是家庭餐桌的团圆饭，还是闺蜜小聚的打卡餐，都能放心吃，畅快享，生活的美味，就该无拘无束尝！
广告语：天然成分助消化，饭后嚼嚼没烦恼! 江中健胃消食片，吃得香，更舒畅

### 段子广告
标题：美食解愁，江中解忧
老板画的饼、客户推的活、同事甩的锅，全靠一顿美食消化；美食吃撑的胀、油腻积的堵、快乐造的孽，就靠江中健胃消食片救场。职场悲欢要消化，肠胃负担有得解！

### 故事广告
标题：我在蓬莱仙宴救了八仙的胃
跟着美食攻略找“蓬莱美食街”。不曾想，我一闭眼一睁眼，竟误闯八仙的云端仙宴！
桌上珍馐满目，蟠桃肘子，龙宫海鲜，八卦糕……美食的仙气香得我直咽口水。应该没人发现吧，我悄悄落座，尝了口八卦糕，正陶醉于这非凡滋味时。“咦？我的糕点怎么少了一块？阁下何人，竟能神不知鬼不觉？”
铁拐李的声音响起，我这才发现，八仙早已齐刷刷地看向了我。他们法力高强，又怎会让我这凡人偷吃得逞？本以为要被丢下凡间，没想到八仙面面相觑，竟都笑了。 
吕洞宾挥袖，姿态潇洒：“既是与仙缘美食有缘，何必见外？来都来了，小友，请入座，共赴这难得的云端仙宴！” 
就这样，我这凡间吃货，竟被八仙邀请共餐！从细嚼慢咽到风卷残云，神仙凡人，一派和谐。只是这仙家美食太过丰盛，又带着充盈的仙力。没过多久，“哎呦，撑、撑得动不了！这仙桃肘子后劲儿太大！”铁拐李第一个拍着肚子倒下。紧接着是张果老，捂着胃叹气：“好好的仙宴，要变‘撑肚大会’了！” 
我淡定地抹了抹嘴，从背包里拿出凡间“干饭神器” ——江中健胃消食片，递了过去。“我 就是个吃货，深谙‘吃撑’之道！这是凡间解腻神器，有它消化好，吃得香，再多珍馐也不怕！”八仙半信半疑，一人嚼了两片，没过多久，眉开眼笑。铁拐李从地上跳起，拍着大腿大喊：“妙哉！能再战三碗！” 
从那以后，八仙必邀我上岛，我这凡间吃货，也算给神仙送了“干饭神器” 。 
江中健胃消食片：消化好，吃得香！八仙认证，山珍海味，不再怕！

### 广播广告
【背景音：春节饭桌吵闹声】
年轻人（捂肚子，小声）
奶奶……我吃撑了……消食片放哪了？
奶奶（耳背）
啊？你说啥？要吃——香肠片？
【音效：塑料袋乱翻】
年轻人
不是香肠！是——消食片！
奶奶
啥？你要洗拖鞋片？
等会儿我给你拿刷子！
【音效：拖鞋“啪嗒啪嗒”】
年轻人（痛苦）
奶奶！！江中！健胃！消食片！
【音乐：“江中健胃消食片”】
奶奶
哦——你早说嘛！就在电视机下面！
【音效：撕包装“啪”】
年轻人（松口气）
哎，奶奶您终于听清了……
奶奶（笑）
吃撑了就靠它呗，家里常备的！
【轻松音乐起】
旁白
吃撑别硬扛，嚼两片就轻松。
江中健胃消食片——过年必备，家门口的安心。

### 电视广告文案
图书馆中，女孩独自坐在窗边，看着面前的书本，许久才翻动一页。拿起手机敲敲打打，最后还是删掉了。她低头看着手机，那些未发出的消息像雨滴一样积压在心头。此刻的她，有些话，不知该对谁说。
女孩离开图书馆，走在回宿舍的路上， 女孩心想“作业deadline越来越近、小组合作出现摩擦……”各种事情堆积在一起，让人透不过气。她找了个长椅坐下。戴上耳机，手指无意识地在手机屏幕上滑动，试图寻找一个出口。“可以和谁说呢？”女孩心想。
DeepSeek的图标出现在屏幕上。她犹豫了片刻，终于点开，输入了那句压在心底的话，“今天好像什么都不顺……”。
片刻后，回复逐句浮现：“感受到你此刻的低落与疲惫！”，“那种‘什么都不顺’的积压感确实很沉重。”，“我们可以试着这样应对……”。
看着这些文字，她的睫毛微微颤动，手指滑动屏幕仔细地看着那些文字。那一刻，DeepSeek接住了她的情绪。看完这些暖心话语，女孩放松下来。抬头望向常被自己忽略的夜景。
“你所思考的，你所在意的”
“DeepSeek，接住你的每一次deep think。”
` },
    { title:'视频脚本 — 一阵风的植愈之旅',name:'一阵风的植愈之旅',type:'脚本',desc:'以风的视角展开植物治愈之旅的视频创意脚本。',
      content:`# 一阵风的植愈之旅

**广告语：**
香气一来，状态醒来

## 核心创意概念
清晨的闹钟只能叫醒身体，但来自衣物的植物香氛，能温柔唤醒状态。超能植愈香氛洗衣液，把10种天然植物精油的清新气息留存在衣物之中。当晨风吹过衣物，香气化作一场“天然植愈之旅”，带女孩从灰暗疲惫的卧室进入莫奈庄园般的植物幻境。她在花香、阳光、微风与植物声中恢复松弛感，重新获得面对一天的能量。

## 故事
### 开头：灰暗早晨
清晨，闹钟响起。

画面是冷灰蓝色。女孩躺在床上，眼下有一点疲惫感。闹钟声音尖锐，像从很远的地方钻进她的耳朵。她伸出手，摸索着按掉闹钟。

她睁开眼，看到天花板。房间很安静，却压得人喘不过气。书桌上有没合上的电脑、堆叠的资料、便利贴、没喝完的水。所有东西都像被抽走了颜色。

女孩试图坐起来，但身体又慢慢倒回床上。她用一只手盖住眼睛，想再躲进被窝里一会儿。

### 转折：风经过衣物
窗外有一阵风吹进来。

窗帘轻轻掀起。镜头转向窗边昨晚洗净晾晒的衣服。衣服原本也是灰白的，但随着风吹过，衣物纤维间开始出现细小的光点。

这些光点不是普通香气，而是植物精油的视觉化。

白鸢尾的花瓣从衣角浮现，水仙的淡黄色光晕轻轻展开，玫瑰花瓣像慢动作一样旋转，白兰的柔白气息和晚香玉的细小花粒汇入风中。香气慢慢汇成一条流动的植物花流。

这条花流带着很轻的高级感，不是五颜六色的糖果风，而是白、浅金、淡粉、柔绿、木质暖棕的色调。这样能贴合“法国白鸢木檀香氛”和“莫奈庄园灵感限定香”的调性。命题单里明确提到产品打造的是莫奈庄园灵感限定香——法国白鸢木檀香氛，要带来沉浸式植物疗愈香氛体验。

### 香气经过房间：灰色被植愈
植物花流从衣物边缘飘出，经过房间。

它经过闹钟，闹钟刺耳的声音变轻；
经过便利贴，便利贴从灰色变回明亮的黄色；
经过电脑屏幕，屏幕上的冷光慢慢暗下去；
经过水杯，水面映出晨光；
经过床边，被子和床单恢复柔软的奶白色。

这里不是简单变彩色，而是要表现：植物香氛正在把生活从高压状态中轻轻松开。

花流最后来到女孩身边，围绕她的手腕、发丝和呼吸。女孩闻到香气，原本紧皱的眉头松开，盖住眼睛的手也慢慢放松。

### 幻境：进入天然植愈之旅
女孩睁开眼。

她发现自己不是躺在床上，而是躺在一片像莫奈花园一样的植物花海中。远处有柔和的水面，近处有白鸢尾、水仙、白兰和玫瑰。风经过花丛，植物轻轻摇晃。

画面不需要很写实，可以用梦幻动画风格表现：花瓣像布料一样轻柔，风像透明丝带一样流动，植物香气像光点一样围绕她。

她坐起来，深深吸气。此时可以出现一个很短的字幕：“一场来自衣物的天然植愈之旅。”

她伸手触碰一朵白鸢尾，花瓣化成柔软衣物的纹理；她走过花海，脚下的花浪像刚洗净的床单一样轻轻起伏。这样可以把“花海”和“洗护产品”连接起来，不会跑成纯自然公益片。

### 回到现实：第二个闹钟响起
第二个闹钟响起。

但这次声音不刺耳，而是和风铃声、鸟鸣声融合在一起。花海慢慢变成卧室天花板上的阳光。女孩睁开眼，看到整个房间已经变暖。

她侧头看向窗边的衣服。衣服在风里轻轻摆动，周围仍然有几粒植物光点。

她笑了一下，坐起身。和开头相比，这次动作很轻快。不是“被迫起床”，而是“状态醒来”。

### 产品露出：自然但明确
女孩走进浴室洗漱。镜头跟着她经过洗衣机，停留在旁边的超能植愈香氛洗衣液。

旁边放着一件刚洗好的衣物。衣物上的植物光点轻轻飘起，汇聚到产品瓶身附近，形成一个小小的植物香氛环。

## 脚本
| 镜号 | 时间   | 画面内容                                                                 | 景别/镜头               | 色彩氛围               | 声音/字幕                                   |
|------|--------|--------------------------------------------------------------------------|-------------------------|------------------------|--------------------------------------------|
| 1    | 0—2s   | 黑屏中闹钟响起，屏幕显示 7:00                                            | 闹钟特写                | 冷灰、压抑             | 刺耳闹钟声                                 |
| 2    | 2—4s   | 女孩从被窝伸手按掉闹钟，艰难睁眼                                         | 手部特写 → 面部近景     | 灰蓝低饱和             | 闹钟停止，房间安静                         |
| 3    | 4—6s   | 女孩视线扫过书桌、电脑、资料、便利贴                                     | 主观镜头/慢摇           | 沉闷、无生气           | 低沉环境音                                 |
| 4    | 6—8s   | 女孩想起身，又倒回床上，用手遮住眼睛                                     | 中景 → 近景             | 压抑灰色               | 字幕：有些早晨，不是不想醒                 |
| 5    | 8—10s  | 窗外微风吹入，窗帘轻轻掀起                                               | 窗帘特写                | 灰色中出现微光         | 微风声进入                                 |
| 6    | 10—12s | 镜头转向窗边晾晒衣物，衣物轻轻摆动                                       | 衣物中近景              | 柔白、浅绿光点出现     | 布料轻响                                   |
| 7    | 12—15s | 衣物上的香气化作植物花流，白鸢尾、水仙、玫瑰、白兰等花瓣浮现             | 微距 → 跟拍             | 白、浅金、淡粉、柔绿   | 字幕：一阵风，带来植物香氛                 |
| 8    | 15—17s | 花流经过房间，灰暗物品逐渐恢复颜色                                       | 跟拍/细节镜头           | 局部转彩               | 音乐开始变柔和                             |
| 9    | 17—19s | 花流围绕女孩，女孩闻到香气，眉头舒展                                     | 环绕镜头 → 面部特写     | 女孩脸上出现暖光       | 深呼吸声                                   |
| 10   | 19—23s | 画面溶解到植物花海，女孩躺在花海中，被花瓣与微风包围                     | 溶解转场 → 大景         | 明亮、梦幻、自然       | 字幕：像走进一场天然植愈之旅               |
| 11   | 23—25s | 女孩坐起，深呼吸，花瓣像柔软衣物一样拂过手边                             | 中景 → 手部特写         | 清新、放松             | 字幕：香气一来，状态醒来                   |
| 12   | 25—27s | 第二个闹钟响起，花海虚化，变成现实中的晨光天花板                         | 转场/主观镜头           | 暖黄、明亮             | 闹钟声变成风铃声                           |
| 13   | 27—28s | 女孩睁眼，看向窗边衣物，微笑后利落起床                                   | 面部近景 → 中景         | 房间变彩色             | 轻快音乐                                   |
| 14   | 28—30s | 产品标版：超能植愈香氛洗衣液、刚洗好的衣物、植物光点、阳光               | 产品特写/定帧           | 干净、高级、植物感     | 字幕：超能植愈香氛洗衣液 / 天然洗护，就是超能 |` },
    { title:'策划案 — 娃哈哈',name:'娃哈哈',type:'策划案',desc:'娃哈哈品牌策划案，市场分析与品牌策略。',
      file:'assets/documents/策划案-娃哈哈策划案.pdf' }
  ]
};

// ==================== DOM 快捷方式 ====================
const $ = s => document.querySelector(s);

// ==================== 渲染 ====================
function renderPhotoGrid(id, items, base) {
  const grid = $(id);
  if (!grid) return;
  grid.innerHTML = items.map((w,i) => `
    <article class="photo-card reveal d${(i%3)+1}">
      <button type="button" data-pimg="${base}${w.file}" data-ptitle="${w.title}" data-pdesc="${w.desc}">
        <img src="${base}${w.file}" alt="${w.title}" loading="lazy" width="400" height="300">
        <div class="card-copy"><h3>${w.title}</h3><p>${w.desc}</p></div>
      </button>
    </article>`).join('');
  // 新渲染的卡片需要注册滚动观察
  observeNewReveals();
  // 重新绑定磁吸
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) bindMagneticAll();
}

function renderProjectGrid(id, items, opts) {
  const grid = $(id);
  if (!grid) return;
  const {isVideo,base} = opts;
  grid.innerHTML = items.map(w => `
    <article class="project-card reveal">
      ${isVideo?`
      <div class="video-cover"
           data-vsrc="${w.file&&w.file.startsWith('http')?w.file:base+(w.file||'')}"
           ${w.bvid?`data-bvid="${w.bvid}"`:''}
           data-vtitle="${w.title}"
           data-vdesc="${w.desc}"
           style="background:linear-gradient(160deg,${w.bg||'#1a1a2e'} 0%,#0d0d14 100%);">
        <div class="video-cover-inner">
          <span class="video-cover-title">${w.cover||w.title}</span>
          <span class="video-cover-tag">MOVIE</span>
        </div>
        <div class="video-cover-play"></div>
      </div>
      `:`
      <a class="project-preview browser-preview${w.cover?' has-cover':''}"
         href="${base}${w.file}" target="_blank" rel="noreferrer"
         data-preview="${w.preview||w.title}">
        ${w.cover
          ? `<img src="${w.cover}" alt="${w.title}" loading="lazy" class="cover-img"><div class="cover-overlay"><span>预览页面 →</span></div>`
          : `<div class="browser-preview-bar"><span></span><span></span><span></span><em>${w.file}</em></div>`
        }
      </a>
      `}
      <div class="project-body">
        <h3>${w.title}</h3><p>${w.desc}</p>
        ${w.tags?`<div class="tag-row">${w.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`:''}
        <a class="demo-link magnetic" href="${isVideo&&w.bvid?'#':base+(w.file||'')}" target="_blank" rel="noreferrer">${isVideo?'播放视频':'打开页面'} →</a>
      </div>
    </article>`).join('');
  observeNewReveals();
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) bindMagneticAll();
}

// 为新渲染的 .reveal 和 .sumi 元素注册 IntersectionObserver
let revealObserver = null;
function observeNewReveals() {
  if (!revealObserver) return;
  document.querySelectorAll('.reveal:not(.reveal-observed), .sumi:not(.sumi-observed), .thin-rule:not(.tr-observed)').forEach(el => {
    el.classList.add(el.classList.contains('reveal')?'reveal-observed':el.classList.contains('sumi')?'sumi-observed':'tr-observed');
    revealObserver.observe(el);
  });
}

/** 渲染文案卡片 — 点击通过 iframe 展示 PDF */
function renderCopyCards() {
  const grid = $('#copyGrid');
  if (!grid) return;
  grid.innerHTML = data.copy.map((item, i) => {
    return `
    <article class="project-card reveal copy-card"
             data-copy="${i}">
      <div class="project-preview browser-preview copy-btn"
           style="display:flex;align-items:center;justify-content:center;width:100%;">
        <span class="copy-type-char">${item.type}</span>
      </div>
      <div class="project-body">
        <h3>${item.name}</h3><p>${item.desc}</p>
        <span class="demo-link">点击预览 →</span>
      </div>
    </article>`;
  }).join('');
  observeNewReveals();
}

/** 文案预览 — 文字直接展示 / PDF canvas 渲染 */
function bindCopyPreview() {
  const dlg = $('#copyDialog');
  if (!dlg) return;

  let pdfDoc = null, currentPage = 1, totalPages = 0;
  const canvas = $('#pdfCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const toolbar = $('#pdfToolbar');
  const curPageEl = $('#pdfCurrentPage');
  const totalPagesEl = $('#pdfTotalPages');
  const prevBtn = $('#pdfPrev');
  const nextBtn = $('#pdfNext');
  const wrap = $('#pdfCanvasWrap');
  const textWrap = $('#copyContentWrap');
  const textEl = $('#copyContentText');
  const ttl = $('#copyDialogTitle');
  const dsc = $('#copyDialogDesc');

  if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/js/pdf.worker.min.js';
  }

  const mdToHtml = t => {
    let html = t;
    // Escape HTML
    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Step 1: Extract pipe tables, replace with placeholders
    const tables = [];
    html = html.replace(/(?:^\|.+\|[ \t]*$\n?)+/gm, match => {
      const rows = match.trim().split(/\n/).filter(r => /\|/.test(r));
      const dataRows = rows.filter(r => !/^[\s]*\|[-| ]+\|[\s]*$/.test(r.trim()));
      if (dataRows.length < 2) return match;
      const idx = tables.length;
      const thead = '<thead><tr>' + dataRows[0].split('|').filter(c => c.trim()).map(c =>
        '<th>' + c.trim() + '</th>').join('') + '</tr></thead>';
      const tbody = '<tbody>' + dataRows.slice(1).map(row =>
        '<tr>' + row.split('|').filter(c => c.trim()).map(c =>
          '<td>' + c.trim() + '</td>').join('') + '</tr>').join('') + '</tbody>';
      tables.push('<table class="md-table">' + thead + tbody + '</table>');
      return '%%TABLE' + idx + '%%';
    });

    // Step 2: Headings
    html = html.replace(/^### (.+)$/gm, '<h4 class="md-h3">$1</h4>');
    html = html.replace(/^## (.+)$/gm, '<hr class="md-rule"><h3 class="md-h2">$1</h3>');
    html = html.replace(/^# (.+)$/gm, '<h3 class="md-h1">$1</h3>');

    // Step 3: Inline formatting
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/`(.+?)`/g, '<code>$1</code>');

    // Step 4: Convert newlines to HTML
    // Double newline → paragraph break
    html = html.replace(/\n{2,}/g, '</p><p>');
    // Single newline → line break within paragraph
    html = html.replace(/\n/g, '<br>');
    // Wrap
    html = '<p>' + html + '</p>';
    // Remove empty paragraphs
    html = html.replace(/<p><br><\/p>/g, '<p></p>');
    html = html.replace(/<p><\/p>/g, '');

    // Step 5: Restore tables
    html = html.replace(/%%TABLE(\d+)%%/g, (_, i) => tables[parseInt(i)]);

    // Step 6: Cleanup — ensure valid HTML structure
    // Remove empty paragraphs
    html = html.replace(/<p><br><\/p>/g, '');
    html = html.replace(/<p><\/p>/g, '');
    // Any block element (table, hr, h3, h4) inside <p> is invalid HTML
    // Split: <p>...<block>... → ...<block><p>...
    html = html.replace(/<p>((?:[^<]|<(?!\/?p>)[^>]*>)*?)(<(?:table|hr|h[34])[\s>])/g, '$1$2');
    html = html.replace(/(<(?:table|hr|h[34])[^>]*>[^<]*<\/(?:table|h[34])>)\s*(?:<br>)?\s*<\/p>/g, '$1');
    html = html.replace(/(<(?:table|hr|h[34])[^>]*>[^<]*<\/(?:table|h[34])>)\s*(?:<br>)?\s*(?!<p>)([^<])/g, '$1<p>$2');
    // Clean leading <br> after <p>
    html = html.replace(/<p><br>/g, '<p>');
    // Clean trailing <br> before </p>
    html = html.replace(/<br><\/p>/g, '</p>');
    // Remove stray empty paragraphs again
    html = html.replace(/<p><\/p>/g, '');
    // Clean up stray <br> between block elements (headings, hr, table)
    html = html.replace(/<\/(h[34]|table)>\s*<br>\s*<(h[34]|hr|table)/g, '</$1><$2');
    html = html.replace(/<br>\s*<(h[34]|hr|table)/g, '<$1');
    html = html.replace(/<\/(h[34]|table)>\s*<br>/g, '</$1>');

    return html;
  };

  const showTextMode = (text) => {
    if (toolbar) toolbar.style.display = 'none';
    if (wrap) wrap.style.display = 'none';
    if (canvas) canvas.style.display = 'none';
    if (textWrap) textWrap.style.display = 'block';
    if (textEl) textEl.innerHTML = mdToHtml(text);
  };

  const showPdfMode = () => {
    if (toolbar) toolbar.style.display = '';
    if (wrap) wrap.style.display = '';
    if (textWrap) textWrap.style.display = 'none';
    if (textEl) textEl.textContent = '';
  };

  const renderPage = (num) => {
    if (!pdfDoc || !canvas || !ctx || !wrap) return;
    pdfDoc.getPage(num).then(page => {
      const wrapW = Math.max(wrap.clientWidth - 48, 280);
      const wrapMaxH = Math.min(window.innerHeight * 0.55, 700);
      const vp = page.getViewport({ scale: 1 });
      const scaleW = wrapW / vp.width;
      const scaleH = wrapMaxH / vp.height;
      const scale = Math.min(scaleW, scaleH, 2);
      const scaledVp = page.getViewport({ scale });
      canvas.width = scaledVp.width;
      canvas.height = scaledVp.height;
      canvas.style.display = 'block';
      page.render({ canvasContext: ctx, viewport: scaledVp }).promise.then(() => {
        currentPage = num;
        if (curPageEl) curPageEl.textContent = num;
        if (prevBtn) prevBtn.disabled = num <= 1;
        if (nextBtn) nextBtn.disabled = num >= totalPages;
      });
    }).catch(err => {
      console.error('PDF render error:', err);
    });
  };

  const openPdf = (url) => {
    if (canvas) canvas.style.display = 'none';
    if (curPageEl) curPageEl.textContent = '…';
    if (totalPagesEl) totalPagesEl.textContent = '…';
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    pdfjsLib.getDocument(url).promise.then(doc => {
      pdfDoc = doc;
      totalPages = doc.numPages;
      currentPage = 1;
      if (totalPagesEl) totalPagesEl.textContent = totalPages;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => renderPage(1));
      });
    }).catch(err => {
      console.error('PDF open error:', url, err);
    });
  };

  const closeDlg = () => {
    try { if (dlg.open) dlg.close(); } catch(e) {}
    // 强制清除遮罩残留：重置内联样式 + 强制重绘
    dlg.removeAttribute('open');
    dlg.style.display = 'none';
    void dlg.offsetHeight; // 强制重绘，确保 ::backdrop 被清除
    dlg.style.display = '';
    // 重置状态
    pdfDoc = null;
    currentPage = 0; totalPages = 0;
    if (canvas && ctx) { try { ctx.clearRect(0, 0, canvas.width||0, canvas.height||0); } catch(e){} canvas.style.display = 'none'; }
    if (curPageEl) curPageEl.textContent = '—';
    if (totalPagesEl) totalPagesEl.textContent = '—';
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
  };

  document.body.addEventListener('click', e => {
    const card = e.target.closest('[data-copy]');
    if (!card) return;
    e.preventDefault();
    const idx = parseInt(card.dataset.copy, 10);
    const item = data.copy[idx];
    if (!item) return;
    if (ttl) ttl.textContent = item.title || '';
    if (dsc) dsc.textContent = item.desc || '';

    if (item.content) {
      showTextMode(item.content);
    } else if (item.file) {
      showPdfMode();
      openPdf(encodeURI(item.file));
    }

    if (typeof dlg.showModal === 'function') dlg.showModal();
  });

  if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); if (currentPage > 1) renderPage(currentPage - 1); });
  if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); if (currentPage < totalPages) renderPage(currentPage + 1); });

  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && currentPage > 1) { e.preventDefault(); renderPage(currentPage - 1); }
    if (e.key === 'ArrowRight' && currentPage < totalPages) { e.preventDefault(); renderPage(currentPage + 1); }
  });

  const cb = dlg.querySelector('.dialog-close');
  if (cb) cb.addEventListener('click', closeDlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (pdfDoc && dlg.open) renderPage(currentPage); }, 300);
  });
}

// ==================== 图片预览 ====================
function bindPreview() {
  const dlg = $('#previewDialog'), img = $('#previewImage'), ttl = $('#previewTitle'), dsc = $('#previewDesc');
  if (!dlg) return;
  document.body.addEventListener('click', e => {
    const btn = e.target.closest('[data-pimg]');
    if (!btn) return;
    img.src = btn.dataset.pimg; ttl.textContent = btn.dataset.ptitle; dsc.textContent = btn.dataset.pdesc;
    if (typeof dlg.showModal === 'function') dlg.showModal();
  });
  const closePreviewDlg = () => {
    try { if (dlg.open) dlg.close(); } catch(e) {}
    dlg.removeAttribute('open');
    dlg.style.display = 'none';
    void dlg.offsetHeight;
    dlg.style.display = '';
  };
  const cb = dlg.querySelector('.dialog-close');
  if (cb) cb.addEventListener('click', closePreviewDlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) closePreviewDlg(); });
}

// ==================== 视频预览 ====================
function bindVideo() {
  const dlg = $('#videoDialog'), plr = $('#videoPlayer'), ttl = $('#videoDialogTitle'), dsc = $('#videoDialogDesc');
  if (!dlg||!plr) return;
  plr.setAttribute('preload', 'metadata');

  const clearBilibili = () => {
    const old = dlg.querySelector('.bilibili-embed');
    if (old) old.remove();
    plr.style.display = '';
  };

  document.body.addEventListener('click', e => {
    const thumb = e.target.closest('[data-vsrc],[data-bvid]');
    if (!thumb) return;
    const bvid = thumb.dataset.bvid;
    if (ttl) ttl.textContent = thumb.dataset.vtitle||'';
    if (dsc) dsc.textContent = thumb.dataset.vdesc||'';

    clearBilibili();

    if (bvid) {
      // Bilibili embed
      plr.style.display = 'none';
      const iframe = document.createElement('iframe');
      iframe.className = 'bilibili-embed';
      iframe.src = 'https://player.bilibili.com/player.html?bvid=' + bvid + '&page=1&high_quality=1';
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups');
      plr.insertAdjacentElement('afterend', iframe);
    } else {
      plr.src = thumb.dataset.vsrc || '';
    }

    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
      if (!bvid) plr.play().catch(()=>{});
    }
  });

  const closeVideo = () => {
    try { if (dlg.open) dlg.close(); } catch(e) {}
    plr.pause();
    clearBilibili();
    // 强制清除遮罩残留
    dlg.removeAttribute('open');
    dlg.style.display = 'none';
    void dlg.offsetHeight;
    dlg.style.display = '';
  };

  const cb = dlg.querySelector('.dialog-close');
  if (cb) cb.addEventListener('click', closeVideo);
  dlg.addEventListener('click', e => { if (e.target===dlg) closeVideo(); });
}
/** 强制关闭 dialog 并清除遮罩残留 */
function forceCloseDialog(dlgEl) {
  if (!dlgEl) return;
  try { if (dlgEl.open) dlgEl.close(); } catch(e) {}
  dlgEl.removeAttribute('open');
  dlgEl.style.display = 'none';
  void dlgEl.offsetHeight;
  dlgEl.style.display = '';
}

window.addEventListener('keydown', e => {
  if (e.key==='Escape') {
    const pd=$('#previewDialog'),vd=$('#videoDialog'),vp=$('#videoPlayer');
    const cd=$('#copyDialog');
    if (pd&&pd.open) forceCloseDialog(pd);
    if (vd&&vd.open) {
      forceCloseDialog(vd);
      if (vp) { vp.pause(); vp.style.display = ''; }
      const bi = vd.querySelector('.bilibili-embed');
      if (bi) bi.remove();
    }
    if (cd&&cd.open) forceCloseDialog(cd);
  }
});

// ==================== 滚动渐显 ====================
function initReveal() {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
    });
  }, { threshold: .08, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.sumi,.reveal,.thin-rule').forEach(el => revealObserver.observe(el));
}

// ==================== 金色圆环光标 (桌面 + 移动) ====================
function initCursor() {
  const cur = $('#cur');
  if (!cur) return;

  const isDesktop = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  if (isDesktop) {
    // 桌面：平滑跟随
    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => {
      document.body.classList.add('cur-ready');
      mx = e.clientX; my = e.clientY;
    });
    function anim() {
      cx += (mx - cx) * 0.28;
      cy += (my - cy) * 0.28;
      cur.style.left = cx + 'px';
      cur.style.top = cy + 'px';
      requestAnimationFrame(anim);
    }
    requestAnimationFrame(anim);

    const hoverSel = 'a,button,.tag,.stat-cell,.pillar,.photo-card button,.hamburger,.copy-card';
    document.addEventListener('mouseover', e => {
      const target = e.target.closest(hoverSel);
      if (target) document.body.classList.add('on-el');
    });
    document.addEventListener('mouseout', e => {
      const target = e.target.closest(hoverSel);
      if (target && !target.contains(e.relatedTarget)) {
        document.body.classList.remove('on-el');
      }
    });
  }

  // 移动端：触摸涟漪
  if (!isDesktop) {
    document.addEventListener('touchstart', e => {
      const touch = e.touches[0];
      if (!touch) return;
      const ripple = document.createElement('div');
      ripple.className = 'touch-ripple';
      ripple.style.left = touch.clientX + 'px';
      ripple.style.top = touch.clientY + 'px';
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    }, { passive: true });
  }
}

// ==================== 磁吸 (仅桌面) ====================
function bindMagneticAll() {
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.querySelectorAll('.magnetic').forEach(el => {
    if (el.dataset.magBound) return;
    el.dataset.magBound='1';
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`;
      el.style.transition = 'transform .1s ease-out';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform='translate(0,0)';
      el.style.transition = 'transform .8s cubic-bezier(.23,1,.32,1)';
    });
  });
}

// ==================== 计数器 ====================
function initCounters() {
  const ease=t=>1-Math.pow(1-t,3);
  document.querySelectorAll('[data-count]').forEach(el => {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting||el.dataset.done) return;
      el.dataset.done='1';
      const target = parseInt(el.dataset.count,10), dur = target>100?2400:1600;
      let start;
      function step(ts) {
        if (!start) start=ts;
        const p = Math.min((ts-start)/dur,1);
        el.textContent = Math.floor(ease(p)*target);
        if (p<1) requestAnimationFrame(step); else el.textContent=target;
      }
      requestAnimationFrame(step);
    },{threshold:.5}).observe(el);
  });
}

// ==================== 滚动效果 ====================
function initScroll() {
  const pg = $('#pg'), nav = $('.site-nav');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (pg) pg.style.width = total>0?(window.scrollY/total)*100+'%':'0%';
    if (nav) nav.classList.toggle('scrolled', window.scrollY>16);
    document.querySelectorAll('.ink-deco').forEach(el => el.style.transform=`translateY(${window.scrollY*.06}px)`);
  },{passive:true});
}

// ==================== 汉堡菜单 (<=639px 手机) ====================
function initHamburger() {
  const btn = $('#hamburger'), menu = $('#navMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', open?'true':'false');
  });

  // 点击菜单项后关闭
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    });
  });

  // 点击页面其他区域关闭
  document.addEventListener('click', e => {
    if (!menu.classList.contains('open')) return;
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }
  });
}

// ==================== 平滑滚动 ====================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const t = document.querySelector(this.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth', block:'start' }); }
    });
  });
}

// ==================== 版权保护 ====================
function initProtection() {
  const isContact = el => el && el.closest('#contact');

  // 右键菜单 — 仅联系方式区域放行
  document.addEventListener('contextmenu', e => {
    if (!isContact(e.target)) { e.preventDefault(); return false; }
  });

  // 文本选择 — 仅联系方式区域放行
  document.addEventListener('selectstart', e => {
    if (!isContact(e.target)) { e.preventDefault(); return false; }
  });

  // 拖拽 — 仅联系方式区域放行
  document.addEventListener('dragstart', e => {
    if (!isContact(e.target)) { e.preventDefault(); return false; }
  });

  // 复制/剪切 — 仅联系方式区域放行
  document.addEventListener('copy', e => {
    if (!isContact(e.target)) { e.preventDefault(); e.clipboardData.setData('text/plain', ''); return false; }
  });
  document.addEventListener('cut', e => {
    if (!isContact(e.target)) { e.preventDefault(); return false; }
  });

  // 键盘快捷键拦截
  document.addEventListener('keydown', e => {
    // 如果焦点在 input/textarea 内，全部放行
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement.isContentEditable) return;
    // 如果在联系方式区域，只放行 Ctrl+C
    if (isContact(document.activeElement) || isContact(e.target)) {
      if (e.ctrlKey && e.key === 'c') return;
    }
    // 拦截: Ctrl+S (保存), Ctrl+P (打印), Ctrl+U (查看源码)
    if (e.ctrlKey && (e.key === 's' || e.key === 'p' || e.key === 'u')) {
      e.preventDefault(); return false;
    }
    // 拦截: Ctrl+Shift+I / F12 (开发者工具)
    if ((e.ctrlKey && e.shiftKey && e.key === 'i') || e.key === 'F12') {
      e.preventDefault(); return false;
    }
  });
}

// ==================== 启动 ====================
function init() {
  renderPhotoGrid('#aigcGrid', data.aigc, 'assets/images/aigc-posters/');
  renderPhotoGrid('#posterGrid', data.posters, 'assets/images/posters/');
  renderProjectGrid('#webGrid', data.web, {base:'assets/pages/'});
  renderProjectGrid('#videoGrid', data.video, {isVideo:true, base:'assets/videos/'});
  renderCopyCards();
  bindPreview(); bindVideo(); bindCopyPreview();
  initReveal(); initCursor(); initCounters(); initScroll();
  bindMagneticAll();
  initProtection();
  initHamburger(); initSmoothScroll();
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
