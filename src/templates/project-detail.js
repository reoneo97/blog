import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import * as styles from "../styles/blog.module.css"
import * as cardStyles from "../styles/project-card.module.css"

const ProjectDetailTemplate = ({ data }) => {
  const project = data.markdownRemark
  const { title, description, tags, stack, github, demo } = project.frontmatter

  return (
    <Layout>
      <Seo title={title} description={description} />
      <article className={styles.article}>
        <h1>{title}</h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
          {description}
        </p>
        {tags && tags.length > 0 && (
          <div className={cardStyles.tags} style={{ marginBottom: "0.75rem" }}>
            {tags.map(tag => (
              <span key={tag} className={cardStyles.tag}>{tag}</span>
            ))}
          </div>
        )}
        {stack && stack.length > 0 && (
          <div className={cardStyles.stack} style={{ marginBottom: "1rem" }}>
            {stack.map(item => (
              <span key={item} className={cardStyles.stackItem}>{item}</span>
            ))}
          </div>
        )}
        <div style={{ marginBottom: "2rem" }}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" style={{ marginRight: "1rem" }}>
              View on GitHub
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
        </div>
        <div
          className={styles.articleBody}
          dangerouslySetInnerHTML={{ __html: project.html }}
        />
      </article>
    </Layout>
  )
}

export const query = graphql`
  query ($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      frontmatter {
        title
        description
        tags
        stack
        github
        demo
      }
    }
  }
`

export default ProjectDetailTemplate
