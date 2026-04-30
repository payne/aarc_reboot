(async function () {
  const upcomingEl = document.getElementById("upcoming-meetings-table");
  const pastEl = document.getElementById("past-meetings-table");
  if (!upcomingEl && !pastEl) return;

  // Detect base path for GitHub Pages vs root deployment
  const basePath = window.location.pathname.startsWith("/aarc_reboot/") ? "/aarc_reboot" : "";

  let meetings;
  try {
    const res = await fetch(basePath + "/_data/meetings.json");
    meetings = await res.json();
  } catch (e) {
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sorted = meetings
    .map((m) => ({ ...m, _date: new Date(m.date) }))
    .sort((a, b) => a._date - b._date);

  const upcoming = sorted.filter((m) => m._date >= today);
  const past = sorted.filter((m) => m._date < today).reverse(); // most recent first

  function dateDisplay(d) {
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  }

  function buildTable(meetings, container) {
    if (meetings.length === 0) {
      container.innerHTML = "<p><em>None yet.</em></p>";
      return;
    }

    const rows = meetings
      .map(
        (m) => `
      <tr>
        <td>${dateDisplay(m._date)}</td>
        <td>${m.topic || ""}</td>
        <td>${m.presenter || ""}</td>
        <td>${m.time}</td>
        <td>${m.location}</td>
      </tr>`
      )
      .join("");

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Topic</th>
            <th>Presenter</th>
            <th>Time</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  if (upcomingEl) buildTable(upcoming, upcomingEl);
  if (pastEl) buildTable(past, pastEl);
})();
