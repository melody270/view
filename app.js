const paths = [
  "M2 20L9 6L13 13L16 9L22 20Z",
  "M12 22Q-4 6 12 2Q28 6 12 22ZM15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  "M2 7H7L9 4H15L17 7H22V20H2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
  "M12 21C-9 7 7-1 12 7C17-1 33 7 12 21Z",
  "M5 9L12 16L19 9",
  "M3 6H6C11 6 13 18 18 18H22M19 15L22 18L19 21M3 18H6C11 18 13 6 18 6H22M19 3L22 6L19 9",
  "M16 10a6 6 0 1 1-12 0a6 6 0 1 1 12 0M15 15L22 22",
  "M5 12L10 17L20 6",
  "M4 4H20V20H4ZM4 18L11 10L15 14L17 12L20 15",
  "M7 4L20 12L7 20Z",
  "M2 20V5H10L12 8H21V13M16 18H24M20 14V22",
];
function icon(i) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[i] +
    '"/></svg>'
  );
}
const $ = (s) => document.querySelector(s),
  root = $("#screen");
const places =
  "海边 山野 城市 古镇 草地 夜市 车站 咖啡馆 雪山 沙漠 露营地 游乐园 峡谷 盐湖".split(
    " ",
  );
const styles =
  "电影大片 日系文艺 创意搞笑 复古港风 青春抓拍 黑白杂志 松弛感 夜景闪光".split(
    " ",
  );
const tips = [
  "让海平线离开人脸，等浪花退去再拍",
  "山脊留在肩膀上方，远离崖边",
  "用建筑边线引导视线，站在人行区",
  "找一面旧墙，用门框取景",
  "降低机位，让前景草叶虚化",
  "脸朝摊灯，避开人流",
  "借站牌框景，留在安全线内",
  "靠窗侧光，桌面留一角",
  "点按人脸测光，保留雪地细节",
  "让脚印形成引导线，避免直视烈日",
  "帐篷放在画面一角，留出天空",
  "把灯串放在人物身后",
  "沿开放步道取景，留出岩层的纵深",
  "在开放区域取景，保留完整倒影",
];
const poses = [
  "回眸一瞬",
  "靠近一点",
  "望向远处",
  "掌心小剧场",
  "围成一个圈",
  "同一步调",
  "听风回头",
  "隔空打招呼",
];
const prompts = [
  "听到名字，转头看镜头！",
  "悄悄说一句今天最好笑的事。",
  "看最远的地方，慢慢呼气。",
  "假装手里捏着一颗太阳！",
  "凑近一点，对着镜头扮鬼脸！",
  "一起迈左脚，别看脚下！",
  "听到三再回头，一、二、三！",
  "跟远处的朋友挥挥手！",
];
const moves = [
  "斜向前走，回头笑|慢半步，看向前面|双手插袋，放松肩膀",
  "手臂轻靠栏杆或桌边|侧头和旁边的人说话|身体前倾，笑着听",
  "背对镜头，手自然垂下|侧身望向远处|抬手挡光，眼睛看远",
  "在镜头前摊开手掌|退到后方，假装站上掌心|向侧面倾斜，张开双臂",
  "低头看镜头|从侧边探头笑|举手比个小小的耶",
  "迈左脚，侧身向前|手臂自然摆动|走慢一点，转头看同伴",
  "肩膀转向镜头|用手理一下头发|看向回头的人",
  "向镜头挥手|转身向后挥手|抬起一只手打招呼",
];
const samples = [
  [0, 1, 1, 6, 1, 33, 163, 218, 308],
  [0, 3, 4, 4, 1, 263, 165, 216, 219],
  [6, 1, 0, 2, 1, 33, 484, 218, 203],
  [2, 2, 6, 1, 1, 264, 395, 214, 292],
  [4, 4, 0, 2, 1, 33, 702, 445, 154],
  ...[0, 1, 2, 3, 4, 5].map((p, i) => [
    0,
    3,
    [0, 6, 1, 2, 4, 4][i],
    p,
    2,
    i % 2 ? 1290 : 1061,
    [196, 403, 611][i >> 1],
    212,
    192,
  ]),
  [1, 3, 4, 5, 4, 263, 249, 215, 126],
  [2, 3, 2, 4, 4, 32, 471, 215, 126],
  [5, 3, 7, 1, 4, 263, 471, 215, 126],
  [6, 3, 3, 1, 4, 32, 698, 215, 126],
  [8, 3, 0, 2, 4, 263, 698, 215, 126],
];
// One row per image: place, style, rows from back to front, title,
// photographer's cue, framing, then individual directions from left to right.
const edits = [
  [0,0,"1","风把红带走","顺着风转过来，围巾不用管！","从下风侧平拍，等围巾飘出肩线","肩背朝海，转头越过肩膀笑"],
  [2,5,"1","光切过墙","朝亮处走一步，别看我。","低机位对齐墙面斜线，让脸落在亮处","手插口袋迈大步，抬眼看楼顶"],
  [3,1,"1","巷口的秘密","悄悄问它，今天几点关门？","侧面平拍，等猫主动靠近，别惊动它","与猫保持距离，手掩嘴轻轻前倾"],
  [5,3,"1","雨夜一碗面","先停一下，抬眼找我。","隔着店门斜拍，留住湿地的霓虹反光","筷子停在碗上方，只抬眼不抬头"],
  [4,4,"1","晴天呼吸","闭眼吸口气，让风吹过来。","从小径边蹲低拍，花朵遮住画面下沿","放松肩膀，闭眼仰头微笑"],
  [7,6,"1","窗外来信","看窗外刚刚经过的那辆车。","相机与眼睛齐平，利用窗框留白","手背轻托下巴，侧脸朝窗"],
  [0,1,"2","伞下一刻","背靠背，轮流讲一句冷笑话！","把伞沿留在画面上方，脸避开硬阴影","侧身向左，闭眼迎风","背靠同伴，转向镜头笑"],
  [1,4,"2","跑进夏天","慢跑两步，互相看一眼！","在平地侧前方连拍，给迈步留空间","拉住背包带，侧头看同伴","落后半步，抬头笑"],
  [2,3,"2","街角双主角","抬下巴，看对面楼顶。","低角度取两侧楼房，让街巷线条汇聚","稍向右倾，手臂轻搭同伴肩膀","重心向后，脸转向左边"],
  [11,2,"2","棉花糖胡子","一二三，谁的胡子最像？","正面近拍，摩天轮留在两人身后","拿一小缕糖放在鼻下，斜眼看右边","嘟嘴挤眼，轻轻夹住糖丝"],
  [10,6,"2","山里碰杯","杯子轻碰，给今天取个名字！","从椅子扶手高度拍，杯子不要挡脸","坐直举杯，仰头笑","身体前倾，杯子伸向中间"],
  [6,5,"2","下一站见","先别说再见，互相看三秒。","在安全线内用长焦平拍，车厢作背景","放低下巴，侧身向右","抬眼看对方，肩膀放松"],
  [8,4,"3","雪线回头","听到快门声，一起回头！","雪峰放上方，三张脸稍微错开","从左侧回头笑","背朝镜头，回头看我","侧脸贴近中间的人"],
  [9,0,"3","沙丘节拍","站稳再轮流抬脚，鞋底给我看！","在平缓沙地低机位连拍，收全脚尖","走近半步，抬脚向前","弯膝抬腿，手放松","慢半拍抬脚，身体稍后仰"],
  [7,6,"3","三人密谈","两边各说一种今晚想吃的菜！","从桌子对面平拍，饮品放画面下缘","掩嘴看向中间","托腮听，忍不住就笑","向左靠，手挡在嘴边"],
  [5,7,"3","夜宵开场","烤串举到脸旁，假装拍广告！","侧前方补光，串尖朝外，留住摊灯","歪头，举串到脸侧","闭眼做享受的表情","推一下眼镜，对镜头笑"],
  [3,2,"21","武林大会","各出一招，定住别笑！","用院门框住三人，手掌避开人脸","后排左侧，侧身亮掌","后排右侧，一手高举","前排压低重心，伸掌向前"],
  [0,4,"111","甲板来风","从后往前，依次探出头！","沿内侧栏杆斜拍，所有人留在护栏内","站最后，闭眼迎风","居中，向侧面探头","最靠近镜头，转身大笑"],
  [0,4,"22","追着浪跑","两排错开，朝我小跑三步！","站在干沙上迎面连拍，留出脚下浪花","后排左侧迈小步","后排右侧向前倾","前排左边摆臂笑","前排中间看镜头跑"],
  [2,5,"22","台阶唱片封面","后排看远处，前排看我。","平拍台阶，后排的脸从前排肩膀间露出","后排左边抱膝笑","后排右边侧坐抬头","前排靠左，手搭膝盖","前排靠右，单手托腮"],
  [11,2,"22","摩天轮鬼脸","三秒钟，每个人做不同的鬼脸！","手机放低仰拍，摩天轮弧线围住脸","后排左边吐舌","后排右边张圆嘴","前排左边闭眼嘟嘴","前排右边眯眼露齿笑"],
  [3,1,"4","沿河慢走","继续走，最右边偷偷回头！","沿河岸步道从背后平拍，保留石桥","靠内侧慢走","背好包，看向石桥","自然摆臂看前方","从肩膀上方回头笑"],
  [10,6,"121","晚风和弦","跟着节奏哼一句，别看镜头。","从圈外拍，帐篷暖光放在右后方","靠帐篷坐高一点，听歌笑","左侧坐低，抬头听","中间抱琴，低头拨弦","右侧托脸看向弹琴的人"],
  [4,1,"22","野餐开拍","拿相机的人喊三二一，大家看他！","利用草地逆光，取景下方留出野餐篮","后排戴帽仰头笑","后排端起相机","左前方屈膝坐，侧头笑","右前方身体前倾看同伴"],
  [9,0,"32","日落乐队","后排摆酷，前排唱副歌！","太阳放在头顶留白处，正面补一点光","左后抱琴，抬下巴","正后方直视镜头","右后歪头露齿笑","左前仰头大笑","右前嘟嘴，轻靠同伴"],
  [7,6,"5","挤一张桌","靠过来，笑场的人请喝咖啡！","坐在桌子对面平拍，五张脸排成浅弧","左侧朝内笑","手掩嘴靠近中间","坐直仰头笑","从右边探头","手托脸看镜头"],
  [2,7,"32","蓝调天台","前排伸手打招呼，后排看过来！","远离屋顶边缘，蓝调时刻用闪光补脸","左后扬起下巴","中间看镜头笑","右后抬手比耶","左前向镜头伸手","右前轻轻歪头"],
  [6,3,"5","候车五分钟","手提行李，一起看站牌！","站在安全线内，沿站棚斜线拍全身","左侧提箱站直","向左歪头笑","中间抬头看远处","向左靠近中间的人","右侧拎包，抬起下巴"],
  [1,4,"1211","山顶滑翔","张开手臂，像飞机一样转弯！","在平坦草坡略微俯拍，山峰留在上方","最后方双臂斜展","左边伸手向外","中间仰头笑","右边张开双臂","最前方靠近镜头笑"],
  [5,2,"32","夜市尖叫照","假装看见了今晚的账单！","把灯笼放在画面边缘，靠近拍表情","左后抬头张嘴","中间双手贴脸","右后歪头瞪眼","左前吐舌笑","右前手掌托住脸"],
  [0,6,"33","落日大合照","后排挤进来，前排给我三个表情！","两排紧靠，夕阳放在后排头顶上方","左后向内歪头笑","中间抬下巴","右后看同伴笑","左前闭眼比耶","中间嘟嘴","右前靠向中间大笑"],
  [8,4,"33","六色雪山","大家喊出今天最冷的温度！","雪峰留在上方，给前排脸部补光","左后斜靠中间","中间抓住背包带","右后张嘴笑","左前仰头笑","中间拉紧衣领","右前低肩看镜头"],
  [10,6,"33","营灯亮了","后排举杯，前排猜谁先睡着！","灯放在前排膝盖前，用侧光照亮后排","左后举杯","中间仰头笑","右后举杯向内靠","左前闭眼笑","中间双手托脸","右前看向同伴"],
  [2,5,"33","六人黑白刊","墨镜戴好，所有人停住两秒。","正面略低拍，三人一排，台阶边线保持水平","左后抬头","中间手撑下巴","右后挺直背","左前双手托脸","中间抬高下巴","右前单手靠脸"],
  [4,2,"33","草地超人队","听到出发，各自摆英雄招牌动作！","蹲低仰拍，拳头避开同伴的脸","左后伸拳向上","中间抬头望天","右后弯臂亮肌肉","左前伸手向镜头","中间叉腰抬头","右前张手向外"],
  [11,7,"33","最后一班摩天轮","后排喊茄子，前排故意不配合！","让轮心在后排头顶，闪光前先对焦眼睛","左后张嘴大笑","中间抬头眯眼笑","右后向中间靠","左前闭眼比耶","中间抬起下巴","右前嘟嘴"],
];
const frames = edits.map(([l,s,rows,title,call,tip,...directions],i) => {
  const n = Math.floor(i / 6) + 1;
  const id = n + "-" + i % 6;
  const p = poses.length;
  poses.push(title);
  prompts.push(call);
  moves.push(directions.join("|"));
  return [l,n,s,p,id];
});
samples.push(...frames);

const albumInfo = new Map();
const frameInfo = p => albumInfo.get(p) || edits[p - 8];
const wideByPose = new Map();
const panoramas = landscapes.map(shot => {
  const p = poses.length;
  wideByPose.set(p,shot);
  poses.push(shot.title);
  prompts.push(shot.calls[0]);
  moves.push(shot.moves.join("|"));
  return [shot.place,shot.moves.length,shot.style,p,"w-"+shot.id];
});
samples.push(...panoramas);
const album=installAlbum();
samples.push(...album);
const batch=36;
let visibleCount=batch, returnScroll=0;
const sizes = ["不限","近景","中景","全身","远景"];
// Legacy sprite positions and frame IDs keep existing favourites compatible.
const fullBody = new Set(["2-1","3-1","4-0","4-3","5-3"]);
const medium = new Set(["1-1","1-2","1-3","2-2","2-4","3-4","4-1","4-4","4-5","5-0","5-4","6-2","6-3","6-4"]);
const legacySizes = [2,1,1,2,3,2,2,2,2,1,3,3,3,2,2,3];
function sizeOf(x) {
  if (albumInfo.has(x[3])) return 3;
  if (wideByPose.has(x[3])) return 4;
  if (x.length===4) return 0;
  if (typeof x[4]==="number") return legacySizes[samples.findIndex(y=>y[4]===x[4] && y[5]===x[5] && y[6]===x[6])];
  return fullBody.has(x[4]) ? 3 : medium.has(x[4]) ? 2 : 1;
}
let scale = 0;
let page = "home",
  place = -1,
  num = 0,
  style = -1,
  roll = 3,
  cue = 0,
  trail = [],
  photos = {},
  current,
  items = [],
  local = false;
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}
let fav = read("roll-fav"),
  done = read("roll-done");
const key = (x) => x.slice(0, 4).join(".");
function toggle(list, name, obj) {
  const i = list.findIndex((x) => key(x) === key(obj));
  if (i < 0) list.push(obj);
  else list.splice(i, 1);
  try {
    localStorage.setItem("roll-" + name, JSON.stringify(list));
  } catch {
    alert("浏览器无法保存，当前页面仍可使用");
  }
}
const btn = (a, t, c = "outline") =>
  '<button class="' + c + '" data-a="' + a + '">' + t + "</button>";
const actions = (...a) => '<div class="actions">' + a.join("") + "</div>";
const goBtn = (a, t) => btn(a, t, "primary");
const head = (en, t, right = "") =>
  "<nav>" +
  btn("back", "‹", "back") +
  "<h1><small>" +
  en +
  "</small>" +
  t +
  "</h1>" +
  right +
  "</nav>";
const loc = (i) => i >= 12 ? [i === 12 ? "w-5-2" : "w-6-0"] : [
  1,
  [551, 702, 856][i % 3],
  [214, 374, 534, 698][Math.floor(i / 3)],
  136,
  114,
];
const photo = (src, a, label = "", ratio = "", extra = "") =>
  "<button " +
  (a ? 'data-a="' + a + '"' : "disabled") +
  ' aria-label="' +
  (label || "查看拍摄指导") +
  '" class="pic ' +
  extra +
  '" style="' +
  (ratio ? "aspect-ratio:" + ratio : "") +
  '">' +
  (typeof src[0] === "string"
    ? '<img loading="lazy" decoding="async" class="frame" alt="" src="frames/' + src[0] + '.webp">'
    : '<img alt="" data-pos="' +
  src.join(",") +
  '" src="0' +
  src[0] +
  '.png">') +
  (label ? '<span class="caption">' + label + "</span>" : "") +
  "</button>";
function fit() {
  root.querySelectorAll("img[data-pos]").forEach((el) => {
    let [, x, y, w, h] = el.dataset.pos.split(",").map(Number),
      { clientWidth: W, clientHeight: H } = el.parentElement,
      z = Math.max(W / w, H / h);
    el.style.cssText =
      "width:" +
      1536 * z +
      "px;left:" +
      ((W - w * z) / 2 - x * z) +
      "px;top:" +
      ((H - h * z) / 2 - y * z) +
      "px";
  });
}
window.addEventListener("resize", fit);
const names = "ABCDEF";
function points(n, p) {
  if (wideByPose.has(p)) return wideByPose.get(p).marks;
  const shot = frameInfo(p);
  if (shot) {
    const rows = [...shot[2]].map(Number);
    return rows.flatMap((count, row) => Array.from({length: count}, (_,col) => [
      50 + (col - (count - 1)/2) * Math.min(24, 86/count),
      rows.length === 1 ? 35 : 13 + row * 49 / (rows.length - 1)
    ]));
  }
  return Array.from({ length: n }, (_, i) => {
    const f = n > 3 && p !== 5,
      cols = f ? Math.ceil(n / 2) : n,
      col = i % cols;
    let x =
        50 + ((col - ((f && i >= cols ? n - cols : cols) - 1) / 2) * 80) / cols,
      y = f ? (i < cols ? 21 : 48) : 32;
    if (p === 0 || p === 6) y += i % 2 ? 10 : -7;
    if (n === 3 && p === 0) y = i === 1 ? 53 : 24;
    if (p === 3) {
      y = i ? 18 : 54;
      x = i ? 50 + ((i - n / 2) * 75) / n : 26;
    }
    if (n === 1) {
      x = 50;
      y = 33;
    } else if (p === 4) {
      x = 50 + 31 * Math.sin((2 * Math.PI * i) / n);
      y = 34 - 21 * Math.cos((2 * Math.PI * i) / n);
    }
    return [x, y];
  });
}
function diagram([l, n, s, p]) {
  return (
    '<svg class="board" viewBox="0 0 320 210" style="height:auto"><path d="M16 15L160 180L304 15" fill="none" stroke="#98765c" stroke-dasharray="5 5"/>' +
    points(n, p)
      .map(
        ([x, y], i) =>
          '<g transform="translate(' +
          x * 3.2 +
          " " +
          y * 2.1 +
          ')"><circle r="15" fill="#171614" stroke="#ff792f"/><text text-anchor="middle" y="6" fill="white">' +
          names[i] +
          "</text></g>",
      )
      .join("") +
    '<text x="160" y="190" fill="#ff792f" text-anchor="middle">相机 ↑</text></svg>'
  );
}
function shuffle(a) {
  return a
    .map((x) => [Math.random(), x])
    .sort((a, b) => a[0] - b[0])
    .map((x) => x[1]);
}
function deck() {
  visibleCount=batch;
  if (!local && !num && !scale && style < 0 && place < 0)
    return roll === 3
      ? [frames[0],album[2*180+4*30+6],album[9*180+2*30+11],frames[9],panoramas[15]]
      : [...shuffle(samples.filter(x => sizeOf(x)!==4)).slice(0,4),shuffle(panoramas)[0]];
  let a = samples.filter(
    (x) =>
      (place < 0 || x[0] === place) &&
      (!num || x[1] === num) &&
      (style < 0 || x[2] === style) && (!scale || sizeOf(x) === scale),
  );
  // Interleave groups so broad filters show a mix of places and headcounts.
  if(roll===3 && place>=0 && num) return a.sort((x,y)=>Number(albumInfo.has(y[3]))-Number(albumInfo.has(x[3])));
  const ordered=shuffle(a);
  if (ordered.length>1 && ordered[0]===items[0]) ordered.push(ordered.shift());
  return ordered;
}
const thumb = (x) => (x.length > 4 ? x.slice(4) : loc(x[0]));
const wideCard = (x,i,wall) => btn("open:"+i,
  '<img loading="lazy" src="frames/'+x[4]+'.webp" alt="'+poses[x[3]]+'">' +
  (wall ? "" : '<span><small>'+x[1]+' 人　/　'+places[x[0]]+'</small>'+poses[x[3]]+'</span>'),"wideCard");
const scaleBar = () => '<div class="sizes" role="group" aria-label="景别"><small>景别</small>' +
  sizes.map((t,i)=>'<button data-a="scale:'+i+'" aria-pressed="'+(scale===i)+'">'+t+'</button>').join("")+'</div>';
const card = (x, i, wall = false) =>
  wideByPose.has(x[3]) ? wideCard(x,i,wall) :
  x.length === 4
    ? btn(
        "open:" + i,
        diagram(x) + '<span class="caption">' + poses[x[3]] + "</span>",
        "pic plan",
      )
    : photo(
        thumb(x),
        "open:" + i,
        wall ? "" : x[1] + "人 · " + poses[x[3]],
        wall ? "" : "1.02",
        x[2] === 5 ? "mono" : "",
      );
const pick = (k, t, v) =>
  '<button data-a="' + k + '"><small>' + t + "</small>" + v + "</button>";
const number = () =>
  '<div class="row">' +
  [1, 2, 3, 4, 5, 6]
    .map((i) => btn("num:" + i, i, "chip " + (num === i ? "active" : "")))
    .join("") +
  "</div>";
const file = (k, t, cam = false) =>
  '<label class="primary">' +
  t +
  '<input hidden type=file accept="image/*" ' +
  (cam ? 'capture="environment"' : "") +
  ' data-file="' +
  k +
  '"></label>';
const img = (k) =>
  photos[k] ? '<img class="photo" alt="本机照片" src="' + photos[k] + '">' : "";
const heart = () =>
  btn("fav", fav.some((x) => key(x) === key(current)) ? "♥" : "♡", "heart");
const view = (x) =>
  x.length > 4 ? photo(thumb(x), "", "", wideByPose.has(x[3]) ? "1024/504" : frameInfo(x[3]) ? "1" : "1.22", x[2] === 5 ? "mono" : "") : diagram(x);
const results = new Map();
function show() {
  window.speechSynthesis?.cancel();
  $("#roll").textContent = String(roll).padStart(2, "0");
  let tab = ["home", "places", "styles"].includes(page)
    ? 0
    : ["scene", "people", "results"].includes(page)
      ? 1
      : ["saved", "list", "review", "history"].includes(page)
        ? 3
        : 2;
  $("footer").innerHTML = ["灵感", "实景", "拍摄", "收藏"]
    .map((t, i) =>
      btn(
        ["home", "scene", "guide", "saved"][i],
        "<small>" + ["IDEAS", "SCENE", "SHOOT", "SAVED"][i] + "</small>" + t,
        i === tab ? "active" : "",
      ),
    )
    .join("");
  let [l, n, s, p] = current || samples[5],
    html = "",
    wide = wideByPose.get(p),
    filtered = scale || num || place >= 0 || style >= 0;
  switch (page) {
    case "home":
    case "results": {
      let wall = page === "home" && !filtered;
      html =
        page === "home"
          ? "<nav>" +
            pick("places", "PLACE", places[place] || "地点") +
            pick("styles", "PEOPLE", num ? num + " 人" : "人数") +
            pick("styles", "STYLE", styles[style] || "风格") +
            btn("saved", "♡", "heart") +
            "</nav>"
          : head("YOUR ROLL", "你们的这一卷") + img("scene");
      html += scaleBar();
      if (!wall)
        html +=
          '<div class="row"><small>' +
          [places[place], num ? num + " 人" : "", styles[style],scale ? sizes[scale] : ""]
            .filter(Boolean)
            .join(" · ") +
          " · " + items.length + " 张</small>" +
          btn("clear", "清除筛选", "fit") +
          "</div>";
      if (!items.length) {
        html += "<p>当前组合暂无样片，试试放宽地点或风格。</p>" +
          actions(goBtn("broaden","只看人数和景别"));
        break;
      }
      html +=
        '<div class="film grid ' +
        (wall ? (roll === 3 ? "wall" : "wall mixed") : "") +
        '">' +
        items.slice(0,visibleCount).map((x, i) => card(x, i, wall)).join("") +
        "</div>" +
        (items.length>visibleCount ? actions(btn("more","加载更多 · "+visibleCount+" / "+items.length)) : "") +
        (items.some((x) => x.length === 4)
          ? '<span class="tag">字母代表同行人，点开查看逐人动作</span>'
          : "") +
        (items.length > 1 ? actions(goBtn("shuffle", icon(5) + (wall ? "换一卷" : "打乱顺序"))) : "");
      break;
    }
    case "places":
      html =
        head("PLACES", "地点索引") +
        '<input id="search" placeholder="搜索地点或场景"><div class="grid three film">' +
        places
          .map((t, i) =>
            photo(loc(i), "place:" + i, t, "1", place === i ? "active" : ""),
          )
          .join("") +
        "</div>" +
        actions(btn("place:-1", "不限地点"), goBtn("home", "确认地点"));
      break;
    case "styles":
      html =
        head("PEOPLE & STYLE", "人数与风格") + scaleBar() +
        number() +
        '<div class="grid film" style="margin-top:14px">' +
        styles
          .map((t, i) =>
            photo(
              [1, i % 2 ? 1288 : 1060, [210, 375, 534, 692][i >> 1], 211, 110],
              "style:" + i,
              t,
              "1.52",
              style === i ? "active" : "",
            ),
          )
          .join("") +
        "</div>" +
        actions(btn("reset", "重置"), goBtn("home", "查看灵感"));
      break;
    case "scene":
      html =
        head("SCENE", "拍下现场") +
        (img("scene") || photo([2, 45, 165, 425, 570], "", "", "0.88")) +
        '<p>把背景放进画面。照片仅在本页预览，不上传。</p><div class="row">' +
        file("scene", "拍照", true) +
        file("scene", "相册") +
        "</div>" +
        actions(goBtn("people", "确认同行人"));
      break;
    case "people":
      html =
        head("PEOPLE", "确认同行人") +
        (img("people") || img("scene")) +
        file("people", "选择合照（可选）") +
        "<p>穿着今天的衣服，选好人数和地点。使用内置样片和站位方案，不会对照片换脸或换装。</p>" +
        number() + scaleBar() +
        '<select id="place">' +
        places
          .map(
            (t, i) =>
              '<option value="' +
              i +
              '" ' +
              (place === i ? "selected" : "") +
              ">" +
              t +
              "</option>",
          )
          .join("") +
        "</select>" +
        actions(goBtn("results", "匹配拍法"));
      break;
    case "guide": {
      const m = moves[p].split("|");
      html =
        head("POSE GUIDE", "拍摄指导", heart()) +
        view(current) +
        '<small style="margin-top:12px">' +
        places[l] +
        " · " +
        n +
        "人 · " +
        styles[s] + (sizeOf(current) ? " · " + sizes[sizeOf(current)] : "") +
        "</small><h2>" +
        poses[p] +
        "</h2>" +
        Array.from(
          { length: n },
          (_, i) =>
            '<div class="line"><span>' +
            names[i] +
            "</span>" +
            (wide || frameInfo(p) ? m[i] : n === 1
              ? [
                  "侧身回头，放松肩膀",
                  "轻轻靠坐，看向远处",
                  "面向远方，抬手遮阳",
                  "手掌托住远景",
                  "低头看镜头",
                  "自然迈步",
                  "听到名字再回头",
                  "向镜头挥手",
                ][p]
              : m[
                  i === 0 && p === 0 && n === 3
                    ? 2
                    : p === 0 && n === 3
                      ? i - 1
                      : p === 3 && i > 0
                        ? 1 + ((i - 1) % 2)
                        : i % 3
                ]) +
            "</div>",
        ).join("") +
        actions(btn("next", wide ? "换张远景" : "换姿势"), goBtn("position", "看站位"));
      break;
    }
    case "position":
      html =
        head("CAMERA POSITION", "站位与机位") +
        (wide ? view(current) : local && photos.people
          ? img("people")
          : frameInfo(p) ? view(current) : photo(thumb(current), "", "", "2.2")) +
        diagram(current) +
        "<p>" +
        (wide ? wide.camera.slice(0,-1) : frameInfo(p) ? frameInfo(p)[5] : tips[l] +
        "。" +
        [
          "横构图，人物放在侧三分之一处",
          "逆光侧拍，保留一点天空",
          "前景贴近镜头，后排退远，调整高低",
          "寻找暖色侧光，略压低曝光",
          "手机 1×，腰部高度跟拍",
          "找明暗交界，让眼睛朝向光源",
          "平视抓拍，给视线方向留白",
          "用侧面的灯光照亮脸部",
        ][s]) +
        "。</p>" +
        actions(goBtn("director", "开始引导"));
      break;
    case "director":
      html =
        head("DIRECTION", "互动导演") +
        view(current) +
        '<p class="quote">“ ' +
        callout() +
        ' ”</p><div class="row">' +
        goBtn("speak", "播放口令") +
        btn("cue", "换个互动") +
        "</div><p>" + (wide ? wide.camera : "动作刚开始时连拍，保留笑起来的那一刻。") + "</p>" +
        actions(goBtn("finish", "拍完了 ✓"));
      break;
    case "saved":
    case "history": {
      let data = page === "saved" ? fav : done;
      html =
        head("COLLECTIONS", "我的收藏") +
        '<div class="row">' +
        btn("saved", "已收藏 " + fav.length, page === "saved" ? "active" : "") +
        btn(
          "history",
          "已拍摄 " + done.length,
          page === "history" ? "active" : "",
        ) +
        "</div>" +
        (data.length
          ? '<div class="grid film">' +
            data.map((x, i) => card(x, i)).join("") +
            "</div>"
          : "<p>这里还没有记录。点开喜欢的拍法，轻触右上角的心形即可收藏。</p>") +
        actions(btn("home", "找灵感"), goBtn("list", "拍摄清单"));
      break;
    }
    case "list":
      html =
        head("SHOT LIST", "拍摄清单") +
        "<p>完成 " +
        fav.filter((x) => done.some((y) => key(x) === key(y))).length +
        " / " +
        fav.length +
        "</p>" +
        fav
          .map(
            (x, i) =>
              '<div class="line">' +
              btn(
                "check:" + i,
                done.some((y) => key(x) === key(y)) ? "☑" : "☐",
                "active",
              ) +
              btn(
                "open:" + i,
                places[x[0]] + " · " + poses[x[3]] + " · " + x[1] + "人",
                "",
              ) +
              "</div>",
          )
          .join("") +
        actions(goBtn("home", "继续选片"));
      break;
    case "review":
      html =
        head("REVIEW", "成片回看") +
        view(current) +
        '<span class="tag">参考方案</span>' +
        img("result") +
        file("result", "选择成片对比") +
        (photos.result
          ? '<p><a href="' +
            photos.result +
            '" download="ROLL">保存原图</a></p>'
          : "") +
        actions(btn("guide", "重新拍摄"), goBtn("history", "已拍摄"));
      break;
  }
  root.innerHTML = html;
  fit();
}
function callout() {
  const wide = wideByPose.get(current[3]);
  if (wide) return wide.calls[cue];
  if (albumInfo.has(current[3])) {
    const p=current[3];
    return [prompts[p],moves[p].split("|")[0]+"！", "保持这个姿势，放松肩膀，看向光线来的方向。","再来一次，听到三就笑出来！一、二、三！"][cue];
  }
  if (!cue && frameInfo(current[3])) return prompts[current[3]];
  return cue
    ? (current[1] === 1
        ? [
            "向前走三步，最后一步转过来！",
            "肩膀放松，看看右上方。",
            "朝我挥手，像刚见到朋友。",
          ]
        : [
            "谁最爱睡懒觉？一起看向那个人！",
            "大家一起学最左边的人摆动作！",
            "三、二、一，向中间靠一靠！",
          ])[cue - 1]
    : current[1] === 1
      ? "看远处，听我说三再回头！"
      : prompts[current[3]];
}
function go(to) {
  const from = page;
  if (to === "back") page = trail.pop() || "home";
  else {
    if (to === "home") trail = [];
    else if (to !== page) trail.push(page);
    page = to;
  }
  if (page === "home" || page === "results") {
    local = page === "results";
    if (to !== "back" || !items.length || !["guide","review","saved","list","history"].includes(from)) items = deck();
  }
  if (page === "people") {
    if (!num) num = 3;
    if (place < 0) place = 0;
  }
  if (
    page === "guide" &&
    (!current ||
      (["home", "results"].includes(trail.at(-1)) && !items.includes(current)))
  )
    current = items[0];
  if (page === "guide" && !current) { page = trail.pop() || "home"; }
  if (page === "director") cue = 0;
  if (page === "review") photos.result = results.get(key(current)) || "";
  show();
  scrollTo(0, to==="back" && from==="guide" && ["home","results"].includes(page) ? returnScroll : 0);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-a]");
  if (!b) return;
  const [a, v] = b.dataset.a.split(":"),
    i = +v;
  switch (a) {
    case "place":
      place = place === i ? -1 : i;
      break;
    case "num":
      num = num === i && page !== "people" ? 0 : i;
      break;
    case "style":
      style = style === i ? -1 : i;
      break;
    case "scale":
      scale = i;
      if (page === "home" || page === "results") items = deck();
      break;
    case "broaden":
      place = style = -1;
      return go("home");
    case "reset":
      scale = 0;
      style = -1;
      num = 0;
      break;
    case "clear":
      scale = 0;
      place = style = -1;
      num = 0;
      return go("home");
    case "more": {
      const end=Math.min(items.length,visibleCount+batch);
      root.querySelector(".grid").insertAdjacentHTML("beforeend",items.slice(visibleCount,end).map((x,i)=>card(x,visibleCount+i)).join(""));
      visibleCount=end;
      if(end===items.length) b.parentElement.remove();
      else b.textContent="加载更多 · "+end+" / "+items.length;
      fit(); return;
    }
    case "shuffle":
      roll++;
      items = deck();
      scrollTo(0, 0);
      break;
    case "open":
      if(page==="home"||page==="results") returnScroll=scrollY;
      current = (
        page === "history"
          ? done
          : ["saved", "list"].includes(page)
            ? fav
            : items
      )[i];
      photos.result = results.get(key(current)) || "";
      return go(page === "history" ? "review" : "guide");
    case "next": {
      const [l, n, s, p] = current;
      if(albumInfo.has(p)){
        const group=album.filter(x=>x[0]===l && x[1]===n);
        const matches=group.filter(x=>style<0 || x[2]===s);
        const cycle=matches.length>1?matches:group;
        current=cycle[(cycle.findIndex(x=>x[3]===p)+1)%cycle.length];
        scrollTo(0,0);
        break;
      }
      if (wideByPose.has(p) || scale) {
        const pool = wideByPose.has(p) ? panoramas : samples.filter(x=>sizeOf(x)===sizeOf(current));
        const options = pool.filter(x=>x[1]===n);
        const exact = options.filter(x=>(place<0 || x[0]===l) && (style<0 || x[2]===s));
        const cycle = exact.length>1 ? exact : options;
        current = cycle[(cycle.findIndex(x=>key(x)===key(current))+1)%cycle.length] || current;
        break;
      }
      const related = frames.filter(x => x[1] === n && (place < 0 || x[0] === l) && (style < 0 || x[2] === s));
      if (frameInfo(p) && related.length > 1) {
        current = related[(related.findIndex(x => key(x) === key(current)) + 1) % related.length];
        break;
      }
      current = samples.find(
        (x) => x[0] === l && x[1] === n && x[3] === (p + 1) % 8 && x[2] === s,
      ) || [l, n, s, (p + 1) % 8];
      break;
    }
    case "fav":
      toggle(fav, "fav", current);
      break;
    case "check":
      toggle(done, "done", fav[i]);
      break;
    case "finish":
      photos.result = results.get(key(current)) || "";
      if (!done.some((x) => key(x) === key(current)))
        toggle(done, "done", current);
      return go("review");
    case "cue":
      cue = albumInfo.has(current[3]) ? (cue+1)%4 : wideByPose.has(current[3]) ? (cue+1)%3 : (cue % 3) + 1;
      break;
    case "speak":
      if (!window.speechSynthesis)
        return alert("当前浏览器不支持语音，请照着口令读。");
      speechSynthesis.cancel();
      let voice = new SpeechSynthesisUtterance(callout());
      voice.lang = "zh-CN";
      speechSynthesis.speak(voice);
      return;
    default:
      return go(a);
  }
  show();
});
root.oninput = (e) => {
  if (e.target.id === "search")
    root
      .querySelectorAll(".pic")
      .forEach(
        (el) =>
          (el.style.display = el.textContent.includes(e.target.value.trim())
            ? ""
            : "none"),
      );
};
root.onchange = (e) => {
  const k = e.target.dataset.file;
  if (e.target.id === "place") place = +e.target.value;
  if (k && e.target.files[0]) {
    if (photos[k]) URL.revokeObjectURL(photos[k]);
    photos[k] = URL.createObjectURL(e.target.files[0]);
    if (k === "result") results.set(key(current), photos[k]);
    show();
  }
};
go("home");
