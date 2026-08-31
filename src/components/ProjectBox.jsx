import { FaGithub } from 'react-icons/fa'
import { CgFileDocument } from 'react-icons/cg'

const ProjectBox = ({
  projectName,
  description,
  stack,
  github,
  demo,
  coverLabel,
  coverColor,
}) => {
  return (
    <div className="projectBox">
      <div
        className="projectCover"
        style={{
          background: `linear-gradient(135deg, ${coverColor} 0%, #031926 100%)`,
        }}
      >
        {coverLabel}
      </div>
      <h3>{projectName}</h3>
      <p>{description}</p>
      {stack ? <span className="projectStack">{stack}</span> : null}
      <div className="projectActions">
        {github ? (
          <a
            className="projectbtn"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>
        ) : null}
        {demo ? (
          <a
            className="projectbtn"
            href={demo}
            target="_blank"
            rel="noreferrer"
          >
            <CgFileDocument /> Demo
          </a>
        ) : null}
      </div>
    </div>
  )
}

export default ProjectBox
