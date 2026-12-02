// 2.1
{
  document.querySelector("h1").textContent = "Библиотека колледжа";
  document.getElementById("year").textContent = new Date().getFullYear();

  const auth = document.getElementById("auth");
  const link = ' <a href="#">Выйти</a>';
  auth.textContent = "Здравствуйте, Анна!";
  auth.insertAdjacentHTML("beforeend", link);
  console.log(auth.textContent);

  const name = "<b>Анна</b>";
  auth.textContent = "Здравствуйте, " + name + "!";
  auth.insertAdjacentHTML("beforeend", link);
  console.log("Через textContent:", auth.textContent);

  auth.innerHTML = "Здравствуйте, " + name + "!";
  auth.insertAdjacentHTML("beforeend", link);
  console.log("Через innerHTML:", auth.innerHTML);
  // textContent показывает <b> как текст а innerHTML делает имя жирным
}

// 2.2
{
  for (const header of document.querySelectorAll("th[data-sort]")) {
    console.log(header.dataset.sort);
  }
  for (const button of document.querySelectorAll(".take")) {
    button.setAttribute("title", button.disabled ? "Книга выдана" : "Взять книгу");
  }

  const row = document.querySelector('.book[data-id="6"]');
  row.dataset.available = "true";
  const button = row.querySelector(".take");
  button.disabled = false;
  button.textContent = "Взять";
  button.title = "Взять книгу";
}

// 2.3
{
  const rows = document.querySelectorAll("#books .book");
  for (const row of rows) {
    const rating = Number(row.querySelector(".rating").textContent);
    if (rating >= 4.5) {
      row.classList.add("highlight");
    }
  }

  const login = document.getElementById("login");
  login.classList.remove("hidden");
  console.log("Форма открыта:", !login.classList.contains("hidden"));
  login.classList.add("hidden");
  console.log("Подсветка первой строки:", rows[0].classList.contains("highlight"));
  console.log("Классы первой строки:", rows[0].className);

  const unavailable = document.querySelectorAll('.book[data-available="false"]');
  for (const row of unavailable) {
    row.style.opacity = "0.5";
  }
  for (const row of unavailable) {
    row.style.removeProperty("opacity");
  }
}

// 2.4
{
  const list = document.getElementById("my-list");
  function item(title) {
    const li = document.createElement("li");
    li.textContent = title;
    return li;
  }
  list.append(item("Гиперион"));
  list.prepend(item("Война и мир"));
  list.firstElementChild.after(item("Собачье сердце"));
  list.lastElementChild.remove();
  list.children[1].replaceWith(item("Солярис"));

  const body = document.querySelector("#books tbody");
  const copy = body.rows[0].cloneNode(true);
  copy.dataset.id = 7;
  copy.querySelector(".title").textContent = "Копия";
  body.append(copy);
}

// 2.5
function createRow(book) {
  const row = document.createElement("tr");
  row.className = "book";
  row.dataset.id = book.id;
  row.dataset.genre = book.genre;
  row.dataset.available = book.available;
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
  button.disabled = !book.available;
  button.textContent = book.available ? "Взять" : "Выдана";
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

{
  const body = document.querySelector("#books tbody");
  renderCatalog(books);
  console.log("Всего строк:", body.rows.length);
  renderCatalog(books.filter(book => book.available));
  console.log("Доступных:", body.rows.length);
  renderCatalog(books.filter(book => book.genre === "Роман"));
  console.log("Романов:", body.rows.length);
  renderCatalog([...books].sort((a, b) => b.year - a.year));
  console.log("Самая новая:", body.rows[0].cells[0].textContent);
  renderCatalog([]);
  console.log("После очистки:", body.rows.length);
  renderCatalog([{ ...books[0], title: "<i>Тест</i>" }]);
  console.log("Название:", body.rows[0].cells[0].textContent);
}

// 2.6
function renderMyBooks(userId) {
  const list = document.getElementById("my-list");
  list.replaceChildren();
  const active = loans.filter(loan => loan.userId === userId && loan.returnedAt === null);
  for (const loan of active) {
    const book = books.find(book => book.id === loan.bookId);
    const li = document.createElement("li");
    li.dataset.bookId = book.id;
    li.textContent = book.title + " — взята " + loan.takenAt;
    list.append(li);
  }
}

{
  const list = document.getElementById("my-list");
  renderMyBooks(1);
  console.log("У Анны:", Array.from(list.children, li => li.textContent));
  renderMyBooks(2);
  console.log("У Бориса:", Array.from(list.children, li => li.textContent));
  renderMyBooks(99);
  console.log("У пользователя 99:", list.children.length);
}
