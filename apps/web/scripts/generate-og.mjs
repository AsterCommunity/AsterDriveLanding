/**
 * 生成 public/og.png（1200×630）：D9 暖炭底 + 居中浅色 wordmark。
 * wordmark 或底色变更后重跑：bun run scripts/generate-og.mjs
 */
import sharp from "sharp";

const W = 1200;
const H = 630;

/** D9 dark surface-1（oklch(0.16 0.008 65)）的 sRGB 近似 */
const SURFACE_1_DARK = { r: 26, g: 24, b: 21 };

const wordmark = await sharp("public/brand/asterdrive-light.svg", {
	density: 384,
})
	.resize({ width: 620 })
	.png()
	.toBuffer();

await sharp({
	create: { width: W, height: H, channels: 3, background: SURFACE_1_DARK },
})
	.composite([{ input: wordmark, gravity: "center" }])
	.png()
	.toFile("public/og.png");

console.log("public/og.png generated");
