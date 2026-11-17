import { LocaleChange } from '@/features/changeLocale'
import { Container, Header } from '@/shared/ui'
import ProfileSettings from '@/widgets/profileSettings'
import ThemeSettings from '@/widgets/themeSettings'

const SettingsPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title="Settings" href="/" />

        <ProfileSettings />

        <ThemeSettings />

        <LocaleChange />
      </Container>
    </main>
  )
}

export default SettingsPage
