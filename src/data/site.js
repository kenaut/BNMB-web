/** 官网文案与演示数据（示例活用均与 BNMB 站内活用引擎输出一致） */

export const LINKS = {
  web: "https://bnmb.kenaut.dev/",
  webLegacy: "https://kenaut.github.io/BNMB/",
  androidApk:
    "https://github.com/kenaut/BNMB-android/releases/download/v0.7.1/BNMB_android-v0.7.1.apk",
  androidApkGitee:
    "https://gitee.com/kenaut/bnmb-augm/releases/download/v0.7.1/BNMB_android-v0.7.1.apk",
  androidApkMigrate:
    "https://github.com/kenaut/BNMB-android/releases/download/v0.3.1/BNMB_android-v0.3.0-migrate.apk",
  githubWeb: "https://github.com/kenaut/BNMB",
  githubAndroid: "https://github.com/kenaut/BNMB-android",
  githubSite: "https://github.com/kenaut/BNMB-web",
};

export const FORM_LABELS = [
  "辞书形",
  "ます形",
  "ない形",
  "て形",
  "た形",
  "可能形",
  "意向形",
  "命令形",
  "条件形",
  "受身形",
  "使役形",
  "使役受身形",
];

export const TYPE_LABELS = {
  godan: "五段",
  ichidan: "一段",
  suru: "サ变",
  kuru: "カ变",
};

/** 四个演示动词及其 12 种活用（汉字 / 读音） */
export const DEMO_VERBS = [
  {
    id: "kaku",
    kanji: "書く",
    kana: "かく",
    meaning: "写",
    type: "godan",
    forms: [
      ["書く", "かく"],
      ["書きます", "かきます"],
      ["書かない", "かかない"],
      ["書いて", "かいて"],
      ["書いた", "かいた"],
      ["書ける", "かける"],
      ["書こう", "かこう"],
      ["書け", "かけ"],
      ["書けば", "かけば"],
      ["書かれる", "かかれる"],
      ["書かせる", "かかせる"],
      ["書かせられる", "かかせられる"],
    ],
  },
  {
    id: "taberu",
    kanji: "食べる",
    kana: "たべる",
    meaning: "吃",
    type: "ichidan",
    forms: [
      ["食べる", "たべる"],
      ["食べます", "たべます"],
      ["食べない", "たべない"],
      ["食べて", "たべて"],
      ["食べた", "たべた"],
      ["食べられる", "たべられる"],
      ["食べよう", "たべよう"],
      ["食べろ", "たべろ"],
      ["食べれば", "たべれば"],
      ["食べられる", "たべられる"],
      ["食べさせる", "たべさせる"],
      ["食べさせられる", "たべさせられる"],
    ],
  },
  {
    id: "suru",
    kanji: "する",
    kana: "する",
    meaning: "做",
    type: "suru",
    forms: [
      ["する", "する"],
      ["します", "します"],
      ["しない", "しない"],
      ["して", "して"],
      ["した", "した"],
      ["できる", "できる"],
      ["しよう", "しよう"],
      ["しろ", "しろ"],
      ["すれば", "すれば"],
      ["される", "される"],
      ["させる", "させる"],
      ["させられる", "させられる"],
    ],
  },
  {
    id: "kuru",
    kanji: "来る",
    kana: "くる",
    meaning: "来",
    type: "kuru",
    forms: [
      ["来る", "くる"],
      ["来ます", "きます"],
      ["来ない", "こない"],
      ["来て", "きて"],
      ["来た", "きた"],
      ["来られる", "こられる"],
      ["来よう", "こよう"],
      ["来い", "こい"],
      ["来れば", "くれば"],
      ["来られる", "こられる"],
      ["来させる", "こさせる"],
      ["来させられる", "こさせられる"],
    ],
  },
];

export const FEATURES = [
  {
    icon: "layers",
    title: "十二种活用形",
    desc: "从辞书形到使役受身形，完整覆盖日语学习中的常用变形体系，反复练到形成语感。",
  },
  {
    icon: "swap",
    title: "正向 + 逆向出题",
    desc: "给出辞书形写目标活用形，也能从活用形还原辞书形，双向检验是否真的理解规则。",
  },
  {
    icon: "keyboard",
    title: "填空与四选一",
    desc: "填空支持汉字或假名作答，兼容日语输入法；选择题的干扰项优先取同一动词的其他形态。",
  },
  {
    icon: "unlock",
    title: "形态分批解锁",
    desc: "先练 ます・ない・て・た 四个基础形，掌握后再依次开放进阶与高阶形态，学习曲线更平滑。",
  },
  {
    icon: "book",
    title: "597 词 · 自动振假名",
    desc: "词库覆盖 JLPT N5–N1，五段、一段、サ变、カ变及行く／ある等不规则变化均可练习。",
  },
  {
    icon: "timer",
    title: "每回合 10 题",
    desc: "动词与形态随机组合不重复，HUD 实时显示题数、用时与正确数，一局刚好利用碎片时间。",
  },
  {
    icon: "chart",
    title: "弱项一目了然",
    desc: "分形态正确率、弱项动词 Top 5、最近成绩、火花连胜与累计 XP，帮你找到真正需要复习的地方。",
  },
  {
    icon: "bookmark",
    title: "错题本与逐题回顾",
    desc: "答错的题按「动词 × 活用形 × 出题方向」自动收录，可挑题重练或一键练全部；结果页支持逐题回看，也能单条移除。",
  },
  {
    icon: "shield",
    title: "本地优先，可迁移",
    desc: "免登录直接练，进度存于本机 localStorage，可导出／导入 JSON；TTS Key 只存本机，不随备份或同步上传。",
  },
  {
    icon: "cloud",
    title: "云端账号（可选）",
    desc: "注册云端账号后，进度、统计、签到、错题与偏好自动同步到云端；多设备按增量合并不互相覆盖，随时可切回本地账户。",
  },
  {
    icon: "trophy",
    title: "好友与排行榜",
    desc: "搜索并关注其他学习者，互相关注即成为好友；XP 榜按累计经验排名，连胜榜按当前连续学习天数排名。",
  },
  {
    icon: "user",
    title: "个人主页",
    desc: "昵称、头像、性别、地区、JLPT 成绩与联系方式按需展示；公开主页可查看 XP、正确率、完成局数、连胜与关注数据。",
  },
];

/** TTS 接入教程步骤 */
export const TTS_STEPS = [
  {
    title: "准备服务与 Key",
    desc: "注册任意一家支持的服务并创建 API Key。国内直连可选硅基流动或百炼，追求日语自然度可选 ElevenLabs。",
  },
  {
    title: "打开朗读设置",
    desc: "进入「设置 → AI 接入 → 朗读（TTS）」，网页版与 Android 版的入口和字段完全一致。",
  },
  {
    title: "选服务商并填 Key",
    desc: "选中预设后接口地址、模型与音色会自动填入；粘贴 API Key。ElevenLabs 与 MiniMax 的音色栏填 Voice ID / voice_id。",
  },
  {
    title: "测试并启用",
    desc: "点「测试并启用」会试听「書きます」。成功后回到练习：每题自动读题面，答对后再读一遍答案。",
  },
];

/** 应用内已内置的 TTS 服务商预设（与 Android 0.5.0 设置页一致） */
export const TTS_PROVIDERS = [
  {
    label: "OpenAI / 兼容接口",
    kind: "OpenAI 兼容",
    baseUrl: "https://api.openai.com/v1",
    model: "tts-1",
    voice: "alloy",
    note: "标准 POST /audio/speech 协议，任何 OpenAI 兼容服务改地址后即可使用。",
    docsUrl: "https://platform.openai.com/docs/guides/text-to-speech",
  },
  {
    label: "硅基流动 SiliconFlow",
    kind: "OpenAI 兼容",
    baseUrl: "https://api.siliconflow.cn/v1",
    model: "FunAudioLLM/CosyVoice2-0.5B",
    voice: "claire",
    note: "国内直连、注册赠送额度；音色可选 alex / benjamin / charles / david / anna / bella / claire / diana。",
    docsUrl: "https://docs.siliconflow.cn/cn/userguide/capabilities/text-to-speech",
  },
  {
    label: "DeepInfra（Kokoro）",
    kind: "OpenAI 兼容",
    baseUrl: "https://api.deepinfra.com/v1/openai",
    model: "hexgrad/Kokoro-82M",
    voice: "jf_alpha",
    note: "按字符计费、延迟低；日语音色可用 jf_alpha / jf_gongitsune / jm_kumo 等。",
    docsUrl: "https://deepinfra.com/hexgrad/Kokoro-82M/api",
  },
  {
    label: "OpenRouter",
    kind: "OpenAI 兼容",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "openai/gpt-4o-mini-tts-2025-12-15",
    voice: "alloy",
    note: "一个 Key 可切换多个厂商的语音模型；也可改用 hexgrad/kokoro-82m + jf_alpha。",
    docsUrl: "https://openrouter.ai/docs/guides/overview/multimodal/tts",
  },
  {
    label: "ElevenLabs",
    kind: "原生协议",
    baseUrl: "https://api.elevenlabs.io",
    model: "eleven_multilingual_v2",
    voice: "JBFqnCBsd6RMkjVDRZzb",
    voiceLabel: "音色（Voice ID）",
    note: "日语自然度最好的一档，音色栏填 Voice ID（可在音色库复制）；每月有免费字符额度。",
    docsUrl: "https://elevenlabs.io/docs/api-reference/text-to-speech/convert",
  },
  {
    label: "MiniMax（海螺）",
    kind: "原生协议",
    baseUrl: "https://api.minimax.cn",
    model: "speech-2.8-turbo",
    voice: "female-shaonv",
    voiceLabel: "音色（voice_id）",
    note: "支持中日英等 40 种语言；音色栏填 voice_id，模型可用 speech-2.8-turbo（快）或 speech-2.8-hd（高质量）。",
    docsUrl: "https://platform.minimaxi.com/docs/api-reference/speech-t2a-http",
  },
  {
    label: "阿里百炼 通义千问 TTS",
    kind: "原生协议",
    baseUrl:
      "https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation",
    model: "qwen-tts",
    voice: "Cherry",
    note: "接口地址可填完整 URL；返回音频 URL 后会自动下载播放。音色可选 Cherry / Serena / Ethan / Chelsie。",
    docsUrl: "https://help.aliyun.com/zh/model-studio/qwen-tts-api",
  },
  {
    label: "Groq（PlayAI）",
    kind: "OpenAI 兼容",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "playai-tts",
    voice: "Arista-PlayAI",
    note: "同样是 OpenAI 兼容接口，接入方式最简单。",
    warning: "PlayAI 音色仅支持英语与阿拉伯语，无法朗读日语假名，不建议在本项目使用。",
  },
];

/** TTS 使用注意事项 */
export const TTS_NOTES = [
  {
    title: "密钥只存本机",
    desc: "配置保存在 localStorage 的 bnmb-tts，不写入学习进度、不随 JSON 备份导出，也不会发送到我们的服务器。",
  },
  {
    title: "接口需允许跨域",
    desc: "朗读由客户端直接请求你填写的地址，服务需返回 CORS 头；自建代理或中转时请放行 Access-Control-Allow-Origin。",
  },
  {
    title: "按次计费",
    desc: "每道题都会发起一次语音请求，费用由所选服务商结算；建议先用带免费额度的服务试用。",
  },
  {
    title: "音色要支持日语",
    desc: "务必选日语可用的模型与音色。自动朗读若被浏览器拦截，点一次题目旁的朗读按钮即可恢复。",
  },
];

export const WORDS = [
  { kanji: "書く", kana: "かく", meaning: "写", type: "godan", level: "N5" },
  { kanji: "食べる", kana: "たべる", meaning: "吃", type: "ichidan", level: "N5" },
  { kanji: "する", kana: "する", meaning: "做", type: "suru", level: "N5" },
  { kanji: "来る", kana: "くる", meaning: "来", type: "kuru", level: "N5" },
  { kanji: "泳ぐ", kana: "およぐ", meaning: "游泳", type: "godan", level: "N5" },
  { kanji: "読む", kana: "よむ", meaning: "读", type: "godan", level: "N5" },
  { kanji: "壊す", kana: "こわす", meaning: "弄坏", type: "godan", level: "N4" },
  { kanji: "甘える", kana: "あまえる", meaning: "撒娇", type: "ichidan", level: "N3" },
  { kanji: "歩む", kana: "あゆむ", meaning: "行走", type: "godan", level: "N2" },
  { kanji: "朽ちる", kana: "くちる", meaning: "腐朽", type: "ichidan", level: "N1" },
];

export const UNLOCK_BATCHES = [
  {
    stage: "第一阶段 · 基础",
    forms: ["ます形", "ない形", "て形", "た形"],
    condition: "初始开放，无需解锁",
    tone: "open",
  },
  {
    stage: "第二阶段 · 进阶",
    forms: ["可能形", "意向形", "命令形", "条件形"],
    condition: "第一阶段全部形态掌握后解锁",
    tone: "locked",
  },
  {
    stage: "第三阶段 · 高阶",
    forms: ["受身形", "使役形", "使役受身形"],
    condition: "第二阶段全部形态掌握后解锁",
    tone: "locked",
  },
];

export const FAQS = [
  {
    q: "需要注册账号或联网吗？",
    a: "不需要注册。网页版与 Android 版都能以本地账户直接练习，学习资源全部内置，练习与词库离线可用。联网只用于「版本更新」检查，以及你主动开启的云同步或 TTS 朗读。需要多设备同步时，再注册云端账号即可，本地账户随时可用。",
  },
  {
    q: "学习数据存在哪里？换设备怎么办？",
    a: "本地进度保存在 localStorage（键名 bnmb-progress），网页版与 Android 版都支持导出／导入 JSON 备份。登录云端账号后，进度、统计、签到、偏好与头像会自动同步到云端，换设备登录即可接续。TTS API Key 只保存在本机，不会上传。",
  },
  {
    q: "多设备同时练习会互相覆盖吗？",
    a: "不会。同步按「设备增量 + 服务端基线」合并，重复上传不会重复计数。本机与云端数据不一致时会暂停自动同步并展示双方概况，由你选择保留本地、保留云端或合并，确认之前不会覆盖任何一方数据。",
  },
  {
    q: "XP、好友和排行榜需要登录吗？",
    a: "需要。完成一局固定 +10 XP，每答对 1 题 +10 XP，全部答对再额外 +30 XP。好友、排行榜与公开个人主页都基于云端账号，登录后可搜索关注其他学习者、查看 XP 榜与连胜榜；本地账户不受影响，只是看不到这些社交功能。",
  },
  {
    q: "错题本会记什么？能同步吗？",
    a: "答错的题目按「动词 × 活用形 × 出题方向」去重收录，最多保留 500 条，并记录累计答错次数。错题本与删除记录都会随云同步，删除采用墓碑标记，避免在其他设备上重新出现；本地账户则只存在本机 bnmb-wrongbook。",
  },
  {
    q: "为什么要分批解锁活用形？",
    a: "单个形态累计答对 5 次即视为掌握。当前批次的形态全部掌握后，下一批才会自动解锁。这样能避免一开始就被受身、使役等复杂变形淹没，适合循序渐进地建立语感。",
  },
  {
    q: "Android 版覆盖安装会丢失进度吗？",
    a: "v0.3.1 起不会：包名固定为 com.kenaut.bnmb 并使用同一份正式签名，后续版本只需递增 versionCode，就能直接覆盖安装并保留本地进度与做题偏好（0.3.1 / 0.3.2 / 0.4.0 / 0.5.0 / 0.5.1 / 0.6.0 / 0.7.0 → 0.7.1 均可直接覆盖）。唯一的例外是从 v0.3.0（debug 签名）升级，需要先安装迁移包导出备份，再卸载重装，详见下载页的迁移步骤。",
  },
  {
    q: "语音朗读怎么开启？",
    a: "在「设置 → AI 接入 → 朗读（TTS）」里选择服务商、填入自己的 API Key，点「测试并启用」即可。支持 OpenAI 兼容接口以及 ElevenLabs / MiniMax / 通义千问等原生协议，具体字段与预设见页面上的 TTS 接入教程。密钥只保存在本机，不会随备份导出。",
  },
  {
    q: "词库可以自己扩充吗？",
    a: "可以。动词统一放在 src/data/verbs.json，一行一个动词，按 id、kanji、kana、meaning、type、level 填写。新增后运行 npm test，数据完整性测试会自动校验 id 唯一、类型与词尾自洽，以及 12 种形态能否正确活用。",
  },
  {
    q: "和普通的背单词应用有什么不同？",
    a: "BNMB 不负责背词义，而是专注「动词变形」这一件容易卡壳的事：12 种形态、双向出题、同动词干扰项、分形态正确率统计。配合内置的三分类教程与活用速查表，练的是规则，而不是答案。",
  },
];
