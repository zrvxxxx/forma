'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale } from 'next-intl'
import { useForm } from 'react-hook-form'

import { setUserLocale } from '@/shared/config/i18n/actions'
import type { Locale } from '@/shared/config/i18n/config'

import {
  LocaleChangeSchema,
  type LocaleChange as LocaleChangeType,
} from '../module/LocaleChangeSchema'

import styles from './LocaleChange.module.scss'

const LocaleChange = () => {
  const { register, getValues } = useForm<LocaleChangeType>({
    resolver: zodResolver(LocaleChangeSchema),
    defaultValues: async () => {
      const locale = useLocale() as Locale

      return {
        locale,
      }
    },
  })

  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <div className={styles.row}>
          <label htmlFor="language-select" className={styles.label}>
            Language
          </label>
          <select
            {...register('locale')}
            id="language-select"
            className={styles.select}
            defaultValue="ru"
            onChange={() => setUserLocale(getValues().locale)}
          >
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>
    </section>
  )
}

export default LocaleChange
