import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import AddBookForm from "../components/AddBookForm";
import BookTable from "../components/BookTable";

import { getBooks } from "../services/bookService";

function Dashboard() {

    const [books, setBooks] = useState([]);

    const fetchBooks = async () => {

        try {

            const res = await getBooks();

            setBooks(res.data.books);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchBooks();

    }, []);

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2>My Books</h2>

                <AddBookForm fetchBooks={fetchBooks} />

                <BookTable

                    books={books}

                    fetchBooks={fetchBooks}

                />

            </div>

        </>

    );

}

export default Dashboard;