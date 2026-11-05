'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { ErrorMessage, Input, Link, PrimaryButton } from '@/shared/ui'

import { SignUpSchema, type SignUp as SignUpType } from '../model/SignUpSchema'
import useSignUp from '../model/useSignUp'

import styles from './SignUp.module.scss'

const SignUp = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpType>({
    resolver: zodResolver(SignUpSchema),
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

  return (
    <form className={styles.form} aria-label="Sign up" onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-name">
          Name
        </label>
        <Input<SignUpType>
          register={register}
          name="name"
          id="sign-up-name"
          type="text"
          placeholder="e.g. egor"
          autoComplete="username"
        />
        <ErrorMessage id="sign-up-name-error" errorMessage={nameErrorMessage} />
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
