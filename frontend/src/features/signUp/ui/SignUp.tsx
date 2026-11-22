'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { ErrorMessage, Input, Link, PrimaryButton } from '@/shared/ui'

import { createSignUpSchema, type SignUp as SignUpType } from '../model/SignUpSchema'
import useSignUp from '../model/useSignUp'

import styles from './SignUp.module.scss'

const SignUp = () => {
  const t = useTranslations('features.signUp')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpType>({
    resolver: zodResolver(createSignUpSchema(t)),
    defaultValues: {
      name: '',
      password: '',
      confirmPassword: '',
    },
  })

  const { onSubmit } = useSignUp(setError)

  const nameErrorMessage = errors.name?.message
  const passwordErrorMessage = errors.password?.message
  const confirmPasswordErrorMessage = errors.confirmPassword?.message
  const serverError = errors.root?.server?.message

  return (
    <form className={styles.form} aria-label={t('title')} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-name">
          {t('name')}
        </label>
        <Input<SignUpType>
          register={register}
          name="name"
          id="sign-up-name"
          type="text"
          placeholder={t('namePlaceholder')}
          autoComplete="username"
        />
        <ErrorMessage id="sign-up-name-error" errorMessage={nameErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-password">
          {t('password')}
        </label>
        <Input<SignUpType>
          register={register}
          name="password"
          id="sign-up-password"
          type="password"
          placeholder={t('passwordPlaceholder')}
          autoComplete="new-password"
        />
        <ErrorMessage id="sign-up-password" errorMessage={passwordErrorMessage} />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-confirm-password">
          {t('confirmPassword')}
        </label>
        <Input<SignUpType>
          register={register}
          name="confirmPassword"
          id="sign-up-confirm-password"
          type="password"
          placeholder={t('confirmPasswordPlaceholder')}
          autoComplete="new-password"
        />
        <ErrorMessage
          id="sign-up-confirm-password-error"
          errorMessage={confirmPasswordErrorMessage}
        />
      </div>

      <ErrorMessage id='sign-up-server-error' errorMessage={serverError} />

      <PrimaryButton
        text={isSubmitting ? t('signingUp') : t('signUpButton')}
        type="submit"
        disabled={isSubmitting}
      />

      <Link href="/sign-in" text={t('haveAccount')} />
    </form>
  )
}

export default SignUp
