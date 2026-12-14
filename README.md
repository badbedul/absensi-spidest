# SPIDEST Attendance

GitHub Pages digunakan sebagai alamat pendek/pintu masuk menuju Web App Google Apps Script yang sudah ada.

## Link untuk karyawan

https://badbedul.github.io/absensi-spidest/

Link tersebut otomatis membuka Web App Apps Script:
https://script.google.com/macros/s/AKfycbwIuym1RipCXgeaJkjt1s9j6EMq8zKysdg4WbDNC8ESmB2lVhWOgxkvchrNmM_dBIok/exec

## Arsitektur

- GitHub Pages: hanya sebagai pintu masuk/link pendek.
- Google Apps Script: menjalankan tampilan absensi, logika aplikasi, dan backend.
- Google Sheets: database absensi dan karyawan yang sudah ada.
- Google Drive: penyimpanan foto yang sudah ada.

**Tidak menggunakan Cloudflare.** Tidak ada perubahan pada Code.gs, Script Properties, PIN, spreadsheet, atau folder Drive. Frontend asli disimpan di apps-script/Index.html untuk arsip source.