import React, { useState } from "react";
import "./Auth.css";
import { User, Lock, Mail, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Auth({ onLogin }) {
    const [isLogin, setIsLogin] = useState(false); // Default to registration
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        const users = JSON.parse(localStorage.getItem("app-users") || "[]");

        if (isLogin) {
            // Login Logic: Check for matching Email AND Password
            const user = users.find(u => u.email === formData.email && u.password === formData.password);
            if (user) {
                if (onLogin) onLogin(user.username);
            } else {
                setError("Invalid email or password");
            }
        } else {
            // Registration Logic
            const userExists = users.some(u => u.username === formData.username);
            if (userExists) {
                setError("Username already exists");
            } else {
                const newUser = {
                    username: formData.username,
                    email: formData.email,
                    password: formData.password
                };
                users.push(newUser);
                localStorage.setItem("app-users", JSON.stringify(users));

                // User requirement: After registration, go to login
                setIsLogin(true);
                setError("Registration successful! Now please log in.");
            }
        }
    };

    const toggleAuth = () => {
        setIsLogin(!isLogin);
        setError("");
        setFormData({ username: "", email: "", password: "" });
    };

    return (
        <div className="auth-wrapper">

            <div className="auth-card">

                <motion.div
                    className="sliding-panel"
                    initial={false}
                    animate={{
                        left: isLogin ? '55%' : '0%',
                        clipPath: isLogin
                            ? 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)'
                            : 'polygon(0 0, 70% 0, 100% 100%, 0% 100%)'
                    }}
                    transition={{ duration: 0.6, ease: [0.85, 0, 0.15, 1] }}
                >
                    <div className="welcome-content">
                        <AnimatePresence mode="wait">
                            {isLogin ? (
                                <motion.h1
                                    key="login-welcome"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    WELCOME BACK!
                                </motion.h1>
                            ) : (
                                <motion.h1
                                    key="register-welcome"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    WELCOME!
                                </motion.h1>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <motion.div
                    className="form-side"
                    animate={{
                        marginLeft: isLogin ? '0%' : '45%'
                    }}
                    transition={{ duration: 0.6, ease: [0.85, 0, 0.15, 1] }}
                >
                    <AnimatePresence mode="wait">
                        {isLogin ? (
                            <motion.div
                                key="login-form"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.04 }}
                                transition={{ duration: 0.3 }}
                                style={{ width: '100%' }}
                            >
                                <h2 className="form-title">Login</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="input-group">
                                        <label className="input-label">Email</label>
                                        <div className="input-box">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter Email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                            <Mail size={20} className="input-icon" />
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Password</label>
                                        <div className="input-box">
                                            <input
                                                type="password"
                                                name="password"
                                                placeholder="Enter Password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                            />
                                            <Lock size={20} className="input-icon" />
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="error-msg"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    <button type="submit" className="auth-btn">Login</button>

                                    <p className="switch-text">
                                        Don't have an account?
                                        <span className="switch-link" onClick={toggleAuth}>Sign Up</span>
                                    </p>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="register-form"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.04 }}
                                transition={{ duration: 0.3 }}
                                style={{ width: '100%' }}
                            >
                                <h2 className="form-title">Register</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="input-group">
                                        <label className="input-label">Username</label>
                                        <div className="input-box">
                                            <input
                                                type="text"
                                                name="username"
                                                placeholder="Enter Username"
                                                value={formData.username}
                                                onChange={handleChange}
                                                required
                                            />
                                            <User size={20} className="input-icon" />
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Email</label>
                                        <div className="input-box">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter Email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                            <Mail size={20} className="input-icon" />
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Password</label>
                                        <div className="input-box">
                                            <input
                                                type="password"
                                                name="password"
                                                placeholder="Enter Password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                            />
                                            <Lock size={20} className="input-icon" />
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="error-msg"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    <button type="submit" className="auth-btn">Register</button>

                                    <p className="switch-text">
                                        Already have an account?
                                        <span className="switch-link" onClick={toggleAuth}>Sign In</span>
                                    </p>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

            </div>

            <div className="footer">
            </div>

        </div>
    );
}

export default Auth;