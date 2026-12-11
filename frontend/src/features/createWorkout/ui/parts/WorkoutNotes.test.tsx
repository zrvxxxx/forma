import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import type { Workout } from '@/entities/workout/model/types'

import WorkoutNotes from './WorkoutNotes'

const initialWorkout: Workout = {
  id: 'workout-1',
  name: null,
  date: null,
  review: null,
  nextNote: null,
  exercises: [],
}

const Harness = ({ nextWorkout, review }: { nextWorkout: boolean; review: boolean }) => {
  const [workout, setWorkout] = useState<Workout>(initialWorkout)

  return (
    <>
      <WorkoutNotes
        isNextWorkoutActive={nextWorkout}
        isWorkoutReviewActive={review}
        setWorkout={setWorkout}
      />
      <span data-testid="next">{workout.nextNote}</span>
      <span data-testid="review">{workout.review}</span>
    </>
  )
}

describe('WorkoutNotes', () => {
  it('renders nothing when both flags are off', () => {
    const { container } = render(<Harness nextWorkout={false} review={false} />)

    expect(container.querySelector('textarea')).toBeNull()
  })

  it('renders only the next workout note when requested', () => {
    render(<Harness nextWorkout={true} review={false} />)

    expect(screen.getByLabelText('Notes for next workout')).toBeInTheDocument()
    expect(screen.queryByLabelText('Review notes')).toBeNull()
  })

  it('renders both notes when requested', () => {
    render(<Harness nextWorkout={true} review={true} />)

    expect(screen.getByLabelText('Notes for next workout')).toBeInTheDocument()
    expect(screen.getByLabelText('Review notes')).toBeInTheDocument()
  })

  it('writes the confirmed next workout note into the workout', async () => {
    const user = userEvent.setup()
    render(<Harness nextWorkout={true} review={false} />)

    await user.type(screen.getByLabelText('Notes for next workout'), 'More volume')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(screen.getByTestId('next')).toHaveTextContent('More volume')
  })

  it('writes the confirmed review into the workout', async () => {
    const user = userEvent.setup()
    render(<Harness nextWorkout={false} review={true} />)

    await user.type(screen.getByLabelText('Review notes'), 'Solid session')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(screen.getByTestId('review')).toHaveTextContent('Solid session')
  })
})
