'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { useUser } from '@/app/_providers/UserProvider'
import { PlusSvg } from '@/shared/ui'

import styles from './HomeNavigation.module.scss'

const HomeNavigation = () => {
  const { user } = useUser()
  const t = useTranslations('widgets.homeNavigation')

  return (
    <nav className={styles.menu} aria-label="Main navigation">
      <Link
        href={{
          pathname: user ? '/workouts/new' : '/sign-in',
          query: user ? null : { redirectTo: '/workouts/new' },
        }}
        type="button"
        className={`spotlight-card spotlight-card--primary ${styles.item}`}
      >
        <span className={styles.icon} aria-hidden="true">
          <PlusSvg />
        </span>
        <span className={styles.label}>{t('newWorkout')}</span>
      </Link>

      <Link href="/exercises" type="button" className={`spotlight-card ${styles.item}`}>
        <span className={styles.icon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6.5 8v8M17.5 8v8M4 10v4M20 10v4M6.5 12h11" />
          </svg>
        </span>
        <span className={styles.label}>{t('exercises')}</span>
      </Link>

      <Link
        href={{
          pathname: user ? '/workouts' : '/sign-in',
          query: user ? null : { redirectTo: '/workouts' },
        }}
        type="button"
        className={`spotlight-card ${styles.item}`}
      >
        <span className={styles.icon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
          </svg>
        </span>
        <span className={styles.label}>{t('history')}</span>
      </Link>

      <Link
        href={{
          pathname: user ? '/statistics' : '/sign-in',
          query: user ? null : { redirectTo: '/statistics' },
        }}
        type="button"
        className={`spotlight-card ${styles.item}`}
      >
        <span className={styles.icon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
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
        <span className={styles.label}>{t('statistics')}</span>
      </Link>

      <Link
        href={{
          pathname: user ? '/settings' : '/sign-in',
          query: user ? null : { redirectTo: '/settings' },
        }}
        type="button"
        className={`spotlight-card ${styles.item}`}
      >
        <span className={styles.icon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </span>
        <span className={styles.label}>{t('settings')}</span>
      </Link>
    </nav>
  )
}

export default HomeNavigation
