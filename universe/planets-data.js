const clouds = [
  { key: 'mimoon', name: 'Mimoon', fallback: [38, 38], x: -.12, y: .12, z: -1.0 },
  { key: 'aurora', name: '', fallback: [79, 24], x: .29, y: .26, z: -1.4, color: [.29,.94,.99], phase: .4,
    web: ['主题活动','VIP 专属'], outfit: ['头像框'] },
  { key: 'tide', name: '', fallback: [20, 70], x: -.30, y: -.20, z: -1.8, color: [.77,.45,1], phase: 1.6,
    web: ['榜单挑战','史莱姆系列'], outfit: ['座驾'] },
  { key: 'dusk', name: '', fallback: [74, 82], x: .24, y: -.32, z: -1.1, color: [1,.42,.67], phase: 4.4,
    web: ['真爱系列','家族互动'], outfit: ['座位框'] },
];

const webWorks = [
  {
    "title": "游戏狂欢挑战",
    "cover": "assets/event-29-small.webp",
    "description": "活动期间，每日参与Mimoon Party Game，单日累计游戏消耗超过5,000,000金币，连续完成3天可获得30,000金币！",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/game-fever-challenge/",
    "group": "主题活动"
  },
  {
    "title": "VIP首次开通活动",
    "cover": "assets/event-28-small.webp",
    "description": "活动期间，用户首次开通月VIP，即可获得：VIP专属权益+40,000金币",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/first-vip-bonus/",
    "group": "VIP 专属"
  },
  {
    "title": "“猫头鹰”限定坐骑活动",
    "cover": "assets/event-27-small.webp",
    "description": "活动期间，幸运礼物累计中奖20w金币，即可获得：BlueOwl Kart Dash Ride（15天）＋20,000金币",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/owl-limited-ride-event/",
    "group": "主题活动"
  },
  {
    "title": "真爱降临4 心动加倍",
    "cover": "assets/event-26-small.webp",
    "description": "两人组队，活动期间双方互相赠送幸运礼物消耗超过100w，即可获得限定CP座位框7天+10000金币奖励。",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/true-love-arrives-4/",
    "group": "真爱系列"
  },
  {
    "title": "游戏冲榜活动",
    "cover": "assets/event-25-small.webp",
    "description": "活动期间，进行Lucky Gift榜单的全球排名，第一名，奖励5w金币+任意选择1款星座座位框（30天）",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/game-ranking-event/",
    "group": "榜单挑战"
  },
  {
    "title": "真爱降临3-双人成行",
    "cover": "assets/event-24-small.webp",
    "description": "组队，两人幸运礼物等级相加大于等于6级",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/team-up-for-love/",
    "group": "真爱系列"
  },
  {
    "title": "专属封面定制活动",
    "cover": "assets/event-23-small.webp",
    "description": "开播任务达到LV1及以上，即可解锁抽奖资格——每天抽取10位幸运用户，免费定制你的专属封面，让你的直播间更吸睛！",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/your-cover-your-style/",
    "group": "主题活动"
  },
  {
    "title": "真爱降临2-为爱冲刺",
    "cover": "assets/event-22-small.webp",
    "description": "活动期间幸运礼物等级达到lv3可得座位框/头像框二选一赠送权；幸运礼物等级达到lv4，可得3000金币+整套装扮赠送权",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/race-for-love/",
    "group": "真爱系列"
  },
  {
    "title": "VIP返金币活动",
    "cover": "assets/event-21-small.webp",
    "description": "订阅vip可获得额外金币+专属座位框",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/vip-owl/",
    "group": "VIP 专属"
  },
  {
    "title": "猫头鹰幸运礼物活动",
    "cover": "assets/event-20-small.webp",
    "description": "9月16日–9月18日，送出任意幸运礼物，将根据用户3天内幸运礼物的总收益进行排名，前50名可获得奖励",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/owlrush/",
    "group": "主题活动"
  },
  {
    "title": "Charm冲榜",
    "cover": "assets/event-19-small.webp",
    "description": "9.12-15日，全球魅力榜第一名，可得50000金币+星座座位框赠送权",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/charmrush/",
    "group": "榜单挑战"
  },
  {
    "title": "真爱降临",
    "cover": "assets/event-18-small.webp",
    "description": "活动期间9.10-9.13日，「幸运礼物」任务达到Lv.3的用户，即可解锁「真爱降临」赠送权，把专属座位框送给你的TA，说出你的心意；那些没说出口的话，也可以交给mimoon，我们会替你送达",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/true-love-arrives/?v=2069d5e",
    "group": "真爱系列"
  },
  {
    "title": "活动主播官方招募",
    "cover": "assets/event-17-small.webp",
    "description": "推荐你或者朋友作为官方主播成功入选后，推荐人获得3w金豆奖励，主持人获得2w奖励",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/super-idol-official-recruitment/",
    "group": "主题活动"
  },
  {
    "title": "Say \"Hi\" Challenge",
    "cover": "assets/event-16-small.webp",
    "description": "对每一位进入你直播间的用户说一句“Hi”，主动互动，引导用户为你送出5金币「饼干」礼物，pick你成为“最Nice的主播”。收到「饼干礼物」最多人数的TOP20名主播，即可获得奖励",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/say-hi-challenge/",
    "group": "主题活动"
  },
  {
    "title": "LUcky榜前十活动",
    "cover": "assets/event-15-small.webp",
    "description": "活动三天，每天幸运榜前十的用户（全球榜），每人1w金币+任意选择1款星座座位框（10天）（狮子座 / 处女座 / 天秤座 / 天蝎座）",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/leaderboards/lucky-top-10-challenge/",
    "group": "榜单挑战"
  },
  {
    "title": "Family Leader 挑战赛",
    "cover": "assets/event-14-small.webp",
    "description": "活动期间（28–31日），家族成员送出任意史莱姆系列幸运礼物且触发200倍大奖，按中奖次数排名前3的家族，家族长可自选20名成员每人1000金币，家族长获得Leader专属头像框（10天",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/family-leader/",
    "group": "家族互动"
  },
  {
    "title": "上麦活跃活动",
    "cover": "assets/event-13-small.webp",
    "description": "活动期间（8.26-30日）成功引导20个带有“NEW“座位框 的用户上麦且上麦时长不低于10分钟，即可参与TOP40排名",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/mic-up-challenge/",
    "group": "主题活动"
  },
  {
    "title": "幸运榜单冲榜活动",
    "cover": "assets/event-12-small.webp",
    "description": "8月25日-27日，根据每日 Lucky榜单第一名 发放5w金币+Rainbow Slime & Crown Slime 座位框（7天）赠送机会",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/leaderboards/lucky-ranking-aug25-27/",
    "group": "榜单挑战"
  },
  {
    "title": "史莱姆家族活动",
    "cover": "assets/event-11-small.webp",
    "description": "活动期间，根据各家族开启宝箱总次数进行排名统计（包含：幸运礼物宝箱 + 游戏宝箱），排名前 3的家族 可选出 20名家族成员 获得以下奖励：\n● 蓝色史莱姆头像框 × 7天\n● 💰 每人 1000 金币",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/slime-family-event/",
    "group": "史莱姆系列"
  },
  {
    "title": "魅力榜单活动",
    "cover": "assets/event-10-small.webp",
    "description": "活动期间，将根据每日全球魅力榜单排名进行统计，榜单前三名可获得额外奖励：\n🥇 第1名获得：200,000金币\n🥈 第2名获得：150,000金币\n🥉 第3名获得：100,000金币",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/leaderboards/global-charm-ranking-challenge/",
    "group": "榜单挑战"
  },
  {
    "title": "幸运榜单活动",
    "cover": "assets/event-09-small.webp",
    "description": "活动期间，根据每日 Lucky榜单排名 给1-3名发放座位框奖励",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/lucky-ranking-event/",
    "group": "榜单挑战"
  },
  {
    "title": "MIMOON舞蹈模仿赛",
    "cover": "assets/event-08-small.webp",
    "description": "模仿MIMOON人的舞蹈视频并发布社交软件，优秀者可获得专属坐骑+5000金币",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/mimoon-dance-challenge/",
    "group": "主题活动"
  },
  {
    "title": "Win Big! Get a Slime Ride! 赢大奖，拿史莱姆座驾",
    "cover": "assets/event-07-small.webp",
    "description": "活动期间，用户赠送任意 Slime Lucky Gift，累计 2次中得200X大奖，即可获得 15天 Blue Slime Ride（蓝色史莱姆座驾）。",
    "url": "https://d1m0okuba9ph2x.cloudfront.net/campaigns/win-big-get-a-slime-ride/",
    "group": "史莱姆系列"
  },
  {
    "title": "Slime Couple Event史莱姆CP活动",
    "cover": "assets/event-06-small.webp",
    "description": "活动期间，用户任意一天完成 Lv.2 直播时长任务，自己和CP双方都可获得 7天史莱姆CP座位框；完成 Lv.6 则双方可获得 1个月座位框并登上Mimoon展示位，无需报名即可参与。",
    "url": "https://d3q1f6luw4nkfq.cloudfront.net/campaigns/slime-couple-event/",
    "group": "史莱姆系列"
  },
  {
    "title": "Family Invite Challenge 家族邀请挑战",
    "cover": "assets/event-05-small.webp",
    "description": "活动期间按各家族成员累计邀请的有效新用户数排名，前3名家族分别可获得3个、2个、1个为期7天的VIP名额，虚假或异常账号不计入邀请数据",
    "url": "https://d3q1f6luw4nkfq.cloudfront.net/campaigns/family-invite-challenge/",
    "group": "家族互动"
  },
  {
    "title": "史莱姆限定座驾活动",
    "cover": "assets/event-04-small.webp",
    "description": "活动期间，累计送出史莱姆幸运礼物≥20,000金币，即可获得：\n💙 蓝色史莱姆座驾（15天）",
    "url": "https://d3q1f6luw4nkfq.cloudfront.net/campaigns/slime-limited-ride-event/",
    "group": "史莱姆系列"
  },
  {
    "title": "史莱姆许愿战",
    "cover": "assets/event-03-small.webp",
    "description": "新史莱姆幸运礼物上线，送粉/蓝史莱姆支持对应奖励，活动结束后累计赠送数多的一方获得对应奖励",
    "url": "https://d3q1f6luw4nkfq.cloudfront.net/campaigns/slime-wish-battle/",
    "group": "史莱姆系列"
  },
  {
    "title": "家族许愿",
    "cover": "assets/event-02-small.webp",
    "description": "开启家族宝箱数前三家族可许愿回归月亮宝藏活动或幸运礼物王活动",
    "url": "http://mimoon-website.connectsph.com/campaigns/make-a-wish/",
    "group": "家族互动"
  },
  {
    "title": "Partner Up & WinCP组队冲榜",
    "cover": "assets/event-01-small.webp",
    "description": "CP双方共同完成 Lucky Gift Rewards等级目标（双方等级相加达到 Lv.5），即可获得 3天CP头像框、CP海报推广、3,000金豆/人。",
    "url": "http://mimoon-website.connectsph.com/campaigns/partner-up-win/",
    "group": "榜单挑战"
  }
];

const outfitWorks = [
  {
    "title": "蓝色头像框",
    "cover": "assets/avatar-blue-2-cover.webp",
    "group": "头像框",
    "motion": "assets/frame-blue-pag-quick-preview.webp"
  },
  {
    "title": "Super Idol",
    "cover": "assets/frame-04.webp",
    "group": "头像框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/frame-04-quick-preview.webp"
  },
  {
    "title": "Blue Slime",
    "cover": "assets/frame-01-hd-cover.webp",
    "group": "头像框"
  },
  {
    "title": "Leader",
    "cover": "assets/frame-02-leader-cover.webp",
    "group": "头像框"
  },
  {
    "title": "Newcomer",
    "cover": "assets/frame-03-hd-cover.webp",
    "group": "头像框"
  },
  {
    "title": "True love avatar",
    "cover": "assets/frame-05-hd-cover.webp",
    "group": "头像框"
  },
  {
    "title": "Adoring Owls (Tangerine)",
    "cover": "assets/seat-01.webp",
    "group": "座位框",
    "motion": "assets/seat-01-quick-preview.webp"
  },
  {
    "title": "Adoring Owls (Violet)",
    "cover": "assets/seat-02.webp",
    "group": "座位框",
    "motion": "assets/seat-02-quick-preview.webp"
  },
  {
    "title": "Crown Slime",
    "cover": "assets/seat-03.webp",
    "group": "座位框",
    "motion": "assets/seat-03-quick-preview.webp"
  },
  {
    "title": "Game owl",
    "cover": "assets/seat-04.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-04-quick-preview.webp"
  },
  {
    "title": "Guitar owl",
    "cover": "assets/seat-05.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-05-quick-preview.webp"
  },
  {
    "title": "Halloween seat frame",
    "cover": "assets/seat-06.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-06-quick-preview.webp"
  },
  {
    "title": "Mimoon Lucky Club",
    "cover": "assets/seat-07.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-07-quick-preview.webp"
  },
  {
    "title": "Rainbow Slime",
    "cover": "assets/seat-09.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-09-quick-preview.webp"
  },
  {
    "title": "Reading owl",
    "cover": "assets/seat-10.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-10-quick-preview.webp"
  },
  {
    "title": "Sleeping owl",
    "cover": "assets/seat-11.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-11-quick-preview.webp"
  },
  {
    "title": "True Love",
    "cover": "assets/seat-13.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-13-quick-preview.webp"
  },
  {
    "title": "绿色史莱姆",
    "cover": "assets/seat-14.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-14-quick-preview.webp"
  },
  {
    "title": "黄色史莱姆",
    "cover": "assets/seat-15.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-15-quick-preview.webp"
  },
  {
    "title": "白羊座",
    "cover": "assets/seat-16.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-16-quick-preview.webp"
  },
  {
    "title": "金牛座",
    "cover": "assets/seat-17.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-17-quick-preview.webp"
  },
  {
    "title": "双子座",
    "cover": "assets/seat-18.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-18-quick-preview.webp"
  },
  {
    "title": "巨蟹座",
    "cover": "assets/seat-19.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-19-quick-preview.webp"
  },
  {
    "title": "狮子座",
    "cover": "assets/seat-20.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-20-quick-preview.webp"
  },
  {
    "title": "处女座",
    "cover": "assets/seat-21.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-21-quick-preview.webp"
  },
  {
    "title": "天秤座",
    "cover": "assets/seat-22.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-22-quick-preview.webp"
  },
  {
    "title": "天蝎座",
    "cover": "assets/seat-23.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-23-quick-preview.webp"
  },
  {
    "title": "射手座",
    "cover": "assets/seat-24.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-24-quick-preview.webp"
  },
  {
    "title": "摩羯座",
    "cover": "assets/seat-25.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-25-quick-preview.webp"
  },
  {
    "title": "水瓶座",
    "cover": "assets/seat-26.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-26-quick-preview.webp"
  },
  {
    "title": "双鱼座",
    "cover": "assets/seat-27.webp",
    "group": "座位框",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/seat-27-quick-preview.webp"
  },
  {
    "title": "Newcomer",
    "cover": "assets/seat-08-hd-cover.webp",
    "group": "座位框"
  },
  {
    "title": "Super Idol",
    "cover": "assets/seat-12-hd-cover.webp",
    "group": "座位框"
  },
  {
    "title": "BlueOwl Kart Dash",
    "cover": "assets/ride-01-hd-cover.webp",
    "group": "座驾",
    "motion": "assets/ride-01-mobile-preview.webp"
  },
  {
    "title": "Halloween Pumpkin Ride",
    "cover": "assets/ride-02-hd-cover.webp",
    "group": "座驾",
    "motion": "assets/ride-02-mobile-preview.webp"
  },
  {
    "title": "JOJO Exclusive Vehicle",
    "cover": "assets/ride-03-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-03-mobile-preview.webp"
  },
  {
    "title": "Joney‘s Exclusive Vehicle",
    "cover": "assets/ride-04-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-04-mobile-preview.webp"
  },
  {
    "title": "Jummybaby‘s Exclusive Vehicle",
    "cover": "assets/ride-05-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-05-mobile-preview.webp"
  },
  {
    "title": "True Love Ride",
    "cover": "assets/ride-06-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-06-mobile-preview.webp"
  },
  {
    "title": "choiceme's exclusive vehicle",
    "cover": "assets/ride-07-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-07-mobile-preview.webp"
  },
  {
    "title": "dhar’s exclusive vehicle",
    "cover": "assets/ride-08-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-08-mobile-preview.webp"
  },
  {
    "title": "owl partner",
    "cover": "assets/ride-09-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-09-mobile-preview.webp"
  },
  {
    "title": "sel exclusive vehicle",
    "cover": "assets/ride-10-hd-cover.webp",
    "group": "座驾",
    "motion": "https://rito-source.github.io/Ritos-work-site/assets/outfits/ride-10-mobile-preview.webp"
  },
  {
    "title": "Blue Slime",
    "cover": "assets/ride-11-hd-cover.webp",
    "group": "座驾",
    "motion": "assets/ride-11-mobile-preview.webp"
  }
];

const planetCatalog = [
  { key: 'web', name: '网页', distance: 2.55, angle: 3.53, size: .82,
    colors: [[.22, .12, .59], [.80, .67, 1]], bands: 0, works: webWorks },
  { key: 'outfit', name: '虚拟装扮', distance: 2.80, angle: .44, size: .88,
    colors: [[.06, .30, .42], [.49, .96, .91]], bands: 1, works: outfitWorks },
];
