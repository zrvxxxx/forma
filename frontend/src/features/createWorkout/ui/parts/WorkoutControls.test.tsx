import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import WorkoutControls from './WorkoutControls'

describe('WorkoutControls', () => {
  it('renders a switch per control and toggles on click', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <WorkoutControls
        controls={[
          { slug: 'workoutName', isActive: true, onClick },
          { slug: 'review', isActive: false, onClick },
        ]}
      />,
    )

    const switches = screen.getAllByRole('switch')

    expect(switches).toHaveLength(2)
    expect(switches[0]).toHaveAttribute('aria-label', 'workoutName')
    expect(switches[1]).toHaveAttribute('aria-label', 'review')

    await user.click(switches[1])

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
