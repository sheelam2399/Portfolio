import ProjectBox from './ProjectBox'

const Projects = () => {
  return (
    <div>
      <h1 className="projectHeading">
        My <b>Projects</b>
      </h1>

      <h2 className="projectSubHeading">Professional Projects</h2>
      <div className="project">
        <ProjectBox
          projectName="Customer Investment Portal"
          description="Responsive, API-driven onboarding, dashboard, portfolio, and transaction screens for a live fintech product serving the full investor base."
          stack="React.js · Next.js · TypeScript · Redux · REST APIs"
          coverLabel="CIP"
          coverColor="#431f47"
        />
        <ProjectBox
          projectName="Portfolio Health Check"
          description="End-to-end portfolio upload, analysis, and report generation with tables, statistics, and charts. Extended to partner portals via third-party integration (Navia)."
          stack="React.js · REST APIs · MySQL · Chart.js"
          coverLabel="PHC"
          coverColor="#274656"
        />
      </div>

      <h2 className="projectSubHeading">Personal Projects</h2>
      <div className="project">
        <ProjectBox
          projectName="Quiz Application"
          description="Quiz app with login/signup, interactive quizzes, progress tracking, and a leaderboard. Includes an admin dashboard for user management, dynamic quiz creation, and performance analytics."
          stack="JavaScript · HTML · CSS · localStorage"
          github="https://github.com/sheela2399/Quiz-App"
          demo="https://sheela2399.github.io/Quiz-App/"
          coverLabel="QA"
          coverColor="#5b3a6e"
        />
        <ProjectBox
          projectName="Expense Tracker"
          description="Personal finance tracker built with React and Vite — add expenses, manage categories, and track spending with a clean, intuitive interface."
          stack="React.js · Vite"
          github="https://github.com/sheela2399/Expense_Tracker"
          demo="https://expenses-tracker-app-two.vercel.app/"
          coverLabel="ET"
          coverColor="#274656"
        />
        <ProjectBox
          projectName="Portfolio Website"
          description="Personal developer portfolio built with React and Vite — showcasing experience, skills, education, and projects with a clean multi-page layout."
          stack="React · Vite · React Router · Lottie"
          github="https://github.com/sheelam2399/Portfolio"
          demo="https://github.com/sheelam2399/Portfolio"
          coverLabel="Sm."
          coverColor="#9067c6"
        />
      </div>
    </div>
  )
}

export default Projects
