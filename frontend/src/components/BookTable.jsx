import { deleteBook } from "../services/bookService";

function BookTable({ books, fetchBooks }) {

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this book?")) return;

        await deleteBook(id);

        fetchBooks();

    };

    return (

        <table className="table table-striped mt-4">

            <thead>

                <tr>

                    <th>Title</th>

                    <th>Author</th>

                    <th>Tag</th>

                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {

                    books.map(book => (

                        <tr key={book.id}>

                            <td>{book.title}</td>

                            <td>{book.author}</td>

                            <td>{book.tag}</td>

                            <td>

                                <button

                                    className="btn btn-danger btn-sm"

                                    onClick={() => handleDelete(book.id)}

                                >

                                    Delete

                                </button>

                            </td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}

export default BookTable;