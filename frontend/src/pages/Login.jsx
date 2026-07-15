import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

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

            const res = await login(form);

            localStorage.setItem(
                "token",
                res.data.token
            );

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response.data.message);

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h3 className="text-center mb-4">

                                Login

                            </h3>

                            <form onSubmit={handleSubmit}>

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

                                <button className="btn btn-success w-100">

                                    Login

                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Don't have an account?

                                <Link to="/register">

                                    Register

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;