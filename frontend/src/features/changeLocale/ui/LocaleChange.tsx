'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import { useForm } from 'react-hook-form'

import { setUserLocale } from '@/shared/config/i18n/actions'
import type { Locale } from '@/shared/config/i18n/config'

import {
  LocaleChangeSchema,
  type LocaleChange as LocaleChangeType,
} from '../module/LocaleChangeSchema'

import styles from './LocaleChange.module.scss'

const LOCALES: { locale: Locale; name: string }[] = [
  { locale: 'ru', name: 'Русский' },
  { locale: 'en', name: 'English' },
]

const LocaleChange = () => {
  const query = useQueryClient()

  const locale = useLocale() as Locale

  const { register, getValues } = useForm<LocaleChangeType>({
    resolver: zodResolver(LocaleChangeSchema),
    defaultValues: {
      locale,
    },
  })

  const renderOptions = () => {
    const firstLocale = [LOCALES.find((locale) => locale.locale === getValues().locale)]

    const secondLocales = LOCALES.filter((locale) => locale.locale !== getValues().locale)

    return [...firstLocale, ...secondLocales].map((locale) => (
      <option value={locale?.locale} key={locale?.locale}>{locale?.name}</option>
    ))
  }

  return (
          <select
            {...register('locale')}
            id="language-select"
            className={styles.select}
            defaultValue="ru"
            onChange={(e) => {
              setUserLocale(e.target.value as Locale)
              query.invalidateQueries({ queryKey: ['exercises'] })
            }}
          >
            {renderOptions()}
          </select>
  )
}

export default LocaleChange
