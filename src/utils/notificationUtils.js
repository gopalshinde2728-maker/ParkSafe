export function requestNotificationPermission() {
  if (!("Notification" in window)) return;
  if (Notification.permission === "default") {
    Notification.requestPermission();
  }
}

export function scheduleParkingReminder(minutes, message) {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;

  const ms = minutes * 60 * 1000;
  setTimeout(() => {
    new Notification("ParkSafe Reminder", {
      body: message,
      icon: "/favicon.svg",
    });
  }, ms);
}
