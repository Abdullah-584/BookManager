import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await register(form);

            alert("Registration Successful");

            navigate("/");

        } catch (error) {
    console.log(error);

    if (error.response) {
        alert(error.response.data.message);
    } else {
        alert("Cannot connect to backend");
    }
}

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h3 className="text-center mb-4">
                                Register
                            </h3>

                            <form onSubmit={handleSubmit}>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control mb-3"
                                    placeholder="Name"
                                    onChange={handleChange}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control mb-3"
                                    placeholder="Email"
                                    onChange={handleChange}
                                />

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control mb-3"
                                    placeholder="Password"
                                    onChange={handleChange}
                                />

                                <button className="btn btn-primary w-100">
                                    Register
                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Already have an account?

                                <Link to="/">
                                    Login
                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;