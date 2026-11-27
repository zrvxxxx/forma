import { useTranslations } from 'next-intl'
import { memo } from 'react'

import type { Workout } from '@/entities/workout/model/types'
import { NoteTextarea } from '@/shared/ui'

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
  const t = useTranslations('features.createWorkout')

  const { setReview, setNextNote } = useWorkoutNotes(setWorkout)

  const nextWorkoutNote = isNextWorkoutActive ? (
    <div className={styles.noteField} key={'nextWorkout'}>
      <span className={styles.noteLabel}>{t('notesForNextWorkout')}</span>
      <NoteTextarea
        placeholder={t('addNoteForNextWorkout')}
        ariaLabel={t('notesForNextWorkout')}
        setText={setNextNote}
      />
    </div>
  ) : null

  const workoutReviewNote = isWorkoutReviewActive ? (
    <div className={styles.noteField} key={'review'}>
      <span className={styles.noteLabel}>{t('reviewNotes')}</span>
      <NoteTextarea
        placeholder={t('addYourReview')}
        ariaLabel={t('reviewNotes')}
        setText={setReview}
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

export default memo(WorkoutNotes)
