import NoteTextArea from '@/entities/note'

import styles from './WorkoutNotes.module.scss'

const WorkoutNotes = ({
  isNextWorkoutActive,
  isWorkoutReviewActive,
}: {
  isNextWorkoutActive: boolean
  isWorkoutReviewActive: boolean
}) => {
  if (!isNextWorkoutActive && !isWorkoutReviewActive) {
    return null
  }

  const nextWorkoutNote = isNextWorkoutActive ? (
    <div className={styles.noteField} key={'nextWorkout'}>
      <span className={styles.noteLabel}>{'Notes for next workout'}</span>
      <NoteTextArea
        placeholder={'Add a note for your next workout'}
        ariaLabel={'Notes for next workout'}
        onClick={() => {}}
      />
    </div>
  ) : null

  const workoutReviewNote = isWorkoutReviewActive ? (
    <div className={styles.noteField} key={'review'}>
      <span className={styles.noteLabel}>{'Review notes'}</span>
      <NoteTextArea
        placeholder={'Add your review of this workout'}
        ariaLabel={'Review notes'}
        onClick={() => {}}
      />
    </div>
  ) : null

  return (
    <div className={styles.notes}>
      {nextWorkoutNote}
      {workoutReviewNote}
    </div>
  )
}

export default WorkoutNotes
