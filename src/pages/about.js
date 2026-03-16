import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import SkillBar from "../components/SkillBar"

const skillCategories = [
  {
    category: "ML Frameworks",
    skills: [
      { name: "PyTorch / PyTorch Lightning", level: 95 },
      { name: "Hugging Face Transformers", level: 90 },
      { name: "scikit-learn", level: 90 },
      { name: "LangChain", level: 85 },
      { name: "OpenCV", level: 80 },
    ],
  },
  {
    category: "Infrastructure & Tools",
    skills: [
      { name: "Docker", level: 90 },
      { name: "Airflow", level: 85 },
      { name: "Kubernetes", level: 80 },
      { name: "Spark", level: 75 },
      { name: "CUDA", level: 70 },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 90 },
      { name: "C", level: 75 },
      { name: "TypeScript", level: 70 },
      { name: "Java / C++", level: 60 },
    ],
  },
  {
    category: "Cloud Platforms",
    skills: [
      { name: "AWS (Lambda, Elastic Beanstalk, API Gateway)", level: 85 },
      { name: "GCP", level: 75 },
      { name: "Lambda Cloud", level: 70 },
    ],
  },
]

const experience = [
  {
    role: "Machine Learning Engineer",
    company: "Huawei",
    period: "Present",
    bullets: [
      "Working on search and ranking systems for the Huawei App Store, improving discovery and relevance for millions of users",
    ],
  },
  {
    role: "Data Analyst",
    company: "Micron Semiconductor",
    period: "Jun 2022 - 2024",
    bullets: [
      "Developed a full-stack web application using Angular and FastAPI to visualize manufacturing defects, with an Airflow-based ETL pipeline for data engineering",
      "Built a multimodal Retrieval Augmented Generation (RAG) chatbot for process engineers to search for manufacturing defects using feature extraction, clustering, and semantic search",
    ],
  },
  {
    role: "Data Science Intern / Summation Apprentice",
    company: "AIpalette",
    period: "Dec 2020 - May 2021",
    bullets: [
      "Developed and deployed an NLP product feature using transformer-based semantic textual similarity to assess market suitability of new food products",
      "Monitored and executed ETL pipelines across Elastic Search and Neo4J graph databases",
      "Optimized data engineering pipelines by building filtering and aggregation functions for social media text data",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Biofourmis",
    period: "May 2020 - Aug 2020",
    bullets: [
      "Developed an NLP classification model using a CNN architecture to interpret clinician notes and flag patients with COVID complications, achieving 96% accuracy",
      "Performed model validation via statistical tests and improved the feature engineering pipeline",
    ],
  },
]

const education = [
  {
    degree: "Master's in Computer Science - Machine Learning",
    school: "Georgia Institute of Technology",
    period: "Aug 2023 - Present",
    gpa: "3.9 / 4.0",
    coursework: "Deep Learning, Reinforcement Learning, Artificial Intelligence, High Performance Computing, Operating Systems, Machine Learning",
  },
  {
    degree: "Chemical Engineering and Data Science - 1st Class Honours",
    school: "National University of Singapore",
    period: "Aug 2018 - May 2022",
    gpa: "4.68 / 5.0",
  },
]

const AboutPage = () => (
  <Layout>
    <Seo title="About Me" description="About Reo Neo — ML engineer, NLP enthusiast, and Georgia Tech CS grad student" />
    <h1>About Me</h1>

    <section style={{ marginBottom: "3rem", maxWidth: "640px" }}>
      <p>
        Hi, I'm Reo. I'm a Machine Learning Engineer at Huawei working on
        search and ranking for the App Store, and a Master's in Computer
        Science (Machine Learning) student at Georgia Tech. I enjoy building
        ML systems end-to-end — from training models to deploying them in
        production.
      </p>
      <p>
        My work has spanned NLP, multimodal learning, search/ranking, and
        data engineering. Previously at Micron I built RAG-based chatbots
        and full-stack tooling for semiconductor manufacturing. Before that
        I worked on transformer-based NLP at AIpalette and clinical NLP at
        Biofourmis.
      </p>
      <p>
        I like working on problems that sit at the intersection of deep learning
        and systems — things like multi-agent reinforcement learning, high-performance
        distributed computing, and multimodal reasoning. Outside of work I write
        about what I learn on the <a href="/blog/">blog</a> and
        on <a href="https://medium.com/@reoneo" target="_blank" rel="noopener noreferrer">Medium</a>.
      </p>
    </section>

    <section style={{ marginBottom: "3rem" }}>
      <h2>Education</h2>
      {education.map((edu, i) => (
        <div key={i} style={{ marginBottom: "1.5rem" }}>
          <h3>{edu.degree}</h3>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "0.3rem" }}>
            {edu.school} &middot; {edu.period} &middot; GPA: {edu.gpa}
          </p>
          {edu.coursework && (
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)" }}>
              <strong>Coursework:</strong> {edu.coursework}
            </p>
          )}
        </div>
      ))}
    </section>

    <section style={{ marginBottom: "3rem" }}>
      <h2>Experience</h2>
      {experience.map((job, i) => (
        <div key={i} style={{ marginBottom: "2rem" }}>
          <h3>{job.role}</h3>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            {job.company} &middot; {job.period}
          </p>
          <ul style={{ paddingLeft: "1.2rem" }}>
            {job.bullets.map((b, j) => (
              <li key={j} style={{ marginBottom: "0.3rem" }}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>

    <section style={{ marginBottom: "3rem" }}>
      <h2>Technical Skills</h2>
      {skillCategories.map(cat => (
        <div key={cat.category} style={{ marginBottom: "2rem" }}>
          <h3>{cat.category}</h3>
          {cat.skills.map(skill => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>
      ))}
    </section>
  </Layout>
)

export default AboutPage
