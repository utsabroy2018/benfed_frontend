const NEW_NOTICE_DAYS = 30;

// true when created_at (YYYY-MM-DD) is within the last 30 days
export const isNewNotice = (date) => {
  if (!date) return false;
  const [year, month, day] = date.slice(0, 10).split('-').map(Number);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return (today - Date.UTC(year, month - 1, day)) / 86400000 <= NEW_NOTICE_DAYS;
};
