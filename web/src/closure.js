import { useEffect, useState } from 'react';

// The period when the guest house takes no guests, or null if none is planned.
// Guests can stay again from the night of `reopening`.
const closure = { from: '2026-11-01', reopening: '2027-04-01' };

// Today's date at the house, as YYYY-MM-DD
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());

const isAnnounced = (date) => closure !== null && date < closure.reopening;

// The pages are rendered at build time, so the date of the build decides what is
// in the HTML, and the browser then removes a notice that has expired since
export function useClosure() {
  const [announced, setAnnounced] = useState(isAnnounced(__BUILD_DATE__));
  useEffect(() => setAnnounced(isAnnounced(today())), []);
  return announced ? closure : null;
}

export function formatDate(date, lang) {
  const text = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(date));
  // French writes "1er", which Intl doesn't
  return lang === 'fr' ? text.replace(/^1 /, '1er ') : text;
}

// The closure for search engines: https://schema.org/OpeningHoursSpecification
export function getClosureSchema() {
  if (!isAnnounced(__BUILD_DATE__)) return {};

  const lastDay = new Date(closure.reopening);
  lastDay.setUTCDate(lastDay.getUTCDate() - 1);

  return {
    specialOpeningHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      opens: '00:00',
      closes: '00:00',
      validFrom: closure.from,
      validThrough: lastDay.toISOString().slice(0, 10),
    },
  };
}
