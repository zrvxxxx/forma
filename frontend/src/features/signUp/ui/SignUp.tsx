'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Input, Link, PrimaryButton } from '@/shared/ui'

import { SignUpSchema, type SignUp as SignUpType } from '../model/SignUpSchema'

import styles from './SignUp.module.scss'

const SignUp = () => {
  const { register } = useForm<SignUpType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      login: '',
      password: '',
      confirmPassword: '',
    },
  })

  return (
    <form className={styles.form} aria-label="Sign up">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-login">
          Login
        </label>
        <Input 
          <SignUpType>
          register={register}
          name='login'
          id="sign-up-login"
          type="text" 
          placeholder="e.g. egor"
          autoComplete="username"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-password">
          Password
        </label>
        <Input
          <SignUpType>
          register={register}
          name='password'
          id="sign-up-password"
          type="password"
          placeholder="e.g. 1qaz2wsx"
          autoComplete="new-password"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-confirm-password">
          Confirm password
        </label>
        <Input
          <SignUpType>
          register={register}
          name='confirmPassword'
          id="sign-up-confirm-password"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
        />
      </div>

      <PrimaryButton text="Sign up" type="submit" onClick={() => {}} />

      <Link href="/sign-in" text="Have account? Sign in" />
    </form>
  )
}

export default SignUp
