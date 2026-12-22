/* İklim'in canlı sesi: metni tarayıcıda Ses 2 ile okur. Lisanslar: model/README.md
   Bu dosya, GPL v2 lisanslı Rubber Band ile birlikte çalıştığı için GPL v2 altında sunulur. */
import * as ort from "./model/ort.wasm.min.mjs";
import { RubberBandInterface } from "./model/rubberband.mjs";

const ORNEK = 44100, PARCA = 3072, HIZ = 1.15;
let ADIM = 6; // çok çekirdek varsa 8: daha temiz ses
const TINI = 1.22, PERDE = 1.22, HEDEF = 5.9; // Ses 2'nin ayarları: tını, perde, saniyedeki hece
const S = {}; let harf, ttl, dp, rb, kuyruk = Promise.resolve(), gecerli = 0;

async function indir() {
  const kok = new URL("./model/", import.meta.url), m = await (await fetch(new URL("model.json", kok), { cache: "no-cache" })).json();
  let depo = null; try { depo = await caches.open("iklim-" + m.surum); for (const k of await caches.keys()) if (k.startsWith("iklim-") && k !== "iklim-" + m.surum) caches.delete(k); } catch {}
  const toplam = Object.values(m.dosyalar).reduce((a, d) => a + d.boyut, 0); let inen = 0;
  const al = async ad => {
    const u = new URL(ad, kok).href; let r = await depo?.match(u).catch(() => null);
    if (r) { const b = new Uint8Array(await r.arrayBuffer()); inen += b.length; return b; }
    for (let deneme = 0; ; deneme++) {
      let bu = 0;
      try {
        r = await fetch(u); if (!r.ok) throw new Error(ad + " " + r.status);
        const ps = [], o = r.body.getReader();
        for (;;) { const { done, value } = await o.read(); if (done) break; ps.push(value); bu += value.length; inen += value.length; postMessage({ tur: "indi", oran: inen / toplam }); }
        const b = new Uint8Array(bu); let k = 0; for (const p of ps) { b.set(p, k); k += p.length; }
        await depo?.put(u, new Response(b)).catch(() => {}); return b;
      } catch (e) { inen -= bu; if (deneme > 2) throw e; await new Promise(r => setTimeout(r, 1500 * (deneme + 1))); }
    }
  };
  const birlestir = async d => { const b = new Uint8Array(d.boyut); let k = 0; for (const p of d.parca) { const x = await al(p); b.set(x, k); k += x.length; } if (k !== d.boyut) throw new Error("eksik dosya"); return b; };
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 2) - 1)) : 1;
  ort.env.wasm.wasmPaths = kok.href;
  for (const ad of ["sure", "metin", "ses", "uretici"]) S[ad] = await ort.InferenceSession.create(await birlestir(m.dosyalar[ad]));
  harf = new Int32Array((await birlestir(m.dosyalar.harf)).buffer);
  const v = (await birlestir(m.dosyalar.konusmaci)).buffer, d = Array.from(new BigInt64Array(v, 0, 6), Number), f = new Float32Array(v, 48), n = d[1] * d[2];
  ttl = new ort.Tensor("float32", f.slice(0, n), [1, d[1], d[2]]); dp = new ort.Tensor("float32", f.slice(n, n + d[4] * d[5]), [1, d[4], d[5]]);
  if (ort.env.wasm.numThreads > 2) ADIM = 8;
  await uret("Merhaba."); // ilk çalıştırma yavaştır, onu burada yapar
  rb = await RubberBandInterface.initialize(await WebAssembly.compile(await (await fetch(new URL("rubberband.wasm", kok))).arrayBuffer()));
}

const dizi = (v, b) => new ort.Tensor("float32", v, b);
async function uret(metin) {
  let m = metin.replace(/Cloudflare/g, "Klaudfler").replace(/[‘’´`]/g, "'").replace(/[“”]/g, '"').replace(/[–—‑]/g, "-").replace(/[_[\]|/#\\@]/g, " ").normalize("NFKD").replace(/[\u2600-\u27bf]|[^\u0000-\uffff]/gu, "").replace(/\s+/g, " ").trim();
  if (!/[.!?;:,'")…]$/.test(m)) m += ".";
  const u = [..."<tr>" + m + "</tr>"].map(c => BigInt(harf[c.charCodeAt(0)] ?? 0)), L = u.length;
  const ids = new ort.Tensor("int64", BigInt64Array.from(u), [1, L]), maske = dizi(new Float32Array(L).fill(1), [1, 1, L]);
  const sure = (await S.sure.run({ text_ids: ids, style_dp: dp, text_mask: maske })).duration.data[0] / HIZ;
  const emb = (await S.metin.run({ text_ids: ids, style_ttl: ttl, text_mask: maske })).text_emb;
  const n = Math.max(1, Math.floor(sure * ORNEK)), K = Math.ceil(n / PARCA); let x = new Float32Array(144 * K);
  for (let i = 0; i < x.length; i++) x[i] = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  const lm = dizi(new Float32Array(K).fill(1), [1, 1, K]), top = dizi([ADIM], [1]);
  for (let s = 0; s < ADIM; s++) x = (await S.uretici.run({ noisy_latent: dizi(x, [1, 144, K]), text_emb: emb, style_ttl: ttl, latent_mask: lm, text_mask: maske, current_step: dizi([s], [1]), total_step: top })).denoised_latent.data;
  return (await S.ses.run({ latent: dizi(x, [1, 144, K]) })).wav_tts.data.slice(0, n);
}

// Baştaki ve sondaki sessizliği atar, cümle içindeki uzun duraklamaları kısaltır.
function kirp(a, virgul) {
  let b = 0, s = a.length - 1; while (b < s && Math.abs(a[b]) < .004) b++; while (s > b && Math.abs(a[s]) < .004) s--;
  a = a.subarray(Math.max(0, b - 900), Math.min(a.length, s + 2600));
  const P = 441, e = []; for (let i = 0; i + P <= a.length; i += P) { let t = 0; for (let j = i; j < i + P; j++) t += a[j] * a[j]; e.push(Math.sqrt(t / P)); }
  const esik = [...e].sort((p, q) => p - q)[Math.floor(e.length * .95)] * .04, dur = []; let k = -1;
  e.forEach((v, i) => { if (v < esik) { if (k < 0) k = i; } else { if (k > 0 && i - k > 8) dur.push([k, i]); k = -1; } });
  const uzun = [...dur].sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, virgul), cikan = [];
  for (const d of dur) { const kal = uzun.includes(d) ? 20 : 6, f = d[1] - d[0] - kal; if (f > 0) { const o = d[0] + (kal >> 1); cikan.push([o * P, (o + f) * P]); } }
  if (!cikan.length) return a.slice();
  const r = new Float32Array(a.length - cikan.reduce((t, c) => t + c[1] - c[0], 0)); let w = 0, o = 0;
  for (const [p, q] of [...cikan, [a.length, a.length]]) { r.set(a.subarray(o, p), w); w += p - o; o = q; }
  return r;
}
// Perdeyi yükseltir, tınıyı korur, süreyi uzatır. Tınının inceliği sayfada TINI kadar hızlı çalınarak gelir.
function incelt(a, uzat) {
  const st = rb.rubberband_new(ORNEK, 1, 1 | 512 | 0x01000000 | 0x02000000, uzat, PERDE), B = 1024, pp = rb.malloc(4), gp = rb.malloc(B * 4), cp = rb.malloc(B * 4), op = rb.malloc(4);
  rb.memWritePtr(pp, gp); rb.memWritePtr(op, cp); rb.rubberband_set_max_process_size(st, B);
  const gec = rb.rubberband_get_latency(st), g = new Float32Array(a.length + Math.ceil(gec / uzat) + 4 * B); g.set(a);
  const c = []; let n = 0;
  const cek = () => { for (let k; (k = rb.rubberband_available(st)) > 0;) { const y = rb.rubberband_retrieve(st, op, Math.min(k, B)); if (y <= 0) break; c.push(rb.memReadF32(cp, y).slice()); n += y; } };
  for (let i = 0; i < g.length; i += B) { const p = g.subarray(i, i + B); rb.memWrite(gp, p); rb.rubberband_process(st, pp, p.length, i + B >= g.length ? 1 : 0); cek(); }
  cek(); rb.rubberband_delete(st); for (const p of [pp, gp, cp, op]) rb.free(p);
  const t = new Float32Array(n); let k = 0; for (const p of c) { t.set(p, k); k += p.length; }
  return t.slice(gec, gec + Math.ceil(a.length * uzat));
}
const hece = m => (m.toLocaleLowerCase("tr").match(/[aeıioöuüâîû]/g) || []).length || 1;
async function oku(metin) {
  const a = kirp(await uret(metin), (metin.slice(0, -1).match(/,/g) || []).length);
  const tempo = Math.max(.82, Math.min(1, HEDEF / (hece(metin) / (a.length / ORNEK))));
  const b = incelt(a, TINI / tempo); let t = 0, n = 0; for (const v of b) if (Math.abs(v) > .01) { t += v * v; n++; }
  const g = .1 / Math.sqrt(t / (n || 1)), r = Math.floor(ORNEK * .015);
  for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * g * 1.15) / 1.15 * Math.min(1, i / r, (b.length - i) / (3 * r));
  return b;
}
let hazir;
onmessage = ({ data }) => {
  if (data.tur === "yukle") hazir ??= indir().then(() => postMessage({ tur: "hazir", is: ort.env.wasm.numThreads }), e => { postMessage({ tur: "olmadi", neden: String(e?.message || e) }); throw e; });
  if (data.tur === "iptal") gecerli = data.no;
  if (data.tur === "oku") kuyruk = kuyruk.then(async () => {
    if (data.no < gecerli) return; await hazir;
    const t = performance.now(), ses = await oku(data.metin); postMessage({ tur: "ses", no: data.no, i: data.i, ses, oran: Math.round(ORNEK * TINI), ms: Math.round(performance.now() - t) }, [ses.buffer]);
  }).catch(e => postMessage({ tur: "ses", no: data.no, i: data.i, hata: String(e?.message || e) }));
};
