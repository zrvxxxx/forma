'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, KeyboardEvent } from 'react'

import { filterBySearch } from '@/shared/lib/search'

import ConfirmIcon from '../confirmIcon/ConfirmIcon'
import CrossIcon from '../crossIcon/CrossIcon'

import styles from './SearchableSelect.module.scss'

export interface SearchableSelectOption {
  value: string
  label: string
}

interface SearchableSelectProps {
  options: SearchableSelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder: string
  searchPlaceholder: string
  clearSearchLabel: string
  emptyText: string
  ariaLabel?: string
  id?: string
}

const SearchableSelect = ({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  clearSearchLabel,
  emptyText,
  ariaLabel,
  id,
}: SearchableSelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)

  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const generatedId = useId()

  const controlId = id ?? generatedId
  const listboxId = `${controlId}-listbox`

  const selectedOption = options.find((option) => option.value === value)
  const filteredOptions = filterBySearch(options, query, (option) => option.label)
  const displayValue = isOpen ? query : (selectedOption?.label ?? '')
  const activeOptionId =
    activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined

  const closeMenu = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setActiveIndex(-1)
  }, [])

  const openMenu = () => {
    setIsOpen(true)
    setQuery('')

    const selectedIndex = options.findIndex((option) => option.value === value)
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : options.length > 0 ? 0 : -1)
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleOutsideMouseDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeMenu()
      }
    }

    document.addEventListener('mousedown', handleOutsideMouseDown)

    return () => document.removeEventListener('mousedown', handleOutsideMouseDown)
  }, [isOpen, closeMenu])

  useEffect(() => {
    if (!isOpen || !activeOptionId) {
      return
    }

    const activeOption = document.getElementById(activeOptionId)
    activeOption?.scrollIntoView?.({ block: 'nearest' })
  }, [activeOptionId, isOpen])

  const selectOption = (option: SearchableSelectOption) => {
    onChange(option.value)
    closeMenu()
    inputRef.current?.focus()
  }

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextQuery = event.target.value

    setQuery(nextQuery)
    setIsOpen(true)

    const nextOptions = filterBySearch(options, nextQuery, (option) => option.label)
    setActiveIndex(nextOptions.length > 0 ? 0 : -1)
  }

  const handleClear = () => {
    setQuery('')
    setActiveIndex(options.length > 0 ? 0 : -1)
    inputRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()

      if (!isOpen) {
        openMenu()
        return
      }

      if (filteredOptions.length > 0) {
        setActiveIndex((current) =>
          current < filteredOptions.length - 1 ? current + 1 : 0,
        )
      }
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (!isOpen) {
        openMenu()
        return
      }

      if (filteredOptions.length > 0) {
        setActiveIndex((current) =>
          current > 0 ? current - 1 : filteredOptions.length - 1,
        )
      }
    }

    if (event.key === 'Enter' && isOpen && activeIndex >= 0) {
      const activeOption = filteredOptions[activeIndex]

      if (activeOption) {
        event.preventDefault()
        selectOption(activeOption)
      }
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      closeMenu()
    }

    if (event.key === 'Tab' && isOpen) {
      closeMenu()
    }
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      closeMenu()
    }
  }

  return (
    <div className={styles.root} ref={rootRef} onBlur={handleBlur}>
      <div className={styles.control}>
        <input
          ref={inputRef}
          id={controlId}
          type="text"
          role="combobox"
          className={styles.select}
          value={displayValue}
          placeholder={isOpen ? searchPlaceholder : placeholder}
          aria-label={ariaLabel}
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          autoComplete="off"
          onClick={() => {
            if (!isOpen) {
              openMenu()
            }
          }}
          onFocus={() => {
            if (!isOpen) {
              openMenu()
            }
          }}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />

        {isOpen && query ? (
          <button
            type="button"
            className={styles.clear}
            aria-label={clearSearchLabel}
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleClear}
          >
            <CrossIcon />
          </button>
        ) : (
          <span
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width={16}
              height={16}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        )}
      </div>

      {isOpen ? (
        <div className={styles.dropdown}>
          {filteredOptions.length > 0 ? (
            <ul id={listboxId} className={styles.list} role="listbox" aria-label={ariaLabel}>
              {filteredOptions.map((option, index) => {
                const isSelected = option.value === value
                const isActive = index === activeIndex

                return (
                  <li
                    id={`${listboxId}-option-${index}`}
                    key={option.value || option.label}
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.option} ${isActive ? styles.optionActive : ''} ${
                      isSelected ? styles.optionSelected : ''
                    }`}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectOption(option)}
                  >
                    <span className={styles.optionLabel}>{option.label}</span>
                    {isSelected ? <ConfirmIcon /> : null}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={styles.empty} role="status">
              {emptyText}
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}

export default SearchableSelect
