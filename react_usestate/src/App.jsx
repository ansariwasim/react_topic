
import React from 'react'
import { useState } from 'react';
// import Destructure from "./component/Destructure.jsx"

function App() {
const[num, setNum ]= useState(0)

  




  return (
    <>
  
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-5">

  <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

    {/* Header */}
    <div className="mb-8 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-3xl">
        🔢
      </div>
      <h1 className="text-3xl font-bold text-white">Counter</h1>
      <p className="mt-2 text-sm text-slate-400">
        Increase or decrease your value
      </p>
    </div>

    {/* Counter Display */}
    <div className="mb-8 rounded-2xl border border-white/10 bg-slate-950/70 px-6 py-10 text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
        Current Value
      </p>

      <h2 className="text-7xl font-extrabold tracking-tight text-white">
        {num}
      </h2>

      <p className="mt-3 text-sm text-emerald-400">
        ● Ready to count
      </p>
    </div>

    {/* Action Buttons */}
    <div className="grid grid-cols-2 gap-4">

      <button onClick={()=>{
        setNum(num-1)
      }} className="group flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-4 font-semibold text-white shadow-lg shadow-rose-500/20 transition-all duration-200 hover:-translate-y-1 hover:bg-rose-600 active:scale-95">
        <span className="text-2xl transition-transform group-hover:rotate-12">
          −
        </span>
        Decrease
      </button>

      <button onClick={()=>{
        setNum(num + 1)
      }} className="group flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-4 font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-1 hover:bg-indigo-600 active:scale-95">
        <span className="text-2xl transition-transform group-hover:rotate-90">
          +
        </span>
        Increase
      </button>

    </div>

    {/* Reset */}
    <button onClick={()=>{
      setNum(0)
    }} className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 py-3 font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-95">
      ↻ Reset Counter
    </button>

    <p className="mt-8 text-center text-xs text-slate-500">
      Simple • Modern • Minimal
    </p>

  </div>

</div>

{/* <Destructure/> */}
    </>
  )
}

export default App
