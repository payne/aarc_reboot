---
layout: base.njk
title: Meetings
permalink: /meetings/
---

### Visitors Welcome

All meetings are open to the public. Whether you're a licensed operator, studying for your license, or just curious about amateur radio, you're welcome to attend. No reservation required!

{% include "next_meeting.njk" %}

### Upcoming Meetings

<div id="upcoming-meetings-table"><p><em>Loading…</em></p></div>

### Past Meetings

<div id="past-meetings-table"><p><em>Loading…</em></p></div>

### Special Meetings

In addition to our monthly general meetings, we also hold:
- **Board Meetings**: Last Tuesday of each month (everyone welcome)
- **VE Test Sessions**: See the [calendar](/calendar)
- **Technical Workshops**: Might be monthly (Check calendar)

For questions about meetings, contact our Secretary, {{ organizers.secretary.name }} ([{{ organizers.secretary.callsign }}](https://qrz.com/db/{{ organizers.secretary.callsign | downcase }})), at {{ organizers.secretary.email }}

<script src="/js/meetings_tables.js"></script>
