import React, { useState } from 'react'
import './FocusBloom.css'

interface FocusBloomProps {
  onClick: () => void
}

const FocusBloom: React.FC<FocusBloomProps> = ({ onClick }) => {
  const [isGlowing, setIsGlowing] = useState(false)

  const handleClick = () => {
    setIsGlowing(true)
    setTimeout(() => setIsGlowing(false), 300)
    onClick()
  }

  return (
    <div className="focus-bloom-container">
      <div 
        className={`focus-bloom ${isGlowing ? 'glowing' : ''}`}
        onClick={handleClick}
      >
        <div className="bloom-center">✨</div>
        <div className="bloom-petals">
          <div className="petal petal-1">🌸</div>
          <div className="petal petal-2">🌸</div>
          <div className="petal petal-3">🌸</div>
          <div className="petal petal-4">🌸</div>
          <div className="petal petal-5">🌸</div>
          <div className="petal petal-6">🌸</div>
        </div>
      </div>
      <p className="focus-prompt">Tap to focus your mind</p>
    </div>
  )
}

export default FocusBloom