import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Login from './Login'
import { useForm } from "react-hook-form"
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../Context/AuthProvider'

const Signup = () => {
    const [, setAuthUser] = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const from = location.state?.from?.pathname || "/"

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {
        try {
            const res = await axios.post(
                "http://localhost:4001/user/signup",
                data
            )

            if (res.data?.user) {
                toast.success("Signup Successfully")

                localStorage.setItem(
                    "Users",
                    JSON.stringify(res.data.user)
                )

                setAuthUser(res.data.user)

                navigate(from, { replace: true })
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Signup failed")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <div className="w-full max-w-md bg-gray-800 text-white rounded-xl shadow-xl p-6 relative">

                {/* Close */}
                <Link
                    to="/"
                    className="absolute right-3 top-3 text-gray-400 hover:text-white"
                >
                    ✕
                </Link>

                <h2 className="text-2xl font-semibold text-center mb-6">
                    Signup
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Name */}
                    <div className="mb-4">
                        <label className="block mb-1 text-sm text-gray-300">Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700"
                            {...register("fullname", { required: true })}
                        />
                        {errors.fullname && <p className="text-red-500 text-xs">Name required</p>}
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block mb-1 text-sm text-gray-300">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700"
                            {...register("email", { required: true })}
                        />
                        {errors.email && <p className="text-red-500 text-xs">Email required</p>}
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <label className="block mb-1 text-sm text-gray-300">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700"
                            {...register("password", { required: true })}
                        />
                        {errors.password && <p className="text-red-500 text-xs">Password required</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-pink-600 hover:bg-pink-700 font-semibold cursor-pointer"
                    >
                        Signup
                    </button>
                </form>

                <p className="text-center text-sm text-gray-400 mt-5">
                    Have an account?
                    <button
                        type="button"
                        onClick={() =>
                            document.getElementById("my_modal_3")?.showModal()
                        }
                        className="text-pink-500 ml-1 cursor-pointer"
                    >
                        Login
                    </button>
                    <Login />
                </p>
            </div>
        </div>
    )
}

export default Signup
