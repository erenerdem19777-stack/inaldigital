// Öncü AI · "Profilimi kontrol et"
// Reads ONE public page the business owner pasted and reports which business
// details an AI assistant could find there. Stores nothing, logs nothing.
// Rules: public pages only, respects robots.txt, never bypasses bot checks or logins.

const UA = "OncuAI-Kontrol/1.0 (+https://inaldigital.com/oncu/)";
const ALLOWED_ORIGINS = ["https://inaldigital.com", "https://www.inaldigital.com", "http://localhost:8765"];
const MAX_BYTES = 1_500_000;
const TIMEOUT_MS = 8000;
const PER_IP_PER_MIN = 6;

const hits = new Map(); // best-effort per-isolate rate limit (no persistence)

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}
const json = (obj, status, origin) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors(origin) } });

function rateLimited(ip) {
  const now = Date.now(), win = 60_000;
  const arr = (hits.get(ip) || []).filter(t => now - t < win);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > PER_IP_PER_MIN;
}

function badHost(h) {
  h = h.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return true;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) {
    const [a, b] = h.split(".").map(Number);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224) return true;
  }
  if (h.includes(":")) return true; // no raw IPv6
  if (!h.includes(".")) return true;
  return false;
}

const WALLED = [
  [/(^|\.)instagram\.com$/, "Instagram giriş yapmadan sayfa göstermiyor ve otomatik okumaya izin vermiyor."],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$/, "Facebook giriş yapmadan sayfa göstermiyor ve otomatik okumaya izin vermiyor."],
  [/(^|\.)google\.[a-z.]+$|(^|\.)goo\.gl$|(^|\.)g\.page$/, "Google kendi sayfalarının (Haritalar, İşletme Profili) otomatik okunmasına izin vermiyor."],
  [/(^|\.)tiktok\.com$|(^|\.)x\.com$|(^|\.)twitter\.com$/, "Bu site giriş istiyor ve otomatik okumaya izin vermiyor."],
];

async function fetchWithTimeout(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try { return await fetch(url, { ...opts, signal: ctrl.signal, headers: { "User-Agent": UA, "Accept-Language": "tr,en;q=0.8", ...(opts.headers || {}) } }); }
  finally { clearTimeout(t); }
}

// --- robots.txt (simple, conservative) ---
async function robotsAllows(u) {
  try {
    const r = await fetchWithTimeout(u.origin + "/robots.txt", { redirect: "follow" });
    if (!r.ok) return true;
    const txt = (await r.text()).slice(0, 200_000);
    const groups = []; let cur = null;
    for (let line of txt.split(/\r?\n/)) {
      line = line.replace(/#.*$/, "").trim(); if (!line) continue;
      const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i); if (!m) continue;
      const k = m[1].toLowerCase(), v = m[2].trim();
      if (k === "user-agent") { if (!cur || cur.rules.length) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(v.toLowerCase()); }
      else if ((k === "disallow" || k === "allow") && cur) cur.rules.push([k, v]);
    }
    const pick = groups.find(g => g.agents.some(a => a.includes("oncuai"))) || groups.find(g => g.agents.includes("*"));
    if (!pick) return true;
    const path = u.pathname + u.search;
    let best = null;
    for (const [k, v] of pick.rules) {
      if (!v) continue;
      const re = new RegExp("^" + v.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
      if (re.test(path) && (!best || v.length > best[1].length || (v.length === best[1].length && k === "allow"))) best = [k, v];
    }
    return !best || best[0] === "allow";
  } catch { return true; }
}

async function readLimited(res) {
  const reader = res.body.getReader(); const chunks = []; let n = 0;
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    n += value.length; chunks.push(value);
    if (n > MAX_BYTES) { try { reader.cancel(); } catch {} break; }
  }
  const buf = new Uint8Array(Math.min(n, MAX_BYTES)); let o = 0;
  for (const c of chunks) { const take = Math.min(c.length, buf.length - o); buf.set(c.subarray(0, take), o); o += take; if (o >= buf.length) break; }
  const ct = res.headers.get("content-type") || "";
  const cs = (ct.match(/charset=([\w-]+)/i) || [])[1] || "utf-8";
  try { return new TextDecoder(cs).decode(buf); } catch { return new TextDecoder("utf-8").decode(buf); }
}

// --- analysis ---
const decodeEntities = s => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d)).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));

function visibleText(html) {
  return decodeEntities(html
    .replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ").replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/td|\/th)[^>]*>/gi, "\n").replace(/<[^>]+>/g, " "))
    .replace(/[ \t ]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

function jsonLd(html) {
  const out = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi; let m;
  while ((m = re.exec(html))) { try { const v = JSON.parse(m[1].trim()); out.push(...(Array.isArray(v) ? v : [v])); } catch {} }
  const flat = [];
  const walk = (o, d = 0) => { if (!o || typeof o !== "object" || d > 6) return; if (Array.isArray(o)) return o.forEach(x => walk(x, d + 1)); flat.push(o); for (const k in o) if (typeof o[k] === "object") walk(o[k], d + 1); };
  out.forEach(o => walk(o));
  return flat;
}
const typesOf = o => [].concat(o["@type"] || []).map(String);
const BIZ = /LocalBusiness|Restaurant|FoodEstablishment|CafeOrCoffeeShop|Bakery|BarOrPub|FastFoodRestaurant|Store|Organization|Hotel|Dentist|AutoRepair|HairSalon|BeautySalon|Electrician|Plumber|ProfessionalService|MedicalBusiness|HealthAndBeautyBusiness/;

export function analyse(html, finalUrl) {
  const text = visibleText(html);
  const lower = text.toLocaleLowerCase("tr-TR");
  const ld = jsonLd(html);
  const biz = ld.find(o => typesOf(o).some(t => BIZ.test(t)));
  const types = [...new Set(ld.flatMap(typesOf))].slice(0, 8);

  // prices
  const priceRe = /(?:₺\s?\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?|\b\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?\s?(?:₺|TL\b|tl\b|TRY\b))/g;
  const prices = text.match(priceRe) || [];
  const ldOffers = ld.filter(o => o.price != null || (o.offers && (o.offers.price != null || (Array.isArray(o.offers) && o.offers.some(x => x && x.price != null)))));
  // menu item lines: a short name followed by a price on the same line
  const lines = text.split("\n").map(s => s.trim()).filter(Boolean);
  const priceOne = new RegExp(priceRe.source);
  const itemLines = lines.filter(l => l.length < 90 && /[a-zçğıöşü]{3,}/i.test(l) && priceOne.test(l));
  const examples = itemLines.slice(0, 3).map(l => l.replace(/\s+/g, " ").slice(0, 60));
  const priceRange = biz && biz.priceRange ? String(biz.priceRange).slice(0, 20) : null;

  // hours
  const timeRange = /\b([01]?\d|2[0-3])[:.][0-5]\d\s?(?:-|–|—|ile|to|\/)\s?([01]?\d|2[0-3]|24)[:.][0-5]\d\b/;
  const dayWord = /(pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar|pzt|hafta içi|hafta sonu|her gün|monday|tuesday|friday|daily)/i;
  const hoursLD = biz && (biz.openingHours || biz.openingHoursSpecification);
  const hoursText = timeRange.test(text) || /7\/24|24 saat açık|7 gün 24 saat/i.test(text);
  const hoursWithDays = hoursText && dayWord.test(text);
  const hourLine = (lines.find(l => timeRange.test(l) && l.length < 120) || "").slice(0, 80);

  // phone
  const telLink = /href=["']tel:/i.test(html);
  const phoneText = /(?:\+90|0)\s?\(?[2-5]\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}\b/.test(text) || /\b444\s?\d\s?\d{3}\b/.test(text);
  const phoneLD = !!(biz && biz.telephone);
  const waLink = /wa\.me\/|api\.whatsapp\.com/i.test(html);

  // address
  const addrLD = !!(biz && biz.address);
  const addrText = /(mah\.|mahallesi|cad\.|caddesi|sok\.|sokak|sk\.|bulvar|blv\.|no\s?:\s?\d|kat\s?:|\b\d{5}\b\s+[a-zçğıöşü]+)/i.test(text);
  const mapLink = /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.apple\.com|yandex\.[a-z.]+\/maps/i.test(html);

  // name / title
  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/\s+/g, " ").trim().slice(0, 90);
  const desc = /<meta[^>]+name=["']description["'][^>]+content=(?:"[^"]{20,}"|'[^']{20,}')/i.test(html) || /<meta[^>]+content=(?:"[^"]{20,}"|'[^']{20,}')[^>]+name=["']description["']/i.test(html);
  const name = biz && biz.name ? String(biz.name).slice(0, 80) : null;

  // JS-only pages (many QR menus): almost no readable text
  const scripts = (html.match(/<script\b/gi) || []).length;
  const jsOnly = text.length < 250 && scripts >= 3;

  // --- extracted details, so the owner doesn't have to type them again (their own public info, sent only to their browser) ---
  const str = v => (v == null ? "" : String(Array.isArray(v) ? v[0] : (typeof v === "object" ? (v.name || v["@value"] || "") : v))).trim();
  const ldAddr = biz && biz.address ? (typeof biz.address === "string" ? { streetAddress: biz.address } : biz.address) : null;
  const phoneM = text.match(/(?:\+90|0)\s?\(?[2-5]\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}\b|\b444\s?\d\s?\d{3}\b/);
  const telM = html.match(/href=["']tel:([+\d\s().-]{7,20})["']/i);
  const addrLine = (lines.find(l => l.length < 110 && /(mah\.|mahallesi|cad\.|caddesi|sok\.|sokak|sk\.|bulvar|blv\.|no\s?:\s?\d)/i.test(l)) || "").slice(0, 110);
  const ranges = []; const rg = new RegExp(timeRange.source, "g"); let mm;
  while ((mm = rg.exec(text)) && ranges.length < 4) ranges.push(mm[0]);
  const ldHours = biz ? [].concat(biz.openingHours || []).map(String).slice(0, 7) : [];
  const ldSpec = biz && biz.openingHoursSpecification ? [].concat(biz.openingHoursSpecification).slice(0, 7).map(o => ({ d: [].concat(o.dayOfWeek || []).map(x => String(x).replace(/^.*\//, "")), o: o.opens || "", c: o.closes || "" })) : [];
  const priceNum = s => { const m = s.replace(/₺/g, " ").match(/(\d{1,3}(?:[.,]\d{3})*|\d+)(?:[.,](\d{1,2}))?\s*(?:TL|tl|TRY)?\s*$/) || s.match(/₺\s?(\d{1,3}(?:[.,]\d{3})*|\d+)/); if (!m) return null; return parseFloat(m[1].replace(/[.,](?=\d{3}\b)/g, "")); };
  const items = [];
  for (const l of itemLines) {
    const pm = l.match(new RegExp(priceRe.source)); if (!pm) continue;
    const n = l.replace(pm[0], "").replace(/[\s.:·•\-–—|]+$/, "").replace(/^[\s.:·•\-–—|]+/, "").trim();
    const pv = priceNum(pm[0]);
    if (n.length >= 3 && n.length <= 50 && pv && pv < 100000 && !items.some(x => x.n === n)) items.push({ n, p: pv });
    if (items.length >= 30) break;
  }
  const extract = {
    name: name || title.split(/\s[|–—-]\s|\s·\s/)[0].trim().slice(0, 80),
    phone: str(biz && biz.telephone) || (telM ? telM[1].trim() : "") || (phoneM ? phoneM[0] : ""),
    address: ldAddr ? [str(ldAddr.streetAddress), str(ldAddr.addressLocality), str(ldAddr.addressRegion)].filter(Boolean).join(", ").slice(0, 140) : addrLine,
    district: ldAddr ? str(ldAddr.addressLocality).slice(0, 40) : "",
    city: ldAddr ? str(ldAddr.addressRegion).slice(0, 40) : "",
    hours: { ld: ldHours, spec: ldSpec, ranges },
    items,
  };

  return {
    finalUrl, title, name, extract,
    textChars: text.length, jsOnly,
    checks: {
      prices: { found: prices.length >= 2 || ldOffers.length > 0 || !!priceRange, count: prices.length, examples, priceRange },
      items: { found: itemLines.length >= 2, count: itemLines.length },
      hours: { found: !!hoursLD || hoursText, withDays: !!hoursLD || hoursWithDays, source: hoursLD ? "code" : hoursText ? "text" : null, sample: hoursLD ? null : hourLine },
      phone: { found: phoneLD || phoneText || telLink, clickable: telLink, whatsapp: waLink },
      address: { found: addrLD || addrText, map: mapLink },
      code: { found: !!biz, types },
      description: { found: desc },
    },
  };
}

export default {
  async fetch(req) {
    const origin = req.headers.get("Origin") || "";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    const url = new URL(req.url);
    if (url.pathname === "/" || url.pathname === "/health") return json({ ok: true, service: "oncu-kontrol" }, 200, origin);
    if (url.pathname !== "/check" || req.method !== "GET") return json({ ok: false, error: "not_found" }, 404, origin);

    const ip = req.headers.get("CF-Connecting-IP") || "0";
    if (rateLimited(ip)) return json({ ok: false, error: "rate", message: "Kısa sürede çok fazla kontrol yaptın. Bir dakika sonra tekrar dene." }, 429, origin);

    let target;
    try {
      let raw = (url.searchParams.get("url") || "").trim();
      if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
      target = new URL(raw);
    } catch { return json({ ok: false, error: "bad_url", message: "Bu bir internet adresine benzemiyor. Örnek: kosebugerevi.com/menu" }, 400, origin); }
    if (!/^https?:$/.test(target.protocol) || target.username || target.password || (target.port && !["80", "443"].includes(target.port)) || badHost(target.hostname))
      return json({ ok: false, error: "bad_url", message: "Bu adresi kontrol edemem. Herkese açık bir web sayfası adresi yapıştır." }, 400, origin);
    for (const [re, msg] of WALLED) if (re.test(target.hostname.toLowerCase()))
      return json({ ok: false, error: "walled", message: msg + " Menünü kendi web sitende ya da bir QR menü sayfasında paylaşırsan kontrol edebilirim." }, 200, origin);

    if (!(await robotsAllows(target)))
      return json({ ok: false, error: "robots", message: "Bu site, robotların bu sayfayı okumasını istemediğini belirtmiş (robots.txt). Kurala uyuyoruz, sayfayı okumadık." }, 200, origin);

    let res;
    try { res = await fetchWithTimeout(target.toString(), { redirect: "follow", headers: { Accept: "text/html,application/xhtml+xml" } }); }
    catch { return json({ ok: false, error: "fetch", message: "Sayfaya ulaşamadım. Adres doğru mu, site açık mı?" }, 200, origin); }

    const final = new URL(res.url || target.toString());
    if (badHost(final.hostname)) return json({ ok: false, error: "bad_url", message: "Bu adresi kontrol edemem." }, 200, origin);
    for (const [re, msg] of WALLED) if (re.test(final.hostname.toLowerCase()))
      return json({ ok: false, error: "walled", message: msg }, 200, origin);

    const ct = res.headers.get("content-type") || "";
    if (res.status === 401 || res.status === 403 || res.status === 429 || res.status === 503 || res.headers.get("cf-mitigated"))
      return json({ ok: false, error: "blocked", message: "Bu site otomatik okumayı engelliyor ya da giriş istiyor. Engeli aşmaya çalışmıyoruz. Asistanlar da bu sayfayı okumakta zorlanabilir." }, 200, origin);
    if (res.status >= 400) return json({ ok: false, error: "status", message: `Sayfa açılmadı (hata ${res.status}). Adresi kontrol et.` }, 200, origin);
    if (!/text\/html|application\/xhtml/i.test(ct)) {
      const pdf = /pdf/i.test(ct);
      return json({ ok: false, error: "type", message: pdf ? "Bu bir PDF menü. Asistanlar PDF'i her zaman okuyamaz; menünü sayfaya yazı olarak koyman daha iyi olur." : "Bu adres bir web sayfası değil (resim ya da dosya olabilir). Menünü yazı olarak gösteren sayfanın adresini yapıştır." }, 200, origin);
    }
    const html = await readLimited(res);
    if (/<title>\s*(just a moment|attention required)|cf-chl-|g-recaptcha|hcaptcha\.com|challenge-platform/i.test(html.slice(0, 20000)))
      return json({ ok: false, error: "blocked", message: "Bu site bir \"robot değilim\" kontrolü gösteriyor. Engeli aşmaya çalışmıyoruz. Asistanlar da bu sayfayı okumakta zorlanabilir." }, 200, origin);

    const out = analyse(html, final.toString());
    return json({ ok: true, checkedAt: new Date().toISOString(), ...out }, 200, origin);
  },
};
