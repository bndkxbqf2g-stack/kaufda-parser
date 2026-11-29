const ALDI_HOSTS = new Set(['aldi-sued.de', 'www.aldi-sued.de', 'prospekt.aldi-sued.de']);

export function isAldiOfficialUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ALDI_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function parseCalendarDate(value) {
  const match = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

function isoWeek(date) {
  const weekday = (date.getUTCDay() + 6) % 7;
  const thursday = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 3 - weekday));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  const firstWeekday = (firstThursday.getUTCDay() + 6) % 7;
  const firstWeekThursday = new Date(Date.UTC(firstThursday.getUTCFullYear(), 0, 4 + 3 - firstWeekday));
  return { year: thursday.getUTCFullYear(), week: 1 + Math.round((thursday - firstWeekThursday) / 604800000) };
}

function decodeHtml(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&#x2F;', '/').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
}

/** Extract only ALDI SÜD prospect links carrying an ISO week in their official slug. */
export function extractAldiProspectLinks(html, baseUrl = 'https://www.aldi-sued.de/prospekte') {
  if (typeof html !== 'string' || !isAldiOfficialUrl(baseUrl)) return [];
  const records = new Map();
  const anchorRe = /<a\b([^>]*?)href\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi;
  for (const match of html.matchAll(anchorRe)) {
    const href = decodeHtml(match[3].trim());
    let url;
    try { url = new URL(href, baseUrl); } catch { continue; }
    const week = url.pathname.match(/\/kw(\d{1,2})-(\d{2})(?:-[a-z0-9-]+)?\/?$/i);
    if (!week || !isAldiOfficialUrl(url.href)) continue;
    const label = `${match[1]} ${match[4]} ${match[5]}`.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    records.set(url.href, {
      url: url.href,
      label,
      isoWeek: Number(week[1]),
      isoYear: 2000 + Number(week[2])
    });
  }
  return [...records.values()];
}

/** Select a single official issue by the target date's ISO week; ambiguity fails closed. */
export function selectAldiProspectForDate(html, targetDate, baseUrl) {
  const date = parseCalendarDate(targetDate);
  if (!date) return { status: 'invalid-date', targetDate, candidates: [] };
  const targetWeek = isoWeek(date);
  const candidates = extractAldiProspectLinks(html, baseUrl).filter((item) =>
    item.isoWeek === targetWeek.week && item.isoYear === targetWeek.year);
  if (!candidates.length) return { status: 'not-available', targetDate, targetWeek, candidates: [] };
  if (candidates.length > 1) return { status: 'ambiguous', targetDate, targetWeek, candidates };
  return { status: 'selected', targetDate, targetWeek, candidate: candidates[0], candidates };
}

function collectBalancedJson(text, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === '{') depth += 1;
    else if (char === '}' && --depth === 0) return text.slice(start, index + 1);
  }
  return null;
}

/** Read page count, PDF URL and explicit offer dates from the public official viewer HTML. */
export function readAldiViewerMetadata(html, viewerUrl, targetDate = null) {
  if (typeof html !== 'string' || !isAldiOfficialUrl(viewerUrl)) return { status: 'invalid-source' };
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1]
    ?? html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i)?.[1]
    ?? '';
  const decodedDescription = decodeHtml(description);
  const dates = [...decodedDescription.matchAll(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g)]
    .map((match) => `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`)
    .filter((value) => parseCalendarDate(value));
  const dataStart = html.search(/(?:var|let|const)\s+data\s*=\s*\{/);
  let data = null;
  if (dataStart >= 0) {
    const objectStart = html.indexOf('{', dataStart);
    const json = collectBalancedJson(html, objectStart);
    if (json) {
      try { data = JSON.parse(json); } catch { /* viewer data can change format; report unknown below */ }
    }
  }
  const pdfRaw = data?.view?.config?.downloadPdfUrl ?? data?.config?.downloadPdfUrl ?? null;
  let pdfUrl = null;
  if (typeof pdfRaw === 'string') {
    try {
      const parsed = new URL(pdfRaw, viewerUrl);
      if (parsed.protocol === 'https:' && ['view.publitas.com', 'publitas.com'].includes(parsed.hostname)) pdfUrl = parsed.href;
    } catch { /* no verified PDF source */ }
  }
  const pageCount = Number(data?.view?.config?.numPages ?? data?.config?.numPages ?? data?.numPages);
  const target = targetDate == null ? null : parseCalendarDate(targetDate);
  const validityStatus = targetDate == null ? 'unchecked' : !target ? 'invalid-date' : dates.includes(targetDate) ? 'covers-target-date' : 'target-date-not-listed';
  const metadataAvailable = Number.isInteger(pageCount) && pageCount > 0 && Boolean(pdfUrl);
  return {
    status: !metadataAvailable ? 'incomplete-metadata' : validityStatus === 'target-date-not-listed' ? 'target-date-not-listed' : validityStatus === 'invalid-date' ? 'invalid-date' : 'available',
    viewerUrl: new URL(viewerUrl).href,
    title: html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, ' ').trim() ?? null,
    validityDates: [...new Set(dates)],
    validityStatus,
    pageCount: Number.isInteger(pageCount) && pageCount > 0 ? pageCount : null,
    pdfUrl
  };
}
