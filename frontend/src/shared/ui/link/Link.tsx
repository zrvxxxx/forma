'use client'

import NextLink from 'next/link'
import { useSearchParams } from 'next/navigation';

import styles from './Link.module.scss'

const Link = ({ href, text }: { href: string; text: string }) => {
  const searchParams = useSearchParams();

  const params = new URLSearchParams(searchParams?.toString() ?? '');

  return (
    <NextLink href={`${href}?${params.toString()}`} className={styles.link}>
      {text}
    </NextLink>
  )
}

export default Link
