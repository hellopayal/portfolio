import { useEffect } from "react";
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';


interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  techStack: string[];
  contributions: string[];
  color?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: 'Clover Networks(Infinite Computer Solutions)',
    role: 'FullStack Developer',
    duration: 'Jan 2024 – Present',
    location: 'Sunnyvale, USA',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Context API'],
    color: 'bg-blue-500',
    contributions: [
      'Built enterprise-scale UI components with React.js and TypeScript.',
      'Optimized performance with lazy loading, code splitting, and memoization.',
      'Maintained high-quality, test-covered code using Jest & Cypress.'
    ]
  },
  {
    company: 'DPO Technologies',
    role: 'Frontend Developer',
    duration: 'May 2023 - Nov 2023',
    location: 'Remote, USA',
    techStack: ['JavaScript', 'React', 'Redux', 'Material UI'],
    color: 'bg-green-500',
    contributions: [
      'Developed responsive web app for truck parking platform.',
      'Improved load times by 30% using Webpack optimization.',
      'Collaborated with backend for scalable data handling.'
    ]
  },
  {
    role: 'React JS Developer',
    company: 'Excellentric Infosystem',
    duration: 'May 2020 - Jan 2022',
    location: 'Ahmedabad, India',
    techStack: ['JavaScript', 'React', 'Redux', 'Material UI'],
    color: 'bg-green-500',
    contributions: [
      'Built dynamic Product Information Management (PIM) system.',
      'Created reusable components and seamless API integrations.',
      'Participated in full software development lifecycle.'
    ]
  }
];
const ExperienceCard: React.FC<{ exp: ExperienceItem }> = ({ exp }) => {
  const controls = useAnimation();
const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
      }}
      className="relative mb-12 md:mb-16 md:flex md:items-start md:space-x-8 group bg-gradient-to-br from-black-700 via-black-800 to-black-700"
    >
      {/* Timeline indicator */}
      <div className="hidden md:flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full ${exp.color} mt-2`}></div>
        <div className="w-1 bg-gradient-to-br from-black-700 via-black-800 to-black-700 flex-1"></div>
      </div>

      {/* Card */}
      <div className="bg-gray-800/80 hover:bg-gray-800/100 transition p-6 rounded-xl shadow-lg md:w-3/4 relative">
        <div className="absolute -top-4 right-6 text-sm text-gray-400 italic">{exp.duration}</div>
        <h3 className="text-2xl font-semibold text-white group-hover:text-blue-400">{exp.role}</h3>
        <p className="text-gray-400 mb-2">
          {exp.company} | {exp.location}
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
          {exp.contributions.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experience: React.FC = () => {
  return (
    <section id="experience" className="min-h-screen bg-gray-900 text-white px-6 py-20">
      <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">Experience</h2>

      <div className="relative">
        {experiences.map((exp, index) => (
          <ExperienceCard key={index} exp={exp} />
        ))}
      </div>

      {/* Education Section */}
      <div className="mt-16 text-center">
        <h2 className="text-4xl font-bold mb-4 text-blue-400">Education</h2>
        <p className="text-gray-300">
          B.Tech in Information Technology, C.U. Shah College of Engineering and Technology, 2017
        </p>
      </div>
    </section>
  );
};

export default Experience;
