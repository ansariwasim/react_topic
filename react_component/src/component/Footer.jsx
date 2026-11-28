import React from 'react'

function Footer() {
  return (
    
<footer class="bg-gray-950 text-gray-300">

  <div class="max-w-7xl mx-auto px-6 py-12">

  
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

     
      <div>
        <h2 class="text-2xl font-bold text-red-500 mb-4">
          Video<span class="text-white">Tube</span>
        </h2>

        <p class="text-sm text-gray-400 leading-6">
          Watch your favorite videos, explore new content,
          and share your creativity with the world.
        </p>
      </div>

     
      <div>
        <h3 class="text-lg font-semibold text-white mb-4">
          Quick Links
        </h3>

        <ul class="space-y-3 text-sm">
          <li><a href="#" class="hover:text-red-500 transition">Home</a></li>
          <li><a href="#" class="hover:text-red-500 transition">Videos</a></li>
          <li><a href="#" class="hover:text-red-500 transition">Subscriptions</a></li>
          <li><a href="#" class="hover:text-red-500 transition">About Us</a></li>
        </ul>
      </div>

     
      <div>
        <h3 class="text-lg font-semibold text-white mb-4">
          Support
        </h3>

        <ul class="space-y-3 text-sm">
          <li><a href="#" class="hover:text-red-500 transition">Help Center</a></li>
          <li><a href="#" class="hover:text-red-500 transition">Contact Us</a></li>
          <li><a href="#" class="hover:text-red-500 transition">Privacy Policy</a></li>
          <li><a href="#" class="hover:text-red-500 transition">Terms & Conditions</a></li>
        </ul>
      </div>

    
      <div>
        <h3 class="text-lg font-semibold text-white mb-4">
          Follow Us
        </h3>

        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
            FB
          </a>

          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
            IG
          </a>

          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
            X
          </a>

          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
            YT
          </a>
        </div>
      </div>

    </div>


    <div class="border-t border-gray-800 mt-10 pt-6">

      <div class="flex flex-col md:flex-row items-center justify-between gap-4">

        <p class="text-sm text-gray-500">
          © 2026 VideoTube. All rights reserved.
        </p>

        <p class="text-sm text-gray-500">
          Made with ❤️ for video lovers.
        </p>

      </div>

    </div>

  </div>

</footer>

  )
}

export default Footer