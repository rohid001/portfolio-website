// Fungsi bantu untuk membaca JSON yang ditulis dashboard Keystatic (Fase 9).
// Keystatic tidak menulis field teks yang dikosongkan (hilang dari JSON), dan menulis null
// untuk item kosong di dalam daftar. Fungsi ini mengubah keduanya menjadi teks biasa.
// Import relatif supaya bisa dipakai juga oleh script Node (check-content).

// Nilai teks di JSON: string, null, atau tidak ada sama sekali.
export type JsonText = string | null | undefined;

// Teks kosong / hilang menjadi "", spasi di awal dan akhir dibuang
export function text(value: JsonText): string {
    return value?.trim() ?? "";
}

// Daftar teks: item kosong dibuang, misalnya poin highligh yang belum diisi
export function textList(values: JsonText[] | undefined): string[] {
    return (values ?? []).map(text).filter((item) => item !== "");
}