import React, { useState, useEffect } from 'react'

interface JournalChallengeProps {
  onComplete: () => void
  onBack: () => void
}

const journalPrompts = [
  "What was the best part of your day and why?",
  "What is one thing you're grateful for today?",
  "What did you learn about yourself today?",
  "What would you like to improve about tomorrow?",
  "Who made a positive impact on your day?",
  "What challenged you today and how did you handle it?",
  "What made you smile or laugh today?",
  "What are you looking forward to?",
  "What skill or habit would you like to develop?",
  "How did you help someone else today?"
]

const JournalChallenge: React.FC<JournalChallengeProps> = ({ onComplete, onBack }) => {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [timeLeft, setTimeLeft] = useState(90)
  const [wordCount, setWordCount] = useState(0)

  useEffect(() => {
    const randomPrompt = journalPrompts[Math.floor(Math.random() * journalPrompts.length)]
    setPrompt(randomPrompt)
  }, [])

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (response.trim()) {
      onComplete()
    }
  }, [timeLeft, onComplete, response])

  useEffect(() => {
    const words = response.trim().split(/\s+/).filter(word => word.length > 0)
    setWordCount(words.length)
  }, [response])

  const handleComplete = () => {
    if (response.trim().length >= 10) {
      onComplete()
    }
  }

  const isComplete = response.trim().length >= 10

  return (
    <div className="journal-challenge">
      <div className="challenge-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="timer">⏱️ {timeLeft}s</div>
      </div>
      
      <div className="challenge-content">
        <h3>Daily Reflection</h3>
        <div className="journal-prompt">
          <h4>"{prompt}"</h4>
        </div>
        
        <div className="journal-input">
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Take a moment to reflect and write your thoughts..."
            className="journal-textarea"
            maxLength={500}
          />
          
          <div className="input-stats">
            <span className="word-count">{wordCount} words</span>
            <span className="char-count">{response.length}/500 characters</span>
          </div>
        </div>

        <div className="journal-tips">
          <h5>Reflection tips:</h5>
          <ul>
            <li>Be honest with yourself</li>
            <li>Focus on specific details</li>
            <li>Consider both challenges and successes</li>
            <li>Think about what you can learn</li>
          </ul>
        </div>

        {isComplete && (
          <button className="complete-btn" onClick={handleComplete}>
            Complete Reflection ✨
          </button>
        )}
        
        {!isComplete && response.length > 0 && (
          <p className="min-length-notice">
            Write at least 10 characters to complete this reflection
          </p>
        )}
      </div>
    </div>
  )
}

export default JournalChallenge