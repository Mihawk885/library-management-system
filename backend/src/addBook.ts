interface Book {
    id: number;
    title: string;
    author: string;
    available: boolean;
}

const books: Book[] = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        available: true
    },
    {
        id: 2,
        title: "The Alchemist",
        author: "Paulo Coelho",
        available: false
    }
];

function addBook(newBook: Book): void {
    books.push(newBook);
    console.log("Book added successfully!");
}

function displayBooks(): void {
    console.log("\n===== LIBRARY INVENTORY =====");

    for (const book of books) {
        console.log(`ID: ${book.id}`);
        console.log(`Title: ${book.title}`);
        console.log(`Author: ${book.author}`);
        console.log(`Available: ${book.available}`);
        console.log("--------------------");
    }
}

const newBook: Book = {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    available: true
};

addBook(newBook);
displayBooks();