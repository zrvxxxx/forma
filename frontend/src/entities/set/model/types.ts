export interface Set {
  id: string
  repetitions: number | null
  weight: number | null
  restTime?: string
  isConfirmed: boolean
}

export interface SetInputProps {
  index: number
  exerciseIndex: number
  timeMode: string
  restTime: string | undefined
  setIsModalActive: React.Dispatch<
    React.SetStateAction<
      false | { time: string; setIndex?: number | undefined; exerciseIndex: number }
    >
  >
  addSetValues: (
    repetitions: number | null,
    weight: number | null,
    confirmed: boolean,
    setIndex: number,
    exerciseIndex: number,
  ) => void
  deleteSet: (setIndex: number, exerciseIndex: number) => void
}
