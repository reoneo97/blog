import React from "react"
import { Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

const NotFoundPage = () => (
  <Layout>
    <Seo title="404: Not Found" />
    <h1>Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
    <Link to="/">Go home</Link>
  </Layout>
)

export default NotFoundPage
