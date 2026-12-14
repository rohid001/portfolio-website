// API dashboard Keystatic: membaca dan menyimpan konten (ke file lokal atau ke GitHub),
// serta menangani GitHub di mode "github". Semua alamat /api/keystatic/... masuk ke sini.
import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

export const { POST, GET } = makeRouteHandler({ config });