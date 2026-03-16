import React, { useState, useEffect } from "react"
import { Link } from "gatsby"
import * as styles from "../styles/header.module.css"

const Header = () => {
  const [theme, setTheme] = useState("light")

  useEffect(() => {
    const saved = localStorage.getItem("theme")
    const preferred = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    setTheme(preferred)
    document.documentElement.setAttribute("data-theme", preferred)
  }, [])

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    document.documentElement.setAttribute("data-theme", next)
    localStorage.setItem("theme", next)
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link to="/" className={styles.title}>
          ML Portfolio
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink} activeClassName={styles.activeLink}>
            Home
          </Link>
          <Link to="/projects/" className={styles.navLink} activeClassName={styles.activeLink} partiallyActive>
            Projects
          </Link>
          <Link to="/blog/" className={styles.navLink} activeClassName={styles.activeLink} partiallyActive>
            Blog
          </Link>
          <Link to="/about/" className={styles.navLink} activeClassName={styles.activeLink}>
            About
          </Link>
          <button className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === "dark" ? "\u2600" : "\u263E"}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
