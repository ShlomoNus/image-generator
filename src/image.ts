import fs from "fs";

import { createCanvas } from "canvas";

const colors = [
  "#ff0000",
  "#0000ff",
  "#00ff00",
  "#ffff00",
  "#800080",
  "#ffa500",
  "#00ffff",
  "#ff69b4",
  "#808080",
  "#000000"
];

for (let i = 0; i < 1; i++) {
  const canvas = createCanvas(700, 700);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = colors[i] as string;
  ctx.fillRect(0, 0, 700, 700);

  ctx.fillStyle = "white";
  ctx.font = "bold 80px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(i + 1), 350, 350);

  const buffer = canvas.toBuffer("image/jpeg");

  fs.writeFileSync(`${i + 1}.jpeg`, buffer);
}

console.info("10 JPEG test images created");
