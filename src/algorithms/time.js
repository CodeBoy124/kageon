export function timeSince(timestamp) {
  const today_datestamp = Math.floor(
    new Date().getTime() / 1000 / 60 / 60 / 24,
  );
  const days_since_last_confession = today_datestamp - timestamp;
  if (days_since_last_confession < 7) return days_since_last_confession + "d";
  const weeks_since_last_confession = Math.floor(
    days_since_last_confession / 7,
  );
  if (weeks_since_last_confession < 52 / 12)
    return weeks_since_last_confession + "w";
  const months_since_last_confession = Math.floor(
    days_since_last_confession / (365 / 12),
  );
  if (months_since_last_confession < 12)
    return months_since_last_confession + "m";
  const years_since_last_confession = Math.floor(
    days_since_last_confession / 365,
  );
  if (years_since_last_confession < 100)
    return years_since_last_confession + "y";
  const centuries_since_last_confession = Math.floor(
    days_since_last_confession / 365 / 100,
  );
  return centuries_since_last_confession + "c";
}
