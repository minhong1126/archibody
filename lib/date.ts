/** Sanity datetime(UTC) → 한국 시간 날짜 YYYY-MM-DD */
export const toKstDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Seoul',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(iso))
    : '';

/** 2026-06-13 → 2026.06.13 */
export const formatDot = (date?: string) => date?.replaceAll('-', '.') ?? '';

/** 날짜 → 2026.06 (해석할 수 없으면 원문 그대로) */
export const formatYearMonth = (dateString?: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`;
};

/**
  첫 회차 ~ 마지막 회차 날짜
  - 같은 날: 2026.02.08
  - 같은 해: 2025.10.19-10.20
  - 해가 다름: 2025.12.31-2026.01.01
*/
export const toDateRange = (firstIso?: string, lastIso?: string) => {
  const first = toKstDate(firstIso);
  const last = toKstDate(lastIso);
  if (!first) return '';
  if (!last || last === first) return formatDot(first);
  return last.slice(0, 4) === first.slice(0, 4)
    ? `${formatDot(first)}-${formatDot(last.slice(5))}`
    : `${formatDot(first)}-${formatDot(last)}`;
};
