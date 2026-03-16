const path = require("path")
const { createFilePath } = require("gatsby-source-filesystem")

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions
  createTypes(`
    type MarkdownRemarkFrontmatter {
      title: String
      date: Date @dateformat
      description: String
      tags: [String]
      stack: [String]
      github: String
      demo: String
      featured: Boolean
    }
  `)
}

exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === "MarkdownRemark") {
    const slug = createFilePath({ node, getNode })
    const parent = getNode(node.parent)

    createNodeField({ node, name: "slug", value: slug })
    createNodeField({
      node,
      name: "contentType",
      value: parent.sourceInstanceName,
    })
  }
}

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions

  const result = await graphql(`
    {
      allMarkdownRemark(sort: { frontmatter: { date: ASC } }) {
        edges {
          node {
            fields {
              slug
              contentType
            }
            frontmatter {
              title
            }
          }
        }
      }
    }
  `)

  if (result.errors) {
    throw result.errors
  }

  const posts = result.data.allMarkdownRemark.edges.filter(
    ({ node }) => node.fields.contentType === "blog"
  )
  const projects = result.data.allMarkdownRemark.edges.filter(
    ({ node }) => node.fields.contentType === "projects"
  )

  const blogPostTemplate = path.resolve("src/templates/blog-post.js")
  posts.forEach(({ node }, index) => {
    const previous = index === 0 ? null : posts[index - 1].node
    const next = index === posts.length - 1 ? null : posts[index + 1].node

    createPage({
      path: `/blog${node.fields.slug}`,
      component: blogPostTemplate,
      context: {
        slug: node.fields.slug,
        previous,
        next,
      },
    })
  })

  const projectTemplate = path.resolve("src/templates/project-detail.js")
  projects.forEach(({ node }) => {
    createPage({
      path: `/projects${node.fields.slug}`,
      component: projectTemplate,
      context: {
        slug: node.fields.slug,
      },
    })
  })
}
