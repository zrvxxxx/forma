'use client'

import { Input, Link, PrimaryButton } from '@/shared/ui'

import styles from './SignIn.module.scss'

const SignIn = () => {
  return (
    <form className={styles.form} aria-label="Sign in">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-login">
          Login
        </label>
        {/* <Input id="sign-in-login" type="text" placeholder="e.g. egor" autoComplete="username" /> */}
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-password">
          Password
        </label>
        {/* <Input */}
        {/*   id="sign-in-password" */}
        {/*   type="password" */}
        {/*   placeholder="e.g. 1qaz2wsx" */}
        {/*   autoComplete="current-password" */}
        {/* /> */}
      </div>

      <PrimaryButton text="Sign in" type="submit" onClick={() => {}} />

      <Link href="/sign-up" text='No account? Sign up' />
    </form>
  )
}

export default SignIn
