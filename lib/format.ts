// The server runs in UTC, so always say which time zone to show.​
const day = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",​
    day: "numeric",​
    month: "short",​
    timeZone: "Europe/London",​
});
const time = new Intl.DateTimeFormat("en-GB", {​
    hour: "2-digit",​
    minute: "2-digit",​
    timeZone: "Europe/London",​
});

// formatSlot(start, end) gives "Mon 11 Jan, 09:00–12:00"​
export function formatSlot(start: Date, end: Date) {​
      return `${day.format(start)}, ${time.format(start)}–${time.format(end)}`;​
}