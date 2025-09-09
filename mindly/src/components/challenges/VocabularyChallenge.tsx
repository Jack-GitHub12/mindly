import React, { useState, useEffect } from 'react'

interface VocabularyChallengeProps {
  onComplete: () => void
  onBack: () => void
}

const vocabularyWords = [
  { word: 'Serendipity', definition: 'Pleasant surprise; finding something good unexpectedly', options: ['Sadness', 'Pleasant surprise', 'Confusion', 'Anger'] },
  { word: 'Ephemeral', definition: 'Lasting for a very short time', options: ['Lasting for a very short time', 'Permanent', 'Colorful', 'Loud'] },
  { word: 'Resilient', definition: 'Able to recover quickly from difficulties', options: ['Fragile', 'Able to recover quickly', 'Silent', 'Bright'] },
  { word: 'Eloquent', definition: 'Fluent and persuasive in speaking or writing', options: ['Quiet', 'Clumsy', 'Fluent and persuasive', 'Angry'] },
  { word: 'Pristine', definition: 'In its original condition; unspoiled', options: ['Dirty', 'In original condition', 'Noisy', 'Small'] }
]

const VocabularyChallenge: React.FC<VocabularyChallengeProps> = ({ onComplete, onBack }) => {
  const [currentWord, setCurrentWord] = useState(vocabularyWords[0])
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [timeLeft, setTimeLeft] = useState(60)

  useEffect(() => {
    const randomWord = vocabularyWords[Math.floor(Math.random() * vocabularyWords.length)]
    setCurrentWord(randomWord)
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
    const correct = answer === currentWord.definition
    setIsCorrect(correct)
    
    setTimeout(() => {
      onComplete()
    }, 1500)
  }

  return (
    <div className="vocabulary-challenge">
      <div className="challenge-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="timer">⏱️ {timeLeft}s</div>
      </div>
      
      <div className="challenge-content">
        <h3>What does this word mean?</h3>
        <div className="word-display">
          <h2 className="vocabulary-word">{currentWord.word}</h2>
        </div>
        
        <div className="options-grid">
          {currentWord.options.map((option, index) => (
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
            {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            <p>Definition: {currentWord.definition}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default VocabularyChallenge