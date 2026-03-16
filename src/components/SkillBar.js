import React from "react"
import * as styles from "../styles/skill-bar.module.css"

const SkillBar = ({ name, level }) => (
  <div className={styles.skillRow}>
    <div className={styles.label}>
      <span>{name}</span>
      <span>{level}%</span>
    </div>
    <div className={styles.barContainer}>
      <div className={styles.barFill} style={{ width: `${level}%` }} />
    </div>
  </div>
)

export default SkillBar
