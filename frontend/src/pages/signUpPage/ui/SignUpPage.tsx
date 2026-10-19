import SignUp from '@/features/signUp'
import { Container, Header } from '@/shared/ui'

import styles from './SignUpPage.module.scss'

const SignUpPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <div className={styles.page}>
          <Header title="Sign up" href='/' />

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
