// Menyimpan data sales / database / PDCA di Netlify Blobs agar dibaca semua perangkat.
// Upload baru SELALU mengganti data lama. Menulis butuh PIN (environment variable ADMIN_PIN).
import { getStore } from "@netlify/blobs";

const J = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const EMPTY = { rows: [], db: [], bud: {}, pdca: [] };

export default async (req) => {
  const store = getStore("m10-salper");

  if (req.method === "GET") {
    const d = await store.get("data", { type: "json" });
    return J(d || EMPTY);
  }

  if (req.method === "POST") {
    const pin = Netlify.env.get("ADMIN_PIN");
    if (!pin) return J({ error: "ADMIN_PIN belum diatur di Netlify" }, 500);
    if (req.headers.get("x-pin") !== pin) return J({ error: "PIN salah" }, 401);
    let b;
    try { b = await req.json(); } catch (e) { return J({ error: "Data tidak valid" }, 400); }
    const cur = (await store.get("data", { type: "json" })) || { ...EMPTY };
    if (Array.isArray(b.rows)) cur.rows = b.rows;            // sales lama diganti
    if (Array.isArray(b.db)) { cur.db = b.db; cur.bud = b.bud || {}; }
    if (Array.isArray(b.pdca)) cur.pdca = b.pdca;
    cur.updated = new Date().toISOString();
    await store.setJSON("data", cur);
    return J({ ok: true, updated: cur.updated, rows: cur.rows.length });
  }

  return J({ error: "Method tidak didukung" }, 405);
};

export const config = { path: "/api/data" };
