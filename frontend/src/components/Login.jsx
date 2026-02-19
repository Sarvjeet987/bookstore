import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../Context/AuthProvider'

const Login = () => {
    const [, setAuthUser] = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    // 🔁 redirect path
    const from = location.state?.from?.pathname || "/"

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {
        try {
            const res = await axios.post(
                "http://localhost:4001/user/login",
                data
            )

            if (res.data?.user) {
                toast.success("Login Successfully")

                localStorage.setItem(
                    "Users",
                    JSON.stringify(res.data.user)
                )

                setAuthUser(res.data.user)

                // close modal
                document.getElementById("my_modal_3")?.close()

                // redirect
                navigate(from, { replace: true })
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed")
        }
    }

    return (
        <dialog id="my_modal_3" className="modal">
            <div className="modal-box max-w-md bg-gray-900 text-white rounded-xl shadow-xl relative">

                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* ❌ Close */}
                    <button
                        type="button"
                        className="absolute right-3 top-3 text-gray-400 hover:text-white"
                        onClick={() =>
                            document.getElementById("my_modal_3")?.close()
                        }
                    >
                        ✕
                    </button>

                    {/* Heading */}
                    <h2 className="text-2xl font-semibold text-center mb-6">
                        Login
                    </h2>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block mb-1 text-sm text-gray-300">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-pink-500"
                            {...register("email", { required: true })}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                Email is required
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <label className="block mb-1 text-sm text-gray-300">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-pink-500"
                            {...register("password", { required: true })}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                Password is required
                            </p>
                        )}
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-pink-600 hover:bg-pink-700 font-semibold cursor-pointer"
                    >
                        Login
                    </button>

                    {/* Footer */}
                    <p className="text-center text-sm text-gray-400 mt-5">
                        Not Registered?
                        <Link
                            to="/signup"
                            className="text-pink-500 hover:underline ml-1"
                            onClick={() =>
                                document.getElementById("my_modal_3")?.close()
                            }
                        >
                            Signup
                        </Link>
                    </p>

                </form>
            </div>
        </dialog>
    )
}

export default Login
