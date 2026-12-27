// Anonymous usage events for the site owner's stats page. No cookies, no
// identifiers stored in the browser; the server only keeps a hashed visitor.
type Props = Record<string, string | number | boolean | undefined>;

const ENDPOINT = "/api/e";
const enabled = location.hostname === "freeaimusicmaker.com" || location.hostname === "www.freeaimusicmaker.com";

// The site owner's own devices are marked once (by opening the site with ?me,
// or by signing in to the stats page) and never counted in the stats.
const OWN_KEY = "songgen:own";
try {
  const url = new URL(location.href);
  if (url.searchParams.has("me")) {
    localStorage.setItem(OWN_KEY, "1");
    url.searchParams.delete("me");
    history.replaceState(null, "", url);
  }
} catch {
  /* storage blocked */
}
export function markOwnDevice() {
  try {
    localStorage.setItem(OWN_KEY, "1");
  } catch {
    /* storage blocked */
  }
}
const isOwn = () => {
  try {
    return localStorage.getItem(OWN_KEY) === "1";
  } catch {
    return false;
  }
};

/** Where a visit came from. ChatGPT and others put their name into the link; apps often hide the referrer. */
function cameFrom(): string {
  let from = document.referrer;
  if (from.startsWith(`${location.origin}/`)) {
    // From one of our own pages: the front page sends people on to their language and notes where they came from
    from = "";
    try {
      from = sessionStorage.getItem("songgen:from") ?? "";
      sessionStorage.removeItem("songgen:from");
    } catch {
      /* storage blocked */
    }
  }
  if (from) return from;
  const source = new URLSearchParams(location.search).get("utm_source") ?? "";
  return /^[\w.-]{2,60}$/.test(source) ? `https://${source}/` : "";
}

export function track(type: string, props: Props = {}) {
  if (!enabled) return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) if (value !== undefined) clean[key] = value;
  if (isOwn()) clean.own = true;
  // Brave says it is Chrome in everything it sends: every event has to say so, or the stats call it Chrome
  if ((navigator as Navigator & { brave?: unknown }).brave) clean.brave = true;
  const body = JSON.stringify({ t: type, p: clean, r: type === "view" ? cameFrom() : undefined });
  try {
    // sendBeacon survives the page closing; fetch keepalive is the fallback
    if (!navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }))) {
      void fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => undefined);
    }
  } catch {
    /* stats are never worth breaking the page for */
  }
}
