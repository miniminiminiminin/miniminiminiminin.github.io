// Draw with the same loaded face as the selected preview. Text stays on this device.
let cardVersion = 0;
async function makeCard(font) {
  const version = ++cardVersion;
  const area = $("#art"),
    canvas = $("#art canvas");
  area.hidden = true;
  const { key, ready } = getFace(font);
  try {
    await ready;
  } catch {
    loads.delete(key);
    return;
  }
  if (version !== cardVersion) return;
  area.hidden = false;
  const pen = canvas.getContext("2d");
  const text = copy.value.trim() || copy.defaultValue;
  const palettes = [
    ["#fff2b5", "#24231f"],
    ["#deeee7", "#12443b"],
    ["#fbe7ef", "#572343"],
    ["#252635", "#fffbed"],
  ];
  if (font.pixelSize) palettes.push(["#0e1127", "#fff3cd"]);
  let theme = night ? 3 : font.pixelSize ? palettes.length - 1 : 0;
  const chars =
    typeof Intl.Segmenter === "function"
      ? [...new Intl.Segmenter("ko").segment(text)].map((v) => v.segment)
      : Array.from(text);
  function draw() {
    const [bg, ink] = palettes[theme];
    pen.fillStyle = bg;
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = ink;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    let lines, leading;
    // Keep short phrases on one line, then wrap on word boundaries.
    const max = chars.length <= 14 ? (font.pixelSize ? 128 : 126) : 144;
    const step = font.pixelSize || 2;
    for (let px = max - (max % step); px >= 16; px -= step) {
      pen.font = px + 'px "' + key + '"';
      leading = font.pixelSize ? px * 1.5 : px * 1.42;
      lines = [];
      let line = "";
      for (const char of chars) {
        if (line && pen.measureText(line + char).width > 1210) {
          const space = line.lastIndexOf(" ");
          if (space > line.length * 0.55 && char !== " ") {
            lines.push(line.slice(0, space).trim());
            line = line.slice(space + 1);
          } else {
            lines.push(line.trim());
            line = "";
          }
        }
        line += char;
      }
      if (line.trim()) lines.push(line.trim());
      if (lines.length * leading <= 510 && (chars.length > 14 || lines.length === 1 || px < 76)) break;
    }
    for (const [x, y, r] of [
      [84, 87, 31],
      [128, 60, 13],
      [1356, 573, 31],
      [1312, 600, 13],
    ]) {
      pen.beginPath();
      pen.moveTo(x, y - r);
      pen.quadraticCurveTo(x, y, x + r, y);
      pen.quadraticCurveTo(x, y, x, y + r);
      pen.quadraticCurveTo(x, y, x - r, y);
      pen.quadraticCurveTo(x, y, x, y - r);
      pen.fill();
    }
    pen.save();
    if (font.darkInk && theme === 3) pen.filter = "invert(1)";
    lines.forEach((line, i) => pen.fillText(line, 720, 330 + leading * (i - (lines.length - 1) / 2)));
    pen.restore();
  }
  draw();
  canvas.setAttribute("aria-label", font.name + " · " + text);
  $("#theme").onclick = () => {
    theme = (theme + 1) % palettes.length;
    draw();
  };
  $("#png").onclick = () => {
    const a = link("", canvas.toDataURL("image/png"), true);
    a.download = font.id + "-card.png";
    a.click();
  };
}
