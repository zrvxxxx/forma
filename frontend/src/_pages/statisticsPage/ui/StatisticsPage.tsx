'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { Container, Header } from '@/shared/ui'

import type { ExerciseSlug } from '../model/mockData'

import ActivityCalendarCard from './parts/ActivityCalendarCard'
import ExerciseSelect from './parts/ExerciseSelect'
import ExerciseStatsChart from './parts/ExerciseStatsChart'
import styles from './StatisticsPage.module.scss'

const StatisticsPage = () => {
  const t = useTranslations('statistics')
  const [selectedSlug, setSelectedSlug] = useState<ExerciseSlug | ''>('')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={t('title')} href="/" />

        <div className={styles.content}>
          <ActivityCalendarCard />
          <ExerciseSelect value={selectedSlug} onChange={setSelectedSlug} />
          <ExerciseStatsChart slug={selectedSlug} />
        </div>
      </Container>
    </main>
  )
}

export default StatisticsPage
