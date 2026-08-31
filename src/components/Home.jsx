import Typed from './Typed'
import PainterAvatar from '../images/PainterAvatar.png'
import LottieAnim from './LottieAnim'
import Painter from '../LottieFiles/painter.json'

const Home = () => {
  return (
    <div>
      <div className="HomePage">
        <div className="HomeText">
          <h1>Hi There!</h1>
          <h1>
            I'M <b>SHEELA MISHRA</b>
          </h1>
          <Typed />
        </div>

        <LottieAnim
          className="illustration"
          animationData={Painter}
          loop={true}
        />
      </div>

      <div className="AboutPage">
        <div className="AboutText">
          <h1 className="AboutTextHeading">
            Let me <b>introduce</b> myself
          </h1>
          <p>
            I love turning ideas into production-ready web products that help
            people invest and grow with confidence.
            <br />
            <br />
            I am fluent in classics like <b>JavaScript</b>, <b>TypeScript</b>,
            and modern web fundamentals.
            <br />
            <br />
            My field of interest is building polished{' '}
            <b>web applications</b> and fintech experiences — and I love
            painting in my free time.
            <br />
            <br />
            Whenever possible, I apply my passion for developing products with
            modern JavaScript libraries and frameworks like <b>React.js</b> .
            <br />
            <br />
            Also, I love painting and crafting.
          </p>
        </div>
        <img
          className="Avatar"
          src={PainterAvatar}
          alt="Sheela Mishra painting illustration"
        />
      </div>
    </div>
  )
}

export default Home
