import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './common/Navbar/Navbar'
import Home from './component/Home';
import About from './component/About'
import Contact from './component/Contact'
import Experience from './component/Experience';

function App() {
  return (
    <div className="bg-black text-white scroll-smooth">
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
    </div>
  )
}

export default App

// import Navbar from "./common/Navbar/Navbar";
// import Home from "./component/Home";
// import About from "./component/About";
// import Experience from "./component/Experience";
// import Contact from "./component/Contact";

// function App() {
//   return (
//     <div className="bg-black text-white scroll-smooth">
//       <Navbar />

//       <section id="home" className="min-h-screen">
//         <Home />
//       </section>

//       <section id="about" className="min-h-screen">
//         <About />
//       </section>

//       <section id="experience" className="min-h-screen">
//         <Experience />
//       </section>

//       <section id="contact" className="min-h-screen">
//         <Contact />
//       </section>
//     </div>
//   );
// }

// export default App;

