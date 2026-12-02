# Dashboard Salper - Mitra10 Yogyakarta

- index.html                     : dashboard
- netlify/functions/data.mjs     : penyimpanan data bersama (Netlify Blobs)
- package.json, netlify.toml     : pengaturan Netlify

Wajib: di Netlify > Site configuration > Environment variables, buat ADMIN_PIN (isi PIN pilihan Anda),
lalu Deploys > Trigger deploy.
Upload Sales CSV di dashboard (masukkan PIN) = data lama diganti dan langsung terlihat di semua HP.
