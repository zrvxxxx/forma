'use client'

import { useTranslations } from 'next-intl'
import { useMemo, useState, useSyncExternalStore } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  filterExerciseHistoryByWeekdays,
  filterExerciseHistoryByWorkoutName,
  getExerciseChartData,
  getExerciseHistoryWorkoutNames,
  normalizeExerciseHistorySessions,
  WEEKDAYS,
} from '../../model/exerciseChartData'
import type { Weekday } from '../../model/exerciseChartData'
import useMyExerciseHistoryQuery from '../../model/useMyExerciseHistoryQuery'
import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import styles from './ExerciseStatsChart.module.scss'
import ExerciseStatsChartSkeleton from './ExerciseStatsChart.skeleton'

interface ExerciseStatsChartProps {
  slug: string
}

type StatsPeriod = 'month' | 'halfYear' | 'year'

const PERIODS: StatsPeriod[] = ['month', 'halfYear', 'year']

const PERIOD_DAYS: Record<StatsPeriod, number> = {
  month: 30,
  halfYear: 183,
  year: 365,
}

const MIN_STATS_DAYS = 5

const PERIOD_MIN_DAYS: Record<StatsPeriod, number> = {
  month: MIN_STATS_DAYS,
  halfYear: 31,
  year: 184,
}

type SeriesKey = 'repetitions' | 'weight' | 'efficiency' | 'time'

interface SeriesDefinition {
  key: SeriesKey
  labelKey: string
  descriptionKey: string
  color: string
}

const SERIES: SeriesDefinition[] = [
  {
    key: 'repetitions',
    labelKey: 'chart.series.repetitions',
    descriptionKey: 'chart.descriptions.repetitions',
    color: 'var(--color-accent)',
  },
  {
    key: 'weight',
    labelKey: 'chart.series.weight',
    descriptionKey: 'chart.descriptions.weight',
    color: 'var(--color-success)',
  },
  {
    key: 'efficiency',
    labelKey: 'chart.series.efficiency',
    descriptionKey: 'chart.descriptions.efficiency',
    color: '#60a5fa',
  },
  {
    key: 'time',
    labelKey: 'chart.series.time',
    descriptionKey: 'chart.descriptions.time',
    color: '#f59e0b',
  },
]

const AXIS_PADDING_FACTORS = {
  repetitions: 1.8,
  weight: 1.35,
  efficiency: 1.4,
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

const ChartPlaceholder = ({ title, text }: { title: string; text: string }) => (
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

    <h2 className={styles.placeholderTitle}>{title}</h2>
    <p className={styles.placeholderText}>{text}</p>
  </section>
)

const MOBILE_VIEWPORT_QUERY = '(max-width: 639px)'

const subscribeToMobileViewport = (onStoreChange: () => void) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }

  const mediaQuery = window.matchMedia(MOBILE_VIEWPORT_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)

  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getMobileViewportSnapshot = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(MOBILE_VIEWPORT_QUERY).matches

const getMobileViewportServerSnapshot = () => false

const useIsMobileViewport = () =>
  useSyncExternalStore(
    subscribeToMobileViewport,
    getMobileViewportSnapshot,
    getMobileViewportServerSnapshot,
  )

const ExerciseStatsChart = ({ slug }: ExerciseStatsChartProps) => {
  const t = useTranslations('statistics')
  const isMobileViewport = useIsMobileViewport()
  const { data: exercises, isPending: isExercisesPending } = useMyExercisesQuery()
  const { data: history, isPending } = useMyExerciseHistoryQuery(slug)
  const [selectedPeriod, setSelectedPeriod] = useState<StatsPeriod | null>(null)
  const [selectedWorkoutName, setSelectedWorkoutName] = useState('')
  const [selectedWeekdays, setSelectedWeekdays] = useState<Set<Weekday>>(() => new Set())
  const [hiddenSeries, setHiddenSeries] = useState<Set<SeriesKey>>(() => new Set())
  const [hoveredSeries, setHoveredSeries] = useState<SeriesKey | null>(null)

  const exercise = exercises?.find((option) => option.slug === slug)
  const sessions = useMemo(() => history ?? [], [history])
  const workoutNames = useMemo(() => getExerciseHistoryWorkoutNames(sessions), [sessions])
  const activeWorkoutName = workoutNames.includes(selectedWorkoutName) ? selectedWorkoutName : ''
  const nameFilteredSessions = useMemo(
    () => filterExerciseHistoryByWorkoutName(sessions, activeWorkoutName),
    [sessions, activeWorkoutName],
  )
  const filteredSessions = useMemo(
    () => filterExerciseHistoryByWeekdays(nameFilteredSessions, selectedWeekdays),
    [nameFilteredSessions, selectedWeekdays],
  )
  const {
    points: data,
    hasWeight,
    hasRepetitions,
  } = useMemo(
    () => getExerciseChartData(normalizeExerciseHistorySessions(filteredSessions)),
    [filteredSessions],
  )

  const isHistoryPending = Boolean(slug) && isPending
  const allSessionDays = useMemo(
    () => new Set(sessions.map((session) => session.date)).size,
    [sessions],
  )
  const sessionDays = new Set(data.map((point) => point.date)).size
  const isEmpty = !slug

  if (isExercisesPending || isHistoryPending) {
    return <ExerciseStatsChartSkeleton label={t('chart.loadingTitle')} />
  }

  if (isEmpty || allSessionDays < MIN_STATS_DAYS) {
    return (
      <ChartPlaceholder
        title={isEmpty ? t('chart.emptyTitle') : t('chart.notEnoughTitle')}
        text={isEmpty ? t('chart.emptyText') : t('chart.notEnoughText')}
      />
    )
  }

  const hasEnoughSessions = sessionDays >= MIN_STATS_DAYS
  const defaultPeriod: StatsPeriod =
    sessionDays >= PERIOD_MIN_DAYS.year
      ? 'year'
      : sessionDays >= PERIOD_MIN_DAYS.halfYear
        ? 'halfYear'
        : 'month'
  const period = selectedPeriod ?? defaultPeriod
  const isPeriodUnavailable = sessionDays < PERIOD_MIN_DAYS[period]

  const hasEfficiency = hasWeight || hasRepetitions
  const availableSeries = SERIES.filter((series) => {
    if (series.key === 'repetitions') {
      return hasRepetitions
    }

    if (series.key === 'weight') {
      return hasWeight
    }

    if (series.key === 'efficiency') {
      return hasEfficiency
    }

    return true
  })

  const sessionsCount = data.length
  const bestWeight = sessionsCount > 0 ? Math.max(...data.map((point) => point.averageWeight)) : 0
  const averageEfficiency =
    sessionsCount > 0
      ? Math.round(data.reduce((sum, point) => sum + point.efficiency, 0) / sessionsCount)
      : 0
  const hoveredSeriesDefinition = SERIES.find((series) => series.key === hoveredSeries)
  const seriesDescription = hoveredSeriesDefinition
    ? t(hoveredSeriesDefinition.descriptionKey)
    : t('chart.legendHint')
  const today = new Date().toISOString().slice(0, 10)
  const periodStart = shiftDate(today, -(PERIOD_DAYS[period] - 1))
  const visibleData = data.filter((point) => point.date >= periodStart && point.date <= today)
  const showDots = !isMobileViewport || visibleData.length <= 12
  const dotRadius = isMobileViewport ? 2.5 : 3
  const activeDotRadius = isMobileViewport ? 4 : 5

  const repetitionsDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.totalRepetitions)),
    AXIS_PADDING_FACTORS.repetitions,
  )
  const weightDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.averageWeight)),
    AXIS_PADDING_FACTORS.weight,
    5,
  )
  const efficiencyDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.efficiency)),
    AXIS_PADDING_FACTORS.efficiency,
  )
  const timeDomainMax = getPaddedMax(
    Math.max(...visibleData.map((point) => point.timeSpent)),
    AXIS_PADDING_FACTORS.time,
    1,
  )

  const toggleSeries = (key: SeriesKey) => {
    setHiddenSeries((current) => {
      const next = new Set(current)

      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }

      return next
    })
  }

  const periodLabels: Record<StatsPeriod, string> = {
    month: t('chart.periods.month'),
    halfYear: t('chart.periods.halfYear'),
    year: t('chart.periods.year'),
  }
  const periodRequirementKey =
    period === 'year' ? 'chart.periodRequirements.year' : 'chart.periodRequirements.halfYear'

  const handleWorkoutNameChange = (name: string) => {
    setSelectedWorkoutName(name)
    setSelectedPeriod(null)
  }

  const toggleWeekday = (weekday: Weekday) => {
    setSelectedWeekdays((current) => {
      const next = new Set(current)

      if (next.has(weekday)) {
        next.delete(weekday)
      } else {
        next.add(weekday)
      }

      return next
    })
    setSelectedPeriod(null)
  }

  const clearWeekdays = () => {
    if (selectedWeekdays.size === 0) {
      return
    }

    setSelectedWeekdays(new Set())
    setSelectedPeriod(null)
  }

  const header = (
    <div className={styles.header}>
      <div>
        <h2 className={styles.title}>{exercise?.name ?? slug}</h2>
        <p className={styles.caption}>{t('chart.caption', { count: sessionsCount })}</p>
      </div>

      <div className={styles.controls}>
        {workoutNames.length > 0 ? (
          <label className={styles.filter}>
            <span className={styles.filterLabel}>{t('chart.filters.workoutNameLabel')}</span>

            <span className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={activeWorkoutName}
                aria-label={t('chart.filters.workoutNameLabel')}
                onChange={(event) => handleWorkoutNameChange(event.target.value)}
              >
                <option value="">{t('chart.filters.allWorkoutNames')}</option>
                {workoutNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>

              <span className={styles.chevron} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width={14}
                  height={14}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </span>
          </label>
        ) : null}

        <div className={styles.periods} role="group" aria-label={t('chart.periodLabel')}>
          {PERIODS.map((value) => (
            <button
              key={value}
              type="button"
              className={`${styles.periodButton} ${
                period === value ? styles.periodButtonActive : ''
              }`}
              aria-pressed={period === value}
              onClick={() => setSelectedPeriod(value)}
            >
              {periodLabels[value]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  const weekdayFilter = (
    <div className={styles.weekdayFilters}>
      <span className={styles.filterLabel}>{t('chart.filters.weekdaysLabel')}</span>

      <div className={styles.weekdays} role="group" aria-label={t('chart.filters.weekdaysLabel')}>
        <button
          type="button"
          className={`${styles.periodButton} ${
            selectedWeekdays.size === 0 ? styles.periodButtonActive : ''
          }`}
          aria-pressed={selectedWeekdays.size === 0}
          onClick={clearWeekdays}
        >
          {t('chart.filters.allWeekdays')}
        </button>

        {WEEKDAYS.map((weekday) => {
          const isSelected = selectedWeekdays.has(weekday)
          const fullLabel = t(`chart.filters.weekdayFull.${weekday}`)

          return (
            <button
              key={weekday}
              type="button"
              className={`${styles.periodButton} ${isSelected ? styles.periodButtonActive : ''}`}
              aria-label={fullLabel}
              aria-pressed={isSelected}
              title={fullLabel}
              onClick={() => toggleWeekday(weekday)}
            >
              {t(`chart.filters.weekdayShort.${weekday}`)}
            </button>
          )
        })}
      </div>
    </div>
  )

  if (!hasEnoughSessions) {
    return (
      <section className={styles.card}>
        {header}
        {weekdayFilter}

        <p className={styles.filteredEmpty}>{t('chart.filters.notEnoughForFilters')}</p>
      </section>
    )
  }

  return (
    <section className={styles.card}>
      {header}
      {weekdayFilter}

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{sessionsCount}</span>
          <span className={styles.metricLabel}>{t('chart.metrics.sessions')}</span>
        </div>
        {hasWeight ? (
          <div className={styles.metric}>
            <span className={styles.metricValue}>
              {t('chart.metrics.weightValue', { value: bestWeight })}
            </span>
            <span className={styles.metricLabel}>{t('chart.metrics.bestWeight')}</span>
          </div>
        ) : null}
        {hasEfficiency ? (
          <div className={styles.metric}>
            <span className={styles.metricValue}>
              {t('chart.metrics.efficiencyValue', { value: averageEfficiency })}
            </span>
            <span className={styles.metricLabel}>{t('chart.metrics.averageEfficiency')}</span>
          </div>
        ) : null}
      </div>

      <div className={styles.chart}>
        {isPeriodUnavailable ? (
          <p className={styles.noData}>{t(periodRequirementKey)}</p>
        ) : visibleData.length === 0 ? (
          <p className={styles.noData}>{t('chart.noDataForPeriod')}</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={visibleData}
              margin={{
                top: isMobileViewport ? 12 : 16,
                right: isMobileViewport ? 2 : 0,
                bottom: 0,
                left: isMobileViewport ? 0 : 6,
              }}
            >
              <CartesianGrid stroke="var(--color-grid)" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => formatShortDate(String(value))}
                interval="preserveStartEnd"
                minTickGap={isMobileViewport ? 20 : 16}
                tick={{ fill: 'var(--color-text-muted)', fontSize: isMobileViewport ? 10 : 12 }}
                tickLine={false}
                axisLine={{ stroke: 'var(--color-border)' }}
                dy={isMobileViewport ? 6 : 8}
              />
              {hasRepetitions ? (
                <YAxis
                  yAxisId="repetitions"
                  domain={[0, repetitionsDomainMax]}
                  allowDecimals={false}
                  tickCount={4}
                  width={isMobileViewport ? 34 : 44}
                  tick={{ fill: 'var(--color-text-muted)', fontSize: isMobileViewport ? 10 : 12 }}
                  tickLine={false}
                  tickMargin={isMobileViewport ? 4 : 6}
                  axisLine={false}
                />
              ) : null}
              {hasWeight ? (
                <YAxis
                  yAxisId="weight"
                  orientation="right"
                  domain={[0, weightDomainMax]}
                  width={isMobileViewport ? 40 : 52}
                  tick={{ fill: 'var(--color-text-muted)', fontSize: isMobileViewport ? 10 : 12 }}
                  tickLine={false}
                  tickMargin={isMobileViewport ? 4 : 6}
                  axisLine={false}
                />
              ) : null}
              <YAxis
                yAxisId="efficiency"
                orientation="left"
                width={0}
                domain={[0, efficiencyDomainMax]}
                hide
              />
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
              {hasRepetitions ? (
                <Line
                  yAxisId="repetitions"
                  hide={hiddenSeries.has('repetitions')}
                  type="monotone"
                  dataKey="totalRepetitions"
                  name={t('chart.series.repetitions')}
                  stroke="var(--color-accent)"
                  strokeWidth={2.5}
                  dot={
                    showDots ? { r: dotRadius, fill: 'var(--color-accent)', strokeWidth: 0 } : false
                  }
                  activeDot={{ r: activeDotRadius }}
                />
              ) : null}
              {hasWeight ? (
                <Line
                  yAxisId="weight"
                  hide={hiddenSeries.has('weight')}
                  type="monotone"
                  dataKey="averageWeight"
                  name={t('chart.series.weight')}
                  stroke="var(--color-success)"
                  strokeWidth={2.5}
                  dot={
                    showDots ? { r: dotRadius, fill: 'var(--color-success)', strokeWidth: 0 } : false
                  }
                  activeDot={{ r: activeDotRadius }}
                />
              ) : null}
              {hasEfficiency ? (
                <Line
                  yAxisId="efficiency"
                  hide={hiddenSeries.has('efficiency')}
                  type="monotone"
                  dataKey="efficiency"
                  name={t('chart.series.efficiency')}
                  stroke="#60a5fa"
                  strokeWidth={2.5}
                  dot={showDots ? { r: dotRadius, fill: '#60a5fa', strokeWidth: 0 } : false}
                  activeDot={{ r: activeDotRadius }}
                />
              ) : null}
              <Line
                yAxisId="time"
                hide={hiddenSeries.has('time')}
                type="monotone"
                dataKey="timeSpent"
                name={t('chart.series.time')}
                stroke="#f59e0b"
                strokeWidth={2.5}
                dot={showDots ? { r: dotRadius, fill: '#f59e0b', strokeWidth: 0 } : false}
                activeDot={{ r: activeDotRadius }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className={styles.legend} role="group" aria-label={t('chart.legendLabel')}>
        {availableSeries.map((series) => {
          const isHidden = hiddenSeries.has(series.key)

          return (
            <button
              key={series.key}
              type="button"
              className={`${styles.legendItem} ${isHidden ? styles.legendItemHidden : ''}`}
              aria-pressed={!isHidden}
              onClick={() => toggleSeries(series.key)}
              onMouseEnter={() => setHoveredSeries(series.key)}
              onMouseLeave={() => setHoveredSeries(null)}
              onFocus={() => setHoveredSeries(series.key)}
              onBlur={() => setHoveredSeries(null)}
            >
              <span
                className={styles.legendDot}
                style={{ backgroundColor: series.color }}
                aria-hidden="true"
              />
              {t(series.labelKey)}
            </button>
          )
        })}
      </div>

      <p className={styles.legendDescription} aria-live="polite">
        {seriesDescription}
      </p>
    </section>
  )
}

export default ExerciseStatsChart
