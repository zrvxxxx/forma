import type { Input } from '@/shared/ui'

import styles from './SignIn.module.scss'

const SignIn = () => {
  return (
    <form className={styles.form} aria-label="Sign in">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-login">
          Login
        </label>
        <Input id="sign-in-login" type="text" placeholder="e.g. egor" autoComplete="username" />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-password">
          Password
        </label>
        <Input
          id="sign-in-password"
          type="password"
          placeholder="e.g. 1qaz2wsx"
          autoComplete="current-password"
        />
      </div>

      <button type="submit" className={styles.submit}>
        Sign in
      </button>
    </form>
  )
}

export default SignIn
