/** 날짜 → 2026.06 (해석할 수 없으면 원문 그대로) */
export const formatYearMonth = (dateString?: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`;
};
