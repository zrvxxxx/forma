export interface Workout {
  id: string
  name: string,
  review: string | null
  nextNote: string | null
  createdAt: string
  date: string
  exercises: Exercise[]
}

export interface Exercise {
  id: string
  slug: string
  restType: string
  restTime: number | null
  sets: Set[]
}

export interface Set {
  id: string
  weight: number
  repetitions: number
  restTime: number | null
}
