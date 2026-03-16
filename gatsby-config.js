module.exports = {
  siteMetadata: {
    title: `ML Engineer Portfolio`,
    description: `Portfolio and blog of a Machine Learning Engineer — projects, writing, and technical notes on NLP, computer vision, MLOps, and deep learning.`,
    author: `Reo Neo`,
    siteUrl: `https://example.com`,
    social: {
      github: `https://github.com/reoneo97`,
      linkedin: `https://www.linkedin.com/in/reo-neo/`,
      medium: `https://medium.com/@reoneo`,
    },
  },
  plugins: [
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `blog`,
        path: `${__dirname}/content/blog`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `projects`,
        path: `${__dirname}/content/projects`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/static/images`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 800,
            },
          },
          `gatsby-remark-prismjs`,
          {
            resolve: `gatsby-remark-katex`,
            options: {
              strict: `ignore`,
            },
          },
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    `gatsby-plugin-image`,
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `ML Engineer Portfolio`,
        short_name: `ML Portfolio`,
        start_url: `/`,
        background_color: `#fafafa`,
        theme_color: `#0f62fe`,
        display: `minimal-ui`,
        icon: `static/images/icon.png`,
      },
    },
  ],
}
