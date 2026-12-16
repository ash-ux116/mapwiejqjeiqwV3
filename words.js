/* =====================================================================
   EDIT THE WORDS HERE.
   Every booth has an English (en) and a Chinese (zh) version.
   name  = big title on the card      label = short name on the map ("\n" starts a new line)
   about = what visitors can do       fact  = "Did you know?" (leave out if none)
   src   = where the fact comes from
   Keep the quotation marks and commas. Save the file, then refresh the TV and upload the folder again for phones.
   ===================================================================== */
const SCREEN = {
  en: { title:'Event\nMap', hint:'Tap any booth to find out more', here:'You are here!', back:'Close',
        know:'Did you know?', 
        scan:'Scan for the map on your phone', scanTo:'Scan for the route on your phone', noqr:'Staff: add the phone website address in settings.js', source:'Source: ',
        stage:'Stage', fire:'Fire escape', exit:['ServiceSG exit','NOT for','ESCAPE'], corridor:'Corridor',
        zones:{ heritage:'Heritage Discovery Village', roots:'Roots & Crafts Pavilion', wishes:'Our Wishes, Our Future', bloom:'Tomorrow in Bloom' }, by:'by ' },
  zh: { title:'活动\n地图', hint:'点一点摊位，了解更多', here:'您在这里！', back:'关闭',
        know:'您知道吗？', 
        scan:'扫一扫，把地图带着走', scanTo:'扫一扫，用手机看路线', noqr:'工作人员：请在 settings.js 填入手机网站地址', source:'资料来源：',
        stage:'舞台', fire:'紧急出口', exit:['ServiceSG 出口','非紧急','逃生出口'], corridor:'走廊',
        zones:{ heritage:'文化遗产探索村', roots:'寻根手艺馆', wishes:'我们的心愿，我们的未来', bloom:'明日绽放' }, by:'合作伙伴：' }
};
/* words used only on the phone page and the printed booth signs */
const PHONE = {
  en: { you:'You are at', go:'Going to', big:'The big map screen', spot:'My spot on the map', tapMap:'Tap the map', tapYou:'Tap the map where you are now', tapGo:'Now tap the booth you want to go to', ready:'Follow the pink dots',
        same:'You are already here. Tap a different booth.', outside:'Please tap inside the event area.', swipe:'Swipe the map sideways to see more', whole:'Whole map', zoom:'Zoom in', services:'Event services', more:'More to play', list:'All booths', arrived:'I have arrived', near:'Nearest to you', done:'Visited',
        gps:'Find me with GPS', gpsWait:'Finding you…', gpsBad:'GPS is not precise enough here. Tap the map where you are now.', gpsNo:'We could not get your location. Tap the map where you are now.', gpsOk:'GPS position, accurate to about', me:'GPS position',
        getting:'Not at Our Tampines Hub yet?', maps:'Open directions in Google Maps', sign:'Scan here to find your way to the next booth' },
  zh: { you:'您在', go:'您要去', big:'地图大屏幕', spot:'地图上的位置', tapMap:'点一点地图', tapYou:'请在地图上点您现在的位置', tapGo:'再点您想去的摊位', ready:'跟着粉红点走',
        same:'您已经在这里。请点另一个摊位。', outside:'请点活动范围内的位置。', swipe:'左右滑动地图，查看更多', whole:'看全图', zoom:'放大', services:'活动服务', more:'更多游戏', list:'所有摊位', arrived:'我到了', near:'离您最近', done:'去过了',
        gps:'用 GPS 定位', gpsWait:'正在定位…', gpsBad:'这里的 GPS 不够准确。请在地图上点您现在的位置。', gpsNo:'无法取得您的位置。请在地图上点您现在的位置。', gpsOk:'GPS 位置，误差约', me:'GPS 位置',
        getting:'还没到 Our Tampines Hub？', maps:'用 Google 地图导航', sign:'扫一扫，找路去下一个摊位' }
};
/* Partners. To show a logo, put the picture in the folder and write its file name in logo, for example 'logo-sensetime.png'. */
const PARTNERS = {
  sensetime: { name:'SenseTime', logo:'' },
  eltov:     { name:'Eltov Singapore Pte Ltd', logo:'' }
};
/* sub = small line under the title      by = partner from the list above */
const BOOTHS = {
  register: {
    en:{ name:'Registration Booth', label:'Registration', about:'Start here! Register for the event before you explore the booths.' },
    zh:{ name:'登记处', label:'登记处', about:'从这里开始！请先登记，再去逛各个摊位。' } },
  info: {
    en:{ name:'Information Booth', label:'Information', about:'Have a question? Our crew is here to help you find your way.' },
    zh:{ name:'咨询处', label:'咨询处', about:'有问题吗？工作人员很乐意为您带路和解答。' } },
  redeem: {
    en:{ name:'Redemption Booth', label:'Redemption', about:'Finished exploring? Make your redemption here. Our crew can tell you what you need.' },
    zh:{ name:'兑换处', label:'兑换处', about:'逛完摊位了吗？请到这里兑换。工作人员会告诉您需要准备什么。' } },
  toilet: {
    en:{ name:'Toilets', label:'Toilets', about:'Enter from the corridor beside the Bouncy Castle.' },
    zh:{ name:'洗手间', label:'洗手间', about:'请从充气城堡旁的走廊进入。' } },

  /* ----- Heritage Discovery Village ----- */
  panels: {
    en:{ name:'Tampines Through the Lens', label:'Tampines Through the Lens', sub:'Photography Exhibition', about:'Walk through our photo gallery and see Tampines in pictures.',
         fact:'Tampines was named after the tempinis tree.', src:'National Parks Board (NParks)' },
    zh:{ name:'镜头下的淡滨尼', label:'镜头下的淡滨尼', sub:'摄影展', about:'走进摄影展，从一张张照片认识淡滨尼。',
         fact:'淡滨尼（Tampines）的名字来自 tempinis 树。', src:'国家公园局 (NParks)' } },
  castle: {
    en:{ name:'Back to the 80s Bouncy Castle', label:'Back to the 80s\nBouncy Castle', about:'Jump back to the 80s! Join the queue and wait for your turn to bounce.' },
    zh:{ name:'重返80年代充气城堡', label:'重返80年代\n充气城堡', about:'一起跳回80年代！请排队等候，轮流玩乐。' } },
  jenga: {
    en:{ name:'Giant Jenga', label:'Giant\nJenga', about:'Slide out a block and place it on top. How long can you keep the tower standing?' },
    zh:{ name:'巨型叠叠乐', label:'巨型\n叠叠乐', about:'抽出一块积木，再放到最上面。您能让高塔屹立多久？' } },
  five: {
    en:{ name:'Giant Five Stones', label:'Giant Five\nStones', about:'A childhood favourite, now in giant size. Toss one stone, pick up another, then catch the first before it lands.',
         fact:'Five stones was popular with kampong girls, who played with real stones.', src:'National Library Board (NLB), Singapore Infopedia' },
    zh:{ name:'巨型五石子', label:'巨型\n五石子', about:'童年游戏变大了！抛起一颗，捡起另一颗，再接住落下的那颗。',
         fact:'五石子曾深受甘榜女孩喜爱，当时她们用的是真的石子。', src:'国家图书馆管理局 (NLB) Singapore Infopedia' } },

  /* ----- Roots & Crafts Pavilion ----- */
  badge: {
    en:{ name:'Colour Your Own Badge', label:'Colour Your\nOwn Badge', about:'Choose a Chinese or Eurasian flower design, colour it in and make it into your own badge.' },
    zh:{ name:'彩绘我的徽章', label:'彩绘\n我的徽章', about:'选一款华族或欧亚裔的花卉图案，涂上颜色，做成属于自己的徽章。' } },
  glitter: {
    en:{ name:'Rangoli Glitter Art', label:'Rangoli\nGlitter Art', about:'Wear a sparkling glitter tattoo inspired by Indian rangoli patterns.',
         fact:'The word rangoli means an array of colours in Sanskrit.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'Rangoli 闪粉彩绘', label:'Rangoli\n闪粉彩绘', about:'画上以印度 rangoli 图案为灵感的闪粉纹身。',
         fact:'“Rangoli”在梵文里的意思是“一系列色彩”。', src:'国家文物局 (NHB) Roots.gov.sg' } },
  ketupat: {
    en:{ name:'Ketupat Ribbon Weaving', label:'Ketupat\nRibbon\nWeaving', about:'Try your hand at weaving a ketupat out of ribbon.',
         fact:'Ketupat is a rice cake cooked in a small pouch woven from young coconut leaves.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'缎带编织马来粽（Ketupat）', label:'缎带编织\n马来粽', about:'动手试试，用缎带编出马来粽。',
         fact:'马来粽（ketupat）是把米装进嫩椰叶编成的小袋里煮成的米糕。', src:'国家文物局 (NHB) Roots.gov.sg' } },

  /* ----- Our Wishes, Our Future ----- */
  wishing: {
    en:{ name:'Digital Wishing Wall', label:'Digital Wishing Wall', about:'Plant a wish, nurture our dreams and grow a brighter future for Singapore. Together, Our Wishes Take Root and Our Future Blossoms!' },
    zh:{ name:'数码许愿墙', label:'数码许愿墙', about:'种下一个心愿，滋养我们的梦想，为新加坡培育更美好的未来。让我们的心愿一起扎根，让我们的未来一同绽放！' } },

  /* ----- Tomorrow in Bloom ----- */
  obstacle: {
    en:{ name:'Robo Obstacle Challenge', label:'Robo\nObstacle\nChallenge', about:'Guide a robot through the obstacle course. Can you make it to the end?' },
    zh:{ name:'机器人障碍挑战赛', label:'机器人\n障碍\n挑战赛', about:'带领机器人闯过重重障碍。您能顺利到达终点吗？' } },
  soccer: {
    en:{ name:'Robo Soccer Showdown', label:'Robo Soccer Showdown', about:'Take control of a robot, chase the ball and score a goal!' },
    zh:{ name:'机器人足球对决', label:'机器人足球对决', about:'操控机器人，追球、射门、进球！' } },
  xiangqi: {
    en:{ name:'Chinese Chess', label:'Chinese\nChess', by:'sensetime', about:'Sit down for a round of xiangqi with family, or with someone new.',
         fact:'The cannon can only capture a piece when there is another piece in between.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'中国象棋', label:'中国象棋', by:'sensetime', about:'坐下来，和家人或新朋友下一盘象棋。',
         fact:'“炮”吃子时，中间必须隔着另一枚棋子。', src:'国家文物局 (NHB) Roots.gov.sg' } },
  tree: {
    en:{ name:'Tampines Tree Quest', label:'Tampines\nTree Quest', about:'Play our game! Collect all 3 tree parts and grow our Tampines Tree.' },
    zh:{ name:'淡滨尼大树寻宝', label:'淡滨尼\n大树寻宝', about:'一起来玩游戏！集齐树的3个部分，让我们的淡滨尼大树茁壮成长。' } },
  chess: {
    en:{ name:'English Chess', label:'English\nChess', by:'sensetime', about:'Plan your moves, protect your king and challenge someone to a game.' },
    zh:{ name:'国际象棋', label:'国际象棋', by:'sensetime', about:'步步为营，保护国王，来对弈一局。' } },
  photo: {
    en:{ name:'AI Photobooth', label:'AI\nPhotobooth', sub:'Dress Up Through Time', by:'eltov', about:'Dress up through time at our interactive photo booth, and see how AI transforms your photo.' },
    zh:{ name:'AI 照相亭', label:'AI\n照相亭', sub:'穿越时空变装', by:'eltov', about:'在互动照相亭里穿越时空变装，看看人工智能如何为您的照片变身。' } },

  foosball: {
    en:{ name:'Foosball', label:'Foosball', about:'Grab a friend, spin the rods and score. There are 3 tables to play on.' },
    zh:{ name:'桌上足球', label:'桌上足球', about:'约上朋友，转动球杆，比一比谁进球多。现场有3张球桌。' } }
};
