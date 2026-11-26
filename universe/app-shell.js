// planets-data.js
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

;
// universe.js
const galaxy = document.querySelector('.galaxy');
const overview = document.querySelector('.overview');
const station = document.querySelector('.station');
const universe = document.querySelector('.universe');
const galleryCanvas = station.querySelector('.gallery-canvas');
const stationTitle = document.querySelector('#station-title');
const outfitFilters = station.querySelector('.outfit-filters');
const runway = station.querySelector('.gallery-runway');
const distance = runway.querySelector('.runway-distance');
const field = runway.querySelector('.work-field');
const hud = document.querySelector('.hud');
const systemBack = hud.querySelector('.icon-orbit');
const preview = document.querySelector('#work-preview');
const stage = document.querySelector('#preview-stage');
const previewTitle = document.querySelector('#preview-title');
const link = document.querySelector('#preview-link');
const description = document.querySelector('#preview-description');
const message = document.querySelector('#preview-message');
const planetLinks = new Map();
let destinationTimer = null;
const compact = matchMedia('(max-width: 700px)');
let flightFrame = 0;
let galleryCards = [];
let galleryZoom = .5;
let renderedGalleryZoom = .5;
let galleryZoomFocus = null;
let lastFlightTime = 0;
let meshWorks = [];
let pinch = null;
const galleryTouches = new Map();
let flightDrag = null;
let flightPan = 0;
let flightYaw = 0;
let flightPitch = 0;
let blockDragClick = false;
let meshGallery = null;
let galleryLoading = null;

function ensureGalleryRenderer() {
  if (meshGallery || galleryLoading) return;
  const download = typeof createGalleryScene === 'function' ? Promise.resolve() : new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'gallery-scene.js?v=extended-zoom';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  galleryLoading = download.then(() => {
    meshGallery = createGalleryScene(galleryCanvas, requestFlight, () => {
      meshGallery = null;
      showGalleryCanvas(false);
      document.dispatchEvent(new CustomEvent('universe:destination', { detail: document.body.dataset.station }));
      requestFlight();
    });
    if (station.hidden || !meshGallery) return;
    showGalleryCanvas(true);
    resizeFlight();
    document.dispatchEvent(new CustomEvent('universe:destination', { detail: document.body.dataset.station }));
  }).catch(error => {
    console.warn('3D preview unavailable', error?.name ?? 'NetworkError');
  }).finally(() => { galleryLoading = null; });
}
const outfitCategories = [
  { label: '头像框', icon: 'icon-frame', group: '头像框', drawing: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="2.6"/><path d="M6.7 18c.7-2.5 2.5-3.8 5.3-3.8s4.6 1.3 5.3 3.8"/>' },
  { label: '座位框', icon: 'icon-seat', group: '座位框', drawing: '<path d="M6 11V6.5A3.5 3.5 0 0 1 9.5 3h5A3.5 3.5 0 0 1 18 6.5V11M7 20v-2m10 2v-2M6 13h12"/><path d="M6 10.5a2 2 0 0 0-3 1.7V16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3.8a2 2 0 0 0-3-1.7V14H6z"/>' },
  { label: '座驾', icon: 'icon-ride', group: '座驾', drawing: '<path d="m5 10 1.6-4.3A2.6 2.6 0 0 1 9 4h6a2.6 2.6 0 0 1 2.4 1.7L19 10M5 18v2m14-2v2M3 10h18M4 14h2m12 0h2"/><rect x="3" y="10" width="18" height="8" rx="2.5"/>' },
];

function makeCategoryIcon(drawing) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  icon.innerHTML = drawing;
  return icon;
}

function makeDestination(className, name, href, showName = true) {
  const entry = document.createElement('a');
  entry.className = className + ' spatial-link';
  entry.href = href;
  entry.setAttribute('aria-label', name);
  const label = document.createElement('span');
  label.className = 'spatial-name';
  label.textContent = showName ? name : "";
  label.setAttribute('aria-hidden', 'true');
  entry.append(label);

  return entry;
}

for (const cloud of clouds) {
  const named = cloud.key === 'mimoon';
  const entry = named ? makeDestination('cloud-link', 'Mimoon', '#mimoon') : document.createElement('span');
  if (!named) {
    entry.className = 'cloud-link';
    entry.setAttribute('aria-hidden', 'true');
  }
  entry.classList.toggle('unnamed-cloud', !named);
  entry.dataset.cloud = cloud.key;
  entry.style.setProperty('--fallback-x', cloud.fallback[0] + '%');
  entry.style.setProperty('--fallback-y', cloud.fallback[1] + '%');
  const color = cloud.color?.map(channel => Math.round(channel * 255)).join(',') ?? '255,198,148';
  entry.style.setProperty('--cloud-color', 'rgb(' + color + ')');
  if (cloud.key === 'mimoon') entry.classList.add('cloud-main');
  if (named) entry.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    clearTimeout(destinationTimer);
    document.dispatchEvent(new CustomEvent('universe:focus-cloud', { detail: cloud.key }));
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 720;
    destinationTimer = setTimeout(() => { location.hash = cloud.key; }, delay);
  });
  galaxy.querySelector('.cloud-destinations').append(entry);
}

for (const planet of planetCatalog) {
  const entry = makeDestination('planet', planet.name, '#mimoon/' + planet.key);
  entry.dataset.planet = planet.key;
  entry.style.setProperty('--fallback-x', planet.key === 'web' ? '30%' : '70%');
  entry.style.setProperty('--fallback-y', planet.key === 'web' ? '57%' : '43%');
  const color = planet.colors[1].map(channel => Math.round(channel * 255)).join(',');
  entry.style.setProperty('--planet-color', 'rgb(' + color + ')');
  const core = document.createElement('span');
  core.className = 'planet-core';
  entry.prepend(core);
  overview.querySelector('.destinations').append(entry);
  planetLinks.set(planet.key, entry);
}

function makeImage(source, name) {
  const img = new Image();
  if (source) img.src = source;
  img.alt = name;
  img.draggable = false;
  return img;
}

function openWork(work) {
  const cover = makeImage(work.cover, work.title);
  resetPreviewZoom();
  stage.replaceChildren(cover);
  preview.classList.toggle('is-outfit', !work.url);
  previewTitle.textContent = work.title;
  description.textContent = work.description || work.group;
  description.hidden = !work.url;
  link.hidden = !work.url;
  link.parentElement.hidden = !work.url;
  if (work.url) link.href = work.url;
  else link.removeAttribute('href');
  message.hidden = true;
  preview.showModal();

  if (work.motion) {
    const animation = new Image();
    animation.alt = work.title;
    animation.onload = () => {
      if (preview.open && cover.isConnected) cover.replaceWith(animation);
    };
    animation.onerror = () => {
      if (!preview.open || !cover.isConnected) return;
      message.textContent = '动效暂时无法加载。';
      message.hidden = false;
    };
    animation.src = work.motion;
  }
}

function renderFlight(time) {
  flightFrame = 0;
  if (station.hidden) return;
  const lanes = compact.matches ? 2 : 3;
  const rows = Math.ceil(galleryCards.length / lanes);
  const scrollSize = runway.scrollHeight - runway.clientHeight;
  const fraction = scrollSize ? runway.scrollTop / scrollSize : 0;
  const camera = fraction * Math.max(0, rows - 1);

  if (meshGallery) {
    const elapsed = lastFlightTime ? Math.min(34, time - lastFlightTime) : 16;
    lastFlightTime = time;
    renderedGalleryZoom += (galleryZoom - renderedGalleryZoom) * (1 - Math.exp(-elapsed / 40));
    if (Math.abs(galleryZoom - renderedGalleryZoom) < .0001) renderedGalleryZoom = galleryZoom;
    else requestFlight();
    if (renderedGalleryZoom <= 1 && galleryZoom <= 1) galleryZoomFocus = null;
    const positions = meshGallery.render(meshWorks, {
      zoom: renderedGalleryZoom,
      zoomFocus: galleryZoomFocus,
      lanes,
      yaw: flightYaw,
      pitch: flightPitch,
      outfits: field.classList.contains('outfit-flight'),
      focused: galleryCards.findIndex(item => item.card === document.activeElement),
    });
    for (const [index, { card }] of galleryCards.entries()) {
      const point = positions.get(index);
      card.hidden = !point;
      if (!point) continue;
      card.style.setProperty('--x', point.x + '%');
      card.style.setProperty('--y', point.y + '%');
    }
    return;
  }

  for (const [index, { card, image, work }] of galleryCards.entries()) {
    const row = Math.floor(index / lanes);
    const lane = index % lanes;
    const offset = row - camera;
    const visible = offset > -.95 && offset < 3.35;
    card.hidden = !visible;
    if (!visible) continue;
    if (!image.hasAttribute('src')) image.src = work.cover;
    const x = (compact.matches ? [30, 71] : [22, 50, 78])[lane];
    const y = (compact.matches ? [60, 44] : [58, 42, 57])[lane];
    const lift = Math.min(Math.max(offset, 0), 3) * 12;
    const shuffle = row % 2 ? (lane % 2 ? -3 : 3) : 0;
    const depth = Math.min(140, -offset * 440 + lane * 15);
    card.style.setProperty('--x', x + shuffle + '%');
    card.style.setProperty('--y', y - lift + '%');
    card.style.setProperty('--depth', depth + 'px');
    card.style.setProperty('--pitch', lane % 2 ? '-5deg' : '7deg');
    card.style.setProperty('--yaw', (lane - (lanes - 1) / 2) * -15 + 'deg');
    card.style.setProperty('--roll', (index % 2 ? 7 : -8) + 'deg');
    card.style.opacity = String(Math.max(.22, Math.min(1, 1.12 - Math.max(offset, 0) * .23)));
    card.style.zIndex = String(100 - row);
  }
}

function requestFlight() {
  if (!flightFrame) flightFrame = requestAnimationFrame(renderFlight);
}

function resizeFlight() {
  if (station.hidden) return;
  if (meshGallery) {
    distance.style.height = runway.clientHeight + 'px';
    field.style.height = runway.clientHeight + 'px';
    requestFlight();
    return;
  }
  const lanes = compact.matches ? 2 : 3;
  const rows = Math.ceil(galleryCards.length / lanes);
  const gap = Math.min(510, Math.max(240, runway.clientHeight * .58));
  distance.style.height = runway.clientHeight + Math.max(0, rows - 1) * gap + 'px';
  field.style.height = runway.clientHeight + 'px';
  requestFlight();
}

function loadPlanet(planet, cloud, legacyGroup) {
  ensureGalleryRenderer();
  const selection = cloud[planet.key];
  const works = selection ? planet.works.filter(work => selection.includes(work.group)) : planet.works;
  stationTitle.textContent = planet.name;
  field.classList.toggle('outfit-flight', planet.key === 'outfit');
  const isOutfit = planet.key === 'outfit';
  outfitFilters.hidden = !isOutfit;
  outfitFilters.replaceChildren();
  if (isOutfit) {
    const categories = outfitCategories.filter(category => !category.group
      || works.some(work => work.group === category.group));
    const initial = categories.find(item => item.group === legacyGroup)?.group ?? categories[0].group;
    for (const category of categories) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'icon-button spatial-link ' + category.icon;
      button.setAttribute('aria-label', category.label);
      button.setAttribute('aria-pressed', String(category.group === initial));
      const label = document.createElement('span');
      label.className = 'spatial-name';
      label.textContent = category.label;
      label.setAttribute('aria-hidden', 'true');
      button.append(makeCategoryIcon(category.drawing), label);
      button.addEventListener('click', () => {
        for (const filter of outfitFilters.children) {
          filter.setAttribute('aria-pressed', String(filter === button));
        }
        drawGallery(category.group ? works.filter(work => work.group === category.group) : works);
      });
      outfitFilters.append(button);
    }
    drawGallery(initial ? works.filter(work => work.group === initial) : works);
  } else {
    drawGallery(works, legacyGroup);
  }
}

function drawGallery(works, legacyGroup) {
  resetFlightView();
  galleryZoom = .5;
  renderedGalleryZoom = .5;
  galleryZoomFocus = null;
  lastFlightTime = 0;
  meshWorks = works;
  runway.classList.remove('over-model');
  galleryCards = works.map(work => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = work.url ? 'work' : 'work outfit';
    card.hidden = true;
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', work.title);
    const image = makeImage(null, work.title);
    card.append(image);
    card.addEventListener('click', () => openWork(work));
    return { card, image, work };
  });
  field.replaceChildren(...galleryCards.map(item => item.card));
  resizeFlight();
  runway.scrollTop = 0;
  if (legacyGroup) {
    const index = works.findIndex(work => work.group === legacyGroup);
    const lanes = compact.matches ? 2 : 3;
    const rows = Math.ceil(works.length / lanes);
    if (index >= 0 && rows > 1) {
      runway.scrollTop = Math.floor(index / lanes) / (rows - 1) * (runway.scrollHeight - runway.clientHeight);
    }
  }
  requestFlight();
}

const legacyGroups = {
  theme: ['web', '主题活动'], love: ['web', '真爱系列'], family: ['web', '家族互动'],
  ranking: ['web', '榜单挑战'], slime: ['web', '史莱姆系列'], vip: ['web', 'VIP 专属'],
  frame: ['outfit', '头像框'], seat: ['outfit', '座位框'], ride: ['outfit', '座驾'],
};

function showGalleryCanvas(visible) {
  galleryCanvas.hidden = !visible;
  universe.classList.toggle('has-gallery-mesh', visible);
}

function showDestination(moveFocus) {
  clearTimeout(destinationTimer);
  const [key, planetKey] = location.hash.slice(1).split('/');
  const legacy = legacyGroups[key];
  const oldPlanet = key === 'web' || key === 'outfit';
  const cloud = clouds.find(item => item.key === key && item.key === 'mimoon')
    ?? (legacy || oldPlanet || key === 'system' ? clouds[0] : null);
  const planet = cloud ? planetCatalog.find(item => item.key === (planetKey || legacy?.[0] || key)) : null;
  const destination = planet?.key ?? (cloud ? 'system' : 'galaxy');
  if (preview.open) preview.close();
  galaxy.hidden = destination !== 'galaxy';
  overview.hidden = destination !== 'system';
  station.hidden = !planet;
  showGalleryCanvas(Boolean(planet && meshGallery));
  hud.hidden = destination === 'galaxy';
  systemBack.hidden = !planet;
  if (cloud) {
    for (const [name, entry] of planetLinks) entry.href = '#' + cloud.key + '/' + name;
    systemBack.href = '#' + cloud.key;
  }
  if (planet) loadPlanet(planet, cloud, legacy?.[1]);
  else {
    galleryCards = [];
    field.replaceChildren();
  }
  document.body.dataset.station = destination;
  document.body.dataset.cloud = cloud?.key ?? '';
  document.dispatchEvent(new CustomEvent('universe:destination', { detail: destination }));
  if (moveFocus) (planet ? stationTitle : destination === 'system'
    ? overview.querySelector('h2') : galaxy.querySelector('h1')).focus({ preventScroll: true });
}

runway.addEventListener('scroll', requestFlight, { passive: true });
runway.addEventListener('focusin', requestFlight);
runway.addEventListener('focusout', requestFlight);
function setFlightView() {
  field.style.setProperty('--pan-x', flightPan + 'px');
  field.style.setProperty('--lean-y', flightYaw + 'deg');
  field.style.setProperty('--lean-x', flightPitch + 'deg');
  document.dispatchEvent(new CustomEvent('universe:flight-view', {
    detail: { pan: flightPan, yaw: flightYaw, pitch: flightPitch },
  }));
}

function resetFlightView() {
  flightPan = flightYaw = flightPitch = 0;
  setFlightView();
}

const limit = (value, max) => Math.min(max, Math.max(-max, value));

// Trackpads send Ctrl+wheel in Chromium and gesture events in Safari.
function bindDesktopZoom(element, readScale, applyScale, wheelZoom = false) {
  let gestureScale = null;
  element.addEventListener('gesturestart', event => {
    gestureScale = readScale();
    if (gestureScale !== null) event.preventDefault();
  }, { passive: false });
  element.addEventListener('gesturechange', event => {
    event.preventDefault();
    if (gestureScale !== null) applyScale(gestureScale * event.scale, event.clientX, event.clientY);
  }, { passive: false });
  element.addEventListener('gestureend', event => {
    event.preventDefault();
    gestureScale = null;
  }, { passive: false });
  element.addEventListener('wheel', event => {
    if (!wheelZoom && !event.ctrlKey) return;
    const scale = readScale();
    if (scale === null) return;
    event.preventDefault();
    if (gestureScale !== null) return;
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
    const delta = limit(pixels, 120);
    applyScale(scale * Math.exp(-delta * (event.ctrlKey ? .01 : .00162)), event.clientX, event.clientY);
  }, { passive: false });
}

function setGalleryZoom(value, clientX, clientY) {
  if (!Number.isFinite(value)) return;
  if (value > 1 && galleryZoomFocus === null) {
    const box = galleryCanvas.getBoundingClientRect();
    galleryZoomFocus = meshGallery.zoomTarget(
      Number.isFinite(clientX) ? clientX - box.left : box.width / 2,
      Number.isFinite(clientY) ? clientY - box.top : box.height / 2,
    );
  }
  galleryZoom = Math.max(0, value);
  if (galleryZoom <= 1 && renderedGalleryZoom <= 1) galleryZoomFocus = null;
  requestFlight();
}

runway.addEventListener('pointerdown', event => {
  if (meshGallery && event.pointerType === 'touch') {
    runway.setPointerCapture(event.pointerId);
    galleryTouches.set(event.pointerId, [event.clientX,event.clientY]);
    if (galleryTouches.size === 2) {
      const points = [...galleryTouches.values()];
      pinch = { distance: Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1]), zoom: galleryZoom };
      flightDrag = null;
      runway.classList.remove('dragging');
      blockDragClick = true;
      return;
    }
  }
  if (!event.isPrimary || event.button !== 0) return;
  blockDragClick = false;
  flightDrag = {
    id: event.pointerId, x: event.clientX, y: event.clientY,
    top: runway.scrollTop, pan: flightPan, yaw: flightYaw, pitch: flightPitch, moved: false,
  };
});
runway.addEventListener('pointermove', event => {
  if (galleryTouches.has(event.pointerId)) galleryTouches.set(event.pointerId,[event.clientX,event.clientY]);
  if (meshGallery && pinch && galleryTouches.size === 2) {
    const points = [...galleryTouches.values()];
    const spread = Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1]);
    const ratio = spread / Math.max(1, pinch.distance);
    const zoom = pinch.zoom + Math.log(Math.max(.1, ratio)) / 1.8;
    setGalleryZoom(zoom, (points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2);
    return;
  }
  if (flightDrag?.id !== event.pointerId) {
    if (meshGallery && event.pointerType === 'mouse') {
      runway.classList.toggle('over-model', pickArtwork(event) !== null);
    }
    return;
  }
  const x = event.clientX - flightDrag.x;
  const y = event.clientY - flightDrag.y;
  if (!flightDrag.moved) {
    if (Math.hypot(x, y) < 8) return;
    flightDrag.moved = true;
    runway.setPointerCapture(event.pointerId);
    runway.classList.add('dragging');
  }
  if (!meshGallery) runway.scrollTop = flightDrag.top - y * 1.48;
  flightPan = limit(flightDrag.pan + x * .19, compact.matches ? 31 : 75);
  flightYaw = meshGallery
    ? (flightDrag.yaw + x * .39) % 360
    : limit(flightDrag.yaw + x * .095, 38);
  flightPitch = limit(flightDrag.pitch + y * (meshGallery ? .30 : -.035), meshGallery ? 77 : 13);
  setFlightView();
  requestFlight();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
  runway.addEventListener(type, event => {
    if (type === 'pointerleave' && galleryTouches.has(event.pointerId)) return;
    galleryTouches.delete(event.pointerId);
    if (galleryTouches.size < 2) pinch = null;
    if (flightDrag?.id !== event.pointerId) return;
    if (type === 'lostpointercapture' && event.target !== runway) return;
    blockDragClick = flightDrag.moved;
    flightDrag = null;
    runway.classList.remove('dragging');
  });
}
runway.addEventListener('click', event => {
  if (!blockDragClick || !event.detail) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, { capture: true });
runway.addEventListener('click', event => {
  if (!meshGallery || !event.detail || preview.open) return;
  const picked = pickArtwork(event);
  if (picked !== null) openWork(galleryCards[picked].work);
});
function pickArtwork(event) {
  const bounds = galleryCanvas.getBoundingClientRect();
  return meshGallery.pick(event.clientX - bounds.left, event.clientY - bounds.top);
}
runway.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  flightYaw += event.key === 'ArrowLeft' ? -10 : 10;
  if (!meshGallery) flightYaw = limit(flightYaw, 38);
  setFlightView();
  requestFlight();
});
bindDesktopZoom(runway, () => meshGallery ? Math.exp((galleryZoom - .5) * 1.8) : null, (scale, x, y) => {
  if (!meshGallery) return;
  if (!Number.isFinite(scale) || scale <= 0) return;
  setGalleryZoom(.5 + Math.log(scale) / 1.8, x, y);
}, true);
new ResizeObserver(resizeFlight).observe(runway);
compact.addEventListener('change', resizeFlight);
showDestination(false);
window.mimoonNavigationReady = true;
document.querySelector('#load-status').hidden = true;
window.addEventListener('hashchange', () => showDestination(true));
preview.querySelector('.close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
preview.addEventListener('close', () => { if (!preview.open) { stage.replaceChildren(); resetPreviewZoom(); } });


const previewTouches = new Map();
let previewZoom = 1;
let previewPan = [0, 0];
let previewGesture = null;
let renderedPreviewZoom = 1;
let previewFrame = 0;
let lastPreviewTime = 0;

function resetPreviewZoom() {
  previewTouches.clear();
  previewGesture = null;
  previewZoom = 1;
  renderedPreviewZoom = 1;
  lastPreviewTime = 0;
  previewPan = [0, 0];
  updatePreviewZoom();
}

function updatePreviewZoom() {
  if (previewFrame) return;
  previewFrame = requestAnimationFrame(time => {
    previewFrame = 0;
    const elapsed = lastPreviewTime ? Math.min(34, time - lastPreviewTime) : 16;
    lastPreviewTime = time;
    renderedPreviewZoom += (previewZoom - renderedPreviewZoom) * (1 - Math.exp(-elapsed / 40));
    if (Math.abs(previewZoom - renderedPreviewZoom) < .0001) renderedPreviewZoom = previewZoom;
    else updatePreviewZoom();
    stage.style.setProperty('--preview-zoom', renderedPreviewZoom);
    stage.style.setProperty('--preview-x', previewPan[0] + 'px');
    stage.style.setProperty('--preview-y', previewPan[1] + 'px');
  });
}

bindDesktopZoom(stage, () => previewZoom, scale => {
  if (!Number.isFinite(scale) || scale <= 0) return;
  previewZoom = Math.max(1, scale);
  const maxX = stage.clientWidth * (previewZoom - 1) / 2;
  const maxY = stage.clientHeight * (previewZoom - 1) / 2;
  previewPan = [limit(previewPan[0], maxX), limit(previewPan[1], maxY)];
  updatePreviewZoom();
});

function beginPreviewGesture() {
  const points = [...previewTouches.values()];
  if (!points.length) { previewGesture = null; return; }
  const center = points.length > 1
    ? [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2]
    : points[0];
  previewGesture = {
    center, pan: [...previewPan], zoom: previewZoom,
    span: points.length > 1 ? Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]) : 0,
  };
}

stage.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  stage.setPointerCapture(event.pointerId);
  previewTouches.set(event.pointerId, [event.clientX, event.clientY]);
  beginPreviewGesture();
});
stage.addEventListener('pointermove', event => {
  if (!previewTouches.has(event.pointerId) || !previewGesture) return;
  previewTouches.set(event.pointerId, [event.clientX, event.clientY]);
  const points = [...previewTouches.values()];
  const center = points.length > 1
    ? [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2]
    : points[0];
  if (points.length > 1 && previewGesture.span > 0) {
    const span = Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]);
    previewZoom = Math.max(1, previewGesture.zoom * span / previewGesture.span);
  }
  const maxX = stage.clientWidth * (previewZoom - 1) / 2;
  const maxY = stage.clientHeight * (previewZoom - 1) / 2;
  previewPan = [
    Math.max(-maxX, Math.min(maxX, previewGesture.pan[0] + center[0] - previewGesture.center[0])),
    Math.max(-maxY, Math.min(maxY, previewGesture.pan[1] + center[1] - previewGesture.center[1])),
  ];
  updatePreviewZoom();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  stage.addEventListener(type, event => {
    if (!previewTouches.delete(event.pointerId)) return;
    beginPreviewGesture();
  });
}

;
// orbit-scene.js
(() => {
  const universe = document.querySelector('.universe');
  const canvas = universe.querySelector('canvas');
  let gl;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' }); }
  catch { return; }
  if (!gl) return;

  const vertexShader = `
    attribute vec3 position;
    uniform vec3 center;
    uniform float radius;
    uniform vec2 projection;
    uniform vec2 viewOffset;
    uniform float pointSize;
    uniform vec4 diskTransform;
    varying vec2 diskUv;
    varying vec3 normal;
    void main() {
      vec3 point = center + position * radius;
      if (diskTransform.w > -1.5) {
        float x = position.x * diskTransform.x - position.z * diskTransform.y;
        float z = position.x * diskTransform.y + position.z * diskTransform.x;
        point = center + vec3(x,z*diskTransform.z,z*diskTransform.w) * radius;
      }
      diskUv = position.xz * .5 + .5;
      float depth = 9.0 - point.z;
      gl_Position = vec4(point.xy * projection + viewOffset * depth, 1.069 * depth - 2.069, depth);
      gl_PointSize = pointSize;
      normal = position;
    }`;

  const fragmentShader = `
    precision mediump float;
    uniform vec3 darkColor;
    uniform vec3 lightColor;
    uniform vec2 rotation;
    uniform int mode;
    uniform float lineOpacity;
    uniform float bands;
    uniform sampler2D diskImage;
    uniform vec3 diskTint;
    varying vec2 diskUv;
    varying vec3 normal;

    float hash(vec3 p) {
      p = fract(p * 0.319 + vec3(.1, .3, .8));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),
                     mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                     mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
    void main() {
      if (mode == 3) {
        vec4 galaxy = texture2D(diskImage, diskUv);
        float light = dot(galaxy.rgb,vec3(.299,.587,.114));
        float tinted = step(.001,length(diskTint-vec3(1.0)));
        vec3 color = mix(galaxy.rgb,light*diskTint,tinted*.87);
        gl_FragColor = vec4(color, galaxy.a * lineOpacity);
        return;
      }
      if (mode == 2) {
        float falloff = max(0.0, 1.0 - length(gl_PointCoord - .5) * 2.0);
        gl_FragColor = vec4(darkColor, falloff * lineOpacity);
        return;
      }
      if (mode == 1) {
        gl_FragColor = vec4(darkColor, lineOpacity);
        return;
      }
      vec3 n = normalize(normal);
      vec3 p = vec3(n.x * rotation.x + n.z * rotation.y, n.y,
                    n.z * rotation.x - n.x * rotation.y);
      float regions = noise(p * 4.4);
      float detail = noise(p * 14.0 + regions * 0.7);
      float fine = noise(p * 55.0);
      float texture = .55*regions + .32*detail + .13*fine;
      float stripes = .5 + .5 * sin(18.0 * p.y + regions * 1.8);
      texture = mix(texture, texture * .53 + stripes * .47, bands);
      vec3 base = mix(darkColor, lightColor, smoothstep(.2, .8, texture));
      float lit = max(dot(n, normalize(vec3(-.58,.71,.55))), 0.0);
      float rim = pow(max(1.0 - n.z, 0.0), 3.2);
      vec3 warm = mix(vec3(1.0,.70,.48), lightColor + .23, .32);
      vec3 color = base * (.18 + .84 * lit) + warm * (.095 * rim + .14 * rim * lit);
      gl_FragColor = vec4(color, 1.0);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }

  const vertex = compile(gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
  if (!vertex || !fragment) return;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const position = gl.getAttribLocation(program, 'position');
  const uniforms = Object.fromEntries(
    ['center', 'radius', 'projection', 'viewOffset', 'pointSize', 'darkColor', 'lightColor', 'rotation', 'mode', 'lineOpacity', 'bands', 'diskTransform', 'diskImage', 'diskTint']
      .map(name => [name, gl.getUniformLocation(program, name)])
  );
  const orbitSegments = 96;
  const orbitPoints = new Float32Array(orbitSegments * 3);
  const orbitBuffer = gl.createBuffer();
  const sphereBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  const sphere = [];
  const triangles = [];
  const latitudes = 30;
  const longitudes = 48;

  for (let row = 0; row <= latitudes; row++) {
    const latitude = Math.PI * row / latitudes;
    for (let col = 0; col <= longitudes; col++) {
      const longitude = Math.PI * 2 * col / longitudes;
      sphere.push(Math.sin(latitude) * Math.cos(longitude), Math.cos(latitude),
        Math.sin(latitude) * Math.sin(longitude));
      if (row === latitudes || col === longitudes) continue;
      const index = row * (longitudes + 1) + col;
      const next = index + longitudes + 1;
      triangles.push(index, next, index + 1, next, next + 1, index + 1);
    }
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, sphereBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sphere), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(position);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const planets = planetCatalog;
  const orbitDistances = [...new Set(planets.map(planet => planet.distance))];
  const starColors = [[.39,.13,.18],[1,.60,.37]];
  for (const planet of planets) planet.link = universe.querySelector('[data-planet="' + planet.key + '"]');

  gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
  const diskBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,diskBuffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),gl.STATIC_DRAW);
  const diskTexture = gl.createTexture();
  let diskReady = false;
  const diskImage = new Image();
  diskImage.onload = () => {
    if (lost) return;
    gl.bindTexture(gl.TEXTURE_2D,diskTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    let textureSource = diskImage;
    const size = diskImage.naturalWidth;
    if ((size & (size - 1)) !== 0) {
      textureSource = document.createElement('canvas');
      textureSource.width = textureSource.height = 2 ** Math.ceil(Math.log2(size));
      textureSource.getContext('2d').drawImage(diskImage,0,0,textureSource.width,textureSource.height);
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,textureSource);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    diskReady = true;
    requestPaint();
  };
  diskImage.src = matchMedia('(max-width: 700px)').matches
    ? 'assets/spiral-galaxy-512.webp' : 'assets/spiral-galaxy-768.webp';
  const clusterBuffer = gl.createBuffer();
  let seed = 137;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const arms = [];
  const nucleus = [];
  for (let i = 0; i < 5400; i++) {
    const core = i >= 4700;
    const radius = core ? Math.pow(random(), 1.48) * 1.26 : .28 + Math.pow(random(), .86) * 4.2;
    const wing = i % 4 * Math.PI / 2;
    const scatter = (random() + random() - 1) * (.81 / (radius + .28) + .23);
    const angle = core ? random() * Math.PI * 2 : wing + radius * 1.14 + scatter;
    (core ? nucleus : arms).push([radius, angle, (random() + random() - 1) * (core ? .54 : .23)]);
  }
  const nebulae = clouds.filter(cloud => cloud.color);
  const cloudLinks = new Map(clouds.map(cloud => [
    cloud.key, universe.querySelector('[data-cloud="' + cloud.key + '"]'),
  ]));
  const starPalettes = {
    aurora: [[.07,.36,.39],[.54,.96,.78]],
    tide: [[.23,.15,.51],[.75,.68,1]],
    dusk: [[.40,.13,.29],[1,.53,.68]],
  };
  for (const cloud of nebulae) {
    cloud.points = Array.from({ length: 260 }, () => {
      const radius = Math.sqrt(random()) * 1.65;
      const angle = cloud.phase + radius * 1.3 + (random() + random() - 1) * 1.4;
      return [radius, angle, (random() + random() - 1) * .59];
    });
  }
  const clusterPoints = new Float32Array(arms.length * 3);

  const initialPitch = .70;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const mix = (start, end, amount) => start + (end - start) * amount;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let yaw = 0;
  let pitch = initialPitch;
  let drag = null;
  let frame = 0;
  let lost = false;
  let lastTime = 0;
  let textureAngle = 0;
  let selectedCloud = document.body.dataset.cloud;
  let focusedCloud = null;
  let cloudShift = [0,0];
  let atGalaxy = document.body.dataset.station === 'galaxy';
  let galaxyAmount = atGalaxy ? 1 : 0;
  let active = planets.find(planet => planet.key === document.body.dataset.station);
  let selectedField = document.querySelector('.station:not([hidden]) .work-field');
  let tracked = active;
  let approach = active ? 1 : 0;
  let focus = [0, 0, 0];
  let flightView = { pan: 0, yaw: 0, pitch: 0 };

  function positionOnOrbit(angle, distance) {
    const phase = angle + yaw;
    const radial = Math.sin(phase) * distance;
    return [Math.cos(phase) * distance, radial * Math.sin(pitch), radial * Math.cos(pitch)];
  }

  if (active) focus = positionOnOrbit(active.angle, active.distance);

  function relativeToFocus(point) {
    return [point[0] - focus[0], point[1] - focus[1], point[2] - focus[2]];
  }

  function drawSphere(center, radius, colors, angle, bands = 0) {
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.uniform3fv(uniforms.center, center);
    gl.uniform3fv(uniforms.darkColor, colors[0]);
    gl.uniform3fv(uniforms.lightColor, colors[1]);
    gl.uniform2f(uniforms.rotation, Math.cos(angle), Math.sin(angle));
    gl.uniform1f(uniforms.radius, radius);
    gl.uniform1f(uniforms.bands, bands);
    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
  }

  function drawOrbit(center, distance, opacity, angleOffset = 0) {
    if (opacity < .005) return;
    gl.uniform3fv(uniforms.center, center);
    gl.uniform1f(uniforms.lineOpacity, opacity);
    for (let i = 0; i < orbitSegments; i++) {
      const angle = 2 * Math.PI * i / orbitSegments + angleOffset;
      orbitPoints.set(positionOnOrbit(angle, distance), 3 * i);
    }
    gl.bufferData(gl.ARRAY_BUFFER, orbitPoints, gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.LINE_LOOP, 0, orbitSegments);
  }

  function drawCluster(points, color, size, opacity, angle) {
    const tilt = clamp(pitch + .04, .30, 1.3);
    const sine = Math.sin(tilt);
    const cosine = Math.cos(tilt);
    for (let i = 0; i < points.length; i++) {
      const [radius, azimuth, thickness] = points[i];
      const phase = azimuth + angle;
      const radial = Math.sin(phase) * radius;
      const offset = i * 3;
      clusterPoints[offset] = Math.cos(phase) * radius;
      clusterPoints[offset + 1] = radial * sine + thickness * cosine;
      clusterPoints[offset + 2] = radial * cosine - thickness * sine;
    }
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.uniform1f(uniforms.pointSize, size);
    gl.uniform1f(uniforms.lineOpacity, opacity);
    gl.uniform3fv(uniforms.darkColor, color);
    gl.bufferData(gl.ARRAY_BUFFER, clusterPoints.subarray(0, points.length * 3), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.POINTS, 0, points.length);
  }

  function drawDisk(center, size, angle, opacity, tint = [1,1,1]) {
    gl.uniform3fv(uniforms.diskTint,tint);
    const tilt = clamp(pitch, .28, 1.3);
    gl.bindBuffer(gl.ARRAY_BUFFER,diskBuffer);
    gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    gl.uniform4f(uniforms.diskTransform,Math.cos(angle),Math.sin(angle),Math.sin(tilt),Math.cos(tilt));
    gl.uniform3fv(uniforms.center,center);
    gl.uniform1f(uniforms.radius,size);
    gl.uniform1i(uniforms.mode,3);
    gl.uniform1f(uniforms.lineOpacity,opacity);
    gl.bindTexture(gl.TEXTURE_2D,diskTexture);
    gl.drawArrays(gl.TRIANGLES,0,6);
  }

  function drawGalaxy(width, height, pixelRatio) {
    const scale = Math.min(width * .067, height * .107) * (1 + (1 - galaxyAmount) * 1.45);
    gl.uniform2f(uniforms.projection, 18 * scale / width, 18 * scale / height);
    gl.uniform2f(uniforms.viewOffset, 0, -.10);
    gl.uniform3f(uniforms.center,0,0,0);
    gl.uniform1f(uniforms.radius,1);
    gl.disable(gl.DEPTH_TEST);
    const spin = yaw + textureAngle * .19;
    const selected = clouds.find(cloud => cloud.key === focusedCloud);
    const targetShift = selected ? [-selected.x*width, selected.y*height] : [0,0];
    const ease = motion.matches ? 1 : .15;
    cloudShift = cloudShift.map((value,index) => mix(value,targetShift[index],ease));
    const pixelRadius = Math.min(width*.17,height*.15);
    for (const cloud of clouds) {
      const parallax = focusedCloud ? 0 : Math.sin(yaw*.54+(cloud.phase ?? 0))*.017;
      const screenX = width*.5+(cloud.x+parallax)*width+cloudShift[0];
      const screenY = height*.5-cloud.y*height+cloudShift[1];
      const perspective = 9/(9-cloud.z);
      const center = [0,0,cloud.z];
      gl.uniform2f(uniforms.viewOffset,2*screenX/width-1,1-2*screenY/height);
      const entry = cloudLinks.get(cloud.key);
      entry.style.setProperty('--px',screenX+'px');
      entry.style.setProperty('--py',screenY+'px');
      const opacity = focusedCloud && focusedCloud!==cloud.key ? .34 : .93;
      if (diskReady) drawDisk(center,pixelRadius/(scale*perspective),spin+(cloud.phase ?? -.36),galaxyAmount*opacity,
        cloud.color ? cloud.color.map(channel=>channel*1.24) : [1,1,1]);
      else {
        gl.bindBuffer(gl.ARRAY_BUFFER,clusterBuffer);
        gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
        gl.uniform3fv(uniforms.center,center);
        gl.uniform1f(uniforms.radius,pixelRadius/(scale*perspective*(cloud.points?1.8:4.5)));
        gl.uniform1i(uniforms.mode,2);
        drawCluster(cloud.points ?? arms,cloud.color ?? [.85,.78,.65],pixelRatio*3,galaxyAmount*.75,spin);

      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,clusterBuffer);
    gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.enable(gl.DEPTH_TEST);
  }

  function paint(time) {
    frame = 0;
    if (lost || document.hidden || universe.classList.contains('has-gallery-mesh')) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const pixelRatio = Math.min(devicePixelRatio, 1.5);
    const bufferWidth = Math.round(width * pixelRatio);
    const bufferHeight = Math.round(height * pixelRatio);
    if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
      canvas.width = bufferWidth;
      canvas.height = bufferHeight;
    }
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    if (!motion.matches) textureAngle += elapsed * .00017;
    const ease = motion.matches ? 1 : 1 - Math.exp(-elapsed / 155);
    const galaxyTarget = atGalaxy ? 1 : 0;
    galaxyAmount = Math.abs(galaxyAmount - galaxyTarget) < .006 ? galaxyTarget : mix(galaxyAmount, galaxyTarget, ease);
    const target = active ? 1 : 0;
    const difference = Math.abs(target - approach);
    approach = difference < .003 ? target : mix(approach, target, ease);
    const focusPoint = active ? positionOnOrbit(active.angle, active.distance) : [0, 0, 0];
    for (let i = 0; i < 3; i++) {
      focus[i] = Math.abs(focus[i] - focusPoint[i]) < .005 ? focusPoint[i] : mix(focus[i], focusPoint[i], ease);
    }
    if (!approach && !active) tracked = null;
    const compact = width <= 700;
    const anchorX = width * mix(.5, compact ? .54 : .51, approach) + flightView.pan * approach * .48;
    const anchorY = height * mix(.52, compact ? .54 : .50, approach) + flightView.pitch * approach * 1.15;
    const unit = Math.min(width, height) * (compact ? .098 : .119);
    const scale = unit * mix(1, compact ? 3.55 : 3.20, approach);

    gl.viewport(0, 0, bufferWidth, bufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (galaxyAmount > .35) {
      drawGalaxy(width, height, pixelRatio);
      if (!motion.matches) requestPaint();
      return;
    }
    gl.uniform2f(uniforms.projection, 18 * scale / width, 18 * scale / height);
    gl.uniform2f(uniforms.viewOffset, 2 * anchorX / width - 1, 1 - 2 * anchorY / height);

    gl.bindBuffer(gl.ARRAY_BUFFER, sphereBuffer);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1i(uniforms.mode, 0);
    if (approach < .84) {
      drawSphere(relativeToFocus([0, 0, 0]), 1.11, starPalettes[selectedCloud] ?? starColors, textureAngle + yaw);
    }
    for (const planet of planets) {
      const center = relativeToFocus(positionOnOrbit(planet.angle, planet.distance));
      if (planet === tracked || approach < .84) {
        const turn = planet === active ? flightView.yaw * Math.PI / 180 : 0;
        drawSphere(center, planet.size, planet.colors, textureAngle + yaw + planet.angle + turn, planet.bands);

      }
      if (!active) {
        const perspective = 9 * scale / (9 - center[2]);
        planet.link.style.setProperty('--px', clamp(anchorX + center[0] * perspective, 23, width - 23) + 'px');
        planet.link.style.setProperty('--py', clamp(anchorY - center[1] * perspective, 64, height - 68) + 'px');
        planet.link.style.setProperty('--diameter', 2 * planet.size * perspective + 'px');
        planet.link.style.zIndex = String(9 + Math.round(center[2] * 2));
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, orbitBuffer);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1i(uniforms.mode, 1);
    gl.uniform1f(uniforms.radius, 1);
    gl.uniform3f(uniforms.darkColor, .75, .62, .95);
    gl.depthMask(false);
    for (const distance of orbitDistances) {
      drawOrbit(relativeToFocus([0, 0, 0]), distance, (1 - approach) * .32);
    }
    if (tracked) {
      const center = relativeToFocus(positionOnOrbit(tracked.angle, tracked.distance));
      drawOrbit(center, tracked.size * 1.64, approach * .40, .08);
      drawOrbit(center, tracked.size * 2.02, approach * .24, .22);
    }
    gl.depthMask(true);

    if (!motion.matches) requestPaint();
  }

  function requestPaint() {
    if (!frame && !lost && !document.hidden) frame = requestAnimationFrame(paint);
  }

  function applyCardPerspective() {
    if (!selectedField) return;
    selectedField.style.setProperty('--lean-x', (pitch - initialPitch) * 33 + 'deg');
    selectedField.style.setProperty('--lean-y', Math.sin(yaw) * 22 + 'deg');
  }

  canvas.hidden = false;
  canvas.tabIndex = 0;
  canvas.removeAttribute('aria-hidden');
  canvas.setAttribute('role', 'region');
  canvas.setAttribute('aria-label', '3D 宇宙，可用方向键旋转');
  universe.classList.add('has-3d');

  document.addEventListener('universe:flight-view', event => {
    flightView = event.detail;
    requestPaint();
  });
  document.addEventListener('universe:focus-cloud', event => {
    focusedCloud = event.detail;
    requestPaint();
  });
  document.addEventListener('universe:destination', event => {
    focusedCloud = null;
    cloudShift = [0,0];
    atGalaxy = event.detail === 'galaxy';
    selectedCloud = document.body.dataset.cloud;
    active = planets.find(planet => planet.key === event.detail);
    if (!active) flightView = { pan: 0, yaw: 0, pitch: 0 };
    if (active) tracked = active;
    selectedField = document.querySelector('.station:not([hidden]) .work-field');
    applyCardPerspective();
    requestPaint();
  });

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag) return;
    yaw += (event.clientX - drag.x) * .011;
    pitch = clamp(pitch + (event.clientY - drag.y) * .008, .24, 1.22);
    drag = { x: event.clientX, y: event.clientY };
    applyCardPerspective();
    requestPaint();
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(event, () => { drag = null; });
  }

  canvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') yaw -= .17;
    else if (event.key === 'ArrowRight') yaw += .17;
    else if (event.key === 'ArrowUp') pitch = clamp(pitch - .12, .24, 1.22);
    else if (event.key === 'ArrowDown') pitch = clamp(pitch + .12, .24, 1.22);
    else return;
    event.preventDefault();
    applyCardPerspective();
    requestPaint();
  });
  new ResizeObserver(requestPaint).observe(universe);
  document.addEventListener('visibilitychange', () => {
    lastTime = 0;
    requestPaint();
  });
  motion.addEventListener('change', requestPaint);
  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    canvas.hidden = true;
    universe.classList.remove('has-3d');
    for (const entry of cloudLinks.values()) {
      entry.style.removeProperty('--px');
      entry.style.removeProperty('--py');
    }
    for (const planet of planets) {
      for (const property of ['--px', '--py', '--diameter', 'z-index']) {
        planet.link.style.removeProperty(property);
      }
    }
  });
  requestPaint();
})();
