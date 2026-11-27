import { useTranslations } from 'next-intl'

import SignIn from '@/features/signIn'
import { Container, Header } from '@/shared/ui'

import styles from './SignInPage.module.scss'

const SignInPage = () => {
  const t = useTranslations('pages')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <div className={styles.page}>
          <Header title={t('signIn')} href="/" />

          <div className={styles.shell}>
            <div className={styles.card}>
              <SignIn />
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}

export default SignInPage
