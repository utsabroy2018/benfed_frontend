// Sorts API records by created_at (YYYY-MM-DD), newest first; same date -> higher id first.
export const sortNewestFirst = (list) =>
  [...(list || [])].sort(
    (a, b) =>
      (b?.created_at || '').localeCompare(a?.created_at || '') ||
      (b?.id || 0) - (a?.id || 0)
  );
