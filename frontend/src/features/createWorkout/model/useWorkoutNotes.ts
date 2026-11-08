import type { Workout } from '@/entities/workout/model/types'

const useWorkoutNotes = (setWorkout: React.Dispatch<React.SetStateAction<Workout>>) => {
  const setReview = (text?: string) => {
    setWorkout((prevWorkout) => ({ ...prevWorkout, review: text ?? null }))
  }

  const setNextNote = (text?: string) => {
    setWorkout((prevWorkout) => ({ ...prevWorkout, nextNote: text ?? null }))
  }

  return {
    setReview,
    setNextNote,
  }
}

export default useWorkoutNotes
