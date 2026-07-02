/**
 * Download product packshots and upload to Supabase Storage, then set products.image_url.
 *
 * Usage (requires service role key — Dashboard → Settings → API):
 *   set SUPABASE_SERVICE_ROLE_KEY=your_key
 *   node scripts/upload-product-images.mjs
 */

const SUPABASE_URL = 'https://phxsnfmjzzrgsstzhheu.supabase.co';
const BUCKET = 'Marketing';
const PREFIX = 'products';

const PRODUCTS = [
  {
    id: '9fad2718-f716-4a9b-8604-7c3aea0117af',
    slug: 'balaton-expressz-35g',
    source:
      'https://robbita.cdn.shoprenter.hu/custom/robbita/image/cache/w955h500/product/Csokolade_BALATON_Expressz_csokolades_35g-i1473459.jpg.webp?lastmod=1725543055.1704974038',
  },
  {
    id: 'ec14dae8-2cce-47a1-82cd-1ec959dbb1b7',
    slug: 'gyori-pilota-vanilias-karika-150g',
    source: 'https://hungariancorner.com/wp-content/uploads/2024/07/PILOVANI.webp',
  },
  {
    id: 'eac6acec-ecee-4ea3-b45e-14e4a0a9b020',
    slug: 'gyulai-kolbasz-250g',
    source:
      'https://cdn.shopify.com/s/files/1/1611/9729/products/Gyulai-Kolbasz-Hungarian-Pork-Sausage.jpg?v=1776761077',
  },
  {
    id: 'bdb4c29b-44f1-44a2-affa-ea0bf9372c33',
    slug: 'nadudvari-bacskai-hurka-400g',
    source: 'https://nadudvari.hu/wp-content/uploads/2022/10/Nadudvari-bacskai-hurka-200g.webp',
  },
  {
    id: '0f8b4aa3-5409-4fd4-aaa9-194ebce04686',
    slug: 'piroska-bodza',
    source: 'https://piroskaszorp.hu/wp-content/uploads/2022/08/classic-bodza-HT.jpg',
  },
  {
    id: 'cc518d87-5f2e-4049-b887-086d8cfa4093',
    slug: 'sport-rumos-kakaos-szelet-31g',
    source: 'https://hungariancorner.com/wp-content/uploads/2024/07/SPORTRK.webp',
  },
  {
    id: 'ef16627c-2e1b-43f9-a008-0e2d151c7ccd',
    slug: 'tejfol-20-450g',
    source:
      'https://shop.hosso.hu/custom/hossoabc1/image/cache/w1910h1000/PRD/5997622737115.jpg.webp?lastmod=1720582212.1729365623',
  },
  {
    id: '5f594cf2-424c-4504-b6c8-d55290128540',
    slug: 'tejfol-20-850g',
    source:
      'https://shop.hosso.hu/custom/hossoabc1/image/cache/w1910h1000/PRD/5998200557798.jpg.webp?lastmod=1671035960.1729365623',
  },
  {
    id: '099bdc9c-9759-415a-b408-2826a2867dad',
    slug: 'turo-rudi-variety',
    source: 'https://european-products.net/wp-content/uploads/2023/05/80XORMIX.webp',
  },
  {
    id: '363f1c81-0113-4505-92a1-b1ee93c6db8a',
    slug: 'univer-fokhagymakrem-160g',
    source: 'https://hungariancorner.com/wp-content/uploads/2024/07/UNIFOKHKR.webp',
  },
];

const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!serviceKey) {
  console.error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable.');
  process.exit(1);
}

function extFromUrl(url) {
  const path = new URL(url).pathname.toLowerCase();
  if (path.endsWith('.webp')) return 'webp';
  if (path.endsWith('.png')) return 'png';
  if (path.endsWith('.jpeg')) return 'jpeg';
  return 'jpg';
}

function contentType(ext) {
  if (ext === 'webp') return 'image/webp';
  if (ext === 'png') return 'image/png';
  return 'image/jpeg';
}

async function download(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Crowdcart/1.0' } });
  if (!res.ok) throw new Error('Download failed ' + res.status + ' for ' + url);
  const buf = Buffer.from(await res.arrayBuffer());
  return buf;
}

async function upload(path, body, type) {
  const res = await fetch(SUPABASE_URL + '/storage/v1/object/' + BUCKET + '/' + path, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: 'Bearer ' + serviceKey,
      'Content-Type': type,
      'x-upsert': 'true',
    },
    body,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error('Upload failed ' + res.status + ': ' + text);
  }
}

async function updateProduct(id, imageUrl) {
  const res = await fetch(SUPABASE_URL + '/rest/v1/products?id=eq.' + id, {
    method: 'PATCH',
    headers: {
      apikey: serviceKey,
      Authorization: 'Bearer ' + serviceKey,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify({ image_url: imageUrl }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error('Update failed ' + res.status + ': ' + text);
  }
  const rows = await res.json();
  if (!rows.length) throw new Error('No product row updated for ' + id);
  return rows[0];
}

for (const product of PRODUCTS) {
  const ext = extFromUrl(product.source);
  const storagePath = PREFIX + '/' + product.slug + '.' + ext;
  const publicUrl =
    SUPABASE_URL + '/storage/v1/object/public/' + BUCKET + '/' + storagePath;

  process.stdout.write('→ ' + product.slug + ' ... ');
  const bytes = await download(product.source);
  await upload(storagePath, bytes, contentType(ext));
  const row = await updateProduct(product.id, publicUrl);
  console.log('ok (' + Math.round(bytes.length / 1024) + ' KB) → ' + row.name);
}

console.log('\nDone. All ' + PRODUCTS.length + ' product images uploaded and linked.');
