import React from 'react'

function Navbar() {
  return (
    
<nav class="w-full bg-gray-950 text-white shadow-lg">
  <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    
    <a href="#" class="text-2xl font-bold text-red-500">
      Jeni<span class="text-white">Tube</span>
    </a>


    <div class="hidden md:flex items-center gap-8">
      <a href="#" class="text-gray-300 hover:text-red-500 transition">Home</a>
      <a href="#" class="text-gray-300 hover:text-red-500 transition">Videos</a>
      <a href="#" class="text-gray-300 hover:text-red-500 transition">Subscriptions</a>
      <a href="#" class="text-gray-300 hover:text-red-500 transition">About</a>
    </div>


    <div class="hidden lg:flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
      <input
        type="text"
        placeholder="Search..."
        class="bg-transparent text-white placeholder-gray-400 outline-none w-40"
      />
      <span class="text-gray-400">⌕</span>
    </div>

    
    <div class="hidden md:flex items-center gap-3">
      <a href="#" class="px-5 py-2 border border-gray-600 rounded-full hover:bg-gray-800 transition">
        Login
      </a>

      <a href="#" class="px-5 py-2 bg-red-600 rounded-full hover:bg-red-700 transition">
        Sign Up
      </a>
    </div>

    
    <div class="md:hidden text-2xl cursor-pointer">
      ☰
    </div>

  </div>
</nav>

  )
}

export default Navbar
