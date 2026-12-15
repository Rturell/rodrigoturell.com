// Genera public/og.png (imagen para compartir el link). Correr con: node scripts/og.mjs
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0b0d12"/>
  <rect x="0" y="0" width="1200" height="8" fill="#00e599"/>
  <g font-family="Menlo, monospace">
    <text x="96" y="200" font-size="30" fill="#8892b0"><tspan fill="#00e599">rodrigo@uy</tspan>:~$ whoami</text>
    <text x="96" y="310" font-size="92" font-weight="700" fill="#ccd6f6">Rodrigo Turell</text>
    <text x="96" y="390" font-size="46" fill="#00e599">Full Stack Developer<tspan fill="#ccd6f6">_</tspan></text>
    <text x="96" y="500" font-size="28" fill="#8892b0">NetSuite · Shopify · JavaScript · React · Astro</text>
    <text x="96" y="560" font-size="26" fill="#5c6784">rodrigoturell.com</text>
  </g>
  <g transform="translate(1010 470)">
    <circle cx="0" cy="0" r="14" fill="#e52ee5"/><circle cx="44" cy="0" r="14" fill="#ffd333"/><circle cx="88" cy="0" r="14" fill="#ff7e44"/>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL("../public/og.png", import.meta.url).pathname);
console.log("public/og.png");
