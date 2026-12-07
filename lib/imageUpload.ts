/**
 * 把用户选的图片压成卡片封面：居中裁成 3:2，缩到 1200×800，转 JPEG。
 * 目标是把单张图控制在 150KB 左右，避免占满 localStorage。
 */

export type CoverResult =
  | { ok: true; dataUrl: string; bytes: number }
  | { ok: false; error: string };

const MAX_INPUT = 8 * 1024 * 1024;
const OUT_W = 1200;
const OUT_H = 800;

async function loadImage(file: File): Promise<HTMLImageElement | ImageBitmap> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file);
    } catch {
      /* fall through */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("decode failed"));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function draw(
  src: HTMLImageElement | ImageBitmap,
  w: number,
  h: number,
  quality: number,
) {
  const sw = "width" in src ? src.width : 0;
  const sh = "height" in src ? src.height : 0;
  const targetRatio = w / h;
  const srcRatio = sw / sh;
  let cw = sw;
  let ch = sh;
  let cx = 0;
  let cy = 0;
  if (srcRatio > targetRatio) {
    cw = Math.round(sh * targetRatio);
    cx = Math.round((sw - cw) / 2);
  } else {
    ch = Math.round(sw / targetRatio);
    cy = Math.round((sh - ch) / 2);
  }

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unavailable");
  ctx.fillStyle = "#fffcf5";
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src as CanvasImageSource, cx, cy, cw, ch, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", quality);
}

export async function fileToCover(file: File): Promise<CoverResult> {
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "请选 JPG、PNG 或 WebP 图片" };
  }
  if (file.size > MAX_INPUT) {
    return { ok: false, error: "图片超过 8MB，换一张小一点的" };
  }

  let src: HTMLImageElement | ImageBitmap;
  try {
    src = await loadImage(file);
  } catch {
    return { ok: false, error: "这张图读不出来，换一张试试" };
  }

  try {
    let dataUrl = draw(src, OUT_W, OUT_H, 0.82);
    // 太大就降一档：尺寸不变、质量降、必要时再缩到 900×600
    if (dataUrl.length > 420_000) dataUrl = draw(src, OUT_W, OUT_H, 0.68);
    if (dataUrl.length > 420_000) dataUrl = draw(src, 900, 600, 0.72);
    if (dataUrl.length > 900_000) {
      return { ok: false, error: "图片细节太多，压不下来。换一张构图简单些的" };
    }
    return { ok: true, dataUrl, bytes: Math.round((dataUrl.length * 3) / 4) };
  } catch {
    return { ok: false, error: "处理失败，换一张图片试试" };
  } finally {
    if ("close" in src) src.close();
  }
}
