/* Build-time revision info for the footer colophon: the date and short
   hash of the commit being built. Read once per build. Falls back to the
   build date (and no hash) when git isn't available. */
import { execSync } from 'node:child_process';

function lastCommit(): { date: Date; rev: string } {
  try {
    const [iso, rev] = execSync('git log -1 --format=%cI%n%h', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .split('\n');
    const date = new Date(iso);
    if (!Number.isNaN(date.getTime())) return { date, rev };
  } catch {
    /* not a git checkout */
  }
  return { date: new Date(), rev: '' };
}

function toRoman(n: number): string {
  const table: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  for (const [value, numeral] of table) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}

const { date, rev } = lastCommit();

export const revisedISO = date.toISOString().slice(0, 10);
export const revisedLabel = date.toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
export const revision = rev;
export const yearRoman = toRoman(date.getUTCFullYear());
