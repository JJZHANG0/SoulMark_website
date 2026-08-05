(function () {
  'use strict';

  const STORAGE_KEY = 'soulmark-lang';
  const DEFAULT_LANG_VERSION_KEY = 'soulmark-lang-default-version';
  const DEFAULT_LANG_VERSION = 'en-default-1';

  const translations = {
    'meta.title': {
      zh: '识刻 — 为 AI 时代构建关系智能',
      en: 'Soulmark — Relationship Intelligence for the AI Era'
    },
    'meta.description': {
      zh: '识刻通过长期关系记忆，帮助你区分事实与推测，看见关系中的重复模式。',
      en: 'Soulmark builds long-term relationship memory so you can separate facts from assumptions and see patterns over time.'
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
    'hero.eyebrow': { zh: 'AI 时代的关系智能', en: 'Relationship intelligence for the AI era' },
    'hero.titleLine1': { zh: '看见关系里的规律，', en: 'See the pattern,' },
    'hero.titleLine2': { zh: '不只是一句话', en: 'not just the message' },
    'hero.subtitle': {
      zh: '识刻把零散的对话与感受整理成长期关系记忆，帮助你区分事实、理解和推测，更清醒地行动。',
      en: 'Soulmark turns scattered conversations and feelings into long-term relationship memory, helping you separate facts, interpretations, and assumptions — then act with clarity.'
    },
    'hero.cta': { zh: '开始建立关系记忆', en: 'Build your relationship memory' },
    'hero.secondaryCta': { zh: '了解它如何工作', en: 'See how it works' },
    'hero.scroll': { zh: '向下探索', en: 'Scroll to explore' },
    'hero.preview.aria': { zh: '关系记忆示例', en: 'Relationship memory example' },
    'hero.preview.eyebrow': { zh: '关系记忆', en: 'Relationship memory' },
    'hero.preview.status': { zh: '持续积累中', en: 'Building over time' },
    'hero.preview.messageLabel': { zh: '今天的对话', en: 'Today\'s conversation' },
    'hero.preview.message': { zh: '“好的。”', en: '“Okay.”' },
    'hero.preview.factLabel': { zh: '事实', en: 'Fact' },
    'hero.preview.fact': { zh: '对方回复了两个字', en: 'They replied with two words' },
    'hero.preview.patternLabel': { zh: '长期模式', en: 'Pattern over time' },
    'hero.preview.pattern': { zh: '近 30 天出现过 4 次类似互动', en: '4 similar moments in the past 30 days' },
    'hero.preview.clarityLabel': { zh: '下一步', en: 'Next step' },
    'hero.preview.clarity': { zh: '先确认，不急着猜测', en: 'Clarify first. Do not assume.' },
    'hero.preview.note': {
      zh: '识刻始终把事实、你的理解与系统推测分开。',
      en: 'Soulmark always keeps facts, your interpretation, and system inferences separate.'
    },
    'features.label': { zh: '从一个瞬间，到一段关系', en: 'From one moment to the whole relationship' },
    'features.title': {
      zh: '真正重要的，不是 AI 回答得多快，而是它理解得有多深。',
      en: 'What matters is not how fast AI answers, but how deeply it understands.'
    },
    'features.intro': {
      zh: '识刻不会用一条消息定义一段关系。它沿着人物、情境与时间线，把一次次互动连接起来。',
      en: 'Soulmark never defines a relationship from one message. It connects interactions across people, context, and time.'
    },
    'features.1.title': { zh: '建立长期关系记忆', en: 'Build long-term relationship memory' },
    'features.1.text': {
      zh: '记录截图、语音、感受与重要事件，按人物和时间线慢慢积累。',
      en: 'Save screenshots, voice notes, feelings, and meaningful events, organized by person and timeline.'
    },
    'features.2.title': { zh: '分清事实与推测', en: 'Separate facts from assumptions' },
    'features.2.text': {
      zh: '把真实发生的事、你的理解与 AI 推测分开，减少无依据的自我怀疑。',
      en: 'Keep what happened, what you understood, and what AI inferred distinct — with less unsupported self-doubt.'
    },
    'features.3.title': { zh: '做出更清醒的行动', en: 'Act with greater clarity' },
    'features.3.text': {
      zh: '从重复模式中找到真正有效的沟通方式，也看见需要重新建立的边界。',
      en: 'Learn which communication choices actually help, and where a clearer boundary may be needed.'
    },
    'intelligence.label': { zh: '关系智能循环', en: 'The relationship intelligence loop' },
    'intelligence.title': {
      zh: '理解不是一次答案，而是一段持续发生的过程。',
      en: 'Understanding is not a one-time answer. It is an ongoing process.'
    },
    'intelligence.text': {
      zh: '识刻把每一次真实行动的结果带回系统，让未来的理解更贴近你，而不是套用同一套标准评判所有人。',
      en: 'Soulmark learns from the outcome of real actions, so future insight becomes more personal — never a single standard applied to everyone.'
    },
    'intelligence.messageLabel': { zh: '收到一条消息', en: 'A message arrives' },
    'intelligence.message': { zh: '“好的。”', en: '“Okay.”' },
    'intelligence.factLabel': { zh: '事实', en: 'Fact' },
    'intelligence.fact': { zh: '对方今天回复得很简短', en: 'Their reply was brief today' },
    'intelligence.thoughtLabel': { zh: '我的理解', en: 'My interpretation' },
    'intelligence.thought': { zh: '他是不是对我失望了？', en: 'Are they disappointed in me?' },
    'intelligence.patternLabel': { zh: '长期模式', en: 'Pattern over time' },
    'intelligence.pattern': { zh: '类似情况集中出现在项目截止前', en: 'Similar moments cluster around project deadlines' },
    'intelligence.stepsAria': { zh: '关系智能循环的五个步骤', en: 'Five steps in the relationship intelligence loop' },
    'intelligence.step1': { zh: '记住', en: 'Remember' },
    'intelligence.step1Text': { zh: '保存真实互动', en: 'Capture real moments' },
    'intelligence.step2': { zh: '理解', en: 'Understand' },
    'intelligence.step2Text': { zh: '看见重复模式', en: 'See recurring patterns' },
    'intelligence.step3': { zh: '行动', en: 'Act' },
    'intelligence.step3Text': { zh: '选择沟通与边界', en: 'Choose words and boundaries' },
    'intelligence.step4': { zh: '反思', en: 'Reflect' },
    'intelligence.step4Text': { zh: '记录真实结果', en: 'Record what happened' },
    'intelligence.step5': { zh: '成长', en: 'Grow' },
    'intelligence.step5Text': { zh: '让理解越来越准', en: 'Make insight more personal' },
    'cta.label': { zh: '从今天开始积累', en: 'Start building today' },
    'cta.title1': { zh: '人们记住的是一个个瞬间，', en: 'We remember individual moments.' },
    'cta.title2': { zh: '真正塑造关系的是重复的模式。', en: 'Relationships are shaped by recurring patterns.' },
    'cta.button': { zh: '体验识刻如何看见模式', en: 'See how Soulmark finds patterns' },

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
      zh: '看见规律，理解关系，更清醒地行动。',
      en: 'See the pattern. Understand the relationship. Act with clarity.'
    },
    'footer.cta': { zh: '体验识刻', en: 'Experience Soulmark' },
    'footer.explore': { zh: '探索', en: 'Explore' },
    'footer.experience': { zh: '互动体验', en: 'Experience' },
    'footer.company': { zh: '识刻', en: 'Soulmark' },
    'footer.note': { zh: '为更真实、健康、有力量的关系而设计。', en: 'Designed for more honest, healthy, and empowered relationships.' },
    'footer.navAria': { zh: '页脚导航', en: 'Footer navigation' },
    'mascot.aria': { zh: '点击和识刻打招呼', en: 'Say hi to Soulmark' },
    'mascot.msg1': { zh: '嗨，我是识刻！', en: 'Hi, I\'m Soulmark!' },
    'mascot.msg2': { zh: '我们先分清事实和猜测。', en: 'Let\'s separate facts from assumptions.' },
    'mascot.msg3': { zh: '一次对话不是整段关系。', en: 'One conversation is not the whole relationship.' },
    'mascot.msg4': { zh: '慢慢记录，规律才会出现。', en: 'Patterns emerge when you keep a record.' },
    'mascot.msg5': { zh: '你值得被好好理解。', en: 'You deserve to be understood.' },
    'welcome.title': {
      zh: '嗨，我是识刻。我们一起把关系看清楚。',
      en: 'Hi, I\'m Soulmark. Let\'s see your relationships more clearly.'
    },
    'welcome.text': {
      zh: '我会记住重要互动，帮你分清事实与猜测，并从时间里看见真正的模式。',
      en: 'I remember meaningful interactions, separate facts from assumptions, and help patterns emerge over time.'
    },
    'welcome.cta': { zh: '开始探索', en: 'Let\'s explore' },

    'download.meta.title': { zh: '下载识刻App — 识刻', en: 'Download Soulmark App — Soulmark' },
    'download.meta.description': {
      zh: '下载识刻，开始建立你的关系记忆',
      en: 'Download Soulmark and start building your relationship memory.'
    },
    'download.eyebrow': { zh: '识刻App', en: 'Soulmark App' },
    'download.title': { zh: '现在就下载识刻', en: 'Download Soulmark Now' },
    'download.subtitle': { zh: '从一次真实互动开始，慢慢看见关系里的规律', en: 'Start with one real interaction and let patterns emerge over time' },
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
    'download.mock.title': { zh: '关系洞察', en: 'Relationship insight' },
    'download.mock.chat1': { zh: '「你怎么又这样了…」', en: '"Why are you like this again…"' },
    'download.mock.chat2': { zh: '事实：这句话带有否定表达', en: 'Fact: the message uses dismissive language' },
    'download.mock.insight': {
      zh: '下一步：先确认对方的真实意图，再决定如何回应。',
      en: 'Next step: clarify their intent before deciding how to respond.'
    },
    'download.features.label': { zh: 'App 功能', en: 'App Features' },
    'download.features.title': { zh: '识刻能帮你做什么', en: 'What Soulmark Does for You' },
    'download.f1.title': { zh: '记录重要互动', en: 'Capture meaningful interactions' },
    'download.f1.text': {
      zh: '上传聊天截图、语音笔记或写下感受。识刻会按人物、情境和时间线，把零散信息整理成可以长期积累的关系记忆。',
      en: 'Add screenshots, voice notes, or feelings. Soulmark organizes them by person, context, and timeline into memory that grows with you.'
    },
    'download.f2.title': { zh: '区分事实、理解与推测', en: 'Separate facts, interpretations, and inferences' },
    'download.f2.text': {
      zh: '识刻不会替你判断谁对谁错。它把真实发生的事、你的理解和系统推测分别呈现，让结论更诚实，也更可解释。',
      en: 'Soulmark does not decide who is right. It presents what happened, what you understood, and what the system inferred as distinct layers.'
    },
    'download.f3.title': { zh: '从长期模式走向行动', en: 'Turn long-term patterns into action' },
    'download.f3.text': {
      zh: '随着记录积累，识刻会发现哪些场景反复触发焦虑、哪些行动真正改善了关系，以及哪些边界需要被重新建立。',
      en: 'As memory grows, Soulmark reveals recurring triggers, actions that genuinely helped, and boundaries that may need to be rebuilt.'
    },
    'download.cta': { zh: '立即下载', en: 'Download Now' },

    'pricing.meta.title': { zh: '价格 — 识刻', en: 'Pricing — Soulmark' },
    'pricing.meta.description': {
      zh: '识刻会员价格，简单直接，没有隐藏收费',
      en: 'Simple, transparent Soulmark membership pricing.'
    },
    'pricing.eyebrow': { zh: 'Pricing', en: 'Pricing' },
    'pricing.title': { zh: '让理解随着时间增长', en: 'Insight that grows more valuable over time' },
    'pricing.subtitle': { zh: '先免费开始，需要更长记忆与更深分析时再升级', en: 'Start free. Upgrade when you want longer memory and deeper insight.' },
    'pricing.basic.tier': { zh: '免费版', en: 'Free' },
    'pricing.basic.price': { zh: '0 元', en: 'Free' },
    'pricing.basic.sub': { zh: '永久免费', en: 'Forever free' },
    'pricing.basic.f1': { zh: '建立基础关系档案', en: 'Build foundational relationship profiles' },
    'pricing.basic.f2': { zh: '记录重要互动与感受', en: 'Record meaningful interactions and feelings' },
    'pricing.basic.f3': { zh: '体验完整关系反思流程', en: 'Experience the full relationship reflection flow' },
    'pricing.basic.cta': { zh: '开始免费使用', en: 'Start Free' },
    'pricing.pro.badge': { zh: '推荐', en: 'Popular' },
    'pricing.pro.tier': { zh: '识刻 Plus', en: 'Soulmark Plus' },
    'pricing.pro.price': { zh: '¥19', en: '¥19' },
    'pricing.pro.unit': { zh: '/月', en: '/mo' },
    'pricing.pro.sub': { zh: '按年付 ¥149/年（平均一个月 12 块多）', en: '¥149/year (about ¥12/month)' },
    'pricing.pro.note': { zh: '每天不到 5 毛钱', en: 'Less than ¥0.50 a day' },
    'pricing.pro.f1': { zh: '更长时间的关系记忆', en: 'Longer relationship memory' },
    'pricing.pro.f2': { zh: '更深入的长期模式分析', en: 'Deeper long-term pattern analysis' },
    'pricing.pro.f3': { zh: '完整关系成长报告', en: 'Complete relationship growth reports' },
    'pricing.pro.f4': { zh: '困难沟通场景推演', en: 'Difficult-conversation rehearsal' },
    'pricing.pro.f5': { zh: '更高级的隐私保护选项', en: 'Advanced privacy options' },
    'pricing.pro.cta': { zh: '升级到识刻 Plus', en: 'Upgrade to Soulmark Plus' },
    'pricing.footer': {
      zh: '支持微信支付和支付宝。订阅后随时可以取消，取消后会员到期才失效，不会马上不能用。',
      en: 'WeChat Pay & Alipay supported. Cancel anytime — benefits last until the end of your billing period.'
    },

    'about.meta.title': { zh: '关于我们 — 识刻', en: 'About Us — Soulmark' },
    'about.meta.description': { zh: '了解识刻的故事与团队', en: 'The story and team behind Soulmark' },
    'about.eyebrow': { zh: 'Our Story', en: 'Our Story' },
    'about.title': { zh: '我们是谁', en: 'Who We Are' },
    'about.subtitle': { zh: '我们想让科技帮助人们更好地理解彼此', en: 'We want technology to help people understand one another better' },
    'about.story1': {
      zh: '我们生活在连接最紧密的时代，沟通越来越快，理解却越来越难。一条普通消息可能在脑海里停留几个小时，一次次没有解决的误会也会慢慢改变一段关系。',
      en: 'We live in the most connected era, yet faster communication has not made understanding easier. One ordinary message can linger for hours; unresolved misunderstandings can quietly reshape a relationship.'
    },
    'about.story2': {
      zh: '现有工具往往只能看到一个瞬间：日记能够记住，却很难主动解释；通用 AI 能够解释，却通常无法长期记住。真正缺少的，是一个帮助个人理解关系的工具。',
      en: 'Most tools see only a moment. Journals remember but rarely explain; general AI explains but usually does not remember for long. What is missing is a tool built to help individuals understand relationships.'
    },
    'about.story3': {
      zh: '所以我们创造了识刻：一套面向个人的关系智能系统。它不替你判断谁对谁错，而是帮助你记得更准确、思考得更诚实、行动得更清醒。',
      en: 'So we created Soulmark: a personal relationship intelligence system. It does not decide who is right. It helps you remember more accurately, think more honestly, and act with clarity.'
    },
    'about.team.title': { zh: '我们是谁', en: 'Our Team' },
    'about.team.text': {
      zh: '我们是一支由学生、开发者与指导老师组成的年轻团队。我们不想用统一标准评判每一段关系，而是希望把长期记忆、可解释 AI 与真实行动反馈连接起来。',
      en: 'We are a young team of students, developers, and mentors. We do not want one standard to judge every relationship; we connect long-term memory, explainable AI, and feedback from real action.'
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
      zh: '「识刻 Plus 的情景推演，帮我在辞职谈话前练了三遍，最后沟通出奇地顺利。」',
      en: '"Soulmark Plus rehearsal helped me practice my resignation talk three times. It went surprisingly well."'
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
    'product.vipBanner.title': { zh: '升级识刻 Plus', en: 'Upgrade to Soulmark Plus' },
    'product.vipBanner.text': {
      zh: '更长关系记忆、深度模式分析与情景推演——App 内全部解锁',
      en: 'Longer memory, deeper pattern analysis, and conversation rehearsal — all unlocked in the app.'
    },
    'product.vipBanner.cta': { zh: '去充值会员', en: 'Subscribe' },
    'vip.modal.title': { zh: '开通识刻 Plus', en: 'Get Soulmark Plus' },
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
    'vip.modal.successText': { zh: '感谢支持识刻！识刻 Plus 权益已生效。', en: 'Thanks for supporting Soulmark! Your Soulmark Plus benefits are active.' },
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
    'checkout.vipMonthly': { zh: '识刻 Plus · 月付', en: 'Soulmark Plus · Monthly' },
    'checkout.vipYearly': { zh: '识刻 Plus · 年付', en: 'Soulmark Plus · Yearly' },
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
    'help.q5': { zh: '免费版和识刻 Plus 有什么区别？', en: 'Free vs Soulmark Plus?' },
    'help.a5': {
      zh: '免费版可以建立基础关系档案、记录重要互动，并体验完整反思流程。识刻 Plus 提供更长关系记忆、深度模式分析、成长报告、情景推演和高级隐私选项。详见价格页。',
      en: 'Free includes basic profiles, meaningful interaction records, and the complete reflection flow. Soulmark Plus adds longer memory, deeper pattern analysis, growth reports, rehearsal, and advanced privacy options.'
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
