'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useMemo } from 'react'
import { ActivityCalendar as ActivityCalendarLib } from 'react-activity-calendar'

import { MOCK_ACTIVITY } from '@/_pages/statisticsPage/model/mockData'

import useMyWorkoutDatesQuery from '../model/useMyWorkoutDatesQuery'

import styles from './ActivityCalendar.module.scss'

const DARK_THEME = ['#1b1b1b', '#8b5cf6']
const LIGHT_THEME = ['#ebedf0', '#8b5cf6']

const ActivityCalendar = () => {
  const t = useTranslations('statistics')
  const { resolvedTheme } = useTheme()

  const { data } = useMyWorkoutDatesQuery()

  const calendarData = useMemo(() => {
    if (!data) {
      return []
    }

    return data.map(({ date }) => ({
      date,
      count: 5,
      level: 1
    })) 
  }, [data])

  const months = t.raw('activity.months') as string[]
  const weekdays = t.raw('activity.weekdays') as string[]
  const totalWorkouts = MOCK_ACTIVITY.reduce((sum, activity) => sum + activity.count, 0)
  const activeDays = MOCK_ACTIVITY.filter((activity) => activity.count > 0).length
  const averagePerWeek = Math.round(totalWorkouts / 52)

  if (!data) {return null}

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{t('activity.title')}</h2>
          <p className={styles.caption}>{t('activity.caption')}</p>
        </div>

        <span className={styles.streak}>
          <span className={styles.streakDot} aria-hidden="true" />
          {t('activity.activeDays', { count: activeDays })}
        </span>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{totalWorkouts}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.totalWorkouts')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{activeDays}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.daysWithLoad')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{averagePerWeek}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.averagePerWeek')}</span>
        </div>
      </div>

      <div className={styles.calendar}>
        <ActivityCalendarLib
          data={calendarData}
          blockSize={11}
          blockMargin={3}
          blockRadius={3}
          fontSize={12}
          colorScheme={resolvedTheme === 'light' ? 'light' : 'dark'}
          minLevel={0}
          maxLevel={1}
          showTotalCount={false}
          showWeekdayLabels={['mon', 'wed', 'fri']}
          weekStart={1}
          labels={{
            months,
            weekdays,
            legend: {
              less: t('activity.legend.less'),
              more: t('activity.legend.more'),
            },
          }}
          theme={{ light: LIGHT_THEME, dark: DARK_THEME }}
        />
      </div>
    </section>
  )
}

export default ActivityCalendar
