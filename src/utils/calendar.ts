import { SITE_CONFIG } from '../config/siteConfig';

function nextDayYYYYMMDD(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

export function getTargetTimestampMs(): number {
  const { dateISO, startTime24h, timezoneOffset } = SITE_CONFIG.event;
  const timePart = startTime24h ? `${startTime24h}:00` : '00:00:00';
  return new Date(`${dateISO}T${timePart}${timezoneOffset}`).getTime();
}

export function getGoogleCalendarUrl(): string {
  const { brand, event, venue } = SITE_CONFIG;
  const title = `${event.title} — ${brand.name}`;
  const details = `${SITE_CONFIG.sharing.defaultMessage}\n\nVenue: ${venue.name}, ${venue.addressLine}`;
  const location = `${venue.name}, ${venue.addressLine}`;

  const ymd = event.dateISO.replace(/-/g, '');
  let datesParam: string;

  if (event.startTime24h) {
    const startHHMM = event.startTime24h.replace(':', '');
    const endHHMM = (event.endTime24h || '14:00').replace(':', '');
    datesParam = `${ymd}T${startHHMM}00/${ymd}T${endHHMM}00`;
  } else {
    // All-day event until ceremony start time is announced
    datesParam = `${ymd}/${nextDayYYYYMMDD(event.dateISO)}`;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: datesParam,
    ctz: event.timezone,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const { brand, event, venue } = SITE_CONFIG;
  const ymd = event.dateISO.replace(/-/g, '');
  const uid = `grand-inauguration-${ymd}@vertextechnologies.in`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const dateLines = event.startTime24h
    ? [
        `DTSTART;TZID=${event.timezone}:${ymd}T${event.startTime24h.replace(':', '')}00`,
        `DTEND;TZID=${event.timezone}:${ymd}T${(event.endTime24h || '14:00').replace(':', '')}00`,
      ]
    : [
        `DTSTART;VALUE=DATE:${ymd}`,
        `DTEND;VALUE=DATE:${nextDayYYYYMMDD(event.dateISO)}`,
      ];

  const description = SITE_CONFIG.sharing.defaultMessage.replace(/\n/g, '\\n');
  const location = `${venue.name}, ${venue.addressLine}`.replace(/,/g, '\\,');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vertex Technologies//Grand Inauguration Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    ...dateLines,
    `SUMMARY:${event.title} — ${brand.name}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vertex-technologies-inauguration-19-dec-2026.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
