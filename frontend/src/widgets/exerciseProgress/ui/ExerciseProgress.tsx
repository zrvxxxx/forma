'use client'

import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Suspense, useState } from 'react'

import ExerciseSelect from './parts/ExerciseSelect'
import ExerciseStatsChartSkeleton from './parts/ExerciseStatsChart.skeleton'

const ExerciseStatsChart = dynamic(() => import('./parts/ExerciseStatsChart'))

const ExerciseProgress = () => {
  const commonT = useTranslations('common')
  const [selectedSlug, setSelectedSlug] = useState('')

  return (
    <>
      <ExerciseSelect value={selectedSlug} onChange={setSelectedSlug} />
      <Suspense fallback={<ExerciseStatsChartSkeleton label={commonT('loading')} />}>
        <ExerciseStatsChart slug={selectedSlug} />
      </Suspense>
    </>
  )
}

export default ExerciseProgress
