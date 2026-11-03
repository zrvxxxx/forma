'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import api from '@/shared/api/api'
import { ErrorMessage, Input, Link, PrimaryButton } from '@/shared/ui'

import { SignUpSchema, type SignUp as SignUpType } from '../model/SignUpSchema'

import styles from './SignUp.module.scss'

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      login: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSumbit = async () => {
    fetch('http://192.168.0.19:3001/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      },
      body: JSON.stringify({
        login: 'asfs',
        password: '12345678',
        confirmPassword: '12345678'
      })
    })
  }

  const loginErrorMessage = errors.login?.message
  const passwordErrorMessage = errors.password?.message
  const confirmPasswordErrorMessage = errors.confirmPassword?.message

  return (
    <form className={styles.form} aria-label="Sign up" onSubmit={handleSubmit(onSumbit)}>
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-login">
          Login
        </label>
        <Input<SignUpType>
          register={register}
          name="login"
          id="sign-up-login"
          type="text"
          placeholder="e.g. egor"
          autoComplete="username"
        />
        <ErrorMessage id="sign-up-login-error" errorMessage={loginErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-password">
          Password
        </label>
        <Input<SignUpType>
          register={register}
          name="password"
          id="sign-up-password"
          type="password"
          placeholder="e.g. 1qaz2wsx"
          autoComplete="new-password"
        />
        <ErrorMessage id="sign-up-password" errorMessage={passwordErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-confirm-password">
          Confirm password
        </label>
        <Input<SignUpType>
          register={register}
          name="confirmPassword"
          id="sign-up-confirm-password"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
        />
        <ErrorMessage
          id="sign-up-confirm-password-error"
          errorMessage={confirmPasswordErrorMessage}
        />
      </div>

      <PrimaryButton
        text={isSubmitting ? 'Signing up...' : 'Sign up'}
        type="submit"
        disabled={isSubmitting}
      />

      <Link href="/sign-in" text="Have account? Sign in" />
    </form>
  )
}

export default SignUp
