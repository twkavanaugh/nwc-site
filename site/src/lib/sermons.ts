// Build-time reader for the sermon podcast feed (src/data/sermons.ts). Fetches it once per
// build and returns the newest few. Nothing here ships to the browser; a new sermon shows up
// on the next build (the daily rebuild).
//
// Failure is NOT fatal: a fetch/parse problem returns [] and the pages leave their "latest
// sermons" list out. /sermons still has the Branchcast box, so nothing becomes unreachable,
// and an old list is never passed off as the latest.
import { SERMONS } from "../data/sermons";

export type Sermon = {
  title: string;
  speaker: string; // "" when the feed says "Unknown"
  series: string;
  dateLabel: string; // "Dec 13, 2026"
  length: string; // "19 min"
  audio: string;
  time: number; // sort key
};

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (s: string) =>
  s
    .replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "")
    .replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, hex, dec, name) =>
      hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : (NAMED[name] ?? m),
    )
    .trim();
const tag = (item: string, name: string) => decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "");

// The feed stamps midnight Eastern on the sermon's Sunday, so read the date in church time.
const dateFmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", year: "numeric" });

function parse(xml: string): Sermon[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => {
      const date = new Date(tag(item, "pubDate"));
      const speaker = tag(item, "itunes:author");
      const seconds = Number(tag(item, "itunes:duration"));
      return {
        title: tag(item, "title"),
        speaker: speaker === "Unknown" ? "" : speaker,
        series: tag(item, "itunes:subtitle"),
        dateLabel: Number.isNaN(date.getTime()) ? "" : dateFmt.format(date),
        length: seconds > 0 ? `${Math.max(1, Math.round(seconds / 60))} min` : "",
        audio: decode(item.match(/<enclosure[^>]*\burl="([^"]+)"/)?.[1] ?? ""),
        time: date.getTime(),
      };
    })
    .filter((s) => s.title && s.dateLabel && s.audio.startsWith("https://"))
    .sort((a, b) => b.time - a.time);
}

async function load(): Promise<Sermon[]> {
  try {
    const res = await fetch(SERMONS.feedUrl, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`feed HTTP ${res.status}`);
    const all = parse(await res.text());
    if (all.length === 0) throw new Error("no sermons found in the feed");
    return all;
  } catch (err) {
    console.warn(`[sermons] Couldn't read the podcast feed, so the latest list is left out: ${err}`);
    return [];
  }
}

let cached: Promise<Sermon[]> | undefined;
export async function getLatestSermons(count: number): Promise<Sermon[]> {
  cached ??= load();
  return (await cached).slice(0, count);
}
