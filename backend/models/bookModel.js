const pool = require("../config/db");

// Get all books
const getAllBooks = async (userId) => {

    const result = await pool.query(

        `SELECT *
         FROM books
         WHERE user_id = $1
         ORDER BY id ASC`,

        [userId]

    );

    return result.rows;
};

// Get one book
const getBookById = async (id, userId) => {

    const result = await pool.query(
        `SELECT *
         FROM books
         WHERE id = $1
         AND user_id = $2`,
        [id, userId]
    );

    return result.rows[0];
};
// Create book
const createBook = async (title, author, tag, userId) => {

    const result = await pool.query(
        `INSERT INTO books(title, author, tag, user_id)
         VALUES($1, $2, $3, $4)
         RETURNING *`,
        [title, author, tag, userId]
    );

    return result.rows[0];
};

// Update book
const updateBook = async (
    id,
    title,
    author,
    tag,
    userId
) => {

    const result = await pool.query(

        `UPDATE books
         SET title=$1,
             author=$2,
             tag=$3
         WHERE id=$4
         AND user_id=$5
         RETURNING *`,

        [
            title,
            author,
            tag,
            id,
            userId
        ]

    );

    return result.rows[0];
};
// Delete book
const deleteBook = async (id, userId) => {

    const result = await pool.query(

        `DELETE FROM books
         WHERE id=$1
         AND user_id=$2
         RETURNING *`,

        [id, userId]

    );

    return result.rows[0];
};
module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};