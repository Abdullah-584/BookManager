import { useState } from "react";
import { createBook } from "../services/bookService";

function AddBookForm({ fetchBooks }) {

    const [book, setBook] = useState({

        title: "",
        author: "",
        tag: ""

    });

    const handleChange = (e) => {

        setBook({

            ...book,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createBook(book);

            setBook({

                title: "",
                author: "",
                tag: ""

            });

            fetchBooks();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <form onSubmit={handleSubmit}>

            <div className="row">

                <div className="col">

                    <input

                        className="form-control"

                        placeholder="Title"

                        name="title"

                        value={book.title}

                        onChange={handleChange}

                    />

                </div>

                <div className="col">

                    <input

                        className="form-control"

                        placeholder="Author"

                        name="author"

                        value={book.author}

                        onChange={handleChange}

                    />

                </div>

                <div className="col">

                    <input

                        className="form-control"

                        placeholder="Tag"

                        name="tag"

                        value={book.tag}

                        onChange={handleChange}

                    />

                </div>

                <div className="col">

                    <button className="btn btn-primary w-100">

                        Add Book

                    </button>

                </div>

            </div>

        </form>

    );

}

export default AddBookForm;