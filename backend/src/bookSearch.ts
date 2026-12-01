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
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        available: true
    },
    {
        id: 4,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        available: true
    }
];

function searchBooks(searchTerm: string): void {
    const results = books.filter((book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (results.length === 0) {
        console.log("No books found.");
        return;
    }

    console.log("===== SEARCH RESULTS =====");

    for (const book of results) {
        console.log("Title:", book.title);
        console.log("Author:", book.author);
        console.log("Available:", book.available);
        console.log("--------------------");
    }
}

searchBooks("atomic");