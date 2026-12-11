import { useEffect, useState } from 'react'
import './scores.css'

function Scores() {
  const [scores, setScores] = useState([])
  const [message, setMessage] = useState('Loading scores...')

  useEffect(() => {
    async function loadScores() {
      try {
        const response = await fetch('/api/scores')

        if (!response.ok) {
          setMessage('Unable to load scores. Please log in again.')
          return
        }

        const data = await response.json()
        setScores(data)
        setMessage(data.length === 0 ? 'No scores yet.' : '')
      } catch {
        setMessage('Unable to connect to server.')
      }
    }

    loadScores()
  }, [])

  return (
    <main className="scores-page">
      <h2>High Scores</h2>

      {message && <p>{message}</p>}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {scores.map((score, index) => (
            <tr key={score._id || index}>
              <td>{index + 1}</td>
              <td>{score.name}</td>
              <td>{score.score}</td>
              <td>{score.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

export default Scores
