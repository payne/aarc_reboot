(async function () {
  const container = document.getElementById("next-meeting");
  if (!container) return;

  // Detect base path for GitHub Pages vs root deployment
  const basePath = window.location.pathname.startsWith("/aarc_reboot/") ? "/aarc_reboot" : "";

  let meetings;
  try {
    const res = await fetch(basePath + "/_data/meetings.json");
    meetings = await res.json();
  } catch (e) {
    // Leave the server-rendered fallback in place
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sorted = meetings
    .map((m) => ({ ...m, _date: new Date(m.date) }))
    .sort((a, b) => a._date - b._date);

  const next = sorted.find((m) => m._date >= today) ?? sorted[sorted.length - 1];
  if (!next) return;

  const dateDisplay = next._date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const topicHTML =
    next.topic
      ? `<p><strong>Topic:</strong> ${next.topic}${
          next.presenter ? ` — <strong>Presenter:</strong> ${next.presenter}` : ""
        }</p>`
      : "";

  container.innerHTML = `
    <h3>Next AARC Meeting: ${dateDisplay}</h3>
    ${topicHTML}
    <ul style="margin: 0; padding-left: 1.5em;">
      <li style="margin: 0; padding: 0;"><strong>Doors open:</strong> ${next.doors}</li>
      <li style="margin: 0; padding: 0;"><strong>Sean AD0QG says "Hopefully, the presentation can begin at "</strong> ${next.time}</li>
      <li style="margin: 0; padding: 0;"><strong>Location:</strong> ${next.location}</li>
    </ul>`;
})();
