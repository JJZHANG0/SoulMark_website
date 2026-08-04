(function () {
  'use strict';

  const STORAGE_KEY = 'soulmark-lang';
  const DEFAULT_LANG_VERSION_KEY = 'soulmark-lang-default-version';
  const DEFAULT_LANG_VERSION = 'en-default-1';

  const translations = {
    'meta.title': {
      zh: '识刻 — 你的情绪，不该自己扛',
      en: 'Soulmark — You Shouldn\'t Carry It Alone'
    },
    'meta.description': {
      zh: '识刻帮你分析每一段对话，拆解你的自我与内耗',
      en: 'Soulmark analyzes every conversation to help you understand yourself and stop overthinking.'
    },
    'nav.logoAria': { zh: '识刻首页', en: 'Soulmark Home' },
    'nav.mainAria': { zh: '主导航', en: 'Main navigation' },
    'nav.home': { zh: '首页', en: 'Home' },
    'nav.product': { zh: '产品', en: 'Product' },
    'nav.download': { zh: '下载App', en: 'Download' },
    'nav.about': { zh: '关于我们', en: 'About' },
    'nav.help': { zh: '帮助', en: 'Help' },
    'nav.pricing': { zh: '价格', en: 'Pricing' },
    'nav.cta': { zh: '下载App', en: 'Get the App' },
    'nav.menuOpen': { zh: '打开菜单', en: 'Open menu' },
    'nav.langToggle': { zh: '切换网站语言', en: 'Switch website language' },
    'theme.toggle': { zh: '选择主题色彩', en: 'Choose theme color' },
    'theme.menu': { zh: '主题色彩', en: 'Theme colors' },
    'theme.mobile': { zh: '主题色彩', en: 'Theme colors' },
    'theme.label': { zh: '主题色彩', en: 'Theme' },
    'theme.brown': { zh: '棕色', en: 'Brown' },
    'theme.red': { zh: '红色', en: 'Red' },
    'theme.green': { zh: '绿色', en: 'Green' },
    'theme.purple': { zh: '紫色', en: 'Purple' },
    'theme.black': { zh: '黑色', en: 'Black' },
    'hero.eyebrow': { zh: '识刻 · 情绪对话分析', en: 'Soulmark · Conversation Insights' },
    'hero.titleLine1': { zh: '你的情绪，', en: 'Your feelings' },
    'hero.titleLine2': { zh: '不该自己扛', en: 'shouldn\'t weigh on you alone' },
    'hero.subtitle': {
      zh: '识刻帮你分析每一段对话，拆解你的自我与内耗',
      en: 'Soulmark helps you analyze every conversation — decode your patterns and quiet the overthinking.'
    },
    'hero.cta': { zh: '免费下载App', en: 'Download Free' },
    'hero.scroll': { zh: '向下探索', en: 'Scroll to explore' },
    'features.1.title': { zh: '录下来就能分析', en: 'Record it, we\'ll analyze' },
    'features.1.text': {
      zh: '上传聊天记录截图或录音，不用自己反复想',
      en: 'Upload chat screenshots or voice notes — no more replaying conversations in your head.'
    },
    'features.2.title': { zh: '认出那些让你不舒服的瞬间', en: 'Spot the moments that feel off' },
    'features.2.text': {
      zh: 'AI帮你找到人际关系中的潜在优势与劣势',
      en: 'AI surfaces the hidden dynamics — what helps and what drains you in every relationship.'
    },
    'features.3.title': { zh: '有个伙伴陪你复盘', en: 'A companion to reflect with' },
    'features.3.text': {
      zh: '和识刻陪伴聊聊，它不会评判你',
      en: 'Talk it through with Soulmark. No judgment, just clarity.'
    },
    'cta.label': { zh: '准备好了吗', en: 'Ready when you are' },
    'cta.title1': { zh: '让识刻陪你看清', en: 'Let Soulmark help you see' },
    'cta.title2': { zh: '每一段对话背后的情绪', en: 'what every conversation is really about' },
    'cta.button': { zh: '识刻能做什么', en: 'What can Soulmark do' },

    'experience.meta.title': { zh: '识刻能做什么 — 识刻', en: 'What can Soulmark do — Soulmark' },
    'experience.meta.description': {
      zh: '体验识刻如何帮你识别关系里让你不舒服的话术',
      en: 'See how Soulmark helps you spot uncomfortable patterns in conversation.'
    },
    'experience.tapAria': { zh: '点击识刻，推开那些话', en: 'Tap Soulmark to push those words away' },
    'experience.hint': { zh: '点击小人，把那些话推开', en: 'Tap Soulmark to push those words away' },
    'experience.success': {
      zh: '那些话，不必再压在你心上。',
      en: 'Those words don\'t have to weigh on you anymore.'
    },
    'experience.cta': { zh: '让识刻帮你看清对话 →', en: 'Let Soulmark help you see clearly →' },
    'experience.spike1': { zh: '想太多', en: 'Overthinking' },
    'experience.spike2': { zh: '开玩笑', en: 'Just a joke' },
    'experience.spike3': { zh: '太敏感', en: 'Too sensitive' },
    'experience.spike4': { zh: '就你有事', en: 'Only you' },
    'experience.spike5': { zh: '为你好', en: 'For your good' },
    'experience.spike6': { zh: '你逼我', en: 'You pushed me' },
    'experience.spike7': { zh: '玻璃心', en: 'So fragile' },
    'experience.spike8': { zh: '记错了', en: 'Wrong memory' },
    'footer.copy': {
      zh: '© 2026 识刻. 你的对话，永远属于你自己。',
      en: '© 2026 Soulmark. Your conversations always belong to you.'
    },
    'footer.tagline': {
      zh: '看清每一段对话，也更温柔地理解自己。',
      en: 'See every conversation clearly, and understand yourself with more kindness.'
    },
    'footer.cta': { zh: '体验识刻', en: 'Experience Soulmark' },
    'footer.explore': { zh: '探索', en: 'Explore' },
    'footer.experience': { zh: '互动体验', en: 'Experience' },
    'footer.company': { zh: '识刻', en: 'Soulmark' },
    'footer.note': { zh: '为更平静的对话而设计。', en: 'Designed for calmer conversations.' },
    'footer.navAria': { zh: '页脚导航', en: 'Footer navigation' },
    'mascot.aria': { zh: '点击和识刻打招呼', en: 'Say hi to Soulmark' },
    'mascot.msg1': { zh: '嗨，我是识刻！', en: 'Hi, I\'m Soulmark!' },
    'mascot.msg2': { zh: '有任何社交问题都找我！', en: 'Got social questions? Ask me!' },
    'mascot.msg3': { zh: '不要焦虑内耗呀～', en: 'Don\'t overthink it~' },
    'mascot.msg4': { zh: '记得常来找我复盘哦～', en: 'Come debrief with me anytime~' },
    'mascot.msg5': { zh: '你值得被好好理解。', en: 'You deserve to be understood.' },
    'welcome.title': {
      zh: '嗨！我是识刻，你的社交状态好助手！',
      en: 'Hi! I\'m Soulmark, your social wellness companion!'
    },
    'welcome.text': {
      zh: '上传聊天记录、复盘对话、看清每一段关系——有我在，你不用一个人内耗。',
      en: 'Upload chats, debrief conversations, see your relationships clearly — you don\'t have to overthink alone.'
    },
    'welcome.cta': { zh: '开始探索', en: 'Let\'s explore' },

    'download.meta.title': { zh: '下载识刻App — 识刻', en: 'Download Soulmark App — Soulmark' },
    'download.meta.description': {
      zh: '下载识刻，开始你的第一次对话分析',
      en: 'Download Soulmark and run your first conversation analysis.'
    },
    'download.eyebrow': { zh: '识刻App', en: 'Soulmark App' },
    'download.title': { zh: '现在就下载识刻', en: 'Download Soulmark Now' },
    'download.subtitle': { zh: '试试你的第一次对话分析', en: 'Try your first conversation analysis' },
    'download.channels.label': { zh: '下载渠道', en: 'Download' },
    'download.appstore.label': { zh: '下载自', en: 'Download on the' },
    'download.platform.note': {
      zh: '目前仅支持苹果（iOS）。Google Play 与安卓版本有待开发。',
      en: 'Currently Apple (iOS) only. Google Play and Android are coming soon.'
    },
    'download.qr.line1': { zh: '扫一扫下载（目前仅支持 iOS）', en: 'Scan to download (iOS only for now)' },
    'download.qr.line2': { zh: '也可以去 App Store 搜「识刻」', en: 'Or search "Soulmark" on the App Store' },
    'download.pricingLink': { zh: '查看会员价格', en: 'View membership pricing' },
    'download.note': {
      zh: '第一次打开 App 会有几页引导，大约两三分钟就能看到第一次分析结果。什么都不用准备，有聊天记录或者随便一段录音就行。',
      en: 'First launch includes a short onboarding — your first analysis takes about 2–3 minutes. No prep needed: a chat screenshot or a quick voice note is enough.'
    },
    'download.mock.title': { zh: '对话分析', en: 'Analysis' },
    'download.mock.chat1': { zh: '「你怎么又这样了…」', en: '"Why are you like this again…"' },
    'download.mock.chat2': { zh: '⚠ 这句话可能让你感到被否定', en: '⚠ This line may feel dismissive' },
    'download.mock.insight': {
      zh: '建议：先确认对方的真实意图，再决定要不要回应。',
      en: 'Tip: Clarify their intent before deciding how to respond.'
    },
    'download.features.label': { zh: 'App 功能', en: 'App Features' },
    'download.features.title': { zh: '识刻能帮你做什么', en: 'What Soulmark Does for You' },
    'download.f1.title': { zh: '录一段，就知道哪里不对劲', en: 'Upload once, spot what feels off' },
    'download.f1.text': {
      zh: '聊天记录截图、录音、或者随便写几段话，AI 会自动找出关系里可能让你不舒服的地方。不用自己反复琢磨，AI 帮你看一遍。',
      en: 'Screenshots, voice notes, or a few lines of text — AI flags what might feel wrong in a relationship. No more spinning in circles.'
    },
    'download.f2.title': { zh: '有个伙伴陪你复盘', en: 'A companion to debrief with' },
    'download.f2.text': {
      zh: '每次聊完觉得心累，可以找「识刻陪伴」聊一聊。它会引导你复盘，也可以提前模拟一场难的对话。它不会骂你笨，也不会说你想太多。',
      en: 'When a chat leaves you drained, talk it through with Soulmark. It guides reflection and lets you rehearse hard conversations — no judgment.'
    },
    'download.f3.title': { zh: '慢慢看清你的关系网', en: 'See your relationship map over time' },
    'download.f3.text': {
      zh: '用久了，识刻会帮你整理出你和不同人的相处模式。哪些关系让你越来越轻松，哪些让你越来越累，时间长了会看得越来越清楚。',
      en: 'Over time, Soulmark maps how you relate to different people — what energizes you and what drains you.'
    },
    'download.cta': { zh: '立即下载', en: 'Download Now' },

    'pricing.meta.title': { zh: '价格 — 识刻', en: 'Pricing — Soulmark' },
    'pricing.meta.description': {
      zh: '识刻会员价格，简单直接，没有隐藏收费',
      en: 'Simple, transparent Soulmark membership pricing.'
    },
    'pricing.eyebrow': { zh: 'Pricing', en: 'Pricing' },
    'pricing.title': { zh: '简单直接的价格', en: 'Simple, Straightforward Pricing' },
    'pricing.subtitle': { zh: '没有隐藏收费，按你喜欢的方式选', en: 'No hidden fees — choose what fits you' },
    'pricing.basic.tier': { zh: '普通会员', en: 'Basic' },
    'pricing.basic.price': { zh: '0 元', en: 'Free' },
    'pricing.basic.sub': { zh: '永久免费', en: 'Forever free' },
    'pricing.basic.f1': { zh: '上传对话分析和基础话术识别', en: 'Conversation analysis & basic pattern detection' },
    'pricing.basic.f2': { zh: '每月 3 次复盘聊天', en: '3 debrief chats per month' },
    'pricing.basic.f3': { zh: '可以看看关系图谱的样子', en: 'Preview your relationship map' },
    'pricing.basic.cta': { zh: '开始免费使用', en: 'Start Free' },
    'pricing.pro.badge': { zh: '推荐', en: 'Popular' },
    'pricing.pro.tier': { zh: '超级大会员', en: 'Super Member' },
    'pricing.pro.price': { zh: '¥19', en: '$2.99' },
    'pricing.pro.unit': { zh: '/月', en: '/mo' },
    'pricing.pro.sub': { zh: '按年付 ¥149/年（平均一个月 12 块多）', en: '¥149/year (about ¥12/month)' },
    'pricing.pro.note': { zh: '每天不到 5 毛钱', en: 'Less than ¥0.50 a day' },
    'pricing.pro.f1': { zh: '无限次复盘聊天', en: 'Unlimited debrief chats' },
    'pricing.pro.f2': { zh: '无限次情景模拟（沙盒复盘）', en: 'Unlimited scenario simulations' },
    'pricing.pro.f3': { zh: '性格与社交特征深度分析', en: 'Deep personality & social trait analysis' },
    'pricing.pro.f4': { zh: '人格自测，基于性格的个性化建议', en: 'Personality tests & tailored advice' },
    'pricing.pro.f5': { zh: '导出分析报告', en: 'Export analysis reports' },
    'pricing.pro.cta': { zh: '升级到超级大会员', en: 'Upgrade to Super Member' },
    'pricing.footer': {
      zh: '支持微信支付和支付宝。订阅后随时可以取消，取消后会员到期才失效，不会马上不能用。',
      en: 'WeChat Pay & Alipay supported. Cancel anytime — benefits last until the end of your billing period.'
    },

    'about.meta.title': { zh: '关于我们 — 识刻', en: 'About Us — Soulmark' },
    'about.meta.description': { zh: '了解识刻的故事与团队', en: 'The story and team behind Soulmark' },
    'about.eyebrow': { zh: 'Our Story', en: 'Our Story' },
    'about.title': { zh: '我们是谁', en: 'Who We Are' },
    'about.subtitle': { zh: '为什么做识刻，以及我们和你一样', en: 'Why we built Soulmark — and why we get it' },
    'about.story1': {
      zh: '很多人有过这种感觉——和某个人聊完天，明明没吵架，但就是很累。说不上哪里不对，但胸口闷闷的。想找人说，怕对方觉得自己想太多。想写下来，也不知道从哪里写起。',
      en: 'Many of us know the feeling — you finish a chat without arguing, yet you feel exhausted. Something feels off, but you can\'t name it. You want to talk to someone, but worry they\'ll say you\'re overthinking.'
    },
    'about.story2': {
      zh: '我们也经历过这些。晚上躺在床上反复想「我是不是太敏感了」、「那句话到底是什么意思」。后来我们觉得，与其自己硬扛，不如做一个工具，帮自己把这些乱糟糟的想法理清楚。',
      en: 'We\'ve been there too — lying awake replaying "Am I too sensitive?" and "What did they really mean?" We decided: instead of carrying it alone, build something to help sort the mess.'
    },
    'about.story3': {
      zh: '识刻就是这么开始的。它不是一个高高在上的专家，它更像一个陪你一起复盘的朋友。你不必再一个人想太多。',
      en: 'That\'s how Soulmark started. Not a distant expert — more like a friend who debriefs with you. You don\'t have to overthink alone anymore.'
    },
    'about.team.title': { zh: '我们是谁', en: 'Our Team' },
    'about.team.text': {
      zh: '我们是一群在校中学生。我们不是专家，但识刻是我们最想给自己用的产品。我们相信，很多关系里的「累」，不是你不正常，而是对方的话术本身就有问题。',
      en: 'We\'re a team of high school students. We\'re not experts — but Soulmark is the product we wished we had. We believe the exhaustion in many relationships isn\'t you being "too much" — it\'s often the other person\'s words.'
    },
    'about.reviews.label': { zh: '用户评价', en: 'What People Say' },
    'about.reviews.title': { zh: '他们这样说', en: 'Words from Our Users' },
    'about.review1.text': {
      zh: '「聊完架不再整晚反刍了，识刻帮我把那句话为什么刺痛我说清楚了。」',
      en: '"I stopped replaying fights all night — Soulmark explained why that line hurt."'
    },
    'about.review1.author': { zh: '— 小林，大学生', en: '— Lin, university student' },
    'about.review2.text': {
      zh: '「模拟对话功能救了我，开会前先练一遍，心里踏实多了。」',
      en: '"Scenario practice saved me — I rehearse before tough meetings now."'
    },
    'about.review2.author': { zh: '— Jason，产品经理', en: '— Jason, product manager' },
    'about.review3.text': {
      zh: '「不会评判你，这一点太重要了。就像有个朋友认真听你说完。」',
      en: '"No judgment — that matters. Like a friend who actually listens."'
    },
    'about.review3.author': { zh: '— 阿雯，17 岁', en: '— Wen, 17' },
    'about.review4.text': {
      zh: '「关系图谱让我看清谁总在消耗我，开始把精力留给对的人。」',
      en: '"The relationship map showed who drains me — I save energy for the right people now."'
    },
    'about.review4.author': { zh: '— Mei，设计师', en: '— Mei, designer' },
    'about.review5.text': {
      zh: '「上传截图就能分析，不用自己反复琢磨到失眠。」',
      en: '"Upload a screenshot and get clarity — no more insomnia from overthinking."'
    },
    'about.review5.author': { zh: '— 小陈，留学生', en: '— Chen, international student' },
    'about.photo.caption': {
      zh: '「有时候，你只需要一个安静的地方，把乱糟糟的想法理一理。」',
      en: '"Sometimes you just need a quiet place to sort through the mess in your head."'
    },
    'about.teamBtn': { zh: 'Meet the Team', en: 'Meet the Team' },
    'about.guide.hint': { zh: '先点这里，认识团队', en: 'Start here — Meet the Team' },
    'about.member.openBio': { zh: '查看介绍', en: 'View bio' },
    'about.member.closeBio': { zh: '关闭介绍', en: 'Close bio' },
    'about.drawer.title': { zh: '识刻团队', en: 'The Soulmark Team' },
    'about.drawer.close': { zh: '关闭', en: 'Close' },
    'about.team.chiro.role': { zh: 'CEO · 指挥者 · 高中生', en: 'CEO · Conductor · High school' },
    'about.team.chiro.bio': {
      zh: '把零散的想法串成方向的人。Chiro 负责整体战略与产品节奏，相信好的工具应该像朋友一样陪在用户身边，而不是高高在上地评判。',
      en: 'Turns scattered ideas into direction. Chiro leads strategy and product rhythm — tools should feel like a friend, not a judge.'
    },
    'about.team.amy.role': { zh: '网站建造者 · 商业指导 · 高中生', en: 'Web Builder · Business Guide · High school' },
    'about.team.amy.bio': {
      zh: '从界面到体验，Amy 把识刻的温度写进每一页。她同时负责商业方向，让产品既好看也好用、能持续陪伴更多人。',
      en: 'From UI to experience, Amy writes warmth into every page — and steers the business so Soulmark stays beautiful and useful.'
    },
    'about.team.oscar.role': { zh: '后端开发者 · 初中生', en: 'Backend Developer · Middle school' },
    'about.team.oscar.bio': {
      zh: '年纪虽小，但对代码极其认真。Oscar 搭建识刻的数据与服务骨架，让每一次分析都稳定、安全、快速响应。',
      en: 'Young but meticulous with code. Oscar builds Soulmark\'s backend so every analysis is stable, secure, and fast.'
    },
    'about.team.james.role': { zh: 'AI 数据调试者 · 高中生', en: 'AI Data Tuner · High school' },
    'about.team.james.bio': {
      zh: 'James 和模型「较劲」到深夜是常态。他负责让 AI 真正听懂对话里的情绪与潜台词，输出既准确又温柔的反馈。',
      en: 'James fine-tunes models late into the night — so AI reads emotion and subtext, with feedback that\'s accurate and gentle.'
    },
    'about.team.elodie.role': { zh: '商业管理 · 高中生', en: 'Business Ops · High school' },
    'about.team.elodie.bio': {
      zh: 'Elodie 把用户声音翻译成可执行的计划。她关注会员体验与周边生态，让识刻不只是一个 App，而是一种被理解的生活方式。',
      en: 'Elodie turns user voices into plans — membership, merch, and a lifestyle of feeling understood, not just an app.'
    },
    'about.team.jj.role': { zh: '指导老师 · 技术支持', en: 'Advisor · Technical Support' },
    'about.team.jj.bio': {
      zh: '在关键节点为团队把关技术与方向。JJ 老师鼓励我们大胆试错、认真交付，是识刻背后最稳的那根支柱。',
      en: 'Guides tech and direction at key moments. JJ encourages bold tries and solid delivery — Soulmark\'s steadiest pillar.'
    },
    'about.team.ivy.role': { zh: '运营老师 · 商业指导', en: 'Ops Mentor · Business Guide' },
    'about.team.ivy.bio': {
      zh: 'Ivy 帮助团队把产品故事讲给更多人听。从运营节奏到商业策略，她让识刻被看见、被信任、被需要。',
      en: 'Ivy helps tell Soulmark\'s story — from ops rhythm to business strategy, so more people see, trust, and need us.'
    },
    'about.review6.text': {
      zh: '「第一次用就被「话术识别」惊到了——原来那句「随便你」背后藏着这么多意思。」',
      en: '"Pattern detection blew my mind — \'whatever you want\' meant so much more than I thought."'
    },
    'about.review6.author': { zh: '— 小周，高二', en: '— Zhou, grade 11' },
    'about.review7.text': {
      zh: '「爸妈终于理解我不是「想太多」。」',
      en: '"My parents finally get I\'m not \'overthinking\'."'
    },
    'about.review7.author': { zh: '— 小雨，16 岁', en: '— Yu, 16' },
    'about.review8.text': {
      zh: '「超级大会员的情景模拟，帮我在辞职谈话前练了三遍，最后沟通出奇地顺利。」',
      en: '"Super Member simulations — I rehearsed my resignation talk three times. It went surprisingly well."'
    },
    'about.review8.author': { zh: '— 阿凯，职场新人', en: '— Kai, early career' },

    'product.meta.title': { zh: '周边好物 — 识刻', en: 'Merch — Soulmark' },
    'product.meta.description': {
      zh: '识刻联名周边：钥匙扣、T恤、雨伞等',
      en: 'Soulmark merch: keychains, tees, umbrellas, and more.'
    },
    'product.eyebrow': { zh: '识刻 Shop', en: 'Soulmark Shop' },
    'product.title': { zh: '小识刻，想多陪陪你', en: 'Little Soulmark, always nearby' },
    'product.subtitle': {
      zh: '联名周边与实用小物，把陪伴感带到日常里',
      en: 'Merch and everyday items that bring Soulmark\'s warmth into daily life.'
    },
    'product.count': { zh: '6 件精选周边', en: '6 curated items' },
    'product.appLink': { zh: '了解识刻 App →', en: 'About the Soulmark App →' },
    'product.shipping': { zh: '满 ¥99 包邮', en: 'Free shipping over ¥99' },
    'product.buy': { zh: '立即购买', en: 'Buy Now' },
    'product.keychain.title': { zh: '识刻联名钥匙扣', en: 'Soulmark Keychain' },
    'product.tshirt.title': { zh: '识刻纯棉 T 恤', en: 'Soulmark Cotton Tee' },
    'product.umbrella.title': { zh: '识刻遮阳雨伞', en: 'Soulmark Umbrella' },
    'product.stickers.title': { zh: '火柴人贴纸套装', en: 'Stick Figure Sticker Pack' },
    'product.case.title': { zh: '识刻手机壳', en: 'Soulmark Phone Case' },
    'product.tote.title': { zh: '识刻帆布托特包', en: 'Soulmark Canvas Tote' },
    'product.vipBanner.title': { zh: '升级超级大会员', en: 'Upgrade to Super Member' },
    'product.vipBanner.text': {
      zh: '无限复盘、情景模拟、深度分析——App 内全部解锁',
      en: 'Unlimited debriefs, simulations, deep analysis — all unlocked in the app.'
    },
    'product.vipBanner.cta': { zh: '去充值会员', en: 'Subscribe' },
    'vip.modal.title': { zh: '开通超级大会员', en: 'Become a Super Member' },
    'vip.modal.close': { zh: '关闭', en: 'Close' },
    'vip.modal.account': { zh: '账号', en: 'Account' },
    'vip.modal.accountPlaceholder': { zh: '手机号 / 邮箱', en: 'Phone or email' },
    'vip.modal.password': { zh: '密码', en: 'Password' },
    'vip.modal.passwordPlaceholder': { zh: '请输入密码', en: 'Enter password' },
    'vip.modal.next': { zh: '下一步', en: 'Next' },
    'vip.modal.payTitle': { zh: '扫码支付', en: 'Scan to pay' },
    'vip.modal.payHint': { zh: '请使用微信扫描收款码完成支付', en: 'Scan the QR code with WeChat to pay' },
    'vip.modal.paid': { zh: '我已付款', en: 'I have paid' },
    'vip.modal.successTitle': { zh: '付款成功', en: 'Payment Successful' },
    'vip.modal.successText': { zh: '感谢支持识刻！超级大会员权益已生效。', en: 'Thanks for supporting Soulmark! Your Super Member benefits are active.' },
    'vip.modal.done': { zh: '完成', en: 'Done' },
    'vip.modal.needAccount': { zh: '请填写账号', en: 'Please enter your account' },
    'vip.modal.needPassword': { zh: '请填写密码', en: 'Please enter your password' },
    'product.modal.close': { zh: '关闭', en: 'Close' },
    'product.modal.gallery': { zh: '商品图片', en: 'Product images' },
    'product.modal.prevImage': { zh: '上一张图片', en: 'Previous image' },
    'product.modal.nextImage': { zh: '下一张图片', en: 'Next image' },
    'product.modal.image': { zh: '图片', en: 'Image' },
    'product.modal.color': { zh: '选择颜色', en: 'Choose color' },
    'product.modal.style': { zh: '选择款式', en: 'Choose style' },
    'product.modal.model': { zh: '选择机型', en: 'Choose model' },
    'product.modal.shipping': { zh: '收货信息', en: 'Shipping information' },
    'product.modal.region': { zh: '国家 / 省市区', en: 'Country / region' },
    'product.modal.regionPlaceholder': { zh: '例如：中国 上海市', en: 'e.g. China, Shanghai' },
    'product.modal.streetAddress': { zh: '详细地址', en: 'Street address' },
    'product.modal.streetAddressPlaceholder': { zh: '街道、门牌号、楼层及房间号', en: 'Street, building, floor, and unit' },
    'product.modal.recipient': { zh: '收件人姓名', en: 'Recipient name' },
    'product.modal.recipientPlaceholder': { zh: '请输入收件人姓名', en: 'Enter recipient name' },
    'product.modal.phone': { zh: '手机号', en: 'Phone number' },
    'product.modal.phonePlaceholder': { zh: '请输入联系电话', en: 'Enter contact number' },
    'product.modal.next': { zh: '确认下单', en: 'Place order' },
    'product.modal.payTitle': { zh: '扫码支付', en: 'Scan to pay' },
    'product.modal.payHint': { zh: '请使用微信扫描收款码完成支付', en: 'Scan the QR code with WeChat to pay' },
    'product.modal.done': { zh: '完成', en: 'Done' },
    'product.modal.needOption': { zh: '请先选择选项', en: 'Please select an option' },
    'product.modal.needRegion': { zh: '请填写国家或省市区', en: 'Please enter your country or region' },
    'product.modal.needStreetAddress': { zh: '请填写详细地址', en: 'Please enter your street address' },
    'product.modal.needRecipient': { zh: '请填写收件人姓名', en: 'Please enter the recipient name' },
    'product.modal.needPhone': { zh: '请填写联系电话', en: 'Please enter a contact number' },
    'product.color.green': { zh: '青苹果绿', en: 'Green Apple' },
    'product.color.black': { zh: '黑色', en: 'Black' },
    'product.color.cream': { zh: '米白色', en: 'Creamy White' },
    'product.style.coffee': { zh: '咖啡豆', en: 'Coffee Bean' },
    'product.style.texture': { zh: '纹理', en: 'Texture' },

    'checkout.meta.title': { zh: '结账 — 识刻', en: 'Checkout — Soulmark' },
    'checkout.eyebrow': { zh: 'Checkout', en: 'Checkout' },
    'checkout.title': { zh: '确认订单并付款', en: 'Review & Pay' },
    'checkout.summary': { zh: '订单摘要', en: 'Order Summary' },
    'checkout.total': { zh: '应付合计', en: 'Total' },
    'checkout.payTitle': { zh: '选择支付方式', en: 'Payment Method' },
    'checkout.wechat': { zh: '微信支付', en: 'WeChat Pay' },
    'checkout.alipay': { zh: '支付宝', en: 'Alipay' },
    'checkout.emailLabel': { zh: '联系邮箱', en: 'Email' },
    'checkout.emailPlaceholder': { zh: 'you@example.com', en: 'you@example.com' },
    'checkout.phoneLabel': { zh: '手机号（选填）', en: 'Phone (optional)' },
    'checkout.phonePlaceholder': { zh: '用于接收订单通知', en: 'For order notifications' },
    'checkout.submit': { zh: '确认支付', en: 'Confirm Payment' },
    'checkout.note': {
      zh: '此为演示付款页。正式版将接入微信/支付宝。支付即表示同意服务条款。',
      en: 'Demo checkout — WeChat/Alipay integration coming soon. Payment implies acceptance of terms.'
    },
    'checkout.successTitle': { zh: '支付成功', en: 'Payment Successful' },
    'checkout.successText': {
      zh: '感谢支持识刻！订单确认邮件将发送到你的邮箱。',
      en: 'Thank you for supporting Soulmark! A confirmation email will be sent to you.'
    },
    'checkout.backHome': { zh: '返回首页', en: 'Back to Home' },
    'checkout.vipMonthly': { zh: '超级大会员 · 月付', en: 'Super Member · Monthly' },
    'checkout.vipYearly': { zh: '超级大会员 · 年付', en: 'Super Member · Yearly' },
    'checkout.unknownItem': { zh: '识刻商品', en: 'Soulmark Item' },
    'checkout.meta.keychain': { zh: '联名周边 · 金属钥匙扣', en: 'Merch · Metal keychain' },
    'checkout.meta.tshirt': { zh: '联名周边 · 纯棉 T 恤', en: 'Merch · Cotton tee' },
    'checkout.meta.umbrella': { zh: '联名周边 · 折叠雨伞', en: 'Merch · Foldable umbrella' },
    'checkout.meta.stickers': { zh: '联名周边 · 贴纸套装', en: 'Merch · Sticker pack' },
    'checkout.meta.case': { zh: '联名周边 · 手机保护壳', en: 'Merch · Phone case' },
    'checkout.meta.tote': { zh: '联名周边 · 帆布托特包', en: 'Merch · Canvas tote' },
    'pricing.pro.yearlyCta': { zh: '按年付 ¥149 →', en: 'Pay yearly ¥149 →' },

    'help.meta.title': { zh: '帮助 — 识刻', en: 'Help — Soulmark' },
    'help.meta.description': { zh: '识刻常见问题与意见反馈', en: 'Soulmark FAQ and feedback' },
    'help.eyebrow': { zh: 'Help Center', en: 'Help Center' },
    'help.title': { zh: '常见问题', en: 'FAQ' },
    'help.subtitle': { zh: '你想知道的，都在这里', en: 'Answers to what you\'re wondering' },
    'help.q1': { zh: '要下载什么东西才能用？', en: 'What do I need to download?' },
    'help.a1': {
      zh: '只用下载识刻的 App 就行，不用买手环，也不用连别的设备。手机上就能完成所有分析。',
      en: 'Just the Soulmark app — no wearables or extra devices. Everything runs on your phone.'
    },
    'help.q2': { zh: '上传聊天记录安全吗？', en: 'Is uploading chats safe?' },
    'help.a2': {
      zh: '所有分析都可以在手机上完成，你也可以选择不让数据上传到云端。任何时候都可以删除你的记录。你的对话，永远是你自己的。',
      en: 'Analysis can stay on-device, and you can opt out of cloud upload. Delete your data anytime. Your conversations belong to you.'
    },
    'help.q3': { zh: '我能匿名用吗？', en: 'Can I use it anonymously?' },
    'help.a3': {
      zh: '可以。你可以不绑定真实信息，随便起个昵称就行。',
      en: 'Yes. Use a nickname — no real identity required.'
    },
    'help.q4': { zh: '这个能代替心理咨询吗？', en: 'Can this replace therapy?' },
    'help.a4': {
      zh: '不能。识刻是做关系分析和对话复盘的，不是用来治病的。如果你觉得自己需要专业帮助，我们会给你推荐正规的心理咨询渠道。',
      en: 'No. Soulmark is for relationship analysis and conversation debriefs, not medical treatment. If you need professional help, we\'ll point you to licensed resources.'
    },
    'help.q5': { zh: '普通会员和超级大会员有什么区别？', en: 'Basic vs Super Member?' },
    'help.a5': {
      zh: '普通会员可以上传对话看基础分析，每个月可以免费复盘 3 次。超级大会员可以无限次复盘、玩情景模拟、做性格分析、拿到基于你性格的个性化建议。详见价格页。',
      en: 'Basic: upload chats for basic analysis, 3 debriefs/month. Super Member: unlimited debriefs, simulations, personality insights, and tailored advice. See Pricing.'
    },
    'help.q6': { zh: '怎么取消订阅？', en: 'How do I cancel?' },
    'help.a6': {
      zh: '在 App Store 或者支付宝/微信的支付设置里直接取消就行。取消之后，会员还能一直用到到期的那天。',
      en: 'Cancel in App Store or WeChat/Alipay subscription settings. Benefits continue until the end of your billing period.'
    },
    'help.contact.title': { zh: '意见反馈', en: 'Feedback' },
    'help.contact.text': {
      zh: '还有什么想问的？发邮件给我们，我们会手动回复你。',
      en: 'Still have questions? Email us — a real person will reply.'
    }
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';
  if (localStorage.getItem(DEFAULT_LANG_VERSION_KEY) !== DEFAULT_LANG_VERSION) {
    currentLang = 'en';
    localStorage.setItem(STORAGE_KEY, currentLang);
    localStorage.setItem(DEFAULT_LANG_VERSION_KEY, DEFAULT_LANG_VERSION);
  }
  if (!['zh', 'en'].includes(currentLang)) currentLang = 'en';

  function t(key) {
    const entry = translations[key];
    if (!entry) return key;
    return entry[currentLang] || entry.zh;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
        const [attr, key] = pair.trim().split(':');
        if (attr && key) el.setAttribute(attr, t(key.trim()));
      });
    });

    const langBtn = document.getElementById('langToggle');
    const langBtnMobile = document.getElementById('langToggleMobile');
    [langBtn, langBtnMobile].forEach(btn => {
      if (!btn) return;
      btn.textContent = 'EN/CN';
      btn.setAttribute('aria-label', t('nav.langToggle'));
    });

    document.dispatchEvent(new CustomEvent('soulmark:langchange', { detail: { lang } }));
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
    document.getElementById('langToggleMobile')?.addEventListener('click', toggleLanguage);
    window.SoulmarkTheme?.syncPickerUI?.();
  });

  window.SoulmarkI18n = { t, getLang: () => currentLang, applyLanguage, toggleLanguage };
})();
