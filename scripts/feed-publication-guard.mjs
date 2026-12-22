const REVIEW_STATUSES = new Set(['needs-review', 'incomplete', 'unverified', 'uncertain']);

/** Return concrete blockers unless the full configured feed is verified. */
export function getFeedPublicationBlockers(document, { expectedMarketKeys = [] } = {}) {
  const blockers = [];
  if (!document || typeof document !== 'object' || Array.isArray(document)) {
    return ['Feed ist kein JSON-Objekt.'];
  }
  const summary = document.summary;
  const markets = Array.isArray(document.markets) ? document.markets : [];
  const offers = Array.isArray(document.offers) ? document.offers : [];

  if (!summary || typeof summary !== 'object') blockers.push('Feedzusammenfassung fehlt.');
  if (summary?.completenessStatus !== 'complete') blockers.push(`Feedstatus ist ${summary?.completenessStatus ?? 'unbekannt'}, nicht complete.`);
  if (!Array.isArray(expectedMarketKeys) || expectedMarketKeys.length === 0) {
    blockers.push('Erwartete Marktschlüssel fehlen.');
  } else {
    const actualKeys = markets.map((market) => market?.marketKey).filter((key) => typeof key === 'string');
    const uniqueKeys = new Set(actualKeys);
    const missingKeys = expectedMarketKeys.filter((key) => !uniqueKeys.has(key));
    const unexpectedKeys = actualKeys.filter((key) => !expectedMarketKeys.includes(key));
    if (actualKeys.length !== expectedMarketKeys.length || uniqueKeys.size !== actualKeys.length
        || missingKeys.length || unexpectedKeys.length) {
      blockers.push(`Marktliste stimmt nicht mit der Konfiguration überein (fehlend: ${missingKeys.join(', ') || 'keine'}; unerwartet/dupliziert: ${unexpectedKeys.join(', ') || 'keine'}).`);
    }
    if (summary?.expectedMarketCount !== expectedMarketKeys.length
        || summary?.marketCount !== expectedMarketKeys.length
        || summary?.missingMarketCount !== 0) {
      blockers.push('Marktanzahl oder fehlende Märkte stimmen nicht mit der Konfiguration überein.');
    }
  }

  for (const field of ['incompleteMarketCount', 'errorCount', 'reviewItemCount', 'planningReviewOfferCount', 'uncertainCount', 'unrecognizedCount']) {
    if (summary?.[field] !== 0) blockers.push(`${field} ist ${summary?.[field] ?? 'unbekannt'}, nicht 0.`);
  }
  if (summary?.reviewItemsTruncated === true) blockers.push('Reviewliste wurde abgeschnitten.');
  if (!Array.isArray(document.reviewItems) || document.reviewItems.length !== 0) {
    blockers.push('Feed enthält fehlende, mehrdeutige oder prüfpflichtige Einträge.');
  }
  if (!Array.isArray(document.offers) || document.offers.length === 0) blockers.push('Feed enthält keine Angebotsliste.');

  for (const market of markets) {
    const key = market?.marketKey ?? '(unbekannt)';
    if (market?.completenessStatus !== 'complete') blockers.push(`${key}: Marktabdeckung ist ${market?.completenessStatus ?? 'unbekannt'}.`);
    if (market?.locationStatus !== 'matched') blockers.push(`${key}: Standort ist nicht bestätigt.`);
    if (!Array.isArray(market?.errors) || market.errors.length > 0) blockers.push(`${key}: Fehlerliste fehlt oder enthält Fehler.`);
    if (market?.reviewItemCount !== 0 || market?.reviewItemsTruncated === true) blockers.push(`${key}: Reviewfälle sind vorhanden oder abgeschnitten.`);
    if (market?.sourceStatus !== 'available') blockers.push(`${key}: Quellstatus ist ${market?.sourceStatus ?? 'unbekannt'}.`);
  }

  for (const offer of offers) {
    const key = offer?.marketKey ?? '(unbekannter Markt)';
    if (offer?.marketLocationStatus !== 'matched') blockers.push(`${key}: Angebot hat keine bestätigte Standortzuordnung.`);
    for (const field of ['status', 'reviewStatus', 'planningStatus']) {
      if (REVIEW_STATUSES.has(offer?.[field])) blockers.push(`${key}: Angebot trägt ${field}=${offer[field]}.`);
    }
    if (offer?.classification?.label === 'uncertain') blockers.push(`${key}: Angebotsklassifikation ist unsicher.`);
  }

  return [...new Set(blockers)];
}

export function assertFeedPublishable(document, options) {
  const blockers = getFeedPublicationBlockers(document, options);
  if (blockers.length) throw new Error(`Veröffentlichung gesperrt: ${blockers.join(' ')}`);
  return {
    message: 'Vollständiger Feed mit bestätigter Markt- und Angebotsabdeckung freigegeben.',
    completenessStatus: document.summary.completenessStatus,
    marketCount: document.summary.marketCount,
    foodOfferCount: document.summary.foodOfferCount
  };
}
