import { formatTanggal } from './tanggal';

describe('formatTanggal', () => {
  it('formats an ISO date as an Indonesian long date', () => {
    expect(formatTanggal('2026-07-01')).toBe('1 Juli 2026');
  });

  it('formats single-digit days without a leading zero', () => {
    expect(formatTanggal('2026-01-05')).toBe('5 Januari 2026');
  });

  it('returns the input unchanged when the date is invalid', () => {
    expect(formatTanggal('bukan-tanggal')).toBe('bukan-tanggal');
  });
});
