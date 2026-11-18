import { useTranslations } from 'next-intl'

import { LocaleChange } from '@/features/changeLocale'
import { Container, Header } from '@/shared/ui'
import ProfileSettings from '@/widgets/profileSettings'
import ThemeSettings from '@/widgets/themeSettings'

const SettingsPage = () => {
  const t = useTranslations('pages')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title={t('settings')} href="/" />

        <ProfileSettings />

        <ThemeSettings />

        <LocaleChange />
      </Container>
    </main>
  )
}

export default SettingsPage
