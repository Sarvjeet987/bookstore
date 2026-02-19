


import React from 'react'
import { useAuth } from '../Context/AuthProvider'
import toast from 'react-hot-toast'

const Logout = () => {
  const [, setAuthUser] = useAuth()

  const handleLogout = () => {
    try {
      setAuthUser(null)            
      localStorage.removeItem("Users")
      toast.success("Logout Successfully")
    } catch (error) {
      toast.error("Error: " + error.message)
    }
  }

  return (
    <button
      onClick={handleLogout}  
      className="px-4 py-2 bg-red-500 text-white rounded-md cursor-pointer"
    >
      Logout
    </button>
  )
}

export default Logout
