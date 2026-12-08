'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  MOCK_EXERCISE_TYPES,
  getExerciseChartData,
  type ExerciseSlug,
} from '@/_pages/statisticsPage/model/mockData'

import styles from './ExerciseStatsChart.module.scss'

interface ExerciseStatsChartProps {
  slug: ExerciseSlug | ''
}

type StatsPeriod = 'month' | 'halfYear' | 'year'

const PERIODS: StatsPeriod[] = ['month', 'halfYear', 'year']

const PERIOD_DAYS: Record<StatsPeriod, number> = {
  month: 31,
  halfYear: 183,
  year: 365,
}

const AXIS_PADDING_FACTORS = {
  repetitions: 1.8,
  weight: 1.35,
  intensity: 1.4,
  time: 1.6,
} as const

const getPaddedMax = (maxValue: number, factor: number, step = 1) =>
  Math.max(step, Math.ceil((maxValue * factor) / step) * step)

const formatShortDate = (isoDate: string) => {
  const [, month, day] = isoDate.split('-')
  return `${day}.${month}`
}

const shiftDate = (isoDate: string, days: number) => {
  const date = new Date(`${isoDate}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

const ExerciseStatsChart = ({ slug }: ExerciseStatsChartProps) => {
  const t = useTranslations('statistics')
  const locale = useLocale()
  const [period, setPeriod] = useState<StatsPeriod>('year')

  const exercise = MOCK_EXERCISE_TYPES.find((option) => option.slug === slug)
  const data = slug ? getExerciseChartData(slug) : []

  if (!exercise || data.length === 0) {
    return (
      <section className={`${styles.card} ${styles.placeholder}`}>
        <span className={styles.placeholderIcon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={24}
            height={24}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 3v18h18" />
            <path d="M7 16v-5" />
            <path d="M12 16V7" />
            <path d="M17 16v-8" />
          </svg>
        </span>

        <h2 className={styles.placeholderTitle}>{t('chart.emptyTitle')}</h2>
        <p className={styles.placeholderText}>{t('chart.emptyText')}</p>
      </section>
    )
  }

  const sessionsCount = data.length
  const bestWeight = Math.max(...data.map((point) => point.averageWeight))
  const averageIntensity = Math.round(
    data.reduce((sum, point) => sum + point.intensity, 0) / sessionsCount,
  )
  const lastDate = data[data.length - 1].performedOn
  const periodStart = shiftDate(lastDate, -PERIOD_DAYS[period])
  const visibleData = data.filter((point) => point.performedOn >= periodStart)

  const repetitionsDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.totalRepetitions)),
    AXIS_PADDING_FACTORS.repetitions,
  )
  const weightDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.averageWeight)),
    AXIS_PADDING_FACTORS.weight,
    5,
  )
  const intensityDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.intensity)),
    AXIS_PADDING_FACTORS.intensity,
  )
  const timeDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.timeSpent)),
    AXIS_PADDING_FACTORS.time,
    1,
  )

  const periodLabels: Record<StatsPeriod, string> = {
    month: t('chart.periods.month'),
    halfYear: t('chart.periods.halfYear'),
    year: t('chart.periods.year'),
  }

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{locale === 'en' ? exercise.nameEn : exercise.nameRu}</h2>
          <p className={styles.caption}>{t('chart.caption', { count: sessionsCount })}</p>
        </div>

        <div className={styles.periods} role="group" aria-label={t('chart.periodLabel')}>
          {PERIODS.map((value) => (
            <button
              key={value}
              type="button"
              className={`${styles.periodButton} ${
                period === value ? styles.periodButtonActive : ''
              }`}
              aria-pressed={period === value}
              onClick={() => setPeriod(value)}
            >
              {periodLabels[value]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{sessionsCount}</span>
          <span className={styles.metricLabel}>{t('chart.metrics.sessions')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>
            {t('chart.metrics.weightValue', { value: bestWeight })}
          </span>
          <span className={styles.metricLabel}>{t('chart.metrics.bestWeight')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>
            {t('chart.metrics.intensityValue', { value: averageIntensity })}
          </span>
          <span className={styles.metricLabel}>{t('chart.metrics.averageIntensity')}</span>
        </div>
      </div>

      <div className={styles.chart}>
        {visibleData.length === 0 ? (
          <p className={styles.noData}>{t('chart.noDataForPeriod')}</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={visibleData} margin={{ top: 16, right: 4, bottom: 0, left: -16 }}>
              <CartesianGrid stroke="var(--color-grid)" vertical={false} />
              <XAxis
                dataKey="performedOn"
                tickFormatter={(value) => formatShortDate(String(value))}
                interval="preserveStartEnd"
                minTickGap={16}
                tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: 'var(--color-border)' }}
                dy={8}
              />
              <YAxis
                yAxisId="repetitions"
                domain={[0, repetitionsDomainMax]}
                allowDecimals={false}
                width={44}
                tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                tickLine={false}
                tickMargin={6}
                axisLine={false}
              />
              <YAxis
                yAxisId="weight"
                orientation="right"
                domain={[0, weightDomainMax]}
                width={52}
                tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis yAxisId="intensity" orientation="left" width={0} domain={[0, intensityDomainMax]} hide />
              <YAxis yAxisId="time" orientation="left" width={0} domain={[0, timeDomainMax]} hide />

              <Tooltip
                cursor={{ stroke: 'var(--color-border-strong)', strokeDasharray: '4 4' }}
                contentStyle={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                  color: 'var(--color-text)',
                  fontSize: 12,
                }}
                labelStyle={{ color: 'var(--color-text-muted)' }}
                itemStyle={{ color: 'var(--color-text)' }}
                labelFormatter={(value) => formatShortDate(String(value))}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, color: 'var(--color-text-muted)' }}
              />

              <Line
                yAxisId="repetitions"
                type="monotone"
                dataKey="totalRepetitions"
                name={t('chart.series.repetitions')}
                stroke="var(--color-accent)"
                strokeWidth={2.5}
                dot={{ r: 3, fill: 'var(--color-accent)', strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
              <Line
                yAxisId="weight"
                type="monotone"
                dataKey="averageWeight"
                name={t('chart.series.weight')}
                stroke="var(--color-success)"
                strokeWidth={2.5}
                dot={{ r: 3, fill: 'var(--color-success)', strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
              <Line
                yAxisId="intensity"
                type="monotone"
                dataKey="intensity"
                name={t('chart.series.intensity')}
                stroke="#60a5fa"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#60a5fa', strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
              <Line
                yAxisId="time"
                type="monotone"
                dataKey="timeSpent"
                name={t('chart.series.time')}
                stroke="#f59e0b"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#f59e0b', strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  )
}

export default ExerciseStatsChart
