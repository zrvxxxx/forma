'use client'

import { Input, Link, PrimaryButton } from '@/shared/ui'

import styles from './SignUp.module.scss'

const SignUp = () => {
  return (
    <form className={styles.form} aria-label="Sign up">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-login">
          Login
        </label>
        {/* <Input id="sign-up-login" type="text" placeholder="e.g. egor" autoComplete="username" /> */}
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-password">
          Password
        </label>
        {/* <Input */}
        {/*   id="sign-up-password" */}
        {/*   type="password" */}
        {/*   placeholder="e.g. 1qaz2wsx" */}
        {/*   autoComplete="new-password" */}
        {/* /> */}
      </div>

      <PrimaryButton text="Sign up" type="submit" onClick={() => {}} />

      <Link href="/sign-in" text='Have account? Sign in' />
    </form>
  )
}

export default SignUp
