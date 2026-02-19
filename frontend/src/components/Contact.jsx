import React from 'react'
import { useForm } from "react-hook-form"

const Contact = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log("Contact Form Data:", data)
    reset()
  }

  return (
    <>
      <div className="flex justify-center h-screen items-center">
        <div className="border-[1px] shadow-md p-5 rounded-md w-full max-w-md">
          
          <h3 className="font-bold text-lg text-center">Contact Us</h3>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Name */}
            <div className="mt-4 space-y-2">
              <span>Name</span>
              <br />
              <input
                type="text"
                className="outline-none w-full px-3 py-1 border rounded-md"
                placeholder="Enter Your Name"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <span className="text-sm text-red-500">
                  Name is required
                </span>
              )}
            </div>

            {/* Email */}
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <br />
              <input
                type="email"
                className="outline-none w-full px-3 py-1 border rounded-md"
                placeholder="Enter Your Email"
                {...register("email", {
                  required: true,
                  pattern: /^\S+@\S+$/i
                })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  Valid email is required
                </span>
              )}
            </div>

            {/* Message */}
            <div className="mt-4 space-y-2">
              <span>Message</span>
              <br />
              <textarea
                rows="4"
                className="outline-none w-full px-3 py-1 border rounded-md resize-none"
                placeholder="Enter Your Message"
                {...register("message", { required: true })}
              />
              {errors.message && (
                <span className="text-sm text-red-500">
                  Message is required
                </span>
              )}
            </div>

            {/* Button */}
            <div className="mt-5 flex justify-center">
              <button
                type="submit"
                className="bg-pink-500 text-white rounded-md px-6 py-2 hover:bg-pink-700 duration-200"
              >
                Send Message
              </button>
            </div>

          </form>
        </div>
      </div>
    </>
  )
}

export default Contact
