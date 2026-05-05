---
layout: base.njk
title: About Us
permalink: /about/
---

### Email contact for this site is <a href="mailto:Matt.N3PAY@gmail.com">Matt.N3PAY@gmail.com</a>

### Club Board

**{{ organizers.president.job }}**: {{ organizers.president.name }}, [{{ organizers.president.callsign }}](https://qrz.com/db/{{ organizers.president.callsign | downcase }})

Two rules unique to Sean AD0QG's presidency:
1. "Only the President can schedule meetings, including location, and method."
2. "Only the President can set the agenda for ANY meeting."

**{{ organizers.vicePresident.job }}**: {{ organizers.vicePresident.name }}, [{{ organizers.vicePresident.callsign }}](https://qrz.com/db/{{ organizers.vicePresident.callsign | downcase }})

**{{ organizers.secretary.job }}**: {{ organizers.secretary.name }}, [{{ organizers.secretary.callsign }}](https://qrz.com/db/{{ organizers.secretary.callsign | downcase }})

**{{ organizers.treasurer.job }}**: {{ organizers.treasurer.name }}, [{{ organizers.treasurer.callsign }}](https://qrz.com/db/{{ organizers.treasurer.callsign | downcase }})

### Board Members

{% for member in organizers.boardMembers %}
**{{ member.name }}**, [{{ member.callsign }}](https://qrz.com/db/{{ member.callsign | downcase }})
*{{ member.job }}*
{% endfor %}

### Club Committees -- Appointed by the president, [{{ organizers.president.callsign }}](https://qrz.com/db/{{ organizers.president.callsign | downcase }})

| Committee | Members |
|-----------|---------|
{% for c in committees.clubCommittees %}| {{ c.name }} | {% if c.note %}*{{ c.note }}*{% endif %}{% for m in c.members %}{% if forloop.first == false %}, {% endif %}{{ m.name }} [{{ m.callsign }}](https://qrz.com/db/{{ m.callsign | downcase }}){% endfor %} |
{% endfor %}

### Repeater Committee

| Role | Name | Call Sign |
|------|------|-----------|
{% for m in committees.repeaterCommittee %}| {{ m.role }} | {{ m.name }} | [{{ m.callsign }}](https://qrz.com/db/{{ m.callsign | downcase }}) |
{% endfor %}


### Club Bylaws

<ul>
<li>
AARC goverening document is
<a href="/assets/AARC_Bylaws_2012_Restored.pdf" target="_blank" rel="noopener noreferrer">AARC_Bylaws_2012_Restored.pdf</a>
  <ul>The older and incomplete version of this document is: <a href="/assets/2013_AARC_ByLaws.pdf" target="_blank" rel="noopener noreferrer">2013_AARC_ByLaws.pdf</a>
  <li>Summary: <a href="/assets/AARC_Bylaws_2012_Restored.pdf" target="_blank" rel="noopener noreferrer">AARC_Bylaws_2012_Restored.pdf</a> was voted upon and passed, but a few parts were lost.  Thankfully, ham hums newsletters remember and 
<a href="https://aksarbenarc.groups.io/g/board/topic/bylaws_research/119043594">N0TRK reconstructed things</a>.  Thanks Mary!</li>
  </ul>
<li>
<a href="https://claude.ai/share/cb2459f8-817d-492a-813d-fd458adcc5a6">Claude.ai answers "what must happen at the monthly meetings?"</a>
</li>
</ul>

### Site's Source Code

[GitHub.com/payne/aarc_reboot](https://github.com/payne/aarc_reboot) has the source code for this site.  Pull requests are welcome.

