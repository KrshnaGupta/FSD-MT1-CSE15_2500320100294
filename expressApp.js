
import express from 'express';

const app = express();

app.use(express.json());

let books = [
    {
        id: 1,
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        status: "Available",
        category: "Programming"
    },
    {
        id: 2,
        title: "JavaScript Basics",
        author: "John",
        status: "Issued",
        category: "Programming"
    },
    {
        id: 3,
        title: "Node.js Guide",
        author: "David",
        status: "Available",
        category: "Technology"
    }
];

// GET - Display all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// GET - Display book by ID
app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    res.status(200).json(book);
});

// POST - Add new book
app.post('/books', (req, res) => {
    const { id, title, author, status, category } = req.body;

    if (id === undefined || !title || !author || !status || !category) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    if (!Number.isInteger(id) || id <= 0 ||
        books.some(b => b.id === id)) {
        return res.status(400).json({
            message: 'Invalid or duplicate ID'
        });
    }

    const newBook = {
        id,
        title,
        author,
        status,
        category
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Book added successfully',
        book: newBook
    });
});

// PUT - Update book
app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    const { title, author, status, category } = req.body;

    if (!title || !author || !status || !category) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    book.title = title;
    book.author = author;
    book.status = status;
    book.category = category;

    res.status(200).json({
        message: 'Book updated successfully',
        book: book
    });
});

// DELETE - Delete book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        message: 'Book deleted successfully'
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});
app.listen(4000, () => {
    console.log('Express server running on port 4000');
});
