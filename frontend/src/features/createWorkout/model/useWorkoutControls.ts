import { useCallback, useState } from 'react'

export interface Controls {
  slug: string
  isActive: boolean
  onClick: () => void
}

export type SlugTypes = (typeof INITIAL_CONTROLS)[number]['slug']

const INITIAL_CONTROLS: { slug: string; isActive: boolean }[] = [
  { slug: 'workoutName', isActive: false },
  { slug: 'workoutDate', isActive: false },
  { slug: 'nextWorkout', isActive: false },
  { slug: 'review', isActive: false },
]

const useWorkoutControls = () => {
  const [workoutControls, setWorkoutControls] =
    useState<{ slug: string; isActive: boolean }[]>(INITIAL_CONTROLS)

  const setControle = useCallback((index: number) => {
    setWorkoutControls((prev) =>
      prev.map((controle, i) => {
        if (index === i) {
          return {
            ...controle,
            isActive: !controle.isActive,
          }
        }

        return controle
      }),
    )
  }, [])

  const controls = workoutControls.map((controle, i) => ({
    ...controle,
    onClick: () => setControle(i),
  }))

  const getControls = (slug: SlugTypes) => {
    return controls.find((c) => c.slug === slug) ?? null
  }

  return {
    controls,
    getControls,
  }
}

export default useWorkoutControls
