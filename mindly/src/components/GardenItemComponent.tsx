import React from 'react'
import type { GardenItem } from '../types'
import './GardenItemComponent.css'

interface GardenItemComponentProps {
  item: GardenItem
  onClick: () => void
}

const GardenItemComponent: React.FC<GardenItemComponentProps> = ({ item, onClick }) => {
  return (
    <div 
      className={`garden-item garden-item-${item.type}`}
      style={{
        left: item.position.x,
        top: item.position.y
      }}
      onClick={onClick}
    >
      <div className="item-emoji" style={{ fontSize: `${1 + item.level * 0.2}em` }}>
        {item.emoji}
      </div>
      <div className="item-level">Lv.{item.level}</div>
    </div>
  )
}

export default GardenItemComponent