// The catalogue owns font loading and filtering. The gallery keeps its own
// scrollable feed, image bookmarks and viewer without replacing that catalogue.
function createGallery() {
  const viewer = $("#viewer"),
    trial = $("#trial"),
    pinFilter = $("#pins");
  const valid = new Set(pictures.map((x) => x.src));
  const media = typeof thumbnails === "undefined" ? {} : thumbnails;
  const getPins = () => new Set([].concat(read("pins", [])).filter((src) => valid.has(src)));
  let pins = getPins(),
    pinnedOnly = false,
    selected = [],
    current = 0;
  let feed = [],
    placed = 0,
    lastWidth = 0,
    pending = 0;
  const more = action("견본 더 보기", appendBatch);
  const batchObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting) && more.isConnected) appendBatch();
    },
    { rootMargin: "600px" },
  );
  function mode(active) {
    document.body.classList.toggle("explore", active);
    pinFilter.hidden = !active;
    $(".views").hidden = active;
    query.setAttribute("aria-label", active ? "견본 검색" : "글꼴 검색");
    pinnedOnly = false;
    toggle(pinFilter, false);
  }
  function setPinState(button, src) {
    const active = pins.has(src);
    toggle(button, active);
    if (button === $("#pin")) button.querySelector("span").textContent = active ? "저장됨" : "저장";
  }
  function refreshPins() {
    $("#pins span").textContent = pins.size;
    for (const b of results.querySelectorAll(".bookmark")) setPinState(b, b.dataset.src);
    if (viewer.open) setPinState($("#pin"), selected[current].src);
  }
  function sync() {
    pins = getPins();
    refreshPins();
    if (section === "gallery" && pinnedOnly) render();
  }
  function save(item) {
    if (pins.has(item.src)) pins.delete(item.src);
    else pins.add(item.src);
    storeValue("pins", [...pins]);
    refreshPins();
    if (section === "gallery" && pinnedOnly) render();
  }
  pinFilter.onclick = () => {
    if ($(".toolbar").getBoundingClientRect().top <= 0) window.scrollTo(0, $("header").offsetHeight);
    pinnedOnly = !pinnedOnly;
    toggle(pinFilter, pinnedOnly);
    render();
  };
  function picture(item, alt) {
    const img = new Image();
    img.alt = alt;
    img.loading = "lazy";
    img.decoding = "async";
    const small = media[item.src];
    if (small) {
      img.width = small.width;
      img.height = small.height;
      img.onerror = () => {
        img.onerror = null;
        img.src = item.src;
      };
    }
    img.src = small?.file || item.src;
    return img;
  }
  function card(item, i) {
    const node = el("article", "poster");
    const open = action("", () => show(feed, i), "open-image");
    const img = picture(item, item.title + " 크게 보기");
    open.append(img);
    const info = el("div", "legend");
    const title = el("h2", "", item.title);
    title.title = item.title;
    const font = action(item.font.name, () => details(item.font), "font-name");
    font.title = item.font.name + " 상세 보기";
    const mark = action("", () => save(item), "bookmark", "pin");
    mark.dataset.src = item.src;
    mark.title = "견본 저장 또는 해제";
    mark.setAttribute("aria-label", item.title + " 견본 저장");
    setPinState(mark, item.src);
    info.append(title, font, mark);
    node.append(open, info);
    // New samples without thumbnails still work. Correct their slot after decoding.
    if (!media[item.src]) img.onload = schedule;
    return node;
  }

  // Shortest-column layout keeps DOM and keyboard order chronological.
  // Reserve the uncropped image's space even while the thumbnail is loading.
  function arrange() {
    pending = 0;
    if (section !== "gallery" || !feed.length) return;
    const width = results.clientWidth;
    lastWidth = width;
    const n = Math.min(6, Math.max(2, Math.floor((width + 36) / 258)));
    const gap = width < 620 ? 12 : 20;
    const ratios = {
      2: [1.04, 0.96],
      3: [1, 1.1, 0.9],
      4: [1.08, 0.92, 1.03, 0.97],
      5: [1.04, 0.92, 1.12, 0.94, 0.98],
      6: [1.04, 0.94, 1.08, 0.92, 1.06, 0.96],
    }[n];
    const base = (width - gap * (n - 1)) / n;
    let left = 0;
    const cols = ratios.map((r) => {
      const col = { x: left, y: 0, w: base * r };
      left += col.w + gap;
      return col;
    });
    for (let i = 0; i < placed; i++) {
      const node = results.children[i];
      const col = cols.reduce((a, b) => (a.y <= b.y ? a : b));
      const data = media[feed[i].src];
      const img = node.querySelector("img");
      const aspect = data
        ? data.height / data.width
        : img.naturalWidth
          ? img.naturalHeight / img.naturalWidth
          : 1.25;
      const height = Math.round(col.w * aspect);
      node.style.width = col.w + "px";
      node.style.left = col.x + "px";
      node.style.top = col.y + "px";
      node.firstChild.style.height = height + "px";
      col.y += height + 60 + gap;
    }
    results.style.height = Math.max(...cols.map((c) => c.y)) + "px";
  }
  function schedule() {
    if (!pending) pending = requestAnimationFrame(arrange);
  }
  new ResizeObserver(() => {
    if (section === "gallery" && lastWidth !== results.clientWidth) schedule();
  }).observe(results);
  function stop() {
    batchObserver.disconnect();
    results.style.removeProperty("height");
    placed = 0;
    feed = [];
  }
  function appendBatch() {
    batchObserver.disconnect();
    const end = Math.min(feed.length, placed + 24);
    const fragment = document.createDocumentFragment();
    for (; placed < end; placed++) fragment.append(card(feed[placed], placed));
    results.append(fragment);
    arrange();
    if (placed < feed.length) {
      $("#pages").replaceChildren(more);
      batchObserver.observe(more);
    } else $("#pages").replaceChildren();
  }
  function draw(items) {
    if (!viewer.open && $(".toolbar").getBoundingClientRect().top <= 0 && !pinnedOnly)
      window.scrollTo(0, $("header").offsetHeight);
    stop();
    feed = items;
    $("#pins span").textContent = pins.size;
    results.replaceChildren();
    $("#pages").replaceChildren();
    if (!items.length) {
      if (pinnedOnly && !pins.size) {
        const box = el("div", "empty");
        box.append(
          el("h2", "", "저장한 견본이 없어요"),
          el("p", "", "마음에 드는 견본의 책갈피를 눌러 모아 보세요."),
          action("전체 견본 보기", () => {
            pinFilter.click();
            resetFilter();
          }),
        );
        results.append(box);
      } else results.append(empty());
      return;
    }
    appendBatch();
  }

  let version = 0,
    typed = false;
  trial.oninput = () => {
    typed = true;
  };
  trial.onfocus = () => {
    if (!typed) trial.select();
  };
  function show(items, index) {
    selected = items;
    current = (index + items.length) % items.length;
    const item = items[current],
      font = item.font;
    const img = $("#original");
    img.alt = item.title;
    const revision = media[item.src]?.file;
    img.src = $("#take-image").href = item.src + (revision ? "?v=" + revision.split("/").pop().split(".")[0] : "");
    $("#caption").textContent = item.title;
    $("#byline").textContent = font.name + "  ·  " + font.faces[weights.get(font.id) || 0].name;
    $("#take-font").href = font.file;
    $("#prev").hidden = $("#next").hidden = items.length === 1;
    setPinState($("#pin"), item.src);
    $("#pin").onclick = () => save(item);
    if (!viewer.open || !typed) {
      trial.value = sampleText(font);
      typed = false;
    }
    const id = ++version;
    trial.disabled = true;
    trial.style.visibility = "hidden";
    const { key, ready } = getFace(font);
    ready
      .then(() => {
        if (id !== version) return;
        trial.style.fontFamily = '"' + key + '",sans-serif';
        trial.disabled = false;
        trial.style.visibility = "visible";
      })
      .catch(() => {
        if (id !== version) return;
        loads.delete(key);
        $("#byline").textContent = font.name + " · 미리보기를 불러오지 못했어요.";
      });
    const related = $("#related");
    related.replaceChildren();
    const others = photos.get(font.id).filter((x) => x !== item);
    const suggestions = others.length
      ? others
      : pictures.filter((x) => x !== item && x.font.type === font.type);
    if (suggestions.length) {
      const row = el("div", "related-row");
      for (const next of suggestions.slice(0, 4)) {
        const b = action("", () => {
          const group = items.includes(next) ? items : pictures;
          show(group, group.indexOf(next));
        });
        b.append(picture(next, next.title));
        row.append(b);
      }
      related.append(el("h3", "", others.length ? "같은 글꼴의 다른 견본" : "비슷한 글꼴의 견본"), row);
    }
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }
  const move = (step) => show(selected, current + step);
  $("#prev").onclick = () => move(-1);
  $("#next").onclick = () => move(1);
  viewer.onkeydown = (e) => {
    if (e.target === trial || e.isComposing) return;
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };
  let start = null;
  $("#original").ontouchstart = (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  };
  $("#original").ontouchend = (e) => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    start = null;
  };
  return {
    mode,
    draw,
    stop,
    sync,
    show,
    thumbnail: (item) => media[item.src]?.file || item.src,
    include: (item) => !pinnedOnly || pins.has(item.src),
  };
}
