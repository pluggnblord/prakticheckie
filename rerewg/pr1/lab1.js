// 1.1
{
  console.log("Адрес:", location.href);
  console.log("Файл:", location.pathname.split("/").pop());
  console.log("Язык:", navigator.language);
  console.log("Размер окна:", window.innerWidth, window.innerHeight);
  console.log("В сети:", navigator.onLine);

  const name = prompt("Как вас зовут?");
  console.log(name === null ? "Аноним" : name);

  setTimeout(() => { location.hash = "my"; }, 3000);
  setTimeout(() => { location.hash = "catalog"; }, 6000);
}

// 1.2
{
  // children считает элементы а childNodes еще и текст между тегами
  for (const selector of ["nav", "#my-list", "#my", "main"]) {
    const element = document.querySelector(selector);
    console.log(selector, element.childNodes.length, element.children.length);
  }
  const list = document.getElementById("my-list");
  console.log("Тип первого узла:", list.firstChild.nodeType);
  console.log("Тип последнего узла:", list.lastChild.nodeType);
}

// 1.3
{
  const table = document.getElementById("books");
  const body = table.tBodies[0];
  const headers = Array.from(table.tHead.rows[0].cells);
  console.log(headers.map(cell => cell.textContent));
  console.log("Автор третьей книги:", body.rows[2].cells[1].textContent);

  for (const row of body.rows) {
    console.log(row.cells[0].textContent + " — " + row.cells[2].textContent);
  }
  console.log("Последняя книга:", body.lastElementChild.cells[0].textContent);

  let row = body.firstElementChild;
  while (row) {
    console.log(row.dataset.id);
    row = row.nextElementSibling;
  }
}

// 1.4
{
  const rows = Array.from(document.querySelectorAll("#books .book"));
  function titles(selector) {
    return Array.from(document.querySelectorAll(selector), cell => cell.textContent);
  }

  console.log(1, titles("#books .title"));
  console.log(2, document.querySelectorAll('.book[data-available="true"]').length);
  console.log(3, titles('.book[data-available="false"] .title'));
  console.log(4, titles('.book[data-genre="Фантастика"] .title'));
  const bulgakov = rows.filter(row => row.querySelector(".author").textContent.includes("Булгаков"));
  console.log(5, bulgakov.map(row => row.querySelector(".title").textContent));
  console.log(6, document.querySelector("#books tbody tr:last-child"));
  console.log(7, document.querySelectorAll("#books tbody tr:nth-child(even)"));
  console.log(8, document.querySelectorAll("#books th[data-sort]"));
  console.log(9, document.querySelectorAll('a[href^="#"]'));
  console.log(10, document.querySelectorAll("#add-form [required]"));
}

// 1.5
{
  document.querySelector("#books tbody").replaceChildren();
  console.log(document.getElementsByClassName("book").length);
}

// 1.5
{
  const rows = document.getElementsByClassName("book");
  while (rows.length > 0) {
    rows[0].remove();
  }
  console.log(document.getElementsByClassName("book").length);
}
