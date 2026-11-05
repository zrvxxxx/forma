'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { ErrorMessage, Input, Link, PrimaryButton } from '@/shared/ui'

import { SignInSchema, type SignIn as SignInType } from '../model/SignInSchema'
import useSignIn from '../model/useSignIn'

import styles from './SignIn.module.scss'

const SignIn = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInType>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      login: '',
      password: '',
    },
  })

  const { onSubmit } = useSignIn(setError)

  const loginErrorMessage = errors.login?.message
  const passwordErrorMessage = errors.password?.message

  return (
    <form className={styles.form} aria-label="Sign in" onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-login">
          Login
        </label>
        <Input
          register={register}
          name="login"
          id="sign-in-login"
          type="text"
          placeholder="e.g. egor"
          autoComplete="username"
        />
        <ErrorMessage id="sign-in-login-error" errorMessage={loginErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-password">
          Password
        </label>
        <Input
          register={register}
          name="password"
          id="sign-in-password"
          type="password"
          placeholder="e.g. 1qaz2wsx"
          autoComplete="current-password"
        />
        <ErrorMessage id="sign-in-password-error" errorMessage={passwordErrorMessage} />

        {errors.server?.message}
      </div>

      <PrimaryButton
        text={isSubmitting ? 'Signing in...' : 'Sign in'}
        type="submit"
        disabled={isSubmitting}
      />

      <Link href="/sign-up" text="No account? Sign up" />
    </form>
  )
}

export default SignIn
