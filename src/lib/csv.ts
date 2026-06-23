// =====================================================
// Ekspor CSV di mobile: tulis file ke cache lalu buka share sheet.
// Pengganti download Blob di browser. Pakai API File baru (SDK 56).
// =====================================================
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";

export async function exportCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) => r.map((cell) => String(cell ?? "")).join(","))
    .join("\n");

  const file = new File(Paths.cache, filename);
  file.create({ overwrite: true });
  file.write(csv);

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      mimeType: "text/csv",
      dialogTitle: filename,
      UTI: "public.comma-separated-values-text",
    });
  }
}
