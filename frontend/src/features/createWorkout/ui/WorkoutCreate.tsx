'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import type { Exercise } from '@/entities/exercise/model/types'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'
import { ConfirmButton, PrimaryButton } from '@/shared/ui'

import useWorkoutControls from '../model/useWorkoutControls'
import useWorkoutCreate from '../model/useWorkoutCreate'

import WorkoutControls from './parts/WorkoutControls'
import styles from './WorkoutCreate.module.scss'

const NOTE_MAX_LENGTH = 500

const NOTE_FIELDS = [
  {
    key: 'nextWorkout',
    label: 'Notes for next workout',
    placeholder: 'Add a note for your next workout',
  },
  { key: 'review', label: 'Review notes', placeholder: 'Add your review of this workout' },
] as const

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const [notes, setNotes] = useState<Record<string, string>>({})

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; setIndex?: number; exerciseIndex: number }
  >(false)

  const { addSet, addSetValues, deleteSet, setExercise, deleteExercise, setTime } =
    useWorkoutCreate(setExercises)

  const { controls } = useWorkoutControls()

  const renderSets = (sets: Set[], exerciseIndex: number) => {
    return sets.map(({ restTime, id }, index) => (
      <SetInput
        restTime={restTime}
        timeMode={restTime ? 'custom' : 'base'}
        key={id}
        setIsModalActive={() =>
          setIsRestTimeModalActive({
            time: restTime ?? '',
            exerciseIndex,
            setIndex: index,
          })
        }
        addSetValues={(repetitions, weight) =>
          addSetValues(repetitions, weight, index, exerciseIndex)
        }
        deleteSet={() => deleteSet(index, exerciseIndex)}
      />
    ))
  }

  const renderExercises = () => {
    return exercises.map(({ name, timeMode, restTime = '01:00', sets, id }, index) => (
      <ExerciseBlock
        name={name}
        timeMode={timeMode}
        restTime={restTime}
        key={id}
        addSet={() => addSet(index)}
        setIsModalActive={() =>
          setIsRestTimeModalActive({
            time: restTime,
            exerciseIndex: index,
          })
        }
        deleteExercise={() => deleteExercise(index)}
      >
        {renderSets(sets, index)}
      </ExerciseBlock>
    ))
  }

  return (
    <>
      <WorkoutControls controls={controls} />

      <div className={styles.exercises}>{renderExercises()}</div>

      {isRestTimeModalActive ? (
        <RestTimeAddModal
          setIsModalActive={setIsRestTimeModalActive}
          initialTime={isRestTimeModalActive.time}
          setTime={(time) =>
            setTime(time, isRestTimeModalActive.setIndex, isRestTimeModalActive.exerciseIndex)
          }
        />
      ) : null}

      <div className={styles.notes}>
        {NOTE_FIELDS.map(({ key, label, placeholder }) => (
          <div className={styles.noteField} key={key}>
            <span className={styles.noteLabel}>{label}</span>
            <div className={styles.note}>
              <textarea
                className={styles.noteTextarea}
                placeholder={placeholder}
                aria-label={label}
                maxLength={NOTE_MAX_LENGTH}
                value={notes[key] ?? ''}
                onChange={(event) =>
                  setNotes((prevNotes) => ({ ...prevNotes, [key]: event.target.value }))
                }
                rows={2}
              />
              <ConfirmButton onClick={() => {}} />
            </div>
            <span className={styles.noteCounter}>
              {notes[key]?.length ?? 0}/{NOTE_MAX_LENGTH}
            </span>
          </div>
        ))}
      </div>

      <ExerciseAddModal setExercise={(exercise) => setExercise(exercise)} />

      <PrimaryButton text="Create workout" width="100%" onClick={() => {}} />
    </>
  )
}

export default WorkoutCreate
