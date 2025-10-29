export interface Goal {
  id: string
  title: string
  description: string
  target: number
  current: number
  category: string
  completed: boolean
  completedDate?: string
  userComment?: string
  userReaction?: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedDate?: string
}

export interface UserData {
  // Personal Information
  name: string
  age: number
  gender: string
  profilePicture: string
  location: string
  occupation: string

  // Smoking Information
  quitDate: string
  smokesPerDay: number
  costPerPack: number
  cigarettesPerPack: number
  yearsSmoked: number
  reasonToQuit: string

  // App Data
  goals: Goal[]
  achievements: Achievement[]
} 