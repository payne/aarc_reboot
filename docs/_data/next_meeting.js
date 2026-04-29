const meetings = require("./meetings.json");

module.exports = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Sort ascending by date
  const sorted = meetings
    .map((m) => ({ ...m, _date: new Date(m.date) }))
    .sort((a, b) => a._date - b._date);

  // Pick the first meeting that hasn't passed yet; fall back to the last one
  const next = sorted.find((m) => m._date >= today) ?? sorted[sorted.length - 1];

  const { _date, date: _isoDate, ...rest } = next;

  return {
    ...rest,
    date: _date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }),
  };
};
