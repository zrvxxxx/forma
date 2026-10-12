export interface Set {
  repetitions: number | null
  weight: number | null
  restTime?: string
}

export interface SetInputProps {
  timeMode: string
  restTime: string | undefined
  setIsModalActive: () => void
  addSetValues: (repetitions: number | null, weight: number | null) => void
  deleteSet: () => void
}
