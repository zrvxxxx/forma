import styles from './SignUp.module.scss'

const SignUp = () => {
  return (
    <form className={styles.form} aria-label="Sign up">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-login">
          Login
        </label>
        <input
          id="sign-up-login"
          className={styles.input}
          type="text"
          placeholder="e.g. egor"
          autoComplete="username"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-up-password">
          Password
        </label>
        <input
          id="sign-up-password"
          className={styles.input}
          type="password"
          placeholder="e.g. 1qaz2wsx"
          autoComplete="new-password"
        />
      </div>

      <button type="submit" className={styles.submit}>
        Sign up
      </button>
    </form>
  )
}

export default SignUp
