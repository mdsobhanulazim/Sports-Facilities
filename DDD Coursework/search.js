//Search Logic And Script
// Show the main image/text sections
function showMainSections() {
  ["indoor", "outdoor"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = "";
  });
}

// Hide the main image/text sections
function hideMainSections() {
  ["indoor", "outdoor"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

// Main search + render function
function filterTable() {
  const input = document.getElementById("searchInput");
  const filter = input.value.trim().toLowerCase();
  const resultsContainer = document.getElementById("resultsContainer");

  if (!resultsContainer) return;

  // Clear previous results
  resultsContainer.innerHTML = "";

  // If search box is empty: show main sections again and hide results box
  if (!filter) {
    showMainSections();
    resultsContainer.style.display = "none";   // 🔹 hide the grey box
    return;
  }

  // We have a keyword: hide the main sections
  hideMainSections();

  // 🔹 make sure results area is visible now
  resultsContainer.style.display = "block";

  if (!Array.isArray(facilitiesData)) {
    resultsContainer.innerHTML = '<p class="no-results">No data loaded</p>';
    return;
  }

  // ... (keep the rest of your matching + table-building code exactly as it is)


  // We have a keyword: hide the main sections
  hideMainSections();

  if (!Array.isArray(facilitiesData)) {
    resultsContainer.innerHTML = '<p class="no-results">No data loaded</p>';
    return;
  }

  // Match on NAME or FACILITIES or Area (sports name / type / area)
  const matches = facilitiesData.filter((row) => {
    const name = row.NAME ? row.NAME.toLowerCase() : "";
    const facilities = row.FACILITIES ? row.FACILITIES.toLowerCase() : "";
    const address = row.ADDRESS ? row.ADDRESS.toLowerCase() : "";
    return name.includes(filter) || facilities.includes(filter) || address.includes(filter);
  });

  if (matches.length === 0) {
    resultsContainer.innerHTML = '<p class="no-results">No match</p>';
    return;
  }

  // Escape HTML helper
  const esc = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  let html = '<table id="resultTable">';
  html += "<thead><tr>";
  html += "<th>NAME</th>";
  html += "<th>FACILITIES</th>";
  html += "<th>ADDRESS</th>";
  html += "<th>TELEPHONE</th>";
  html += "<th>EMAIL</th>";
  html += "<th>WEBSITE</th>";
  html += "</tr></thead><tbody>";

  matches.forEach((row) => {
    html += "<tr>";
    html += "<td>" + esc(row.NAME) + "</td>";
    html += "<td>" + esc(row.FACILITIES) + "</td>";
    html += "<td>" + esc(row.ADDRESS) + "</td>";
    html += "<td>" + esc(row.TELEPHONE) + "</td>";

    // Email link
    html += "<td>";
    if (row.EMAIL) {
      html += '<a href="mailto:' + esc(row.EMAIL) + '">' + esc(row.EMAIL) + "</a>";
    }
    html += "</td>";

    // Website link
    html += "<td>";
    if (row.WEBSITE) {
      html +=
        '<a href="' +
        esc(row.WEBSITE) +
        '" target="_blank" rel="noopener noreferrer">Link</a>';
    }
    html += "</td>";

    html += "</tr>";
  });

  html += "</tbody></table>";
  resultsContainer.innerHTML = html;
}
