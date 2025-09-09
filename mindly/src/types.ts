export interface GardenItem {
  id: string
  type: 'flower' | 'tree' | 'wildlife'
  name: string
  position: { x: number; y: number }
  level: number
  emoji: string
}

export interface Challenge {
  id: string
  type: 'vocabulary' | 'puzzle' | 'breathing' | 'journal'
  title: string
  description: string
  duration: number // in seconds
  reward: number // essence points
}

export interface GameState {
  essence: number
  streak: number
  gardenItems: GardenItem[]
  totalChallengesCompleted: number
  lastActivityDate: string | null
}