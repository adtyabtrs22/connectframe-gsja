/**
 * GOOGLE APPS SCRIPT — AUTO SAVE KE FOLDER GOOGLE DRIVE
 *
 * Cara pasang (2 menit, 100% gratis):
 * 1. Buat folder baru di Google Drive (misal: "Wedding Grace & Freddy 12.12.26").
 * 2. Buka folder tersebut, lihat URL di browser:
 *    https://drive.google.com/drive/folders/ABC123XYZ...
 *    Salin bagian ID-nya (ABC123XYZ...) dan tempel ke FOLDER_ID di bawah.
 * 3. Buka https://script.google.com -> New Project -> hapus isi lama, paste kode ini.
 * 4. Klik Deploy -> New deployment -> pilih jenis "Web app":
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Klik Deploy -> Authorize access -> salin Web app URL-nya.
 * 6. Masukkan URL tersebut ke GOOGLE_DRIVE_WEBHOOK_URL di .env.local & Vercel.
 */

const FOLDER_ID = "1huf6h6ju-y0eO1QkFMAYIB4sV-roCmN1";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const base64Data = payload.base64.replace(/^data:image\/\w+;base64,/, "");
    const mimeType = payload.mimeType || "image/jpeg";
    const fileName = payload.fileName || "wedding-grace-freddy-" + Date.now() + ".jpg";

    const bytes = Utilities.base64Decode(base64Data);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);

    const folder = DriveApp.getFolderById(FOLDER_ID);
    const file = folder.createFile(blob);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, fileId: file.getId(), fileUrl: file.getUrl() })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
