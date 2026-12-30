'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ActivityCalendar as ActivityCalendarLib } from 'react-activity-calendar'

import useMyWorkoutDatesQuery from '../model/useMyWorkoutDatesQuery'

import styles from './ActivityCalendar.module.scss'
import ActivityCalendarSkeleton from './ActivityCalendar.skeleton'

const DARK_THEME = ['#1b1b1b', '#8b5cf6']
const LIGHT_THEME = ['#ebedf0', '#8b5cf6']

const ActivityCalendar = () => {
  const t = useTranslations('statistics')
  const { resolvedTheme } = useTheme()

  const [selectedYear, setSelectedYear] = useState<string | null>(null)
  const [calendarScale, setCalendarScale] = useState({ blockSize: 11, blockMargin: 3 })
  const calendarRef = useRef<HTMLDivElement>(null)

  const { data, isPending } = useMyWorkoutDatesQuery()

  const years = useMemo(
    () => [...new Set((data ?? []).map((d) => d.date.slice(0, 4)))].sort(),
    [data],
  )

  const activeYear = selectedYear ?? years[years.length - 1]

  const calendarData = useMemo(() => {
    if (!data || !activeYear) {
      return []
    }

    const workouts = data
      .filter(({ date }) => date.startsWith(activeYear))
      .map(({ date }) => ({ date, count: 5, level: 1 }))

    const firstDay = `${activeYear}-01-01`
    const lastDay = `${activeYear}-12-31`
    const dates = new Set(workouts.map((w) => w.date))

    return [
      ...(dates.has(firstDay) ? [] : [{ date: firstDay, count: 0, level: 0 }]),
      ...workouts,
      ...(dates.has(lastDay) ? [] : [{ date: lastDay, count: 0, level: 0 }]),
    ].sort((a, b) => a.date.localeCompare(b.date))
  }, [data, activeYear])

  const months = t.raw('activity.months') as string[]
  const weekdays = t.raw('activity.weekdays') as string[]
  const totalActiveDays = data?.length ?? 0
  const yearWorkouts = useMemo(() => {
    if (!data || !activeYear) {
      return 0
    }

    return data.filter(({ date }) => date.startsWith(activeYear)).length
  }, [data, activeYear])
  const averagePerWeek = Math.round(yearWorkouts / 52)

  useEffect(() => {
    const element = calendarRef.current

    if (!element) {
      return
    }

    const updateScale = () => {
      const width = element.clientWidth
      const blockMargin = width < 700 ? 2 : 3
      const blockSize =
        width < 640
          ? 8
          : Math.max(3, Math.min(11, Math.floor((width - 30) / 53) - blockMargin))

      setCalendarScale((current) =>
        current.blockSize === blockSize && current.blockMargin === blockMargin
          ? current
          : { blockSize, blockMargin },
      )
    }

    updateScale()

    if (typeof ResizeObserver === 'undefined') {
      return
    }

    const observer = new ResizeObserver(updateScale)
    observer.observe(element)

    return () => observer.disconnect()
  }, [activeYear, data])

  useEffect(() => {
    const scroller = calendarRef.current?.querySelector<HTMLElement>(
      '.react-activity-calendar__scroll-container',
    )

    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) {
      return
    }

    const latestActivity = [...calendarData].reverse().find(({ level }) => level > 0)
    const latestBlock = latestActivity
      ? scroller.querySelector<SVGRectElement>(`rect[data-date="${latestActivity.date}"]`)
      : null

    if (latestBlock) {
      const scrollerRect = scroller.getBoundingClientRect()
      const blockRect = latestBlock.getBoundingClientRect()

      scroller.scrollLeft += blockRect.right - scrollerRect.right + 16
      return
    }

    scroller.scrollLeft = scroller.scrollWidth
  }, [activeYear, calendarData, calendarScale])

  const header = (
    <div className={styles.header}>
      <div>
        <h2 className={styles.title}>{t('activity.title')}</h2>
        <p className={styles.caption}>{t('activity.caption')}</p>
      </div>

      {data ? (
        <span className={styles.streak}>
          <span className={styles.streakDot} aria-hidden="true" />
          {t('activity.activeDays', { count: totalActiveDays })}
        </span>
      ) : null}
    </div>
  )

  if (isPending) {
    return <ActivityCalendarSkeleton label={t('activity.loadingText')} />
  }

  if (!data) {
    return null
  }

  return (
    <section className={styles.card}>
      {header}

      <div className={styles.years}>
        {years.map((year) => (
          <button
            key={year}
            type="button"
            className={`${styles.yearButton} ${activeYear === year ? styles.yearButtonActive : ''}`}
            aria-pressed={activeYear === year}
            onClick={() => setSelectedYear(year)}
          >
            {year}
          </button>
        ))}
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{totalActiveDays}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.totalActiveDays')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{yearWorkouts}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.yearWorkouts')}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricValue}>{averagePerWeek}</span>
          <span className={styles.metricLabel}>{t('activity.metrics.averagePerWeek')}</span>
        </div>
      </div>

      <div className={styles.calendar} ref={calendarRef}>
        <ActivityCalendarLib
          data={calendarData}
          blockSize={calendarScale.blockSize}
          blockMargin={calendarScale.blockMargin}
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
