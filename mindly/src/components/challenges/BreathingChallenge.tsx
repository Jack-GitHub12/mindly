import React, { useState, useEffect } from 'react'

interface BreathingChallengeProps {
  onComplete: () => void
  onBack: () => void
}

const BreathingChallenge: React.FC<BreathingChallengeProps> = ({ onComplete, onBack }) => {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')
  const [cycleCount, setCycleCount] = useState(0)
  const [phaseTimer, setPhaseTimer] = useState(4)
  const [isActive, setIsActive] = useState(false)
  const [totalTime, setTotalTime] = useState(60)

  const targetCycles = 5

  useEffect(() => {
    if (totalTime > 0) {
      const timer = setTimeout(() => setTotalTime(totalTime - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      onComplete()
    }
  }, [totalTime, onComplete])

  useEffect(() => {
    if (!isActive) return

    if (phaseTimer > 0) {
      const timer = setTimeout(() => setPhaseTimer(phaseTimer - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      // Move to next phase
      if (phase === 'inhale') {
        setPhase('hold')
        setPhaseTimer(4)
      } else if (phase === 'hold') {
        setPhase('exhale')
        setPhaseTimer(4)
      } else {
        // Completed one cycle
        setPhase('inhale')
        setPhaseTimer(4)
        setCycleCount(prev => prev + 1)
        
        if (cycleCount + 1 >= targetCycles) {
          onComplete()
        }
      }
    }
  }, [phaseTimer, phase, isActive, cycleCount, targetCycles, onComplete])

  const startBreathing = () => {
    setIsActive(true)
    setPhaseTimer(4)
  }

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe in slowly...'
      case 'hold':
        return 'Hold your breath...'
      case 'exhale':
        return 'Breathe out slowly...'
    }
  }

  const getCircleSize = () => {
    switch (phase) {
      case 'inhale':
        return 'breathing-circle large'
      case 'hold':
        return 'breathing-circle large'
      case 'exhale':
        return 'breathing-circle small'
    }
  }

  return (
    <div className="breathing-challenge">
      <div className="challenge-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="timer">⏱️ {totalTime}s</div>
      </div>
      
      <div className="challenge-content">
        <h3>Mindful Breathing</h3>
        <p>Follow the circle and breathing instructions</p>
        
        {!isActive ? (
          <div className="breathing-start">
            <div className="breathing-circle-static">🧘‍♀️</div>
            <button className="start-btn" onClick={startBreathing}>
              Start Breathing Exercise
            </button>
          </div>
        ) : (
          <div className="breathing-exercise">
            <div className="breathing-container">
              <div className={getCircleSize()}>
                <span className="breathing-emoji">🫁</span>
              </div>
            </div>
            
            <div className="breathing-instruction">
              <h4>{getPhaseInstruction()}</h4>
              <div className="phase-timer">{phaseTimer}</div>
            </div>
            
            <div className="progress">
              <p>Cycle {cycleCount + 1} of {targetCycles}</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((cycleCount) / targetCycles) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
        
        <div className="breathing-tips">
          <h4>Tips:</h4>
          <ul>
            <li>Find a comfortable position</li>
            <li>Focus on the rhythm</li>
            <li>Let your shoulders relax</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default BreathingChallenge