'use client'

import { useTranslations } from 'next-intl'
import { useMemo } from 'react'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import type { WorkoutDetailsExercise } from '@/entities/workout/model/types'

import { getMuscleGroupChartData } from '../../model/muscleGroupChartData'

import styles from './MuscleGroupChart.module.scss'

const MuscleGroupChart = ({ exercises }: { exercises: WorkoutDetailsExercise[] }) => {
  const t = useTranslations('entities.workout')

  const chartData = useMemo(() => getMuscleGroupChartData(exercises), [exercises])
  const hasData = chartData.some((point) => point.rawValue > 0)

  return (
    <section className={styles.card} aria-labelledby="workout-muscles-title">
      <header className={styles.header}>
        <div>
          <h2 id="workout-muscles-title" className={styles.title}>
            {t('muscleLoad')}
          </h2>
          <p className={styles.caption}>{t('muscleLoadCaption')}</p>
        </div>
      </header>

      {hasData ? (
        <div className={styles.chart}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} outerRadius="72%">
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis
                dataKey="group"
                tickFormatter={(group) => t(`muscleGroups.${group}`)}
                tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                  color: 'var(--color-text)',
                  fontSize: 12,
                }}
                labelStyle={{ color: 'var(--color-text-muted)' }}
                itemStyle={{ color: 'var(--color-text)' }}
                labelFormatter={(group) => t(`muscleGroups.${group}`)}
                formatter={(value) => [`${value}%`, t('muscleLoadValue')]}
              />
              <Radar
                dataKey="value"
                name={t('muscleLoadValue')}
                stroke="var(--color-accent)"
                fill="var(--color-accent)"
                fillOpacity={0.35}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className={styles.state}>{t('muscleLoadEmpty')}</p>
      )}
    </section>
  )
}

export default MuscleGroupChart
