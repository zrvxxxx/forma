import { useCallback, useState } from 'react'

const INITIAL_CONTROLS: { label: string; isActive: boolean }[] = [
  { label: 'Set workout date', isActive: false },
  { label: 'Mark for next workout', isActive: false },
  { label: 'Review workout', isActive: false },
]

const useWorkoutControls = () => {
  const [workoutControls, setWorkoutControls] =
    useState<{ label: string; isActive: boolean }[]>(INITIAL_CONTROLS)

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

  return {
    controls,
  }
}

export default useWorkoutControls
