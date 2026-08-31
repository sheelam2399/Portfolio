import {
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
} from 'react-icons/fa'
import { DiNodejs, DiJavascript1 } from 'react-icons/di'
import {
  SiExpress,
  SiMysql,
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiJest,
  SiVercel,
  SiPostman,
  SiMui,
} from 'react-icons/si'

const iconMap = {
  React: <FaReact />,
  JavaScript: <DiJavascript1 />,
  TypeScript: <SiTypescript />,
  Next: <SiNextdotjs />,
  Node: <DiNodejs />,
  Express: <SiExpress />,
  MySQL: <SiMysql />,
  Redux: <SiRedux />,
  Tailwind: <SiTailwindcss />,
  MUI: <SiMui />,
  PHP: <FaPhp />,
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  Figma: <FaFigma />,
  Jest: <SiJest />,
  Vercel: <SiVercel />,
  Postman: <SiPostman />,
}

const Skills = ({ skill }) => {
  return <div className="SkillBox">{iconMap[skill]}</div>
}

export default Skills
