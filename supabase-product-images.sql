-- Product images for group buy: Welcome to Crowdcart: Hungarian Classics
-- Run in Supabase SQL Editor (bypasses RLS) after uploading files to Storage → Marketing → products/
-- Or run: node scripts/upload-product-images.mjs (with SUPABASE_SERVICE_ROLE_KEY)

-- Expected public URLs (Marketing bucket, products/ folder):
-- https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/<slug>.<ext>

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/balaton-expressz-35g.webp'
where id = '9fad2718-f716-4a9b-8604-7c3aea0117af';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/gyori-pilota-vanilias-karika-150g.webp'
where id = 'ec14dae8-2cce-47a1-82cd-1ec959dbb1b7';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/gyulai-kolbasz-250g.jpg'
where id = 'eac6acec-ecee-4ea3-b45e-14e4a0a9b020';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/nadudvari-bacskai-hurka-400g.webp'
where id = 'bdb4c29b-44f1-44a2-affa-ea0bf9372c33';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/piroska-bodza.jpg'
where id = '0f8b4aa3-5409-4fd4-aaa9-194ebce04686';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/sport-rumos-kakaos-szelet-31g.webp'
where id = 'cc518d87-5f2e-4049-b887-086d8cfa4093';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/tejfol-20-450g.webp'
where id = 'ef16627c-2e1b-43f9-a008-0e2d151c7ccd';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/tejfol-20-850g.webp'
where id = '5f594cf2-424c-4504-b6c8-d55290128540';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/turo-rudi-variety.webp'
where id = '099bdc9c-9759-415a-b408-2826a2867dad';

update public.products set image_url = 'https://phxsnfmjzzrgsstzhheu.supabase.co/storage/v1/object/public/Marketing/products/univer-fokhagymakrem-160g.webp'
where id = '363f1c81-0113-4505-92a1-b1ee93c6db8a';
