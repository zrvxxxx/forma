import NextLink from 'next/link'

import styles from './Link.module.scss'

const Link = ({ href, text }: { href: string; text: string }) => {
  return (
    <NextLink href={href} className={styles.link}>
      {text}
    </NextLink>
  )
}

export default Link
