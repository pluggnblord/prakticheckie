const library = new Library({ books, users, loans });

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

const auth = document.getElementById("auth");
const login = document.getElementById("login");
const loginForm = document.getElementById("login-form");
const addForm = document.getElementById("add-form");
const myList = document.getElementById("my-list");
const historyList = document.getElementById("history");

function renderMyBooks() {
  myList.replaceChildren();
  historyList.replaceChildren();
  if (!library.currentUser) return;
  const userId = library.currentUser.id;

  for (const loan of library.getActiveLoans(userId)) {
    const book = library.books.find(book => book.id === loan.bookId);
    const li = document.createElement("li");
    li.dataset.bookId = book.id;
    li.textContent = book.title + " — взята " + loan.takenAt + " ";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "return";
    button.textContent = "Вернуть";
    li.append(button);
    myList.append(li);
  }

  for (const loan of library.getHistory(userId)) {
    const book = library.books.find(book => book.id === loan.bookId);
    const li = document.createElement("li");
    li.dataset.loanId = loan.id;
    li.textContent = book.title + " — возвращена " + loan.returnedAt + " ";
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Оценка книги «" + book.title + "»");
    select.add(new Option("Без оценки", ""));
    select.options[0].disabled = true;
    for (let n = 1; n <= 5; n++) {
      select.add(new Option("★".repeat(n) + "☆".repeat(5 - n), n));
    }
    select.value = loan.rating === null ? "" : String(loan.rating);
    li.append(select);
    historyList.append(li);
  }
}

function refresh() {
  renderCatalog(library.find(state));
  renderMyBooks();
}

function showMessage(text, isError = false) {
  const box = document.getElementById("message");
  box.classList.toggle("error", isError);
  box.textContent = text;
}

function act(action, message) {
  try {
    action();
    refresh();
    showMessage(message);
  } catch (error) {
    showMessage(error.message, true);
  }
}

function renderAuth() {
  const user = library.currentUser;
  auth.textContent = user ? "Здравствуйте, " + user.name + "! " : "Гость. ";
  const button = document.createElement("button");
  button.type = "button";
  button.id = user ? "logout-btn" : "login-btn";
  button.textContent = user ? "Выйти" : "Войти";
  auth.append(button);
  login.classList.add("hidden");
  document.getElementById("login-error").textContent = "";
}

auth.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "logout-btn") {
    library.logout();
    renderAuth();
    refresh();
    showMessage("Вы вышли");
  } else {
    const hidden = login.classList.toggle("hidden");
    button.textContent = hidden ? "Войти" : "Закрыть";
    if (!hidden) loginForm.elements.login.focus();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !login.classList.contains("hidden")) {
    renderAuth();
    document.getElementById("login-btn").focus();
  }
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(loginForm);
  try {
    library.login(data.get("login").trim(), data.get("password"));
    loginForm.reset();
    renderAuth();
    refresh();
    showMessage("Вход выполнен");
  } catch (error) {
    document.getElementById("login-error").textContent = error.message;
  }
});

addForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(addForm));
  data.available = addForm.elements.available.checked;
  try {
    library.addBook(data);
    addForm.reset();
    refresh();
    showMessage("Книга добавлена");
  } catch (error) {
    document.getElementById("add-error").textContent = error.message;
  }
});
addForm.addEventListener("reset", () => {
  document.getElementById("add-error").textContent = "";
});

search.elements.q.addEventListener("input", () => {
  state.query = search.elements.q.value;
  refresh();
});
search.elements.genre.addEventListener("change", () => {
  state.genre = search.elements.genre.value;
  refresh();
});
search.addEventListener("submit", event => event.preventDefault());

document.querySelector("#books thead").addEventListener("click", event => {
  const header = event.target.closest("th[data-sort]");
  if (!header) return;
  const key = header.dataset.sort;
  state.sortDir = state.sortKey === key ? -state.sortDir : 1;
  state.sortKey = key;
  refresh();
});

document.querySelector("#books tbody").addEventListener("click", event => {
  const button = event.target.closest("button.take");
  if (!button) return;
  const bookId = Number(button.closest("tr").dataset.id);
  act(() => library.takeBook(bookId), "Книга выдана");
});
myList.addEventListener("click", event => {
  const button = event.target.closest("button.return");
  if (!button) return;
  const bookId = Number(button.closest("li").dataset.bookId);
  act(() => library.returnBook(bookId), "Книга возвращена");
});
historyList.addEventListener("change", event => {
  if (!event.target.matches("select")) return;
  const loanId = Number(event.target.closest("li").dataset.loanId);
  act(() => library.rateLoan(loanId, Number(event.target.value)), "Оценка сохранена");
});

renderAuth();
refresh();
