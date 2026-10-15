import styles from './SignIn.module.scss'

const SignIn = () => {
  return (
    <form className={styles.form} aria-label="Sign in">
      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-login">
          Login
        </label>
        <input
          id="sign-in-login"
          className={styles.input}
          type="text"
          placeholder="e.g. egor"
          autoComplete="username"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="sign-in-password">
          Password
        </label>
        <input
          id="sign-in-password"
          className={styles.input}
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
