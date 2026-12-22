import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { ExerciseInfo } from '@/entities/exercise/model/types'
import useExerciseQuery from '@/entities/exercise/model/useExerciseQuery'

import { getExercisePageCopy } from '../model/exercisePageData'

import ExercisePage, { ExerciseMedia } from './ExercisePage'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/entities/exercise/model/useExerciseQuery', () => ({
  default: vi.fn(),
}))

const useExerciseQueryMock = vi.mocked(useExerciseQuery)

const exercise: ExerciseInfo = {
  slug: 'squat',
  name: 'Squat',
  media: null,
  videoUrl: null,
  muscles: [
    { muscle: 'erector-spinae', group: 'back', role: 'stabilizer' },
    { muscle: 'rectus-abdominis', group: 'core', role: 'stabilizer' },
    { muscle: 'transversus-abdominis', group: 'core', role: 'stabilizer' },
    { muscle: 'gluteus-maximus', group: 'legs', role: 'agonist' },
    { muscle: 'rectus-femoris', group: 'legs', role: 'agonist' },
    { muscle: 'vastus-intermedius', group: 'legs', role: 'agonist' },
    { muscle: 'vastus-lateralis', group: 'legs', role: 'agonist' },
    { muscle: 'vastus-medialis', group: 'legs', role: 'agonist' },
    { muscle: 'adductor-magnus', group: 'legs', role: 'synergist' },
    { muscle: 'biceps-femoris', group: 'legs', role: 'synergist' },
    { muscle: 'semimembranosus', group: 'legs', role: 'synergist' },
    { muscle: 'semitendinosus', group: 'legs', role: 'synergist' },
    { muscle: 'soleus', group: 'legs', role: 'stabilizer' },
  ],
}

const mockQuery = (data: ExerciseInfo | null | undefined, isPending = false) => {
  useExerciseQueryMock.mockReturnValue({
    data,
    isPending,
  } as unknown as ReturnType<typeof useExerciseQuery>)
}

const getRoleCard = (name: string) => {
  const heading = screen.getByRole('heading', { level: 3, name })
  const card = heading.closest('section')

  expect(card).not.toBeNull()

  return card as HTMLElement
}

describe('ExercisePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the title and loading state while the exercise is loading', () => {
    mockQuery(undefined, true)

    render(<ExercisePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Exercise' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/exercises')
    expect(screen.getByRole('status', { name: 'Loading exercise' })).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('renders an empty state when the exercise is not found', () => {
    mockQuery(null)

    render(<ExercisePage />)

    expect(screen.getByText('Exercise not found')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('renders the exercise overview and back link from the API data', () => {
    mockQuery(exercise)

    render(<ExercisePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/exercises')

    const overview = screen.getByRole('region', { name: 'Legs' })
    expect(within(overview).getByText('Total muscles')).toBeInTheDocument()
    expect(within(overview).getByText('13')).toBeInTheDocument()
    expect(within(overview).getByText('5')).toBeInTheDocument()
    expect(within(overview).getByText('3')).toBeInTheDocument()
  })

  it('renders the full-width video placeholder at the bottom', () => {
    mockQuery(exercise)

    render(<ExercisePage />)

    const article = screen.getByRole('article')
    const video = within(article).getByRole('region', { name: 'Exercise video' })
    expect(article.lastElementChild).toBe(video)
    expect(within(video).getByText('Technique video')).toBeInTheDocument()
    expect(
      within(video).getByText('A demonstration of the exercise will appear here.'),
    ).toBeInTheDocument()
  })

  it('renders the exercise video when the API provides a video URL', () => {
    mockQuery({
      ...exercise,
      media: 'exercises/squat/video.mp4',
      videoUrl: 'https://media.example.com/exercises/squat/video.mp4',
    })

    render(<ExercisePage />)

    const video = screen.getByLabelText('Video player')
    expect(video).toHaveAttribute('src', 'https://media.example.com/exercises/squat/video.mp4')
    expect(screen.queryByText('Technique video')).not.toBeInTheDocument()
  })

  it('renders group and role distribution charts', () => {
    mockQuery(exercise)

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
    mockQuery(exercise)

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
