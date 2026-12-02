// 1.6
function getBookRows() {
  return Array.from(document.querySelectorAll("#books tr.book"));
}

function getRowByBookId(id) {
  return getBookRows().find(row => row.dataset.id === String(id)) || null;
}

function getAvailableTitles() {
  const cells = document.querySelectorAll('.book[data-available="true"] .title');
  return Array.from(cells, cell => cell.textContent);
}

function findByAuthor(text) {
  const query = text.toLowerCase();
  const found = getBookRows().filter(row =>
    row.querySelector(".author").textContent.toLowerCase().includes(query)
  );
  return found.map(row => row.querySelector(".title").textContent);
}

function getRowFromButton(btn) {
  return btn.closest("tr.book");
}

function readBooks() {
  return getBookRows().map(row => ({
    id: Number(row.dataset.id),
    title: row.querySelector(".title").textContent,
    author: row.querySelector(".author").textContent,
    year: Number(row.querySelector(".year").textContent),
    genre: row.dataset.genre,
    available: row.dataset.available === "true",
    rating: Number(row.querySelector(".rating").textContent)
  }));
}
