import type { Set } from '@/entities/set/model/types'
import SetInput from '@/entities/set/ui/SetInput'

const SetsList = ({
  sets,
  exerciseIndex,
  setIsModalActive,
  addSetValues,
  deleteSet,
}: {
  sets: Set[]
  exerciseIndex: number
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
}) => {
  return sets.map(({ restTime, id }, index) => (
    <SetInput
      index={index}
      exerciseIndex={exerciseIndex}
      restTime={restTime}
      timeMode={restTime ? 'custom' : 'base'}
      key={id}
      setIsModalActive={setIsModalActive}
      addSetValues={addSetValues}
      deleteSet={deleteSet}
    />
  ))
}

export default SetsList
