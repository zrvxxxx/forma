import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { getExercisePageCopy } from '../../model/exercisePageData'

import ExerciseMedia from './ExerciseMedia'

describe('ExerciseMedia', () => {
  const media = getExercisePageCopy('en').media

  it('renders nothing when the exercise has no video', () => {
    const { container } = render(<ExerciseMedia media={media} videoUrl={null} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a video player with controls when a video URL is provided', () => {
    render(<ExerciseMedia media={media} videoUrl="/videos/exercises/squat.mp4" />)

    const video = screen.getByLabelText('Video player')

    expect(video.tagName).toBe('VIDEO')
    expect(video).toHaveAttribute('src', '/videos/exercises/squat.mp4')
    expect(video).toHaveAttribute('controls')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('preload', 'metadata')
  })
})
