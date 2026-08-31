import { BsDownload } from 'react-icons/bs'
import { HiOutlineMail } from 'react-icons/hi'

const Resume = () => {
  return (
    <div className="ResumePage">
      <h1 className="projectHeading" style={{ marginTop: 0, paddingTop: 40 }}>
        My <b>Resume</b>
      </h1>

      <a className="downloadCV" href="mailto:scmishra2399@gmail.com">
        <HiOutlineMail /> Request PDF
      </a>
      <a
        className="downloadCV"
        href="https://www.linkedin.com/in/sheela-mishra-/"
        target="_blank"
        rel="noreferrer"
      >
        <BsDownload /> View LinkedIn
      </a>

      <div className="resumeCard">
        <h1>Sheela Mishra</h1>
        <p className="role">
          Software Engineer — React.js · Node.js · TypeScript · REST
          APIs · React Native
        </p>
        <p className="contact-line">
          Mumbai, India · +91-8108226466 ·{' '}
          <a href="mailto:scmishra2399@gmail.com">scmishra2399@gmail.com</a>
        </p>
        <p className="contact-line">
          <a
            href="https://www.linkedin.com/in/sheela-mishra-/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/sheela-mishra-
          </a>
          {' · '}
          <a
            href="https://github.com/sheela2399"
            target="_blank"
            rel="noreferrer"
          >
            github.com/sheela2399
          </a>
        </p>

        <h2>Summary</h2>
        <p>
          Software Engineer with 1.5+ years building production-grade web
          applications for a live fintech investment platform serving retail
          investors. Owns features end-to-end — React.js UI, REST API
          integration, server-side logic with Node.js and PHP, and MySQL
          database operations. Shipped 5+ customer-facing modules across
          dashboards, portfolio analytics, onboarding, authentication, and
          payment systems in an Agile/Scrum environment.
        </p>

        <h2>Experience</h2>
        <div className="resumeJob">
          <h3>Software Engineer — Jarvis Invest (Powered by AI)</h3>
          <p className="meta">Mar 2025 – Present · Mumbai, India</p>
          <ul>
            <li>
              Shipped 5+ customer-facing modules (dashboards, portfolio
              analytics, stock recommendations, onboarding, and buy/sell
              interfaces) using React.js, TypeScript, and Redux.
            </li>
            <li>
              Engineered end-to-end authentication and payment/subscription
              flows with client-server validation and REST API integration,
              reducing invalid backend submissions by ~30%.
            </li>
            <li>
              Developed the Portfolio Health Check module end-to-end — file
              upload, REST/MySQL processing, report generation with tables,
              statistics, and charts. Extended to partner portal (Navia).
            </li>
            <li>
              Converted 30+ Figma designs into a reusable component library,
              cutting new-page development time by ~25–30%.
            </li>
            <li>
              Built analytics dashboards for an internal AMC platform and
              maintained 3 production websites (Jarvis, Multi-Act, SEDCO).
            </li>
            <li>
              Resolved pre-release issues through VAPT, manual QA across 5+
              flows, and cross-browser testing.
            </li>
          </ul>
        </div>
        <div className="resumeJob">
          <h3>Web Development Intern — Techpaathshala</h3>
          <p className="meta">Jan 2025 – Mar 2025</p>
          <ul>
            <li>
              Delivered responsive pages and 10+ reusable React.js components
              from design references. Integrated REST APIs and followed
              Git/GitHub and Agile workflows.
            </li>
          </ul>
        </div>

        <h2>Education</h2>
        <ul>
          <li>
            <b>B.Sc. Medical Laboratory Technology (MLT)</b> — ITM College,
            Mumbai (2016 – 2019)
          </li>
          <li>
            <b>HSC</b> — Ramniranjan Jhunjhunwala College — 78.31%
          </li>
          <li>
            <b>SSC</b> — National High School — 92.20%
          </li>
        </ul>

        <h2>Certifications</h2>
        <ul>
          <li>
            Full Stack Web Development — Techpaathshala (Jun 2024 – Dec 2024)
          </li>
          <li>MS-CIT (Maharashtra State Certificate in Information Technology)</li>
        </ul>

        <h2>Skills</h2>
        <p>
          JavaScript (ES6+), TypeScript, React.js, React Native,
          Node.js, PHP, HTML5, CSS3, Material UI, Tailwind CSS,
          MySQL, REST APIs, Redux, Axios, Context API, Jest, Git, GitHub, JIRA,
          DBeaver, Vercel, Webpack, Agile/Scrum
        </p>
      </div>
    </div>
  )
}

export default Resume
