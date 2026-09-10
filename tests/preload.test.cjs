const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const source = fs.readFileSync(path.join(__dirname, "../src/lib/preload.ts"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function harness(pathname = "/") {
  const exports = {};
  const images = [];
  const timers = new Map();
  let id = 0;
  class Image {
    constructor() { images.push(this); }
    set src(value) { this.url = value; queueMicrotask(() => this.onload()); }
    decode() { return new Promise(resolve => { this.finishDecode = resolve; }); }
  }
  vm.runInNewContext(compiled, {
    exports, Image, console, Set, Map, Promise, Error,
    require: () => ({ default: function ContentPage() {} }),
    document: { body: {}, fonts: { load: () => Promise.resolve(), ready: Promise.resolve() } },
    getComputedStyle: () => ({ fontFamily: "sans-serif" }),
    window: {
      location: { pathname },
      setTimeout: (fn) => { timers.set(++id, fn); return id; },
      clearTimeout: id => timers.delete(id),
    },
  });
  return { api: exports, images, timers };
}
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
async function decodeAll(h) {
  for (let i = 0; i < 6; i++) {
    await flush();
    h.images.forEach(image => image.finishDecode?.());
  }
  await flush();
}

test("waits for image decoding and real scene readiness; startup is idempotent", async () => {
  const h = harness();
  h.api.startPreloading();
  h.api.startPreloading();
  await flush();
  assert.equal(h.images.length, 3, "only three images decode at a time");
  assert.equal(h.api.getPreloadSnapshot().ready, 2, "fonts and component code only");
  h.api.markAssetReady("spotlight");
  await decodeAll(h);
  assert.equal(h.images.length, 15);
  assert.equal(h.api.getPreloadSnapshot().complete, false, "scene is still warming");
  assert.equal(h.api.getPreloadSnapshot().ready, 18);
  h.api.markAssetReady("scene");
  assert.equal(h.api.getPreloadSnapshot().percent, 100);
  assert.equal(h.api.getPreloadSnapshot().complete, true);
  assert.equal(h.timers.size, 0, "success clears the failure deadline");
});

test("slow or failed resources never report a false 100%; late completion can recover", async () => {
  const h = harness();
  h.api.startPreloading();
  await flush();
  [...h.timers.values()][0]();
  assert.equal(h.api.getPreloadSnapshot().complete, false);
  assert.ok(h.api.getPreloadSnapshot().failed.length > 0);
  assert.ok(h.api.getPreloadSnapshot().percent < 100);
  h.api.markAssetReady("spotlight");
  h.api.markAssetReady("scene");
  await decodeAll(h);
  assert.equal(h.api.getPreloadSnapshot().complete, true);
  assert.equal(h.api.getPreloadSnapshot().failed.length, 0);
});

test("direct content entry does not wait for an unmounted home spotlight", async () => {
  const h = harness("/resume/");
  h.api.startPreloading();
  h.api.markAssetReady("scene");
  await decodeAll(h);
  assert.equal(h.api.getPreloadSnapshot().complete, true);
});

test("the preload inventory covers every current gallery and service image", () => {
  const h = harness();
  const images = new Set(h.api.CONTENT_IMAGES);
  const services = fs.readFileSync(path.join(__dirname, "../src/components/HorizontalScrollSection.tsx"), "utf8");
  for (const match of services.matchAll(/"(\/[^"]+\.(?:png|jpg))"/g)) assert.ok(images.has(match[1]), match[1]);
  for (let i = 1; i <= 8; i++) assert.ok(images.has("/" + i + (i === 8 ? ".jpg" : ".png")));
  for (const src of images) assert.ok(fs.existsSync(path.join(__dirname, "../public", src)));
});
