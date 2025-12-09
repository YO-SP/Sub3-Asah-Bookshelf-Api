document.addEventListener("DOMContentLoaded", function () {
    books = loadBooks();
    renderBooks();

    const searchButton = document.getElementById("searchSubmit");
    searchButton.addEventListener("click", function (event) {
        event.preventDefault();
        const searchInput = document.getElementById("searchBookTitle").value.trim();
        renderSearchedBook(searchInput);
    });
});

let books = [];
let editBookId = null;
const localStorageKey = "BOOK";
const bookForm = document.getElementById("bookForm");

bookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const titleInput = document.getElementById("bookFormTitle").value;
    const authorInput = document.getElementById("bookFormAuthor").value;
    const yearInput = parseInt(document.getElementById("bookFormYear").value);
    const isCompleteInput = document.getElementById("bookFormIsComplete").checked;

    if (editBookId) {
        const bookIndex = books.findIndex(b => b.id === editBookId);
        if (bookIndex !== -1) {
            books[bookIndex].title = titleInput;
            books[bookIndex].author = authorInput;
            books[bookIndex].year = yearInput;
            books[bookIndex].isComplete = isCompleteInput;
        }
        editBookId = null;
    } else {
        const newBook = {
            id: new Date().getTime(),
            title: titleInput,
            year: yearInput,
            author: authorInput,
            isComplete: isCompleteInput,
        };
        books.push(newBook);
    }

    saveBooks();
    renderBooks();
    bookForm.reset();
});

function saveBooks() {
    localStorage.setItem(localStorageKey, JSON.stringify(books));
}

function loadBooks() {
    const savedData = localStorage.getItem(localStorageKey);
    return savedData ? JSON.parse(savedData) : [];
}

function createBookElement(book) {
    const bookContainer = document.createElement("div");
    bookContainer.setAttribute("data-bookid", book.id);
    bookContainer.setAttribute("data-testid", "bookItem");

    const title = document.createElement("h3");
    title.innerText = book.title;
    title.setAttribute("data-testid", "bookItemTitle");

    const author = document.createElement("p");
    author.innerText = `Penulis: ${book.author}`;
    author.setAttribute("data-testid", "bookItemAuthor");

    const year = document.createElement("p");
    year.innerText = `Tahun: ${book.year}`;
    year.setAttribute("data-testid", "bookItemYear");

    const actionContainer = document.createElement("div");

    const toggleButton = document.createElement("button");
    toggleButton.innerText = book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca";
    toggleButton.setAttribute("data-testid", "bookItemIsCompleteButton");
    toggleButton.addEventListener("click", function () {
        book.isComplete = !book.isComplete;
        saveBooks();
        renderBooks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Hapus Buku";
    deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
    deleteButton.addEventListener("click", function () {
        books = books.filter(b => b.id !== book.id);
        saveBooks();
        renderBooks();
    });

    const editButton = document.createElement("button");
    editButton.innerText = "Edit Buku";
    editButton.setAttribute("data-testid", "bookItemEditButton");
    editButton.addEventListener("click", function () {
        document.getElementById("bookFormTitle").value = book.title;
        document.getElementById("bookFormAuthor").value = book.author;
        document.getElementById("bookFormYear").value = book.year;
        document.getElementById("bookFormIsComplete").checked = book.isComplete;
        editBookId = book.id;
    });

    actionContainer.append(toggleButton, deleteButton, editButton);
    bookContainer.append(title, author, year, actionContainer);

    return bookContainer;
}

function renderBooks() {
    const incompleteBookList = document.getElementById("incompleteBookList");
    const completeBookList = document.getElementById("completeBookList");

    incompleteBookList.innerHTML = "";
    completeBookList.innerHTML = "";

    for (const book of books) {
        const bookElement = createBookElement(book);
        if (book.isComplete) {
            completeBookList.appendChild(bookElement);
        } else {
            incompleteBookList.appendChild(bookElement);
        }
    }
}

function renderSearchedBook(target) {
    const incompleteBookList = document.getElementById("incompleteBookList");
    const completeBookList = document.getElementById("completeBookList");

    incompleteBookList.innerHTML = "";
    completeBookList.innerHTML = "";

    if (!target) {
        renderBooks();
        return;
    }

    const filteredBooks = books.filter(b =>
        b.title.toLowerCase().includes(target.toLowerCase())
    );

    for (const book of filteredBooks) {
        const bookElement = createBookElement(book);
        if (book.isComplete) {
            completeBookList.appendChild(bookElement);
        } else {
            incompleteBookList.appendChild(bookElement);
        }
    }
}
