'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { ErrorMessage, Input, Link, PrimaryButton } from '@/shared/ui'

import { createSignInSchema, type SignIn as SignInType } from '../model/SignInSchema'
import useSignIn from '../model/useSignIn'

import styles from './SignIn.module.scss'

const SignIn = () => {
  const t = useTranslations('features.signIn')

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignInType>({
    resolver: zodResolver(createSignInSchema(t)),
    defaultValues: {
      login: '',
      password: '',
    },
  })

  const { onSubmit } = useSignIn(setError)

  const loginErrorMessage = errors.login?.message
  const passwordErrorMessage = errors.password?.message
  const serverErrorMessage = errors.root?.server?.message

  return (
    <form
      className={styles.form}
      aria-label={t('title')}
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => {
        if (serverErrorMessage) {
          clearErrors('root.server')
        }
      }}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-login">
          {t('login')}
        </label>
        <Input
          register={register}
          name="login"
          id="sign-in-login"
          type="text"
          placeholder={t('loginPlaceholder')}
          autoComplete="username"
        />
        <ErrorMessage id="sign-in-login-error" errorMessage={loginErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-password">
          {t('password')}
        </label>
        <Input
          register={register}
          name="password"
          id="sign-in-password"
          type="password"
          placeholder={t('passwordPlaceholder')}
          autoComplete="current-password"
        />
        <ErrorMessage id="sign-in-password-error" errorMessage={passwordErrorMessage} />
        <ErrorMessage id="sign-in-server-error" errorMessage={serverErrorMessage} />
      </div>

      <PrimaryButton
        text={isSubmitting ? t('signingIn') : t('signInButton')}
        type="submit"
        disabled={isSubmitting}
      />

      <Link href="/sign-up" text={t('noAccount')} />
    </form>
  )
}

export default SignIn
