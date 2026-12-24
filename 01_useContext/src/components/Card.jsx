
import React, { useContext } from "react";
import { ThemeContext } from "../contexts/themeConext";

function Card() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen flex items-center justify-center p-5
      ${darkMode ? "bg-gray-950" : "bg-gray-100"}`}>

      <div className={`w-full max-w-sm p-6 rounded-2xl shadow-xl transition-colors duration-300
        ${darkMode ? "bg-gray-800" : "bg-white"}`}>

        {/* Toggle Button */}
        <div className="flex justify-end mb-5">
          <button
            onClick={toggleTheme}
            className={`px-4 py-2 rounded-full font-semibold transition
              ${darkMode
                ? "bg-yellow-400 text-gray-900"
                : "bg-gray-900 text-white"}`}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Card Image */}
        <img
          src="https://picsum.photos/400/250"
          alt="Card"
          className="w-full h-44 object-cover rounded-xl mb-4"
        />

        {/* Card Content */}
        <h2 className={`text-2xl font-bold mb-3
          ${darkMode ? "text-white" : "text-gray-900"}`}>
          Welcome to My Card
        </h2>

        <p className={`text-sm leading-6
          ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          This is a beautiful card with dark mode and light mode
          functionality using React Context API and Tailwind CSS.
        </p>

        {/* Read More Button */}
        <button className="w-full mt-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
          Read More
        </button>

      </div>
    </div>
  );
}

export default Card;
