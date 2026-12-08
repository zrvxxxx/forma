'use client'

import { useState } from 'react'

import ExerciseSelect from './parts/ExerciseSelect'
import ExerciseStatsChart from './parts/ExerciseStatsChart'

const ExerciseProgress = () => {
  const [selectedSlug, setSelectedSlug] = useState('')

  return (
    <>
      <ExerciseSelect value={selectedSlug} onChange={setSelectedSlug} />
      <ExerciseStatsChart slug={selectedSlug} />
    </>
  )
}

export default ExerciseProgress
