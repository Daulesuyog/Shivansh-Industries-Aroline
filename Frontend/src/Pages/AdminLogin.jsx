
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { useApp } from "../Context/AppContext.jsx";

function AdminLogin() {
    const { login } = useAuth();
    const { setError } = useApp();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    async function submit(e) {
        e.preventDefault();
        setError("");

        try {
            await login(form.email, form.password);
            navigate("/admin");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login Failed"
            );
        }
    }

    return (
        <form
            onSubmit={submit}
            className="container py-5"
            style={{ maxWidth: 400 }}
        >
            <h2 className="mb-4">Admin Login</h2>

            {["email", "password"].map((k) => (
                <input
                    key={k}
                    className="form-control my-3"
                    type={k}
                    placeholder={k === "email" ? "Email Address" : "Password"}
                    required
                    value={form[k]}
                    onChange={(e) =>
                        setForm({ ...form, [k]: e.target.value })
                    }
                />
            ))}

            <button className="btn btn-primary w-100" type="submit">
                Login
            </button>
        </form>
    );
}

export default AdminLogin;
