const bookModel = require("../models/bookModel");

// GET ALL BOOKS
const getAllBooks = async (req, res) => {
    try {
                const userId = req.user.id;

        const books = await bookModel.getAllBooks(userId);


        res.status(200).json({
            success: true,
            totalBooks: books.length,
            books,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// GET SINGLE BOOK
const getBookById = async (req, res) => {
    try {
        const userId = req.user.id;

const book = await bookModel.getBookById(
    req.params.id,
    userId
);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// CREATE BOOK
const createBook = async (req, res) => {
    try {

        const { title, author, tag } = req.body;

        if (!title || !author || !tag) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // Get logged-in user's ID from JWT
        const userId = req.user.id;

        // Create book for this user
        const book = await bookModel.createBook(
            title,
            author,
            tag,
            userId
        );

        res.status(201).json({
            success: true,
            message: "Book created successfully",
            data: book,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};
// UPDATE BOOK
const updateBook = async (req, res) => {
    try {
        const { title, author, tag } = req.body;

       const userId = req.user.id;

const book = await bookModel.updateBook(
    req.params.id,
    title,
    author,
    tag,
    userId
);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            data: book,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// DELETE BOOK
const deleteBook = async (req, res) => {
    try {
        const userId = req.user.id;

const book = await bookModel.deleteBook(
    req.params.id,
    userId
);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Book deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
};