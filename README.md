# Dashboard Salper - Mitra10 Yogyakarta

- index.html                 : dashboard
- netlify/functions/data.mjs : penyimpanan data bersama (Netlify Blobs)
- package.json, netlify.toml : pengaturan Netlify

Wajib: Netlify > Site configuration > Environment variables > ADMIN_PIN (isi PIN), lalu Deploys > Trigger deploy.
Cek: buka https://NAMA-SITUS.netlify.app/api/data  -> harus tampil teks JSON (bukan halaman error).
Status di header dashboard: hijau = tersambung server, merah = ada masalah (teksnya menjelaskan).
