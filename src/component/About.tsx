import { FaReact, FaNodeJs, FaJsSquare, FaHtml5, FaGitAlt } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMui, SiExpress, SiLeetcode, SiJira } from 'react-icons/si';
import codeImage from '../assets/code.jpg'


const skills = [
  { name: 'React', icon: <FaReact className="text-blue-400" /> },
  { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
  { name: 'REST APIs', icon: <FaJsSquare className="text-yellow-400" /> },
  { name: 'Express', icon: <SiExpress className="text-gray-400" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-400" /> },
  { name: 'Material UI', icon: <SiMui className="text-blue-500" /> },
  { name: 'HTML', icon: <FaHtml5 className="text-orange-500" /> },
  { name: 'DSA', icon: <SiLeetcode className="text-orange-400" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-500" /> },
  { name: 'Jira', icon: <SiJira className="text-blue-500" /> },
];

export default function About() {
  return (


    <section id="about" className="section-container bg-gray-900 text-white">
      <h2 className="text-4xl font-bold mb-12 text-blue-400 text-center">
        About Me
      </h2>

      <div className="flex flex-col md:flex-row gap-10 mt-5 items-center md:items-start">

        {/* Left Side - Image */}
        <div className="w-full md:w-2/5 flex flex-col items-center gap-6">
          {/* Image */}
          <div className="glass-card rounded-xl overflow-hidden shadow-lg">
            <img
              src={codeImage}
              alt="Programmer with laptop"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Resume Card */}
          <div className="py-6 glass-card rounded-xl overflow-hidden bg-gray-800/40 shadow-md w-full text-center">
            <h3 className="text-xl font-bold text-blue-400 mb-2">Resume</h3>
            <p className="mb-4">
              Download my latest resume to see my skills, experience, and projects.
            </p>
            <a
              href="/assets/pylpujara_web developer.pdf"
              download="Payal_Pujara_Resume.pdf"
              className="bg-blue-400 text-white px-6 py-2 rounded-lg hover:bg-blue-500 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side - Text */}
        <div className="w-full md:w-3/5 space-y-6">
          <div className="glass-card rounded-xl p-6 bg-gray-800/40 shadow-md">
            <p className="text-gray-300 leading-relaxed">
              I’m a passionate developer with a B.Tech in Information Technology from C.U. Shah College of Engineering and Technology, completed in 2017. My journey in tech began with a curiosity about how websites work, which evolved into a deep love for coding and problem-solving.

              <br /><br />

              I specialize in web development, focusing on JavaScript and React. I’ve developed professional web platforms that are actively used by real users, including a platform to find parking for trucks and drivers, inventory management platforms for single and multi-location setups, and e-commerce platforms — always prioritizing user-centered solutions. I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends and best practices.<br /><br />

              When I’m not coding, you can find me playing badminton, listening to music, watching TV, hiking, or dancing.</p>
            <p className="text-gray-300 mb-8">
              I enjoy solving challenging problems, creating seamless user experiences, and constantly learning new technologies to improve my craft.
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-blue-400 mb-4">Technical Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center justify-center bg-gray-800 rounded-lg p-4 hover:scale-105 transition-transform shadow-md"
                >
                  <div className="text-4xl mb-2">{skill.icon}</div>
                  <span className="text-gray-200 font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}