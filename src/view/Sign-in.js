import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as toastr from "toastr";
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const SignIn = () => {
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const inputFields = [
            { name: "First Name", value: firstName },
            { name: "Last Name", value: lastName },
            { name: "Email", value: email },
            { name: "Password", value: password }
        ];

        const missingField = inputFields.find(field => !field.value);
        if (missingField) {
            toastr.remove();
            toastr.error(`Please fill ${missingField.name}`);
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

        const payload = { first_name: firstName, last_name: lastName, email, password };

        try {
            const res = await fetch("http://localhost:5000/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                toastr.error(data.error);
                return;
            }

            toastr.remove();
            toastr.success(data.message);
            navigate("/Login");
        } catch (err) {
            console.error(err);
            toastr.remove();
            toastr.error("Error creating user");
        }
    };

    return (
        <div className="max-w-sm mx-auto m-10 p-4 border border-gray-300 rounded-lg shadow-md bg-white">
            <div className="">
                <h2 className="text-2xl font-bold text-center mb-4">Sign-In Page</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">First Name</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter Your First Name"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Last Name</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter Your Last Name"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter Your Email"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Password</label>
                        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="flex-1 p-2 focus:outline-none"
                                placeholder="Enter Your Password"
                            />
                            <span
                                className="px-3 text-gray-600 cursor-pointer hover:text-gray-900"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEye /> : <FaEyeSlash />}
                            </span>
                        </div>
                    </div>
                    <p
                        className="text-blue-600 text-sm cursor-pointer hover:underline text-center"
                        onClick={() => navigate("/Login")}
                    >
                        Already have an account?
                    </p>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SignIn;
