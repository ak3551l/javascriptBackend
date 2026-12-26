import { useEffect, useState } from 'react'

import './App.css'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setJokes(response.data)
    })
    .catch((error) => {
      console.log(error)
    })

    //CORS error: No 'Access-Control-Allow-Origin' header is present on the requested resource. 
    // If an opaque response serves your needs, set the request's mode to 'no-cors' to fetch the resource with CORS disabled.
    //origin same  means url same port same etc.

  })

  return (
    <>
      <h1>Chai and full stack</h1>
      <p>JOKES: {jokes.length}</p>

      {
        jokes.map((joke, index) => (
            <div key={joke.id}>
              <h3>{joke.title}</h3>
              <p>{joke.content}</p>
            </div>
          
        ))
      }
    </>
  )
}

export default App
