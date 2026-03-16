import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import * as styles from "../styles/footer.module.css"

const Footer = () => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          social {
            github
            linkedin
            medium
          }
        }
      }
    }
  `)

  const { github, linkedin, medium } = site.siteMetadata.social

  return (
    <footer className={styles.footer}>
      <div className={styles.socialLinks}>
        <a href={github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={medium} target="_blank" rel="noopener noreferrer">
          Medium
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} Reo Neo</p>
    </footer>
  )
}

export default Footer
