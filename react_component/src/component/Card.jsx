import React from 'react'

function Card() {
  return (
    
<div class="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">


  <div class="relative">
    <img
      src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
      alt="Video thumbnail"
      class="w-full h-48 object-cover"
    />

   
    <span class="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
      12:45
    </span>
  </div>

 
  <div class="p-4">

   
    <h2 class="text-lg font-bold text-gray-900 mb-2">
      Learn Web Development From Zero to Hero
    </h2>

  
    <div class="flex items-center gap-3 mb-3">

      <img
        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
        alt="Profile"
        class="w-10 h-10 rounded-full object-cover"
      />

      <div>
        <h3 class="text-sm font-semibold text-gray-800">
          Code With Me
        </h3>
        <p class="text-xs text-gray-500">
          120K Subscribers
        </p>
      </div>

    </div>

    
    <div class="flex items-center justify-between text-sm text-gray-500">
      <span>25K Views</span>
      <span>2 days ago</span>
    </div>

  </div>
</div>

  )
}

export default Card