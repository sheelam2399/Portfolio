import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { GrMail } from 'react-icons/gr'

const Footer = () => {
  return (
    <footer>
      <h4>Developed by Sheela Mishra</h4>
      <h4>Copyright &copy; {new Date().getFullYear()} Sm.</h4>
      <div className="footerLinks">
        <a
          href="https://github.com/sheela2399"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/sheela-mishra-/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a href="mailto:scmishra2399@gmail.com" aria-label="Email">
          <GrMail />
        </a>
      </div>
    </footer>
  )
}

export default Footer
