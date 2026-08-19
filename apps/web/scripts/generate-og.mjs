/**
 * 生成 public/og.png（1200×630）：应用图标底色（深石板 #0F172A）+ 居中 wordmark。
 * wordmark 更新后重跑：bun run scripts/generate-og.mjs
 */
import sharp from "sharp";

const W = 1200;
const H = 630;

/** 应用图标底色（#0F172A） */
const ICON_SLATE = { r: 15, g: 23, b: 42 };

const wordmark = await sharp("public/brand/asterdrive-light.svg", {
	density: 384,
})
	.resize({ width: 560 })
	.png()
	.toBuffer();

await sharp({
	create: { width: W, height: H, channels: 3, background: ICON_SLATE },
})
	.composite([{ input: wordmark, gravity: "center" }])
	.png()
	.toFile("public/og.png");

console.log("public/og.png generated");
