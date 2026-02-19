import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../Context/AuthProvider";

const Navbar = () => {
  const [authUser] = useAuth();
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItem = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/course">Library</Link></li>
    </>
  );

  return (
    <div
      className={`max-w-screen-2xl bg-[#111827] container mx-auto md:px-20 px-4 fixed top-0 z-50 
      ${sticky ? "shadow-md bg-base-200 bg-[#111827]" : ""}`}
    >
      <div className="navbar">

        {/* Left */}
        <div className="navbar-start">
          <Link to="/" className="text-2xl font-bold">
            Book<span className="text-pink-500">Store</span>
          </Link>
        </div>

        {/* Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navItem}</ul>
        </div>

        {/* Right */}
        <div className="navbar-end space-x-3">
          {authUser ? <Logout /> : (
            <>
              <button
                className="btn"
                onClick={() =>
                  document.getElementById("my_modal_3")?.showModal()
                }
              >
                Login
              </button>
              <Login />
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default Navbar;
