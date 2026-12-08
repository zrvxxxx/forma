'use client'

import { useState } from 'react'

import type { ExerciseSlug } from '@/_pages/statisticsPage/model/mockData'

import ExerciseSelect from './parts/ExerciseSelect'
import ExerciseStatsChart from './parts/ExerciseStatsChart'

const ExerciseProgress = () => {
  const [selectedSlug, setSelectedSlug] = useState<ExerciseSlug | ''>('')

  return (
    <>
      <ExerciseSelect value={selectedSlug} onChange={setSelectedSlug} />
      <ExerciseStatsChart slug={selectedSlug} />
    </>
  )
}

export default ExerciseProgress
