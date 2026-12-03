import { useCallback } from 'react'

import type { Workout } from '@/entities/workout/model/types'

const useWorkoutCreate = (setWorkout: React.Dispatch<React.SetStateAction<Workout>>) => {
  const addSet = useCallback((exerciseIndex: number) => {
    setWorkout((prevWorkout) => {
      const exercises = prevWorkout.exercises?.map((exercise, index) => {
        if (exerciseIndex === index) {
          return exercise.timeMode === 'base'
            ? {
                ...exercise,
                sets: [
                  ...exercise.sets,
                  { id: crypto.randomUUID(), repetitions: null, weight: null, isConfirmed: false },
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
                    isConfirmed: false,
                  },
                ],
              }
        } else {
          return { ...exercise }
        }
      })

      return {
        ...prevWorkout,
        exercises,
      }
    })
  }, [])

  const addSetValues = useCallback(
    (
      repetitions: number | null,
      weight: number | null,
      confirmed: boolean,
      setIndex: number,
      exerciseIndex: number,
    ) => {
      setWorkout((prevWorkout) => {
        const exercises = prevWorkout.exercises?.map((exercise, ei) => {
          if (exerciseIndex === ei) {
            return {
              ...exercise,
              sets: exercise.sets.map((set, si) => {
                if (setIndex === si) {
                  return exercise.timeMode === 'base'
                    ? {
                        ...set,
                        repetitions,
                        weight,
                        isConfirmed: confirmed,
                      }
                    : {
                        ...set,
                        repetitions,
                        weight,
                        isConfirmed: confirmed,
                      }
                } else {
                  return set
                }
              }),
            }
          } else {
            return exercise
          }
        })

        return {
          ...prevWorkout,
          exercises,
        }
      })
    },
    [],
  )

  const deleteSet = useCallback((setIndex: number, exerciseIndex: number) => {
    setWorkout((prevWorkout) => {
      const exercises = prevWorkout.exercises?.map((exercise, ei) => {
        if (exerciseIndex !== ei) {
          return exercise
        }

        return {
          ...exercise,
          sets: exercise.sets.filter((_, si) => setIndex !== si),
        }
      })

      return {
        ...prevWorkout,
        exercises,
      }
    })
  }, [])

  const setExercise = useCallback(
    (exercise: { name: string; slug: string; timeMode: 'base' | 'custom' }) => {
      setWorkout((prevWorkout) => {
        const newExercise =
          exercise.timeMode === 'base'
            ? {
                ...exercise,
                id: crypto.randomUUID(),
                restTime: '03:00',
                sets: [
                  { id: crypto.randomUUID(), repetitions: null, weight: null, isConfirmed: false },
                ],
                isConfirmed: false,
              }
            : {
                ...exercise,
                id: crypto.randomUUID(),
                sets: [
                  {
                    id: crypto.randomUUID(),
                    repetitions: null,
                    weight: null,
                    restTime: '03:00',
                    isConfirmed: false,
                  },
                ],
                isConfirmed: false,
              }

        return {
          ...prevWorkout,
          exercises: [...prevWorkout.exercises, newExercise],
        }
      })
    },
    [],
  )

  const setExerciseConfirmed = useCallback((confirmed: boolean, exerciseIndex: number) => {
    setWorkout((prevWorkout) => {
      const exercises = prevWorkout.exercises.map((exercise, index) => {
        if (exerciseIndex === index) {
          return {
            ...exercise,
            isConfirmed: confirmed,
          }
        }

        return exercise
      })

      return {
        ...prevWorkout,
        exercises,
      }
    })
  }, [])

  const deleteExercise = useCallback((exerciseIndex: number) => {
    setWorkout((prevWorkout) => {
      const exercises = prevWorkout.exercises?.filter((_, index) => exerciseIndex !== index)

      return {
        ...prevWorkout,
        exercises,
      }
    })
  }, [])

  const setTime = useCallback(
    (time: string, setIndex: number | undefined, exerciseIndex: number) => {
      if (!(typeof setIndex === 'number')) {
        setWorkout((prevWorkout) => {
          const exercises = prevWorkout.exercises?.map((exercise, index) => {
            if (exerciseIndex === index) {
              return { ...exercise, restTime: time }
            }
            return exercise
          })

          return {
            ...prevWorkout,
            exercises,
          }
        })
      } else {
        setWorkout((prevWorkout) => {
          const exercises = prevWorkout.exercises?.map((exercise, index) => {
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
          })

          return {
            ...prevWorkout,
            exercises,
          }
        })
      }
    },
    [],
  )

  const setDate = useCallback((date: string | null) => {
    setWorkout((prevWorkout) => ({ ...prevWorkout, date }))
  }, [])

  const setName = useCallback((name: string | null) => {
    setWorkout((prevWorkout) => ({ ...prevWorkout, name }))
  }, [])

  return {
    addSet,
    addSetValues,
    deleteSet,
    setExercise,
    setExerciseConfirmed,
    deleteExercise,
    setTime,
    setDate,
    setName,
  }
}

export default useWorkoutCreate
