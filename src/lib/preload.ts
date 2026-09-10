// Shared readiness survives client navigation and React's effect replay.
export const CONTENT_IMAGES = [
  "/sunrise_realistic.png", "/noon_realistic.png", "/sunset_realistic.png",
  "/coding.png", "/visual_reconstruction.png",
  "/Snipaste_2026-08-12_20-30-26.png", "/Snipaste_2026-08-12_20-35-35.png",
  "/1.png", "/2.png", "/3.png", "/4.png", "/5.png", "/6.png", "/7.png", "/8.jpg",
] as const;

type Status = "pending" | "ready" | "error";
const tasks = new Map<string, { label: string; status: Status }>([
  ["spotlight", { label: "首页探灯", status: "pending" }],
  ["fonts", { label: "页面字体", status: "pending" }],
  ["scene", { label: "水波、环境光与立体文字", status: "pending" }],
  ["page", { label: "内容页组件", status: "pending" }],
  ...CONTENT_IMAGES.map((src, i): [string, { label: string; status: Status }] =>
    [src, { label: `内容图片 ${i + 1} / ${CONTENT_IMAGES.length}`, status: "pending" }]),
]);

function createSnapshot() {
  const values = [...tasks.values()];
  const ready = values.filter(task => task.status === "ready").length;
  return {
    ready,
    total: values.length,
    percent: Math.floor(ready / values.length * 100),
    complete: ready === values.length,
    sceneReady: tasks.get("scene")?.status === "ready",
    pending: values.find(task => task.status === "pending")?.label,
    failed: values.filter(task => task.status === "error").map(task => task.label),
  };
}

let snapshot = createSnapshot();
const initialSnapshot = snapshot;
const listeners = new Set<() => void>();
export const getPreloadSnapshot = () => snapshot;
export const getServerPreloadSnapshot = () => initialSnapshot;
export function subscribePreload(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function updateTask(id: string, status: Status) {
  const task = tasks.get(id);
  if (!task || task.status === status || (task.status === "ready" && status === "error")) return;
  task.status = status;
  snapshot = createSnapshot();
  listeners.forEach(listener => listener());
}
export const markAssetReady = (id: string) => updateTask(id, "ready");
export const markAssetFailed = (id: string) => updateTask(id, "error");

// Retain decoded images for reuse by backgrounds, hover previews and galleries.
const decodedImages = new Map<string, HTMLImageElement>();
async function decodeImage(src: string) {
  const img = new Image();
  img.decoding = "async";
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Image unavailable: ${src}`));
    img.src = src;
  });
  await img.decode();
  decodedImages.set(src, img);
}

async function runTask(id: string, action: () => Promise<unknown>) {
  try {
    await action();
    markAssetReady(id);
  } catch {
    markAssetFailed(id);
  }
}

let started = false;
export function startPreloading() {
  if (started) return;
  started = true;
  if (window.location.pathname !== "/") markAssetReady("spotlight");
  void runTask("fonts", async () => {
    await document.fonts.load(`16px ${getComputedStyle(document.body).fontFamily}`);
    await document.fonts.ready;
  });
  // Evaluate the content components now; router.prefetch warms Next's payload.
  void runTask("page", () => import("@/app/resume/page"));
  let nextImage = 0;
  async function worker() {
    while (nextImage < CONTENT_IMAGES.length) {
      const src = CONTENT_IMAGES[nextImage++];
      await runTask(src, () => decodeImage(src));
    }
  }
  // Limit simultaneous decodes to avoid a burst of work on mobile devices.
  for (let i = 0; i < 3; i++) void worker();

  const deadline = window.setTimeout(() => {
    for (const [id, task] of tasks) {
      if (task.status === "pending") markAssetFailed(id);
    }
  }, 25000);
  const unsubscribe = subscribePreload(() => {
    if (snapshot.complete) {
      window.clearTimeout(deadline);
      unsubscribe();
    }
  });
}
