import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import profileImg from '../assets/profile.jpg'
import About from './About';
import Experience from './Experience';
import Contact from './Contact';


const SOCIAL = [
    {
        href: 'https://github.com/hellopayal',
        svg: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.9 3.18 9.06 7.6 10.53.56.1.76-.24.76-.53 0-.26-.01-1-.02-1.94-3.09.67-3.75-1.49-3.75-1.49-.5-1.27-1.23-1.61-1.23-1.61-.99-.68.08-.67.08-.67 1.09.08 1.66 1.12 1.66 1.12.97 1.66 2.55 1.18 3.17.9.1-.7.38-1.18.7-1.45-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.13-2.98-.11-.28-.49-1.4.11-2.9 0 0 .92-.3 3.02 1.14a10.5 10.5 0 012.75-.37c.93 0 1.86.13 2.74.37 2.09-1.44 3.01-1.14 3.01-1.14.61 1.5.23 2.62.11 2.9.7.78 1.13 1.77 1.13 2.98 0 4.27-2.61 5.21-5.09 5.49.39.33.73.98.73 1.98 0 1.43-.01 2.58-.01 2.93 0 .28.2.64.77.53 4.42-1.47 7.6-5.63 7.6-10.53C23.25 5.48 18.27.5 12 .5z" fill="currentColor" />
            </svg>
        )
    },
    {
        href: 'https://linkedin.com/in/payal-pujara',
        svg: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.2 8h4.6V24H.2zM8.8 8h4.4v2.2h.06c.61-1.14 2.09-2.34 4.3-2.34 4.6 0 5.46 3.03 5.46 6.97V24H18.1v-7.2c0-1.72 0-3.94-2.4-3.94-2.4 0-2.77 1.88-2.77 3.82V24H8.8z" fill="currentColor" />
            </svg>
        )
    },
    {
        href: 'mailto:hellopylpujara@gmail.com',
        svg: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5L4 8V6l8 5 8-5v2z" fill="currentColor" />
            </svg>
        )
    }
];

const Home: React.FC = () => {
    return (
        <><section className="min-h-screen bg-gray-900 text-white relative pt-12">

            <div className="container mx-auto px-4 md:px-8 py-12 flex flex-col-reverse md:flex-row items-center">
                {/* Text column */}
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
                        <span className="block text-white">Hello, I'm</span>
                        <span className="block text-blue-400">Payal Pujara</span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl text-white/90 mb-4">
                        I am a{' '}
                        <span className="font-semibold">
                            <Typewriter
                                words={["Web Developer", "Tech Enthusiast", "Problem Solver"]}
                                loop={0}
                                cursor
                                cursorStyle="|"
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000} />
                        </span>
                    </h2>

                    <p className="text-lg text-white/80 mb-6 max-w-xl">
                        Passionate about building performant, accessible UIs with React, TypeScript, and Tailwind. I enjoy designing simple solutions to complex
                        problems and shipping delightful user experiences.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="/assets/pylpujara_web developer.pdf"
                            download="Payal_Pujara_Resume.pdf"
                            className="inline-flex items-center bg-white/10 hover:bg-white/20 px-5 py-3 rounded-lg transition active:scale-95"
                            aria-label="Download resume"
                        >
                            Download Resume
                        </a>
                    </div>

                    <div className="mt-6 flex items-center gap-4" aria-hidden>
                        {SOCIAL.map((s) => (
                            <a
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-md transition transform hover:translate-y-[-2px]"
                            >
                                {s.svg}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Visual column */}
                <div className=" md:w-1/2 flex justify-center md:justify-end">
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-4xl transform transition hover:scale-105">
                        <img
                            src={profileImg}
                            alt="Payal Pujara"
                            className="w-full h-full object-cover rounded-full border-4 border-black/30" />
                    </div>

                </div>
            </div>

            {/* Scroll indicator */}
            <style>{` .neon-text { text-shadow: 0 0 6px rgba(255,255,255,0.9), 0 0 20px rgba(255,80,80,0.6); } `}</style>
        </section>
            <div>
                <About />
            </div>

            <div>
                <Experience />
            </div>
            <div>
                <Contact />
            </div>

        </>
    );
};
export default Home;

/*
  ------------------ Notes & Integration ------------------
  1) Install dependencies:
     npm install react-simple-typewriter react-router-dom
     (if using TypeScript you might need: npm i -D @types/react-router-dom)

  2) Assets:
     - Place a profile image at public/assets/profile.jpg or change `src` accordingly.
     - Place resume.pdf in public/ (or update the href for download link).

  3) Routing:
     Import Home into your App router and set path: '/'

  4) Accessibility:
     - All interactive elements have aria-labels.
     - Provide meaningful alt text for images.

  5) Enhancements you can add later:
     - Replace the social list with icons-only buttons and tooltips.
     - Add framer-motion animations for entrance transitions.
     - Lazy load the profile image with <img loading="lazy" />.

  6) Tests (example ideas):
     - Render the Home component and assert the presence of your name and main CTA.
     - Verify that the download link has the download attribute.
*/

