// import React from 'react'
// import Home from './home/Home'
// import Courses from './courses/Courses'
// import { Navigate, Route, Routes } from 'react-router-dom'
// import Signup from './components/Signup'
// import ContactUs from './contactUs/ContactUs'
// import Aboutus from './about/Aboutus'
// import { Toaster } from 'react-hot-toast'
// import { useAuth } from './Context/AuthProvider'

// const App = () => {
//   const [authUser] = useAuth(); 

//   console.log(authUser);

//   return (
//     <>
//       <Routes>
//         <Route path='/' element={<Home />} />

//         <Route
//           path='course'
//           element={authUser ? <Courses /> : <Navigate to="/signup" />}
//         />

//         <Route path='signup' element={<Signup />} />
//         <Route path='contact' element={<ContactUs />} />
//         <Route path='about' element={<Aboutus />} />
//       </Routes>

//       <Toaster />
//     </>
//   )
// }

// export default App




import React from 'react'
import Home from './home/Home'
import Courses from './courses/Courses'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Signup from './components/Signup'
import ContactUs from './contactUs/ContactUs'
import Aboutus from './about/Aboutus'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './Context/AuthProvider'

const App = () => {
  const [authUser] = useAuth()
  const location = useLocation()   // ✅ ADD THIS

  console.log(authUser)

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />

        {/* ✅ PROTECTED COURSE ROUTE */}
        <Route
          path='course'
          element={
            authUser ? (
              <Courses />
            ) : (
              <Navigate
                to="/signup"
                state={{ from: location }}   // ✅ IMPORTANT LINE
                replace
              />
            )
          }
        />

        <Route path='signup' element={<Signup />} />
        <Route path='contact' element={<ContactUs />} />
        <Route path='about' element={<Aboutus />} />
      </Routes>

      <Toaster />
    </>
  )
}

export default App
