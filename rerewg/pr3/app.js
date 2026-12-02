const library = new Library({ books, users, loans });
library.currentUser = users[0];

const state = { query: "", genre: "", sortKey: "", sortDir: 1 };
const search = document.getElementById("search-form");

function createRow(book) {
  const row = document.createElement("tr");
  row.className = "book";
  row.dataset.id = book.id;
  row.dataset.genre = book.genre;
  const available = library.currentUser ? library.isAvailable(book) : book.available;
  row.dataset.available = available;
  for (const key of ["title", "author", "year", "genre", "rating"]) {
    const cell = document.createElement("td");
    cell.className = key;
    cell.textContent = book[key];
    row.append(cell);
  }

  const action = document.createElement("td");
  const button = document.createElement("button");
  button.className = "take";
  button.type = "button";
  button.disabled = !available;
  button.textContent = available ? "Взять" : "Выдана";
  button.addEventListener("click", () => take(book.id));
  action.append(button);
  row.append(action);
  return row;
}

function renderCatalog(list) {
  const body = document.querySelector("#books tbody");
  body.replaceChildren();
  for (const book of list) {
    body.append(createRow(book));
  }
}

function renderMyBooks() {
  const list = document.getElementById("my-list");
  list.replaceChildren();
  if (!library.currentUser) return;
  for (const loan of library.getActiveLoans(library.currentUser.id)) {
    const book = library.books.find(book => book.id === loan.bookId);
    const li = document.createElement("li");
    li.dataset.bookId = book.id;
    li.textContent = book.title + " — взята " + loan.takenAt;
    list.append(li);
  }
}

function refresh() {
  renderCatalog(library.find(state));
  renderMyBooks();
}

function take(bookId) {
  try {
    library.takeBook(bookId);
    refresh();
  } catch (error) {
    alert(error.message);
  }
}

search.elements.q.addEventListener("input", () => {
  state.query = search.elements.q.value;
  refresh();
});
search.elements.genre.addEventListener("change", () => {
  state.genre = search.elements.genre.value;
  refresh();
});
search.addEventListener("submit", event => event.preventDefault());

for (const header of document.querySelectorAll("#books th[data-sort]")) {
  header.addEventListener("click", () => {
    const key = header.dataset.sort;
    state.sortDir = state.sortKey === key ? -state.sortDir : 1;
    state.sortKey = key;
    refresh();
  });
}

refresh();
