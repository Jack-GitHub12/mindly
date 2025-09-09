import { useState } from 'react'
import MindGarden from './components/MindGarden'
import type { GameState } from './types'
import './App.css'

function App() {
  const [gameState, setGameState] = useState<GameState>({
    essence: 0,
    streak: 0,
    gardenItems: [],
    totalChallengesCompleted: 0,
    lastActivityDate: null,
  })

  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">Mindly</h1>
        <div className="stats">
          <span className="essence-count">✨ {gameState.essence}</span>
          <span className="streak-count">🔥 {gameState.streak}</span>
        </div>
      </header>
      
      <main className="app-main">
        <MindGarden gameState={gameState} setGameState={setGameState} />
      </main>
    </div>
  )
}

export default App