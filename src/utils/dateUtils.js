export function formatTimeAgo(date) {
  if (!date) return "";
  const now = new Date();
  const past = date instanceof Date ? date : date.toDate();
  const diffMs = now - past;
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return diffMins + " min ago";
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return diffHours + " hr " + (diffMins % 60) + " min ago";
  const diffDays = Math.floor(diffHours / 24);
  return diffDays + " day(s) ago";
}

export function formatDateTime(date) {
  if (!date) return "";
  const d = date instanceof Date ? date : date.toDate();
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
