# SPIDEST Attendance

Repository ini memuat frontend SPIDEST Attendance untuk GitHub Pages. Backend Google Apps Script, Google Sheets, Google Drive, PIN, serta Script Properties tetap menjadi sistem yang sudah ada dan tidak diubah oleh frontend ini.

## GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` akan menjalankan deploy ketika ada push ke branch `main`. Di GitHub buka **Settings → Pages**, lalu pada **Build and deployment → Source** pilih **GitHub Actions**.

Alamat situs: https://badbedul.github.io/absensi-spidest/

## Koneksi API

Frontend memanggil Cloudflare Worker melalui `config.js`. Setelah Worker di-deploy, ubah nilai `window.SPIDEST_API_URL` menjadi URL Worker.

Atur dua environment secrets di Cloudflare Worker:
- `GAS_WEB_APP_URL`: URL Web App Apps Script yang sudah ada dan berakhir dengan `/exec`.
- `SPIDEST_API_KEY`: nilai Script Property `SPIDEST_API_KEY` pada Apps Script yang sama.

Jangan memasukkan API key, PIN karyawan, atau PIN admin ke repository publik. Apps Script backend dan spreadsheet tidak perlu dibuat ulang.
