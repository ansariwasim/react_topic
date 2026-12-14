
import React from 'react'

function Card() {
  return (
<div className="min-h-screen bg-gray-950 p-4 sm:p-6">

  <div className="flex flex-wrap gap-5 justify-center">

    {/* Card 1 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img
        src="https://i.pravatar.cc/400?img=12"
        alt="user"
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">John Doe</h2>
      </div>
    </div>

    {/* Card 2 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img src="https://i.pravatar.cc/400?img=47" alt="user" className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">Sarah</h2>
      </div>
    </div>

    {/* Card 3 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img src="https://i.pravatar.cc/400?img=13" alt="user" className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">Michael</h2>
      </div>
    </div>

    {/* Card 4 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img src="https://i.pravatar.cc/400?img=44" alt="user" className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">Emma</h2>
      </div>
    </div>

    {/* Card 5 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img src="https://i.pravatar.cc/400?img=14" alt="user" className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">David</h2>
      </div>
    </div>

    {/* Card 6 */}
    <div className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition">
      <img src="https://i.pravatar.cc/400?img=15" alt="user" className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold text-center">Alex</h2>
      </div>
    </div>

  </div>
</div>
  )
}

export default Card