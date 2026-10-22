import NoteTextArea from '@/entities/note'
import type { Workout } from '@/entities/workout/model/types'

import useWorkoutNotes from '../../model/useWorkoutNotes'

import styles from './WorkoutNotes.module.scss'

const WorkoutNotes = ({
  isNextWorkoutActive,
  isWorkoutReviewActive,
  setWorkout,
}: {
  isNextWorkoutActive: boolean
  isWorkoutReviewActive: boolean
  setWorkout: React.Dispatch<React.SetStateAction<Workout>>
}) => {
  const { setReview, setNextNote } = useWorkoutNotes(setWorkout)

  const nextWorkoutNote = isNextWorkoutActive ? (
    <div className={styles.noteField} key={'nextWorkout'}>
      <span className={styles.noteLabel}>{'Notes for next workout'}</span>
      <NoteTextArea
        placeholder={'Add a note for your next workout'}
        ariaLabel={'Notes for next workout'}
        setText={(text: string) => setNextNote(text)}
      />
    </div>
  ) : null

  const workoutReviewNote = isWorkoutReviewActive ? (
    <div className={styles.noteField} key={'review'}>
      <span className={styles.noteLabel}>{'Review notes'}</span>
      <NoteTextArea
        placeholder={'Add your review of this workout'}
        ariaLabel={'Review notes'}
        setText={(text: string) => setReview(text)}
      />
    </div>
  ) : null

  if (!isNextWorkoutActive && !isWorkoutReviewActive) {
    return null
  }

  return (
    <div className={styles.notes}>
      {nextWorkoutNote}
      {workoutReviewNote}
    </div>
  )
}

export default WorkoutNotes
