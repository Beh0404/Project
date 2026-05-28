const SCRIPTS = [
  {
    id: "fog-port",
    title: "雾港毕业夜",
    style: "现代悬疑",
    complexity: "中等",
    duration: "1小时",
    cover: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=75",
    intro:
      "毕业旅行的最后一晚，六个人被暴雨困在雾港民宿。凌晨 1:40，大厅灯光闪烁，陆沉倒在玻璃天井下方，胸口压着一本被撕掉扉页的毕业纪念册。",
    victim: "陆沉，22 岁，学生会前主席。死于后颈钝器伤，死亡时间约 00:55-01:15。",
    aiPool: [
      ai("沈清禾", 22, "摄影社社长", "敏感、嘴硬、观察细节", "她和死者曾秘密恋爱，00:35 去过死者房间取回合照。", "不想让死者公开分手细节和照片。", "周砚", 2),
      ai("周砚", 23, "准研究生", "理性、疏离、说话谨慎", "他帮死者改过奖学金举报邮件，担心牵连保研资格。", "害怕举报邮件曝光，毁掉前途。", "沈清禾", 1),
      ai("唐棠", 21, "民宿老板的侄女", "热情、会装糊涂、讨厌被审问", "她偷配了所有房间备用钥匙，00:50 见过一个穿雨衣的人。", "死者发现她倒卖客人遗留物，威胁报警。", "程野", 3),
      ai("程野", 22, "乐队主唱", "锋利、爱讽刺、情绪上头快", "他 01:05 和死者争执，打碎过大厅玻璃杯。", "死者掌握他冒名参赛的证据。", "唐棠", 2)
    ],
    locations: {
      死者房间: [
        clue("缺页纪念册", "纪念册扉页被撕走，夹层里有一张合照残角，背面写着“别再拿这个威胁我”。"),
        clue("未发送短信", "死者手机里有未发送短信：“01:00 到天井。你不来，我就把邮件发给学院。”")
      ],
      地下室: [
        clue("潮湿雨衣", "木架上挂着黑色雨衣，袖口有玻璃碎屑，口袋里有一枚银色袖扣。"),
        clue("备用电闸", "电闸被人为拉下，拉杆上有淡淡的相机带纤维。停电时间约 00:48。")
      ],
      厨房: [
        clue("少了一把冰凿", "工具架少了一把短柄冰凿，标签处有被擦拭过的水痕。"),
        clue("蜂蜜柠檬水", "垃圾桶有纸杯，杯沿有口红印，杯底残留轻微安眠药成分。")
      ],
      书房: [
        clue("奖学金举报草稿", "电脑回收站里有举报草稿，内容指向一名真人玩家的旧项目造假，文风像被别人润色过。"),
        clue("监控备份", "监控 00:48 后中断。中断前陆沉独自走向大厅，身后有人从楼梯间探头。")
      ],
      花园: [
        clue("泥地脚印", "雨棚下有两组脚印：一组是死者的运动鞋，另一组鞋底三角纹，尺码偏小。"),
        clue("被冲淡的血迹", "石凳边缘有极淡血迹，草丛里找到半枚破裂的相机镜头盖。")
      ]
    },
    truth: {
      killer: "沈清禾",
      motive: "陆沉用私密合照和伪造举报材料的证据威胁她，让她毕业后继续替他做事。",
      timeline: [
        "00:35 沈清禾进入死者房间取回合照。",
        "00:48 沈清禾拉下地下室电闸。",
        "01:02 程野和陆沉争吵后离开，陆沉仍活着。",
        "01:08 沈清禾穿雨衣在花园用冰凿击中陆沉后颈。",
        "01:12 她把尸体拖回大厅，伪装成坠落意外。",
        "01:20 她藏起雨衣，镜头盖在花园摔裂。"
      ],
      misleads: ["程野确实争吵并打碎杯子。", "周砚确实被短信威胁但没有赴约。", "唐棠因偷配钥匙隐瞒见过雨衣人。"]
    }
  },
  {
    id: "mirror-mansion",
    title: "镜厅遗嘱",
    style: "豪门悬疑",
    complexity: "中等",
    duration: "1小时",
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=75",
    intro:
      "黎家老宅公布遗嘱前夜，家族成员和外来客被召进镜厅。午夜钟声后，黎仲川死在落地镜前，手里攥着半枚烧焦的蜡封。",
    victim: "黎仲川，58 岁，地产集团董事长。死于氰化物中毒，死亡时间约 23:40-00:05。",
    aiPool: [
      ai("黎若宁", 27, "长女", "克制、骄傲、习惯命令别人", "她私下找律师改过遗嘱副本。", "害怕被剥夺继承权。", "韩霁", 2),
      ai("韩霁", 31, "私人医生", "温和、避重就轻、记忆力极好", "他替死者隐瞒过慢性病和药物依赖。", "担心医疗事故被公开。", "黎若宁", 1),
      ai("许弋", 29, "旧友之子", "沉默、压抑、容易突然爆发", "他父亲当年的破产与死者有关。", "想让死者承认旧案。", "林晚", 2),
      ai("林晚", 25, "家庭助理", "周到、敏锐、很会看脸色", "她拿到了保险柜备用密码。", "死者威胁要让她背锅财务漏洞。", "许弋", 3)
    ],
    locations: {
      镜厅: [clue("裂开的落地镜", "镜背夹缝里有半枚蜡封，纹样属于旧遗嘱文件袋。"), clue("水晶酒杯", "酒杯杯口有苦杏仁气味，杯底有极少量白色结晶。")],
      书房: [clue("遗嘱副本", "副本有两处涂改，受益人顺序被调换。"), clue("烧焦纸灰", "壁炉里有合同页残片，能看出“医疗赔偿”字样。")],
      药房: [clue("缺失药瓶", "药柜少了一瓶硝普钠，登记人签名被刻意写花。"), clue("手套粉末", "抽屉里一次性手套沾有蜡封红漆粉。")],
      酒窖: [clue("开封红酒", "红酒刚醒过，瓶塞上有针孔。"), clue("湿鞋印", "酒窖到镜厅有一串湿鞋印，尺码偏大。")],
      花房: [clue("剪断的电话线", "花房外线缆被剪，断口很新。"), clue("丢弃针筒", "花盆底找到针筒，针尖有红酒残留。")]
    },
    truth: {
      killer: "韩霁",
      motive: "死者准备公开韩霁多年前的用药事故，让他失去医生资格并承担赔偿。",
      timeline: ["23:10 韩霁进入药房取毒。", "23:25 他在酒窖给红酒注入毒物。", "23:45 黎仲川在镜厅饮酒。", "23:55 黎若宁进入书房烧掉遗嘱副本，造成误导。", "00:05 韩霁剪断电话线拖延急救。"],
      misleads: ["黎若宁改遗嘱但没有下毒。", "许弋有复仇动机却只想逼供。", "林晚拿过密码但只是查财务漏洞。"]
    }
  },
  {
    id: "rain-campus",
    title: "雨夜社团楼",
    style: "校园悬疑",
    complexity: "简单",
    duration: "30分钟",
    cover: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1400&q=75",
    intro:
      "校庆彩排夜突降暴雨，社团楼临时封闭。凌晨，戏剧社指导老师顾明远倒在道具间，胸前别着一枚不属于他的社徽。",
    victim: "顾明远，36 岁，戏剧社指导老师。死于过量镇静剂，死亡时间约 22:20-22:50。",
    aiPool: [
      ai("夏芮", 20, "戏剧社社长", "外向、强势、怕失控", "她篡改过主演名单。", "害怕老师公开她挪用社费。", "宋泊", 2),
      ai("宋泊", 21, "灯光负责人", "安静、敏感、说话留半句", "他 22:15 单独去过道具间。", "老师压下了他的保研推荐。", "夏芮", 2),
      ai("闻溪", 19, "新社员", "怯生、记仇、观察力强", "她偷听到老师和某人争吵。", "老师曾把她的剧本署名给别人。", "秦川", 1),
      ai("秦川", 22, "校报记者", "圆滑、会套话、不肯吃亏", "他藏着老师收礼的照片。", "想用照片换独家新闻。", "闻溪", 2)
    ],
    locations: {
      道具间: [clue("错误社徽", "死者胸前社徽背面刻着“退社申请已收”。"), clue("半杯温水", "水杯中检出镇静剂，杯壁没有死者指纹。")],
      排练厅: [clue("被改的走位表", "22:20-22:40 的走位表被人涂黑。"), clue("舞台胶带", "胶带上沾有同款镇静剂瓶标签碎片。")],
      器材室: [clue("缺失药盒", "急救箱里少了一板镇静药。"), clue("湿伞", "角落有一把湿伞，伞柄贴着灯光组标签。")],
      走廊: [clue("监控死角", "22:31 有人关掉走廊尽头电箱，监控黑屏 6 分钟。"), clue("脚印", "脚印从器材室通向道具间，又折回排练厅。")],
      天台: [clue("撕碎剧本", "纸片上有老师批注：“署名按原计划”。"), clue("手机录音", "录音只剩一句：“你再逼我，我就把名单给学院。”")]
    },
    truth: {
      killer: "夏芮",
      motive: "顾明远准备公开她挪用社费和篡改主演名单，夏芮担心奖项和保研资格全毁。",
      timeline: ["22:05 夏芮从器材室取走镇静药。", "22:18 她把药放进温水并诱导老师喝下。", "22:31 宋泊关电箱想删监控，造成误导。", "22:40 老师药效发作倒在道具间。", "22:45 夏芮把社徽别在死者胸前嫁祸退社成员。"],
      misleads: ["宋泊进过道具间但只是拿灯具。", "闻溪偷听争吵却没有动手。", "秦川藏照片只是为了报道。"]
    }
  }
];

const STAGES = ["开场", "自由讨论", "搜证", "质问", "投票", "真相揭晓"];
const DEFAULT_SCRIPT = SCRIPTS[0].id;
const state = loadState("jubensha-room") || initialState();
const client = loadState("jubensha-client") || { selfId: "", selfName: "", firebaseConfig: "", cloudEnabled: false };
const sync = { db: null, roomRef: null, unsub: null, applying: false, ready: false, error: "" };
let activeTab = "线索";

function ai(name, age, job, personality, secret, motive, suspicion, defensive) {
  return { name, age, job, personality, secret, motive, attitude: { suspicion, defensive }, isAI: true };
}

function clue(title, text) {
  return { title, text };
}

function initialState() {
  return {
    screen: "home",
    roomCode: "",
    host: "",
    scriptId: DEFAULT_SCRIPT,
    livePlayers: [],
    aiPlayers: [],
    allPlayers: [],
    maxPlayers: 6,
    stage: 0,
    messages: [],
    clues: [],
    searched: {},
    votes: {},
    privateInfo: {},
    updatedAt: 0
  };
}

function currentScript() {
  return SCRIPTS.find((script) => script.id === state.scriptId) || SCRIPTS[0];
}

function loadState(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function saveLocal() {
  localStorage.setItem("jubensha-room", JSON.stringify(state));
  localStorage.setItem("jubensha-client", JSON.stringify(client));
}

async function commit(renderNow = true) {
  state.updatedAt = Date.now();
  saveLocal();
  if (renderNow) render();
  if (sync.ready && sync.roomRef && !sync.applying) {
    const { set } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js");
    await set(sync.roomRef, state);
  }
}

async function initFirebase() {
  if (!client.cloudEnabled || !client.firebaseConfig.trim()) return false;
  if (sync.db) return true;
  try {
    const config = JSON.parse(client.firebaseConfig);
    const { initializeApp, getApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js");
    const { getDatabase } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js");
    const app = getApps().length ? getApp() : initializeApp(config);
    sync.db = getDatabase(app);
    sync.ready = true;
    sync.error = "";
    return true;
  } catch (error) {
    sync.error = error.message || "Firebase 初始化失败";
    sync.ready = false;
    return false;
  }
}

async function subscribeRoom(roomCode) {
  if (!(await initFirebase())) return false;
  const { ref, onValue } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js");
  if (sync.unsub) sync.unsub();
  sync.roomRef = ref(sync.db, `rooms/${roomCode}`);
  sync.unsub = onValue(sync.roomRef, (snapshot) => {
    if (!snapshot.exists()) return;
    sync.applying = true;
    Object.assign(state, snapshot.val(), { screen: "room" });
    saveLocal();
    render();
    sync.applying = false;
  });
  return true;
}

async function readRemoteRoom(roomCode) {
  if (!(await initFirebase())) return null;
  const { ref, get } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js");
  const snapshot = await get(ref(sync.db, `rooms/${roomCode}`));
  return snapshot.exists() ? snapshot.val() : null;
}

function code() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

function id() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

function now() {
  return new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
}

function roleForHuman(name, index) {
  const roles = [
    [`${name} 曾被死者掌握一次项目造假证据，今晚收到过警告消息。`, "害怕毕业资格或职业机会被毁。"],
    [`${name} 删除过一段和死者争执的录音，因为录音里提到家里的债务。`, "死者借钱不还，还准备公开债务记录。"],
    [`${name} 和一名 AI 角色是旧识，曾请对方帮忙拿过备用钥匙。`, "想拿回死者扣住的一份合同扫描件。"]
  ];
  return { secret: roles[index % roles.length][0], motive: roles[index % roles.length][1] };
}

function systemMessage(text) {
  return { id: id(), type: "system", speaker: "GM", text, time: now() };
}

function buildRoom({ count, name, personality, friendA, friendB, scriptId }) {
  const script = SCRIPTS.find((item) => item.id === scriptId) || SCRIPTS[0];
  const live = [name, friendA, friendB].filter(Boolean).slice(0, 3);
  const livePlayers = live.map((playerName, index) => ({
    id: `h${index}`,
    name: playerName,
    age: index === 0 ? 21 : 22 + index,
    job: "真人玩家",
    personality: index === 0 ? personality || "冷静、谨慎" : "待补充",
    isAI: false,
    ...roleForHuman(playerName, index)
  }));
  const aiPlayers = script.aiPool.slice(0, Math.max(0, count - livePlayers.length)).map((player, index) => ({ ...player, id: `a${index}` }));
  const allPlayers = [...livePlayers, ...aiPlayers];
  const privateInfo = {};
  allPlayers.forEach((player) => {
    privateInfo[player.id] = {
      secret: player.secret,
      motive: player.motive,
      known: player.isAI ? "AI 只知道自己的秘密和公开线索。" : "请保护你的秘密，也可以选择公开或隐瞒。"
    };
  });
  return { script, livePlayers, aiPlayers, allPlayers, privateInfo, maxPlayers: count };
}

async function createRoom(form) {
  applyCloudSettings(form);
  const roomCode = code();
  const name = clean(form.get("name")) || "玩家";
  const built = buildRoom({
    count: Number(form.get("count")),
    name,
    personality: clean(form.get("personality")),
    friendA: clean(form.get("friendA")),
    friendB: clean(form.get("friendB")),
    scriptId: form.get("scriptId")
  });
  Object.assign(state, initialState(), {
    screen: "room",
    roomCode,
    host: name,
    scriptId: built.script.id,
    livePlayers: built.livePlayers,
    aiPlayers: built.aiPlayers,
    allPlayers: built.allPlayers,
    maxPlayers: built.maxPlayers,
    privateInfo: built.privateInfo,
    messages: [systemMessage("房间已创建。GM 已锁定案件真相，终局前不会公开。"), systemMessage(`【开场】${built.script.intro}`)]
  });
  client.selfId = "h0";
  client.selfName = name;
  await subscribeRoom(roomCode);
  await commit();
}

async function joinRoom(form) {
  applyCloudSettings(form);
  const roomCode = clean(form.get("joinCode")).toUpperCase();
  const name = clean(form.get("joinName")) || "访客玩家";
  if (!roomCode) return;

  const remote = await readRemoteRoom(roomCode);
  if (remote) Object.assign(state, remote, { screen: "room" });
  if (!state.roomCode) state.roomCode = roomCode;
  if (!state.allPlayers.length) {
    const built = buildRoom({ count: 6, name, personality: "待补充", friendA: "", friendB: "", scriptId: DEFAULT_SCRIPT });
    Object.assign(state, initialState(), {
      screen: "room",
      roomCode,
      host: name,
      scriptId: built.script.id,
    livePlayers: built.livePlayers,
    aiPlayers: built.aiPlayers,
    allPlayers: built.allPlayers,
    maxPlayers: built.maxPlayers,
      privateInfo: built.privateInfo,
      messages: [systemMessage("本地模式已创建临时房间。要跨设备同步，请开启云端实时同步。"), systemMessage(`【开场】${built.script.intro}`)]
    });
  }
  const existing = state.livePlayers.find((player) => player.name === name);
  if (existing) {
    client.selfId = existing.id;
  } else {
    const player = {
      id: `h${state.livePlayers.length}`,
      name,
      age: 22,
      job: "真人玩家",
      personality: "待补充",
      isAI: false,
      ...roleForHuman(name, state.livePlayers.length)
    };
    state.livePlayers.push(player);
    while (state.livePlayers.length + state.aiPlayers.length > state.maxPlayers && state.aiPlayers.length) {
      const removed = state.aiPlayers.pop();
      delete state.privateInfo[removed.id];
    }
    state.allPlayers = [...state.livePlayers, ...state.aiPlayers];
    state.privateInfo[player.id] = { secret: player.secret, motive: player.motive, known: "请保护你的秘密，也可以选择公开或隐瞒。" };
    state.messages.push(systemMessage(`${name} 加入了房间。`));
    client.selfId = player.id;
  }
  client.selfName = name;
  state.screen = "room";
  await subscribeRoom(roomCode);
  await commit();
}

function applyCloudSettings(form) {
  client.cloudEnabled = form.get("cloudEnabled") === "on";
  client.firebaseConfig = clean(form.get("firebaseConfig"));
  sync.db = null;
  sync.ready = false;
  saveLocal();
}

function addMessage(speaker, text, type = "chat") {
  state.messages.push({ id: id(), type, speaker, text, time: now() });
  commit();
}

function nextStage() {
  if (state.stage >= STAGES.length - 1) return;
  state.stage += 1;
  state.messages.push(systemMessage(`【当前阶段】${STAGES[state.stage]}`));
  if (state.stage === 1) aiRound("intro");
  if (state.stage === 4) aiVote();
  if (state.stage === 5) revealTruth();
  commit();
}

function aiRound(mode, targetName = "") {
  const lines = {
    intro: ["我先说清楚，我不接受没有证据的指控。", "停电或混乱发生前后，谁单独行动过，最好现在说。", "死者最近得罪的人不少，别急着把自己摘干净。"],
    discuss: ["这个线索不像意外，更像有人提前准备过。", "我现在更想知道谁有机会接触现场和工具。", "如果时间线对不上，再漂亮的说法也没用。"],
    question: [`你问 ${targetName}？我也想听。`, `${targetName} 的说法需要和线索对一下。`, `别急着逼供，撒谎的人会在细节里露出来。`]
  };
  state.aiPlayers.forEach((player, index) => {
    const base = lines[mode][(index + state.messages.length) % lines[mode].length];
    const tail = player.attitude.defensive > 2 ? " 但别把所有事都推到我身上。" : ` 我现在更怀疑 ${player.attitude.suspicion}。`;
    state.messages.push({ id: id(), type: "chat", speaker: player.name, text: base + tail, time: now() });
  });
}

function searchLocation(name) {
  const script = currentScript();
  const found = state.searched[name] || 0;
  const clues = script.locations[name] || [];
  if (found >= clues.length) {
    addMessage("GM", `${name} 暂时没有新的发现。`, "system");
    return;
  }
  const clueItem = clues[found];
  state.searched[name] = found + 1;
  state.clues.push({ ...clueItem, location: name, id: id() });
  state.messages.push(systemMessage(`搜证：${name} 发现「${clueItem.title}」。`));
  if (state.clues.length % 2 === 0) aiRound("discuss");
  commit();
}

function questionPlayer(playerId) {
  const target = state.allPlayers.find((player) => player.id === playerId);
  if (!target) return;
  const text = target.isAI ? aiAnswer(target) : `${target.name} 需要由真人玩家回答。GM 已记录本次质问。`;
  state.messages.push({ id: id(), type: "chat", speaker: target.name, text, time: now() });
  aiRound("question", target.name);
  commit();
}

function aiAnswer(player) {
  if (player.attitude.defensive > 2) return "我承认我有事瞒着，但那不等于我杀人。你们先把时间线拿出来。";
  if (player.attitude.defensive === 1) return "我不想把自己的私事摊开说。能公开的部分我已经说了，剩下的要看证据。";
  return "我确实接触过死者，但我离开时人还活着。你们可以怀疑我，但别跳过真正的机会链。";
}

function aiVote() {
  const fallback = state.livePlayers[0] || state.allPlayers[0];
  state.aiPlayers.forEach((player) => {
    const cluePointsToKiller = state.clues.length >= 6;
    const target = cluePointsToKiller
      ? state.allPlayers.find((item) => item.name === currentScript().truth.killer) || fallback
      : state.allPlayers.find((item) => item.name === player.attitude.suspicion) || fallback;
    state.votes[player.id] = target.id;
    state.messages.push(systemMessage(`${player.name} 已完成投票。`));
  });
}

function vote(playerId) {
  if (!client.selfId) return;
  state.votes[client.selfId] = playerId;
  const voter = state.allPlayers.find((player) => player.id === client.selfId);
  state.messages.push(systemMessage(`${voter?.name || "玩家"} 已投票。`));
  commit();
}

function revealTruth() {
  const truth = currentScript().truth;
  state.messages.push(
    systemMessage([`真凶：${truth.killer}`, `动机：${truth.motive}`, `完整时间线：${truth.timeline.join(" ")}`, `误导线索：${truth.misleads.join(" ")}`].join("\n\n"))
  );
}

function resetApp() {
  if (sync.unsub) sync.unsub();
  localStorage.removeItem("jubensha-room");
  Object.assign(state, initialState());
  client.selfId = "";
  client.selfName = "";
  saveLocal();
  render();
}

function copyInvite() {
  const url = `${location.origin}${location.pathname}?room=${state.roomCode}`;
  navigator.clipboard?.writeText(url);
  addMessage("GM", `邀请链接已复制：${url}`, "system");
}

function clean(value) {
  return String(value || "").trim();
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function render() {
  document.querySelector("#app").innerHTML = state.screen === "room" ? roomView() : homeView();
  bindEvents();
}

function topbar() {
  const script = currentScript();
  return `
    <header class="topbar">
      <div class="brand">
        <div class="mark">剧</div>
        <div><strong>剧本杀在线房间</strong><span>${script.style} / ${script.complexity} / ${script.duration}</span></div>
      </div>
      <div class="toolbar">
        ${state.roomCode ? `<span class="room-code">房间码：${state.roomCode}</span><button class="btn ghost" id="copyInvite">复制邀请</button>` : ""}
        <span class="tag ${sync.ready ? "ai" : ""}">${client.cloudEnabled ? (sync.ready ? "云端同步" : "云端未连接") : "本地模式"}</span>
        <button class="btn ghost" id="resetApp">重置</button>
      </div>
    </header>`;
}

function homeView() {
  const script = SCRIPTS[0];
  return `
    <div class="shell">
      ${topbar()}
      <section class="home">
        <div class="hero" style="background: linear-gradient(90deg, rgba(23,32,38,.88), rgba(23,32,38,.42)), url('${script.cover}') center/cover;">
          <div>
            <div class="status-row"><span class="pill">实时同步</span><span class="pill">多剧本</span><span class="pill">AI 玩家</span></div>
            <h1>剧本杀在线房间</h1>
            <p>创建房间后复制邀请链接，朋友在不同设备输入昵称即可加入。开启 Firebase 后，聊天、搜证、投票和阶段会实时同步。</p>
          </div>
          <div class="status-row"><span class="pill">2-3 真人</span><span class="pill">3-4 AI</span><span class="pill">可部署静态站</span></div>
        </div>
        <div class="stack">
          <section class="panel">
            <h2>创建房间</h2>
            <form id="createForm" class="form-grid">
              <label>你的昵称<input name="name" value="${client.selfName || "Jason"}" maxlength="18" required /></label>
              <label>你的性格<input name="personality" value="冲动、爱面子、讲义气" maxlength="40" /></label>
              <label>朋友 A 昵称<input name="friendA" placeholder="可留空，朋友也能自己加入" maxlength="18" /></label>
              <label>朋友 B 昵称<input name="friendB" placeholder="可留空" maxlength="18" /></label>
              <label>游戏人数<select name="count"><option value="6">6 人局</option><option value="5">5 人局</option></select></label>
              ${scriptPicker()}
              ${cloudFields()}
              <button class="btn primary" type="submit">创建并进入</button>
            </form>
          </section>
          <section class="panel">
            <h2>加入房间</h2>
            <form id="joinForm" class="form-grid">
              <label>你的昵称<input name="joinName" maxlength="18" value="${client.selfName || ""}" /></label>
              <label>房间码<input name="joinCode" maxlength="8" value="${new URLSearchParams(location.search).get("room") || ""}" /></label>
              ${cloudFields()}
              <button class="btn ghost" type="submit">加入</button>
            </form>
            ${sync.error ? `<p class="notice danger-text">${escapeHtml(sync.error)}</p>` : ""}
          </section>
        </div>
      </section>
    </div>`;
}

function scriptPicker() {
  return `
    <label>选择剧本</label>
    <div class="script-grid">
      ${SCRIPTS.map((script) => `
        <label class="script-option">
          <input type="radio" name="scriptId" value="${script.id}" ${script.id === DEFAULT_SCRIPT ? "checked" : ""} />
          <strong>${script.title}</strong>
          <span>${script.style} / ${script.complexity} / ${script.duration}</span>
        </label>`).join("")}
    </div>`;
}

function cloudFields() {
  return `
    <label class="check-row"><input type="checkbox" name="cloudEnabled" ${client.cloudEnabled ? "checked" : ""} /> 开启云端实时同步</label>
    <label>Firebase 配置 JSON<textarea name="firebaseConfig" placeholder='{"apiKey":"...","databaseURL":"https://xxx.firebaseio.com","projectId":"...","appId":"..."}'>${escapeHtml(client.firebaseConfig || "")}</textarea></label>`;
}

function roomView() {
  return `
    <div class="shell">
      ${topbar()}
      <section class="room">
        <aside class="stack"><section class="panel"><h3>玩家</h3><div class="list">${state.allPlayers.map(playerCard).join("")}</div></section><section class="panel"><h3>私人信息</h3>${privateInfo()}</section></aside>
        <section class="stack">
          <div class="stage-banner"><div><span class="subtle">当前阶段</span><h2>${STAGES[state.stage]}</h2></div><button class="btn primary" id="nextStage">${state.stage === STAGES.length - 1 ? "已结束" : "进入下一阶段"}</button></div>
          <div class="meter"><span style="--w:${((state.stage + 1) / STAGES.length) * 100}%"></span></div>
          <section class="panel"><div class="message-head"><h3>${currentScript().title}</h3><button class="btn ghost" id="aiSpeak">AI 发言</button></div><p class="notice">${currentScript().victim}</p><div class="timeline">${state.messages.map(messageView).join("")}</div></section>
          <section class="panel"><h3>发言</h3><form id="chatForm" class="chat-form"><input name="text" placeholder="输入你的发言、怀疑或辩解" maxlength="160" /><button class="btn" type="submit">发送</button></form></section>
        </section>
        <aside class="stack"><section class="panel"><div class="tabs">${["线索", "质问", "投票"].map((tab) => `<button class="${activeTab === tab ? "active" : ""}" data-tab="${tab}">${tab}</button>`).join("")}</div></section>${sidePanel()}</aside>
      </section>
    </div>`;
}

function playerCard(player) {
  return `<article class="player"><div class="player-top"><strong>${player.name}</strong><span class="tag ${player.isAI ? "ai" : "live"}">${player.isAI ? "AI" : player.id === client.selfId ? "你" : "真人"}</span></div><p>${player.age} 岁 / ${player.job}</p><p>${player.personality}</p></article>`;
}

function privateInfo() {
  const player = state.allPlayers.find((item) => item.id === client.selfId) || state.livePlayers[0];
  const info = player && state.privateInfo[player.id];
  return info ? `<div class="private-box"><strong>${player.name}</strong><p>${info.secret}</p><p>${info.known}</p></div>` : `<p class="notice">加入房间后显示你的私人信息。</p>`;
}

function messageView(message) {
  return `<article class="message ${message.type === "system" ? "system" : ""}"><div class="message-head"><strong>${message.speaker}</strong><span class="subtle">${message.time}</span></div><p>${escapeHtml(message.text).replaceAll("\n", "<br>")}</p></article>`;
}

function sidePanel() {
  if (activeTab === "质问") {
    return `<section class="panel"><h3>指定对象</h3><div class="list">${state.allPlayers.map((player) => `<button class="btn ghost" data-question="${player.id}">质问 ${player.name}</button>`).join("")}</div></section>`;
  }
  if (activeTab === "投票") {
    return `<section class="panel"><h3>投票</h3><div class="vote-grid">${state.allPlayers.map((player) => `<button class="btn ghost" data-vote="${player.id}">${player.name}</button>`).join("")}</div><p class="notice">已投票：${Object.keys(state.votes).length} / ${state.allPlayers.length}</p></section>`;
  }
  const script = currentScript();
  return `
    <section class="panel"><h3>搜证地点</h3><div class="locations">${Object.keys(script.locations).map((name) => `<button class="location" data-search="${name}"><strong>${name}</strong><span>已发现 ${state.searched[name] || 0} / ${script.locations[name].length}</span></button>`).join("")}</div></section>
    <section class="panel"><h3>已公开线索</h3><div class="list">${state.clues.length ? state.clues.map((item) => `<article class="clue"><div class="clue-head"><strong>${item.title}</strong><span class="tag">${item.location}</span></div><p>${item.text}</p></article>`).join("") : `<p class="notice">尚未搜证。</p>`}</div></section>`;
}

function bindEvents() {
  document.querySelector("#createForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    createRoom(new FormData(event.currentTarget));
  });
  document.querySelector("#joinForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    joinRoom(new FormData(event.currentTarget));
  });
  document.querySelector("#chatForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = clean(new FormData(event.currentTarget).get("text"));
    if (text) addMessage(client.selfName || "玩家", text);
    event.currentTarget.reset();
  });
  document.querySelector("#nextStage")?.addEventListener("click", nextStage);
  document.querySelector("#resetApp")?.addEventListener("click", resetApp);
  document.querySelector("#copyInvite")?.addEventListener("click", copyInvite);
  document.querySelector("#aiSpeak")?.addEventListener("click", () => {
    aiRound("discuss");
    commit();
  });
  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => {
    activeTab = button.dataset.tab;
    render();
  }));
  document.querySelectorAll("[data-search]").forEach((button) => button.addEventListener("click", () => searchLocation(button.dataset.search)));
  document.querySelectorAll("[data-question]").forEach((button) => button.addEventListener("click", () => questionPlayer(button.dataset.question)));
  document.querySelectorAll("[data-vote]").forEach((button) => button.addEventListener("click", () => vote(button.dataset.vote)));
}

const requestedRoom = new URLSearchParams(location.search).get("room");
if (requestedRoom && state.screen !== "room") state.roomCode = requestedRoom.toUpperCase();
render();
