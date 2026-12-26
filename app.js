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
  "海边 山野 城市 古镇 草地 夜市 车站 咖啡馆 雪山 沙漠 露营地 游乐园".split(
    " ",
  );
const styles =
  "电影大片 日系文艺 错位搞笑 复古港风 青春抓拍 黑白杂志 松弛感 夜景闪光".split(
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
const loc = (i) => [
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
  '"><img alt="" data-pos="' +
  src.join(",") +
  '" src="0' +
  src[0] +
  '.png">' +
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
  if (!local && !num && style < 0 && place < 0)
    return roll === 3 ? samples.slice(0, 5) : shuffle(samples).slice(0, 5);
  let l = place < 0 ? 0 : place,
    n = num || 3,
    s = style < 0 ? 0 : style;
  let a = samples.filter(
    (x) =>
      (place < 0 || x[0] === place) &&
      (!num || x[1] === num) &&
      (style < 0 || x[2] === style),
  );
  let list = shuffle(a);
  if (!num && list.length) n = list[0][1];
  if (place < 0 && list.length) l = list[0][0];
  for (let p of shuffle([0, 1, 2, 3, 4, 5, 6, 7]))
    if (!list.some((x) => x[3] === p)) list.push([l, n, s, p]);
  return list.slice(0, 6);
}
const thumb = (x) => (x.length > 4 ? x.slice(4) : loc(x[0]));
const card = (x, i, wall = false) =>
  x.length === 4
    ? btn(
        "open:" + i,
        diagram(x) + '<span class="caption">' + poses[x[3]] + "</span>",
        "pic plan",
      )
    : photo(
        thumb(x),
        "open:" + i,
        wall ? "" : poses[x[3]],
        wall ? "" : "1.02",
        x.length === 4 ? "plan" : "",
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
  x.length > 4 ? photo(thumb(x), "", "", "1.22") : diagram(x);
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
    filtered = num || place >= 0 || style >= 0;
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
      if (!wall)
        html +=
          '<div class="row"><small>' +
          [places[place], num ? num + " 人" : "", styles[style]]
            .filter(Boolean)
            .join(" · ") +
          "</small>" +
          btn("clear", "清除筛选", "fit") +
          "</div>";
      html +=
        '<div class="film grid ' +
        (wall ? "wall" : "") +
        '">' +
        items.map((x, i) => card(x, i, wall)).join("") +
        "</div>" +
        (items.some((x) => x.length === 4)
          ? '<span class="tag">字母代表同行人，点开查看逐人动作</span>'
          : "") +
        actions(goBtn("shuffle", icon(5) + "换一卷"));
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
        head("PEOPLE & STYLE", "人数与风格") +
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
        number() +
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
        styles[s] +
        "</small><h2>" +
        poses[p] +
        "</h2>" +
        Array.from(
          { length: n },
          (_, i) =>
            '<div class="line"><span>' +
            names[i] +
            "</span>" +
            (n === 1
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
        actions(btn("next", "换姿势"), goBtn("position", "看站位"));
      break;
    }
    case "position":
      html =
        head("CAMERA POSITION", "站位与机位") +
        (local && photos.people
          ? img("people")
          : photo(thumb(current), "", "", "2.2")) +
        diagram(current) +
        "<p>" +
        tips[l] +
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
        ][s] +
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
        "</div><p>动作刚开始时连拍，保留笑起来的那一刻。</p>" +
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
  if (to === "back") page = trail.pop() || "home";
  else {
    if (to === "home") trail = [];
    else if (to !== page) trail.push(page);
    page = to;
  }
  if (page === "home" || page === "results") {
    local = page === "results";
    items = deck();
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
  if (page === "director") cue = 0;
  if (page === "review") photos.result = results.get(key(current)) || "";
  show();
  scrollTo(0, 0);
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
    case "reset":
      style = -1;
      num = 0;
      break;
    case "clear":
      place = style = -1;
      num = 0;
      return go("home");
    case "shuffle":
      roll++;
      items = deck();
      scrollTo(0, 0);
      break;
    case "open":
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
      cue = (cue % 3) + 1;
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
