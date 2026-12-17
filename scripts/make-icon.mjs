import sharp from "sharp";

const src = "public/images/logo-mark.jpeg";
const meta = await sharp(src).metadata();
const size = Math.min(meta.width ?? 1024, meta.height ?? 1024) * 0.78;
const left = Math.round(((meta.width ?? 1024) - size) / 2);
const top = Math.round(((meta.height ?? 1024) - size) / 2);

const cropped = await sharp(src)
  .extract({ left, top, width: Math.round(size), height: Math.round(size) })
  .resize(512, 512)
  .toBuffer();

const mask = Buffer.from(
  '<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg"><circle cx="256" cy="256" r="256" fill="#fff"/></svg>',
);

await sharp(cropped)
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toFile("src/app/icon.png");

console.log("icon.png written", meta.width, meta.height);
