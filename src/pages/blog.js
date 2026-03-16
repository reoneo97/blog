import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import * as styles from "../styles/blog.module.css"

const BlogPage = ({ data }) => {
  const posts = data.allMarkdownRemark.edges

  return (
    <Layout>
      <Seo title="Blog" description="Technical writing on ML, NLP, MLOps, and deep learning" />
      <h1>Blog</h1>
      <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem" }}>
        Technical notes on machine learning, MLOps, and engineering.
      </p>
      <ul className={styles.postList}>
        {posts.map(({ node }) => (
          <li key={node.fields.slug} className={styles.postItem}>
            <h2 className={styles.postTitle}>
              <Link to={`/blog${node.fields.slug}`}>{node.frontmatter.title}</Link>
            </h2>
            <p className={styles.postDate}>{node.frontmatter.date}</p>
            <p className={styles.postDescription}>{node.frontmatter.description}</p>
            {node.frontmatter.tags && (
              <div className={styles.postTags}>
                {node.frontmatter.tags.map(tag => (
                  <span key={tag} className={styles.postTag}>{tag}</span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Layout>
  )
}

export const query = graphql`
  {
    allMarkdownRemark(
      filter: { fields: { contentType: { eq: "blog" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            date(formatString: "MMMM DD, YYYY")
            description
            tags
          }
        }
      }
    }
  }
`

export default BlogPage
