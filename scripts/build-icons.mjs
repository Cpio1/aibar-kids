/** Однократная генерация PNG-иконок и OG-картинки: node scripts/build-icons.mjs */
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const logo = await readFile("public/favicon.svg");
await sharp(logo, { density: 400 }).resize(32, 32).png().toFile("public/favicon-32.png");
const apple = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="#FFFCF4"/><g transform="translate(18 18) scale(3)">${logo.toString().replace(/<\/?svg[^>]*>/g, "")}</g></svg>`);
await sharp(apple).png().toFile("public/apple-touch-icon.png");

const inner = logo.toString().replace(/<\/?svg[^>]*>/g, "");
const cloud = (x, y, s, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="#fff" d="M28 58C14 58 5 50 5 40c0-9 7-16 16-17 3-11 13-19 25-19 10 0 18 5 23 13 3-2 7-3 11-3 11 0 20 8 21 18 9 1 15 8 15 16 0 6-5 10-11 10H28Z"/>`;
const star = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M12 2.6c.5 0 .9.3 1.1.7l2.2 4.6 5 .7c1 .1 1.4 1.4.7 2.1l-3.7 3.5.9 5c.2 1-.9 1.8-1.8 1.3L12 18.2l-4.5 2.4c-.9.5-2-.3-1.8-1.3l.9-5-3.7-3.6c-.7-.7-.3-2 .7-2.1l5-.7 2.2-4.6c.3-.4.7-.7 1.2-.7Z"/>`;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#FFFCF4"/>
<path d="M0 520C200 470 380 560 600 520s420-80 600-30V630H0Z" fill="#79CBEA" opacity=".35"/>
<path d="M0 570C220 540 420 610 640 575s380-50 560-20V630H0Z" fill="#FFBD59" opacity=".55"/>
<g transform="translate(850 110) scale(6.4)">${inner}</g>
${cloud(70, 40, 1.6)}${cloud(560, 60, 1.1, .9)}${cloud(760, 420, 1.3)}
${star(90, 440, 2, "#FF927C")}${star(640, 200, 1.4, "#8278DF")}${star(1110, 60, 1.6, "#FF927C")}
<text x="80" y="270" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="78" fill="#293044">«Айбар»</text>
<text x="80" y="350" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="54" fill="#293044">бөбекжай балабақшасы</text>
<text x="80" y="420" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#4B40B5">Бақытты балалық шақ — жарқын болашақтың бастауы!</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("public/og-image.png");
console.log("icons ok");
