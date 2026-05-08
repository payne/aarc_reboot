---
layout: base.njk
title: Calendar
permalink: /calendar/
---

{% include "events.njk" %}

{% include "next_meeting.njk" %}


## Upcoming in Person Ham Exams

* 5/9/2026  1pm  at Salvation Army Emergency Disaster Services Building
* 8/8/2026  1pm at Salvation Army Emergency Disaster Services Building
* 11/14/2026  at Salvation Army Emergency Disaster Services Building

[Salvation Army Emergency Disaster Services Building is at 
10629 Burt Circle in Omaha](https://maps.app.goo.gl/rfZNdUj5XjJnj9pd7).   There are two Salvation Army buildings.   The Emergency Disaster Services (EDS) building is the second one on the right after you turn east off of 108th Street.   It is the one story building with the  antennas on the roof. 

<a href='https://www.arrl.org/find-an-amateur-radio-license-exam-session'>Find an Amateur Radio License Exam in Your Area</a>


[What to bring is described in a club wiki page](https://aksarbenarc.groups.io/g/main/wiki/41229/232975) and [here is a public facing copy made on 2026 Feb 06.](/bring)


<script src="/js/calendar.js"></script>

## Events Calendar

Stay up-to-date with all club activities, contests, and area events. Mark your calendars!

### Upcoming Events (Next 60 Days)

<div id="upcoming-events">
  <p class="loading">Loading events...</p>
</div>

---

### Monthly Calendar View

<div id="monthly-calendar">
  <p class="loading">Loading calendar...</p>
</div>

---

### Club Organizers

For questions about events or club activities, feel free to contact any of our officers:

- **{{ organizers.president.job }}**: {{ organizers.president.name }}, [{{ organizers.president.callsign }}](https://qrz.com/db/{{ organizers.president.callsign | downcase }})
- **{{ organizers.vicePresident.job }}**: {{ organizers.vicePresident.name }}, [{{ organizers.vicePresident.callsign }}](https://qrz.com/db/{{ organizers.vicePresident.callsign | downcase }})
- **{{ organizers.secretary.job }}**: {{ organizers.secretary.name }}, [{{ organizers.secretary.callsign }}](https://qrz.com/db/{{ organizers.secretary.callsign | downcase }})
- **{{ organizers.treasurer.job }}**: {{ organizers.treasurer.name }}, [{{ organizers.treasurer.callsign }}](https://qrz.com/db/{{ organizers.treasurer.callsign | downcase }})

---

*Stay active and we'll see you at the next event!*

