import CrossIcon from '../crossIcon/CrossIcon'

import styles from './SearchInput.module.scss'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  clearLabel: string
  ariaLabel?: string
}

const SearchInput = ({
  value,
  onChange,
  placeholder,
  clearLabel,
  ariaLabel = placeholder,
}: SearchInputProps) => (
  <div className={styles.wrapper}>
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      width={17}
      height={17}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </svg>

    <input
      className={styles.input}
      type="search"
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      autoComplete="off"
      onChange={(event) => onChange(event.target.value)}
    />

    {value ? (
      <button
        type="button"
        className={styles.clear}
        aria-label={clearLabel}
        onClick={() => onChange('')}
      >
        <CrossIcon />
      </button>
    ) : null}
  </div>
)

export default SearchInput
