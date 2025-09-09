import React, { useState } from 'react'
import VocabularyChallenge from './challenges/VocabularyChallenge'
import PuzzleChallenge from './challenges/PuzzleChallenge'
import BreathingChallenge from './challenges/BreathingChallenge'
import JournalChallenge from './challenges/JournalChallenge'
import type { Challenge } from '../types'
import './ChallengeModal.css'

interface ChallengeModalProps {
  onComplete: (essenceReward: number) => void
  onClose: () => void
}

const challenges: Challenge[] = [
  {
    id: 'vocab1',
    type: 'vocabulary',
    title: 'Quick Vocabulary',
    description: 'Learn new words in 60 seconds',
    duration: 60,
    reward: 3
  },
  {
    id: 'puzzle1',
    type: 'puzzle',
    title: 'Spatial Reasoning',
    description: 'Solve a visual puzzle',
    duration: 45,
    reward: 4
  },
  {
    id: 'breathing1',
    type: 'breathing',
    title: 'Mindful Breathing',
    description: 'Calm your mind with breathing',
    duration: 60,
    reward: 2
  },
  {
    id: 'journal1',
    type: 'journal',
    title: 'Daily Reflection',
    description: 'Reflect on your day',
    duration: 90,
    reward: 5
  }
]

const ChallengeModal: React.FC<ChallengeModalProps> = ({ onComplete, onClose }) => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null)
  const [isCompleting, setIsCompleting] = useState(false)

  const handleChallengeSelect = (challenge: Challenge) => {
    setSelectedChallenge(challenge)
  }

  const handleChallengeComplete = () => {
    if (!selectedChallenge) return
    setIsCompleting(true)
    setTimeout(() => {
      onComplete(selectedChallenge.reward)
      setIsCompleting(false)
    }, 500)
  }

  const renderChallengeComponent = () => {
    if (!selectedChallenge) return null

    const props = {
      onComplete: handleChallengeComplete,
      onBack: () => setSelectedChallenge(null)
    }

    switch (selectedChallenge.type) {
      case 'vocabulary':
        return <VocabularyChallenge {...props} />
      case 'puzzle':
        return <PuzzleChallenge {...props} />
      case 'breathing':
        return <BreathingChallenge {...props} />
      case 'journal':
        return <JournalChallenge {...props} />
      default:
        return null
    }
  }

  return (
    <div className="challenge-modal-overlay">
      <div className="challenge-modal">
        {isCompleting ? (
          <div className="completion-animation">
            <div className="essence-burst">✨</div>
            <h3>Challenge Complete!</h3>
            <p>+{selectedChallenge?.reward} Essence</p>
          </div>
        ) : selectedChallenge ? (
          renderChallengeComponent()
        ) : (
          <div className="challenge-selection">
            <div className="modal-header">
              <h2>Choose Your Focus Challenge</h2>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>
            <div className="challenges-grid">
              {challenges.map(challenge => (
                <div 
                  key={challenge.id}
                  className="challenge-card"
                  onClick={() => handleChallengeSelect(challenge)}
                >
                  <div className="challenge-icon">
                    {challenge.type === 'vocabulary' && '📚'}
                    {challenge.type === 'puzzle' && '🧩'}
                    {challenge.type === 'breathing' && '🧘'}
                    {challenge.type === 'journal' && '📝'}
                  </div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.description}</p>
                  <div className="challenge-stats">
                    <span className="duration">⏱️ {challenge.duration}s</span>
                    <span className="reward">✨ {challenge.reward}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChallengeModal