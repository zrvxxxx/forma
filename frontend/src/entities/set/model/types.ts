export interface Set {
  repetitions: number | null
  kg: number | null
  restTime?: string
}

export interface SetInputProps {
  timeMode: string
  restTime: string
  setIsModalActive: () => void
  addSetValues: () => void
}
