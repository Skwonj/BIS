import { readFile, writeFile } from "node:fs/promises";

const SOURCES = new URL("../data/sources.json", import.meta.url);
const EVENTS = new URL("../data/events.json", import.meta.url);
const ARCHIVE = new URL("../data/archive.json", import.meta.url);

const readJson = async (url, fallback) => {
  try { return JSON.parse(await readFile(url, "utf8")); }
  catch { return fallback; }
};
const clean = (value = "") => String(value).replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const getTag = (xml, names) => {
  for (const name of names) {
    const re = new RegExp("<(?:[\\w.-]+:)?"+name+"\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?"+name+"\\s*>", "i");
    const match = xml.match(re);
    if (match) return clean(match[1].replace(/^<!\[CDATA\[|\]\]>$/g, ""));
  }
  return "";
};
const parseDate = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};
const parseFeed = (xml, source) => {
  const blocks = [...xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => m[2]);
  return blocks.map((block, index) => {
    const title = getTag(block, ["title"]);
    const linkTag = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?\s*>/i);
    const link = linkTag?.[1] || getTag(block, ["link", "guid", "id"]);
    const description = getTag(block, ["description", "summary", "content", "content:encoded"]);
    const date = parseDate(getTag(block, ["eventStart", "startDate", "dtstart", "eventdate"]));
    const cityMatch = (title+" "+description).match(/(?:г\.?\s*)(Москва|Санкт-Петербург|Казань|Екатеринбург|Новосибирск|Нижний Новгород|Самара|Краснодар|Воронеж|Пермь|Уфа|Челябинск|Омск|Ростов-на-Дону|Волгоград|Красноярск|Тюмень|Иркутск|Владивосток)/i);
    if (!title || !link) return null;
    return {
      id: stableId(link || source.url + index),
      title, description: description.slice(0, 900),
      city: cityMatch?.[1] || source.defaultCity || "",
      startsAt: date,
      venue: "",
      category: "other",
      status: date ? "needs_review" : "needs_review",
      sourceName: source.name,
      sourceUrl: source.url,
      sourceItemUrl: link.startsWith("http") ? link : new URL(link, source.url).href,
      verifiedAt: null,
      discoveredAt: new Date().toISOString()
    };
  }).filter(Boolean);
};
const stableId = (value) => {
  let hash = 2166136261;
  for (const ch of value) { hash ^= ch.charCodeAt(0); hash = Math.imul(hash, 16777619); }
  return "evt_" + (hash >>> 0).toString(16);
};
const sourcesDoc = await readJson(SOURCES, { sources: [] });
const current = await readJson(EVENTS, []);
const archive = await readJson(ARCHIVE, []);
const known = new Set([...current, ...archive].map(e => e.id));
const discovered = [];

for (const source of sourcesDoc.sources || []) {
  if (!source.enabled) continue;
  try {
    if (source.type === "json" && source.path) {
      const snapshot = await readJson(new URL(source.path, import.meta.url), []);
      for (const event of snapshot) {
        if (!known.has(event.id)) { discovered.push(event); known.add(event.id); }
      }
      console.log("Loaded demo snapshot:", source.name);
      continue;
    }
    if (!["rss", "atom"].includes(source.type)) continue;
    const response = await fetch(source.url, { headers: { "user-agent": "BIS-EventAgent/0.1 (+https://github.com/Skwonj/BIS)" }, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const xml = await response.text();
    for (const event of parseFeed(xml, source)) {
      if (!known.has(event.id)) { discovered.push(event); known.add(event.id); }
    }
    console.log("Read source:", source.name);
  } catch (error) {
    console.warn("Source failed:", source.name, String(error));
  }
}

const today = new Date();
const active = [];
const finished = [...archive];
for (const event of [...current, ...discovered]) {
  const end = event.endsAt ? new Date(event.endsAt) : event.startsAt ? new Date(event.startsAt) : null;
  if (event.status === "published" && end && !Number.isNaN(end.getTime()) && end < today) {
    finished.push({ ...event, status: "completed", archivedAt: today.toISOString() });
  } else {
    active.push(event);
  }
}
const unique = (items) => [...new Map(items.map(item => [item.id, item])).values()];
await writeFile(EVENTS, JSON.stringify(unique(active), null, 2) + "\n");
await writeFile(ARCHIVE, JSON.stringify(unique(finished), null, 2) + "\n");
console.log(`BIS Event Agent: ${discovered.length} new candidates; ${active.length} active; ${finished.length} archived.`);
