import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'assets', 'product-images-upload');

const FILES = [
  ['balaton-expressz-35g.webp', 'https://robbita.cdn.shoprenter.hu/custom/robbita/image/cache/w955h500/product/Csokolade_BALATON_Expressz_csokolades_35g-i1473459.jpg.webp?lastmod=1725543055.1704974038'],
  ['gyori-pilota-vanilias-karika-150g.webp', 'https://hungariancorner.com/wp-content/uploads/2024/07/PILOVANI.webp'],
  ['gyulai-kolbasz-250g.jpg', 'https://cdn.shopify.com/s/files/1/1611/9729/products/Gyulai-Kolbasz-Hungarian-Pork-Sausage.jpg?v=1776761077'],
  ['nadudvari-bacskai-hurka-400g.webp', 'https://nadudvari.hu/wp-content/uploads/2022/10/Nadudvari-bacskai-hurka-200g.webp'],
  ['piroska-bodza.jpg', 'https://piroskaszorp.hu/wp-content/uploads/2022/08/classic-bodza-HT.jpg'],
  ['sport-rumos-kakaos-szelet-31g.webp', 'https://hungariancorner.com/wp-content/uploads/2024/07/SPORTRK.webp'],
  ['tejfol-20-450g.webp', 'https://shop.hosso.hu/custom/hossoabc1/image/cache/w1910h1000/PRD/5997622737115.jpg.webp?lastmod=1720582212.1729365623'],
  ['tejfol-20-850g.webp', 'https://shop.hosso.hu/custom/hossoabc1/image/cache/w1910h1000/PRD/5998200557798.jpg.webp?lastmod=1671035960.1729365623'],
  ['turo-rudi-variety.webp', 'https://european-products.net/wp-content/uploads/2023/05/80XORMIX.webp'],
  ['univer-fokhagymakrem-160g.webp', 'https://hungariancorner.com/wp-content/uploads/2024/07/UNIFOKHKR.webp'],
];

fs.mkdirSync(outDir, { recursive: true });

for (const [name, url] of FILES) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Crowdcart/1.0' } });
  if (!res.ok) throw new Error('Failed ' + name + ': ' + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log('Downloaded', name, '(' + Math.round(buf.length / 1024) + ' KB)');
}

console.log('Saved to', outDir);
