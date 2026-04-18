// Simple table sorting functionality
document.addEventListener('DOMContentLoaded', function() {
  const tables = document.querySelectorAll('table.sortable');

  tables.forEach(function(table) {
    const headers = table.querySelectorAll('th');
    let defaultSortHeader = null;
    let defaultSortIndex = 0;
    let defaultSortDir = 'asc';

    headers.forEach(function(header, index) {
      header.style.cursor = 'pointer';
      header.setAttribute('title', 'Click to sort');
      header.innerHTML += ' <span class="sort-indicator"></span>';

      header.addEventListener('click', function() {
        sortTable(table, index, header);
      });

      // Check for default sort
      if (header.hasAttribute('data-sort-default')) {
        defaultSortHeader = header;
        defaultSortIndex = index;
        defaultSortDir = header.getAttribute('data-sort-default') || 'asc';
      }
    });

    // Apply default sort if specified
    if (defaultSortHeader) {
      // Set initial state opposite so first sort goes to desired direction
      defaultSortHeader.setAttribute('data-sort-dir', defaultSortDir === 'desc' ? 'asc' : 'desc');
      sortTable(table, defaultSortIndex, defaultSortHeader);
    }
  });

  function sortTable(table, columnIndex, clickedHeader) {
    const tbody = table.querySelector('tbody') || table;
    const rows = Array.from(tbody.querySelectorAll('tr')).filter(row => row.querySelector('td'));
    const headers = table.querySelectorAll('th');

    // Determine sort direction
    const currentDir = clickedHeader.getAttribute('data-sort-dir') || 'none';
    const newDir = currentDir === 'asc' ? 'desc' : 'asc';

    // Reset all headers
    headers.forEach(function(h) {
      h.setAttribute('data-sort-dir', 'none');
      h.querySelector('.sort-indicator').textContent = '';
    });

    // Set current header
    clickedHeader.setAttribute('data-sort-dir', newDir);
    clickedHeader.querySelector('.sort-indicator').textContent = newDir === 'asc' ? ' \u25B2' : ' \u25BC';

    // Sort rows
    rows.sort(function(a, b) {
      const cellA = a.querySelectorAll('td')[columnIndex];
      const cellB = b.querySelectorAll('td')[columnIndex];

      if (!cellA || !cellB) return 0;

      let valA = cellA.textContent.trim();
      let valB = cellB.textContent.trim();

      // Try to parse as date (e.g., "13 March 2026")
      const dateA = parseDate(valA);
      const dateB = parseDate(valB);

      if (dateA && dateB) {
        return newDir === 'asc' ? dateA - dateB : dateB - dateA;
      }

      // Try to parse as number (e.g., "180 minutes")
      const numA = parseInt(valA);
      const numB = parseInt(valB);

      if (!isNaN(numA) && !isNaN(numB)) {
        return newDir === 'asc' ? numA - numB : numB - numA;
      }

      // Fall back to string comparison
      return newDir === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });

    // Re-append sorted rows
    rows.forEach(function(row) {
      tbody.appendChild(row);
    });
  }

  function parseDate(str) {
    const months = {
      'january': 0, 'february': 1, 'march': 2, 'april': 3,
      'may': 4, 'june': 5, 'july': 6, 'august': 7,
      'september': 8, 'october': 9, 'november': 10, 'december': 11
    };

    const match = str.match(/(\d{1,2})\s+(\w+)\s+(\d{4})/);
    if (match) {
      const day = parseInt(match[1]);
      const month = months[match[2].toLowerCase()];
      const year = parseInt(match[3]);
      if (month !== undefined) {
        return new Date(year, month, day);
      }
    }
    return null;
  }
});
