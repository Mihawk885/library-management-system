interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
    available: boolean;
}

const books: Book[] = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        price: 500,
        available: true
    },
    {
        id: 2,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 450,
        available: false
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 600,
        available: true
    }
];

function displayBooks(): void {
    console.log("===== LIBRARY INVENTORY =====");

    for (const book of books) {
        console.log("--------------------");
        console.log("ID:", book.id);
        console.log("Title:", book.title);
        console.log("Author:", book.author);
        console.log("Price: NPR", book.price);

        if (book.available) {
            console.log("Status: Available");
        } else {
            console.log("Status: Not Available");
        }
    }
}

displayBooks();