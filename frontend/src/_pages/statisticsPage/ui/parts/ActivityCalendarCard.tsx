'use client'

import { useTheme } from 'next-themes'
import { ActivityCalendar } from 'react-activity-calendar'

import { MOCK_ACTIVITY } from '../../model/mockData'

import styles from './ActivityCalendarCard.module.scss'

const MONTHS = [
  'Янв',
  'Фев',
  'Мар',
  'Апр',
  'Май',
  'Июн',
  'Июл',
  'Авг',
  'Сен',
  'Окт',
  'Ноя',
  'Дек',
]

const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']

const DARK_THEME = ['#121212', '#2b1b4d', '#4c2a85', '#6d3fc0', '#9f7aea']
const LIGHT_THEME = ['#ececec', '#ede9fe', '#ddd6fe', '#a78bfa', '#7c3aed']

const ActivityCalendarCard = () => {
  const { resolvedTheme } = useTheme()
  const totalWorkouts = MOCK_ACTIVITY.reduce((sum, activity) => sum + activity.count, 0)
  const activeDays = MOCK_ACTIVITY.filter((activity) => activity.count > 0).length
  const averagePerWeek = Math.round(totalWorkouts / 52)

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Активность</h2>
          <p className={styles.caption}>История тренировок за последний год.</p>
        </div>

        <span className={styles.streak}>
          <span className={styles.streakDot} aria-hidden="true" />
          {activeDays} активных дней
        </span>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{totalWorkouts}</span>
          <span className={styles.metricLabel}>тренировок</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{activeDays}</span>
          <span className={styles.metricLabel}>дней с нагрузкой</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{averagePerWeek}</span>
          <span className={styles.metricLabel}>в среднем за неделю</span>
        </div>
      </div>

      <div className={styles.calendar}>
        <ActivityCalendar
          data={MOCK_ACTIVITY}
          blockSize={11}
          blockMargin={3}
          blockRadius={3}
          fontSize={12}
          colorScheme={resolvedTheme === 'light' ? 'light' : 'dark'}
          showTotalCount={false}
          showWeekdayLabels={['mon', 'wed', 'fri']}
          weekStart={1}
          labels={{
            months: MONTHS,
            weekdays: WEEKDAYS,
            legend: { less: 'Меньше', more: 'Больше' },
          }}
          theme={{ light: LIGHT_THEME, dark: DARK_THEME }}
        />
      </div>
    </section>
  )
}

export default ActivityCalendarCard
