import { Link } from 'react-router-dom';
import './Navbar.css'
export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="text-blue-400 text-3xl font-extrabold tracking-tight">
        Payal Pujara
      </Link>
      <ul className="nav-links">
        <a href="/" className="hover:text-blue-400 transition">Home</a>
      <a href="/about" className="hover:text-blue-400 transition">About</a>
      <a href="/experience" className="hover:text-blue-400 transition">Experience</a>
      <a href="/contact" className="hover:text-blue-400 transition">Contact</a>

      </ul>
    </nav>
  );
};

// import { Link } from 'react-scroll';

// const Navbar = () => {
//   return (
//     // <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white flex justify-center gap-8 py-4 z-50 shadow-lg">
//     <nav className="navbar">
//       <Link to="/" className="text-blue-400 text-3xl font-extrabold tracking-tight">
//         Payal Pujara
//       </Link>
//       <ul className="nav-links">
//         <Link
//           to="home"
//           smooth={true}
//           className="hover:text-blue-400 transition"
//         >
//           Home
//         </Link>

//         <Link
//           to="about"
//           smooth={true}
//           duration={600}
//           offset={-60}
//           className="cursor-pointer hover:text-blue-400 transition"
//         >
//           About
//         </Link>

//         <Link
//           to="experience"
//           smooth={true}
//           duration={600}
//           offset={-60}
//           className="cursor-pointer hover:text-blue-400 transition"
//         >
//           Experience
//         </Link>

//         <Link
//           to="contact"
//           smooth={true}
//           duration={600}
//           offset={-60}
//           className="cursor-pointer hover:text-blue-400 transition"
//         >
//           Contact
//         </Link>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
