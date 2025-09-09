import React, { useState } from 'react'
import type { GameState, GardenItem } from '../types'
import FocusBloom from './FocusBloom'
import ChallengeModal from './ChallengeModal'
import GardenItemComponent from './GardenItemComponent'
import './MindGarden.css'

interface MindGardenProps {
  gameState: GameState
  setGameState: React.Dispatch<React.SetStateAction<GameState>>
}

const MindGarden: React.FC<MindGardenProps> = ({ gameState, setGameState }) => {
  const [showChallengeModal, setShowChallengeModal] = useState(false)
  const [selectedGardenItem, setSelectedGardenItem] = useState<GardenItem | null>(null)
  console.log(selectedGardenItem) // TODO: Implement garden item details modal

  const handleFocusBloomClick = () => {
    setShowChallengeModal(true)
  }

  const handleChallengeComplete = (essenceReward: number) => {
    const now = new Date().toISOString()
    const today = now.split('T')[0]
    const lastActivityDate = gameState.lastActivityDate?.split('T')[0]
    
    const isConsecutiveDay = lastActivityDate && 
      new Date(today).getTime() - new Date(lastActivityDate).getTime() === 86400000

    setGameState(prev => ({
      ...prev,
      essence: prev.essence + essenceReward,
      totalChallengesCompleted: prev.totalChallengesCompleted + 1,
      streak: lastActivityDate === today ? prev.streak : 
             isConsecutiveDay ? prev.streak + 1 : 1,
      lastActivityDate: now
    }))
    setShowChallengeModal(false)
  }

  const addGardenItem = (type: GardenItem['type'], essenceCost: number) => {
    if (gameState.essence < essenceCost) return

    const gardenItems = {
      flower: [
        { name: 'Rose', emoji: '🌹', cost: 5 },
        { name: 'Sunflower', emoji: '🌻', cost: 8 },
        { name: 'Cherry Blossom', emoji: '🌸', cost: 10 },
        { name: 'Tulip', emoji: '🌷', cost: 6 }
      ],
      tree: [
        { name: 'Oak', emoji: '🌳', cost: 15 },
        { name: 'Pine', emoji: '🌲', cost: 12 },
        { name: 'Palm', emoji: '🌴', cost: 20 },
        { name: 'Sakura', emoji: '🌸', cost: 25 }
      ],
      wildlife: [
        { name: 'Butterfly', emoji: '🦋', cost: 10 },
        { name: 'Bird', emoji: '🐦', cost: 15 },
        { name: 'Bee', emoji: '🐝', cost: 8 },
        { name: 'Rabbit', emoji: '🐰', cost: 20 }
      ]
    }

    const availableItems = gardenItems[type]
    const randomItem = availableItems[Math.floor(Math.random() * availableItems.length)]

    const newItem: GardenItem = {
      id: Date.now().toString(),
      type,
      name: randomItem.name,
      position: {
        x: Math.random() * 400 + 50,
        y: Math.random() * 300 + 100
      },
      level: 1,
      emoji: randomItem.emoji
    }

    setGameState(prev => ({
      ...prev,
      essence: prev.essence - essenceCost,
      gardenItems: [...prev.gardenItems, newItem]
    }))
  }

  return (
    <div className="mind-garden">
      <div className="garden-canvas">
        <div className="sky-gradient"></div>
        <div className="ground"></div>
        
        {/* Garden Items */}
        {gameState.gardenItems.map(item => (
          <GardenItemComponent 
            key={item.id} 
            item={item} 
            onClick={() => setSelectedGardenItem(item)}
          />
        ))}

        {/* Focus Bloom - centered */}
        <FocusBloom onClick={handleFocusBloomClick} />
        
        {/* Essence planting area */}
        <div className="planting-area">
          <h3>Plant with Essence:</h3>
          <div className="planting-options">
            <button 
              className="plant-btn" 
              onClick={() => addGardenItem('flower', 5)}
              disabled={gameState.essence < 5}
            >
              🌸 Flower (5✨)
            </button>
            <button 
              className="plant-btn" 
              onClick={() => addGardenItem('tree', 15)}
              disabled={gameState.essence < 15}
            >
              🌳 Tree (15✨)
            </button>
            <button 
              className="plant-btn" 
              onClick={() => addGardenItem('wildlife', 10)}
              disabled={gameState.essence < 10}
            >
              🦋 Wildlife (10✨)
            </button>
          </div>
        </div>
      </div>

      {showChallengeModal && (
        <ChallengeModal 
          onComplete={handleChallengeComplete}
          onClose={() => setShowChallengeModal(false)}
        />
      )}
    </div>
  )
}

export default MindGarden