// 3.1
{
  const body = document.querySelector("#books tbody");
  body.prepend(body.lastElementChild);
  console.log("После переноса:", body.rows[0].cells[0].textContent);

  const rows = Array.from(body.rows);
  rows.sort((a, b) => a.cells[0].textContent.localeCompare(b.cells[0].textContent, "ru"));
  for (const row of rows) {
    body.append(row);
  }

  const template = document.createElement("template");
  template.innerHTML = '<li><span class="title"></span></li>';
  for (const title of ["Гиперион", "Собачье сердце"]) {
    const copy = template.content.cloneNode(true);
    copy.querySelector(".title").textContent = title;
    document.getElementById("my-list").append(copy);
  }
}

// 3.2
{
  const button = document.getElementById("login-btn");
  const login = document.getElementById("login");
  button.addEventListener("click", () => {
    login.classList.toggle("hidden");
    button.textContent = login.classList.contains("hidden") ? "Войти" : "Закрыть";
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      login.classList.add("hidden");
      button.textContent = "Войти";
    }
  });

  const heading = document.querySelector("h1");
  function firstClick() { console.log("Первый обработчик заголовка"); }
  function secondClick() { console.log("Второй обработчик заголовка"); }
  heading.addEventListener("click", firstClick);
  heading.addEventListener("click", secondClick);
  heading.removeEventListener("click", secondClick);

  document.addEventListener("click", event => {
    console.log(event.type, event.target.tagName, event.clientX, event.clientY);
  });
}

// 3.3
console.log(library.find().length);
console.log(library.find({ query: "БУЛ" }).map(book => book.title));
console.log(library.find({ genre: "Повесть" }).length);
console.log(library.find({ query: "гипер", genre: "Роман" }).length);
console.log(library.find({ sortKey: "title" }).map(book => book.title));
console.log(library.find({ sortKey: "year", sortDir: -1 })[0].title);
console.log(library.books[0].title);
