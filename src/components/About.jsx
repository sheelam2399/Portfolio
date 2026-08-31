import Skills from './Skills'
import LottieAnim from './LottieAnim'
import Coder from '../LottieFiles/coder.json'

const About = () => {
  return (
    <>
      <div className="AboutPage">
        <div className="AboutText">
          <h1 className="AboutTextHeading">
            Get to <b>know</b> me!
          </h1>
          <p>
            Hi, my name is <b>Sheela Mishra</b> and I am from{' '}
            <b>Mumbai, India</b>. I&apos;m a Software Engineer with{' '}
            <b>1.5+ years</b> of experience building production-grade web
            applications for a live fintech investment platform serving retail
            investors.
            <br />
            <br />
            I own features end-to-end — <b>React.js</b> UI, REST API
            integration, server-side logic with <b>Node.js</b> and <b>PHP</b>,
            and <b>MySQL</b> database operations. I&apos;ve shipped{' '}
            <b>5+</b> customer-facing modules across dashboards, portfolio
            analytics, onboarding, authentication, and payment systems in an
            Agile/Scrum environment.
          </p>
        </div>
        <LottieAnim
          className="illustration"
          animationData={Coder}
          loop={true}
        />
      </div>

      <div className="about-section">
        <h2>My journey</h2>
        <p>
          After completing my B.Sc. in Medical Laboratory Technology, I
          transitioned into software engineering through full-stack training at
          Techpaathshala. That foundation led me into professional product work
          at Jarvis Invest, where I build investor-facing experiences used in
          production every day.
        </p>

        <h2>What I do</h2>
        <ul>
          <li>
            <b>Front-End:</b> React.js, TypeScript, Redux, Material UI,
            Tailwind CSS — responsive, accessible UIs from Figma.
          </li>
          <li>
            <b>Back-End &amp; Data:</b> Node.js, Express.js, PHP, MySQL, REST
            APIs — validation, sessions, and end-to-end data flows.
          </li>
          <li>
            <b>Quality:</b> Jest, manual QA, functional testing, VAPT, and
            cross-browser testing before release.
          </li>
        </ul>

        <h2>Education</h2>
        <ul className="edu-list">
          <li>
            <strong>B.Sc. Medical Laboratory Technology (MLT)</strong>
            <span className="edu-meta">
              ITM College, Mumbai · 2016 – 2019
            </span>
          </li>
          <li>
            <strong>HSC — Ramniranjan Jhunjhunwala College</strong>
            <span className="edu-meta">78.31%</span>
          </li>
          <li>
            <strong>SSC — National High School</strong>
            <span className="edu-meta">92.20%</span>
          </li>
        </ul>

        <h2>Certifications</h2>
        <ul>
          <li>
            <b>Full Stack Web Development</b> — Techpaathshala (Jun 2024 – Dec
            2024)
          </li>
          <li>
            <b>MS-CIT</b> — Maharashtra State Certificate in Information
            Technology
          </li>
        </ul>
      </div>

      <h1 className="SkillsHeading">Professional Skillset</h1>
      <div className="skills">
        <Skills skill="React" />
        <Skills skill="JavaScript" />
        <Skills skill="TypeScript" />
        <Skills skill="Next" />
        <Skills skill="Node" />
        <Skills skill="Express" />
        <Skills skill="MySQL" />
        <Skills skill="Redux" />
        <Skills skill="Tailwind" />
        <Skills skill="MUI" />
        <Skills skill="PHP" />
        <Skills skill="HTML5" />
        <Skills skill="CSS3" />
      </div>

      <h1 className="SkillsHeading">Tools I Use</h1>
      <div className="skills">
        <Skills skill="Git" />
        <Skills skill="GitHub" />
        <Skills skill="Figma" />
        <Skills skill="Postman" />
        <Skills skill="Vercel" />
        <Skills skill="Jest" />
      </div>
    </>
  )
}

export default About
