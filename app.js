"use strict";
const $ = (selector) => document.querySelector(selector);
const icons = {
  pin: "M6 3h12a1 1 0 0 1 1 1v18l-7-5-7 5V4a1 1 0 0 1 1-1Z",
  heart: "M20 5c-2-2-6-2-8 1C10 3 6 3 4 5c-3 3-2 7 1 10l7 6 7-6c3-3 4-7 1-10Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  pen: "m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Zm10-10 5 5M4 15l5 5",
  shuffle: "M3 6h2q3 0 7 6t7 6h2m-3-3 3 3-3 3M3 18h2q2 0 4-3M15 8q2-2 4-2h2m-3-3 3 3-3 3",
  reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  moon: "M20.5 14a9 9 0 1 1-11-11 9 9 0 0 0 11 11Z",
  down: "m6 9 6 6 6-6",
  close: "m5 5 14 14M5 19 19 5",
  grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  rows: "M3 5h18M3 12h18M3 19h18",
  save: "M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4",
  photo:
    "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm-2 14 5-5 4 4 4-5 5 6M11 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z",
  arrow: "m9 6 6 6-6 6",
};
function icon(key) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="' + icons[key] + '"/>';
  return svg;
}
document.querySelectorAll("[data-icon]").forEach((el) => el.replaceWith(icon(el.dataset.icon)));
function el(tag, cls = "", text = "") {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}
function action(text, handler, cls = "", symbol = "") {
  const node = el("button", cls, text);
  if (symbol) node.prepend(icon(symbol));
  node.onclick = handler;
  return node;
}
function link(text, path, download = false) {
  const a = el("a", "", text);
  a.href = path;
  if (download) a.download = "";
  return a;
}
function toggle(node, value) {
  node.setAttribute("aria-pressed", String(value));
}
let noticeTimer;
function notify(text) {
  clearTimeout(noticeTimer);
  $("#toast").textContent = text;
  noticeTimer = setTimeout(() => ($("#toast").textContent = ""), 2800);
}
function read(key, initial) {
  try {
    return JSON.parse(localStorage.getItem("bang:" + key)) ?? initial;
  } catch {
    return initial;
  }
}
function storeValue(key, value) {
  try {
    localStorage.setItem("bang:" + key, JSON.stringify(value));
  } catch {
    notify("브라우저 저장이 꺼져 있어 이 창에서만 유지됩니다.");
  }
}
const byName = new Map(fonts.map((f) => [f.name, f]));
const byId = new Map(fonts.map((f) => [f.id, f]));
const pictures = samples
  .map((sample) => ({ ...sample, font: byName.get(sample.font) }))
  .filter((item) => item.font);
const photos = new Map(fonts.map((f) => [f.id, []]));
pictures.forEach((item) => photos.get(item.font.id).push(item));
const saved = new Set([].concat(read("saved", [])).filter((id) => byId.has(id)));
const weights = new Map();
const query = $("#query"),
  copy = $("#copy"),
  size = $("#size"),
  results = $("#results");
// Keep one set of controls, including the active Korean input and cursor.
// Reserve the editor's original space so docking never moves the results.
const hero = $("#try");
function dockPreview() {
  if (hero.hidden) return;
  const rect = hero.getBoundingClientRect();
  // Switch as the large input leaves view, while the last row is still visible.
  const dock = rect.bottom <= 126;
  if (dock === hero.classList.contains("docked")) return;
  if (dock) hero.style.setProperty("--expanded", rect.height + "px");
  hero.classList.toggle("docked", dock);
}
window.addEventListener("scroll", dockPreview, { passive: true });
let layoutWidth = innerWidth;
window.addEventListener("resize", () => {
  if (layoutWidth === innerWidth) return;
  layoutWidth = innerWidth;
  hero.classList.remove("docked");
  dockPreview();
});

const pageSize = 12;
let section,
  category = "",
  page = 1,
  layout = read("layout", "grid"),
  night = false;
const initialSize = innerWidth < 350 ? 25 : innerWidth <= 760 ? 28 : innerWidth < 980 || innerWidth >= 1200 ? 30 : 38;
size.value = initialSize;
const phrases = [
  "",
  "오늘도 기분 좋은 하루!",
  "봄비 3.8 mm, 오후에 갬",
  "우리, 여기서 한 장 찍자!",
  "책갈피 사이에 차표가 있었다.",
  "출발 08:10 / B열 12번",
  "살금살금, 첨벙!",
  "Aa Bb  0123456789",
  "흙을 밟고 맑은 물을 건너",
  "마음에 쏙 드는 글씨",
  "작은 꽃이 피었습니다.",
  "숲길을 걷는 고양이",
  "반가워, Hello! 123",
  "흙과 빛, 그리고 바람",
  "오늘의 나에게 보내는 편지",
];
const specimenCopy = {
  "read-neutral": "오늘 배송은 여기까지예요.",
  "read-humanist": "숲에서 길을 물었다.",
  "read-soft": "앗, 양말 한 짝이 없다!",
  "read-precision": "입력 전압 12.0 V",
  "read-open": "2층으로 올라오세요",
  "read-micro": "산책 08:42",
  "read-novel": "아무도 섬을 떠나지 않았다.",
  "read-essay": "나를 닮은 의자에 앉아",
  "read-even-serif": "젖은 돌은 빛을 오래 품는다.",
  "read-semi-serif": "기록을 읽는 세 가지 방법",
  "read-compact": "제9조 적용 범위",
  "read-air": "가만히, 숨을 들이쉽니다.",
  "read-ground": "북문에서 만나요",
  "read-lift": "왜 낮에도 달이 보일까?",
  "read-rhythm": "그릇 둘, 숟가락 셋",
  "read-grid": "반납일 03.08 금요일",
  "read-light": "첫 장은 비워 두세요.",
  "read-clarity": "B동 108호",
  "read-primer": "꼭꼭 숨어라, 꼬리 보인다!",
  "read-press": "마을 극장, 8년 만에 불 켜",
  "cue-caption": "[빗소리] 잠깐, 들려?",
  "homeward": "나 이제 골목 어귀야.",
  "lot-price": "세 봉지에 오천 원!",
  "trailmark": "능선까지 1.8 km",
  "dim-note": "조립 전 간격 3 mm",
  "keepsake": "네 소매에 봄을 달았다",
  "park-deck": "지하 2층 C구역",
  "bluehour": "마지막 곡은 당신에게",
  "lap-time": "결승선 00:48.36",
  "bumper": "햇감자 한 소쿠리",
  "trace-line": "또박또박 가나다",
  "harbor": "배가 들어온다",
  "crate-cut": "위로 두세요",
  "velodrome": "한 바퀴만 더!",
  "stack-index": "반납은 이쪽입니다",
  "calyx": "지기 전날의 모란",
  "mass-dot": "순중량 0.825 kg",
  "puddle": "물웅덩이야, 비켜!",
  "seat-mark": "나열 7번",
  "interlude": "곧 2막이 시작됩니다",
  "neo-mono": "print(\"안녕\")",
  "medium-scale": "괄호 안의 작은 역사",
  "planit": "이번 역은 솔바람",
  "yul-do": "밤을 건너온 편지",
  "reflex": "소리보다 한발 먼저",
  "equilibrium": "점과 선 사이",
  "sigma": "이번 달 잔액 38,500원",
  "softframe": "포근한 오후 세 시",
  "aether": "고도 380 km",
  "dotless": "오늘도 만 보 달성",
  "steelcore": "들보를 올리는 날",
  "centric": "잔을 고르는 기준",
  "nouvelle": "낯선 취향의 수집가",
  "hexa-lattice": "벌집 속의 우주",
  "padonal": "여름을 가르는 파도",
  "yeoul-letter-flow": "추신, 바다는 아직 파래.",
  "cheolgak02": "첫차는 새벽 다섯 시",
  "yeoun": "향이 머문 방",
  "pyeonsim": "기울어진 오후",
  "onmaru-beonjim": "장독대에 봄비",
  "onmaru-galpil": "바람을 가르다",
  "danrak": "서두르지 않는 여행",
  "byeolbit16": "별을 주웠다!",
  "onmaru": "문득 고향 냄새가 났다.",
  "banggeut": "너 오면 딸기 먹자!"
};
function sampleText(font) {
  if (copy.value.trim()) return copy.value;
  if (layout === "lines") return phrases[1];
  return specimenCopy[font.id] || photos.get(font.id)?.[0]?.title || phrases[1];
}
let phrase = 0;
function updateCopy() {
  document
    .querySelectorAll(".sentence")
    .forEach((p) => (p.textContent = sampleText(byId.get(p.dataset.id))));
}
function updateSize() {
  results.style.setProperty("--size", size.value + "px");
  $("output").textContent = size.value + "px";
}
function setNight(value) {
  night = value;
  results.classList.toggle("night", night);
  toggle($("#dark"), night);
}
let draft = "";
copy.oninput = () => {
  draft = copy.value;
  $("#shuffle").lastChild.textContent = "다른 문장";
  updateCopy();
};
copy.onfocus = () => {
  if (phrases.includes(copy.value)) copy.select();
};
size.oninput = updateSize;
$("#dark").onclick = () => setNight(!night);
$("#shuffle").onclick = () => {
  const returnToDraft = draft && copy.value !== draft;
  if (returnToDraft) copy.value = draft;
  else {
    phrase = (phrase + 1) % phrases.length;
    copy.value = phrases[phrase];
  }
  $("#shuffle").lastChild.textContent = draft && !returnToDraft ? "내 문장" : "다른 문장";
  copy.scrollLeft = 0;
  updateCopy();
};
$("#reset").onclick = () => {
  copy.value = copy.defaultValue;
  phrase = 0;
  $("#shuffle").lastChild.textContent = draft ? "내 문장" : "다른 문장";
  size.value = initialSize;
  weights.clear();
  setNight(false);
  updateSize();
  render();
};
updateSize();

// Binary-only releases can keep their existing cover image.
function fontUrl(font, path) {
  return font.revision ? path + "?v=" + font.revision : path;
}

// Load only the requested cut when its preview approaches the screen.
const loads = new Map();
function getFace(font) {
  const index = weights.get(font.id) || 0;
  const face = font.faces[index],
    src = face.web || face.file;
  // CSS unicode ranges load only the glyph groups needed for this sentence.
  if (face.previewFamily) {
    const key = face.previewFamily;
    const text = sampleText(font).normalize("NFC");
    return { key, ready: document.fonts.load('48px "' + key + '"', text) };
  }
  const key = "preview-" + font.id + "-" + index;
  if (!loads.has(key)) {
    // Fall back to the cover hash for older releases.
    const first = photos.get(font.id)?.[0];
    const version = first && typeof thumbnails !== "undefined" && thumbnails[first.src]?.file;
    const revision = font.revision || (version && version.split("/").pop().split(".")[0]);
    const url = encodeURI(src) + (revision ? "?v=" + revision : "");
    const resource = new FontFace(key, 'url("' + url + '")');
    loads.set(
      key,
      resource.load().then((loaded) => {
        document.fonts.add(loaded);
        return loaded;
      }),
    );
  }
  // Keep the active page and recent previews, not every font ever visited.
  const ready = loads.get(key);
  loads.delete(key);
  loads.set(key, ready);
  if (loads.size > pageSize * 2) {
    const visible = new Set(Array.from(document.querySelectorAll(".sentence"), (n) => n.dataset.key));
    const old = [...loads.keys()].find((k) => !visible.has(k) && k !== key);
    if (old) {
      loads.get(old).then(
        (face) => document.fonts.delete(face),
        () => {},
      );
      loads.delete(old);
    }
  }
  return { key, ready };
}
function loadFace(node) {
  const { key, ready } = getFace(byId.get(node.dataset.id));
  node.dataset.key = key;
  node.classList.add("loading");
  node.parentNode.querySelector(".retry")?.remove();
  ready
    .then(() => {
      if (node.dataset.key !== key) return;
      node.style.fontFamily = '"' + key + '",sans-serif';
      const heading = node.closest(".card")?.querySelector(".name");
      if (heading && !byId.get(node.dataset.id).darkInk) {
        heading.style.fontFamily = node.style.fontFamily;
        heading.classList.add("in-face");
      }
      node.classList.remove("loading");
    })
    .catch(() => {
      loads.delete(key);
      if (node.dataset.key !== key) return;
      node.after(action("글꼴을 불러오지 못했어요. 다시 시도", () => loadFace(node), "retry"));
    });
}
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && target.isConnected) {
        observer.unobserve(target);
        loadFace(target);
      }
    }),
  { rootMargin: "180px" },
);
function favorite(font, button) {
  if (saved.has(font.id)) saved.delete(font.id);
  else saved.add(font.id);
  storeValue("saved", [...saved]);
  toggle(button, saved.has(font.id));
  $("#number").textContent = saved.size;
  if (section === "saved") {
    clearTimeout(noticeTimer);
    const undo = action("되돌리기", () => {
      saved.add(font.id);
      storeValue("saved", [...saved]);
      $("#toast").replaceChildren();
      render();
    });
    $("#toast").replaceChildren(font.name + " 보관함에서 뺐어요. ", undo);
    noticeTimer = setTimeout(() => $("#toast").replaceChildren(), 5000);
    const index = [...results.querySelectorAll(".heart")].indexOf(button);
    render();
    const buttons = results.querySelectorAll(".heart");
    (
      buttons[Math.min(index, buttons.length - 1)] ||
      results.querySelector("a,button") ||
      results
    ).focus({ preventScroll: true });
  }
}
function fontCard(font) {
  const article = el("article", "card");
  const head = el("div", "head"),
    body = el("div", "body"),
    foot = el("div", "foot");
  const title = action(font.name, () => details(font), "name");
  title.append(icon("arrow"));
  const heart = action("", () => favorite(font, heart), "heart", "heart");
  heart.setAttribute("aria-label", font.name + " 보관함에 담기");
  heart.title = "보관함에 담기 또는 빼기";
  toggle(heart, saved.has(font.id));
  head.append(title, el("span", "type", font.type), heart);
  const p = el("p", "sentence loading");
  p.dataset.id = font.id;
  if (font.darkInk) p.classList.add("dark-ink");
  body.append(p);
  observer.observe(p);
  if (font.faces.length > 1) {
    const style = el("select");
    style.setAttribute("aria-label", font.name + " 굵기");
    font.faces.forEach((face) => style.add(new Option(face.name)));
    style.selectedIndex = weights.get(font.id) || 0;
    style.onchange = () => {
      weights.set(font.id, style.selectedIndex);
      observer.unobserve(p);
      loadFace(p);
    };
    foot.append(style);
  } else foot.append(el("span", "cut", font.faces[0].name));
  const portfolio = photos.get(font.id);
  if (portfolio.length) foot.append(action("견본", () => show(portfolio, 0), "sample", "photo"));
  const download = link("다운로드", fontUrl(font, font.file), true);
  download.prepend(icon("save"));
  download.className = "download";
  download.setAttribute(
    "aria-label",
    font.name + " 다운로드 " + font.file.split(".").pop().toUpperCase(),
  );
  foot.append(download);
  article.append(head);
  if (portfolio.length && layout !== "lines") {
    const cover = portfolio[0];
    const open = action("", () => show(portfolio, 0), "specimen-cover");
    open.setAttribute("aria-label", font.name + " · " + cover.title + " 크게 보기");
    const image = new Image();
    image.alt = cover.title;
    image.loading = "lazy";
    image.decoding = "async";
    image.onload = () => {
      if (image.naturalWidth / image.naturalHeight < 1.32) {
        open.classList.add("portrait");
        open.style.setProperty("--artwork", 'url("' + encodeURI(image.src) + '")');
      }
    };
    image.onerror = () => {
      if (image.getAttribute("src") === cover.src) open.remove();
      else image.src = cover.src;
    };
    image.src = wall.thumbnail(cover);
    open.append(image);
    article.append(open);
  }
  article.append(body);
  if (layout !== "lines" && font.moods) article.append(tagList(font));
  article.append(foot);
  return article;
}
// A paragraph at reading size comes first for the text families.
function readingProof(font) {
  $("#reading-proof")?.remove();
  const art = $("#art");
  art.classList.remove("folded");
  if (!font.id.startsWith("read-") && font.id !== "onkan-sans") return;
  const dictionary = "갈피 [명사] 겹쳐 놓은 종이나 책장 사이. 책갈피에 붉은 단풍잎을 끼워 두었다.\n\n갈피를 잡다　일의 흐름이나 사정을 알아차리다. 처음에는 막막했지만 기록을 날짜별로 늘어놓으니 조금씩 갈피가 잡혔다.";
  const article = "동네 극장이 8년 만에 문을 열었다. 첫 상영은 오전 10시였지만, 매표소 앞에는 이른 아침부터 줄이 늘어섰다.\n\n골목 건너편에서 빵집을 하는 주인은 “영화가 끝나면 다들 이쪽으로 오거든요. 오늘은 반죽을 두 번 더 했어요”라며 웃었다.";
  const prose = "새벽에 비가 그쳤다. 마당에 나가 보니 밤새 떨어진 살구가 돌계단 아래에 수북했다. 그중에 가장 노란 것을 하나 집어 소매에 문질렀다.\n\n옆집 대문이 열렸다. 바구니를 든 아이가 고개를 내밀었다. “우리 집 나무에서도 이쪽으로 떨어졌을까요?”";
  const notice = "도서관은 매주 월요일에 쉽니다. 빌린 책은 정문 옆 반납함에 넣어 주세요.\n\n108번 버스는 오전 8시 30분부터 15분 간격으로 출발합니다. 다음 정류장은 시청 앞입니다.";
  const clause = "제12조(열람 신청) ① 신청인은 열람하려는 자료의 이름과 범위를 적어 낸다.\n② 담당자는 신청을 받은 날부터 7일 이내에 열람 가능 여부를 알린다. 다만, 원본이 훼손될 우려가 있으면 사본을 제공할 수 있다.";
  const types = { 사전: dictionary, "조문 예시": clause, 기사: article, 산문: prose, 안내문: notice };
  const defaults = { compact: "사전", press: "기사", grid: "조문 예시", neutral: "안내문", clarity: "안내문", open: "안내문", ground: "안내문", micro: "안내문" };
  const panel = el("section"), bar = el("div", "reading-bar"), kind = el("select");
  panel.id = "reading-proof";
  panel.setAttribute("aria-label", "본문 크기로 읽어 보기");
  for (const id of Object.keys(types)) kind.add(new Option(id, id));
  kind.value = font.id === "onkan-sans" ? "안내문" : (defaults[font.id.slice(5)] || "산문");
  if (font.id !== "read-compact") types["조문 예시"] = clause.replace("①", "(1)").replace("②", "(2)");
  kind.setAttribute("aria-label", "본문 종류");
  const text = el("div", "reading-text", types[kind.value]);
  text.setAttribute("role", "textbox");
  text.setAttribute("aria-label", "본문을 직접 바꿔 보세요");
  text.setAttribute("aria-multiline", "true");
  text.contentEditable = "plaintext-only";
  text.spellcheck = false;
  text.hidden = true;
  kind.onchange = () => { text.textContent = types[kind.value]; };
  bar.append(kind);
  const sizes = [12, 14, 16, 18].map(n => {
    const btn = action(n + "px", () => {
      text.style.fontSize = n + "px";
      sizes.forEach(el => toggle(el, el === btn));
    });
    bar.append(btn);
    return btn;
  });
  sizes[2].click();
  const msg = el("small", "", "글꼴을 불러오고 있어요.");
  art.classList.add("folded");
  const reveal = action("문장 카드 펼치기", () => {
    const folded = art.classList.toggle("folded");
    reveal.textContent = folded ? "문장 카드 펼치기" : "문장 카드 접기";
    reveal.setAttribute("aria-expanded", String(!folded));
  }, "reading-art");
  reveal.setAttribute("aria-expanded", "false");
  panel.append(bar, text, msg, reveal);
  art.before(panel);
  const { key, ready } = getFace(font);
  ready.then(() => {
    text.style.fontFamily = '"' + key + '",sans-serif';
    text.hidden = false;
    msg.textContent = "본문을 눌러 직접 고쳐 보세요.";
  }).catch(() => { msg.textContent = "본문 글꼴을 불러오지 못했습니다."; });
}
function details(font) {
  readingProof(font);
  $("#font-title").textContent = font.name;
  const box = $("#description");
  box.replaceChildren(el("p", "", font.about), tagList(font, true));
  if (font.preview) box.append(link("픽셀 크기별로 써 보기 →", font.preview));
  const portfolio = photos.get(font.id);
  if (portfolio.length) {
    const strip = el("div", "proofs");
    portfolio.forEach((item, i) => {
      const open = action("", () => show(portfolio, i));
      const image = new Image();
      image.src = wall.thumbnail(item);
      image.alt = item.title + " 크게 보기";
      image.loading = "lazy";
      open.append(image);
      strip.append(open);
    });
    box.append(el("h3", "", "사용 시안"), strip);
  }
  const links = el("div", "files");
  for (const face of font.faces) {
    for (const path of [face.file, face.web].filter(Boolean)) {
      links.append(link(face.name + " " + path.split(".").pop().toUpperCase() + " ↓", fontUrl(font, path), true));
    }
  }
  for (const extra of font.extras || []) links.append(link(extra.name + " ↓", extra.file === font.file ? fontUrl(font, extra.file) : extra.file, true));
  if (font.specimen) links.append(link("견본 PDF ↗", font.specimen));
  box.append(el("h3", "", "파일별 다운로드"), links, el("h3", "", "사용 조건"));
  box.append(
    font.license
      ? link(font.license.name + " ↗", font.license.url)
      : el("p", "", "이 글꼴의 이용 조건은 아직 등록되지 않았습니다."),
  );
  $("#shared").textContent = "";
  const url = new URL(location.pathname, location.href);
  url.hash = "font/" + font.id;
  $("#share").onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      $("#shared").textContent = "링크를 복사했어요.";
    } catch {
      $("#shared").replaceChildren(link(url.href, url.href));
    }
  };
  $("#detail").showModal();
  makeCard(font);
}
const wall = createGallery();
const show = wall.show;
$("#help").onclick = () => $("#guide").showModal();
document.querySelectorAll("dialog").forEach(
  (d) =>
    (d.onclick = (e) => {
      const r = d.getBoundingClientRect();
      if (
        e.target === d &&
        (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      )
        d.close();
    }),
);
const clean = (s) => s.toLowerCase().replace(/\s+/g, "");
const initials = (s) =>
  s.replace(
    /[가-힣]/g,
    (c) => "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor((c.charCodeAt(0) - 44032) / 588)],
  );
// Mood is independent of the existing type category and search query.
const moodChoice = el("select", "mood-choice");
moodChoice.id = "mood";
moodChoice.setAttribute("aria-label", "미감으로 찾기");
moodChoice.add(new Option("모든 분위기", ""));
const palette = new Set(fonts.flatMap(f => f.moods || []));
for (const m of [...palette].sort((a,b) => a.localeCompare(b,"ko"))) {
  moodChoice.add(new Option(m, m));
}
$(".options").prepend(moodChoice);
function tagList(font, detail = false) {
  const box = el("div", "font-tags");
  const labels = [...new Set([...(font.moods || []), ...(font.features || []),
    ...(detail ? font.tags.filter(t => !["OFL","한글","영문",font.type].includes(t) && !/^\d+$/.test(t)) : [])])];
  for (const tag of (detail ? labels : labels.slice(0,3))) {
    const displayed = ({"넓은속공간":"넓은 속공간","고정폭숫자":"고정폭 숫자","가벼운획":"가벼운 획","둥근끝":"둥근 끝","조밀한획":"조밀한 획","넓은폭":"넓은 폭","좁은폭":"좁은 폭","짧은부리":"짧은 부리","세로획이굵은":"세로획이 굵은","균형잡힌":"균형 잡힌","정확한숫자":"정확한 숫자"})[tag] || tag;
    const item = action(displayed, () => {
      if (detail) $("#detail").close();
      const isMood = palette.has(tag);
      moodChoice.value = isMood ? tag : "";
      query.value = isMood ? "" : tag;
      category = "";
      page = 1;
      render();
      $(".toolbar").scrollIntoView({block:"start"});
      (isMood ? moodChoice : query).focus({preventScroll:true});
    });
    item.setAttribute("aria-label", displayed + " 글꼴 찾기");
    if (palette.has(tag)) item.className = "tone";
    box.append(item);
  }
  return box;
}
const index = new Map(
  fonts.map((f) => [
    f.id,
    clean([f.name, f.type, ...f.tags, initials(f.name), f.id, ...f.faces.map((v) => v.name)].join("|")),
  ]),
);
function empty() {
  const none = section === "saved" && !saved.size;
  const box = el("div", "empty");
  box.append(el("h2", "", none ? "보관함이 비어 있어요" : "일치하는 결과가 없어요"));
  box.append(
    el(
      "p",
      "",
      none ? "글꼴 옆 하트를 눌러 여기에 담아 보세요." : "검색어를 줄이거나 다른 분류를 선택해 보세요.",
    ),
  );
  box.append(none ? link("글꼴 둘러보기", "#fonts") : action("검색 조건 지우기", resetFilter));
  return box;
}
function paginate(total) {
  const bar = $("#pages");
  bar.replaceChildren();
  if (total <= 1) return;
  function turn(n) {
    page = n;
    render();
    $(".toolbar").scrollIntoView();
    results.focus({ preventScroll: true });
  }
  const prev = action("이전", () => turn(page - 1)),
    next = action("다음", () => turn(page + 1));
  prev.disabled = page === 1;
  next.disabled = page === total;
  bar.append(prev);
  const start = Math.max(1, Math.min(page - 2, total - 4));
  for (let n = start; n <= Math.min(total, start + 4); n++) {
    const b = action(String(n), () => turn(n));
    if (n === page) b.setAttribute("aria-current", "page");
    bar.append(b);
  }
  bar.append(next);
}
function render() {
  observer.disconnect();
  const gallery = section === "gallery";
  const words = query.value.trim().toLowerCase().split(/\s+/);
  const getFont = (item) => (gallery ? item.font : item);
  const items = (gallery ? pictures : fonts).filter((item) => {
    const font = getFont(item);
    if (section === "saved" && !saved.has(font.id)) return false;
    if (gallery && !wall.include(item)) return false;
    if (category && (font.type === '제목' ? '제목용' : font.type) !== category) return false;
    if (moodChoice.value && !(font.moods || font.tags).includes(moodChoice.value)) return false;
    const haystack = index.get(font.id) + (gallery ? "|" + clean(item.title) : "");
    return words.every((w) => haystack.includes(w));
  });
  if ($("#order").value === "name")
    items.sort((a, b) => getFont(a).name.localeCompare(getFont(b).name, "ko"));
  const total = gallery ? 0 : Math.ceil(items.length / pageSize);
  page = Math.min(page, total || 1);
  $("#status").textContent =
    "검색 결과 " + items.length + "개" + (total ? " · " + page + " / " + total + "페이지" : "");
  $("#title").textContent = { fonts: "글꼴 찾기", saved: "보관함", gallery: "견본 모음" }[section];
  $("#title").append(el("span", "count", String(items.length)));
  $("#number").textContent = saved.size;
  for (const b of $("#filters").children) toggle(b, b.dataset.type === category);
  results.classList.toggle("lines", !gallery && layout === "lines");
  results.classList.toggle("gallery", gallery);
  toggle($("#grid"), layout !== "lines");
  toggle($("#lines"), layout === "lines");
  if (gallery) {
    wall.draw(items);
    return;
  }
  wall.stop();
  const offset = (page - 1) * pageSize;
  results.replaceChildren(
    ...items
      .slice(offset, offset + pageSize)
      .map(fontCard),
  );
  if (!items.length) results.append(empty());
  updateCopy();
  paginate(total);
}
function resetFilter() {
  moodChoice.value = "";
  category = "";
  query.value = "";
  page = 1;
  render();
}
function route() {
  section = { "#gallery": "gallery", "#saved": "saved" }[location.hash] || "fonts";
  document.querySelectorAll("header a:not(.brand)").forEach((a) => {
    if (a.hash === "#" + section) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  hero.classList.remove("docked");
  hero.hidden = section === "gallery";
  wall.mode(hero.hidden);
  query.placeholder = section === "gallery" ? "견본 제목, 분위기, 글꼴 검색" : "이름, 분위기, 용도, 초성 검색";
  const types = new Set(
    (section === "gallery" ? pictures.map((p) => p.font) : fonts).map((f) => f.type === '제목' ? '제목용' : f.type),
  );
  $("#filters").replaceChildren(
    ...["", ...types].map((type) => {
      const button = action(type || "전체", () => {
        category = type;
        page = 1;
        render();
      });
      button.dataset.type = type;
      return button;
    }),
  );
  resetFilter();
  if (location.hash === "#try") copy.focus();
  else window.scrollTo(0, 0);
  const font = location.hash.startsWith("#font/") && byId.get(location.hash.slice(6));
  if (font) details(font);
}
moodChoice.onchange = query.oninput = $("#order").onchange = () => {
  page = 1;
  render();
};
for (const mode of ["grid", "lines"])
  $("#" + mode).onclick = () => {
    layout = mode;
    storeValue("layout", mode);
    render();
  };
$("#top").onclick = () => {
  window.scrollTo(0, 0);
  $(".brand").focus({ preventScroll: true });
};
$("#detail").onclose = () => {
  if (location.hash.startsWith("#font/")) history.replaceState(null, "", "#fonts");
};
window.addEventListener("hashchange", () => {
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  route();
});
window.addEventListener("storage", (e) => {
  if (e.key === "bang:pins") wall.sync();
  if (e.key === "bang:saved") {
    saved.clear();
    for (const id of [].concat(read("saved", []))) if (byId.has(id)) saved.add(id);
    render();
  }
});
document.querySelectorAll("header a").forEach(
  (a) =>
    (a.onclick = () => {
      if (location.hash === a.hash) route();
    }),
);
route();
