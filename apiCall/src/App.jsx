import React, { useState } from 'react'

function App() {

  const [joke, setJoke] = useState(null)

  const callApi = async () => {
    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?safe-mode"
      )

      const data = await response.json()

      setJoke(data)

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <button onClick={callApi}>Get Joke</button>

      {joke && (
        <div>
          {joke.type === "single" ? (
            <p>{joke.joke}</p>
          ) : (
            <>
              <h2>{joke.setup}</h2>
              <p>{joke.delivery}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default App
