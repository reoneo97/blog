import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import ProjectCard from "../components/ProjectCard"

const ProjectsPage = ({ data }) => {
  const projects = data.allMarkdownRemark.edges

  return (
    <Layout>
      <Seo title="Projects" description="ML and data science projects" />
      <h1>Projects</h1>
      <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem" }}>
        A selection of machine learning and data engineering projects.
      </p>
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
    </Layout>
  )
}

export const query = graphql`
  {
    allMarkdownRemark(
      filter: { fields: { contentType: { eq: "projects" } } }
      sort: { frontmatter: { date: DESC } }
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
  }
`

export default ProjectsPage
