'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

import styles from './ThemeSwitch.module.scss'

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme()
  const t = useTranslations('features.themeSwitch')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className={styles.segmented} role="group" aria-label={t('dark')}>
      <button
        type="button"
        className={`${styles.segment} ${theme === 'dark' ? styles.segmentActive : ''}`}
        aria-pressed="true"
        onClick={() => setTheme('dark')}
      >
        {t('dark')}
      </button>
      <button
        type="button"
        className={`${styles.segment} ${theme === 'light' ? styles.segmentActive : ''}`}
        aria-pressed="false"
        onClick={() => setTheme('light')}
      >
        {t('light')}
      </button>
    </div>
  )
}

export default ThemeSwitch
