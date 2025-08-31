import { useState, useEffect } from "react"

export default function Navbar() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("theme") === "dark"
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [darkMode])

  return (
    <header className="flex sticky top-0 justify-between items-center px-6 py-4 shadow-md bg-white dark:bg-gray-900 transition">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-purple-400">Hilosthone</h1>
      <nav className="space-x-6 md:flex">
        <a href="#home" className="hover:text-blue-500 dark:hover:text-purple-300">Home</a>
        <a href="#about" className="hover:text-blue-500 dark:hover:text-purple-300">About</a>
        <a href="#contact" className="hover:text-blue-500 dark:hover:text-purple-300">Contact</a>
      </nav>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
      >
        {darkMode ? "🌙" : "☀"}
      </button>
    </header>
  )
}