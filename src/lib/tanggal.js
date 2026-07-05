const TANGGAL_FORMAT = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/**
 * Formats an ISO date string (YYYY-MM-DD) as an Indonesian long date,
 * e.g. "2026-07-01" → "1 Juli 2026". Runs at build time only.
 * Returns the input unchanged if it is not a valid date.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatTanggal(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return TANGGAL_FORMAT.format(date);
}
