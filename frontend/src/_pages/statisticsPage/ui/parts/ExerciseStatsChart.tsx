import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  MOCK_EXERCISE_TYPES,
  getExerciseChartData,
  type ExerciseSlug,
} from '../../model/mockData'

import styles from './ExerciseStatsChart.module.scss'

interface ExerciseStatsChartProps {
  slug: ExerciseSlug | ''
}

const formatShortDate = (isoDate: string) => {
  const [, month, day] = isoDate.split('-')
  return `${day}.${month}`
}

const ExerciseStatsChart = ({ slug }: ExerciseStatsChartProps) => {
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

        <h2 className={styles.placeholderTitle}>Статистика упражнения</h2>
        <p className={styles.placeholderText}>
          Выберите упражнение выше — здесь появится график подходов, веса и качества.
        </p>
      </section>
    )
  }

  const sessionsCount = data.length
  const bestWeight = Math.max(...data.map((point) => point.totalWeight))
  const averageQuality = Math.round(
    data.reduce((sum, point) => sum + point.averageQuality, 0) / sessionsCount,
  )

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{exercise.nameRu}</h2>
          <p className={styles.caption}>
            {sessionsCount} тренировок в истории · динамика подходов, веса и качества
          </p>
        </div>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{sessionsCount}</span>
          <span className={styles.metricLabel}>тренировок</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{bestWeight} кг</span>
          <span className={styles.metricLabel}>лучший вес</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{averageQuality}%</span>
          <span className={styles.metricLabel}>среднее качество</span>
        </div>
      </div>

      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 4, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="statisticsSetsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={1} />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0.35} />
              </linearGradient>
              <linearGradient id="statisticsWeightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-success)" stopOpacity={1} />
                <stop offset="100%" stopColor="var(--color-success)" stopOpacity={0.3} />
              </linearGradient>
              <linearGradient id="statisticsQualityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity={1} />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.3} />
              </linearGradient>
            </defs>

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
              yAxisId="sets"
              allowDecimals={false}
              width={44}
              tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="value"
              orientation="right"
              width={52}
              tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              cursor={{ fill: 'var(--color-accent-soft)' }}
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

            <Bar
              yAxisId="sets"
              dataKey="setsCount"
              name="Подходы"
              fill="url(#statisticsSetsGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={18}
            />
            <Bar
              yAxisId="value"
              dataKey="totalWeight"
              name="Вес"
              unit=" кг"
              fill="url(#statisticsWeightGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={18}
            />
            <Bar
              yAxisId="value"
              dataKey="averageQuality"
              name="Качество"
              unit=" %"
              fill="url(#statisticsQualityGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default ExerciseStatsChart
