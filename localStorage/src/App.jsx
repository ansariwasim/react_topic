import React from 'react'

function App() {

const userDetail = {

  name: "Aarav",
  role: "admin",
  age: 34

}

localStorage.setItem("user", JSON.stringify(userDetail));

// Read
const raw = localStorage.getItem("user");
console.log(JSON.parse(raw))
// const user = raw ? JSON.parse(raw) : null;

  return (
    <div>App</div>
  )
}

export default App
