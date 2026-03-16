import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import * as styles from "../styles/blog.module.css"

const BlogPostTemplate = ({ data, pageContext }) => {
  const post = data.markdownRemark
  const { previous, next } = pageContext

  return (
    <Layout>
      <Seo
        title={post.frontmatter.title}
        description={post.frontmatter.description}
      />
      <article className={styles.article}>
        <h1>{post.frontmatter.title}</h1>
        <p className={styles.articleMeta}>
          {post.frontmatter.date} &middot; {post.timeToRead} min read
        </p>
        <div
          className={styles.articleBody}
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
      <nav className={styles.articleNav}>
        <div>
          {previous && (
            <Link to={`/blog${previous.fields.slug}`} rel="prev">
              &larr; {previous.frontmatter.title}
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link to={`/blog${next.fields.slug}`} rel="next">
              {next.frontmatter.title} &rarr;
            </Link>
          )}
        </div>
      </nav>
    </Layout>
  )
}

export const query = graphql`
  query ($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      timeToRead
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        description
        tags
      }
    }
  }
`

export default BlogPostTemplate
