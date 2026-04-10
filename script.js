const invitationDetails = {
  brideName: "S. ஆசியான் திஷ்ஷாத்",
  groomName: "P. ஹபீப் ரகுமான்",
  venueName: "Nikah Ceremony",
  venueAddress: "Masjithur Rahman Jummah Mosque, Tenkasi, Tamil Nadu 627812",
  lunchVenueAddress: "Masjid Mubarak Ifdhar Hall, X84F+H5Q, Sornapuram Street, Tenkasi, Tamil Nadu 627814",
  mapQuery: "8.961493173204742,77.31978047276284",
  startTime: "2026-05-24T10:30:00+05:30",
  endTime: "2026-05-24T11:30:00+05:30",
  description:
    "Join us for the nikah ceremony and wedding lunch. Your presence and duas will make the day more special.",
};

const countdownFields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

const venueName = document.getElementById("venueName");
const venueAddress = document.getElementById("venueAddress");
const lunchAddress = document.getElementById("lunchAddress");
const downloadCalendar = document.getElementById("downloadCalendar");
const googleCalendar = document.getElementById("googleCalendar");
const openMaps = document.getElementById("openMaps");
const openMapsSecondary = document.getElementById("openMapsSecondary");
const copyAddress = document.getElementById("copyAddress");
const mapEmbed = document.getElementById("mapEmbed");

const eventTitle = `${invitationDetails.groomName} & ${invitationDetails.brideName} - Nikah`;
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invitationDetails.mapQuery)}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(invitationDetails.mapQuery)}&z=17&output=embed`;

venueName.textContent = invitationDetails.venueName;
venueAddress.textContent = invitationDetails.venueAddress;
lunchAddress.textContent = invitationDetails.lunchVenueAddress;
openMaps.href = mapUrl;
openMapsSecondary.href = mapUrl;
mapEmbed.src = mapEmbedUrl;

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const eventStart = new Date(invitationDetails.startTime);
  const diff = eventStart.getTime() - now.getTime();

  if (diff <= 0) {
    countdownFields.days.textContent = "00";
    countdownFields.hours.textContent = "00";
    countdownFields.minutes.textContent = "00";
    countdownFields.seconds.textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  countdownFields.days.textContent = pad(days);
  countdownFields.hours.textContent = pad(hours);
  countdownFields.minutes.textContent = pad(minutes);
  countdownFields.seconds.textContent = pad(seconds);
}

function formatCalendarDate(value) {
  return new Date(value).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: eventTitle,
    dates: `${formatCalendarDate(invitationDetails.startTime)}/${formatCalendarDate(invitationDetails.endTime)}`,
    details: invitationDetails.description,
    location: `${invitationDetails.venueName}, ${invitationDetails.venueAddress}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildICSFile() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nikah Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@nikah-invitation`,
    `DTSTAMP:${formatCalendarDate(new Date().toISOString())}`,
    `DTSTART:${formatCalendarDate(invitationDetails.startTime)}`,
    `DTEND:${formatCalendarDate(invitationDetails.endTime)}`,
    `SUMMARY:${eventTitle}`,
    `DESCRIPTION:${invitationDetails.description}`,
    `LOCATION:${invitationDetails.venueName}, ${invitationDetails.venueAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
}

downloadCalendar.addEventListener("click", () => {
  const calendarBlob = buildICSFile();
  const downloadLink = document.createElement("a");
  const url = URL.createObjectURL(calendarBlob);

  downloadLink.href = url;
  downloadLink.download = "nikah-invitation.ics";
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  URL.revokeObjectURL(url);
});

googleCalendar.href = buildGoogleCalendarUrl();
googleCalendar.target = "_blank";
googleCalendar.rel = "noreferrer";
openMaps.target = "_blank";
openMaps.rel = "noreferrer";
openMapsSecondary.target = "_blank";
openMapsSecondary.rel = "noreferrer";

copyAddress.addEventListener("click", async () => {
  const address = `${invitationDetails.venueName}, ${invitationDetails.venueAddress}`;

  try {
    await navigator.clipboard.writeText(address);
    copyAddress.textContent = "Address Copied";
    window.setTimeout(() => {
      copyAddress.textContent = "Copy Address";
    }, 1800);
  } catch {
    copyAddress.textContent = "Copy Failed";
    window.setTimeout(() => {
      copyAddress.textContent = "Copy Address";
    }, 1800);
  }
});

updateCountdown();
window.setInterval(updateCountdown, 1000);

/* ─── Particle Animation System ─────────────────── */
(function initParticles() {
  const layer = document.createElement("div");
  layer.className = "particle-layer";
  document.body.insertBefore(layer, document.body.firstChild);

  const GROUPS = [
    { cls: "particle-star", chars: ["✦", "✧", "★", "✴", "⋆", "✫"] },
    { cls: "particle-hot",  chars: ["✸", "✹", "✺", "❋", "✾", "✻"] },
    { cls: "particle-dot",  chars: [""]  },
    { cls: "particle-flower", chars: ["🌸", "🌺", "🌻", "🌷", "🌹", "🌼"] },
    { cls: "particle-heart", chars: ["❤️", "💖", "💕", "💗", "💓", "💘"] },
  ];

  function spawnParticle() {
    const group = GROUPS[Math.floor(Math.random() * GROUPS.length)];
    const el = document.createElement("span");
    const char = group.chars[Math.floor(Math.random() * group.chars.length)];
    if (char) el.textContent = char;
    el.className = "particle " + group.cls;

    const isDot = group.cls === "particle-dot";
    const size  = isDot ? (3 + Math.random() * 5) : (8 + Math.random() * 15);
    const left  = Math.random() * 100;
    const dur   = 6 + Math.random() * 8;
    const pop   = 0.28 + Math.random() * 0.48;
    const sa    = (Math.random() - 0.5) * 28;
    const sb    = (Math.random() - 0.5) * 28;

    el.style.cssText =
      "left:" + left + "%;" +
      "font-size:" + size + "px;" +
      "animation-duration:" + dur + "s;" +
      "--pop:" + pop + ";" +
      "--sa:" + sa + "px;" +
      "--sb:" + sb + "px;";

    layer.appendChild(el);
    el.addEventListener("animationend", function () { el.remove(); }, { once: true });
  }

  for (let i = 0; i < 32; i++) {
    window.setTimeout(spawnParticle, i * 160);
  }
  window.setInterval(spawnParticle, 360);
})();
