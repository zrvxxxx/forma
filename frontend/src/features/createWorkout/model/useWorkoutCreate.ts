import { useCallback } from 'react'

import type { Exercise } from '@/entities/exercise/model/types'

const useWorkoutCreate = (setExercises: React.Dispatch<React.SetStateAction<[] | Exercise[]>>) => {
  const addSet = useCallback((exerciseIndex: number) => {
    setExercises((prevExercises) =>
      prevExercises.map((exercise, index) => {
        if (exerciseIndex === index) {
          return exercise.timeMode === 'base'
            ? {
                ...exercise,
                sets: [
                  ...exercise.sets,
                  { id: crypto.randomUUID(), repetitions: null, weight: null },
                ],
              }
            : {
                ...exercise,
                sets: [
                  ...exercise.sets,
                  {
                    id: crypto.randomUUID(),
                    repetitions: null,
                    weight: null,
                    restTime: '03:00',
                  },
                ],
              }
        } else {
          return { ...exercise }
        }
      }),
    )
  }, [])

  const addSetValues = useCallback(
    (
      repetitions: number | null,
      weight: number | null,
      setIndex: number,
      exerciseIndex: number,
    ) => {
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
    },
    [],
  )

  const deleteSet = useCallback((setIndex: number, exerciseIndex: number) => {
    setExercises((prevExercises) =>
      prevExercises.map((exercise, ei) => {
        if (exerciseIndex !== ei) {
          return exercise
        }

        return {
          ...exercise,
          sets: exercise.sets.filter((_, si) => setIndex !== si),
        }
      }),
    )
  }, [])

  const setExercise = useCallback((exercise: { name: string; timeMode: 'base' | 'custom' }) => {
    setExercises((prevExercises) => {
      const newExercise =
        exercise.timeMode === 'base'
          ? {
              ...exercise,
              id: crypto.randomUUID(),
              restTime: '03:00',
              sets: [{ id: crypto.randomUUID(), repetitions: null, weight: null }],
            }
          : {
              ...exercise,
              id: crypto.randomUUID(),
              sets: [
                { id: crypto.randomUUID(), repetitions: null, weight: null, restTime: '03:00' },
              ],
            }

      return [...prevExercises, newExercise]
    })
  }, [])

  const deleteExercise = useCallback((exerciseIndex: number) => {
    setExercises((prevExercises) => prevExercises.filter((_, index) => exerciseIndex !== index))
  }, [])

  const setTime = useCallback(
    (time: string, setIndex: number | undefined, exerciseIndex: number) => {
      if (!(typeof setIndex === 'number')) {
        setExercises((prevExercises) =>
          prevExercises.map((exercise, index) => {
            if (exerciseIndex === index) {
              return { ...exercise, restTime: time }
            }
            return exercise
          }),
        )
      } else {
        setExercises((prevExercises) =>
          prevExercises.map((exercise, index) => {
            if (exerciseIndex === index) {
              return {
                ...exercise,
                sets: exercise.sets.map((set, i) => {
                  if (setIndex === i) {
                    return { ...set, restTime: time }
                  }

                  return set
                }),
              }
            }
            return exercise
          }),
        )
      }
    },
    [],
  )

  return {
    addSet,
    addSetValues,
    deleteSet,
    setExercise,
    deleteExercise,
    setTime,
  }
}

export default useWorkoutCreate
