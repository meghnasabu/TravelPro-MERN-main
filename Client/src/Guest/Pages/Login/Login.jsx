import React, { useState } from "react";
import Styles from "./Login.module.css";
import { useNavigate } from "react-router";
import axios from "axios";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = () => {
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        axios
            .post("http://localhost:5000/Login", { email, password })
            .then((res) => {
                const { role, id, name, message } = res.data;
                alert(message);

                if (role === "admin") {
                    sessionStorage.setItem("aid", id);
                    sessionStorage.setItem("adminName", name);
                    navigate("/admin/");
                }

                if (role === "user") {
                    sessionStorage.setItem("uid", id);
                    sessionStorage.setItem("userName", name);
                    navigate("/user/");
                }
            })
            .catch(() => alert("Login failed"));
    };

    return (
        <div className={Styles.page}>
            <div className={Styles.overlay}></div>

            <div className={Styles.card}>
                <div className={Styles.topBadge}>Horizons Access</div>

                <h2 className={Styles.title}>Welcome Back</h2>
                <p className={Styles.subtitle}>
                    Sign in to continue your journey with Horizons Travel Collective
                </p>

                <div className={Styles.inputGroup}>
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className={Styles.inputGroup}>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button className={Styles.loginBtn} onClick={handleLogin}>
                    <span>Login</span>
                    <span className={Styles.arrow}>→</span>
                </button>

                <div className={Styles.divider}>
                    <span></span>
                    <p>Secure access portal</p>
                    <span></span>
                </div>

                <div className={Styles.footerText}>
                    © 2026 Horizons Travel Collective
                </div>
            </div>
        </div>
    );
};

export default Login;