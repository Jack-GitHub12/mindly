import React, { useState, useEffect } from 'react'

interface PuzzleChallengeProps {
  onComplete: () => void
  onBack: () => void
}

const puzzles = [
  {
    question: "Which shape completes the pattern?",
    pattern: "🔴🔵🟡🔴🔵?",
    options: ["🟡", "🔴", "🔵", "🟢"],
    correct: "🟡"
  },
  {
    question: "What comes next in the sequence?",
    pattern: "2, 4, 8, 16, ?",
    options: ["24", "32", "20", "18"],
    correct: "32"
  },
  {
    question: "Complete the visual pattern:",
    pattern: "⬜⬛⬜⬛⬜?",
    options: ["⬛", "⬜", "🔴", "🟡"],
    correct: "⬛"
  },
  {
    question: "Which number is missing?",
    pattern: "3, 6, 9, ?, 15",
    options: ["10", "11", "12", "13"],
    correct: "12"
  }
]

const PuzzleChallenge: React.FC<PuzzleChallengeProps> = ({ onComplete, onBack }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState(puzzles[0])
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [timeLeft, setTimeLeft] = useState(45)

  useEffect(() => {
    const randomPuzzle = puzzles[Math.floor(Math.random() * puzzles.length)]
    setCurrentPuzzle(randomPuzzle)
  }, [])

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (selectedAnswer) {
      onComplete()
    }
  }, [timeLeft, onComplete, selectedAnswer])

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer)
    const correct = answer === currentPuzzle.correct
    setIsCorrect(correct)
    
    setTimeout(() => {
      onComplete()
    }, 1500)
  }

  return (
    <div className="puzzle-challenge">
      <div className="challenge-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="timer">⏱️ {timeLeft}s</div>
      </div>
      
      <div className="challenge-content">
        <h3>{currentPuzzle.question}</h3>
        <div className="pattern-display">
          <div className="pattern">{currentPuzzle.pattern}</div>
        </div>
        
        <div className="options-grid">
          {currentPuzzle.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${
                selectedAnswer === option 
                  ? isCorrect 
                    ? 'correct' 
                    : 'incorrect'
                  : ''
              }`}
              onClick={() => handleAnswerSelect(option)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          ))}
        </div>

        {selectedAnswer && (
          <div className={`result ${isCorrect ? 'success' : 'error'}`}>
            {isCorrect ? '✅ Great thinking!' : '❌ Try again next time!'}
            <p>Answer: {currentPuzzle.correct}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default PuzzleChallenge