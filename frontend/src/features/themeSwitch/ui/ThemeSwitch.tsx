'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

import styles from './ThemeSwitch.module.scss'

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className={styles.segmented} role="group" aria-label="Theme">
      <button
        type="button"
        className={`${styles.segment} ${theme === 'dark' ? styles.segmentActive : ''}`}
        aria-pressed="true"
        onClick={() => setTheme('dark')}
      >
        Dark
      </button>
      <button
        type="button"
        className={`${styles.segment} ${theme === 'light' ? styles.segmentActive : ''}`}
        aria-pressed="false"
        onClick={() => setTheme('light')}
      >
        Light
      </button>
    </div>
  )
}

export default ThemeSwitch
