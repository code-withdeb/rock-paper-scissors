import { useState } from 'react'
import './App.css'

const choices = ['Rock', 'Paper', 'Scissors']

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)]
}

function getResult(player, computer) {
  if (!player || !computer) return ''
  if (player === computer) return "It's a Draw"

  if (
    (player === 'Rock' && computer === 'Scissors') ||
    (player === 'Paper' && computer === 'Rock') ||
    (player === 'Scissors' && computer === 'Paper')
  ) {
    return 'You Win 🎉'
  }

  return 'Computer Wins 🤖'
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState('')
  const [computerChoice, setComputerChoice] = useState('')
  const [result, setResult] = useState('')
  const [score, setScore] = useState({ player: 0, computer: 0, draw: 0 })

  const play = (choice) => {
    const computer = getComputerChoice()
    const roundResult = getResult(choice, computer)

    setPlayerChoice(choice)
    setComputerChoice(computer)
    setResult(roundResult)

    if (roundResult.startsWith('You Win')) {
      setScore((s) => ({ ...s, player: s.player + 1 }))
    } else if (roundResult.startsWith('Computer Wins')) {
      setScore((s) => ({ ...s, computer: s.computer + 1 }))
    } else {
      setScore((s) => ({ ...s, draw: s.draw + 1 }))
    }
  }

  const reset = () => {
    setPlayerChoice('')
    setComputerChoice('')
    setResult('')
    setScore({ player: 0, computer: 0, draw: 0 })
  }

  return (
    <main className="container">
      <h1>Rock Paper Scissors</h1>
      <p className="subtitle">Choose your move</p>

      <div className="buttons">
        {choices.map((c) => (
          <button key={c} onClick={() => play(c)}>{c}</button>
        ))}
      </div>

      <section className="status">
        <p><strong>You:</strong> {playerChoice || '-'}</p>
        <p><strong>Computer:</strong> {computerChoice || '-'}</p>
        <p className="result">{result || 'Make your first move!'}</p>
      </section>

      <section className="scoreboard">
        <h2>Scoreboard</h2>
        <div className="grid">
          <div><span>Player</span><b>{score.player}</b></div>
          <div><span>Computer</span><b>{score.computer}</b></div>
          <div><span>Draw</span><b>{score.draw}</b></div>
        </div>
      </section>

      <button className="reset" onClick={reset}>Reset Game</button>
    </main>
  )
}
