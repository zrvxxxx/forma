import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { getExercisePageCopy } from '../model/mockExercise'

import ExercisePage, { ExerciseMedia } from './ExercisePage'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

const getRoleCard = (name: string) => {
  const heading = screen.getByRole('heading', { level: 3, name })
  const card = heading.closest('section')

  expect(card).not.toBeNull()

  return card as HTMLElement
}

describe('ExercisePage', () => {
  it('renders the exercise overview and back link', () => {
    render(<ExercisePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/exercises')

    const overview = screen.getByRole('region', { name: 'Legs' })
    expect(within(overview).getByText('Total muscles')).toBeInTheDocument()
    expect(within(overview).getByText('13')).toBeInTheDocument()
    expect(within(overview).getByText('5')).toBeInTheDocument()
    expect(within(overview).getByText('3')).toBeInTheDocument()
  })

  it('renders the exercise description and full-width video placeholder at the bottom', () => {
    render(<ExercisePage />)

    const article = screen.getByRole('article')
    const video = within(article).getByRole('region', { name: 'Exercise video' })
    expect(article.lastElementChild).toBe(video)
    expect(within(video).getByText('Technique video')).toBeInTheDocument()
    expect(
      within(video).getByText('A demonstration of the exercise will appear here.'),
    ).toBeInTheDocument()

    const about = screen.getByRole('region', { name: 'About this exercise' })
    expect(within(about).getByText(/compound lower-body exercise/)).toBeInTheDocument()
    expect(within(about).getByText(/energy-demanding strength movements/)).toBeInTheDocument()
    expect(within(about).queryByText('Good to know')).not.toBeInTheDocument()
  })

  it('renders group and role distribution charts', () => {
    render(<ExercisePage />)

    const groupChart = screen.getByRole('region', { name: 'Distribution by group' })
    expect(within(groupChart).getByText('Legs')).toBeInTheDocument()
    expect(within(groupChart).getByText('90%')).toBeInTheDocument()
    expect(within(groupChart).getByText('10 muscles')).toBeInTheDocument()
    expect(within(groupChart).getByText('Core')).toBeInTheDocument()
    expect(within(groupChart).getByText('Back')).toBeInTheDocument()

    const roleChart = screen.getByRole('region', { name: 'Muscle roles' })
    expect(
      within(roleChart).getByRole('img', { name: 'Distribution of muscles by role' }),
    ).toBeInTheDocument()
    expect(within(roleChart).getByText('Agonists')).toBeInTheDocument()
    expect(within(roleChart).getByText('38%')).toBeInTheDocument()
    expect(within(roleChart).getAllByText('31%')).toHaveLength(2)
  })

  it('renders all muscles grouped by role with their group badges', () => {
    render(<ExercisePage />)

    expect(screen.getByRole('heading', { name: 'All muscles' })).toBeInTheDocument()
    expect(screen.getByText('13 muscles')).toBeInTheDocument()

    const agonists = getRoleCard('Agonists')
    expect(within(agonists).getAllByRole('listitem')).toHaveLength(5)
    expect(within(agonists).getByText('Rectus femoris')).toBeInTheDocument()
    expect(within(agonists).getByText('Gluteus maximus')).toBeInTheDocument()
    expect(within(agonists).getAllByText('Legs')).toHaveLength(5)

    const synergists = getRoleCard('Synergists')
    expect(within(synergists).getAllByRole('listitem')).toHaveLength(4)
    expect(within(synergists).getByText('Adductor magnus')).toBeInTheDocument()
    expect(within(synergists).getByText('Semimembranosus')).toBeInTheDocument()

    const stabilizers = getRoleCard('Stabilizers')
    expect(within(stabilizers).getAllByRole('listitem')).toHaveLength(4)
    expect(within(stabilizers).getByText('Soleus')).toBeInTheDocument()
    expect(within(stabilizers).getByText('Erector spinae')).toBeInTheDocument()
    expect(within(stabilizers).getAllByText('Legs')).toHaveLength(1)
    expect(within(stabilizers).getAllByText('Back')).toHaveLength(1)
    expect(within(stabilizers).getAllByText('Core')).toHaveLength(2)

    expect(screen.queryByRole('heading', { level: 3, name: 'Antagonists' })).not.toBeInTheDocument()
  })
})

describe('ExerciseMedia', () => {
  const media = getExercisePageCopy('en').media

  it('renders a placeholder when the exercise has no video', () => {
    render(<ExerciseMedia media={media} />)

    expect(screen.getByRole('region', { name: 'Exercise video' })).toBeInTheDocument()
    expect(screen.getByText('Technique video')).toBeInTheDocument()
    expect(screen.queryByLabelText('Video player')).not.toBeInTheDocument()
  })

  it('renders a video player with controls when a video URL is provided', () => {
    render(
      <ExerciseMedia
        media={media}
        videoUrl="/videos/exercises/squat.mp4"
        videoPoster="/videos/exercises/squat.jpg"
      />,
    )

    const video = screen.getByLabelText('Video player')

    expect(video.tagName).toBe('VIDEO')
    expect(video).toHaveAttribute('src', '/videos/exercises/squat.mp4')
    expect(video).toHaveAttribute('poster', '/videos/exercises/squat.jpg')
    expect(video).toHaveAttribute('controls')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('preload', 'metadata')
    expect(screen.queryByText('Technique video')).not.toBeInTheDocument()
  })
})
