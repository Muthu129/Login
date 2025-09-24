import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as toastr from "toastr";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [users, setUsers] = useState("");

    useEffect(() => {
        fetch("http://localhost:5000/user")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                console.log("Data", users); // log fetched data, not stale state
            })
            .catch((err) => console.error("Error fetching users:", err));

    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            toastr.remove();
            toastr.error("Please fill in all fields");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            toastr.remove();
            toastr.error("Please enter a valid email address");
            return;
        }

        if (password.length < 6) {
            toastr.remove();
            toastr.error("Password should be minimum 6 letters");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            console.log("data", data)

            if (data.message) {
                localStorage.setItem("token", data.token);
                toastr.remove();
                toastr.success(data.message);
            } else {
                toastr.remove();
                toastr.error(data.error);
            }
        } catch (err) {
            toastr.remove();
            toastr.error("Error " + err);
        }
    };

    const handleNoAccount = () => {
        navigate("/");
    };

    return (
        <div className="max-w-sm mx-auto mt-12 p-6 border border-gray-300 rounded-lg shadow-md bg-white">
            <h2 className="text-center text-2xl font-semibold mb-6 text-black">
                Login Page
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col">
                <label className="mb-2 font-bold text-gray-600">Email :</label>
                <input
                    className="mb-4 p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                />

                <label className="mb-2 font-bold text-gray-600">Password :</label>
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden mb-4">
                    <input
                        className="flex-1 p-3 text-sm outline-none border-none"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Your Password"
                    />
                    <span
                        className="px-3 cursor-pointer text-gray-600 hover:text-black"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {!showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                </div>

                <h5
                    className="text-center text-blue-600 cursor-pointer mb-4 hover:underline"
                    onClick={handleNoAccount}
                >
                    Didn't have account ?
                </h5>

                <button
                    type="submit"
                    className="bg-blue-600 text-white text-lg py-2 rounded-md hover:bg-blue-800 transition-colors"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default Login;
