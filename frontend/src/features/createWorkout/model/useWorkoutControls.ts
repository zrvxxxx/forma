import { useCallback, useState } from 'react'

const INITIAL_CONTROLS: { slug: string; label: string; isActive: boolean }[] = [
  { slug: 'workoutDate', label: 'Set workout date', isActive: false },
  { slug: 'nextWorkout', label: 'Mark for next workout', isActive: false },
  { slug: 'review', label: 'Review workout', isActive: false },
]

const useWorkoutControls = () => {
  const [workoutControls, setWorkoutControls] =
    useState<{ slug: string; label: string; isActive: boolean }[]>(INITIAL_CONTROLS)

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

  const getControls = (slug: (typeof INITIAL_CONTROLS)[number]['slug']) => {
    return controls.find((c) => c.slug === slug) ?? null
  }

  return {
    controls,
    getControls
  }
}

export default useWorkoutControls
