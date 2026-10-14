import type { Exercise } from '@/entities/exercise/model/types'

const useWorkoutCreate = (setExercises: React.Dispatch<React.SetStateAction<[] | Exercise[]>>) => {
  const addSetValues = (setIndex: number, exerciseIndex: number) => {
    return (repetitions: number | null, weight: number | null) =>
      setExercises((prevExercises) =>
        prevExercises.map((exercise, ei) => {
          if (exerciseIndex === ei) {
            return {
              ...exercise,
              sets: exercise.sets.map((set, si) => {
                if (setIndex === si) {
                  return exercise.timeMode === 'base'
                    ? {
                        id: set.id,
                        repetitions,
                        weight,
                      }
                    : {
                        ...set,
                        repetitions,
                        weight,
                      }
                } else {
                  return set
                }
              }),
            }
          } else {
            return exercise
          }
        }),
      )
  }

  return {
    addSetValues,
  }
}

export default useWorkoutCreate
