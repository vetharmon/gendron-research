// Mobile card tables: copy each prose table's header row onto its cells
// as data-labels, then flag the table for the card layout in style.css.
(function () {
  document.querySelectorAll(".prose table").forEach(function (table) {
    var heads = [];
    table.querySelectorAll("thead th").forEach(function (th) {
      heads.push(th.textContent.trim());
    });
    if (!heads.length) return;
    table.querySelectorAll("tbody tr").forEach(function (row) {
      row.querySelectorAll("td").forEach(function (cell, i) {
        if (heads[i]) cell.setAttribute("data-label", heads[i]);
      });
    });
    table.classList.add("cards");
  });
})();
