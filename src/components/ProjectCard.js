import React from "react"
import { Link } from "gatsby"
import * as styles from "../styles/project-card.module.css"

const ProjectCard = ({ title, description, tags, stack, slug, github }) => (
  <div className={styles.card}>
    <h3 className={styles.cardTitle}>
      <Link to={`/projects${slug}`}>{title}</Link>
    </h3>
    <p className={styles.description}>{description}</p>
    {tags && tags.length > 0 && (
      <div className={styles.tags}>
        {tags.map(tag => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
    )}
    {stack && stack.length > 0 && (
      <div className={styles.stack}>
        {stack.map(item => (
          <span key={item} className={styles.stackItem}>
            {item}
          </span>
        ))}
      </div>
    )}
    {github && (
      <div className={styles.links}>
        <a href={github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    )}
  </div>
)

export default ProjectCard
