class Library {
  constructor({ books, users, loans }) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  find({ query = "", genre = "", sortKey = "", sortDir = 1 } = {}) {
    const text = query.trim().toLowerCase();
    const result = this.books.filter(book => {
      const match = book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text);
      return match && (genre === "" || book.genre === genre);
    });

    if (sortKey) {
      result.sort((a, b) => {
        if (typeof a[sortKey] === "number") {
          return (a[sortKey] - b[sortKey]) * sortDir;
        }
        return a[sortKey].localeCompare(b[sortKey], "ru") * sortDir;
      });
    }
    return result;
  }

  getActiveLoans(userId) {
    return this.loans.filter(loan => loan.userId === userId && loan.returnedAt === null);
  }

  isAvailable(book) {
    return book.available && !this.loans.some(loan => loan.bookId === book.id && loan.returnedAt === null);
  }

  takeBook(bookId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
    const book = this.books.find(book => book.id === bookId);
    if (!book) throw new Error("Книга не найдена");
    if (!this.isAvailable(book)) throw new Error("Книга уже выдана");

    const loan = {
      id: Math.max(0, ...this.loans.map(loan => loan.id)) + 1,
      bookId: book.id,
      userId: this.currentUser.id,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    };
    this.loans.push(loan);
    book.available = false;
  }

  login(login, password) {
    const user = this.users.find(user => user.login === login && user.password === password);
    if (!user) throw new Error("Неверный логин или пароль");
    this.currentUser = user;
  }

  logout() {
    this.currentUser = null;
  }

  addBook(data) {
    const title = (data.title || "").trim();
    const author = (data.author || "").trim();
    const year = Number(data.year);
    if (title.length < 2) throw new Error("В названии нужно хотя бы два символа");
    if (!author) throw new Error("Введите автора");
    if (!Number.isInteger(year) || year < 1450 || year > 2026) {
      throw new Error("Введите целый год от 1450 до 2026");
    }
    if (!["Роман", "Фантастика", "Повесть"].includes(data.genre)) {
      throw new Error("Выберите жанр из списка");
    }

    this.books.push({
      id: Math.max(0, ...this.books.map(book => book.id)) + 1,
      title, author, year,
      genre: data.genre,
      condition: data.condition,
      available: data.available,
      rating: 0
    });
  }

  getHistory(userId) {
    return this.loans.filter(loan => loan.userId === userId && loan.returnedAt !== null);
  }

  returnBook(bookId) {
    if (!this.currentUser) throw new Error("Сначала войдите");
    const loan = this.getActiveLoans(this.currentUser.id).find(loan => loan.bookId === bookId);
    if (!loan) throw new Error("У вас нет такой книги");
    const book = this.books.find(book => book.id === bookId);
    loan.returnedAt = new Date().toISOString().slice(0, 10);
    book.available = true;
  }

  rateLoan(loanId, rating) {
    if (!this.currentUser) throw new Error("Сначала войдите");
    const loan = this.getHistory(this.currentUser.id).find(loan => loan.id === loanId);
    if (!loan) throw new Error("Можно оценить только свою возвращённую книгу");
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Оценка должна быть от 1 до 5");
    }
    loan.rating = rating;
  }
}
