import { useState } from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'

import Home from './Home.jsx'
import Play from './Play.jsx'
import Scores from './Scores.jsx'
import About from './About.jsx'

function App() {
  const [username, setUsername] = useState(
    localStorage.getItem('simonUsername') || ''
  )

  return (
    <div className="app">
      <header>
        <h1>Simon</h1>

        <nav>
          <NavLink to="/">Home</NavLink>
          {username && <NavLink to="/play">Play</NavLink>}
          {username && <NavLink to="/scores">Scores</NavLink>}
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={
          <Home username={username} setUsername={setUsername} />
        } />

        <Route path="/play" element={
          username ? <Play username={username} /> : <Navigate to="/" />
        } />

        <Route path="/scores" element={
          username ? <Scores /> : <Navigate to="/" />
        } />

        <Route path="/about" element={<About />} />
      </Routes>

      <footer>
        <p>Simon React | CS 260</p>
        <a href="https://github.com/rc08042005-star/simon-react">
          GitHub
        </a>
      </footer>
    </div>
  )
}

export default App
