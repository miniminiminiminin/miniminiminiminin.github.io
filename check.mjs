import { readFileSync, statSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const read = (file, key) => runInNewContext(readFileSync(file, "utf8") + ";" + key, {});
const fonts = read("fonts.js", "fonts"),
  samples = read("samples.js", "samples");
const ids = new Set(),
  names = new Set();
function file(path) {
  assert(typeof path === "string" && /^(fonts|samples)\//.test(path) && !path.includes(".."), path);
  const info = statSync(path);
  assert(info.isFile() && info.size > 0, path);
}
for (const font of fonts) {
  assert(/^[a-z0-9-]+$/.test(font.id) && !ids.has(font.id), font.id);
  assert(font.name && !names.has(font.name), font.name);
  ids.add(font.id);
  names.add(font.name);
  assert(font.type && font.about && Array.isArray(font.tags) && font.faces.length, font.name);
  file(font.file);
  for (const face of font.faces) {
    assert(face.name, font.name);
    file(face.file);
    if (face.web) file(face.web);
    if (face.previewFamily) {
      const base = "fonts/" + font.id + "/";
      const css = readFileSync(base + "preview.css", "utf8");
      assert(css.includes('font-family: "' + face.previewFamily + '"'));
      const urls = [...css.matchAll(/url\("([^"]+)"\)/g)];
      assert(urls.length > 0, font.name);
      for (const [, part] of urls) file(base + part);
    }
  }
  if (font.specimen) file(font.specimen);
  if (font.preview) file(font.preview);
  if (font.pixelSize != null) assert(Number.isInteger(font.pixelSize) && font.pixelSize >= 1 && font.pixelSize <= 128);
  for (const extra of font.extras || []) {
    assert(extra.name, font.name);
    file(extra.file);
  }
  if (font.license) {
    assert(font.license.name);
    file(font.license.url);
  }
}
for (const item of samples) {
  assert(names.has(item.font) && item.title, item.font);
  file(item.src);
}
console.log("검수 완료", fonts.length, "종 / 견본", samples.length, "개");
