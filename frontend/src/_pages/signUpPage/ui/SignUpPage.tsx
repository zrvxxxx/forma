import { useTranslations } from 'next-intl'

import SignUp from '@/features/signUp'
import { Container, Header } from '@/shared/ui'

import styles from './SignUpPage.module.scss'

const SignUpPage = () => {
  const t = useTranslations('pages')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <div className={styles.page}>
          <Header title={t('signUp')} href="/" />

          <div className={styles.shell}>
            <div className={styles.card}>
              <SignUp />
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}

export default SignUpPage
