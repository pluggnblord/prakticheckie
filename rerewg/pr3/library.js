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
}
