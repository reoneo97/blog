import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import * as styles from "../styles/layout.module.css"

const Layout = ({ children }) => (
  <div className={styles.container}>
    <Header />
    <main className={styles.main}>{children}</main>
    <Footer />
  </div>
)

export default Layout
