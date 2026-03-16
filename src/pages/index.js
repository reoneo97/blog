import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import ProjectCard from "../components/ProjectCard"

const IndexPage = ({ data }) => {
  const projects = data.projects.edges
  const posts = data.posts.edges

  return (
    <Layout>
      <Seo title="Home" />
      <section style={{ marginBottom: "3rem" }}>
        <h1>Reo Neo</h1>
        <p style={{ fontSize: "1.15rem", color: "var(--color-text-secondary)", maxWidth: "600px" }}>
          Machine Learning Engineer at Huawei and CS grad student at Georgia Tech.
          I build ML systems end-to-end — from search and ranking to NLP,
          multimodal models, and production deployment.
        </p>
        <p>
          <Link to="/projects/">View projects</Link>
          {" · "}
          <Link to="/blog/">Read the blog</Link>
          {" · "}
          <Link to="/about/">About me</Link>
        </p>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2>Featured Projects</h2>
        {projects.map(({ node }) => (
          <ProjectCard
            key={node.fields.slug}
            title={node.frontmatter.title}
            description={node.frontmatter.description}
            tags={node.frontmatter.tags}
            stack={node.frontmatter.stack}
            slug={node.fields.slug}
            github={node.frontmatter.github}
          />
        ))}
        <Link to="/projects/">All projects &rarr;</Link>
      </section>

      <section>
        <h2>Latest Posts</h2>
        <ul style={{ listStyle: "none" }}>
          {posts.map(({ node }) => (
            <li key={node.fields.slug} style={{ marginBottom: "1rem" }}>
              <Link to={`/blog${node.fields.slug}`}>
                {node.frontmatter.title}
              </Link>
              <br />
              <small style={{ color: "var(--color-text-secondary)" }}>
                {node.frontmatter.date}
              </small>
            </li>
          ))}
        </ul>
        <Link to="/blog/">All posts &rarr;</Link>
      </section>
    </Layout>
  )
}

export const query = graphql`
  {
    projects: allMarkdownRemark(
      filter: {
        fields: { contentType: { eq: "projects" } }
        frontmatter: { featured: { eq: true } }
      }
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            description
            tags
            stack
            github
          }
        }
      }
    }
    posts: allMarkdownRemark(
      filter: { fields: { contentType: { eq: "blog" } } }
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            date(formatString: "MMMM DD, YYYY")
          }
        }
      }
    }
  }
`

export default IndexPage
