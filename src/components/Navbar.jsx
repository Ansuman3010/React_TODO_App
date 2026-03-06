import React from "react";
import { SiGoogletasks } from "react-icons/si";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [theme, setTheme] = useState("light")
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light"
    setTheme(savedTheme)
    document.documentElement.classList.toggle("dark", savedTheme === "dark")
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])
  

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"))
   
  }
  return (
    <nav className=" sticky top-0 bg-transparent backdrop-blur-xl mx-5  flex justify-between items-center rounded-4xl pr-5 h-16 shadow-2xl">
      <div className="flex gap-3 items-center ">
        <svg className="h-16 shadow-2xl" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,5.18L10.59,16.6l-4.24-4.24l1.41-1.41l2.83,2.83l10-10L22,5.18z M19.79,10.22C19.92,10.79,20,11.39,20,12 c0,4.42-3.58,8-8,8s-8-3.58-8-8c0-4.42,3.58-8,8-8c1.58,0,3.04,0.46,4.28,1.25l1.44-1.44C16.1,2.67,14.13,2,12,2C6.48,2,2,6.48,2,12 c0,5.52,4.48,10,10,10s10-4.48,10-10c0-1.19-0.22-2.33-0.6-3.39L19.79,10.22z" /></svg>

        <div className="text-white  text-2xl md:text-3xl font-bold cursor-pointer hover:font-extrabold transition-all ">
          iTask
        </div>
      </div>

      <ul className="hidden md:flex gap-8 text-white pr-4">
        <div
          onClick={toggleTheme}
          className=" relative w-14 h-8 bg-gray-50  rounded-full cursor-pointer flex items-center px-1 transition-colors"
        >
          {/* sliding circle */}
          <div
            className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 dark:bg-gray-800
      ${theme === "dark" ? "translate-x-6" : "translate-x-0"}
    `}
          />

          {/* icons */}
          <span className="absolute left-1 text-xs">🌞</span>
          <span className="absolute right-1 text-xs">🌙</span>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar