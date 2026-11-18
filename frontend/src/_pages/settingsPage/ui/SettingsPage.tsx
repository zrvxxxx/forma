import { useTranslations } from 'next-intl'

import { Container, Header } from '@/shared/ui'
import LocaleSettings from '@/widgets/localeSettings/ui/LocaleSettings'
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

        <LocaleSettings />
      </Container>
    </main>
  )
}

export default SettingsPage
