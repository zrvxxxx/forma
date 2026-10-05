import Container from '@/shared/ui/container'
import Header from '@/shared/ui/header'
import ProfileSettings from '@/widgets/profileSettings'
import ThemeSettings from '@/widgets/themeSettings'

const SettingsPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title="Settings" />

        <ProfileSettings />

        <ThemeSettings />
      </Container>
    </main>
  )
}

export default SettingsPage
