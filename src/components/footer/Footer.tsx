import type { Component } from 'solid-js'

import { useLocation } from '@solidjs/router'

import styles from './Footer.module.css'

const Footer: Component = () => {
  const location = useLocation()
  const footerClass = () =>
    location.pathname === '/' ? styles.footer : `${styles.footer} ${styles.fixed}`

  const year = new Date().getFullYear()

  return (
    <footer class={footerClass()}>
      <span>
        © {year}&nbsp;
        <a href="/" class={styles.footer_span}>
          Montana
        </a>
        &nbsp;Powered by&nbsp;
        <a
          href="https://www.solidjs.com/"
          target="_blank"
          rel="noreferrer"
          class={styles.footer_span}
        >
          Solid
        </a>
      </span>
      <a
        href="https://github.com/montanaaq/personal-website-solid"
        target="_blank"
        rel="noreferrer"
        class={styles.github}
        aria-label="GitHub"
        title="GitHub"
      >
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M9 22v-3.5c-4.5 1.5-4.5-2.5-6-3m6 3a4 4 0 0 1 1-3C6.5 15 3 14 3 8.5a5 5 0 0 1 1.5-3.6A5 5 0 0 1 4.7 1.5S6 1 9 3a13 13 0 0 1 6 0c3-2 4.3-1.5 4.3-1.5a5 5 0 0 1 .2 3.4A5 5 0 0 1 21 8.5c0 5.5-3.5 6.5-7 7a4 4 0 0 1 1 3V22" />
        </svg>
      </a>
    </footer>
  )
}

export default Footer
